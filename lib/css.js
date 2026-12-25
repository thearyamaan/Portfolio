// Reads the current theme's colours for canvas drawing.
export function tokens(names) {
  const s = getComputedStyle(document.documentElement);
  return Object.fromEntries(names.map((n) => [n, s.getPropertyValue(`--${n}`).trim()]));
}
export const monoFont = () => {
  const probe = document.querySelector(".mono-probe") ?? document.body.appendChild(Object.assign(document.createElement("span"), { className: "mono mono-probe", hidden: true }));
  return getComputedStyle(probe).fontFamily;
};
export const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
export const percent = (p) => (p > 0 && p < 0.005 ? "<1%" : p < 1 && p > 0.995 ? ">99%" : `${Math.round(100 * p)}%`);
