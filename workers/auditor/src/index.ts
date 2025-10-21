import "dotenv/config";
import { runCrawler } from "~/crawlers";
import { runAuditPipeline } from "~/pipeline/run-audit-pipeline";

async function main() {
	const crawlerData = await runCrawler("sebring-fl-coc");
	await runAuditPipeline(crawlerData);
}

await main();
process.exit(0);
