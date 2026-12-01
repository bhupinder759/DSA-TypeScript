/* 
Given the head of a singly linked list, return the middle node of the linked list.

If there are two middle nodes, return the second middle node.

Example 1:


Input: head = [1,2,3,4,5]
Output: [3,4,5]
Explanation: The middle node of the list is node 3.
*/

/**
 * Definition for singly-linked list.
 * class ListNode {
 *     val: number
 *     next: ListNode | null
 *     constructor(val?: number, next?: ListNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.next = (next===undefined ? null : next)
 *     }
 * }
 */

function middleNode(head: ListNode | null): ListNode | null {
    let length = 0;
    let curr = head;

    while(curr !== null) {
        length++;
        curr = curr.next;
    }

    let mid = Math.floor(length/2);

    curr = head;

    while(mid > 0) {
        curr = curr!.next;
        mid--;
    }

    return curr;
};

//second way
function middleNode2(head: ListNode | null): ListNode | null {
    let slow = head;
    let fast = head;

    while(fast !== null && fast.next !== null) {
        slow = slow!.next;
        fast = fast.next.next;
    }

    return slow;
};