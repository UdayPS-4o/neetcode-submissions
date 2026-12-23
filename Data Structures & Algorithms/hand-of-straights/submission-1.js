class Solution {
    /**
     * @param {number[]} hand
     * @param {number} groupSize
     * @return {boolean}
     */
    isNStraightHand(hand, groupSize) {
        if(hand.length%groupSize != 0) return false;
        let map = {};

        for(const e of hand){
            map[e] = (map[e] || 0)+1;
        }

        let pq = new MinPriorityQueue();

        for(const key of Object.keys(map)){
            pq.push(parseInt(key))
        }


        while(pq.size() > 0){
            let start = pq.front();
            for(let i=0; i<groupSize; i++){
                let e = start + i;
                if(map[e] == undefined) return false;
                let n = --map[e];
                if(n<=-1) return false;
                if(n==0 && e == pq.front()) pq.pop();
            }
        }

        return true;

    }
}
