class Solution {
    /**
     * @param {number} amount
     * @param {number[]} coins
     * @return {number}
     */
    change(amount, coins) {
        let dp = Array(amount+1).fill(0);
        dp[0] = 1;
        for(const c of coins){
            for (let i=c; i<dp.length; i++){
                dp[i] += dp[i-c];
            }
        }
        return dp.at(-1)
    }
}
