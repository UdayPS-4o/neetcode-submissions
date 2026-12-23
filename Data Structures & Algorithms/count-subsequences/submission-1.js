class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {number}
     */
    numDistinct(s, t) {
        if(t=="") return 1;
        let res=0;
        let cache = new Map();

        function dfs(i, j){
            if(j==t.length) return 1;
            if(i==s.length) return 0;

            let key = i+"-"+j;
            if(cache.get(key)) return cache.get(key);

            let res = dfs(i+1, j);
            if(s[i] == t[j]) res+= dfs(i+1, j+1) 
            cache.set(key, res)
            return res;
        }

        return dfs(0,0);
    }
}
