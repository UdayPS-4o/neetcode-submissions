class LRUCache {
    /**
     * @param {number} capacity
     */
    constructor(capacity) {
        this.capacity = capacity;
        this.size = 0;

        this.map = new Map();
        this.head = {};
        this.tail = {};
        this.head.next= this.tail;
        this.tail.prev=this.head;
    }

    insert_back(node){
        const tail = this.tail.prev;
        tail.next = node;
        node.prev = tail;
        node.next = this.tail;
        this.tail.prev = node;
        this.map.set(node.key, node);
    }

    remove(node){
        node.prev.next = node.next;
        node.next.prev = node.prev; 
        this.map.delete(node.key)
    }

    /**
     * @param {number} key
     * @return {number}
     */
    get(key) {
        if(this.map.has(key)){
            let node = this.map.get(key);
            this.remove(node);
            this.insert_back(node);
            return this.map.get(key).value; 
        }else{
            return -1;
        }
    }

    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    put(key, value) {
        if(this.map.has(key)){
            this.remove(this.map.get(key));
        }

        let newnode = {
            key: key,
            value: value
        }

        if(this.map.size == this.capacity){
            let head = this.head.next;
            this.map.delete(head.key);
            this.remove(this.head.next);
        }

        this.insert_back(newnode);
    }



}
