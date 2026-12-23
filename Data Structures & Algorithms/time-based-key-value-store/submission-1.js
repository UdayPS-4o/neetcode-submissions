class TimeMap {
    constructor() {
        this.map = {};
    }

    /**
     * @param {string} key
     * @param {string} value
     * @param {number} timestamp
     * @return {void}
     */
    set(key, value, timestamp) {
        let data = {
            timestamp,
            value
        }
        if(this.map.key) this.map.key.push(data); else this.map.key = [data];

    }

    /**
     * @param {string} key
     * @param {number} timestamp
     * @return {string}
     */
    get(key, timestamp) {
        if(!this.map.key) return "";
        return this.map.key.at(binary_search(this.map.key, timestamp)).value;

    }
}

function binary_search(nums, target) {
    let l=0, r=nums.length;
    while(l<=r){
        let m = l + Math.floor(r-l/2);
        if(nums[m]?.timestamp == target) return m;
        if(nums[m]?.timestamp < target) l=m+1; else r=m-1;
    }
    return -1;
}
