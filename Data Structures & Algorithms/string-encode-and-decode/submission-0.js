class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let res = "";
        for(let str of strs){
            res += str.length;
            res += str;
            // for(let i=0; i<str.length; i++){
                
            // }
        }
        console.log("encoded => ", res);
        return res;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    // 5hello2hi
    decode(str) {
        let res = [];
        let temp = "";
        let strLen = 0;
        for(let i=0; i<str.length; i++){
            strLen--;
            if (strLen == -1) { 
                strLen = parseInt(str[i]); 
                temp = "";
                if(strLen == 0) res.push(temp);
                continue;
            }
            temp += str[i];
            console.log(temp)
            if(strLen == 0) res.push(temp)
        }
        return res;
    }
}
