function duplicateCount(text) {
  const counts = new Map();

  for (const ch of text.toLowerCase()) {
    counts.set(ch, (counts.get(ch) ?? 0) + 1);
  }

  let duplicates = 0;
  for (const count of counts.values()) {
    if (count > 1) duplicates++;
  }

  return duplicates;
}
