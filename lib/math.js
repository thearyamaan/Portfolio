// Splits ProcessBench text into plain text and LaTeX. In GSM8K problems "$" means money, so it
// only counts as a maths sign in the MATH set (dollars).
const BRACES = String.raw`\{(?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*\}`; // up to three levels of { }
const BARE = String.raw`(\\boxed${BRACES}|\\begin\{(\w+\*?)\}[\s\S]*?\\end\{\6\})`; // LaTeX with no maths signs round it
const SIGNS = String.raw`\\\[([\s\S]*?)\\\]|\\\(([\s\S]*?)\\\)`;
const DOLLARS = String.raw`\$\$([\s\S]*?)\$\$|(?<!\\)\$((?:\\\$|[^$])+?)(?<!\\)\$`;
const NEVER = String.raw`((?!))((?!))`; // keeps the group numbers the same in both patterns
const MATH = new RegExp(`${SIGNS}|${DOLLARS}|${BARE}`, "g");
const WORDS = new RegExp(`${SIGNS}|${NEVER}|${BARE}`, "g");

export const macros = { "\\root": "\\sqrt[#1]{#2}" };

export function parts(text, dollars) {
  let clean = text.replace(/\[asy\][\s\S]*?\[\/asy\]/g, "(The original problem has a diagram here.)");
  if (!dollars) clean = clean.replace(new RegExp(String.raw`\$(\\boxed${BRACES})\$`, "g"), "\\($1\\)");
  const out = [];
  let at = 0;
  for (const m of clean.matchAll(dollars ? MATH : WORDS)) {
    if (m.index > at) out.push({ text: clean.slice(at, m.index) });
    const block = m[1] ?? m[3] ?? (m[6] && m[5]);
    out.push({ math: block ?? m[2] ?? m[4] ?? m[5], block: block !== undefined });
    at = m.index + m[0].length;
  }
  if (at < clean.length) out.push({ text: clean.slice(at) });
  return out;
}

/** A 220-character snippet can stop in the middle of a formula. Drop the unfinished part. */
export function snippet(text, dollars, limit = 220) {
  if (text.length < limit) return text;
  const list = parts(text, dollars), last = list.at(-1);
  if (last.math) return `${text}\u2026`;
  const cut = last.text.search(dollars ? /\\[a-zA-Z([]|(?<!\\)\$/ : /\$?\\[a-zA-Z([]/);
  return cut < 0 ? `${text}\u2026` : `${text.slice(0, text.length - last.text.length + cut)}\u2026`;
}
