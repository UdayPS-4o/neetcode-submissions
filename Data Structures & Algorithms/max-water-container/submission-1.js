class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(h) {
        let max = 0;

        let i = 0, j = h.length-1;
        while(i<j){
            let height = Math.min(h[i] , h[j]) * (j-i);
            max = Math.max(height, max);

            if(h[i] < h[j]) i++; else j--;
        }
        
        return max
    }
}
