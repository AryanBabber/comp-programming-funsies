function sortArray(array) {
  let odds = array.filter(n => n % 2 !== 0).sort((a,b) => a - b);

  let oddIdx = 0;

  return array.map(n => n % 2 !== 0 ? odds[oddIdx++] : n);
}
