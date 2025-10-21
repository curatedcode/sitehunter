import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { schema } from "@sitehunter/db";
import ollama from "ollama";
import z from "zod";

export type AuditParams = {
	/**
	 * The paths to the image relative to the output/reports directory e.g. `www.example.com/full-page_desktop_2025-10-14T20_14_00.301Z.png`
	 */
	desktopImages: {
		hero: {
			folder: string;
			filename: string;
		};
		belowFold: { folder: string; filename: string }[];
	};
	/**
	 * The paths to the image relative to the output/reports directory e.g. `www.example.com/full-page_mobile_2025-10-14T20_14_00.301Z.png`
	 */
	mobileImages: {
		hero: {
			folder: string;
			filename: string;
		};
		belowFold: { folder: string; filename: string }[];
	};
};

type AuditReturn = {
	desktop: {
		hero: NonNullable<schema.siteQueue.insert["audits"]>["desktop"]["hero"];
		belowFold: NonNullable<
			schema.siteQueue.insert["audits"]
		>["desktop"]["belowFold"];
	};
	mobile: {
		hero: NonNullable<schema.siteQueue.insert["audits"]>["mobile"]["hero"];
		belowFold: NonNullable<
			schema.siteQueue.insert["audits"]
		>["mobile"]["belowFold"];
	};
};

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const screenshotsFolder = path.join(__dirname, "../../output/screenshots");

/**
 * Audits the design using an ai model.
 */
export async function generateAudit({
	desktopImages,
	mobileImages,
}: AuditParams): Promise<AuditReturn> {
	const ollamaModel = "gemma3:4b";

	const [
		desktopHeroResponse,
		mobileHeroResponse,
		desktopBelowFoldResponse,
		mobileBelowFoldResponse,
	] = await Promise.all([
		ollama.chat({
			model: ollamaModel,
			messages: [
				{
					role: "user",
					content: getHeroPrompt("desktop"),
					images: [
						readFile(desktopImages.hero.folder, desktopImages.hero.filename),
					],
				},
			],
		}),
		ollama.chat({
			model: ollamaModel,
			messages: [
				{
					role: "user",
					content: getHeroPrompt("mobile"),
					images: [
						readFile(mobileImages.hero.folder, mobileImages.hero.filename),
					],
				},
			],
		}),
		ollama.chat({
			model: ollamaModel,
			messages: [
				{
					role: "user",
					content: getBelowFoldPrompt("desktop"),
					images: desktopImages.belowFold.map((v) =>
						readFile(v.folder, v.filename),
					),
				},
			],
		}),
		ollama.chat({
			model: ollamaModel,
			messages: [
				{
					role: "user",
					content: getBelowFoldPrompt("mobile"),
					images: mobileImages.belowFold.map((v) =>
						readFile(v.folder, v.filename),
					),
				},
			],
		}),
	]);

	const parse = (str: string) => {
		const codeFences = /```(?:json)?/gi;
		const smartDoubleQuotes = /[\u201C\u201D]/g;
		const smartSingleQuotes = /[\u2018\u2019]/g;
		const trailingCommasObj = /,\s*}/g;
		const trailingCommasArr = /,\s*]/g;

		const cleaned = str
			.replace(codeFences, "")
			.replace(smartDoubleQuotes, '"')
			.replace(smartSingleQuotes, "'")
			.replace(trailingCommasObj, "}")
			.replace(trailingCommasArr, "]");
		return JSON.parse(cleaned);
	};

	const desktopHeroParsed = desktopHeroResponseSchema.parse(
		parse(desktopHeroResponse.message.content),
	);
	const desktopBelowFoldParsed = desktopBelowFoldResponseSchema.parse(
		parse(desktopBelowFoldResponse.message.content),
	);

	const mobileHeroParsed = mobileHeroResponseSchema.parse(
		parse(mobileHeroResponse.message.content),
	);
	const mobileBelowFoldParsed = mobileBelowFoldResponseSchema.parse(
		parse(mobileBelowFoldResponse.message.content),
	);

	return {
		desktop: {
			hero: desktopHeroParsed,
			belowFold: desktopBelowFoldParsed,
		},
		mobile: {
			hero: mobileHeroParsed,
			belowFold: mobileBelowFoldParsed,
		},
	};
}

function readFile(folder: string, filename: string) {
	return fs
		.readFileSync(path.join(path.join(screenshotsFolder, folder), filename))
		.toString("base64");
}

function getHeroPrompt(viewport: "desktop" | "mobile") {
	return `
You only speak JSON. If your response is not valid JSON it will be rejected. Do not add text or an explanation outside the valid JSON.
  
You are a web designer tasked with analyzing a website and critiquing it.
You are given a ${viewport} screenshot of a website for the hero section.

Evaluate the website based on the below dimensions:
- call_to_action: Are primary actions clear, prominent, and motivating, with persuasive copy, strong contrast, and obvious interactive affordances?
- modernity: Does this site feel current and trustworthy through its layout, interactions, and overall visual language?
- visual_hierarchy: Does the design guide attention from most to least important content using scale, contrast, spacing, and position?
- brand_consistency: Do color, imagery, tone, and patterns align across sections to reinforce a single, recognizable identity?
- readability_typography: Is the type choice, scale, spacing, and contrast optimized for legibility and smooth information flow?

You will score the website on a scale of 0 to 100, with 0 being the worst website you have ever seen and 100 being the best ever.

You will take into account the business context when scoring and reasoning flaws.

Major flaws should compound into lowering the score, while minor flaws should only hurt the score slightly.

Each flaw should be a single sentence in as few words as possible, not contain any filler words, and be matter of fact in their description.

After you have analyzed the screenshot, created your scoring, and have flaws to justify a lowered score you will provide the output in the following format.

Return a single array containing exactly 5 objects (one per dimension), do not return any text, you only speak JSON and only output valid JSON characters and formatting, return only the below formatted JSON array:
[
  {
    "name": "call_to_action",
    "section": "hero",
    "viewport": "${viewport}",
    "score": 0,
    "reasons": []
  },
  {
    "name": "modernity",
    "section": "hero",
    "viewport": "${viewport}",
    "score": 0,
    "reasons": []
  },
  {
    "name": "visual_hierarchy",
    "section": "hero",
    "viewport": "${viewport}",
    "score": 0,
    "reasons": []
  },
  {
    "name": "brand_consistency",
    "section": "hero",
    "viewport": "${viewport}",
    "score": 0,
    "reasons": []
  },
  {
    "name": "readability_typography",
    "section": "hero",
    "viewport": "${viewport}",
    "score": 0,
    "reasons": []
  }
]`;
}

function getBelowFoldPrompt(viewport: "desktop" | "mobile") {
	return `
You only speak JSON. If your response is not valid JSON it will be rejected. Do not add text or an explanation outside the valid JSON.
  
You are a web designer tasked with analyzing a website and critiquing it.
You are given ${viewport} screenshots of a website for everything after the initial hero, called below-fold.
Every screenshot is of the same page just scrolled down one after the other.

Evaluate the website based on the below dimensions:
- modernity: Does this site feel current and trustworthy through its layout, interactions, and overall visual language?
- visual_hierarchy: Does the design guide attention from most to least important content using scale, contrast, spacing, and position?
- brand_consistency: Do color, imagery, tone, and patterns align across sections to reinforce a single, recognizable identity?
- readability_typography: Is the type choice, scale, spacing, and contrast optimized for legibility and smooth information flow?

You will fully analyze each screenshot with the above dimensions then moving on to the next screenshot and combining these results into one average.

You will score the website on a scale of 0 to 100, with 0 being the worst website you have ever seen and 100 being the best ever. 

You will take into account the business context when scoring and reasoning flaws.

Major flaws should compound into lowering the score, while minor flaws should only hurt the score slightly.

Each flaw should be a single sentence in as few words as possible, not contain any filler words, and be matter of fact in their description.

After you have analyzed the screenshots, created your scoring, and have flaws to justify a lowered score you will provide the output in the following format.

Return a single array containing exactly 4 objects (one per dimension), return only the below formatted JSON array:
[
  {
    "name": "modernity",
    "section": "below_fold",
    "viewport": "${viewport}",
    "score": 0,
    "reasons": []
  },
  {
    "name": "visual_hierarchy",
    "section": "below_fold",
    "viewport": "${viewport}",
    "score": 0,
    "reasons": []
  },
  {
    "name": "brand_consistency",
    "section": "below_fold",
    "viewport": "${viewport}",
    "score": 0,
    "reasons": []
  },
  {
    "name": "readability_typography",
    "section": "below_fold",
    "viewport": "${viewport}",
    "score": 0,
    "reasons": []
  }
]`;
}

const desktopHeroResponseSchema = z.array(
	z.object({
		name: z.string(),
		section: z.literal("hero"),
		viewport: z.literal("desktop"),
		score: z.number(),
		reasons: z.array(z.string()),
	}),
);
const desktopBelowFoldResponseSchema = z.array(
	z.object({
		name: z.string(),
		section: z.literal("below_fold"),
		viewport: z.literal("desktop"),
		score: z.number(),
		reasons: z.array(z.string()),
	}),
);

const mobileHeroResponseSchema = z.array(
	z.object({
		name: z.string(),
		section: z.literal("hero"),
		viewport: z.literal("mobile"),
		score: z.number(),
		reasons: z.array(z.string()),
	}),
);
const mobileBelowFoldResponseSchema = z.array(
	z.object({
		name: z.string(),
		section: z.literal("below_fold"),
		viewport: z.literal("mobile"),
		score: z.number(),
		reasons: z.array(z.string()),
	}),
);
