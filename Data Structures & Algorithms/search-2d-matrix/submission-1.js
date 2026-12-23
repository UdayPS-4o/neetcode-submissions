class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    ctoi(c,n){
        return [
            Math.floor(c/n),
            c % n,
        ]
    }
    searchMatrix(matrix, target) {
        let m=matrix.length, n = matrix[0].length;
        let l=0, r=m*n-1;
        while(l<=r){
            let mid = l + Math.floor(r-l/2);
            let [a,b] = this.ctoi(mid, n);
            if(matrix[a][b] == target) return true;
            if(matrix[a][b] < target) l=mid+1; else r=mid-1;
        }
        return false;

    }
}
