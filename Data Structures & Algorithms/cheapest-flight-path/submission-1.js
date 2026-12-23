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
        let lvl = 0;
        let res=0;
        let reached = false;

        q.push([src, 0])
        console.log(JSON.stringify(adj))
        while(q.size() > 0){
            let [cur,cost] = q.pop()
            console.log({cur, cost})
            res=cost;
            if(lvl++ <= k){
                for(const [t,c] of adj[cur] || []){
                    q.push([t,c+cost]);
                }
            }

            if(cur == dst){
                reached = true; break;
            };
        }

        return reached ? res : -1;

    }
}
