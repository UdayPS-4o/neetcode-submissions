// class Node {
//   constructor(val, next = null, random = null) {
//       this.val = val;
//       this.next = next;
//       this.random = random;
//   }
// }

class Solution {
    /**
     * @param {Node} head
     * @return {Node}
     */
    copyRandomList(head) {
        if (!head) return null;
        let map = new Map();
   
        let curr=head;
        while(curr){
            map.set(curr, new Node(curr.val));
            curr = curr.next;
        }   

        curr = head;
        while(curr){
            let p1 = map.get(curr);
            if(curr.next) p1.next = map.get(curr.next);
            if(curr.random) p1.random = map.get(curr.random);
            curr = curr.next;
        }

        return  map.get(head);
    }
}









