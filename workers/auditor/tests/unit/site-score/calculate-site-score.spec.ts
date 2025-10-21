import { describe, expect, test } from "vitest";
import {
	calculateDesignScore,
	calculateLighthouseScore,
	calculateSiteScore,
} from "~/site-score/calculate-site-score";
import { scoringWeights } from "~/site-score/scoring-weights";

describe("calculateSiteScore", () => {
	test("returns the correct score", () => {
		const args: Parameters<typeof calculateSiteScore>[0] = {
			design: {
				desktop: {
					hero: [
						{ score: 0 },
						{ score: 20 },
						{ score: 40 },
						{ score: 60 },
						{ score: 80 },
					],
					belowFold: [
						{ score: 10 },
						{ score: 30 },
						{ score: 50 },
						{ score: 70 },
					],
				},
				mobile: {
					hero: [
						{ score: 10 },
						{ score: 30 },
						{ score: 50 },
						{ score: 70 },
						{ score: 90 },
					],
					belowFold: [
						{ score: 0 },
						{ score: 20 },
						{ score: 40 },
						{ score: 60 },
					],
				},
			},
			lighthouse: {
				desktop: {
					categories: {
						performance: { score: 0 },
						accessibility: { score: 0.2 },
						"best-practices": { score: 0.4 },
						seo: { score: 0.6 },
					},
				},
				mobile: {
					categories: {
						performance: { score: 0.1 },
						accessibility: { score: 0.3 },
						"best-practices": { score: 0.5 },
						seo: { score: 0.7 },
					},
				},
			},
		} as const;

		const result = calculateSiteScore(args);

		const shouldBe: ReturnType<typeof calculateSiteScore> = {
			design: {
				desktop: {
					heroAvg: 0.4,
					belowFoldAvg: 0.4,
					overall: 0.4,
				},
				mobile: {
					heroAvg: 0.5,
					belowFoldAvg: 0.3,
					overall: 0.44,
				},
				overall: 0.42,
			},
			lighthouse: {
				desktop: {
					performance: 0,
					accessibility: 0.2,
					bestPractices: 0.4,
					seo: 0.6,
					overall: 0.22,
				},
				mobile: {
					performance: 0.1,
					accessibility: 0.3,
					bestPractices: 0.5,
					seo: 0.7,
					overall: 0.32,
				},
				overall: 0.28,
				excluded: undefined,
			},
			overall: 0.43,
			weights: scoringWeights,
		};

		expect(result).toStrictEqual(shouldBe);
	});

	test("returns scores as 0 / nullish if all inputs are missing or empty", () => {
		const result = calculateSiteScore({
			design: {
				desktop: {
					hero: [],
					belowFold: [],
				},
				mobile: {
					hero: [],
					belowFold: [],
				},
			},
			lighthouse: {
				desktop: {
					categories: {},
				},
				mobile: {
					categories: {},
				},
			},
		});

		const shouldBe: ReturnType<typeof calculateSiteScore> = {
			design: {
				desktop: {
					heroAvg: 0,
					belowFoldAvg: 0,
					overall: 0,
				},
				mobile: {
					heroAvg: 0,
					belowFoldAvg: 0,
					overall: 0,
				},
				overall: 0,
			},
			lighthouse: {
				desktop: {
					performance: undefined,
					accessibility: undefined,
					bestPractices: undefined,
					seo: undefined,
					overall: 0,
				},
				mobile: {
					performance: undefined,
					accessibility: undefined,
					bestPractices: undefined,
					seo: undefined,
					overall: 0,
				},
				overall: 0,
				excluded: {
					desktop: ["performance", "accessibility", "best-practices", "seo"],
					mobile: ["performance", "accessibility", "best-practices", "seo"],
				},
			},
			overall: 0,
			weights: scoringWeights,
		};

		expect(result).toStrictEqual(shouldBe);
	});

	test("returns a valid number even when only one scoring section is present", () => {
		const args: Parameters<typeof calculateSiteScore>[0] = {
			design: {
				desktop: {
					hero: [],
					belowFold: [],
				},
				mobile: {
					hero: [],
					belowFold: [],
				},
			},
			lighthouse: {
				desktop: {
					categories: {
						performance: { score: 1 },
						accessibility: { score: 1 },
						"best-practices": { score: 1 },
						seo: { score: 1 },
					},
				},
				mobile: {
					categories: {
						performance: { score: 1 },
						accessibility: { score: 1 },
						"best-practices": { score: 1 },
						seo: { score: 1 },
					},
				},
			},
		};

		const result = calculateSiteScore(args);

		const shouldBe: ReturnType<typeof calculateSiteScore> = {
			design: {
				desktop: {
					heroAvg: 0,
					belowFoldAvg: 0,
					overall: 0,
				},
				mobile: {
					heroAvg: 0,
					belowFoldAvg: 0,
					overall: 0,
				},
				overall: 0,
			},
			lighthouse: {
				desktop: {
					performance: 1,
					accessibility: 1,
					bestPractices: 1,
					seo: 1,
					overall: 1,
				},
				mobile: {
					performance: 1,
					accessibility: 1,
					bestPractices: 1,
					seo: 1,
					overall: 1,
				},
				overall: 1,
				excluded: undefined,
			},
			overall: 0.57,
			weights: scoringWeights,
		};

		expect(result).toStrictEqual(shouldBe);
	});
});

describe("calculateDesignScore", () => {
	test("calculates correct weighted score", () => {
		const weights = scoringWeights.design;
		const desktopHero = { score: 0.5 };
		const desktopBelowFold = { score: 0.4 };
		const mobileHero = { score: 0.3 };
		const mobileBelowFold = { score: 0.2 };

		const desktopScore = roundToHundredths(
			desktopHero.score * weights.desktop.hero +
				desktopBelowFold.score * weights.desktop.belowFold,
		);

		const mobileScore = roundToHundredths(
			mobileHero.score * weights.mobile.hero +
				mobileBelowFold.score * weights.mobile.belowFold,
		);

		const result = calculateDesignScore({
			desktop: {
				hero: [desktopHero],
				belowFold: [desktopBelowFold],
			},
			mobile: {
				hero: [mobileHero],
				belowFold: [mobileBelowFold],
			},
		});

		const shouldBe: ReturnType<typeof calculateDesignScore> = {
			desktop: {
				heroAvg: 0.5,
				belowFoldAvg: 0.4,
				overall: desktopScore,
			},
			mobile: {
				heroAvg: 0.3,
				belowFoldAvg: 0.2,
				overall: mobileScore,
			},
			overall: roundToHundredths(
				desktopScore * weights.desktop.overall +
					mobileScore * weights.mobile.overall,
			),
		};

		expect(result).toStrictEqual(shouldBe);
	});

	test("returns 0 for scores if all arrays are empty", () => {
		const result = calculateDesignScore({
			desktop: {
				hero: [],
				belowFold: [],
			},
			mobile: {
				hero: [],
				belowFold: [],
			},
		});

		const shouldBe: ReturnType<typeof calculateDesignScore> = {
			desktop: {
				heroAvg: 0,
				belowFoldAvg: 0,
				overall: 0,
			},
			mobile: {
				heroAvg: 0,
				belowFoldAvg: 0,
				overall: 0,
			},
			overall: 0,
		};

		expect(result).toStrictEqual(shouldBe);
	});
});

describe("calculateLighthouseScore", () => {
	test("calculates correct weighted score", () => {
		const weights = scoringWeights.lighthouse;

		const desktopScores = {
			performance: { score: 0.1 },
			accessibility: { score: 0.2 },
			"best-practices": { score: 0.3 },
			seo: { score: 0.4 },
		};

		const mobileScores = {
			performance: { score: 0.5 },
			accessibility: { score: 0.6 },
			"best-practices": { score: 0.7 },
			seo: { score: 0.8 },
		};

		const result = calculateLighthouseScore({
			desktop: {
				categories: desktopScores,
			},
			mobile: {
				categories: mobileScores,
			},
		});

		const desktopScore = roundToHundredths(
			desktopScores.performance.score * weights.desktop.performance +
				desktopScores.accessibility.score * weights.desktop.accessibility +
				desktopScores["best-practices"].score * weights.desktop.bestPractices +
				desktopScores.seo.score * weights.desktop.seo,
		);

		const mobileScore = roundToHundredths(
			mobileScores.performance.score * weights.mobile.performance +
				mobileScores.accessibility.score * weights.mobile.accessibility +
				mobileScores["best-practices"].score * weights.mobile.bestPractices +
				mobileScores.seo.score * weights.mobile.seo,
		);

		const shouldBe: ReturnType<typeof calculateLighthouseScore> = {
			desktop: {
				performance: 0.1,
				accessibility: 0.2,
				bestPractices: 0.3,
				seo: 0.4,
				overall: desktopScore,
			},
			mobile: {
				performance: 0.5,
				accessibility: 0.6,
				bestPractices: 0.7,
				seo: 0.8,
				overall: mobileScore,
			},
			overall: roundToHundredths(
				desktopScore * weights.desktop.overall +
					mobileScore * weights.mobile.overall,
			),
			excluded: undefined,
		};

		expect(result).toStrictEqual(shouldBe);
	});

	test("ignores undefined or null scores", () => {
		const weights = scoringWeights.lighthouse;

		const desktopScores = {
			performance: { score: undefined },
			accessibility: { score: null },
			"best-practices": { score: null },
			seo: { score: 0.4 },
		};

		const mobileScores = {
			performance: { score: 0.5 },
			accessibility: { score: undefined },
			"best-practices": { score: null },
			seo: { score: 0.8 },
		};

		const result = calculateLighthouseScore({
			desktop: {
				categories: desktopScores,
			},
			mobile: {
				categories: mobileScores,
			},
		});

		// should put any score thats invalid as 0 so no point in computing it here
		const desktopScore = desktopScores.seo.score * weights.desktop.seo;

		const mobileScore =
			mobileScores.performance.score * weights.mobile.performance +
			mobileScores.seo.score * weights.mobile.seo;

		const overallScore =
			desktopScore * weights.desktop.overall +
			mobileScore * weights.mobile.overall;

		const shouldBe: ReturnType<typeof calculateLighthouseScore> = {
			desktop: {
				performance: undefined,
				accessibility: null,
				bestPractices: null,
				seo: 0.4,
				overall: roundToHundredths(desktopScore),
			},
			mobile: {
				performance: 0.5,
				accessibility: undefined,
				bestPractices: null,
				seo: 0.8,
				overall: roundToHundredths(mobileScore),
			},
			overall: roundToHundredths(overallScore),
			excluded: {
				desktop: ["performance", "accessibility", "best-practices"],
				mobile: ["accessibility", "best-practices"],
			},
		};

		expect(result).toStrictEqual(shouldBe);
	});
});

function roundToHundredths(num: number) {
	return clamp(Number(num.toFixed(2)));
}

function clamp(num: number) {
	return Math.min(Math.max(num, 0), 1);
}
