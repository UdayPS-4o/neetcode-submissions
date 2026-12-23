class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) { 
        let map = {};
        for (let num of nums){
            map[num] ? map[num]++ : map[num] = 1;
        }
        console.log(map)
        let pq = new MaxPriorityQueue((x) => x.freq);

        Object.entries(map).forEach(([num,freq]) => {
            console.log({num, freq})
            pq.push({num, freq});
        })

        let res = [];
        console.log(pq.toArray())
        
        for(let i=0; i<k; i++){
            res.push(pq.pop().num);
        }
        return res;
    }
}

        
    

