/**
 * @param {number[]} nums
 * @return {number}
 */
var deleteAndEarn = function(nums) {
    
    const max = Math.max(...nums);
    const points = new Array(max + 1).fill(0);

    for (const num of nums) {
        points[num] += num;
    }

    let prev2 = 0;
    let prev1 = 0;

    for (let i = 0; i <= max; i++) {
        const curr = Math.max(prev1, prev2 + points[i]);
        prev2 = prev1;
        prev1 = curr;
    }

    return prev1;
};
