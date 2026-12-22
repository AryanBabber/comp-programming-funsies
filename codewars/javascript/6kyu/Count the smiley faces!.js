//return the total number of smiling faces in the array
function countSmileys(arr) {
  const smileyRegex = /^[:;][-~]?[)D]$/;
  return arr.filter((f) => smileyRegex.test(f)).length;
}
