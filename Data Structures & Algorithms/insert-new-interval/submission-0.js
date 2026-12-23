class Solution {
    /**
     * @param {number[][]} intervals
     * @param {number[]} newInterval
     * @return {number[][]}
     */
    insert(intervals, newInterval) {
        let res = [];
        for (let i = 0; i < intervals.length; i++) {
            if(intervals[i][1] < newInterval[0]){
                res.push(intervals[i]);
            } else
            if(intervals[i][0] > newInterval[1]){
                res.push(newInterval)
                res.push(...intervals.splice(i))
                newInterval = null;
            } else{
                newInterval[0] = Math.min(intervals[i][0], newInterval[0])
                newInterval[1] = Math.max(intervals[i][1], newInterval[1])
            }
        }

        if(newInterval) res.push(newInterval);
 

        return res

    }
}
