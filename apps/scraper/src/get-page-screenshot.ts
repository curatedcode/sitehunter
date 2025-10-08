import * as fs from "node:fs/promises";
import { chromium, devices } from "playwright";

type Device =
	| {
			type: "desktop";
			width?: number;
			height?: number;
	  }
	| {
			type: "mobile";
			preset?: keyof typeof devices;
	  };

export type GetPageScreenshotParams = {
	url: string;
	outputPath: string;
	device: Device;
};

export async function getFullPageScreenshot({
	url,
	outputPath,
	device,
}: GetPageScreenshotParams) {
	const browser = await chromium.launch({ headless: true });

	const context = await browser.newContext(
		device.type === "mobile"
			? devices[device.preset ?? "iPhone 13"]
			: {
					viewport: {
						width: device.width ?? 1920,
						height: device.width ?? 1080,
					},
				},
	);

	const page = await context.newPage();

	await page.goto(url, { waitUntil: "networkidle" });

	await page.evaluate(async () => {
		const scrollHeight = document.body.scrollHeight;
		const viewportHeight = window.innerHeight;

		for (let y = 0; y < scrollHeight; y += viewportHeight) {
			window.scrollTo(0, y);
			// Tiny delay so IntersectionObservers have a chance to trigger
			await new Promise((r) => setTimeout(r, 20));
		}

		window.scrollTo(0, 0);
	});

	// Final chance to finish rendering
	await page.waitForTimeout(1000);

	const buffer = await page.screenshot({ fullPage: true, type: "png" });

	await fs.writeFile(outputPath, buffer);

	console.log(`Full-page ${device.type} screenshot saved to ${outputPath}`);

	await browser.close();
}
