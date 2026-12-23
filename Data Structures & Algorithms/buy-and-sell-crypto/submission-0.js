class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(p) {
        let i = 0, buy=p[0], sell=p[0], res=0;
        while(i < p.length){
            if(p[i] < buy) {
                buy = p[i];
                sell = p[i];
            }
            if(p[i] > sell) sell = p[i];
            if(buy && sell) res = Math.max(res, sell-buy);
            console.log(i, buy, sell, res)
            i++;
        }
        return res
    }
}
