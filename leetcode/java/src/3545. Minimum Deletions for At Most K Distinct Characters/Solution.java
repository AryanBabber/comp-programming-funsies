import java.util.*;

public class Solution {
    public int minDeletion(String s, int k) {
        Map<Character, Integer> charCount = new HashMap<>();
        
        for(char c : s.toCharArray()){
            charCount.merge(c, 1, Integer::sum);
        }

        if(charCount.size() <= k) return 0;

        List<Integer> freq = new ArrayList<>(charCount.values());
        Collections.sort(freq);

        return freq.subList(0, freq.size() - k).stream().mapToInt(Integer::intValue).sum();
    }
}