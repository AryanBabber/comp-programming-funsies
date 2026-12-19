function high(x) {
  return x.split(" ").sort(
    (a, b) =>
      b
        .split("")
        .map((c) => c.charCodeAt(0) - 96)
        .reduce((x, y) => x + y, 0) -
      a
        .split("")
        .map((c) => c.charCodeAt(0) - 96)
        .reduce((x, y) => x + y, 0),
  )[0];
}
