class Solution {
    /**
     * @param {number[][]} grid
     */
    islandsAndTreasure(grid) {
        let [rl, cl] = [grid.length, grid[0].length];
        let q = new Deque();
        const INF = 2147483647;

        for(let i=0; i<rl; i++){
            for(let j=0; j<cl; j++){
                if(grid[i][j] == "0"){
                    q.pushBack([i,j]);
                }
            }
        }

        function add(r,c){
            if(r<0 || r>=rl || c<0 || c>=cl) return;
            if(grid[r][c] != INF) return;
            q.pushBack([r,c]);
            grid[r][c] = depth+1;
        }

        let depth = 0;

        while(q.size() > 0){
            const sz = q.size();
            for(let i=0; i<sz; i++){
                let [r,c] = q.popFront();
                grid[r][c] = depth;
                add(r+1,c);
                add(r-1,c);
                add(r,c+1);
                add(r,c-1);
            }
            depth++
        }
        
        
        return grid;
    }
}
