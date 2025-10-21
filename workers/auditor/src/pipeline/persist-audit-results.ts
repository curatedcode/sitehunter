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

	const archivableSites: DataToInsert = {
		assessments: [],
		auditMetrics: [],
		audits: [],
		companies: [],
		lighthouseReports: [],
	};

	for (const site of sitesWithoutWebsite) {
		archivableSites.companies.push({
			...site.data,
			id: uuid(),
		});
	}

	for (const site of sitesWithWebsite) {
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
			accessibilityScore: site.lhReports.mobile.categories.accessibility?.score,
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
			archivableSites.auditMetrics.push({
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

		archivableSites.assessments.push(assessment);
		archivableSites.audits.push(auditDesktop);
		archivableSites.audits.push(auditMobile);
		archivableSites.companies.push(company);
		archivableSites.lighthouseReports.push(lhReportDesktop);
		archivableSites.lighthouseReports.push(lhReportMobile);
	}

	if (archivableSites.companies.length) {
		log.info("Inserting company rows", 0, archivableSites.companies.length);
		await db.insert(schema.company.table).values(archivableSites.companies);
	} else {
		log.warn("Unable to insert company rows. Received (0)");
	}

	if (archivableSites.lighthouseReports.length) {
		log.info(
			"Inserting lighthouse report rows",
			0,
			archivableSites.lighthouseReports.length,
		);
		await db
			.insert(schema.lighthouseReport.table)
			.values(archivableSites.lighthouseReports);
	} else {
		log.warn("Unable to insert lighthouse report rows. Received (0)");
	}

	if (archivableSites.audits.length) {
		log.info("Inserting audit rows", 0, archivableSites.audits.length);
		await db.insert(schema.audit.table).values(archivableSites.audits);
	} else {
		log.warn("Unable to insert audit rows. Received (0)");
	}

	if (archivableSites.auditMetrics.length) {
		log.info(
			"Inserting audit metric rows",
			0,
			archivableSites.auditMetrics.length,
		);
		await db
			.insert(schema.auditMetric.table)
			.values(archivableSites.auditMetrics);
	} else {
		log.warn("Unable to insert audit metric rows. Received (0)");
	}

	if (archivableSites.assessments.length) {
		log.info(
			"Inserting assessment rows",
			0,
			archivableSites.assessments.length,
		);
		await db
			.insert(schema.assessment.table)
			.values(archivableSites.assessments);
	} else {
		log.warn("Unable to insert assessment rows. Received (0)");
	}

	if (archivableSites.companies.length) {
		await db
			.update(schema.siteQueue.table)
			.set({ stage: undefined, status: "archived" })
			.where(
				dz.inArray(
					schema.siteQueue.table.id,
					[...sitesWithWebsite, ...sitesWithoutWebsite].map((v) => v.id),
				),
			);
		log.info("Archived sites", undefined, archivableSites.companies.length);
	} else {
		log.warn("Unable to archive sites. Received (0)");
	}
}
