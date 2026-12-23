class Solution {
    /**
     * @param {number} n
     * @return {number[]}
     */
    hammingWeight(n) {
        let res = 0;

        while(n !== 0){
            res += n & 1
            n = n >> 1;
        }

        return res;
    }
    countBits(n) {
        let res = [];
        for (let i=0; i<=n; i++){
            res.push (this.hammingWeight(i));
        }
        return res;
    }
}
