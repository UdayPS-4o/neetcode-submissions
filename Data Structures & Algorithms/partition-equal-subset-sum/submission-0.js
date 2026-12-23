class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canPartition(nums) {
        const sum = nums.reduce((a, b) => a + b, 0);
        if(sum%2 == 1) return false;
        let target = sum/2;
        let nl = nums.length;
        let set = new Set([0]);

        for(let i=nl-1; i>-1; i--){
            for(const e of set){
                let nset = new Set(set);
                nset.add(nums[i]+e);
                if(nset.has(target)) return true;
                set=nset;
            }
        }

        return false;
    }
}
