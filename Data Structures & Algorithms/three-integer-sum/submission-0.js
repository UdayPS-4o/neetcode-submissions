class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        let res = [];
        nums = nums.sort();
        console.log({nums})
        for(let i=0; i<nums.length-3; i++){
            let l=i+1, r=nums.length-1;
            while(l<r){
                if (-nums[i] == nums[l] + nums[r]) {res.push([nums[i],nums[l],nums[r]]); break};
                if (-nums[i] < nums[l] + nums[r]) r--; else
                if (-nums[i] > nums[l] + nums[r]) l++; 
            }
        }
        return res;
    }
}
