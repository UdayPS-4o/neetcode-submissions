class Solution {
    /**
     * @param {number} n
     * @return {string[]}
     */
    generateParenthesis(n) {
        let res= [];
        function dfs(o=0, c=0, curr=""){
            if(o==n && c==o) return res.push(curr);
            if(o<n){
                dfs(o+1, c, curr+"(");
            }
            if(c<o) {
                dfs(o, c+1,  curr+")");
            }
        }
        dfs()
        return res;
    }
}
