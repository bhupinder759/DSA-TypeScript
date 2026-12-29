/* 
Given the roots of two binary trees p and q, write a function to check if they are the same or not.

Two binary trees are considered the same if they are structurally identical, and the nodes have the same value.

Example 1:


Input: p = [1,2,3], q = [1,2,3]
Output: true
Example 2:


Input: p = [1,2], q = [1,null,2]
Output: false
*/
function isSameTree(p: TreeNode | null, q: TreeNode | null): boolean {
     // Dono nodes null hain, matlab dono subtree same hain
    if (p === null && q === null) {
        return true;
    }

    // Ek null hai aur doosra nahi, matlab structure different hai
    if (p === null || q === null) {
        return false;
    }

    // Dono nodes ki values different hain
    if (p.val !== q.val) {
        return false;
    }

    // Left subtree compare karo
    const left = isSameTree(p.left, q.left);

    // Right subtree compare karo
    const right = isSameTree(p.right, q.right);

    // Dono subtrees same hone chahiye
    return left && right;
};