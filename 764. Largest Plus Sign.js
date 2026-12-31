/**
 * @param {number} n
 * @param {number[][]} mines
 * @return {number}
 */
var orderOfLargestPlusSign = function(n, mines) {
    const grid = Array.from({ length: n }, () => Array(n).fill(1));

    for (const [x, y] of mines) {
        grid[x][y] = 0;
    }

    const dp = Array.from({ length: n }, () => Array(n).fill(n));
    let ans = 0;

    for (let r = 0; r < n; r++) {
        let count = 0;

        for (let c = 0; c < n; c++) {
            count = grid[r][c] ? count + 1 : 0;
            dp[r][c] = Math.min(dp[r][c], count);
        }

        count = 0;

        for (let c = n - 1; c >= 0; c--) {
            count = grid[r][c] ? count + 1 : 0;
            dp[r][c] = Math.min(dp[r][c], count);
        }
    }

    for (let c = 0; c < n; c++) {
        let count = 0;

        for (let r = 0; r < n; r++) {
            count = grid[r][c] ? count + 1 : 0;
            dp[r][c] = Math.min(dp[r][c], count);
        }

        count = 0;

        for (let r = n - 1; r >= 0; r--) {
            count = grid[r][c] ? count + 1 : 0;
            dp[r][c] = Math.min(dp[r][c], count);
            ans = Math.max(ans, dp[r][c]);
        }
    }

    return ans;
};
