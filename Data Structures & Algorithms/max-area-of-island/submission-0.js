class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    maxAreaOfIsland(grid) {
         let [rl, cl] = [grid.length, grid[0].length];
    let res = 0;


    function dfs(r,c){
        if(r<0 || c<0 || r>=rl || c>=cl || grid[r][c] != "1") return 0;
        
        grid[r][c] = "x";

        let total = 1 +
        dfs(r+1,c) + 
        dfs(r-1,c) + 
        dfs(r,c+1) + 
        dfs(r,c-1) 
        return total;
    }

    for(let i=0; i<rl; i++){
        for(let j=0; j<cl; j++){
            if(grid[i][j] == "1"){
                let o = dfs(i,j,0);
                res = Math.max(res, o);
            }
        }   
    }

    return res;
    }
}
