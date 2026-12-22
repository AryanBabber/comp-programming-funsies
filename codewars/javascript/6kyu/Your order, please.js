function order(words) {
  if (!words) return "";

  return words
    .split(" ")
    .sort((a, b) => a.match(/[1-9]/)[0] - b.match(/[1-9]/)[0])
    .join(" ");
}
