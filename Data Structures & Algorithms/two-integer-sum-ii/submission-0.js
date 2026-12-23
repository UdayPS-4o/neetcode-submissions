class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        let res;

        let left = 0, right = numbers.length-1;

        while(left < right){
            while(right > left){
                if(numbers[left] + numbers[right] == target) res = [left+1,right+1];
                right--;
            }
            left++;
            right = numbers.length-1;
        }

        return res;
    }
}
