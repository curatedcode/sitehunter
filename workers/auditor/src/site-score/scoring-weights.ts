/**
 * Checks that the totals of the weights equal 1. Throws otherwise.
 * @param weights - The weights to add together
 * @param overall - Number in weights we don't want to factor in
 */
function assertWeights(weights: {
	design: {
		desktop: { [k: string]: number; overall: number };
		mobile: { [k: string]: number; overall: number };
		overall: number;
	};
	lighthouse: {
		desktop: { [k: string]: number; overall: number };
		mobile: { [k: string]: number; overall: number };
		overall: number;
	};
}) {
	const designDesktopTotal =
		Object.values(weights.design.desktop).reduce((a, b) => a + b, 0) -
		weights.design.desktop.overall;
	const designMobileTotal =
		Object.values(weights.design.mobile).reduce((a, b) => a + b, 0) -
		weights.design.mobile.overall;
	const lhDesktopTotal =
		Object.values(weights.lighthouse.desktop).reduce((a, b) => a + b, 0) -
		weights.lighthouse.desktop.overall;
	const lhMobileTotal =
		Object.values(weights.lighthouse.mobile).reduce((a, b) => a + b, 0) -
		weights.lighthouse.mobile.overall;

	const lessThanOne = (num: number) => Math.abs(num - 1) > 1e-6;

	if (lessThanOne(designDesktopTotal)) {
		throw new Error(
			`Desktop weights don't equal 1. Total: ${designDesktopTotal}`,
		);
	}
	if (lessThanOne(designMobileTotal)) {
		throw new Error(
			`Mobile weights don't equal 1. Total: ${designMobileTotal}`,
		);
	}
	if (lessThanOne(lhDesktopTotal)) {
		throw new Error(`Desktop weights don't equal 1. Total: ${lhDesktopTotal}`);
	}
	if (lessThanOne(lhDesktopTotal)) {
		throw new Error(`Mobile weights don't equal 1. Total: ${lhMobileTotal}`);
	}
	if (lessThanOne(weights.design.overall + weights.lighthouse.overall)) {
		throw new Error(
			`Overall weights don't equal 1. Total: ${weights.design.overall + weights.lighthouse.overall}`,
		);
	}
}

/**
 * Weights used for calculating site and subcategory scores.
 *
 * `overall` represents the contribution of a child group to its parent score.
 *
 * Example:
 *
 *  desktop-score = (desktop-hero-total * desktop.hero) + (desktop-below-fold-total * desktop.belowFold)
 *
 *  design-score = (desktop-score * desktop.overall) + (mobile-score * mobile.overall)
 *
 *  score = (design-score * design.overall) + (lighthouse-score * lighthouse.overall)
 *
 * Note: Mobile devices are used more frequently so they receive heavier weighting.
 */
export const scoringWeights = {
	design: {
		desktop: {
			hero: 0.7,
			belowFold: 0.3,
			overall: 0.4,
		},
		mobile: {
			hero: 0.7,
			belowFold: 0.3,
			overall: 0.6,
		},
		overall: 0.5,
	},
	lighthouse: {
		desktop: {
			performance: 0.4,
			accessibility: 0.3,
			bestPractices: 0.1,
			seo: 0.2,
			overall: 0.4,
		},
		mobile: {
			performance: 0.4,
			accessibility: 0.3,
			bestPractices: 0.1,
			seo: 0.2,
			overall: 0.6,
		},
		overall: 0.5,
	},
} as const;

assertWeights(scoringWeights);
