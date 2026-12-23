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
     * @return {number}
     */
    maxPathSum(root) {
        let res= -Infinity;
        function dfs(node){
            if(!node) return 0;
            let left = Math.max(0, dfs(node.left));
            let right = Math.max(0, dfs(node.right));
            res = Math.max(res, left + right + node.val);
            return Math.max(node.val + left, node.val + right);
        }
        dfs(root);
        return res;
    }

}
