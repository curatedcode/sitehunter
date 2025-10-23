import { dz, schema } from "@sitehunter/db";
import z from "zod";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

export const assessmentRouter = createTRPCRouter({
	infinite: publicProcedure
		.input(z.object({ cursor: z.string().optional() }))
		.query(async ({ ctx, input }) => {
			const data = await ctx.db.query.assessment.findMany({
				where: input.cursor
					? dz.gt(schema.assessment.table.id, input.cursor)
					: undefined,
				with: {
					company: true,
				},
				limit: 20,
				orderBy: [dz.asc(schema.assessment.table.overallScore)],
			});

			return {
				data,
				prevCursor: input.cursor,
				nextCursor: data[data.length - 1]?.id,
			};
		}),
	one: publicProcedure
		.input(z.object({ id: z.string() }))
		.query(async ({ ctx, input }) => {
			if (input.id === "IGNORE") return;

			const data = await ctx.db.query.assessment.findFirst({
				where: dz.eq(schema.assessment.table.id, input.id),
				with: {
					company: true,
					desktopAudit: {
						with: {
							auditMetrics: true,
						},
					},
					desktopLighthouse: true,
					mobileAudit: {
						with: {
							auditMetrics: true,
						},
					},
					mobileLighthouse: true,
				},
			});

			return data;
		}),
});
