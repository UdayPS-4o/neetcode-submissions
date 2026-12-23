class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */

    findNxtStorage(arr, i){

            
        let curr = arr[i]; i++;
        let maxheight = 0;
        let res = -1;

        while(i<arr.length){
            if(arr[i] >= maxheight) {
                maxheight = Math.max(maxheight, arr[i]);
                res = i;
            };

            if(arr[i] >= curr) break;
            i++;
        }

        return res


    }

    trap(heights) {
        let l = 0; 
        let r = l+1;
        let res = 0;

        while(l < heights.length){
            let nextPillar = this.findNxtStorage(heights, l); 
            console.log({l , nextPillar});
            for(let i=l+1; i<=nextPillar-1; i++){
                let storage = Math.min(heights[l], heights[nextPillar]) - heights[i];
                console.log({l, i, storage});
                res += storage;
            }
            if(nextPillar != -1) l= nextPillar ; else break;
        }

        return res;
    }
}