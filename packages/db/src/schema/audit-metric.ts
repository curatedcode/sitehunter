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

export const auditMetricSectionEnum = pgEnum("audit_metric_section", [
	"hero",
	"below_fold",
]);

export const auditMetric = pgTable(
	"audit_metric",
	(d) => ({
		auditId: d
			.text()
			.notNull()
			.references(() => audit.id, { onDelete: "cascade" }),
		name: d.text().notNull(),
		score: d.integer().notNull(),
		reasons: d.text().array().notNull(),
		section: auditMetricSectionEnum().notNull(),
		...defaultTableColumns(d),
	}),
	(t) => [check("score_check", sql`${t.score} >= 0 AND ${t.score} <= 100`)],
);

export const auditMetricRelations = relations(auditMetric, ({ one }) => ({
	audit: one(audit, {
		fields: [auditMetric.auditId],
		references: [audit.id],
	}),
}));

export const auditMetricInsertSchema = createInsertSchema(auditMetric);
export const auditMetricUpdateSchema = createUpdateSchema(auditMetric);
export const auditMetricSelectSchema = createSelectSchema(auditMetric);

export type AuditMetricInsert = z.infer<typeof auditMetricInsertSchema>;
export type AuditMetricUpdate = z.infer<typeof auditMetricUpdateSchema>;
export type AuditMetricSelect = z.infer<typeof auditMetricSelectSchema>;
