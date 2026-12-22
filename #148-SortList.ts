/* 
Given the head of a linked list, return the list after sorting it in ascending order.

Example 1:


Input: head = [4,2,1,3]
Output: [1,2,3,4]
Example 2:


Input: head = [-1,5,3,4,0]
Output: [-1,0,3,4,5]
*/

function sortList(head: ListNode | null): ListNode | null {
    if (!head || !head.next) return head;

    // Step 1: Find total length
    let length = 0;
    let curr: ListNode | null = head;

    while (curr) {
        length++;
        curr = curr.next;
    }

    const dummy = new ListNode(0);
    dummy.next = head;

    // Step 2: Bottom-up merge sort
    for (let size = 1; size < length; size *= 2) {
        let prev: ListNode = dummy;
        curr = dummy.next;

        while (curr) {
            const left = curr;

            // Split left part
            const right = split(left, size);

            // Split right part and save next pair
            curr = split(right, size);

            // Merge left and right
            let tail = prev;

            let l: ListNode | null = left;
            let r: ListNode | null = right;

            while (l && r) {
                if (l.val <= r.val) {
                    tail.next = l;
                    l = l.next;
                } else {
                    tail.next = r;
                    r = r.next;
                }

                tail = tail.next;
            }

            tail.next = l || r;

            // Move tail to end of merged list
            while (tail.next) {
                tail = tail.next;
            }

            prev = tail;
        }
    }

    return dummy.next;
}

// Split a linked list after 'size' nodes
function split(
    head: ListNode | null,
    size: number
): ListNode | null {
    if (!head) return null;

    let curr = head;

    for (let i = 1; i < size && curr.next; i++) {
        curr = curr.next;
    }

    const next = curr.next;
    curr.next = null;

    return next;
}
