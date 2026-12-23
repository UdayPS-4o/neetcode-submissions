class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n) {
        let [a,b] = [1,1];
        for(let i=0; i<n-1; i++){
            let t=a;
            a=a+b;
            b=t;
        }
        return a
    }
}
