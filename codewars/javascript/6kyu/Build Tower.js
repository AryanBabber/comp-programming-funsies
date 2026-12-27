function towerBuilder(nFloors) {
  return Array.from(
    { length: nFloors },
    (_, i) =>
      " ".repeat(nFloors - i - 1) +
      "*".repeat((i + 1) * 2 - 1) +
      " ".repeat(nFloors - i - 1),
  );
}
