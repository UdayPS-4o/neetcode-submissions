class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    isValidWindow(s,i,j,k){
        // j= Math.min(j, s.length-1);
        let map = {};
        for(let c of s.substring(i,j+1)){
            map[c] ? map[c]++ : map[c]=1;
        }
        let max = 0;
        for(let[key,value] of Object.entries(map)){
            max = Math.max(max, value);
        }
        console.log(s.substring(i,j+1), max+k >= (j-i+1));
        console.log(max+k , (j-i+1), {i, j})
        return max+k >= (j-i+1);
    }

    characterReplacement(s, k) {
        let l=0, r=1, res=0;

        while(l<s.length){
            
            if(this.isValidWindow(s,l,r,k)){
                res = Math.max(res, r-l+1);
                r != s.length-1 ? r++ : l++ ;
            }else{
                l++;
                while(l<s.length && !this.isValidWindow(s,l,r,k)){
                    l++;
                }
            }
        } 
        return res;

    }

}
