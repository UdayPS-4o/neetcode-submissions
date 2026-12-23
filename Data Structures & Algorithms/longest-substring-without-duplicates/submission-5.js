class Solution {
    /**
     * @param {string} s
     * @return {number}
     */

    lengthOfLongestSubstring(s) {
        let res=0, l=0;

        let len=0;
        let set = new Set();
        for (let i=0; i<s.length; i++){
            let c = s[i];
            if(set.has(c)){
                while(l < i){
                    if(s[l] == c) {
                        l++;
                        break;
                    }
                    len--;
                    set.delete(s[l]);
                    l++;
                }
            }else{
                set.add(c);
                len++;
                res = Math.max(res, len);
            }
        }
          
        

        return res;
    }
}
