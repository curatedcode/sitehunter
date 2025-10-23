import { createRouter } from "@tanstack/react-router";
import { setupRouterSsrQueryIntegration } from "@tanstack/react-router-ssr-query";
import { getTRPCContext, TRPCReactProvider } from "~/trpc/react";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
	const rqContext = getTRPCContext();

	const router = createRouter({
		routeTree,
		context: { ...rqContext },
		defaultPreload: "intent",
		Wrap: (props: { children: React.ReactNode }) => {
			return (
				<TRPCReactProvider {...rqContext}>{props.children}</TRPCReactProvider>
			);
		},
	});

	setupRouterSsrQueryIntegration({
		router,
		queryClient: rqContext.queryClient,
	});

	return router;
};
