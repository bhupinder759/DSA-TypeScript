/* 
You are given an array of k linked-lists lists, each linked-list is sorted in ascending order.

Merge all the linked-lists into one sorted linked-list and return it.

 

Example 1:

Input: lists = [[1,4,5],[1,3,4],[2,6]]
Output: [1,1,2,3,4,4,5,6]
Explanation: The linked-lists are:
[
  1->4->5,
  1->3->4,
  2->6
]
merging them into one sorted linked list:
1->1->2->3->4->4->5->6
Example 2:

Input: lists = []
Output: []
Example 3:

Input: lists = [[]]
Output: []

*/

function mergeTwoLists1(List1 : ListNode | null, List2: ListNode | null) {
    const dummy = new ListNode(0);
    let current = dummy;

    while(List1 !== null && List2 !== null) {
        if(List1.val <= List2.val) {
            current.next = List1;
            List1 = List1.next;
        } else {
            current.next = List2;
            List2 = List2.next;
        }

        current = current.next;
    }

    current.next = List1 !== null ? List1 : List2;

    return dummy.next;
}

function mergeKLists(lists: Array<ListNode | null>): ListNode | null {
    if(lists.length === 0) {
        return null;
    }

    let interval = 1;

    while(interval < lists.length) {
        for(let i = 0; i + interval < lists.length; i += interval * 2) {
            lists[i] = mergeTwoLists1(lists[i], lists[i + interval])
        }
        interval *= 2
    }

    return lists[0]
};