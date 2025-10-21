import type { pgTable } from "drizzle-orm/pg-core";
import { uuid } from "~/lib/uuid";

export type DrizzleColumnDataTypes = Parameters<
	Parameters<typeof pgTable>[1]
>[0];

/**
 * Set default columns "id", "created_at", "updated_at" and "deleted_at" on a table.
 */
export function defaultTableColumns(dataTypes: DrizzleColumnDataTypes) {
	return {
		id: dataTypes
			.text()
			.primaryKey()
			.$defaultFn(() => uuid()),
		deletedAt: dataTypes.timestamp({ withTimezone: true }),
		createdAt: dataTypes.timestamp({ withTimezone: true }).defaultNow(),
		updatedAt: dataTypes.timestamp({ withTimezone: true }).defaultNow(),
	};
}
