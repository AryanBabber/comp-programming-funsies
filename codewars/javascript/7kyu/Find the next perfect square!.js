function findNextSquare(sq) {
  // Return the next square if sq is a perfect square, -1 otherwise
  return sq === Math.pow(Math.floor(sq ** 0.5), 2)
    ? Math.pow(sq ** 0.5 + 1, 2)
    : -1;
}
