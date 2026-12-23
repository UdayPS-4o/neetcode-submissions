class Solution {
    networkDelayTime(times, n, k) {

        let t=0;
        let adj={};

        for(const [n,p,d] of times){
            if(!adj[n]) adj[n]=[];
            adj[n].push([p,d]);
        } 

        console.log(adj)
        let q = new MinPriorityQueue(e=>e[1]);
        let visited = new Set();

        q.push([k, 0]);

        while(q.size() > 0){
            let [n,w] = q.pop();
            if(visited.has(n)) continue;
            visited.add(n);

            t = Math.max(t,w);

            for(const [n2, w2] of adj[n] || []){
                if(!visited.has(n2)) q.push([n2, w2 + w]);
            }
            
        }


        if(visited.size == n) return t; else return -1;

    }
}
