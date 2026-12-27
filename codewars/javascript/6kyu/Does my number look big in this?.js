function narcissistic(value) {
  let len = String(value).length;

  return String(value).split("").map(v => (+v) ** len).reduce((a,b) => a + b, 0) === value;

}
