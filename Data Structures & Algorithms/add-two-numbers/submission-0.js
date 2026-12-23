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
     * @param {ListNode} l1
     * @param {ListNode} l2
     * @return {ListNode}
     */
    addTwoNumbers(l1, l2) {
        let res = new ListNode();
        let cur = res;
        let carry = 0;
        while(!(l1==null & l2==null)){
            let sum = (l1?.val || 0) + (l2?.val||0) + carry;
            if(sum > 9) carry=1, sum-=10; else carry=0;
            cur.next=new ListNode(sum);
            cur=cur.next;
            l1 = l1?.next;
            l2 = l2?.next;
        }
        if(carry==1) cur.next=new ListNode(1);
        return res.next;
    }
}
