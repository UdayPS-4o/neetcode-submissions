class Solution {
    /**
     * @param {character[][]} board
     * @param {string} word
     * @return {boolean}
     */
    exist(b, word) {
        let i=0;
        let res= false;

        function dfs(r,c, i){
            if(r<0 || c<0 || r>= b.length || c>=b[0].length) return;
            let char = word[i];
            let curr = b[r][c];
            
            if(curr == char){
                if(i==word.length-1) return res=true; 
                b[r][c] = 0;
                dfs(r+1, c, i+1);
                dfs(r-1, c, i+1);
                dfs(r, c+1, i+1);
                dfs(r, c-1, i+1);
                b[r][c] = char;
            }else{
                return;
            }

        }
        for(let i=0; i<b.length; i++){
            for(let j=0; j<b[0].length; j++){
                dfs(i,j,0);
            }
        }
        return res;
    }
}
