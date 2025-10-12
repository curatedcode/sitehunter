import z from "zod";
import { IcuMessage } from "~/lib/lighthouse-schemas/v13/types/i18n";
import { AuditTreemap } from "~/lib/lighthouse-schemas/v13/types/treemap";

const DebugData = z
	.object({
		type: z.literal("debugdata"),
	})
	.catchall(z.any());

const Rect = z.object({
	width: z.number(),
	height: z.number(),
	top: z.number(),
	right: z.number(),
	bottom: z.number(),
	left: z.number(),
});

const NodeValue = z.object({
	type: z.literal("node"),
	lhId: z.string().optional(),
	path: z.string().optional(),
	selector: z.string().optional(),
	boundingRect: Rect.optional(),
	snippet: z.string().optional(),
	nodeLabel: z.string().optional(),
	explanation: z.string().optional(),
});

const SourceLocationValue = z.object({
	type: z.literal("source-location"),
	url: z.string(),
	urlProvider: z.enum(["network", "comment"]),
	line: z.number(),
	column: z.number(),
	original: z
		.object({
			file: z.string(),
			line: z.number(),
			column: z.number(),
		})
		.optional(),
	functionName: z.string().optional(),
});

const UrlValue = z.object({
	type: z.literal("url"),
	value: z.string(),
});

const CodeValue = z.object({
	type: z.literal("code"),
	value: IcuMessage.or(z.string()),
});

const SnippetValue = z.object({
	type: z.literal("snippet"),
	title: z.string(),
	node: NodeValue.optional(),
	lines: z.array(
		z.object({
			content: z.string(),
			lineNumber: z.number(),
			truncated: z.boolean().optional(),
		}),
	),
	lineCount: z.number(),
	lineMessages: z.array(
		z.object({
			lineNumber: z.number(),
			message: z.string(),
		}),
	),
	generalMessages: z.array(
		z.object({
			message: z.string(),
		}),
	),
});

const NumericValue = z.object({
	type: z.literal("numeric"),
	value: z.number(),
	granularity: z.number().optional(),
});

const TextValue = z.object({
	type: z.literal("text"),
	value: IcuMessage.or(z.string()),
});

const LinkValue = z.object({
	type: z.literal("link"),
	text: z.string(),
	url: z.string(),
});

const ItemValueType = z.enum([
	"bytes",
	"code",
	"link",
	"ms",
	"multi",
	"node",
	"source-location",
	"numeric",
	"text",
	"thumbnail",
	"timespanMs",
	"url",
]);

const TableSubItems = z.lazy(() =>
	z.object({
		type: z.literal("subitems"),
		items: z.array(TableItem),
	}),
);

const ItemValue = z.lazy(() =>
	z.union([
		z.string(),
		z.number(),
		z.boolean(),
		DebugData,
		NodeValue,
		SourceLocationValue,
		LinkValue,
		UrlValue,
		CodeValue,
		NumericValue,
		TextValue,
		IcuMessage,
		TableSubItems,
	]),
);

const BaseDetails = z.object({
	debugData: DebugData.optional(),
});

type TNetworkNode = {
	[id: string]: {
		url: string;
		navStartToEndTime: number;
		transferSize: number;
		isLongest?: boolean;
		children?: TNetworkNode;
	};
};

const NetworkNode: z.ZodType<TNetworkNode> = z.lazy(() =>
	z.record(
		z.string(),
		z.object({
			url: z.string(),
			navStartToEndTime: z.number(),
			transferSize: z.number(),
			isLongest: z.boolean().optional(),
			children: NetworkNode.optional(),
		}),
	),
);

const NetworkTree = BaseDetails.extend({
	type: z.literal("network-tree"),
	longestChain: z.object({
		duration: z.number(),
	}),
	chains: NetworkNode,
});

type TSimpleCriticalRequestNode = {
	[id: string]: {
		request: {
			url: string;
			startTime: number;
			endTime: number;
			responseReceivedTime: number;
			transferSize: number;
		};
		children?: TSimpleCriticalRequestNode;
	};
};

const SimpleCriticalRequestNode: z.ZodType<TSimpleCriticalRequestNode> = z.lazy(
	() =>
		z.record(
			z.string(),
			z.object({
				request: z.object({
					url: z.string(),
					startTime: z.number(),
					endTime: z.number(),
					responseReceivedTime: z.number(),
					transferSize: z.number(),
				}),
				children: SimpleCriticalRequestNode.optional(),
			}),
		),
);

const CriticalRequestChain = BaseDetails.extend({
	type: z.literal("criticalrequestchain"),
	longestChain: z.object({
		duration: z.number(),
		length: z.number(),
		transferSize: z.number(),
	}),
	chains: SimpleCriticalRequestNode,
});

const Filmstrip = BaseDetails.extend({
	type: z.literal("filmstrip"),
	scale: z.number(),
	items: z.array(
		z.object({
			timing: z.number(),
			timestamp: z.number(),
			data: z.string(),
		}),
	),
});

const Checklist = BaseDetails.extend({
	type: z.literal("checklist"),
	items: z.record(
		z.string(),
		z.object({ value: z.boolean(), label: IcuMessage.or(z.string()) }),
	),
});

const TableColumnHeading = z.object({
	key: z.string().nullable(),
	label: IcuMessage.or(z.string()),
	valueType: ItemValueType,
	subItemsHeading: z
		.object({
			key: z.string(),
			valueType: ItemValueType.optional(),
			displayUnit: z.string().optional(),
			granularity: z.number().optional(),
		})
		.optional(),
	displayUnit: z.string().optional(),
	granularity: z.number().optional(),
});

type TTableItem = {
	debugData?: z.infer<typeof DebugData>;
	subItems?: z.infer<typeof TableSubItems>;
	[key: string]: z.infer<typeof ItemValue> | undefined;
};

const TableItem: z.ZodType<TTableItem> = z.lazy(() =>
	z
		.object({
			debugData: DebugData.optional(),
			subItems: TableSubItems.optional(),
		})
		.catchall(ItemValue.optional()),
);

const OpportunityItem = z.lazy(() =>
	z
		.object({
			debugData: DebugData.optional(),
			subItems: TableSubItems.optional(),
			url: z.string(),
			wastedBytes: z.number().optional(),
			totalBytes: z.number().optional(),
			wastedMs: z.number().optional(),
		})
		.catchall(ItemValue.optional()),
);

const Table = BaseDetails.extend({
	type: z.literal("table"),
	headings: z.array(TableColumnHeading),
	items: z.array(TableItem),
	summary: z
		.object({
			wastedMs: z.number().optional(),
			wastedBytes: z.number().optional(),
		})
		.optional(),
	sortedBy: z.array(z.string()).optional(),
	isEntityGrouped: z.boolean().optional(),
	skipSumming: z.array(z.string()).optional(),
});

const TreemapData = BaseDetails.extend({
	type: z.literal("treemap-data"),
	nodes: z.array(AuditTreemap.shape.Node),
});

const ListableDetail = z.lazy(() =>
	z.union([Table, Checklist, NetworkTree, NodeValue, TextValue, DebugData]),
);

const ListSectionItem = z.object({
	type: z.literal("list-section"),
	title: IcuMessage.or(z.string()).optional(),
	description: IcuMessage.or(z.string()).optional(),
	value: ListableDetail,
});

const List = BaseDetails.extend({
	type: z.literal("list"),
	items: z.array(ListSectionItem.or(ListableDetail)),
});

const Opportunity = BaseDetails.extend({
	type: z.literal("opportunity"),
	headings: z.array(TableColumnHeading),
	items: z.array(OpportunityItem),
	sortedBy: z.array(z.string()).optional(),
	isEntityGrouped: z.boolean().optional(),
	skipSumming: z.array(z.string()).optional(),
	overallSavingsMs: z.number().optional(),
	overallSavingsBytes: z.number().optional(),
});

const Screenshot = BaseDetails.extend({
	type: z.literal("screenshot"),
	timing: z.number(),
	timestamp: z.number(),
	data: z.string(),
});

export const _AuditDetailsComponents = {
	NetworkNode,
	NetworkTree,
	CriticalRequestChain,
	SimpleCriticalRequestNode,
	Filmstrip,
	ListableDetail,
	ListSectionItem,
	List,
	Opportunity,
	Screenshot,
	Rect,
	Checklist,
	Table,
	TableSubItems,
	DebugData,
	TreemapData,
	ItemValueType,
	ItemValue,
	TableColumnHeading,
	TableItem,
	OpportunityItem,
	CodeValue,
	LinkValue,
	NodeValue,
	SourceLocationValue,
	UrlValue,
	SnippetValue,
	NumericValue,
	TextValue,
};

export const AuditDetails = z.discriminatedUnion("type", [
	CriticalRequestChain,
	NetworkTree,
	DebugData,
	TreemapData,
	Filmstrip,
	List,
	Opportunity,
	Screenshot,
	Checklist,
	Table,
]);
