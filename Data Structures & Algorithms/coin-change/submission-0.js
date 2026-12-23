class Solution {
    /**
     * @param {number[]} coins
     * @param {number} amount
     * @return {number}
     */
    coinChange(coins, amount) {
        let memo = {};

        function dfs(amt){
            if(amt==0) return 0;
            if(memo[amt]) return memo[amt];
            let res = Infinity;
            for(const c of coins){
                if(amt-c >= 0){
                    res = Math.min(res, 1+ dfs(amt-c));
                }
            }
            memo[amt] = res;
            return res;
        }

        let res = dfs(amount);

        return (res == Infinity) ? -1 : res;
    }

}
