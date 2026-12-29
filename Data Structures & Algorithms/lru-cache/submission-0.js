class LRUCache {
    /**
     * @param {number} capacity
     */
    constructor(capacity) {
        this.capacity = capacity;
        this.map = new Map();
        this.head = { key: 0, val: 0, next: null, prev: null };
        this.tail = { key: 1, val: 0, next: null, prev: null };
        this.head.next = this.tail;
        this.tail.prev = this.head;
    }

    /**
     * @param {number} key
     * @return {number}
     */
    get(key) {
        const node = this.map.get(key);

        if (!node) {
            return -1;
        }

        this.remove(node);
        this.insertAtFront(node);

        return node.val;
    }

    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    put(key, value) {
        let node = this.map.get(key);

        if (node) {
            node.val = value;

            this.remove(node);
            this.insertAtFront(node);
        } else {
            node = { key, val: value, next: null, prev: null };
            this.map.set(key, node);
            this.insertAtFront(node);

            if (this.map.size > this.capacity) {
                const lru = this.tail.prev;
                this.remove(lru);
                this.map.delete(lru.key)
            }
        }
    }

    remove(node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }

    insertAtFront(node) {
        node.prev = this.head;
        node.next = this.head.next;
        this.head.next.prev = node;
        this.head.next = node;
    }
}
