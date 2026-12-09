/* 
Given the head of a linked list, rotate the list to the right by k places.

Example 1:


Input: head = [1,2,3,4,5], k = 2
Output: [4,5,1,2,3]
Example 2:


Input: head = [0,1,2], k = 4
Output: [2,0,1]

*/

function rotateRight(head: ListNode | null, k: number): ListNode | null {
    // Step 1: Edge case
    if (!head || !head.next || k === 0) {
        return head;
    }

    // Step 2: Find length and last node
    let length = 1;
    let tail = head;

    while (tail.next !== null) {
        tail = tail.next;
        length++;
    }

    // Step 3: Calculate effective rotations
    k = k % length;

    if (k === 0) {
        return head;
    }

    // Step 4: Make the list circular
    tail.next = head;

    // Step 5: Find the new tail
    let newTail = head;

    for (let i = 0; i < length - k - 1; i++) {
        newTail = newTail.next!;
    }

    // Step 6: Find new head and break the circle
    const newHead = newTail.next;
    newTail.next = null;

    return newHead;
}
