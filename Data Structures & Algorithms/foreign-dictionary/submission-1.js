class Solution {
    /**
     * @param {string[]} words
     * @return {string}
     */
    foreignDictionary(words) {
        let adj = {};
        for (const w of words) {
            for (const c of w) {
                if (!adj[c]) adj[c] = new Set();
            }
        }

        for(let i=0; i<words.length-1; i++){
            let curr = words[i];
            let next = words[i+1];
            if(curr.length > next.length && curr.includes(next)) return "";
            for(let j=0; j<curr.length; j++){
                if(curr[j]==next[j]) continue;
                adj[next[j]].add(curr[j]); 
                break;
            }
        }

        console.log(adj)

        let visiting = new Set();
        let done = new Set();
        let res = [];

        function dfs(n){
            if(visiting.has(n)) return false;
            if(done.has(n)) return true;

            visiting.add(n);
            for(const c of adj[n] || []){
                if(!dfs(c)) return false;
            }

            visiting.delete(n);
            done.add(n);
            res.push(n);
            return true;
        }

        for(const k of Object.keys(adj)){
            if(!dfs(k)) return "";
        }

        return res.join("");

    }
}
