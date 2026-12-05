/* 
Given the head of a linked list, remove the nth node from the end of the list and return its head.


Example 1:


Input: head = [1,2,3,4,5], n = 2
Output: [1,2,3,5]
Example 2:

Input: head = [1], n = 1
Output: []
*/

function removeNthFromEnd(head: ListNode | null, n: number): ListNode | null {
    // Step 1: Dummy node
    const dummy = new ListNode(0);
    dummy.next = head;

    let slow: ListNode | null = dummy;
    let fast: ListNode | null = dummy;

    // Step 2: Move fast n steps ahead
    for (let i = 0; i < n; i++) {
        fast = fast!.next;
    }

    // Step 3: Move both pointers together
    while (fast!.next !== null) {
        slow = slow!.next;
        fast = fast!.next;
    }

    // Step 4: Delete the target node
    slow!.next = slow!.next!.next;

    // Step 5: Return updated head
    return dummy.next;
};