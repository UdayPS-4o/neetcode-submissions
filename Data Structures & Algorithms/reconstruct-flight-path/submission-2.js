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

        for (const [key, value] of Object.entries(adj)){
            adj[key] = value.sort((a,b) => b.localeCompare(a))
        }

        let res = [];

        function dfs(fr){
            let dest = adj[fr] || [];
            while(dest.length > 0){
                dfs(dest.pop())
            }
            res.push(fr)
        }

        dfs("JFK")
        
        return res.reverse();
    }
}
