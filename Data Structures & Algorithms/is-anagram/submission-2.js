class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        let map = {};

        for (let i=0; i < s.length; i++){
            if(map[s[i]]) map[s[i]]++; else map[s[i]] = 1;
        }

        for (let i=0; i < t.length; i++){
            if(map[t[i]] > 0) map[t[i]]--; else {
                return false;
            }
        }

        let x = Object.values(map)
        
        x.forEach(e=> {
            if(e != 0) return false;
        });

        return true;
    }
}
