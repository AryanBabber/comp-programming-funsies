function isIsogram(str) {
  str = str.toLowerCase();
  return [...new Set(str)].length === [...str].length;
}
