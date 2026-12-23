class Solution {
    /**
     * @param {number[][]} points
     * @param {number} k
     * @return {number[][]}
     */
    kClosest(points, k) {
        let pq = new MaxPriorityQueue(p=>p[1]);
        for(const p of points){
            let [x,y] = p;
            pq.push([p, (x**2 + y**2)])

            if(pq.size() > k) pq.pop();
        }
        let res = [];
        while(pq.size() > 0){
            res.push(pq.pop()[0])
        }

        return res
    }
}
