class Solution {
    /**
     * @param {string} digits
     * @return {string[]}
     */
    letterCombinations(digits) {
        let chars = [
            "",      // 0 
            "",      // 1
            "abc",   // 2
            "def",   // 3
            "ghi",   // 4
            "jkl",   // 5
            "mno",   // 6
            "pqrs",  // 7
            "tuv",   // 8
            "wxyz"   // 9
        ];
        let res=[];
        function dfs(i, curr=""){
            if(i >= digits.length) if(curr != "") return res.push(curr); else return;

            for(const c of chars[parseInt(digits[i])]){
                dfs(i+1, curr+c);
            }
        }

        dfs(0,"")
        return res;
    }
}
