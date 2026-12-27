decodeMorse = function (morseCode) {
  // you can use the preloaded MORSE_CODE:
  // let letter = MORSE_CODE[morse]

  // Your code here
//   const MORSE_CODE = {
//     // Letters
//     ".-": "A",
//     "-...": "B",
//     "-.-.": "C",
//     "-..": "D",
//     ".": "E",
//     "..-.": "F",
//     "--.": "G",
//     "....": "H",
//     "..": "I",
//     ".---": "J",
//     "-.-": "K",
//     ".-..": "L",
//     "--": "M",
//     "-.": "N",
//     "---": "O",
//     ".--.": "P",
//     "--.-": "Q",
//     ".-.": "R",
//     "...": "S",
//     "-": "T",
//     "..-": "U",
//     "...-": "V",
//     ".--": "W",
//     "-..-": "X",
//     "-.--": "Y",
//     "--..": "Z",
//   };

  return morseCode
    .split("  ")
    .map((morse) =>
      morse
        .split(" ")
        .map((m) => MORSE_CODE[m])
        .join(""),
    )
    .join(" ");
};
