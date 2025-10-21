/**
 * Breaks the path into folder and filename using `/` separator
 */
export function separateScreenshotPath(path: string) {
	const parts = path.split("/");
	const folder = parts[0];
	const filename = parts[1];

	if (!folder || !filename) {
		throw new Error(`Incorrect screenshot path format: ${path}`);
	}

	return {
		folder,
		filename,
	};
}
