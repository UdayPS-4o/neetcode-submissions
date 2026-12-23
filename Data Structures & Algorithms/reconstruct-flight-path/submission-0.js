class Solution {
    /**
     * @param {string[][]} tickets
     * @return {string[]}
     */
    findItinerary(tickets) {
        let t=0;
        let adj={};

        for(const [f, t] of tickets){
            if(!adj[f]) adj[f]=[];
            adj[f].push(t);
        } 

        for (const [key, value] of Object.entries(tickets)){
            adj[key] = value.sort((a,b) => b.localeCompare(a))
        }

        console.log(adj)
        let res = ["JFK"];
        for(let i=0; i<tickets.length; i++){
            let cur =  res.at(-1);
            let next = adj[cur].pop();

            res.push(next);
        }

        return res
    }
}
