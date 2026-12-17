/**
 * @param {number} numBottles
 * @param {number} numExchange
 * @return {number}
 */
var numWaterBottles = function (numBottles, numExchange) {
  let drunk = 0;
  let empty = 0;
  let full = numBottles;

  while (full > 0) {
    drunk += full;
    empty += full;

    full = Math.floor(empty / numExchange);
    empty %= numExchange;
  }

  return drunk;
};
