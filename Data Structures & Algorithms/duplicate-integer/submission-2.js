class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let map = {};
        let res = false;
        nums.forEach(e=>{
            if (map[e] == true) res =  true; else
            map[e] = true;
        })
        return res;
    }
}
