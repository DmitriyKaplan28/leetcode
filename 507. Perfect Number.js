/**
 * @param {number} num
 * @return {boolean}
 */
var checkPerfectNumber = function (num) {
  if (num <= 1) {
    return false;
  }

  let divisorSum = 1;

  for (let divisor = 2; divisor * divisor <= num; divisor++) {
    if (num % divisor === 0) {
      divisorSum += divisor;

      const pairedDivisor = num / divisor;
      if (pairedDivisor !== divisor) {
        divisorSum += pairedDivisor;
      }
    }

    if (divisorSum > num) {
      return false;
    }
  }

  return divisorSum === num;
};
