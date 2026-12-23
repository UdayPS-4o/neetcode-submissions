class Solution {
    /**
     * @param {number[]} digits
     * @return {number[]}
     */
    plusOne(d) {
        d[d.length-1]++;
        for(let i=d.length-1; i>-1; i--){
            if(d[i]==10){
                d[i] = 0;
                if(i==0){
                    d.unshift(1)
                } else
                d[i-1]++;
            }
        }
        return d
    }
}
