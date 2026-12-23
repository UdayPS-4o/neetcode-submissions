class CountSquares {
    constructor() {
        this.map = new Map();
    }

    /**
     * @param {number[]} point
     * @return {void}
     */
    add(point) {
        let [x, y] = point;
        let key = `${x},${y}`;;
        this.map.set(key, (this.map.get(key) ?? 0) + 1);
    }

    /**
     * @param {number[]} point
     * @return {number}
     */
    count(point) {
        let [x, y] = point;
        let key = `${x},${y}`;
        let total=0;
        for(const k of this.map.keys()){
            let [a, b] = k.split(",");
            a*=1, b*=1;
            let diff = a-x;
            if(Math.abs(a-x) != Math.abs(b-y)  || (a==x || b==y) ) continue;
            let p1 = (this.map.get(`${a},${y}`) ?? 0);
            let p2 = (this.map.get(`${x},${b}`) ?? 0);
            total += p1 * p2 * this.map.get(k);


        }

        return total;
    }
}
