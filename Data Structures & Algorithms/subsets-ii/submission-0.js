class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsetsWithDup(nums) {
        nums = nums.sort((a,b) => a-b);
        let res = [];

        function dfs(i, curr=[]){
            if(i>=nums.length) return res.push([...curr]);
            
            let c = nums[i];
            curr.push(c);
            dfs(i+1, curr)
            
            while(nums[i] == nums[i+1]) {i++};
            curr.pop();
            dfs(i+1, curr)
        }

        dfs(0)

        return res;
    }
}
