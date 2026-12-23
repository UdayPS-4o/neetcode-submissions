class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[][]}
     */
    fourSum(nums, target) {
        let res = [];
        nums = nums.sort((a, b) => a - b);
        console.log({nums})
        for(let i=0; i<nums.length - 3; i++){
            if(i>0 && nums[i] == nums[i-1]) continue;
            for(let j=i+1; j<nums.length - 2; j++){
                if(j>1+1 && nums[j] == nums[j-1]) continue;
                let l=j+1, r=nums.length-1;
                if (nums[i] == nums[i-1]) continue;
                let set = new Set();
                while(l<r){
                    const sum = nums[i] + nums[j] + nums[l] + nums[r];
                    if (sum ==target) {
                        res.push([nums[i],nums[j],nums[l],nums[r]]);
                        while (l<r && nums[l] == nums[l+1]) l++;
                        while (l<r && nums[r] == nums[r-1]) r--;
                    
                        l++; r--;
                    } else if(sum<target){
                        l++;
                    }else{
                        r--
                    }
                } 
            }
        }
        return res;
    }
}
