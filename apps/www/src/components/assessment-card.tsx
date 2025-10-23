import { Link } from "@tanstack/react-router";
import dayjs from "dayjs";

export type AssessmentCardProps = {
	assessmentId: string;
	name: string;
	website: string | null;
	score: number;
	sourceUrl: string;
	calculatedAt: Date;
	phone: string | null;
	email: string | null;
};

export function AssessmentCard({
	assessmentId,
	name,
	website,
	score,
	sourceUrl,
	calculatedAt,
	phone,
	email,
}: AssessmentCardProps) {
	return (
		<div className="w-full max-w-md">
			<div className="flex justify-between gap-3">
				<span
					className="w-full overflow-hidden text-ellipsis whitespace-nowrap"
					title={name}
				>
					{name}
				</span>
				<div
					data-score={score}
					className="px-1 data-score<50:text-red-500 data-score>50:text-orange-500 data-score>70:text-green-500"
				>
					{Number((score * 100).toFixed(2))}
				</div>
			</div>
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
			<div className="flex justify-between">
				<Node
					label="Calculated"
					node={dayjs(calculatedAt).format("dddd - MMM DD, YYYY")}
				/>
				<Link
					to="/assessments/$assessmentId"
					params={{ assessmentId }}
					className="transition-[text-decoration-color] [text-decoration:underline_1px_rgba(0,0,0,0)] hover:decoration-inherit"
				>
					View
				</Link>
			</div>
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
			<span className="w-21">{label}</span>
			{nodeRender ?? <span className="text-neutral-500">Unavailable</span>}
		</div>
	);
}
