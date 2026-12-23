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
        function dfs(node){
            if(!node) return 0;
            if(node.left){
                if(node.val <= node.left.val) res = false; else
                dfs(node.left);
            }
            if(node.right){
                if(node.val >= node.right.val) res = false; else
                dfs(node.right);
            }
        }
        dfs(root)
        return res;
    }
}
