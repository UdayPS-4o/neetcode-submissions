/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode[]} lists
     * @return {ListNode}
     */
    mergeKLists(lists) {
        const res = new ListNode();
        let current = res;
        const pq = new MinPriorityQueue((e) => e.val);

        for(const e of lists){
            if(e) pq.enqueue(e);
        }

        while(pq.size() > 0){
            const node = pq.dequeue();
            current.next = node;
            current = node;
            if(node.next){
                pq.enqueue(node.next);
            }
        }

        return res.next;

    }
}







