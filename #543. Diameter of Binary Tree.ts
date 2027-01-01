/* 
Given the root of a binary tree, return the length of the diameter of the tree.

The diameter of a binary tree is the length of the longest path between any two nodes in a tree. This path may or may not pass through the root.

The length of a path between two nodes is represented by the number of edges between them.

Example 1:


Input: root = [1,2,3,4,5]
Output: 3
Explanation: 3 is the length of the path [4,2,1,3] or [5,2,1,3].
Example 2:

Input: root = [1,2]
Output: 1
*/
function diameterOfBinaryTree(root: TreeNode | null): number {
    let diameter = 0;

    function height(node: TreeNode | null): number {
        // Base condition
        if (node === null) {
            return 0;
        }

        // Left subtree ki height
        const leftHeight = height(node.left);

        // Right subtree ki height
        const rightHeight = height(node.right);

        // Current node se pass hone wala diameter
        const currentDiameter = leftHeight + rightHeight;

        // Maximum diameter update karo
        diameter = Math.max(diameter, currentDiameter);

        // Current node ki height return karo
        return 1 + Math.max(leftHeight, rightHeight);
    }

    height(root);

    return diameter;
}