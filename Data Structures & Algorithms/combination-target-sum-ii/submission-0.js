class Solution {
    /**
     * @param {number[]} candidates
     * @param {number} target
     * @return {number[][]}
     */
    combinationSum2(candidates, target) {
        let freq = {};
        for(const c of candidates){
            freq[c] = (freq[c] || 0) + 1;
        }
        let nums = Object.keys(freq).map(Number);
        let res = [];

        function dfs(i, curr=[], total=0){
            if(total == target) return res.push([...curr]);
            if(i>=nums.length || total > target) return;
            
            let c = nums[i];
            if(freq[c] > 0){
                freq[c]--;
                curr.push(c);
                dfs(i, curr, total+c)
                curr.pop();
                freq[c]++; 
            }

            dfs(i+1, curr, total)
        }

        dfs(0)

        return res;
    }
}
