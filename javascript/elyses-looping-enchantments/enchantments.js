// @ts-check

/**
 * Determine how many cards of a certain type there are in the deck
 *
 * @param {number[]} stack
 * @param {number} card
 *
 * @returns {number} number of cards of a single type there are in the deck
 */
export function cardTypeCheck(stack, card) {
	let amount = 0;
	stack.forEach((element) => {
		if (element === card) {
			amount += 1;
		}
	});
	return amount;
}

/**
 * Determine how many cards are odd or even
 *
 * @param {number[]} stack
 * @param {boolean} type the type of value to check for - odd or even
 * @returns {number} number of cards that are either odd or even (depending on `type`)
 */
export function determineOddEvenCards(stack, type) {
	let type = type ? 0 : 1;

	let count = 0;
	stack.forEach((card) => {
		if (card % 2 === type) {
			count += 1;
		}
	});

	return count;
	// return type ? even : odd;
	// if (type) {
	//   return even;
	// } else {
	//   return odd;
	// }
}
