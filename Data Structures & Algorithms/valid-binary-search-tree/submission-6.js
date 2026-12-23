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
     * @return {boolean}
     */
    isValidBST(root) {
        let res = true;
        function dfs(node, min=-Infinity, max=Infinity){
            if(!node) return;
            if(node.val >= max || node.val <= min) {
                res = false; return;
            }
            if(node.left) dfs(node.left, min, node.val)
            if(node.right) dfs(node.right, node.val, max)
        }
        dfs(root)
        return res;
    }
}
