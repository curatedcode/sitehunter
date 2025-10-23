import { assessmentRouter } from "~/server/api/routers/assessment";
import { companyRouter } from "~/server/api/routers/company";
import { siteQueueRouter } from "~/server/api/routers/site-queue";
import { createCallerFactory, createTRPCRouter } from "~/server/api/trpc";

/**
 * This is the primary router for your server.
 *
 * All routers added in /api/routers should be manually added here.
 */
export const trpcRouter = createTRPCRouter({
	assessment: assessmentRouter,
	company: companyRouter,
	siteQueue: siteQueueRouter,
});

// export type definition of API
export type TRPCRouter = typeof trpcRouter;

/**
 * Create a server-side caller for the tRPC API.
 * @example
 * const trpc = createCaller(createContext);
 * const res = await trpc.post.all();
 *       ^? Post[]
 */
export const createCaller = createCallerFactory(trpcRouter);
