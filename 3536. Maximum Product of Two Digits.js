/**
 * @param {number} n
 * @return {number}
 */
var maxProduct = function (n) {
  let largest = -1;
  let secondLargest = -1;

  for (const digit of String(n)) {
    const value = Number(digit);

    if (value > largest) {
      secondLargest = largest;
      largest = value;
    } else if (value > secondLargest) {
      secondLargest = value;
    }
  }

  return largest * secondLargest;
};
