class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let res = new Array(nums.length);
        let suffix = 1;
        for (let i=0; i<nums.length; i++){
            res[i] = nums[i-1] != undefined ? nums[i-1] * res[i-1] : 1;
        }
        for (let i=nums.length-1; i>=0; i--){
            suffix = ( nums[i+1] != undefined ? nums[i+1] * suffix : 1 );
            res[i] *= suffix;
        }
        return res
    }
}
