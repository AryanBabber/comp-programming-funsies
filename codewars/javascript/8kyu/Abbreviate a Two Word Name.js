function abbrevName(name) {
  return name
    .split(" ")
    .map((c) => c[0].toUpperCase())
    .join(".");
}
