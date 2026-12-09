/**
 * @param {string[][]} orders
 * @return {string[][]}
 */
var displayTable = function (orders) {
  const foodItems = new Set();
  const tableOrders = new Map();

  for (const [, tableNumber, foodItem] of orders) {
    foodItems.add(foodItem);

    if (!tableOrders.has(tableNumber)) {
      tableOrders.set(tableNumber, new Map());
    }

    const counts = tableOrders.get(tableNumber);
    counts.set(foodItem, (counts.get(foodItem) || 0) + 1);
  }

  const sortedFoodItems = Array.from(foodItems).sort();
  const result = [["Table", ...sortedFoodItems]];

  const sortedTableNumbers = Array.from(tableOrders.keys()).sort(
    (a, b) => Number(a) - Number(b),
  );

  for (const tableNumber of sortedTableNumbers) {
    const counts = tableOrders.get(tableNumber);
    result.push([
      tableNumber,
      ...sortedFoodItems.map((foodItem) => String(counts.get(foodItem) || 0)),
    ]);
  }

  return result;
};
