import type { schema } from "@sitehunter/db";
import { PlaywrightCrawler } from "crawlee";
import type { Locator } from "playwright";
import { normalizeData } from "~/crawlers/normalize-data";
import { log } from "~/lib/log";

const targetUrl =
	"https://business.sebring.org/directory/FindStartsWith?term=%23%21";

export async function sebringFlCocCrawler(): Promise<
	schema.siteQueue.insert["data"][]
> {
	const data: schema.siteQueue.insert["data"][] = [];
	log.info(`Started crawling '${targetUrl}'`);

	await new PlaywrightCrawler({
		async requestHandler({ page }) {
			const directoryEntries = await page
				.locator("div.gz-directory-cards")
				.first()
				.locator("div.gz-directory-card")
				.all();

			for (const entry of directoryEntries) {
				const entryIndex = directoryEntries.indexOf(entry);

				const name = await getText(entry, "h5.gz-card-title");

				if (!name) {
					log.warn(`Unable to find name for index '${entryIndex}'. Skipping.`);
					continue;
				}

				const address = await getText(entry, "li.gz-card-address");
				const website = await getText(entry, "li.gz-card-website > a", "href");
				const phone = await getText(entry, "li.gz-card-phone");

				const categoryLocator = entry.locator("div.gz-card-cat > span.gz-cat");
				const categoryEntries = await categoryLocator.all();

				const categories: string[] = [];

				for (const category of categoryEntries) {
					const text = await category.textContent();
					if (!text) continue;
					categories.push(text);
				}

				const normalizedData = normalizeData({
					name,
					address,
					website,
					categories,
					sourceUrl: page.url(),
					email: null,
					phone,
				});

				data.push(normalizedData);

				log.info(
					`Processed entry '${normalizedData.name}'`,
					entryIndex + 1,
					directoryEntries.length,
				);
			}
		},
		maxRequestsPerCrawl: 1,
	}).run([targetUrl]);

	log.success(`Finished crawling '${targetUrl}'`);
	return data;
}

async function getText(entry: Locator, selector: string, attribute?: string) {
	const loc = entry.locator(selector);

	const locCount = await loc.count();
	if (locCount !== 1) return null;

	if (attribute) {
		const locAttribute = loc.getAttribute(attribute);
		return locAttribute ?? null;
	}

	const locText = await loc.textContent();
	return locText ?? null;
}
