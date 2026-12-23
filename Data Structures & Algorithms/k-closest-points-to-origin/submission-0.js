class Solution {
    /**
     * @param {number[][]} points
     * @param {number} k
     * @return {number[][]}
     */
    kClosest(points, k) {
        let pq = new MinPriorityQueue(p=>p[1]);
        for(const p of points){
            let [x,y] = p;
            pq.enqueue([p, (x**2 + y**2)])
        }
        let i=0;
        let res = [];
        while(i<k){
            res.push(pq.dequeue()[0])
            i++;
        }

        return res
    }
}
