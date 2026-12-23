class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let n = prices.length;
        let dp = {};

        function dfs(i, buying){
            if(i>=n) return 0;
            let key = `${i}-${buying}`;
            if(dp[key]) return dp[key];

                let wait = dfs(i+1, buying);
            if(buying){
                let buy = dfs(i+1, false) - prices[i];
                dp[key] = Math.max(buy,wait)
            } else{
                let sell = dfs(i+2, true) + prices[i];
                dp[key] = Math.max(wait,sell)
            }
            return dp[key];
        }
        return dfs(0, true);
    }
}
