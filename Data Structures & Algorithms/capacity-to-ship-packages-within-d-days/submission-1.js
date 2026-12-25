class Solution {
    /**
     * @param {number[]} weights
     * @param {number} days
     * @return {number}
     */
    shipWithinDays(weights, days) {
        
        function daysNeeded(cap){
            let need=1, load=0;
            for (const w of weights){
                if(load + w > load){
                    need++;
                    load=0;
                }
                load+= w;
            }
            return need
        }

        let l = Math.max(...weights);
        let r = weights.reduce((a,b)=> a+b, 0);
        
        while(l<r){
            let cap = (l+r)>>1;
            if(daysNeeded(cap) <= days) r=cap;
            else l=cap+1;
        }


        return l;
    }
}
