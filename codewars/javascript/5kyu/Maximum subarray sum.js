function maxSequence(xs) {
  let max = 0;
  let sum = 0;

  for (let num of xs) {
    sum = Math.max(0, sum + num);
    max = Math.max(max, sum);
  }

  return max;
}
