class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        let q = [];
        let map = {
            "]":"[",
            "}":"{",
            ")":"("
        }
        for(let c of s){
            if(map[c]){
                if(map[c] != q.pop()) return false;
            }else{
                q.push(c);
            }
        }
        return q.length === 0;
    }
}
