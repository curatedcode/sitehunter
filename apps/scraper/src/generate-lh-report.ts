import * as fs from "node:fs/promises";
import lighthouse from "lighthouse";
import { chromium } from "playwright";

/** @todo add a param to accept a already running playwright session */

async function runLighthouseWithPlaywright() {
	const port = 9222;

	// 1. Launch Playwright browser
	const browser = await chromium.launch({
		headless: true,
		args: [`--remote-debugging-port=${port}`], // <-- Required for Lighthouse to connect
	});

	// 2. Connect Lighthouse to the same Chrome instance
	const options: Parameters<typeof lighthouse>[1] = {
		logLevel: "info",
		output: "json",
		port, // must match the debugging port above
		// onlyCategories: ["performance"],
	};

	const url = "https://example.com";

	// 3. Run Lighthouse audit
	const runnerResult = await lighthouse(url, options);

	if (!runnerResult) {
		throw new Error("Runner did not return any results", {
			cause: runnerResult,
		});
	}

	// 4. Save report
	const reportJson = JSON.parse(runnerResult.report as string);
	await fs.writeFile(
		"lhreport.json",
		JSON.stringify(reportJson, null, 2).replace(/\u00a0/g, " "),
	);

	console.log("✅ Lighthouse report generated: lhreport.json");

	// 5. Clean up
	await browser.close();
}

runLighthouseWithPlaywright().catch(console.error);
