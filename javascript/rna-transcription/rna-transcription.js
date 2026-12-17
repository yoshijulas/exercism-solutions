//
// This is only a SKELETON file for the 'RNA Transcription' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

/**
 * @param {String} DNA
 * @returns {String} RNA
 */
export const toRna = (DNA) => {
	const dnaToRna = {
		G: "C",
		C: "G",
		T: "A",
		A: "U",
	};
	return DNA.split("")
		.map((char) => dnaToRna[char])
		.join("");
};
