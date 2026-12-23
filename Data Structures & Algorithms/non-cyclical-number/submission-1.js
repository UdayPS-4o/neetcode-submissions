class Solution {
    /**
     * @param {number} n
     * @return {boolean}
     */
    sum(n){
        return (n+"").split("").map(e=>parseInt(e)).reduce((a,b) => a+(b*b), 0)
    }

    isHappy(n) {
        let set = new Set();
        while(n!=1){
            if(set.has(n)) return false;
            set.add(n)
            n=this.sum(n)
        }
        return true
    }
}
