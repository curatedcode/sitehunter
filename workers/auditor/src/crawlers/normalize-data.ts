import type { schema } from "@sitehunter/db";

/**
 * Cleans, formats, and normalizes the data from a crawler request.
 */
export function normalizeData(
	data: schema.company.insert,
): schema.company.insert {
	return {
		...data,
		name: data.name.replaceAll("\n", "").trim(),
		categories: data.categories.map((c) => c.trim()),
		address: data.address?.trim() || null,
		email: data.email?.trim() || null,
		phone: data.phone?.replaceAll(/[^0-9]/g, "").trim() || null,
		website: data.website?.trim() || null,
	};
}
