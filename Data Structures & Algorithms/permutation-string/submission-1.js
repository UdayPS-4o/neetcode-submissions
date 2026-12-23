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
        if(s1.length > s2.length) return false;
        let window = s1.length;

        let map = {};
        for (let c of s1){
            map[c] ? map[c]++ : map[c] = 1;
        }

        let l=0, r=l+window-1;

        while(r < s2.length){
            let substr = s2.substr(l,window);
            if(this.isValidWindow(substr, {...map} )) return true;
            l++; r++;

        }

        return false;

    }
}
