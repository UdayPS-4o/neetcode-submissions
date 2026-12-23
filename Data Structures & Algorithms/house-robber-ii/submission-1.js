class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */

    houserobber1(nums){
        nums.push(0);
        nums.push(0);
        for(let i=nums.length-3; i>=0; i--){
            nums[i] = Math.max(nums[i]+nums[i+2], nums[i+1]);
        }

        return nums[0];
    }
    rob(nums) {
        if(nums.length==1) return nums[0];
        return Math.max(this.houserobber1(nums.slice(0, nums.length-1)), this.houserobber1(nums.slice(1)))
    }
}
