function XO(str) {
  let counter = 0;

  for (let c of str.toLowerCase()) {
    if (c == "x") counter++;
    if (c == "o") counter--;
  }

  return counter === 0;
}
