import { expect, test } from "vitest";
import z from "zod";
import { lh13Schema } from "~/lib/lighthouse-schemas/v13";
import lhReport from "./example-lh-report-v13.json";

test("lighthouse report parses successfully", () => {
	const result = lh13Schema.safeParse(lhReport);

	if (!result.success) {
		console.log("error \n", z.prettifyError(result.error));
	}

	expect(result.success).toBeTruthy();
});
