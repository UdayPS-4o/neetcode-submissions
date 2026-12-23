class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @param {string} s3
     * @return {boolean}
     */
    isInterleave(s1, s2, s3) {
        if(s1.length + s2.length != s3.length) return false;
        const memo={};

        function dfs(i, j){
            if(i==0 && j==0) return true;
            const key = i+"-"+j;
            if (key in memo) return memo[key];

            return memo[key] = 
            (i>0 && s1[i-1] == s3[i+j-1] && dfs(i-1, j)) || 
            (j>0 && s2[j-1] == s3[i+j-1] && dfs(i, j-1))
        }
        return dfs(s1.length, s2.length)
    }
}
