import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as DataSchema from "~/schema";
import type * as DataSchemaTypes from "~/schema/types";

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
	throw new Error("DATABASE_URL is missing from environment variables");
}

/**
 * Cache the database connection in development. This avoids creating a new connection on every HMR
 * update.
 */
const globalForDb = globalThis as unknown as {
	conn: postgres.Sql | undefined;
};

const conn = globalForDb.conn ?? postgres(DATABASE_URL);

if (process.env.NODE_ENV !== "production") globalForDb.conn = conn;

export const db = drizzle(conn, {
	schema: DataSchema,
	casing: "snake_case",
	logger: process.env.NODE_ENV === "development",
});

export const schema = {
	assessment: {
		table: DataSchema.assessment,
		insert: DataSchema.assessmentInsertSchema,
		select: DataSchema.assessmentSelectSchema,
		update: DataSchema.assessmentUpdateSchema,
	},
	company: {
		table: DataSchema.company,
		insert: DataSchema.companyInsertSchema,
		select: DataSchema.companySelectSchema,
		update: DataSchema.companyUpdateSchema,
	},
	auditMetric: {
		table: DataSchema.auditMetric,
		insert: DataSchema.auditMetricInsertSchema,
		select: DataSchema.auditMetricSelectSchema,
		update: DataSchema.auditMetricUpdateSchema,
	},
	audit: {
		table: DataSchema.audit,
		insert: DataSchema.auditInsertSchema,
		select: DataSchema.auditSelectSchema,
		update: DataSchema.auditUpdateSchema,
	},
	lighthouseReport: {
		table: DataSchema.lighthouseReport,
		insert: DataSchema.lighthouseReportInsertSchema,
		select: DataSchema.lighthouseReportSelectSchema,
		update: DataSchema.lighthouseReportUpdateSchema,
	},
	siteQueue: {
		table: DataSchema.siteQueue,
		insert: DataSchema.siteQueueInsertSchema,
		select: DataSchema.siteQueueSelectSchema,
		update: DataSchema.siteQueueUpdateSchema,
	},
} as const;

export namespace schema {
	export namespace assessment {
		export type insert = DataSchemaTypes.AssessmentInsert;
		export type update = DataSchemaTypes.AssessmentUpdate;
		export type select = DataSchemaTypes.AssessmentSelect;
	}
	export namespace company {
		export type insert = DataSchemaTypes.CompanyInsert;
		export type update = DataSchemaTypes.CompanyUpdate;
		export type select = DataSchemaTypes.CompanySelect;
	}
	export namespace auditMetric {
		export type insert = DataSchemaTypes.AuditMetricInsert;
		export type update = DataSchemaTypes.AuditMetricUpdate;
		export type select = DataSchemaTypes.AuditMetricSelect;
	}
	export namespace audit {
		export type insert = DataSchemaTypes.AuditInsert;
		export type update = DataSchemaTypes.AuditUpdate;
		export type select = DataSchemaTypes.AuditSelect;
	}
	export namespace lighthouseReport {
		export type insert = DataSchemaTypes.LighthouseReportInsert;
		export type update = DataSchemaTypes.LighthouseReportUpdate;
		export type select = DataSchemaTypes.LighthouseReportSelect;
	}
	export namespace siteQueue {
		export type insert = DataSchemaTypes.SiteQueueInsert;
		export type update = DataSchemaTypes.SiteQueueUpdate;
		export type select = DataSchemaTypes.SiteQueueSelect;
	}
}

export * as dz from "drizzle-orm";

export { uuid } from "~/lib/uuid";
