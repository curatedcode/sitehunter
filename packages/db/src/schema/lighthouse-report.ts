import { relations } from "drizzle-orm";
import { pgTable } from "drizzle-orm/pg-core";
import {
	createInsertSchema,
	createSelectSchema,
	createUpdateSchema,
} from "drizzle-zod";
import type { Result as LhResult } from "lighthouse";
import type z from "zod";
import { defaultTableColumns } from "~/default-table-columns";
import { company } from "~/schema/company";

export const lighthouseReport = pgTable("lighthouse_report", (d) => ({
	companyId: d
		.text()
		.notNull()
		.references(() => company.id, { onDelete: "cascade" }),
	performanceScore: d.numeric({ mode: "number", precision: 5, scale: 2 }),
	accessibilityScore: d.numeric({ mode: "number", precision: 5, scale: 2 }),
	bestPracticesScore: d.numeric({ mode: "number", precision: 5, scale: 2 }),
	seoScore: d.numeric({ mode: "number", precision: 5, scale: 2 }),
	rawData: d.jsonb().notNull().$type<LhResult>(),
	...defaultTableColumns(d),
}));

export const lighthouseReportRelations = relations(
	lighthouseReport,
	({ one }) => ({
		company: one(company, {
			fields: [lighthouseReport.companyId],
			references: [company.id],
		}),
	}),
);

export const lighthouseReportInsertSchema =
	createInsertSchema(lighthouseReport);
export const lighthouseReportUpdateSchema =
	createUpdateSchema(lighthouseReport);
export const lighthouseReportSelectSchema =
	createSelectSchema(lighthouseReport);

export type LighthouseReportInsert = z.infer<
	typeof lighthouseReportInsertSchema
>;
export type LighthouseReportUpdate = z.infer<
	typeof lighthouseReportUpdateSchema
>;
export type LighthouseReportSelect = z.infer<
	typeof lighthouseReportSelectSchema
>;
