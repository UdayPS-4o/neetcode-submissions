
var TimeMap = function() {
    this.map = {};
};

/** 
 * @param {string} key 
 * @param {string} value 
 * @param {number} timestamp
 * @return {void}
 */
TimeMap.prototype.set = function(key, value, timestamp) {
    let data = {
        timestamp,
        value
    }
    if(this.map[key]) this.map[key].push(data); else this.map[key] = [data];
};

/** 
 * @param {string} key 
 * @param {number} timestamp
 * @return {string}
 */
TimeMap.prototype.get = function(key, timestamp) {
    if(!this.map[key]) return "";
    return (binary_search(this.map[key], timestamp));
};

function binary_search(nums, target) {
    let l=0, r=nums.length-1;
    let res = "";
    while(l<=r){
        let m = l + Math.floor((r-l)/2);
        if(nums[m].timestamp <= target) {
            res = nums[m].value; 
            l = m + 1;
        } else {
            r = m - 1;
        }
    }
    return res;
}

/** 
 * Your TimeMap object will be instantiated and called as such:
 * var obj = new TimeMap()
 * obj.set(key,value,timestamp)
 * var param_2 = obj.get(key,timestamp)
 */