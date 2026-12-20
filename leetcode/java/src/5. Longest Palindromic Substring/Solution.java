public class Solution {
    public String longestPalindrome(String s) {
        String t = join('@' + s + '$', '#');
        int[] p = manacher(t);
        int max = 0;
        int bestCenter = -1;

        for (int i = 0; i < p.length; i++) {
            if(p[i] > max) {
                max = p[i];
                bestCenter = i;
            }
        }

        int l = (bestCenter - max) / 2;
        int r = (bestCenter + max) / 2;

        return s.substring(l, r);
    }

    private int[] manacher(String t) {
        int[] p = new int[t.length()];
        int center = 0;
        for (int i = 1; i < t.length() - 1; i++) {
            int rightBoundary = center + p[center];
            int mirrorIndex = center - (i - center);

            if(rightBoundary > i) {
                p[i] = Math.min(rightBoundary - i, p[mirrorIndex]);
            }

            while((i + 1 + p[i] < t.length()) &&
             (i - 1 - p[i] >= 0) &&
             (t.charAt(i + 1 + p[i]) == t.charAt(i - 1 - p[i]))
            ) {
                ++p[i];
            }

            if(i + p[i] > rightBoundary) {
                center = i;
            }
        }

        return p;
    }

    private String join(String s, char delim) {
        StringBuilder sb = new StringBuilder();

        for (int i = 0; i < s.length() - 1; i++) {
            sb.append(s.charAt(i));
            sb.append(delim);
        }

        sb.append(s.charAt(s.length() - 1));
        return sb.toString();
    }
}