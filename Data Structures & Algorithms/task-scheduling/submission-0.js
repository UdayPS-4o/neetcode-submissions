class Solution {
    /**
     * @param {character[]} tasks
     * @param {number} n
     * @return {number}
     */
    leastInterval(tasks, k) {
        let count = {};
        for(const c of tasks) {
            count[c] = (count[c] || 0) + 1;
        }
        
        let time = 0;

        let arr = Object.entries(count);
        let pq = new MaxPriorityQueue(e=>e[1]);
        arr.forEach(e => {
            pq.enqueue(e);
        })
        let wait = new Deque()
        let res = 0;

        while(pq.size() > 0 || wait.size() > 0){
            if(wait.size() > 0 && wait.front()[2] == time){
                let [c, n, t] = wait.popFront();
                pq.enqueue([c, n]);
            }

            if(pq.size() > 0){
                let [c, n] = pq.pop();
                // res.push([c, n-1]);
                if(n-1 > 0) wait.pushBack([c, n-1, time+k+1]);
            }
            res++;
            time++;
        }

        return res;

    }
}
