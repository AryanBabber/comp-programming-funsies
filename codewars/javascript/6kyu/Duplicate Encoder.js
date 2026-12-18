function duplicateEncode(word) {
  const lower = word.toLowerCase();
  const count = new Map();

  for (let c of lower) {
    count.set(c, (count.get(c) ?? 0) + 1);
  }

  return [...lower].map((c) => (count.get(c) > 1 ? ")" : "(")).join("");
}
