/* 
Given the head of a singly linked list, return true if it is a palindrome or false otherwise.


Example 1:


Input: head = [1,2,2,1]
Output: true

*/

function isPalindrome(head: ListNode | null): boolean {
    if (head === null || head.next === null) {
        return true;
    }

    // Step 1: Find the middle
    let slow: ListNode | null = head;
    let fast: ListNode | null = head;

    while (fast !== null && fast.next !== null) {
        slow = slow!.next;
        fast = fast.next.next;
    }

    // Step 2: Reverse the second half
    function reverseList(node: ListNode | null): ListNode | null {
        let prev: ListNode | null = null;
        let curr = node;

        while (curr !== null) {
            const nextNode = curr.next;
            curr.next = prev;
            prev = curr;
            curr = nextNode;
        }

        return prev;
    }

    const secondHalf = reverseList(slow);

    // Step 3: Compare both halves
    let first: ListNode | null = head;
    let second: ListNode | null = secondHalf;
    let isPal = true;

    while (second !== null) {
        if (first!.val !== second.val) {
            isPal = false;
            break;
        }

        first = first!.next;
        second = second.next;
    }

    // Step 4: Restore the original linked list
    reverseList(secondHalf);

    return isPal;
}


export {}; // file ko module banata hai, taaki dusri files se naam clash na ho
