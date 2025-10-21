/**
 * Thresholds for scoring that define minimum acceptable values and caps.
 *
 * min - The minimum score required.
 * gap - The maximum allowed difference between related scores (e.g., desktop vs mobile).
 * cap - The maximum allowed score if the above conditions are violated.
 *
 * Notes:
 * - Caps should be applied from largest to smallest. Ensuring the score is always capped to the strictest limit.
 * - Use these thresholds in the FINAL overall calculation to enforce limits after weighting and scaling.
 */
export const scoringThresholds = {
	design: {
		heroAvg: { min: 0.5, cap: 0.9 },
		disparity: { gap: 0.25, cap: 0.9 },
		heroArrLength: { min: 1, cap: 0.75 },
	},
	lighthouse: {
		performance: { min: 0.4, cap: 0.85 },
		accessibility: { min: 0.3, cap: 0.8 },
	},
	disparityBetweenSystems: { gap: 0.3, cap: 0.7 },
} as const;
