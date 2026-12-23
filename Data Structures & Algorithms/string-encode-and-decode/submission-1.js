class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let res = "";
        for(let str of strs){
            res += str.length + "/";
            res += str;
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
            temp += str[i];
            if (strLen < 0) { 
                if(str[i] == "/") {
                    strLen = parseInt(temp);  
                    temp = "";
                };
                if(strLen != 0) continue;
            }
            console.log(temp)
            if(strLen == 0) {
                res.push(temp);
                temp = "";
            }
        }
        return res;
    }
}
