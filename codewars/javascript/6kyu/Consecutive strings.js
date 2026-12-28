function longestConsec(strarr, k) {
  if (strarr.length === 0 || k <= 0 || k > strarr.length) return "";

  let maxLength = 0;
  let ans = "";

  for (let i = 0; i <= strarr.length - k; i++) {
    let concatStr = "";
    for (let j = 0; j < k; j++) {
      concatStr += strarr[i + j];
    }
    if (concatStr.length > maxLength) {
      ans = concatStr;
      maxLength = concatStr.length;
    }
  }

  return ans;
}
