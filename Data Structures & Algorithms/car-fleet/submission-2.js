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
        let stack = [];

        for(let i=0; i < cars.length; i++){


            // popdown
            while(stack.length > 0){
                if(stack.at(-1).speed > cars[i].speed && Math.ceil((target-stack.at(-1).pos)/stack.at(-1).speed) <= 
                Math.ceil((target-cars[i].pos)/cars[i].speed) 
                ){
                    stack.pop();
                }else{
                    break;
                }
            }
            stack.push(cars[i]);

        }


        return stack.length;
    }
}
