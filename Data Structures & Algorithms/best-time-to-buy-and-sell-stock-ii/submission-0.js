class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let res=0;

        for(let i=0; i<prices.length; i++){
            if(prices[i]<prices[i+1]) res+= prices[i+1] - prices[i];
        }

        return res;
    }
}
