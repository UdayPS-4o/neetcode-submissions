/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */
function reverseList(head) {
    let prev = null; 
    let curr=head;
    while(curr){
        let next = curr.next;
        curr.next=prev;
        prev=curr;
        curr = next;
    }
    return prev
}

function display(h){
    let arr = []
    while(h){
        arr.push(h.val);
        h=h.next;
    }
    console.log(arr);
}

class Solution {
    /**
     * @param {ListNode} head
     * @return {void}
     */
    reorderList(head) {
        let fast = head;
        let slow = head;

        while(fast && fast.next){
            fast=fast.next.next;
            slow=slow.next;
        }
        let slow_next = slow.next;
        slow.next=null;
        let list2 = reverseList(slow_next);

        while(list2){
            let head_next = head.next;
            let list2_next = list2.next;
            head.next = list2;
            list2.next = head_next;
            head = head_next;
            list2 = list2_next;
        }
       

    }
}









