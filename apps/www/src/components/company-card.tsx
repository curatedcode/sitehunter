import { Link } from "@tanstack/react-router";
import dayjs from "dayjs";
import type { RouterOutputs } from "~/trpc/react";

export type CompanyCardProps =
	RouterOutputs["company"]["infinite"]["data"][number];

export function CompanyCard({
	id,
	name,
	website,
	sourceUrl,
	address,
	createdAt,
	updatedAt,
	phone,
	email,
}: CompanyCardProps) {
	return (
		<div className="w-full max-w-sm">
			<span
				className="w-full overflow-hidden text-ellipsis whitespace-nowrap"
				title={name}
			>
				{name}
			</span>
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
				node={dayjs(createdAt).format("dddd - MMM DD, YYYY")}
			/>
			<div className="flex justify-between">
				<Node
					label="Updated"
					node={dayjs(updatedAt).format("dddd - MMM DD, YYYY")}
				/>
				<Link
					to="/companies/$companyId"
					params={{ companyId: id }}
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
