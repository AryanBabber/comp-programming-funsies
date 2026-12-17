function squareDigits(num) {
  return +String(num)
    .split("")
    .map((c) => (+c) ** 2)
    .join("");
}
