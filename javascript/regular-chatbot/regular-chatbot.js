// @ts-check

/**
 * Given a certain command, help the chatbot recognize whether the command is valid or not.
 *
 * @param {string} command
 * @returns {boolean} whether or not is the command valid
 */

export function isValidCommand(command) {
	return /^chatbot/i.test(command);
}

/**
 * Given a certain message, help the chatbot get rid of all the emoji's encryption through the message.
 *
 * @param {string} message
 * @returns {string} The message without the emojis encryption
 */
export function removeEmoji(message) {
	const remEmojiRegExp = /emoji\d*/gi;
	return message.replace(remEmojiRegExp, "");
}

/**
 * Given a certain phone number, help the chatbot recognize whether it is in the correct format.
 *
 * @param {string} number
 * @returns {string} the Chatbot response to the phone Validation
 */
export function checkPhoneNumber(number) {
	const phoneRegExp = /\(\+\d{2,3}\) \d{3}-\d{3}-\d{3}/gim;
	if (phoneRegExp.test(number)) {
		return "Thanks! You can now download me to your phone.";
	}
	return `Oops, it seems like I can't reach out to ${number}`;
}

/**
 * Given a certain response from the user, help the chatbot get only the URL.
 *
 * @param {string} userInput
 * @returns {string[] | null} all the possible URL's that the user may have answered
 */
export function getURL(userInput) {
	const URLRegExp = /\w*\.\w*/gim;
	return userInput.match(URLRegExp);
}

/**
 * Greet the user using the full name data from the profile.
 *
 * @param {string} fullName
 * @returns {string} Greeting from the chatbot
 */
export function niceToMeetYou(fullName) {
	const name = fullName
		.split(", ")
		.map((name) => name.charAt(0).toUpperCase() + name.slice(1).toLowerCase());
	return `Nice to meet you, ${name[1]} ${name[0]}`;
}
