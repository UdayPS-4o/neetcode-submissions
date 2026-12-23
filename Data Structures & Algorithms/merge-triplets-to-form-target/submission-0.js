class Solution {
    /**
     * @param {number[][]} triplets
     * @param {number[]} target
     * @return {boolean}
     */
    mergeTriplets(triplets, target) {
        let [a, b, c] = [0,0,0];
        let [x, y, z] = target;

        for(const [q, r, s] of triplets){
            if(q == x) a=1;
            if(r == y) b=1;
            if(s == z) c=1;
            
            if(q>x || r>y || s>z) return false;
        }

        return (a==1 && b==1 && c==1);
    }
}
