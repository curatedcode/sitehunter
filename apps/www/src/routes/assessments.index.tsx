import { useInfiniteQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { AssessmentCard } from "~/components/assessment-card";
import { useTRPC } from "~/trpc/react";

export const Route = createFileRoute("/assessments/")({
	component: RouteComponent,
	loader: async ({ context }) => {
		await context.queryClient.prefetchInfiniteQuery(
			context.trpc.assessment.infinite.infiniteQueryOptions({}),
		);
	},
});

function RouteComponent() {
	const trpc = useTRPC();
	const { data, status, fetchNextPage } = useInfiniteQuery(
		trpc.assessment.infinite.infiniteQueryOptions(
			{},
			{
				getNextPageParam: (last) => last.nextCursor,
				getPreviousPageParam: (last) => last.prevCursor,
			},
		),
	);

	useEffect(() => {
		const watchScroll = () => {
			const scrollTop = window.scrollY;
			const windowHeight = window.innerHeight;
			const documentHeight = document.documentElement.scrollHeight;
			const triggerDistance = 100;
			if (scrollTop + windowHeight + triggerDistance >= documentHeight) {
				fetchNextPage();
			}
		};

		window.addEventListener("scroll", watchScroll, { passive: true });
		return () => window.removeEventListener("scroll", watchScroll);
	}, [fetchNextPage]);

	if (status === "pending") {
		return <div className="text-xl">Loading data</div>;
	}

	if (status === "error" || !data) {
		return <div className="text-red-500">Error loading data</div>;
	}

	return (
		<main className="mx-auto grid max-w-7xl justify-items-center gap-12 md:grid-cols-2 lg:grid-cols-3">
			{data.pages
				.flatMap((d) => d.data)
				.map((v) => (
					<AssessmentCard
						key={v.id}
						assessmentId={v.id}
						score={v.overallScore}
						calculatedAt={v.calculatedAt}
						{...v.company}
					/>
				))}
		</main>
	);
}
