function countBits(n) {
  // Program Me
  return n
    .toString(2)
    .split("")
    .filter((c) => c === "1").length;
}
