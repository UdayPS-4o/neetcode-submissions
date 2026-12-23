/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @param {number} k
     * @return {number}
     */
    kthSmallest(root, k) {
        let s = [root];
        let res=0;
        let curr = root;
        while(s.length){
            while(curr){
                s.push(curr)
                curr=curr.left
            }
            curr = s.pop();
            if(++res == k) return curr.val;
            curr = curr.right;
        }
        return -1
    }
}
