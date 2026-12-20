function findNb(m) {
  let count = 0;

  while (m > 0) {
    m -= (++count) ** 3;
  }

  return m === 0 ? count : -1;
}
