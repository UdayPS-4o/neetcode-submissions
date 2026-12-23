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
     * @param {TreeNode} subRoot
     * @return {boolean}
     */
    isSubtree(p, q) {
        if(!p && !q) return true;
        let l, r;
        if ( this.isSameTree(p, q) ) return true;
        if(p.left) l = this.isSubtree(p.left, q);
        if(p.right) r = this.isSubtree(p.right, q);

        return (l || r) || false;
    }   

     isSameTree(p, q) {
        if(!p && !q) return true;
        if((!p || !q) || p.val !=q.val ) return false;
        
        return (
            this.isSameTree(p.left, q.left) &&
            this.isSameTree(p.right, q.right) 
        )
    }
}
