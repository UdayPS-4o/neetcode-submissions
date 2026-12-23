class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        let row = Array.from({ length: 9 }, () => new Set());
        let col = Array.from({ length: 9 }, () => new Set());
        let box = Array.from({ length: 9 }, () => new Set());

            for (let i=0; i<9; i++){
                for (let j=0; j<9; j++){
                    let el = board[i][j];
                    if (el == ".") continue;
                    if( row[i].has(el) ) return false; else row[i].add(el);
                    if( col[j].has(el) ) return false; else col[j].add(el);

                    let bx = Math.floor(i/3) + (3* Math.floor(j/3)) ;
                    if( box[bx].has(el) ) return false; else box[bx].add(el);
                }
            }

        return true;
    }
}
