class Solution {
    /**
     * @param {string} S
     * @return {number[]}
     */
    partitionLabels(S) {
        let map = new Map();
        let res = [];
        for(let i=0; i<S.length; i++){
            let c=S[i];
            map.set(c, i);
        }

        let count=0, end=0;
        for(let i=0; i<S.length; i++){
            count++
            let c=S[i];
            end=Math.max(end, map.get(c));
            if(i==end){
                res.push(count);
                count = 0;
            }
        }

        return res;
    }
}
