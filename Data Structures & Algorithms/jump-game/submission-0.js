class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canJump(nums) {
        let nl = nums.length;
        for(let i=nl-1; i>-1; i--){
            let jump = nums[i];
            if(i==nl-1 || nums[i+jump]){
                nums[i] = true;
            }else{
                nums[i] = false;
            }
        }
        console.log(nums)
        return nums[0];
    }
}
