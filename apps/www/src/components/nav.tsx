import { Link } from "@tanstack/react-router";

const navItems = [
	{
		label: "Home",
		href: "/",
	},
	{
		label: "Assessments",
		href: "/assessments",
	},
	{
		label: "Companies",
		href: "/companies",
	},
] as const;

export function Nav() {
	return (
		<nav className="mb-6 flex w-full items-center justify-center gap-3 border-b border-b-black/30 px-3 py-6">
			{navItems.map((v) => (
				<Link
					key={v.href}
					to={v.href}
					className="text-lg transition-[text-decoration-color] [text-decoration:underline_1px_rgba(0,0,0,0)] hover:decoration-inherit"
				>
					{v.label}
				</Link>
			))}
		</nav>
	);
}
