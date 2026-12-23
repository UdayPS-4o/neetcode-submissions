class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    findTargetSumWays(nums, target) {
        let map = new Map([[0, 1]]);
        
        for (const num of nums){
            let nmap = new Map();
            for(const [sum, ways] of map){
                nmap.set(sum+num , (nmap.get(sum+num) || 0) + ways);
                nmap.set(sum-num , (nmap.get(sum-num) || 0) + ways);
            }
            map = nmap;
        }
        return map.get(target) || 0;
    }
}
