function findUniq(arr) {
  let map = new Map();

  for (let n of arr) {
    map.set(n, (map.get(n) ?? 0) + 1);
  }

  for (let ent of map.entries()) {
    if (ent[1] === 1) return ent[0];
  }

  return -1;
}
