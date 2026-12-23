class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxSubArray(nums) {
        let res = 0;
        let cur = 0;

        for(const n of nums){
            cur+=n;
            if(cur<0) cur=0;
            res = Math.max(res, cur);
        }
        return res
    }
}
