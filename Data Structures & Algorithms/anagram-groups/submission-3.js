class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */

    isAnagram(s, t) {
        if (s.length !== t.length) return false;
        let map = {};

        for (let i=0; i < s.length; i++){
            if(map[s[i]]) map[s[i]]++; else map[s[i]] = 1;
        }

        for (let i=0; i < t.length; i++){
            if(map[t[i]] > 0) map[t[i]]--; else {
                return false;
            }
        }

        return Object.values(map).every(e => e === 0);
    }


    groupAnagrams(strs) {
        let map = {};
        let res = [];
        for(let i=0; i<strs.length; i++){
            let key = strs[i].length;
            if (!map[key]) map[key] = [];
            map[key].push(strs[i]);
        }
        let keys = Object.keys(map);
        console.log({keys,map})
        for(let i=0; i<keys.length; i++){
            let arr = map[keys[i]];
            for(let j=0; j<arr.length; j++){
                if (arr[j] == null) continue;
                let tempArr = [arr[j]];
                for(let k=j+1; k<arr.length; k++){
                     console.log("i j k", i, j, k, arr[j],arr[k])
                    if(arr[j] != null && arr[k] != null && this.isAnagram(arr[j],arr[k])){
                        tempArr.push(arr[k]);
                        arr[k] = null;
                    }
                }
                res.push(tempArr);
            }
        }

        return res;
        
    }
}
