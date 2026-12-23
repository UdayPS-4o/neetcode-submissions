class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    maxSlidingWindow(nums, k) {
        let total=0, max=nums[0], res=[];
    
        for(let i=0; i<k; i++){
            max = Math.max(max, nums[i]);
        }  
        res.push(max);

        for(let i=1; i<nums.length-k+1; i++){
            let incoming = nums[i+k-1];
            max = Math.max(max, incoming);
            res.push(max);
        }

        return res;
    }
}
