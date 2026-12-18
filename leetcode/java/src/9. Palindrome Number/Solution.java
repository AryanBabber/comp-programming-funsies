public class Solution {
    public boolean isPalindrome(int x) {
        int reversedX = reverse(x);

        return x == reversedX;
    }

    private int reverse(int n) {
        int rev = 0;
        
        while(n > 0) {
            rev = 10 * rev + (n % 10);
            n /= 10;
        }

        return rev;
    }
}