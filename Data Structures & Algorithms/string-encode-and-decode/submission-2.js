class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let res = "";
        for(let str of strs){
            res += str.length + "/" + str;
        }
        console.log("encoded => ", res);
        return res;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        let res = [], i=0;
        while(i < str.length){
            let j=0;
            while (str[i] != "/"){
                i++;
                j++;
            }

            let len = parseInt(str.substr(i-j, j));
            console.log(len);

            let word = str.substr(i+1, len);

            j=0;
            i= i+len+1;

            console.log({word, i, j});
            res.push(word)
        }

        return res;
    }
}
