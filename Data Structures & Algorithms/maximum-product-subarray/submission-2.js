class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxProduct(nums) {
        let res = nums[0];
        let min=1, max=1;

        for(const n of nums){
            // if(n==0) min=1, max=1;
            let tmp = max*n;
            max = Math.max(Math.max(n*min, n*max), n);
            min = Math.min(Math.min(n*min, n), tmp);
            res = Math.max(res, max)
        }

        return res;
    }
}
