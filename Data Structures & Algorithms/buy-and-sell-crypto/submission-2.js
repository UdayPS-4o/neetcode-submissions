class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(p) {
        let profit= 0;
        let buy = p[0];
        p.forEach(e=>{
            profit = Math.max(profit, e-buy)
            buy = Math.min(buy, e);
        })

        return profit;
    }
}
