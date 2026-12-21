function findOutlier(integers) {
  let oddInFirstThree = 0;
  for (let i = 0; i < 3; i++) {
    if (integers[i] & 1) oddInFirstThree++;
  }

  const targetParity = oddInFirstThree >= 2 ? 0 : 1;
  return integers.find((n) => Math.abs(n % 2) === targetParity);
}
