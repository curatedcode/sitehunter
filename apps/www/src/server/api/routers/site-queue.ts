import type { schema } from "@sitehunter/db";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

export const siteQueueRouter = createTRPCRouter({
	stats: publicProcedure.query(async ({ ctx }) => {
		const data = await ctx.db.query.siteQueue.findMany({
			columns: {
				id: true,
				status: true,
				errorMessage: true,
				data: true,
			},
		});

		const initialTotal = {
			pending: 0,
			processing: 0,
			complete: 0,
			failed: 0,
			archived: 0,
		};

		const totals = data.reduce((acc, curr) => {
			switch (curr.status) {
				case "pending": {
					acc.pending += 1;
					break;
				}
				case "processing": {
					acc.processing += 1;
					break;
				}
				case "complete": {
					acc.complete += 1;
					break;
				}
				case "failed": {
					acc.failed += 1;
					break;
				}
				case "archived": {
					acc.archived += 1;
					break;
				}
			}
			return acc;
		}, initialTotal);

		type FailedEntry = {
			id: string;
			status: "failed";
			errorMessage: string;
			data: schema.siteQueue.select["data"];
		};

		return {
			totals,
			failures: data.filter(
				(v): v is FailedEntry => typeof v.errorMessage === "string",
			),
		};
	}),
});
