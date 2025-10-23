import { Link } from "@tanstack/react-router";

export function NotFoundGeneric() {
	return (
		<div>
			<p>Unable to find that. Please try again.</p>
			<Link to="/">Home</Link>
		</div>
	);
}
