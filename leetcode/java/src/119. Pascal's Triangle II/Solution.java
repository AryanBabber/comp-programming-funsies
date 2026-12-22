import java.util.*;

public class Solution {
    public List<Integer> getRow(int rowIndex) {
        if(rowIndex == 0) return List.of(1);
        List<List<Integer>> ans = new ArrayList<>();

        for(int i = 0; i <= rowIndex; i++) {
            Integer[] row = new Integer[i+1];
            Arrays.fill(row, 1);
            ans.add(Arrays.asList(row));
        } 

        for(int i = 2; i <= rowIndex; i++) {
            for(int j = 1; j < ans.get(i).size() - 1; j++) {
                ans.get(i).set(j, ans.get(i-1).get(j - 1) + ans.get(i-1).get(j));
            }
        }

        // System.out.println(ans);

        return ans.get(rowIndex);
    }
}