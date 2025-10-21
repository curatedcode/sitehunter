import { relations } from "drizzle-orm";
import { pgEnum, pgTable } from "drizzle-orm/pg-core";
import {
	createInsertSchema,
	createSelectSchema,
	createUpdateSchema,
} from "drizzle-zod";
import type z from "zod";
import { defaultTableColumns } from "~/default-table-columns";
import { auditMetric } from "~/schema/audit-metric";
import { company } from "~/schema/company";

export const viewportEnum = pgEnum("device_type", ["mobile", "desktop"]);

type AuditScreenshots = {
	hero: string;
	belowFold: string[];
};

export const audit = pgTable("audit", (d) => ({
	companyId: d
		.text()
		.notNull()
		.references(() => company.id, { onDelete: "cascade" }),
	screenshots: d.jsonb().$type<AuditScreenshots>().notNull(),
	viewport: viewportEnum().notNull(),
	...defaultTableColumns(d),
}));

export const auditRelations = relations(audit, ({ one, many }) => ({
	company: one(company, {
		fields: [audit.companyId],
		references: [company.id],
	}),
	auditMetrics: many(auditMetric),
}));

export const auditInsertSchema = createInsertSchema(audit);
export const auditUpdateSchema = createUpdateSchema(audit);
export const auditSelectSchema = createSelectSchema(audit);

export type AuditInsert = z.infer<typeof auditInsertSchema>;
export type AuditUpdate = z.infer<typeof auditUpdateSchema>;
export type AuditSelect = z.infer<typeof auditSelectSchema>;
