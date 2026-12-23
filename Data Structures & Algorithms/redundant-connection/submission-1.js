class Solution {
    /**
     * @param {number[][]} edges
     * @return {number[]}
     */
    findRedundantConnection(edges) {

        let par = new Array(edges.length + 1).fill(0).map((_, i) => i);

        function find(n){
            if(par[n] == n) return n;
            return par[n] = find(par[n]);
        }

        function union(a, b){
            let [p,q] = [find(a), find(b)];
            if(p==q) return false;
            
            par[p] = q;
            return true
        }

                
        for (const [a, b] of edges) {
            if(!union(a,b)) return [a,b];
        }
    }
}
