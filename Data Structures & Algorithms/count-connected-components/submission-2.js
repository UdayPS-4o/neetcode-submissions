class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @return {number}
     */
    countComponents(n, edges) {
        
        const preMap = Array.from({ length: n }, () => []);
        for(const [a,b] of edges){
            preMap[a].push(b);
            preMap[b].push(a);
        }

        let cycle = new Set();
        let visited = 0;

        function dfs(a, o){
            if(cycle.has(a)) return false;

            cycle.add(a);
            for(const s of preMap[a]){
                if(s==o) continue;
                dfs(s,a);
            }
        }

        for(let i=0; i<n; i++){
            if(!cycle.has(i)) {
                dfs(i);
                visited++;
            }
        }

        return visited;
    
    }
}
