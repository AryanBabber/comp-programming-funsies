function descendingOrder(n) {
  return +String(n)
    .split("")
    .map(Number)
    .sort((a, b) => b - a, 0)
    .join("");
}
