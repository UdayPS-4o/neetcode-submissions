 function   binary_search(left, right, nums, target) {
        if(left>right) return -1;
        let mid = Math.floor(right-left/2);

        if(nums[mid] == target) return mid;

        if (target > nums[mid]) return binary_search(mid+1, right, nums, target)
        else return binary_search(left, mid-1, nums, target);
    }
class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    
    search(nums, target) {
        let left = 0, right = nums.length-1;
        return binary_search(left, right, nums, target);
    }
}
