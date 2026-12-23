class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */

    groupAnagrams(strs) {
        let map = {};
        for(let s of strs){
            let arr = new Array(26).fill(0);
            for(let c of s){
                arr[c.charCodeAt(0) - "a".charCodeAt(0)] += 1;
            }
            map[arr.toString()] ? map[arr.toString()].push(s) : map[arr.toString()] = [s];
        }

        return Object.values(map);
        
    }
}
