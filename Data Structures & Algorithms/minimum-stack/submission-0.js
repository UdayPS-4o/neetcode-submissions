class MinStack {
    constructor() {
        this.q = new MinPriorityQueue();
        this.s = [];
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
        this.s.push(val);
        this.q.enqueue(val);
    }

    /**
     * @return {void}
     */
    pop() {
        let x = this.s.pop();
        if(this.q.front() == x) this.q.dequeue();
    }

    /**
     * @return {number}
     */
    top() {
        return this.s[this.s.length-1];
    }

    /**
     * @return {number}
     */
    getMin() {
        return this.q.front()
    }
}
