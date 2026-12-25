// Straight quotes to typographic ones.
export const curly = (s) =>
  s
    .replace(/(^|[\s(])"/g, "$1\u201c")
    .replace(/"/g, "\u201d")
    .replace(/(^|[\s(])'/g, "$1\u2018")
    .replace(/'/g, "\u2019");
