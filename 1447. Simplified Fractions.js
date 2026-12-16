/**
 * @param {number} n
 * @return {string[]}
 */
var simplifiedFractions = function (n) {
  const fractions = [];

  for (let denominator = 2; denominator <= n; denominator++) {
    for (let numerator = 1; numerator < denominator; numerator++) {
      let a = numerator;
      let b = denominator;

      while (b !== 0) {
        const remainder = a % b;
        a = b;
        b = remainder;
      }

      if (a === 1) {
        fractions.push(`${numerator}/${denominator}`);
      }
    }
  }

  return fractions;
};
