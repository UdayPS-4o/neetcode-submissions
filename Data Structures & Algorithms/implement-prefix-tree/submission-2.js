class TreeNode{
    constructor(e){
        this.val = e;
        this.end = false;
    }
}

class PrefixTree {
    constructor() {
        this.root = new TreeNode("");
    }

    /**
     * @param {string} word
     * @return {void}
     */
    insert(word) {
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
    search(word) {
        let curr = this.root;
        let i=1;
        for(const c of word){
            console.log(curr.val)
            if(curr[c]) curr = curr[c]; else return false
            if(i++ == word.length && curr && curr.end == true) return true;
        }
        return false;
    }

    /**
     * @param {string} prefix
     * @return {boolean}
     */
    startsWith(prefix) {
        let curr = this.root;
        let i=1;
        for(const c of prefix){
            if(curr[c]) curr = curr[c]; else return false;
            if(i++ == prefix.length) return true;
        }
        return false;
    }
}
