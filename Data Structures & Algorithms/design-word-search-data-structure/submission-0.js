class TreeNode{
    constructor(e){
        this.end = false;
    }
}

class WordDictionary {
    constructor() {
        this.root = new TreeNode("");
    }
    /**
     * @param {string} word
     * @return {void}
     */
    addWord(word) {
        let curr = this.root;
        let i=1;
        for(const c of word){
            if(curr[c]) curr = curr[c];
            else{
                curr[c] = new TreeNode(c);
                curr = curr[c]
            }
            if(i++ == word.length) curr.end = true;
        }
        return true;
    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word, curr = this.root) {
        let i=1;
        for(const c of word){
            if(c == "."){
                let res = false;
                    for (const key in curr) {
                        if(key == "end") continue;
                        if(this.search(word.substring(i), curr[key])) return true;
                    }
                    return false
            }
            if(!curr[c]) return false;
            curr = curr[c];
            i++
        }
        return curr.end
    }
}
