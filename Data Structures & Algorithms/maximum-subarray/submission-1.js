class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxSubArray(nums) {
        let res = nums[0];
        let cur = 0;

        for(const n of nums){
            if(cur<0) cur=0; 
            cur+=n;
            res = Math.max(res, cur);
        }
        return res
    }
}
