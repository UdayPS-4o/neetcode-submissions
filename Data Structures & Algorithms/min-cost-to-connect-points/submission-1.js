class Solution {
    /**
     * @param {number[][]} points
     * @return {number}
     */
    minCostConnectPoints(points) {
        let adj={};
        const N=points.length;
        for (let i = 0; i < N; i++) {
            adj[i] = [];
        }

        for (let i = 0; i < N; i++) {
            const [x1, y1] = points[i];
            for (let j = i + 1; j < N; j++) {
                if(i==j) continue;
                const [x2, y2] = points[j];
                const dist = Math.abs(x2-x1) + Math.abs(y2-y1)
                adj[i].push([dist, j])
                adj[j].push([dist, i])
            }
        }

        let q = new MinPriorityQueue(e=>e[0]);
        q.push([0,0])
        let cost = 0;
        let visited = new Set();

        while(visited.size < N){
            let sz= q.size()
            let [w, n] = q.pop();
            if(visited.has(n)) continue;
            
            cost += w;
            visited.add(n);

            let next = adj[n];
            for(const e of next){
                q.push(e)
            }
            
        }

        return cost;
    }
}
