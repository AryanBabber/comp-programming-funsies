public class Solution {
    public int titleToNumber(String columnTitle) {
        // System.out.println(columnTitle.charAt(0) - 'A' + 1);
        int sum = 0;

        for(char c : columnTitle.toCharArray()) {
            sum = sum * 26 + (c - 'A' + 1);
        }

        return sum;
    }
}