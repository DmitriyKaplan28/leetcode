/**
 * @param {number[]} answers
 * @return {number}
 */
var numRabbits = function(answers) {
    const freq = {};

    for (const answer of answers) {
        freq[answer] = (freq[answer] || 0) + 1;
    }

    let total = 0;

    for (const key in freq) {
        const size = Number(key) + 1;
        const count = freq[key];
        total += Math.ceil(count / size) * size;
    }

    return total;
};
