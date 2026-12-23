class Solution {
    /**
     * @param {string} s
     * @return {string}
     */

    longestPalindrome(s) {
        let res = "";

        function search(l, r){
            while(l>=0 && r<s.length && s[l] == s[r]){
                if(res.length < r-l+1) res = s.slice(l, r+1);
                l--;
                r++;
            }
        }

        for(let i=0; i<s.length; i++){
            search(i, i);
            search(i, i+1);
        }

        return res;
    }
}
