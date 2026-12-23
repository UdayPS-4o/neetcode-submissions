class MinStack {
    constructor() {
        this.s = [];
        this.min = [];
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
        this.s.push(val);
        if (this.min.length == 0){
            this.min.push(val);
        }else{
            this.min.push(Math.min(val, this.min[this.min.length-1]));
        }
    }

    /**
     * @return {void}
     */
    pop() {
        this.s.pop();
        this.min.pop();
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
        console.log({q:this.s, m:this.min})
        return this.min[this.min.length-1];
    }
}
