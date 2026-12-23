class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    findKthLargest(nums, k) {
        let pq = new MinPriorityQueue();
        for(const s of nums){
            pq.enqueue(s);
        }

        while(pq.size() > k){
            pq.dequeue()
        }

        return pq.front();
    }
}
