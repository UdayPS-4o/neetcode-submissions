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
    isBalanced(root) {
        return this.dfs(root)[0]
    }

    dfs(root) {
        if (!root) return [true, 0];

        let left = this.dfs(root.left);
        let right = this.dfs(root.right);

        let balanced = Math.abs(left[1]-right[1]) <= 1;
        if(!(left[0] && right[0])) balanced = false;

        return [balanced, 1+Math.max(left[1], right[1])];
    }
}
