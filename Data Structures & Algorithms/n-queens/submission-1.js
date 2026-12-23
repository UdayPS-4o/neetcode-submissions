class Solution {
    /**
     * @param {number} n
     * @return {string[][]}
     */
    solveNQueens(n) {
        let res = [];
        let b = Array.from({length: n}, () =>  Array(n).fill(".") );

        let cols = new Set();
        let post = new Set();
        let negv = new Set();

        function backtrack(r){
            for(let c=0; c<n; c++){
                if( !(cols.has(c) || post.has(r+c) || negv.has(r-c)) ){
                    cols.add(c); post.add(r+c); negv.add(r-c);
                    b[r][c] = "Q";

                    if(r+1 ==n ) res.push(b); else
                    backtrack(r+1);
                    cols.delete(c); post.delete(r+c); negv.delete(r-c);
                    b[r][c] = ".";
                }
            }
        }
        

    }
}
