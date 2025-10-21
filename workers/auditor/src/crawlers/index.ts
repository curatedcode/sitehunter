import type { schema } from "@sitehunter/db";
import { sebringFlCocCrawler } from "~/crawlers/sebring-fl-coc-crawler";

type DirectoryNames = "sebring-fl-coc" | "TESTING_DO_NOT_RUN_tampa-fl-coc";

/**
 * Run the site crawlers.
 */
export async function runCrawler(
	directory: DirectoryNames,
): Promise<schema.company.insert[]> {
	switch (directory) {
		case "sebring-fl-coc":
			return sebringFlCocCrawler();
		case "TESTING_DO_NOT_RUN_tampa-fl-coc":
			return [];
	}
}
