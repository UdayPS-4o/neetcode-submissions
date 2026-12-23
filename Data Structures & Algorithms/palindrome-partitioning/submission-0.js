class Solution {
    /**
     * @param {string} s
     * @return {string[][]}
     */
    partition(s) {
        function isPal(l,r){
            while(l<r){
                if(s[l] != s[r]){
                    return false;
                }
                l++, r--;
            }
            return true
        }

        let res=[];
        let path=[];

        function dfs(start){
            if(start == s.length) return res.push([...path]);

            for(let end=start; end<s.length; end++){
                if(isPal(start, end)){
                    path.push(s.slice(start, end+1));
                    dfs(end+1)
                    path.pop();
                }
            }
        }
        dfs(0);

        return res
    }   
}
