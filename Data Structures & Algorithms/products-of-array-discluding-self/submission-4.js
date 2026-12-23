class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let prefix = new Array(nums.length);
        let suffix = new Array(nums.length);
        let res = new Array(nums.length);

        //[1,2,4,6]
        //[1,1,2,8]
        for (let i=0; i<nums.length; i++){
            prefix[i] = nums[i-1] != undefined ? nums[i-1] * prefix[i-1] : 1;
        }

        for (let i=nums.length-1; i>=0; i--){
            suffix[i] = nums[i+1] != undefined ? nums[i+1] * suffix[i+1] : 1;
        }

        for (let i=0; i<nums.length; i++){
            res[i] = prefix[i] * suffix[i];
        }
        
        console.log({prefix,suffix,res})

        return res
    }
}
