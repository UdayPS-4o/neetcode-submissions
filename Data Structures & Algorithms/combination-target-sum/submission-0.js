class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[][]}
     */
    combinationSum(nums, target) {
        let res = [];

        function dfs(i, curr=[], total=0){
            if(total == target) return res.push([...curr]);
            if(i>=nums.length || total > target) return;
            
            let c = nums[i];
            curr.push(c);
            dfs(i, curr, total+c)

            curr.pop();
            dfs(i+1, curr, total)
        }

        dfs(0)

        return res;
    }
}
