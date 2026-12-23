class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(h) {
        let max = 0;

        for(let i=0; i<h.length; i++){
            for(let j=i+1; j<h.length; j++){
                let height = Math.min(h[i] , h[j]) * (j-i);
                max = Math.max(max, height);
                // console.log(i ,j, h[i] , h[j] , height);
            }
        }
        return max
    }
}
