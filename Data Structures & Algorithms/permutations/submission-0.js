class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    permute(nums) {
        let [res, curr] = [[], []];
        let set = new Set();

        function dfs(i){
            if(curr.length == nums.length) return res.push([...curr]);
            for (const c of nums){
                if(!set.has(c)){
                    set.add(c);
                    curr.push(c);
                    dfs();
                    set.delete(c);
                    curr.pop(c);
                }
            }
            
        }

        dfs()
        return res
    }
}
