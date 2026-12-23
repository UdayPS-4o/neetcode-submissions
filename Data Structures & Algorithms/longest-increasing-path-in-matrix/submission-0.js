class Solution {
    /**
     * @param {number[][]} matrix
     * @return {number}
     */
    longestIncreasingPath(matrix) {
        let m=matrix.length;
        let n=matrix[0].length;
        
        let dp = Array.from({length: m}, ()=> Array(n).fill(-1))
        function outOfBounds(r, c) {
            return r < 0 || r >= m || c < 0 || c >= n;
        }
        let out=0;

        function dfs(r,c, prev){
            if(outOfBounds(r,c)) return 0;
            let curr = matrix[r][c];
            if(curr <= prev) return 0;
            if(dp[r][c] != -1) return dp[r][c];

            let res =
            Math.max(
                dfs(r+1,c, curr),
                dfs(r-1,c, curr),
                dfs(r,c+1, curr),
                dfs(r,c-1, curr),
            )+1;

            dp[r][c] = res;
            out=Math.max(out, res)
            return res;
        }

        for(let i=0; i<m; i++){
            for(let j=0; j<n; j++){
                dfs(i,j, -1)
            }
        }
        return out;
    }
}
