class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        for (let i=0; i<9; i++){
            let map = new Array(10).fill(0);
            for (let j=0; j<9; j++){
                if (board[i][j] && ++map[ board[i][j] ] > 1) return false;
            }
        }

        for (let i=0; i<9; i++){
            let map = new Array(10).fill(0);
            for (let j=0; j<9; j++){
                if (board[j][i] && ++map[ board[j][i] ] > 1) return false;
            }
        }
 
        for (let a=0; a<9; a+=3){
            for (let b=0; b<9; b+=3){

                let map = new Array(10).fill(0);
                for (let i=a; i<3+a; i++){
                    for (let j=b; j<3+b; j++){
                        if (board[i][j] && ++map[ board[i][j] ] > 1) return false;
                    }
                }

            }
        }

        return true;
    }
}
