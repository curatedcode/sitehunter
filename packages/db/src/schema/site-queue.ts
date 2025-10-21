import { pgEnum, pgTable } from "drizzle-orm/pg-core";
import {
	createInsertSchema,
	createSelectSchema,
	createUpdateSchema,
} from "drizzle-zod";
import type { Result as LhResult } from "lighthouse";
import type z from "zod";
import { defaultTableColumns } from "~/default-table-columns";
import type { CompanyInsert } from "~/schema/company";

export const siteQueueStatusEnum = pgEnum("site_queue_status", [
	"pending",
	"processing",
	"complete",
	"failed",
	"archived",
]);
export const siteQueueStageEnum = pgEnum("site_queue_stage", [
	"lighthouse",
	"screenshots",
	"llm",
]);

type SiteQueueData = Omit<
	CompanyInsert,
	"id" | "createdAt" | "updatedAt" | "deletedAt"
>;

type SiteQueueLhReports = {
	desktop: LhResult;
	mobile: LhResult;
};

type SiteQueueScreenshotPaths = {
	desktop: {
		hero: string;
		belowFold: string[];
	};
	mobile: {
		hero: string;
		belowFold: string[];
	};
};

type SiteQueueAudit = {
	desktop: {
		hero: {
			section: "hero";
			viewport: "desktop";
			score: number;
			name: string;
			reasons: string[];
		}[];
		belowFold: {
			section: "below_fold";
			viewport: "desktop";
			score: number;
			name: string;
			reasons: string[];
		}[];
	};
	mobile: {
		hero: {
			section: "hero";
			viewport: "mobile";
			score: number;
			name: string;
			reasons: string[];
		}[];
		belowFold: {
			section: "below_fold";
			viewport: "mobile";
			score: number;
			name: string;
			reasons: string[];
		}[];
	};
};

export const siteQueue = pgTable("site_queue", (d) => ({
	status: siteQueueStatusEnum().notNull(),
	stage: siteQueueStageEnum(),
	lhReports: d.jsonb().$type<SiteQueueLhReports>(),
	screenshotPaths: d.jsonb().$type<SiteQueueScreenshotPaths>(),
	audits: d.jsonb().$type<SiteQueueAudit>(),
	errorMessage: d.text(),
	retryCount: d.integer(),
	completedAt: d.timestamp({ withTimezone: true }),
	data: d.jsonb().$type<SiteQueueData>().notNull(),
	...defaultTableColumns(d),
}));

export const siteQueueInsertSchema = createInsertSchema(siteQueue);
export const siteQueueUpdateSchema = createUpdateSchema(siteQueue);
export const siteQueueSelectSchema = createSelectSchema(siteQueue);

export type SiteQueueInsert = z.infer<typeof siteQueueInsertSchema>;
export type SiteQueueUpdate = z.infer<typeof siteQueueUpdateSchema>;
export type SiteQueueSelect = z.infer<typeof siteQueueSelectSchema>;
