import z from "zod";
import { AuditDetails } from "~/lib/lighthouse-schemas/v13/types/audit-details";

const ScoreDisplayMode = z.enum([
	"numeric",
	"metricSavings",
	"binary",
	"manual",
	"informative",
	"notApplicable",
	"error",
]);

export const MetricSavings = z.partialRecord(z.string(), z.number());

export const AuditResult = z.object({
	displayValue: z.string().optional(),
	explanation: z.string().optional(),
	errorMessage: z.string().optional(),
	errorStack: z.string().optional(),
	warnings: z.array(z.string()).optional(),
	score: z.number().nullable(),
	scoreDisplayMode: ScoreDisplayMode,
	title: z.string(),
	id: z.string(),
	description: z.string().optional(),
	numericValue: z.number().optional(),
	numericUnit: z.string().optional(),
	details: AuditDetails.optional(),
	metricSavings: MetricSavings.optional(),
	scoringOptions: z
		.object({
			p10: z.number(),
			median: z.number().optional(),
		})
		.optional(),
	guidanceLevel: z.number().optional(),
	replacesAudits: z.array(z.string()).optional(),
});
