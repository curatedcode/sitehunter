import { expect, test } from "vitest";
import z from "zod";
import { lighthouse13Schema } from "../../../src/lib/lighthouse-schemas/lighthouse-13-schema";
import lhReport from "./example-lh-report-v13.json";

test("lighthouse report parses successfully", () => {
	const result = lighthouse13Schema.safeParse(lhReport);

	if (!result.success) {
		console.log("error \n", z.prettifyError(result.error));
	}

	expect(result.success).toBeTruthy();
});
