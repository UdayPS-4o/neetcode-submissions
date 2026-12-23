class Solution {
    /**
     * @param {string} s
     * @return {number}
     */

    lengthOfLongestSubstring(s) {
        let res=0, l=0, r=0;
        let map = {};
        while(r<s.length){
            if(!map[ s[r] ]){
                map[ s[r] ] = 1;
                l++;
                res = Math.max(res, l);
            } else {
                map = {};
                l=0;
            }
            r++
        }

        return res;
    }
}
