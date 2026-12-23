class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number[][]}
     */
    merge(intervals) {
        intervals.sort((a, b) => a[0] - b[0]);

        let res=[intervals[0]];

        for(let i=1; i<intervals.length; i++){
            let elm = intervals[i];
            if(elm[0] <= res.at(-1)[1]){
                res[res.length-1] = [
                    Math.min(res[res.length-1][0], elm[0]),    
                    Math.max(res[res.length-1][1], elm[1])    
                ]
            }else{
                res.push(elm)
            }
        }
        return res
    }
}
