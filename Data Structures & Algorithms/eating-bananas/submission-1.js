class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles, h) {
        let l=1, r=0;
        let res=r;
        piles.forEach(e=>{
            r = Math.max(r, e);
        })
        
        while(l<=r){
            let mid = Math.floor(l+(r-l)/2);
            let hours=0;
            piles.forEach(e=>{
                hours+= Math.ceil(e/mid);
            })
            if (hours <= h)
            res = mid ;
            if(hours <= h) r = mid-1;
            else l = mid+1;
        }

        return res;
    }
}
