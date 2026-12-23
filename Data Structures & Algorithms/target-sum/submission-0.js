class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    findTargetSumWays(nums, target) {
        function dfs(i, sum){
            if(i == nums.length) return (sum == target) ? 1 : 0;

            return (
                dfs(i+1, sum + nums[i]) +
                dfs(i+1, sum - nums[i]) 
            )    
        }

        return dfs(0, 0)
    }
}
