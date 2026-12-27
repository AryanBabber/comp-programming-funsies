function persistence(num) {
  if (num < 10) return 0;

  let multi = 1;
  while (num > 0) {
    multi *= num % 10;
    num = Math.floor(num / 10);
  }

  return 1 + persistence(multi);
}
