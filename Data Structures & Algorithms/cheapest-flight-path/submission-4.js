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
        let adj=Array.from({ length: n }, () => []);
        let prices = Array(n).fill(Infinity);

        for(const [f, t, c] of flights){
            if(!adj[f]) adj[f] = [];
            adj[f].push([t,c]);
        }

        let q = new Queue(e=>e[1]);
        q.push([src, 0])

        let lvl=0;

        while(q.size() > 0){
            let sz = q.size();
            for(let i=0; i<sz; i++){
                let [cur,cost, stops=0] = q.pop()
                if(stops == k+1) break;
                // console.log({cur, cost})
                if(stops <= k){
                    for(const [t,c] of adj[cur] || []){
                        if(c+cost < prices[t]) {
                            prices[t] = c+cost;
                            q.push([t,c+cost, stops+1]);
                        }
                    }
                }
            }
        }

        return prices[dst] == Infinity ? -1: prices[dst];

    }
}
