import { pgTable } from "drizzle-orm/pg-core";
import {
	createInsertSchema,
	createSelectSchema,
	createUpdateSchema,
} from "drizzle-zod";
import type z from "zod";
import { defaultTableColumns } from "~/default-table-columns";

export const company = pgTable("company", (d) => ({
	name: d.text().notNull(),
	address: d.text(),
	phone: d.text(),
	email: d.text(),
	website: d.text(),
	categories: d.text().array().notNull(),
	sourceUrl: d.text().notNull(),
	...defaultTableColumns(d),
}));

export const companyInsertSchema = createInsertSchema(company);
export const companyUpdateSchema = createUpdateSchema(company);
export const companySelectSchema = createSelectSchema(company);

export type CompanyInsert = z.infer<typeof companyInsertSchema>;
export type CompanyUpdate = z.infer<typeof companyUpdateSchema>;
export type CompanySelect = z.infer<typeof companySelectSchema>;
