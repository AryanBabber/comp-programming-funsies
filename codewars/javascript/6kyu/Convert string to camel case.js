function toCamelCase(str) {
    if(str.length === 0) return "";
  return str
    .split(/[-_]/)
    .map((s, i) => (i === 0 ? s : s[0].toUpperCase() + s.substring(1)))
    .join("");
}
