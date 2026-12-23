class Solution {
    /**
     * @param {number[][]} heights
     * @return {number[][]}
     */
    pacificAtlantic(heights) {
        let [rl, cl] = [heights.length, heights[0].length];
        let res = [];
        let visited = Array.from({length: rl}, () => Array(cl).fill(0));
        let flag = "x";
        function dfs(r,c, h){
            if(r<0 || c<0 || r>=rl || c>=cl || visited[r][c] == flag) return;

            let cur = heights[r][c];
            if(cur >= h){
                if(visited[r][c] == "x" && flag == "y") res.push([r,c]);
                visited[r][c] = flag;
                dfs(r+1,c, cur);
                dfs(r-1,c, cur);
                dfs(r,c+1, cur);
                dfs(r,c-1, cur);
            }
        }

        for(let i=0; i<rl; i++){
            dfs(i, 0, 0);
        }
        for(let j=0; j<cl; j++){
            dfs(0, j, 0);
        }   

        flag = "y";

        for(let i=0; i<rl; i++){
            dfs(i, cl-1, 0);
        }
        for(let j=0; j<cl; j++){
            dfs(rl-1, j, 0);
        }   
        return res;
    }
}
