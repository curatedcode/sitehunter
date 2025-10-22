import "dotenv/config";
import { db, dz, schema, uuid } from "@sitehunter/db";
import { log } from "~/lib/log";
import { calculateSiteScore } from "~/site-score/calculate-site-score";

type RowWithId<T> = T & { id: string };

type DataToInsert = {
	companies: RowWithId<schema.company.insert>[];
	lighthouseReports: RowWithId<schema.lighthouseReport.insert>[];
	audits: RowWithId<schema.audit.insert>[];
	auditMetrics: schema.auditMetric.insert[];
	assessments: schema.assessment.insert[];
};

interface SiteWithWebsite extends schema.siteQueue.select {
	stage: "llm";
	status: "complete";
	lhReports: NonNullable<schema.siteQueue.select["lhReports"]>;
	screenshotPaths: NonNullable<schema.siteQueue.select["screenshotPaths"]>;
	audits: NonNullable<schema.siteQueue.select["audits"]>;
}

interface SiteWithoutWebsite extends schema.siteQueue.select {
	stage: null;
	status: "complete";
	lhReports: null;
	screenshotPaths: null;
	audits: null;
	errorMessage: null;
	completedAt: Date;
}

export async function persistAuditResults() {
	const BATCH_SIZE = 50;

	const sitesWithWebsite = (await db
		.select()
		.from(schema.siteQueue.table)
		.where(
			dz.and(
				dz.eq(schema.siteQueue.table.stage, "llm"),
				dz.eq(schema.siteQueue.table.status, "complete"),
				dz.isNotNull(schema.siteQueue.table.lhReports),
				dz.isNotNull(schema.siteQueue.table.screenshotPaths),
				dz.isNotNull(schema.siteQueue.table.audits),
				dz.isNull(schema.siteQueue.table.errorMessage),
				dz.isNotNull(schema.siteQueue.table.completedAt),
			),
		)) as SiteWithWebsite[];

	const sitesWithoutWebsite = (await db
		.select()
		.from(schema.siteQueue.table)
		.where(
			dz.and(
				dz.isNull(schema.siteQueue.table.stage),
				dz.eq(schema.siteQueue.table.status, "complete"),
				dz.isNull(schema.siteQueue.table.lhReports),
				dz.isNull(schema.siteQueue.table.screenshotPaths),
				dz.isNull(schema.siteQueue.table.audits),
				dz.isNull(schema.siteQueue.table.errorMessage),
				dz.isNotNull(schema.siteQueue.table.completedAt),
			),
		)) as SiteWithoutWebsite[];

	log.info(
		"Persisting completed sites into database",
		0,
		sitesWithWebsite.length + sitesWithoutWebsite.length,
	);

	if (sitesWithoutWebsite.length) {
		const companies = sitesWithoutWebsite.map(
			(site): schema.company.insert => site.data,
		);
		await db.insert(schema.company.table).values(companies);

		log.info(`Inserted companies without website`, undefined, companies.length);
	}

	for (let i = 0; i < sitesWithWebsite.length; i += BATCH_SIZE) {
		const batch = sitesWithWebsite.slice(i, i + BATCH_SIZE);

		const dataToInsert: DataToInsert = {
			assessments: [],
			auditMetrics: [],
			audits: [],
			companies: [],
			lighthouseReports: [],
		};

		for (const site of batch) {
			const company: DataToInsert["companies"][number] = {
				...site.data,
				id: uuid(),
			};

			const lhReportDesktop: DataToInsert["lighthouseReports"][number] = {
				id: uuid(),
				companyId: company.id,
				rawData: site.lhReports.desktop,
				performanceScore: site.lhReports.desktop.categories.performance?.score,
				accessibilityScore:
					site.lhReports.desktop.categories.accessibility?.score,
				bestPracticesScore:
					site.lhReports.desktop.categories["best-practices"]?.score,
				seoScore: site.lhReports.desktop.categories.seo?.score,
			};

			const lhReportMobile: DataToInsert["lighthouseReports"][number] = {
				id: uuid(),
				companyId: company.id,
				rawData: site.lhReports.mobile,
				performanceScore: site.lhReports.mobile.categories.performance?.score,
				accessibilityScore:
					site.lhReports.mobile.categories.accessibility?.score,
				bestPracticesScore:
					site.lhReports.mobile.categories["best-practices"]?.score,
				seoScore: site.lhReports.mobile.categories.seo?.score,
			};

			const auditDesktop: DataToInsert["audits"][number] = {
				id: uuid(),
				companyId: company.id,
				screenshots: {
					hero: site.screenshotPaths.desktop.hero,
					belowFold: site.screenshotPaths.desktop.belowFold,
				},
				viewport: "desktop",
			};

			const auditMobile: DataToInsert["audits"][number] = {
				companyId: company.id,
				id: uuid(),
				screenshots: {
					hero: site.screenshotPaths.mobile.hero,
					belowFold: site.screenshotPaths.mobile.belowFold,
				},
				viewport: "mobile",
			};

			const siteScore = calculateSiteScore({
				design: {
					desktop: {
						hero: site.audits.desktop.hero,
						belowFold: site.audits.desktop.belowFold,
					},
					mobile: {
						hero: site.audits.mobile.hero,
						belowFold: site.audits.mobile.belowFold,
					},
				},
				lighthouse: {
					desktop: site.lhReports.desktop,
					mobile: site.lhReports.mobile,
				},
			});

			const allMetrics = [
				...site.audits.desktop.hero,
				...site.audits.desktop.belowFold,
				...site.audits.mobile.hero,
				...site.audits.mobile.belowFold,
			];

			for (const metric of allMetrics) {
				const audit = metric.viewport === "mobile" ? auditDesktop : auditMobile;
				dataToInsert.auditMetrics.push({
					auditId: audit.id,
					...metric,
				});
			}

			const assessment: DataToInsert["assessments"][number] = {
				companyId: company.id,
				desktopDesignAuditId: auditDesktop.id,
				mobileDesignAuditId: auditMobile.id,
				desktopLhReportId: lhReportDesktop.id,
				mobileLhReportId: lhReportMobile.id,
				overallScore: siteScore.overall,
				algorithmVersion: "v1.0.0",
				rawData: siteScore,
				status: "current",
				calculatedAt: new Date(),
			};

			dataToInsert.assessments.push(assessment);
			dataToInsert.audits.push(auditDesktop);
			dataToInsert.audits.push(auditMobile);
			dataToInsert.companies.push(company);
			dataToInsert.lighthouseReports.push(lhReportDesktop);
			dataToInsert.lighthouseReports.push(lhReportMobile);
		}

		log.info(
			`Completed batch`,
			Math.floor(i / BATCH_SIZE) + 1,
			Math.floor(sitesWithWebsite.length / BATCH_SIZE) + 1,
		);

		const insertRow = async (
			label: string,
			arr: unknown[],
			prom: Promise<unknown>,
		) => {
			if (arr.length) {
				log.info(`Inserting ${label} rows`, undefined, arr.length);
				await prom;
			} else {
				log.warn(`Unable to insert ${label} rows. Received (0)`);
			}
		};

		await insertRow(
			"company",
			dataToInsert.companies,
			db.insert(schema.company.table).values(dataToInsert.companies),
		);

		await insertRow(
			"lighthouse report",
			dataToInsert.lighthouseReports,
			db
				.insert(schema.lighthouseReport.table)
				.values(dataToInsert.lighthouseReports),
		);

		await insertRow(
			"audit",
			dataToInsert.companies,
			db.insert(schema.audit.table).values(dataToInsert.audits),
		);

		await insertRow(
			"audit metric",
			dataToInsert.companies,
			db.insert(schema.auditMetric.table).values(dataToInsert.auditMetrics),
		);

		await insertRow(
			"assessment",
			dataToInsert.assessments,
			db.insert(schema.assessment.table).values(dataToInsert.assessments),
		);

		const totalSites = sitesWithWebsite.length + sitesWithoutWebsite.length;
		if (totalSites) {
			await db
				.update(schema.siteQueue.table)
				.set({ stage: undefined, status: "archived" })
				.where(
					dz.inArray(
						schema.siteQueue.table.id,
						[...sitesWithWebsite, ...sitesWithoutWebsite].map((v) => v.id),
					),
				);
			log.info("Archived sites", undefined, totalSites);
		} else {
			log.warn("Unable to archive sites. Received (0)");
		}
	}
}
