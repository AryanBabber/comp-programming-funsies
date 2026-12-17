// Sum of Digits / Digital Root

function digitalRoot(n) {
  let num = 0;

  while (n > 0) {
    num += n % 10;
    n = Math.floor(n / 10);
  }

  return num < 10 ? num : digitalRoot(num);
}
