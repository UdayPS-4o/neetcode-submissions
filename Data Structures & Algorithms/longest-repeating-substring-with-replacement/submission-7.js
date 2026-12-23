class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */


    characterReplacement(s, k) {
        let l=0, r=0, res=0, longest=0;
        let map = {};
        while(r<s.length){
            map[s[r]] = (map[s[r]] || 0) + 1;
            longest = Math.max(longest, map[s[r]]);
                
            if((r-l+1)-longest > k  ){
                map[s[l]]--;
                l++;
            }
            res = Math.max(res, (r-l+1));
            r++;
        } 
        return res;

    }

}
