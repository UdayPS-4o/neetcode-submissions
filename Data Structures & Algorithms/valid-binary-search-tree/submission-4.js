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
        function dfs(node, min=Infinity, max=-Infinity){
            if(!node) return 0;
            max= Math.max(node.val, max)
            min= Math.min(node.val, min)
            if(node.left){
                if(node.left.val < min) 
                dfs(node.left, min, max); else res =false;
            }
            if(node.right){
                if(node.right.val > max) 
                dfs(node.right, min, max); else res=false;
            }
        }
        dfs(root)
        return res;
    }
}
