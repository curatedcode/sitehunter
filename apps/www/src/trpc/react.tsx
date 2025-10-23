import type { QueryClient } from "@tanstack/react-query";
import {
	createTRPCClient,
	httpBatchStreamLink,
	loggerLink,
} from "@trpc/client";
import type { inferRouterInputs, inferRouterOutputs } from "@trpc/server";
import {
	createTRPCContext,
	createTRPCOptionsProxy,
} from "@trpc/tanstack-react-query";
import type * as React from "react";
import SuperJSON from "superjson";
import type { TRPCRouter } from "~/server/api/root";
import { createQueryClient } from "./query-client";

export const { TRPCProvider, useTRPC } = createTRPCContext<TRPCRouter>();

let clientQueryClientSingleton: QueryClient | undefined;

const getQueryClient = () => {
	if (typeof window === "undefined") {
		// Server: always make a new query client
		return createQueryClient();
	}
	// Browser: use singleton pattern to avoid creating multiple clients
	clientQueryClientSingleton ??= createQueryClient();

	return clientQueryClientSingleton;
};

/**
 * Inference helper for inputs.
 *
 * @example type HelloInput = RouterInputs['example']['hello']
 */
export type RouterInputs = inferRouterInputs<TRPCRouter>;

/**
 * Inference helper for outputs.
 *
 * @example type HelloOutput = RouterOutputs['example']['hello']
 */
export type RouterOutputs = inferRouterOutputs<TRPCRouter>;

function getBaseUrl() {
	if (typeof window !== "undefined") return window.location.origin;
	return `http://localhost:${process.env.PORT ?? 3000}`;
}

export const trpcClient = createTRPCClient<TRPCRouter>({
	links: [
		loggerLink({
			enabled: (op) =>
				process.env.NODE_ENV === "development" ||
				(op.direction === "down" && op.result instanceof Error),
		}),
		httpBatchStreamLink({
			transformer: SuperJSON,
			url: `${getBaseUrl()}/api/trpc`,
			headers: () => {
				const headers = new Headers();
				headers.set("x-trpc-source", "tanstack-start");
				return headers;
			},
		}),
	],
});

export function getTRPCContext() {
	const queryClient = getQueryClient();

	const serverHelpers = createTRPCOptionsProxy({
		client: trpcClient,
		queryClient: queryClient,
	});

	return {
		queryClient,
		trpc: serverHelpers,
	};
}

export function TRPCReactProvider({
	children,
	queryClient,
}: {
	children: React.ReactNode;
	queryClient: QueryClient;
}) {
	return (
		<TRPCProvider trpcClient={trpcClient} queryClient={queryClient}>
			{children}
		</TRPCProvider>
	);
}
