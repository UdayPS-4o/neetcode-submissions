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
     * @return {number[][]}
     */
    levelOrder(root) {
        if (!root) return [];
        const q = new Queue();
        q.push(root);
        let lvl = [];

        while(q.size()){
            let s = q.size(); 
            let clvl = [];
            for(let i=0; i<s; i++){
                let node = q.pop();
                clvl.push(node.val);
                if (node.left) q.push(node.left);
                if (node.right) q.push(node.right);
            }
            if(clvl.length) lvl.push(clvl);
        }
        return lvl
    }
}
