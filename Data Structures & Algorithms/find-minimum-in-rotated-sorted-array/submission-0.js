class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums) {
        let l=0, r=nums.length-1;
        if(nums[l] < nums[r]) return nums[l];
        let min = nums[r];

        while(l<=r){
            let mid = l+ Math.floor((r-l)/2);
            if(nums[mid] <= nums[r]){
                r=mid-1;
                min = Math.min(min, nums[r]);
            }else{
                l=mid+1;
                min = Math.min(min, nums[l]);
            }
        }

        return min
    }
}
