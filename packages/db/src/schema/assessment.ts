import { relations, sql } from "drizzle-orm";
import { check, pgEnum, pgTable } from "drizzle-orm/pg-core";
import {
	createInsertSchema,
	createSelectSchema,
	createUpdateSchema,
} from "drizzle-zod";
import type z from "zod";
import { defaultTableColumns } from "~/default-table-columns";
import { audit } from "~/schema/audit";
import { company } from "~/schema/company";
import { lighthouseReport } from "~/schema/lighthouse-report";

export const assessmentStatusEnum = pgEnum("assessment_status", [
	"current",
	"outdated",
	"recalculating",
]);

type AssessmentRawData = {
	design: {
		desktop: {
			heroAvg: number;
			belowFoldAvg: number;
			overall: number;
		};
		mobile: {
			heroAvg: number;
			belowFoldAvg: number;
			overall: number;
		};
		overall: number;
	};
	lighthouse: {
		desktop: {
			performance?: number | null;
			accessibility?: number | null;
			bestPractices?: number | null;
			seo?: number | null;
			overall: number;
		};
		mobile: {
			performance?: number | null;
			accessibility?: number | null;
			bestPractices?: number | null;
			seo?: number | null;
			overall: number;
		};
		overall: number;
		excluded?: {
			desktop: ("performance" | "accessibility" | "best-practices" | "seo")[];
			mobile: ("performance" | "accessibility" | "best-practices" | "seo")[];
		};
	};
	overall: number;
	weights: {
		design: {
			desktop: {
				hero: number;
				belowFold: number;
				overall: number;
			};
			mobile: {
				hero: number;
				belowFold: number;
				overall: number;
			};
			overall: number;
		};
		lighthouse: {
			desktop: {
				performance: number;
				accessibility: number;
				bestPractices: number;
				seo: number;
				overall: number;
			};
			mobile: {
				performance: number;
				accessibility: number;
				bestPractices: number;
				seo: number;
				overall: number;
			};
			overall: number;
		};
	};
};

export const assessment = pgTable(
	"assessment",
	(d) => ({
		companyId: d
			.text()
			.notNull()
			.references(() => company.id, { onDelete: "cascade" }),
		desktopDesignAuditId: d
			.text()
			.notNull()
			.references(() => audit.id, { onDelete: "cascade" }),
		mobileDesignAuditId: d
			.text()
			.notNull()
			.references(() => audit.id, { onDelete: "cascade" }),
		desktopLhReportId: d
			.text()
			.notNull()
			.references(() => lighthouseReport.id, { onDelete: "cascade" }),
		mobileLhReportId: d
			.text()
			.notNull()
			.references(() => lighthouseReport.id, { onDelete: "cascade" }),
		overallScore: d
			.numeric({ mode: "number", precision: 5, scale: 2 })
			.notNull(),
		algorithmVersion: d.text().notNull(),
		calculatedAt: d
			.timestamp({ withTimezone: true })
			.$defaultFn(() => sql`CURRENT_TIMESTAMP`)
			.notNull(),
		status: assessmentStatusEnum().notNull(),
		rawData: d.jsonb().$type<AssessmentRawData>().notNull(),
		...defaultTableColumns(d),
	}),
	(t) => [
		check(
			"overall_score_check",
			sql`${t.overallScore} >= 0 AND ${t.overallScore} <= 100`,
		),
	],
);

export const assessmentRelations = relations(assessment, ({ one }) => ({
	company: one(company, {
		fields: [assessment.companyId],
		references: [company.id],
	}),
	desktopAudit: one(audit, {
		fields: [assessment.desktopDesignAuditId],
		references: [audit.id],
	}),
	mobileAudit: one(audit, {
		fields: [assessment.mobileDesignAuditId],
		references: [audit.id],
	}),
	desktopLighthouse: one(lighthouseReport, {
		fields: [assessment.desktopLhReportId],
		references: [lighthouseReport.id],
	}),
	mobileLighthouse: one(lighthouseReport, {
		fields: [assessment.mobileLhReportId],
		references: [lighthouseReport.id],
	}),
}));

export const assessmentInsertSchema = createInsertSchema(assessment);
export const assessmentUpdateSchema = createUpdateSchema(assessment);
export const assessmentSelectSchema = createSelectSchema(assessment);

export type AssessmentInsert = z.infer<typeof assessmentInsertSchema>;
export type AssessmentUpdate = z.infer<typeof assessmentUpdateSchema>;
export type AssessmentSelect = z.infer<typeof assessmentSelectSchema>;
