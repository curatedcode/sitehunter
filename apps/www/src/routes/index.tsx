import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { type RouterOutputs, useTRPC } from "~/trpc/react";

export const Route = createFileRoute("/")({
	component: RouteComponent,
	loader: async ({ context }) => {
		await context.queryClient.prefetchQuery(
			context.trpc.siteQueue.stats.queryOptions(),
		);
	},
});

function RouteComponent() {
	const trpc = useTRPC();
	const { data, status } = useQuery(trpc.siteQueue.stats.queryOptions());

	if (status === "pending") {
		return <div className="text-xl">Loading data</div>;
	}

	if (status === "error" || !data) {
		return <div className="text-red-500">Error loading data</div>;
	}

	const { totals, failures } = data;

	return (
		<main className="mx-auto flex flex-col items-center gap-12">
			<div className="flex flex-col gap-3">
				<h1 className="font-medium text-lg">Stats</h1>
				<div className="flex flex-wrap justify-center gap-6">
					<StatCard
						label="Total Pending"
						description="Sites waiting to be ran through the pipeline"
						value={totals.pending}
					/>
					<StatCard
						label="Total Processing"
						description="Sites going through a pipeline stage"
						value={totals.processing}
					/>
					<StatCard
						label="Total Complete"
						description="Sites that have completed a pipeline stage"
						value={totals.complete}
					/>
					<StatCard
						label="Total Failed"
						description="Sites that failed a pipeline stage"
						value={totals.failed}
					/>
					<StatCard
						label="Total Archived"
						description="Sites that completed the pipeline and persisted in the database"
						value={totals.archived}
					/>
				</div>
			</div>
			<div className="flex flex-col gap-3">
				<h1 className="font-medium text-lg">Failed</h1>
				<div className="mx-auto grid max-w-7xl justify-items-center gap-6 md:grid-cols-2 lg:grid-cols-3">
					{failures.map((v) => (
						<FailureCard key={v.id} {...v} />
					))}
				</div>
			</div>
		</main>
	);
}

function FailureCard({
	id,
	errorMessage,
	data,
}: RouterOutputs["siteQueue"]["stats"]["failures"][number]) {
	return (
		<div className="flex w-full max-w-md flex-col gap-3 rounded-md border px-4 py-2">
			<div className="grid gap-0.5">
				<span className="font-medium">Id</span>
				<span className="pl-1">{id}</span>
			</div>
			<div className="grid gap-0.5">
				<span className="font-medium">Company</span>
				<span className="pl-1">{data.name}</span>
			</div>
			<div className="grid gap-0.5">
				<span className="font-medium">Website</span>
				<span className="pl-1">{data.website ?? "Unavailable"}</span>
			</div>
			<div className="grid gap-0.5">
				<span className="font-medium">Error</span>
				<p className="break-all pl-1">{errorMessage}</p>
			</div>
		</div>
	);
}

function StatCard({
	label,
	value,
	description,
}: {
	label: string;
	value: number;
	description: string;
}) {
	return (
		<div className="flex flex-col gap-3 rounded-md border px-4 py-2">
			<div className="flex items-center gap-1.5">
				<div title={description}>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="24"
						height="24"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden={true}
						className="size-5"
					>
						<circle cx="12" cy="12" r="10" />
						<path d="M12 16v-4" />
						<path d="M12 8h.01" />
					</svg>
				</div>
				<h1>{label}</h1>
			</div>
			<span className="self-center font-medium text-lg">{value}</span>
		</div>
	);
}
