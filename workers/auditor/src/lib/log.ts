import chalk from "chalk";

function timestamp() {
	return chalk.gray(new Date().toISOString());
}

function formatProgress(current?: number, total?: number) {
	if (current === undefined && total === undefined) return "";
	const progressText = ` (${current}/${total})`;
	const amountText = ` (${total})`;
	const text = current ? progressText : amountText;
	return chalk.gray(text);
}

export const log = {
	info: (msg: string, current?: number, total?: number) =>
		console.log(
			`${timestamp()} ${chalk.blue("[INFO]".padEnd(9))}${formatProgress(
				current,
				total,
			)} ${msg}`,
		),

	success: (msg: string, current?: number, total?: number) =>
		console.log(
			`${timestamp()} ${chalk.green("[SUCCESS]".padEnd(9))}${formatProgress(
				current,
				total,
			)} ${msg}`,
		),

	warn: (msg: string, current?: number, total?: number) =>
		console.log(
			`${timestamp()} ${chalk.yellow("[WARN]".padEnd(9))}${formatProgress(
				current,
				total,
			)} ${msg}`,
		),

	error: (msg: string, current?: number, total?: number) =>
		console.log(
			`${timestamp()} ${chalk.red("[ERROR]".padEnd(9))}${formatProgress(
				current,
				total,
			)} ${msg}`,
		),

	debug: (msg: string, current?: number, total?: number) =>
		console.log(
			`${timestamp()} ${chalk.gray("[DEBUG]".padEnd(9))}${formatProgress(
				current,
				total,
			)} ${msg}`,
		),
};
