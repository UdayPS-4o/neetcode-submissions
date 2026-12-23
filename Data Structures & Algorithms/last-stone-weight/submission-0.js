class Solution {
    /**
     * @param {number[]} stones
     * @return {number}
     */
    lastStoneWeight(stones) {
        let pq = new MaxPriorityQueue();
        for(const s of stones){
            pq.enqueue(s);
        }

        while(pq.size() > 1){
            let [x, y] = [pq.dequeue(), pq.dequeue()];
            if(x==y) continue;
            pq.enqueue((x-y))
        }

        if(pq.size() == 1) return pq.front(); else return 0;
    }
}
