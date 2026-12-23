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
            let newMax= Math.max(node.val, max)
            let newMin= Math.min(node.val, min)
            if(node.left){
                if(node.left.val <= newMin) 
                dfs(node.left, newMin, newMax); else res =false;
            }
            if(node.right){
                if(node.right.val >= newMax) 
                dfs(node.right, newMin, newMax); else res=false;
            }
        }
        dfs(root)
        return res;
    }
}
