class Solution {
    /**
     * @param {number[][]} matrix
     * @return {void}
     */
    setZeroes(matrix) {
        let r = new Set();
        let c = new Set();
        
        for(let m=0; m<matrix.length; m++){
            for(let n=0; n<matrix[m].length; n++){
                if(matrix[m][n] === 0) {
                    r.add(m);
                    c.add(n);
                }
            }
        }

        for(let m=0; m<matrix.length; m++){
            for(let n=0; n<matrix[m].length; n++){
                if(r.has(m) || c.has(n)) matrix[m][n] = 0;
            }
        }

        return matrix;
    }
}
