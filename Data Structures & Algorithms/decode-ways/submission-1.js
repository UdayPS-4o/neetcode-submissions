    class Solution {
        /**
         * @param {string} s
         * @return {number}
         */
        numDecodings(s) {
            let memo = {};
            memo[s.length] = 1;

            function dfs(i){
                if(memo[i]) return memo[i];
                if(s[i]=="0" || i>s.length-1) return 0; 

                let res = dfs(i+1);

                if(s[i]=="1" || (s[i]=="2" && parseInt(s[i+1])< 7) ){
                    res+= dfs(i+2);
                }
                memo[i] = res
                return res;
            }
        
            return dfs(0);
        
        }
    }
