class Solution {
    /**
     * @param {string} s
     * @return {number}
     */

    lengthOfLongestSubstring(s) {
        let res=0, l=0, r=0;
        while(l<s.length){
            let map = {};
            let len=0;
            while(r<s.length){
                let c = s[r];
                if(!map[c]){
                    map[c] = true;
                    len++;
                }else{
                    break;
                }
                r++;
            }
            l=r;
            res= Math.max(res,len)
        }

        return res;
    }
}
