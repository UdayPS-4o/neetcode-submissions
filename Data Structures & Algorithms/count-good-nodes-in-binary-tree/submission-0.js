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
    goodNodes(root) {
        let res = 0;
        function dfs(node, max=-101){
            if(!node) return 0;
            let newMax= Math.max(node.val, max)
            if(node.left) dfs(node.left, newMax);
            if(node.right) dfs(node.right, newMax);
            if(!(max > node.val)) res++;
        }
        dfs(root)
        return res;
    }

}
