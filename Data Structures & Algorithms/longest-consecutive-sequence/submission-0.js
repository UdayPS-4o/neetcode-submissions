class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        let set = new Set();
        nums.forEach(e => set.add(e))

        let longest = nums.length == 0 ? 0 : 1;
        let start = [];

        nums.forEach(e =>{
            console.log(e);
            if(!set.has(e-1) && set.has(e+1)) start.push(e);
        })
        console.log(start)

        start.forEach(e => {
            for(let i=1; true; i++){
                if (set.has(e+i)) {
                    if(longest < i+1) longest = i+1;
                } else break;  
            }
        })

        return longest;

    }
}
