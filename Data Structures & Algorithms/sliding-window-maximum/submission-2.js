class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    maxSlidingWindow(nums, k) {
        let res=[], l=0;
        let q = new Deque();


        for(let i=0; i<nums.length; i++){
            let e = nums[i];
            while(q.size() && nums[q.back()] < nums[i] ) {
                q.popBack();
            }

            q.pushBack(i);
            if(l > q.front()){
                q.popFront();
            }

            if(i>=k-1){
                l++;
                res.push(nums[q.front()]);
            }
        }

        return res;
    }
}
