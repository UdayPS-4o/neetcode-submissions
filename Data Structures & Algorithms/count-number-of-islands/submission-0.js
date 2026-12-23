class Solution {
    /**
     * @param {character[][]} grid
     * @return {number}
     */
    numIslands(grid) {
        let rl = grid.length;
        let cl = grid[0].length;
        let res = 0;


        function bfs(r,c){
            let q = [[r,c]];
            let head = 0;
            grid[r][c] = "x";

            while(q.length > head){
                let [r,c] = q[head++];
                let dirs = [ [r+1,c], [r-1,c], [r,c+1], [r,c-1]];

                for(const [nr, nc] of dirs){
                    if(nr>=rl || nc >= cl || nr<0 || nc<0 || grid[nr][nc] != "1") continue;
                    grid[nr][nc] = "x";
                    q.push([nr,nc]);
                }
            }
        }

        for (let i = 0; i < rl; i++) {
            for (let j = 0; j < cl; j++) {
                if(grid[i][j] == "1"){
                    res++;
                    bfs(i, j);
                }
            }
        }

        return res;

    }
}
