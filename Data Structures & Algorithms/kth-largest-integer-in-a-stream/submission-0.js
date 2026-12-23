class KthLargest {
    /**
     * @param {number} k
     * @param {number[]} nums
     */
    constructor(k, nums) {
        this.pq = new MinPriorityQueue();
        this.k = k;
        for(const s of nums){
            this.pq.enqueue(s);
        }
        while(this.pq.size() > k){
            this.pq.dequeue()
        }
    }

    /**
     * @param {number} val
     * @return {number}
     */
    add(val) {
        this.pq.enqueue(val);
        if(this.pq.size() > this.k) this.pq.dequeue();
        return this.pq.front();
    }
}
