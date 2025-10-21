import { db, dz, schema } from "@sitehunter/db";
import type { runCrawler } from "~/crawlers";
import { log } from "~/lib/log";
import { separateScreenshotPath } from "~/lib/separate-screenshot-path";
import { generateAudit } from "~/pipeline/generate-audit";
import { generateLighthouseReports } from "~/pipeline/generate-lighthouse-reports";
import { generatePageScreenshots } from "~/pipeline/generate-page-screenshots";
import { persistAuditResults } from "~/pipeline/persist-audit-results";

/**
 * @todo Add failure checks. If a site has a failure count and its being ran through this pipeline again +1 its retryCount.
 */

export async function runAuditPipeline(
	crawlerData: Awaited<ReturnType<typeof runCrawler>>,
) {
	if (crawlerData.length) {
		log.info("Adding sites to pipeline queue", undefined, crawlerData.length);

		await db.insert(schema.siteQueue.table).values(
			crawlerData.map(
				(site): schema.siteQueue.insert => ({
					status: site.website ? "pending" : "complete",
					data: site,
					completedAt: site.website ? null : new Date(),
				}),
			),
		);
	} else {
		log.warn(
			`Unable to insert crawler data into site queue. Received (0). Exiting.`,
		);
		return;
	}

	const sitesForLighthouse = await db
		.select()
		.from(schema.siteQueue.table)
		.where(dz.eq(schema.siteQueue.table.status, "pending"));

	for (const [siteIndex, site] of sitesForLighthouse.entries()) {
		log.info(
			`Processing lighthouse for '${site.data.name}'`,
			siteIndex + 1,
			sitesForLighthouse.length,
		);

		await db
			.update(schema.siteQueue.table)
			.set({ stage: "lighthouse", status: "processing" })
			.where(dz.eq(schema.siteQueue.table.id, site.id));

		if (!site.data.website) {
			log.error(
				`Unexpected site with pending status and no website '${site.data.name}'`,
			);
			continue;
		}

		try {
			const reports = await generateLighthouseReports(site.data.website);

			await db
				.update(schema.siteQueue.table)
				.set({
					stage: "lighthouse",
					status: "complete",
					lhReports: reports,
					completedAt: new Date(),
				})
				.where(dz.eq(schema.siteQueue.table.id, site.id));

			log.success(
				`Lighthouse reports generated for '${site.data.name}'`,
				siteIndex + 1,
				sitesForLighthouse.length,
			);
		} catch (error) {
			await catchStageFailure({
				stage: "lighthouse",
				site: { id: site.id, name: site.data.name },
				error,
			});
		}
	}

	const sitesForScreenshots = await db
		.select()
		.from(schema.siteQueue.table)
		.where(
			dz.and(
				dz.eq(schema.siteQueue.table.stage, "lighthouse"),
				dz.eq(schema.siteQueue.table.status, "complete"),
			),
		);

	for (const [siteIndex, site] of sitesForScreenshots.entries()) {
		log.info(
			`Creating screenshots for '${site.data.name}'`,
			siteIndex + 1,
			sitesForScreenshots.length,
		);

		await db
			.update(schema.siteQueue.table)
			.set({ stage: "screenshots", status: "processing" })
			.where(dz.eq(schema.siteQueue.table.id, site.id));

		if (!site.data.website) {
			log.error(
				`Unexpected site with stage: 'lighthouse' and status: 'complete' but no website. Company: '${site.data.name}'`,
			);
			continue;
		}

		try {
			const screenshots = await generatePageScreenshots(site.data.website);

			await db
				.update(schema.siteQueue.table)
				.set({
					stage: "screenshots",
					status: "complete",
					screenshotPaths: {
						desktop: {
							hero: `${screenshots.desktop.folder}/${screenshots.desktop.filenames.hero}`,
							belowFold: screenshots.desktop.filenames.belowFold.map(
								(filename) => `${screenshots.desktop.folder}/${filename}`,
							),
						},
						mobile: {
							hero: `${screenshots.mobile.folder}/${screenshots.mobile.filenames.hero}`,
							belowFold: screenshots.mobile.filenames.belowFold.map(
								(filename) => `${screenshots.mobile.folder}/${filename}`,
							),
						},
					},
				})
				.where(dz.eq(schema.siteQueue.table.id, site.id));

			log.success(
				`Screenshots generated for '${site.data.name}'`,
				siteIndex + 1,
				sitesForScreenshots.length,
			);
		} catch (error) {
			await catchStageFailure({
				stage: "screenshots",
				site: { id: site.id, name: site.data.name },
				error,
			});
		}
	}

	const sitesForLlm = await db
		.select()
		.from(schema.siteQueue.table)
		.where(
			dz.and(
				dz.eq(schema.siteQueue.table.stage, "screenshots"),
				dz.eq(schema.siteQueue.table.status, "complete"),
			),
		);

	for (const [siteIndex, site] of sitesForLlm.entries()) {
		log.info(
			`Processing LLM response for '${site.data.name}'`,
			siteIndex + 1,
			sitesForLlm.length,
		);

		await db
			.update(schema.siteQueue.table)
			.set({ stage: "llm", status: "processing" })
			.where(dz.eq(schema.siteQueue.table.id, site.id));

		if (!site.data.website) {
			log.error(
				`Unexpected site with stage: 'screenshots' and status: 'complete' but no website. Company: '${site.data.name}'`,
			);
			continue;
		}
		if (!site.screenshotPaths) {
			log.error(`Missing screenshot image paths. Company: '${site.data.name}'`);
			continue;
		}

		try {
			const llmResponse = await generateAudit({
				desktopImages: {
					hero: separateScreenshotPath(site.screenshotPaths.desktop.hero),
					belowFold: site.screenshotPaths.desktop.belowFold.map((img) =>
						separateScreenshotPath(img),
					),
				},
				mobileImages: {
					hero: separateScreenshotPath(site.screenshotPaths.mobile.hero),
					belowFold: site.screenshotPaths.mobile.belowFold.map((img) =>
						separateScreenshotPath(img),
					),
				},
			});

			await db
				.update(schema.siteQueue.table)
				.set({
					stage: "llm",
					status: "complete",
					audits: {
						desktop: {
							hero: llmResponse.desktop.hero,
							belowFold: llmResponse.desktop.belowFold,
						},
						mobile: {
							hero: llmResponse.mobile.hero,
							belowFold: llmResponse.mobile.belowFold,
						},
					},
				})
				.where(dz.eq(schema.siteQueue.table.id, site.id));

			log.success(
				`LLM response completed for '${site.data.name}'`,
				siteIndex + 1,
				sitesForLlm.length,
			);
		} catch (error) {
			await catchStageFailure({
				stage: "llm",
				site: { id: site.id, name: site.data.name },
				error,
			});
		}
	}

	await persistAuditResults();

	log.success("Pipeline complete");
}

async function catchStageFailure({
	stage,
	site,
	error,
}: {
	stage: NonNullable<schema.siteQueue.select["stage"]>;
	site: { id: string; name: string };
	error: unknown;
}) {
	let errorMessage = "Unknown";

	if (error && typeof error === "object") {
		if ("message" in error && typeof error.message === "string") {
			errorMessage = error.message;
		}
	}

	await db
		.update(schema.siteQueue.table)
		.set({ stage, status: "failed", errorMessage })
		.where(dz.eq(schema.siteQueue.table.id, site.id));

	log.error(
		`Stage '${stage}' failed for '${site.name}.' Reason '${errorMessage}'`,
	);
}
