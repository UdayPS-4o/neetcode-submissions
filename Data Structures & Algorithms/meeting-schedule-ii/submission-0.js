/**
 * Definition of Interval:
 * class Interval {
 *   constructor(start, end) {
 *     this.start = start;
 *     this.end = end;
 *   }
 * }
 */

class Solution {
    /**
     * @param {Interval[]} intervals
     * @return {number}
     */
    minMeetingRooms(intervals) {
        const starts = intervals.map((x) => x.start).sort((a, b) => a - b);
        const ends = intervals.map((x) => x.end).sort((a, b) => b - a);
        let rooms=0;

        for(const s of starts){
            if(s<ends.at(-1)) rooms++;
            else ends.pop()
        }  
        
        return rooms;
    }
}
