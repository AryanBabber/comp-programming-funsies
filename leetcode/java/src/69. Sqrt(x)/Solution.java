public class Solution {
    public int mySqrt(int x) {
        int l = 1;
        int r = x;
        int ans = 0;

        while(l <= r) {
            int m = l + (r - l) / 2;

            long square = (long) m * m;

            if(square == x) return m;

            else if(square < x) {
                ans = m;
                l = m + 1;
            } else {
                r = m - 1;
            }
        }

        return ans;
    }
}