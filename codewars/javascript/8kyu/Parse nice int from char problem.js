function getAge(inputString) {
  return +inputString
    .split("")
    .filter((c) => /[0-9]/.test(c))
    .join("");
}
