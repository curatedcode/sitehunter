import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import dayjs from "dayjs";
import { useTRPC } from "~/trpc/react";

export const Route = createFileRoute("/companies/$companyId")({
	component: RouteComponent,
	loader: async ({ context, params }) => {
		if (!params.companyId) return;
		await context.queryClient.prefetchQuery(
			context.trpc.company.one.queryOptions({ id: params.companyId }),
		);
	},
});

function RouteComponent() {
	const params = Route.useParams();
	const trpc = useTRPC();
	const { data, status } = useQuery(
		trpc.company.one.queryOptions({ id: params.companyId ?? "IGNORE" }),
	);

	if (!params.companyId) {
		return (
			<div className="grid gap-3">
				<p>Unable to find that company. Please try again.</p>
				<Link to="/">Home</Link>
			</div>
		);
	}

	if (status === "pending") {
		return <div className="text-xl">Loading data</div>;
	}

	if (status === "error" || !data) {
		return <div className="text-red-500">Error loading data</div>;
	}

	const {
		name,
		website,
		address,
		categories,
		createdAt,
		updatedAt,
		email,
		phone,
		sourceUrl,
	} = data;

	return (
		<main className="mx-auto flex max-w-6xl flex-col gap-6">
			<div>
				<h1 title={name}>{name}</h1>
				<div className="flex gap-1">
					<span>Categories</span>
					{categories.length ? (
						<ul className="flex flex-wrap gap-1.5">
							{categories.map((v) => (
								<li
									key={v}
									className="rounded-full border border-black/30 px-1 py-0.5 text-sm"
								>
									{v}
								</li>
							))}
						</ul>
					) : (
						<span>Unavailable</span>
					)}
				</div>
			</div>
			<div>
				<Node
					label="Website"
					node={
						website ? (
							<a
								href={website}
								referrerPolicy="no-referrer"
								rel="noopener"
								target="_blank"
								className="transition-[text-decoration-color] [text-decoration:underline_1px_rgba(0,0,0,0)] hover:decoration-inherit"
							>
								{website}
							</a>
						) : undefined
					}
				/>
				<Node label="Phone" node={phone} />
				<Node label="Email" node={email} />
				<Node label="Address" node={address} />
				<Node
					label="Source"
					node={
						<a
							href={sourceUrl}
							referrerPolicy="no-referrer"
							rel="noopener"
							target="_blank"
							className="transition-[text-decoration-color] [text-decoration:underline_1px_rgba(0,0,0,0)] hover:decoration-inherit"
						>
							{new URL(sourceUrl).hostname}
						</a>
					}
				/>
				<Node
					label="Created"
					node={`${dayjs(createdAt).format("dddd - MMM DD, YYYY")} @ ${dayjs(createdAt).format("h:mm:s")}`}
				/>
				<Node
					label="Updated"
					node={`${dayjs(updatedAt).format("dddd - MMM DD, YYYY")} @ ${dayjs(updatedAt).format("h:mm:s")}`}
				/>
			</div>
		</main>
	);
}

function Node({
	label,
	node,
}: {
	label: string;
	node: React.ReactNode | string | undefined;
}) {
	const nodeRender =
		typeof node === "string" ? (
			<span>{node}</span>
		) : typeof node === "undefined" ? undefined : (
			node
		);

	return (
		<div className="flex">
			<span className="w-21">{label}</span>
			{nodeRender ?? <span className="text-neutral-500">Unavailable</span>}
		</div>
	);
}
