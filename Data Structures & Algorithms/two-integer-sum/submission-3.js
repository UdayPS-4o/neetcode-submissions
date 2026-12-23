class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {

        let map = {};
        for(let i=0; i<nums.length; i++){
           let num = nums[i];
           if(map[target - num] != undefined){
            console.log(true)
            return [i, map[target - num]]
           }
           map[num] = i;
        }

        return []
    }
}
