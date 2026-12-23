function b_search(nums, target, l, r) {
    while(l<=r){
        let m = l + Math.floor(r-l/2);
        if(nums[m] == target) return m;
        if(nums[m] < target) l=m+1; else r=m-1;
    }
    return -1;
}

class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        let l=0, r=nums.length;
        while(l<=r){
            if(nums[l] < nums[r]) return b_search(nums, target,l,r);
            let m = l + Math.floor(r-l/2);
            if(nums[m] == target) return m;

            if(nums[m] > target && nums[l] < target ) 
            l=m+1; 
            else r=m-1;
        }
        return -1;
    }
}
