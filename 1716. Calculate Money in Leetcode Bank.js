/**
 * @param {number} n
 * @return {number}
 */
var totalMoney = function (n) {
  const weeks = Math.floor(n / 7);
  const remainingDays = n % 7;

  const fullWeeksTotal = 28 * weeks + (7 * weeks * (weeks - 1)) / 2;
  const remainingDaysTotal =
    remainingDays * (weeks + 1) + (remainingDays * (remainingDays - 1)) / 2;

  return fullWeeksTotal + remainingDaysTotal;
};
