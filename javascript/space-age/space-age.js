//
// This is only a SKELETON file for the 'Space Age' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

const AGES_DIFFERENCE = {
	mercury: 0.2408467,
	venus: 0.61519726,
	earth: 1.0,
	mars: 1.8808158,
	jupiter: 11.862615,
	saturn: 29.447498,
	uranus: 84.016846,
	neptune: 164.79132,
};

/**
 * @param {String} planet Planet to convert into
 * @param {Number} seconds Age in seconds
 * @returns {Number} Age in years
 */

export const age = (planet, seconds) => {
	return Number.parseFloat(
		(seconds / (AGES_DIFFERENCE[planet] * 31_557_600)).toFixed(2),
	);
};
