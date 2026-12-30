class LRUCache {
    /**
     * @param {number} capacity
     */
    constructor(capacity) {
        this.capacity = capacity;
        this.map = new Map();
        this.head = { key: 0, value: 0, next: null, prev: null };
        this.tail = { key: 0, value: 0, next: null, prev: null };
        this.head.next = this.tail;
        this.tail.prev = this.head;
    }

    /**
     * @param {number} key
     * @return {number}
     */
    get(key) {
        let node = this.map.get(key);

        if (!node) {
            return -1;
        }

        this.remove(node);
        this.insertAtFront(node);

        return node.value;
    }

    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    put(key, value) {
        let node = this.map.get(key);

        if (!node) {
            node = { key, value, next: null, prev: null };
            this.map.set(key, node);

            this.insertAtFront(node);

            if (this.map.size > this.capacity) {
                const lru = this.tail.prev;

                this.remove(lru);
                this.map.delete(lru.key);
            }
        } else {
            node.value = value;
            this.remove(node);
            this.insertAtFront(node);
        }
    }

    remove(node) {
        node.next.prev = node.prev;
        node.prev.next = node.next;
    }

    insertAtFront(node) {
        node.next = this.head.next;
        node.prev = this.head;

        this.head.next.prev = node;
        this.head.next = node;
    }
}
