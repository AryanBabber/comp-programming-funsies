// DNA... Interesting... NEGAAAANNNNNNNNNN
function dnaStrand(dna) {
  let dnaSet = { A: "T", T: "A", C: "G", G: "C" };
  return dna
    .split("")
    .map((d) => dnaSet[d])
    .join("");
}
