function spinWords(string) {
  return string
    .split(" ")
    .map((n) => (n.length >= 5 ? n.split("").reverse().join("") : n))
    .join(" ");
}
