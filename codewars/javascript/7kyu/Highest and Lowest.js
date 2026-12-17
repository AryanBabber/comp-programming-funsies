function highAndLow(numbers) {
  let arr = numbers
    .split(" ")
    .map((a) => +a)
    .sort((a, b) => b - a, 0);
  return `${arr[0]} ${arr[arr.length - 1]}`;
}
