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
