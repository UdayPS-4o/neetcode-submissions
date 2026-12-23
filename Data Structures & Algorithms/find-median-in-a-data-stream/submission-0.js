class MedianFinder {
    constructor() {
        this.sm = new MaxPriorityQueue();
        this.lg = new MinPriorityQueue();
    }

    /**
     *
     * @param {number} num
     * @return {void}
     */
    addNum(num) {
        let [sm,lg] = [this.sm, this.lg];
        if(lg.isEmpty() || num > lg.front()){
            lg.push(num)
        }else{
            sm.push(num)
        }
        if(sm.size() > lg.size() + 1){
            lg.push(sm.pop())
        } else if(lg.size() > sm.size() + 1){
            sm.push(lg.pop())
        }
    }

    /**
     * @return {number}
     */
    findMedian() {
        let [sml,lgl] = [this.sm.size(), this.lg.size()];
        let [smv,lgv] = [this.sm.front(), this.lg.front()];

        if(sml == lgl) return (smv + lgv)/2;
        if(sml > lgl) return smv;
        if(sml < lgl) return lgv;
    }
}
