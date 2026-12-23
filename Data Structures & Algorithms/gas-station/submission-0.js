class Solution {
    /**
     * @param {number[]} gas
     * @param {number[]} cost
     * @return {number}
     */
    canCompleteCircuit(gas, cost) {
        if(gas.reduce((a,b)=>a+b) < cost.reduce((a,b)=>a+b) ) return -1;

        let res=0;
        let sum=0;

        for(let i=0; i<cost.length; i++){
            sum+= gas[i] - cost[i];
            if(sum < 0){
                sum=0;
                res=i+1;
            }
        }

        return res;

    }
}
