import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import dayjs from "dayjs";
import { type RouterOutputs, useTRPC } from "~/trpc/react";

export const Route = createFileRoute("/assessments/$assessmentId")({
	component: RouteComponent,
	loader: async ({ context, params }) => {
		if (!params.assessmentId) return;
		await context.queryClient.prefetchQuery(
			context.trpc.assessment.one.queryOptions({ id: params.assessmentId }),
		);
	},
});

function RouteComponent() {
	const params = Route.useParams();

	const trpc = useTRPC();
	const { data, status } = useQuery(
		trpc.assessment.one.queryOptions({
			id: params.assessmentId ?? "IGNORE",
		}),
	);

	if (!params.assessmentId) {
		return (
			<div className="grid gap-3">
				<p>Unable to find that assessment. Please try again.</p>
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

	return (
		<main className="mx-auto flex max-w-6xl flex-col gap-6">
			<div>
				<h1>{data.company.name}</h1>
				<div className="flex gap-1">
					<span>Score</span>
					<span>{Number((data.overallScore * 100).toFixed(2))}</span>
				</div>
			</div>
			<div>
				<Node
					label="Website"
					node={
						data.company.website ? (
							<a
								href={data.company.website}
								referrerPolicy="no-referrer"
								rel="noopener"
								target="_blank"
								className="transition-[text-decoration-color] [text-decoration:underline_1px_rgba(0,0,0,0)] hover:decoration-inherit"
							>
								{data.company.website}
							</a>
						) : undefined
					}
				/>
				<Node label="Phone" node={data.company.phone} />
				<Node label="Email" node={data.company.email} />
				<Node
					label="Source"
					node={
						<a
							href={data.company.sourceUrl}
							referrerPolicy="no-referrer"
							rel="noopener"
							target="_blank"
							className="transition-[text-decoration-color] [text-decoration:underline_1px_rgba(0,0,0,0)] hover:decoration-inherit"
						>
							{new URL(data.company.sourceUrl).hostname}
						</a>
					}
				/>
				<Node
					label="Calculated"
					node={dayjs(data.calculatedAt).format("dddd - MMM DD, YYYY")}
				/>
			</div>
			<div className="flex flex-col gap-6">
				<div>
					<h2 className="mb-3 font-semibold">Lighthouse Reports</h2>
					<div className="grid grid-cols-2 gap-12">
						<div>
							<h3 className="mb-1.5 font-medium">Desktop</h3>
							<LhReport {...data.desktopLighthouse} />
						</div>
						<div>
							<h3 className="mb-1.5 font-medium">Mobile</h3>
							<LhReport {...data.mobileLighthouse} />
						</div>
					</div>
				</div>
				<div>
					<h2 className="mb-3 font-semibold">Design Audits</h2>
					<div className="grid grid-cols-2 gap-12">
						<div>
							<h3 className="mb-1.5 font-medium">Desktop</h3>
							<DesignAudit {...data.desktopAudit} />
						</div>
						<div>
							<h3 className="mb-1.5 font-medium">Mobile</h3>
							<DesignAudit {...data.mobileAudit} />
						</div>
					</div>
				</div>
			</div>
		</main>
	);
}

function LhReport({
	accessibilityScore,
	bestPracticesScore,
	performanceScore,
	seoScore,
}: NonNullable<RouterOutputs["assessment"]["one"]>["desktopLighthouse"]) {
	return (
		<div className="grid gap-3">
			<div className="flex gap-1">
				<span className="w-35">Performance Score</span>
				{performanceScore ? (
					<span>{performanceScore}</span>
				) : (
					<span className="text-neutral-500">Unavailable</span>
				)}
			</div>
			<div className="flex gap-1">
				<span className="w-35">Best Practices Score</span>
				{bestPracticesScore ? (
					<span>{bestPracticesScore}</span>
				) : (
					<span className="text-neutral-500">Unavailable</span>
				)}
			</div>
			<div className="flex gap-1">
				<span className="w-35">Accessibility Score</span>
				{accessibilityScore ? (
					<span>{accessibilityScore}</span>
				) : (
					<span className="text-neutral-500">Unavailable</span>
				)}
			</div>
			<div className="flex gap-1">
				<span className="w-35">SEO Score</span>
				{seoScore ? (
					<span>{seoScore}</span>
				) : (
					<span className="text-neutral-500">Unavailable</span>
				)}
			</div>
		</div>
	);
}

function DesignAudit({
	auditMetrics,
}: NonNullable<RouterOutputs["assessment"]["one"]>["desktopAudit"]) {
	const formatMetricName = (name: string) => {
		const parts = name.split("_");

		return parts
			.map((p) => `${p.charAt(0).toUpperCase()}${p.slice(1)}`)
			.join(" ");
	};

	return (
		<div className="flex flex-col gap-3 divide-y divide-black/30">
			{auditMetrics.map((metric) => (
				<div key={metric.id} className="grid gap-1 pb-3">
					<div className="flex gap-1">
						<span>Name:</span>
						<span>{formatMetricName(metric.name)}</span>
					</div>
					<div className="flex gap-1">
						<span>Score:</span>
						<span>{metric.score}</span>
					</div>
					<div className="flex flex-col gap-1">
						<span>Scoring Reasons</span>
						<ul className="list-disc pl-6">
							{metric.reasons.map((v) => (
								<li key={v}>{v}</li>
							))}
						</ul>
					</div>
				</div>
			))}
		</div>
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
			<h2 className="w-21">{label}</h2>
			{nodeRender ?? <span className="text-neutral-500">Unavailable</span>}
		</div>
	);
}
