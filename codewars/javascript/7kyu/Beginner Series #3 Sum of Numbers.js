function getSum(a, b) {
  const length = Math.abs(b - a) + 1;
  const d = a > b ? -1 : 1;
  return Array.from({ length }, (_, i) => a + i * d).reduce((a, b) => a + b, 0);
}
