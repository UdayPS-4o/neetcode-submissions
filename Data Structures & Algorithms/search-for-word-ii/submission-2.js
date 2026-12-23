class TreeNode{
    constructor(e){
        this.end =false;
        this.val = e;
    }
}
class Trie{
    constructor(){
        this.root = new TreeNode();
    }

    addword(word){
        let curr = this.root;
        let i=1;
        for(const c of word){
            if(curr[c]) curr = curr[c]; else
            {
                curr[c] = new TreeNode(c);
                curr = curr[c];
            }
            if(i++ == word.length) curr.end = true; 
        }
        return true;
    }
    
    addwords(arr){
        arr.forEach(e=>{
            this.addword(e);
        })
    }
}

class Solution {
    /**
     * @param {character[][]} board
     * @param {string[]} words
     * @return {string[]}
     */

    findWords(board, words) {
        let res=[];
        let trie = new Trie();
        trie.addwords(words);

        let visit = new Set();
        let rl = board.length-1;
        let cl = board[0].length-1;
        function dfs(r, c, node, word){
            if(r>rl || c >cl || r<0 || c<0 || visit.has(`${r},${c}`)) return;
            let char = board[r][c];
            if(!node[char]) return;

            word+= char;
            visit.add(`${r},${c}`);

            if(node[char].end){
                res.push(word);
                node[char].end = false;
            }

            dfs(r+1,c, node[char], word)
            dfs(r-1,c, node[char], word)
            dfs(r,c+1, node[char], word)
            dfs(r,c-1, node[char], word)

            visit.delete(`${r},${c}`)
        }

        for(let i=0; i<=rl; i++){
            for(let j=0; j<=cl; j++){
                dfs(i,j, trie.root, "")
            }
        }

        return res;
    }

    

    findword(board, word){
        let visited = grid(board.length)
        for(c of word){
            
        }
    }


}
