function uniqueInOrder(iterable) {
  if (!iterable.length) return [];

  let arr = [iterable[0]];
  for (let i = 1; i < iterable.length; i++) {
    if (iterable[i] !== iterable[i - 1]) {
      arr.push(iterable[i]);
    }
  }

  return arr;
}
