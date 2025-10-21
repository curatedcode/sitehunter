import type { schema } from "@sitehunter/db";
import { scoringThresholds } from "~/site-score/scoring-thresholds";
import { scoringWeights } from "~/site-score/scoring-weights";

export type CalculateSiteScoreParams = {
	design: {
		desktop: {
			hero: { score: number }[];
			belowFold: { score: number }[];
		};
		mobile: {
			hero: { score: number }[];
			belowFold: { score: number }[];
		};
	};
	lighthouse: {
		desktop: {
			categories: Record<string, { score: number | null | undefined }>;
		};
		mobile: {
			categories: Record<string, { score: number | null | undefined }>;
		};
	};
};

export function calculateSiteScore({
	design,
	lighthouse,
}: CalculateSiteScoreParams): schema.assessment.insert["rawData"] {
	const t = scoringThresholds;

	const d = calculateDesignScore(design);
	const l = calculateLighthouseScore(lighthouse);

	const capScore = (cond: boolean, cap: number) => {
		if (cond) overallScore = Math.min(overallScore, cap);
	};

	let overallScore =
		d.overall * scoringWeights.design.overall +
		l.overall * scoringWeights.lighthouse.overall;

	overallScore = overallScore ** 0.8;

	// this order lets us go from largest to smallest caps
	capScore(
		d.desktop.heroAvg < t.design.heroAvg.min ||
			d.mobile.heroAvg < t.design.heroAvg.min,
		t.design.heroAvg.cap,
	);
	capScore(
		Math.abs(d.desktop.overall - d.mobile.overall) > t.design.disparity.gap,
		t.design.disparity.cap,
	);
	capScore(
		(l.desktop.performance ?? 0) < t.lighthouse.performance.min ||
			(l.mobile.performance ?? 0) < t.lighthouse.performance.min,
		t.lighthouse.performance.cap,
	);
	capScore(
		(l.desktop.accessibility ?? 0) < t.lighthouse.accessibility.min ||
			(l.mobile.accessibility ?? 0) < t.lighthouse.accessibility.min,
		t.lighthouse.accessibility.cap,
	);
	capScore(
		!design.desktop.hero.length || !design.mobile.hero.length,
		t.design.heroArrLength.cap,
	);
	capScore(
		Math.abs(d.overall - l.overall) > t.disparityBetweenSystems.gap,
		t.disparityBetweenSystems.cap,
	);

	return {
		design: d,
		lighthouse: l,
		overall: roundToHundredths(overallScore),
		weights: scoringWeights,
	};
}

export function calculateDesignScore({
	desktop,
	mobile,
}: CalculateSiteScoreParams["design"]) {
	const clamp = (num: number) =>
		Number.isInteger(num) ? num : Number(num.toFixed(2));
	const avgScore = (arr: { score: number }[]) =>
		arr.length
			? arr.reduce((acc, curr) => acc + normalize(curr.score), 0) / arr.length
			: 0;

	const desktopHeroScore = clamp(avgScore(desktop.hero));
	const desktopBelowFoldScore = clamp(avgScore(desktop.belowFold));
	const mobileHeroScore = clamp(avgScore(mobile.hero));
	const mobileBelowFoldScore = clamp(avgScore(mobile.belowFold));

	const desktopScore =
		desktopHeroScore * scoringWeights.design.desktop.hero +
		desktopBelowFoldScore * scoringWeights.design.desktop.belowFold;

	const mobileScore =
		mobileHeroScore * scoringWeights.design.mobile.hero +
		mobileBelowFoldScore * scoringWeights.design.mobile.belowFold;

	const overallScore =
		desktopScore * scoringWeights.design.desktop.overall +
		mobileScore * scoringWeights.design.mobile.overall;

	return {
		desktop: {
			heroAvg: desktopHeroScore,
			belowFoldAvg: desktopBelowFoldScore,
			overall: roundToHundredths(desktopScore),
		},
		mobile: {
			heroAvg: mobileHeroScore,
			belowFoldAvg: mobileBelowFoldScore,
			overall: roundToHundredths(mobileScore),
		},
		overall: roundToHundredths(overallScore),
	};
}

export function calculateLighthouseScore({
	desktop,
	mobile,
}: CalculateSiteScoreParams["lighthouse"]) {
	const weights = scoringWeights.lighthouse;

	const lhScores = {
		desktop: {
			perf: desktop.categories.performance?.score,
			aria: desktop.categories.accessibility?.score,
			bp: desktop.categories["best-practices"]?.score,
			seo: desktop.categories.seo?.score,
		},
		mobile: {
			perf: mobile.categories.performance?.score,
			aria: mobile.categories.accessibility?.score,
			bp: mobile.categories["best-practices"]?.score,
			seo: mobile.categories.seo?.score,
		},
	};

	const getExclusions = (scores: (typeof lhScores)["desktop"]) => {
		const excluded: (
			| "performance"
			| "accessibility"
			| "best-practices"
			| "seo"
		)[] = [];
		if (typeof scores.perf !== "number") excluded.push("performance");
		if (typeof scores.aria !== "number") excluded.push("accessibility");
		if (typeof scores.bp !== "number") excluded.push("best-practices");
		if (typeof scores.seo !== "number") excluded.push("seo");
		return excluded;
	};

	const desktopExclusions = getExclusions(lhScores.desktop);
	const mobileExclusions = getExclusions(lhScores.mobile);
	const exclusions =
		desktopExclusions.length || mobileExclusions.length
			? { desktop: desktopExclusions, mobile: mobileExclusions }
			: undefined;

	const overallDesktopScore =
		(lhScores.desktop.perf ?? 0) * weights.desktop.performance +
		(lhScores.desktop.aria ?? 0) * weights.desktop.accessibility +
		(lhScores.desktop.bp ?? 0) * weights.desktop.bestPractices +
		(lhScores.desktop.seo ?? 0) * weights.desktop.seo;

	const overallMobileScore =
		(lhScores.mobile.perf ?? 0) * weights.mobile.performance +
		(lhScores.mobile.aria ?? 0) * weights.mobile.accessibility +
		(lhScores.mobile.bp ?? 0) * weights.mobile.bestPractices +
		(lhScores.mobile.seo ?? 0) * weights.mobile.seo;

	const overallScore =
		overallDesktopScore * weights.desktop.overall +
		overallMobileScore * weights.mobile.overall;

	return {
		desktop: {
			performance: lhScores.desktop.perf,
			accessibility: lhScores.desktop.aria,
			bestPractices: lhScores.desktop.bp,
			seo: lhScores.desktop.seo,
			overall: roundToHundredths(overallDesktopScore),
		},
		mobile: {
			performance: lhScores.mobile.perf,
			accessibility: lhScores.mobile.aria,
			bestPractices: lhScores.mobile.bp,
			seo: lhScores.mobile.seo,
			overall: roundToHundredths(overallMobileScore),
		},
		overall: roundToHundredths(overallScore),
		excluded: exclusions,
	};
}

/**
 * Clamps any number out of range (>1 or <0)
 */
function clamp(num: number) {
	return Math.min(Math.max(num, 0), 1);
}

/**
 * Applies a scale of 2 onto the number passed in.
 *
 * e.g. 0.723424204 becomes 0.72
 */
function roundToHundredths(num: number) {
	return clamp(Number(num.toFixed(2)));
}

/**
 * If a number is not a fractional it will convert it to one
 */
function normalize(num: number) {
	return num > 1 ? num / 100 : num;
}
