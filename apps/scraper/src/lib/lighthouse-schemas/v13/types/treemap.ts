import z from "zod";

type TNode = {
	name: string;
	resourceBytes: number;
	encodedBytes?: number;
	unusedBytes?: number;
	duplicatedNormalizedModuleName?: string;
	children?: TNode[];
};

const Node: z.ZodType<TNode> = z.lazy(() =>
	z.object({
		name: z.string(),
		resourceBytes: z.number(),
		encodedBytes: z.number().optional(),
		unusedBytes: z.number().optional(),
		duplicatedNormalizedModuleName: z.string().optional(),
		children: z.array(Node).optional(),
	}),
);

export const AuditTreemap = z.object({
	Node,
});
