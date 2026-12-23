class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsets(nums) {
        let res = [];
        let cur = [];
        function dfs(i){
            if(i>=nums.length) return res.push([...cur]);
            
            cur.push(nums[i]);
            dfs(i+1)            

            cur.pop();
            dfs(i+1)            
        }
        dfs(0)

        return res;
    }
}
