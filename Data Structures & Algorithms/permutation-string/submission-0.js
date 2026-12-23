class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    

    isValidWindow(str, map){
        console.log(str, map)
        for (let c of str){
            if(map[c]){
                map[c]--;
            } else {
                return false;
            }
        }
        return true;
    }

    checkInclusion(s1, s2) {
        let sm = s1.length > s2.length ? s2 : s1;
        let lg = s1.length > s2.length ? s1 : s2;
        let window = sm.length;

        let map = {};
        for (let c of sm){
            map[c] ? map[c]++ : map[c] = 1;
        }

        let l=0, r=l+window-1;

        while(r < lg.length){
            let substr = lg.substr(l,window);
            if(this.isValidWindow(substr, {...map} )) return true;
            l++; r++;

        }

        return false;

    }
}
