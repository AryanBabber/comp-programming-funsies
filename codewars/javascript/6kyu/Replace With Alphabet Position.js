function alphabetPosition(text) {
  return text
    .toLowerCase()
    .split(" ")
    .map((w) =>
      w
        .split("")
        .filter((c) => /[a-z]/gi.test(c))
        .map((c) => c.charCodeAt(0) - 96)
        .join(" "),
    )
    .join(" ")
    .trim();
}
