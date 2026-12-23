class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target, position, speed) {
        // [0,3,5,8,10] t=10
        // [1,3,1,4,2]
        const cars = position.map((pos, i) => ({pos, speed: speed[i]}))
        .sort((a, b) => a.pos - b.pos);
        console.log(cars)
        let fleets = 0;
        let curr = 1;

        for(let i=0; i < cars.length-1; i++){
            if(cars[i].pos+cars[i].speed >= cars[i+1].pos+cars[i+1].speed){
                curr++;
            }else{
                fleets++;
                curr = 1;
            }
            console.log(curr,fleets, cars[i].pos+cars[i].speed , cars[i+1].pos+cars[i+1].speed)
        }

        fleets += curr-1;


        return fleets || 1;
    }
}
