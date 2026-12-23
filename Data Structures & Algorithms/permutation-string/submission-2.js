class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */


    checkInclusion(s1, s2) {
        if(s1.length > s2.length) return false;
        let window = s1.length;

        let map1 = {}, map2= {}, matches=0;
        for (let c of s1){
            map1[c] ? map1[c]++ : map1[c] = 1;
        }
        for (let c of s2.substr(0, window)){
            map2[c] ? map2[c]++ : map2[c] = 1;
        }
        for (let [key, value] of Object.entries(map1) ){
            if (map1[key] == map2[key]) matches++; 
        }

        console.log({map1, map2, m: matches, w: window} ); 
        
        let target = Object.keys(map1).length;
        let l=1, r=l+window-1;

        if(matches == target) return true;

        while(r < s2.length){     
            console.log({l, r, map1, map2, m: matches, w: window} ); 
            let lc = s2[l-1];
            let rc = s2[r];

            map2[rc] && map2[rc] == map1[rc] ? matches-- : 0 ; 
            map2[rc] = ( map2[rc] || 0 ) + 1;
            map2[rc] && map2[rc] == map1[rc] ? matches++ : 0 ; 

            
            map2[lc] && map2[lc] == map1[lc] ? matches-- : 0 ; 
            map2[lc]--;
            map2[lc] && map2[lc] == map1[lc] ? matches++ : 0 ; 

            if(matches == target) return true;

            // if(map2[ s2[l] ] == map1[ s2[l] ])
            
            l++; r++;
        }

        return false;

    }
}
