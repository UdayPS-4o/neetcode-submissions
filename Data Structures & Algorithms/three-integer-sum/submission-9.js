class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        let res = [];
        nums = nums.sort((a, b) => a - b);
        console.log({nums})
        for(let i=0; i<Math.max(1,nums.length-3); i++){
            let l=i+1, r=nums.length-1;
            if (nums[i] == nums[i-1]) continue;
            while(l<r){
                console.log({i,l,r , a: -nums[i], b: nums[l] + nums[r]})
                let set = new Set();
                if (-nums[i] == nums[l] + nums[r] && !(set.has(nums[i]) && set.has(nums[l]) && set.has(nums[r]))) {
                    res.push([nums[i],nums[l],nums[r]]);
                    set.add(nums[i]);
                    set.add(nums[l]);
                    set.add(nums[r]);
                };
                if (-nums[i] < nums[l] + nums[r]) r--; else
                if (-nums[i] > nums[l] + nums[r]) l++; else
                {
                    console.log("else +-")
                l++; r--;
                }
            }
        }
        return res;
    }
}
