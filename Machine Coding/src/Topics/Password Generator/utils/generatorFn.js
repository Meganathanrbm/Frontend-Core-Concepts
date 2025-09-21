const charecters = {
  lowercase: Array.from({ length: 26 }, (_, i) => String.fromCharCode(97 + i)),
  uppercase: Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i)),
  numbers: Array.from({ length: 10 }, (_, i) => i.toString()),
  symbols: [
    "!",
    "@",
    "#",
    "$",
    "%",
    "^",
    "&",
    "*",
    "(",
    ")",
    "-",
    "_",
    "=",
    "+",
    "[",
    "]",
    "{",
    "}",
    ";",
    ":",
    "'",
    '"',
    ",",
    ".",
    "<",
    ">",
    "/",
    "?",
    "\\",
    "|",
    "`",
    "~",
  ],
};

export function generatePassword(types, range) {
  const allChar = [
    ...(types.lowercase ? charecters.lowercase : []),
    ...(types.uppercase ? charecters.uppercase : []),
    ...(types.numbers ? charecters.numbers : []),
    ...(types.symbols ? charecters.symbols : []),
  ];

  let password = [];
  //* 1. insert the remainging charecters
  for (let i = 0; i < range; i++) {
    password.push(allChar[Math.round(Math.random() * allChar.length)]);
  }
  //* 2. shuffle
  // random numbers should be form 0 to 1, so,
  // sometime this should Math.random() - 0.5 be
  // negative → keep order
  // positive → swap
  // zero → leave as is
  password = password.sort(() => Math.random() - 0.5);
  password = password.join("").slice(0, range);
  let strength = "week";
  if (password.length > 8) {
    strength = "Strong";
  } else if (password.length > 16) {
    strength = "Very strong";
  }

  return { password, strength };
}
