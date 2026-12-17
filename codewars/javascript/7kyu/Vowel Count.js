function getCount(str) {
  return str.split("").filter((char) => /[aeiou]/.test(char)).length;
}
