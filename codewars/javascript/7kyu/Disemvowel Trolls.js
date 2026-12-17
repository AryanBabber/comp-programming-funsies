function disemvowel(str) {
  return str
    .split("")
    .filter((a) => !/[aeiou]/gi.test(a))
    .join("");
}
