import type { schema } from "@sitehunter/db";
import lighthouse, { type Flags } from "lighthouse";
import { chromium } from "playwright";
import {
	defaultDesktopDevice,
	defaultMobileDevice,
} from "~/pipeline/constants";

/**
 * Creates desktop & mobile lighthouse reports for the url.
 */
export async function generateLighthouseReports(url: string): Promise<{
	desktop: schema.lighthouseReport.insert["rawData"];
	mobile: schema.lighthouseReport.insert["rawData"];
}> {
	const runReport = async (options: Flags) => {
		const port = 9222;

		const browser = await chromium.launch({
			headless: true,
			args: [`--remote-debugging-port=${port}`],
		});

		const result = await lighthouse(url, {
			logLevel: "warn",
			output: "json",
			port,
			...options,
		});

		await browser.close();

		return result;
	};

	const desktopReport = await runReport({
		screenEmulation: {
			mobile: false,
			deviceScaleFactor: defaultDesktopDevice.deviceScaleFactor,
			...defaultDesktopDevice.viewport,
		},
		formFactor: "desktop",
	});

	const mobileReport = await runReport({
		screenEmulation: {
			mobile: true,
			deviceScaleFactor: defaultMobileDevice.deviceScaleFactor,
			...defaultMobileDevice.viewport,
		},
		formFactor: "mobile",
	});

	if (!desktopReport) {
		throw new Error(
			`Lighthouse runner did not return any results. Platform 'desktop'. Url '${url}'`,
		);
	}
	if (!mobileReport) {
		throw new Error(
			`Lighthouse runner did not return any results. Platform 'mobile'. Url '${url}'`,
		);
	}

	return {
		desktop: desktopReport.lhr,
		mobile: mobileReport.lhr,
	};
}
