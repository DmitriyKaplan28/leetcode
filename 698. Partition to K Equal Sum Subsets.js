/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
var canPartitionKSubsets = function(nums, k) {
    const total = nums.reduce((sum, num) => sum + num, 0);

    if (total % k !== 0) return false;

    const target = total / k;

    nums.sort((a, b) => b - a);

    if (nums[0] > target) return false;

    const used = new Array(nums.length).fill(false);

    function backtrack(start, count, sum) {
        if (count === k - 1) return true;

        if (sum === target) {
            return backtrack(0, count + 1, 0);
        }

        for (let i = start; i < nums.length; i++) {
            if (used[i] || sum + nums[i] > target) continue;

            used[i] = true;

            if (backtrack(i + 1, count, sum + nums[i])) {
                return true;
            }

            used[i] = false;

            if (sum === 0 || sum + nums[i] === target) {
                return false;
            }

            while (i + 1 < nums.length && nums[i] === nums[i + 1]) {
                i++;
            }
        }

        return false;
    }

    return backtrack(0, 0, 0);
};
