import z from "zod";

export const IcuMessage = z.object({
	i18nId: z.string(),
	values: z.record(z.string(), z.string().or(z.number())).optional(),
	formattedDefault: z.string(),
});
