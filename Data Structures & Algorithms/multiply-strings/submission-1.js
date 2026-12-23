class Solution {
    /**
     * @param {string} num1
     * @param {string} num2
     * @return {string}
     */

    multiply(num1, num2) {
        num1 = num1.split("");
        num2 = num2.split("");

        let res = Array(num1.length + num2.length).fill(0);

        for(let i=num1.length-1; i>=0; i--){
            for(let j=num2.length-1; j>=0; j--){
                let m = num1[i] * num2[j] + res[i + j + 1] ;
                res[i + j + 1] = m%10;
                res[i + j] +=  Math.floor(m/10);
            }
        }

        return res.join("").replace(/^0+(?=\d)/, "");
    }
}
