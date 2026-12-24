function dirReduc(arr) {
  let opposites = {
    N: "S",
    S: "N",
    E: "W",
    W: "E",
  };

  let stack = [];

  for (let dirs of arr) {
    if (stack.length > 0 && stack[stack.length - 1][0] === opposites[dirs[0]]) {
      stack.pop();
    } else {
      stack.push(dirs);
    }
  }

  return stack;
}
