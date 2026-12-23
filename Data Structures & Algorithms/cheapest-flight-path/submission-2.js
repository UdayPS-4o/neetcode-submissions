class Solution {
    /**
     * @param {number} n
     * @param {number[][]} flights
     * @param {number} src
     * @param {number} dst
     * @param {number} k
     * @return {number}
     */
    findCheapestPrice(n, flights, src, dst, k) {
        let adj={};

        for(const [f, t, c] of flights){
            if(!adj[f]) adj[f] = [];
            adj[f].push([t,c]);
        }

        let q = new MinPriorityQueue(e=>e[1]);
        q.push([src, 0])

        // console.log(JSON.stringify(adj))

        while(q.size() > 0){
            let [cur,cost, stops=0] = q.pop()
            // console.log({cur, cost})
            if(stops <= k){
                for(const [t,c] of adj[cur] || []){
                    q.push([t,c+cost, stops+1]);
                }
            }

            if(cur == dst) return cost;
        }

        return -1;

    }
}
