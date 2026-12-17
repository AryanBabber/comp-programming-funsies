function points(games) {
  return games
    .map((a) => a.split(":").map(Number))
    .map((a) => (a[0] > a[1] ? 3 : a[0] === a[1] ? 1 : 0))
    .reduce((a, b) => a + b, 0);
}
