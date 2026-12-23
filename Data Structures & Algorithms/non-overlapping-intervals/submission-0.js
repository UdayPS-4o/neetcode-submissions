class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number}
     */
    eraseOverlapIntervals(intervals) {
        intervals.sort((a,b) => a[1] - b[1])
        let res=0;
        let end=-Infinity;
        for (const [s,e] of intervals){
            if(s<end) res++; else
            end = e;
        }
        return res
    }
}
