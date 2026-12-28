/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

/**
 * Cycle if one node in list can be visited by a "next" pointer
 * "index" determines the index of the beginning of cycle
 * tail node will set it's "next" to the "index-th" node
 * if "index" = -1 then no cycle exists
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {boolean}
     */
    hasCycle(head) {
        const set = new Set();
        let node = head;

        while (node) {
            if (set.has(node)) {
                return true;
            } else {
                set.add(node);
            }
            node = node.next;
        }

        return false;
    }
}
