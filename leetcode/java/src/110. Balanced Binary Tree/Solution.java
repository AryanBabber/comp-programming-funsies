class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;
    TreeNode() {}
    TreeNode(int val) { this.val = val; }
    TreeNode(int val, TreeNode left, TreeNode right) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}
 
public class Solution {
    public boolean isBalanced(TreeNode root) {
        return checkHeight(root) != -1;
    }

    private int checkHeight(TreeNode node) {
        if(node == null) return 0;

        int leftNode = checkHeight(node.left);
        if(leftNode == -1) return -1;

        int rightNode = checkHeight(node.right);
        if(rightNode == -1) return -1;

        if(Math.abs(leftNode - rightNode) > 1) return -1;

        return 1 + Math.max(leftNode, rightNode);
    }
}