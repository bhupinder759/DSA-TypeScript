/* 
Given the root of a binary tree, check whether it is a mirror of itself (i.e., symmetric around its center).

Example 1:


Input: root = [1,2,2,3,4,4,3]
Output: true
Example 2:


Input: root = [1,2,2,null,3,null,3]
Output: false

*/
function isSymmetric(root: TreeNode | null): boolean {

    function isMirror(left: TreeNode | null, right: TreeNode | null): boolean {

        // Dono null hain toh mirror hain
        if (left === null && right === null) {
            return true;
        }

        // Ek null hai ya values different hain
        if (left === null || right === null || left.val !== right.val) {
            return false;
        }

        // Outer nodes compare karo
        const outer = isMirror(left.left, right.right);

        // Inner nodes compare karo
        const inner = isMirror(left.right, right.left);

        return outer && inner;
    }

    return isMirror(root!.left, root!.right);
}