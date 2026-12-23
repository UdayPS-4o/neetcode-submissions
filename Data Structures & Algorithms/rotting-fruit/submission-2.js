class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    orangesRotting(grid) {
        let [rl, cl] = [grid.length, grid[0].length];
        let q = new Deque();

        for(let i=0; i<rl; i++){
            for(let j=0; j<cl; j++){
                if(grid[i][j] == 2){
                    q.pushBack([i,j]);
                }
            }
        }

        function add(r,c){
            if(r<0 || r>=rl || c<0 || c>=cl) return;
            if(grid[r][c] != 1) return;
            q.pushBack([r,c]);
            grid[r][c] = 2;
        }

        let time = -1;
        while(q.size() > 0){
            let sz = q.size();
            for(let i=0; i<sz; i++){
                let [r,c] = q.popFront();
                add(r+1,c);
                add(r-1,c);
                add(r,c+1);
                add(r,c-1);
            }
            time++
        }
        
          for(let i=0; i<rl; i++){
            for(let j=0; j<cl; j++){
                if(grid[i][j] == 1){
                    return -1
                }
            }
        }

        return time == -1 ? 0 : time;     
    }
}
