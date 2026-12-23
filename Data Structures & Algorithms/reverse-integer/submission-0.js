class Solution {
    /**
     * @param {number} x
     * @return {number}
     */
    reverse(x) {
        let res = 0;
        let isNegative = x < 0;
        x=Math.abs(x);
        const MAX = 2 ** 31 - 1;
        const MIN = -(2 ** 31);

        while(x>0){
            let e = x % 10;
            x = Math.trunc(x/10);
            res*= 10; 
            if(res>MAX || res<MIN) return 0;
            res+= e; 
        }

        return isNegative ? -1 * res : res;
    }
}
