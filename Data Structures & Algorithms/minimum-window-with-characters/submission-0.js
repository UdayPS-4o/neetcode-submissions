class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s, t) {
        if (s.length < t.length) return "";

        let tmap = {}, smap={}, chars=0, matches=0, l=0, r=-1, res="";
        
        for(let c of t){
            !tmap[c] ? chars++ : 0;
            tmap[c] = (tmap[c] || 0) + 1;
        }

        while(r<s.length){
            if(matches == chars){
                smap[s[l]]--;
                if(smap[s[l]]+1 == tmap[s[l]]){
                    matches--;
                }
                l++;
                // console.log({s, l, r, c:chars, m:matches, ch:s.substring(l, r+1)})
            }else{
                r++
                // console.log({s, l, r, c:chars, m:matches, ch:s.substring(l, r+1)})
                smap[s[r]] = (smap[s[r]] || 0) + 1;
                
                if(smap[s[r]] == tmap[s[r]]){
                    matches++;
                }

            }
            if(matches == chars){
                if(!res || res.length > s.substring(l, r+1).length){
                    res = s.substring(l, r+1);
                }
            }

        }

        return res

    }
}
