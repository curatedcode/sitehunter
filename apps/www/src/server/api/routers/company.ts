import { dz, schema } from "@sitehunter/db";
import z from "zod";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

export const companyRouter = createTRPCRouter({
	infinite: publicProcedure
		.input(z.object({ cursor: z.string().optional() }))
		.query(async ({ ctx, input }) => {
			const data = await ctx.db.query.company.findMany({
				where: input.cursor
					? dz.gt(schema.company.table.id, input.cursor)
					: undefined,
				limit: 20,
				orderBy: [dz.asc(schema.company.table.updatedAt)],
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

			const data = await ctx.db.query.company.findFirst({
				where: dz.eq(schema.company.table.id, input.id),
			});

			return data;
		}),
});
