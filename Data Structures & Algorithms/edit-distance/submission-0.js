class Solution {
    /**
     * @param {string} word1
     * @param {string} word2
     * @return {number}
     */
    minDistance(text1, text2) {
        let m = text1.length+1;
        let n = text2.length+1;

        let arr = Array.from({length: m}, () => Array(n).fill(0));
        for(let i=0; i<m; i++){
            arr[i][0] = i;
        }
        for(let j=0; j<n; j++){
            arr[0][j] = j;
        }


        for(let i=1; i<m; i++){
            for(let j=1; j<n; j++){
                if(text1[i-1] == text2[j-1]){
                    arr[i][j] = arr[i-1][j-1];
                }else{
                    arr[i][j] = Math.min(arr[i-1][j], arr[i][j-1],(arr[i-1][j-1])) +1;
                }
            }
        }

        return arr.at(-1).at(-1)

    }
}
