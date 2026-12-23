class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    swimInWater(grid) {
        let [rl, cl] = [grid.length, grid[0].length];
        
        let visited = new Set();
        let q = new MinPriorityQueue(e=>e[0]);
        //bfss
        q.push([0,0,0]);
        let res = 0;

        function add(r,c){
            if(r<0 || r>=rl || c<0 || c>=cl || visited.has(`${r},${c}`)) return;
            q.push([Math.max(res, grid[r][c]), r,c]);
        }

        while(q.size() > 0){
            let [n, r,c] = q.pop();
            visited.add(`${r},${c}`);
            res = Math.max(res, grid[r][c]);
            
            if(r==rl-1 && c==cl-1) break;
            
            add(r+1,c);
            add(r-1,c);
            add(r,c+1);
            add(r,c-1);

        }

        return res;
    }
}
