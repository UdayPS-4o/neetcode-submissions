/**
 * // Definition for a Node.
 * class Node {
 *     constructor(val = 0, neighbors = []) {
 *       this.val = val;
 *       this.neighbors = neighbors;
 *     }
 * }
 */

class Solution {
    /**
     * @param {Node} node
     * @return {Node}
     */
    cloneGraph(node) {
        let head = new Node();
        let map = new Map();
        
        function dfs(node){
            if(map.has(node)) return map.get(node);
            if(!node) return;
            
            const newNode = new Node(node.val);
            map.set(node, newNode);

            for (const n of node.neighbors){
                newNode.neighbors.push(dfs(n));
            }

            return newNode;
        }

        return dfs(node);

    }
}
