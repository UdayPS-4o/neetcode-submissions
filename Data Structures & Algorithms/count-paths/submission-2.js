class Solution {
    /**
     * @param {number} m
     * @param {number} n
     * @return {number}
     */
    uniquePaths(m, n) {
        let arr = Array(n).fill(0);
 
        for(let j=0; j<n; j++)  arr[j] = 1;
        

        for(let i=1; i<m; i++){
            for(let j=1; j<n; j++){
                arr[j] = arr[j-1] + arr[j];
            }
        }

        return arr.at(-1)

    }
}
