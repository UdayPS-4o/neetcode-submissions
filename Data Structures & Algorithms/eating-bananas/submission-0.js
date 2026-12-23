class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles, h) {
        piles.sort((a,b) => a-b);
        let l=0, r=piles.length-1, res=false;
        let total = 0;
        piles.forEach(e => total+=e);
        let target = Math.ceil(total/h);
        while(l<r){
            let mid = Math.floor(l+(r-l)/2);
            if(piles[mid] == target) return target;
            else
            if(piles[mid] > target) l = mid+1; else r=mid-1;
        }

        return piles.at(-1); 
    }
}
