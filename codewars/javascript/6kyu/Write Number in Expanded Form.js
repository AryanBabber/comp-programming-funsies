function expandedForm(num) {
  let arr = [];
  let i = 0;
  while (num > 0) {
    arr.push((num % 10) * 10 ** i++);
    num = Math.floor(num / 10);
  }

  return arr.filter(Number).reverse().join(" + ");
}
