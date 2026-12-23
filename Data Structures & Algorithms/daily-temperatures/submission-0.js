class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
        let s=[], res = new Array(t.length).fill(0);

        for(let i=0; i<t.length; i++){
            // console.log({a: s.at(-2) && s.at(-2)[0] , b:t[i] })
            // [73,74,75,71,69,72,76,73]
            // [[75,2],[71,3],[69,4]] [72,5]
            // [1,1,0,0,1,0,0,0,0]
            
            while(s.at(-1) && s.at(-1)[0] < t[i]){
                let val = s.pop();
                res[val[1]] = i - val[1];
            }

            s.push( [ [t[i]], i] );


        }

        return res;
    }
}
