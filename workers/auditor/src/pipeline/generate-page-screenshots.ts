import * as fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import sanitizeFilename from "sanitize-filename";
import {
	defaultDesktopDevice,
	defaultMobileDevice,
} from "~/pipeline/constants";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const outputFolder = path.join(__dirname, "../../output/screenshots");

if (!fs.existsSync(outputFolder)) {
	fs.mkdirSync(outputFolder);
}

/**
 * Create a full page screenshot.
 *
 * By default it will create (2) for desktop and mobile.
 */
export async function generatePageScreenshots(url: string): Promise<{
	desktop: {
		folder: string;
		filenames: {
			hero: string;
			belowFold: string[];
		};
		device: typeof defaultDesktopDevice;
	};
	mobile: {
		folder: string;
		filenames: {
			hero: string;
			belowFold: string[];
		};
		device: typeof defaultMobileDevice;
	};
}> {
	const parentFolder = sanitizeFilename(new URL(url).hostname);

	const outputFiles: Awaited<ReturnType<typeof generatePageScreenshots>> = {
		desktop: {
			folder: parentFolder,
			filenames: {
				hero: "desktop_hero.png",
				belowFold: [],
			},
			device: defaultDesktopDevice,
		},
		mobile: {
			folder: parentFolder,
			filenames: {
				hero: "mobile_hero.png",
				belowFold: [],
			},
			device: defaultMobileDevice,
		},
	};

	const browser = await chromium.launch();

	for (const device of [defaultDesktopDevice, defaultMobileDevice]) {
		const deviceType: "mobile" | "desktop" = device.isMobile
			? "mobile"
			: "desktop";

		const context = await browser.newContext(
			device.isMobile ? defaultMobileDevice : defaultDesktopDevice,
		);

		const page = await context.newPage();

		await page.goto(url, { waitUntil: "load" });

		const scrollInfo = await page.evaluate(() => {
			const scrollHeight = document.body.scrollHeight;
			const viewportHeight = window.innerHeight;
			const totalScrolls = Math.ceil(scrollHeight / viewportHeight);

			return { totalScrolls, viewportHeight };
		});

		const screenshots: { filename: string; buffer: Buffer }[] = [];

		for (let i = 0; i < scrollInfo.totalScrolls; i++) {
			const y = i * scrollInfo.viewportHeight;
			await page.evaluate((scrollY) => window.scrollTo(0, scrollY), y);

			// give it some time for scroll animations to complete
			await new Promise((res) => setTimeout(res, 200));

			const filename =
				i === 0
					? outputFiles[deviceType].filenames.hero
					: `${deviceType}_below-fold_${i}.png`;

			const buffer = await page.screenshot({ type: "png" });
			screenshots.push({ filename, buffer });
		}

		const outputSubFolder = path.join(
			outputFolder,
			outputFiles[deviceType].folder,
		);

		if (!fs.existsSync(outputSubFolder)) {
			fs.mkdirSync(outputSubFolder);
		}

		for (const img of screenshots) {
			fs.writeFileSync(path.join(outputSubFolder, img.filename), img.buffer);
		}
	}

	await browser.close();
	return outputFiles;
}
