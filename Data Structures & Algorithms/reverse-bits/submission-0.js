class Solution {
    /**
     * @param {number} n - a positive integer
     * @return {number} - a positive integer
     */
    reverseBits(x) {
        let res = 0;

        for(let i=0; i<32; i++){
            res = (res << 1) | (x & 1);
            x >>>= 1;
        }
        return res >>> 0;
    }
}
