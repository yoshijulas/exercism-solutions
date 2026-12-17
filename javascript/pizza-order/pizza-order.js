/// <reference path="./global.d.ts" />
//
// @ts-check

/**
 * Determine the price of the pizza given the pizza and optional extras
 *
 * @param {Pizza} pizza name of the pizza to be made
 * @param {Extra[]} extras list of extras
 *
 * @returns {number} the price of the pizza
 */
export function pizzaPrice(pizza, ...extras) {
	const price = {
		Margherita: 7,
		Caprese: 9,
		Formaggio: 10,
	};

	let total = 0;

	total += price[pizza];

	for (const extra of extras) {
		if (extra === "ExtraSauce") {
			total += 1;
		} else if (extra === "ExtraToppings") {
			total += 2;
		}
	}

	return total;
}

/**
 * Calculate the price of the total order, given individual orders
 *
 * (HINT: For this exercise, you can take a look at the supplied "global.d.ts" file
 * for a more info about the type definitions used)
 *
 * @param {PizzaOrder[]} pizzaOrders a list of pizza orders
 * @returns {number} the price of the total order
 */
export function orderPrice(pizzaOrders) {
	return pizzaOrders.reduce(
		(total, order) => total + pizzaPrice(order.pizza, ...order.extras),
		0,
	);
}
