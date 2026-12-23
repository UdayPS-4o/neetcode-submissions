class Solution {
    /**
     * @param {character[][]} board
     * @return {void} Do not return anything, modify board in-place instead.
     */
    solve(board) {
        const [rows, cols] = [board.length, board[0].length];
        const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

        const dfs = (r, c) => {
            if (board[r]?.[c] !== 'O') return;
            board[r][c] = '#';
            for (const [dr, dc] of dirs) dfs(r + dr, c + dc);
        };

        for (let r = 0; r < rows; r++) {
            dfs(r, 0);
            dfs(r, cols - 1);
        }
        for (let c = 0; c < cols; c++) {
            dfs(0, c);
            dfs(rows - 1, c);
        }

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                board[r][c] = board[r][c] === '#' ? 'O' : 'X';
            }
        }
    }
}