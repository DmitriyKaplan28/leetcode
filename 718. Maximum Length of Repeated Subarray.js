/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var findLength = function(nums1, nums2) {
    const dp = Array(nums2.length + 1).fill(0);
    let maxLength = 0;

    for (let i = 1; i <= nums1.length; i++) {
        for (let j = nums2.length; j >= 1; j--) {
            if (nums1[i - 1] === nums2[j - 1]) {
                dp[j] = dp[j - 1] + 1;
                maxLength = Math.max(maxLength, dp[j]);
            } else {
                dp[j] = 0;
            }
        }
    }

    return maxLength;
};
