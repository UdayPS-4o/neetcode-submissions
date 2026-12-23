class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */


    characterReplacement(s, k) {
        let l=0, r=0, res=0, longest=0;
        let map = {};
        while(l<s.length){
            while(r<s.length){
                map[s[r]] ?  map[s[r]]++ :  map[s[r]] = 1;
                longest = Math.max(longest,map[s[r]]);
                console.log({l,r,res,longest})
                if(k+longest>=r-l+1){
                    res = Math.max(res, r-l+1);
                    r++;
                }else{
                    break;
                }
            }
            l++;
        } 
        return res;

    }

}
