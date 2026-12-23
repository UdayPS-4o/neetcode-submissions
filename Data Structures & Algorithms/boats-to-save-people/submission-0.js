class Solution {
    /**
     * @param {number[]} people
     * @param {number} limit
     * @return {number}
     */
    numRescueBoats(people, k) {
       people.sort()

        console.log(people)

        let [l, r, res] = [0, people.length-1, 0];
        
        while(l<=r){
            res++;
            if(people[r]+people[l] <=k) l++;
            r--;
        }

        return res
    }
}
