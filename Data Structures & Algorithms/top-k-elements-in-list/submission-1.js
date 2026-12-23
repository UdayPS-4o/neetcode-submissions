class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let map = {}
        let freq = Array.from({ length: nums.length + 1 }, () => []);

        for(let i=0; i< nums.length; i++){
            map[nums[i]] = (map[nums[i]] || 0) +1; 
        }

        Object.entries(map).forEach(([num,f]) => {
            freq[f].push(num);
        })

        let res = [];
        for(let i=freq.length-1; i>0; i--){
            for(let n of freq[i]){
                res.push(n)
                if(res.length == k) return res
            }
        }

    }
}
