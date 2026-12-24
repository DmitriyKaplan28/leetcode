/**
 * @param {number} n
 * @return {number}
 */
var numberOfMatches = function (n) {
  let matches = 0;

  while (n > 1) {
    const currentMatches = Math.floor(n / 2);
    matches += currentMatches;
    n = n - currentMatches;
  }

  return matches;
};
