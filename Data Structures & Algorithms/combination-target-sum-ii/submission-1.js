class Solution {
    /**
     * @param {number[]} candidates
     * @param {number} target
     * @return {number[][]}
     */
    combinationSum2(candidates, target) {
        let nums = candidates.sort((a,b) => a-b);
        let res = [];

        function dfs(i, curr=[], total=0){
            if(total == target) return res.push([...curr]);
            if(i>=nums.length || total > target) return;
            
            let c = nums[i];
            curr.push(c);
            dfs(i+1, curr, total+c)
            
            while(nums[i] == nums[i+1]) {i++};
            curr.pop();
            dfs(i+1, curr, total)
        }

        dfs(0)

        return res;
    }
}
