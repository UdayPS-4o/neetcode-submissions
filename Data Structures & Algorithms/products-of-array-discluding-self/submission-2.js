class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let product = 1;
        let zeros = 0;
        nums.forEach(e=>{
            if (e == 0){
                zeros++;
            }else{
                product *= e;
            }
        })
        console.log({zeros, product})
        for(let i=0; i<nums.length; i++){
            if(zeros >= 2) nums[i] = 0; else
            if(zeros == 1){
                if(nums[i] == 0) nums[i] = product; else nums[i] = 0;
            } else
            nums[i] = product / nums[i];
        }

        return nums;
    }
}
