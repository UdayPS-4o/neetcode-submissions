class Solution {
    /**
     * @param {string} s
     * @return {number}
     */

    lengthOfLongestSubstring(s) {
        let res=0, l=0;
        let map = {};
        
        for (let c of s){
            if(map[c]){
                map = {};
                map[c] = true;
                l=1;
            }else{
                map[c]=true;
                l++;
                res= Math.max(l,res);
            }
        }

        return res;
    }
}
