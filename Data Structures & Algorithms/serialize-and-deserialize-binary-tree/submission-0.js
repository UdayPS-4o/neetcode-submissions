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

class Codec {
    /**
     * Encodes a tree to a single string.
     *
     * @param {TreeNode} root
     * @return {string}
     */
    serialize(root) {
        let arr = [];

        function dfs(node){
            if(!node) return arr.push("N");
            arr.push(node.val);
            dfs(node.left)
            dfs(node.right)
        }
        dfs(root)
        console.log(arr.join(" "));
        return arr.reverse().join(" ");
    }

    /**
     * Decodes your encoded data to tree.
     *
     * @param {string} data
     * @return {TreeNode}
     */
    deserialize(data) {
        let arr = data.split(" ");

    function dfs(node){
        let val = arr.pop();
        if(val == "N") return null;
        let newNode = new TreeNode(parseInt(val));
        newNode.left = dfs();
        newNode.right = dfs();
        return newNode;
    }
    return dfs()
    }
}
