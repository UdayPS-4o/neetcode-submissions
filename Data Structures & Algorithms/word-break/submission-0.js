class Solution {
    /**
     * @param {string} s
     * @param {string[]} wordDict
     * @return {boolean}
     */
    wordBreak(s, wordDict) {
        let wn = wordDict.length;
        let sl = s.length;
        let dp = Array(sl).fill(false);
        dp[sl] = true;

        for(let i=sl-1; i>-1; i--){
            for(const w of wordDict){
                const wl = w.length
                if(wl <= sl - i && s.slice(i, i+wl) == w) dp[i] = dp[i+wl];
                if(dp[i]) break;
            }
        }

        return dp[0];
    }
}
