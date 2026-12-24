public class Solution {
    public int maxProfit(int[] prices) {
        int max = 0;
        int min = Integer.MIN_VALUE;

        for(int i = 0; i < prices.length; i++) {
            max = Math.max(max, min + prices[i]);
            min = Math.max(min, -prices[i]);

        }

        return max;
    }
}