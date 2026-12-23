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
     * @param {number[]} preorder
     * @param {number[]} inorder
     * @return {TreeNode}
     */
    buildTree(preorder, inorder, map) {
        if(!map){
            map = new Map();
            for (let i = 0; i < inorder.length; i++) {
                map.set(inorder[i], i);
            }
        }
        if(!preorder.length || !inorder.length) return null;
        let res = new TreeNode(preorder[0]);
        let mid = map.get(preorder[0]);

        res.left = this.buildTree(preorder.slice(1, mid+1), inorder.slice(0, mid));
        res.right = this.buildTree(preorder.slice(mid+1), inorder.slice(mid+1));
        return res;
    }
}
