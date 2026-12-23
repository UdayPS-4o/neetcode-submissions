class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    lengthOfLIS(nums) {
        let nl = nums.length;
        let dp = Array(nl).fill(1);

        for(let i=nl-1; i>-1; i--){
            for(let j=i+1; j<nl; j++){
                if(nums[i] < nums[j]) dp[i] = Math.max(dp[i], dp[j]+1)
            }
        }
        return Math.max(...dp);
    }
}
