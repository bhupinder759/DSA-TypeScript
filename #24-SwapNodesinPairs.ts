/* 
Given a linked list, swap every two adjacent nodes and return its head. 
You must solve the problem without modifying the values in the list's nodes (i.e., only nodes themselves may be changed.)

Example 1:

Input: head = [1,2,3,4]

Output: [2,1,4,3]

Explanation:



Example 2:

Input: head = []

Output: []
*/


function swapPairs(head: ListNode | null): ListNode | null {

    // Step 1: Create dummy node
    const dummy = new ListNode(0);
    dummy.next = head;

    let prev = dummy;

    // Step 2: Process pairs
    while (prev.next !== null && prev.next.next !== null) {

        const first = prev.next;
        const second = first.next!;

        // Step 3: Save remaining list
        const nextPair = second.next;

        // Step 4: Swap connections
        prev.next = second;
        second.next = first;
        first.next = nextPair;

        // Step 5: Move prev forward
        prev = first;
    }

    return dummy.next;
}