class Solution {
    /**
     * @param {character[][]} board
     * @return {void} Do not return anything, modify board in-place instead.
     */
    solve(board) {
        let [rl, cl] = [board.length, board[0].length];
        
        function dfs(r,c){
            if(r<0 || c<0 || r>=rl || c>=cl) return;
            if(board[r][c] != 'O') return;

            board[r][c] = '#';

            dfs(r+1,c);
            dfs(r-1,c);
            dfs(r,c+1);
            dfs(r,c-1);
        }

        for (let i = 0; i < rl; i++) dfs(i, 0);
        for (let j = 0; j < cl; j++) dfs(0, j);
        for (let i = 0; i < rl; i++) dfs(i, cl - 1);
        for (let j = 0; j < cl; j++) dfs(rl - 1, j);

        for(let i=0; i<rl; i++){
            for(let j=0; j<cl; j++){
                board[i][j] = board[i][j] == '#' ? "O" : "X";
            }
        }        
        

    }
}
