/* 
Given the head of a singly linked list, reverse the list, and return the reversed list.

Example 1:


Input: head = [1,2,3,4,5]
Output: [5,4,3,2,1]
Example 2:


Input: head = [1,2]
Output: [2,1]
Example 3:

Input: head = []
Output: []
*/

class ListNode {
    val: number;
    next: ListNode | null;

    constructor(val = 0, next: ListNode | null = null) {
        this.val = val;
        this.next = next;
    }
}

function reverseList(head: ListNode | null): ListNode | null {

    let prev: ListNode | null = null;
    let curr: ListNode | null = head;

    while (curr !== null) {

        // 1. Save next node
        const next: ListNode | null = curr.next;

        // 2. Reverse current pointer
        curr.next = prev;

        // 3. Move prev forward
        prev = curr;

        // 4. Move curr forward
        curr = next;
    }

    // New head
    return prev;
}
