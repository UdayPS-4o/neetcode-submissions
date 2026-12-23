class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        let i=0, nexti=-1, res=0, usage=k, temp=0, curr;
        while(i<s.length){
            if(!curr) curr = s[i];

            if( s[i] != curr){
                if(s[nexti] != curr) nexti = i;
                if (usage > 0 ) usage--; else {
                    curr = s[nexti];
                    temp  =  0;
                    i=Math.max(nexti-k, 0);
                    nexti = -1;
                    usage =  k;
                }
            }

            temp++;
            res = Math.max(temp, res);
            i++;
        } 
        return res;

    }

}
