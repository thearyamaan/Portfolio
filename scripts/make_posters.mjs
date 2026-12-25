// Draws the poster art into public/posters/ and the colours into data/art.json.
// Run it after the data in public/data/ or the votes in data/profile.js change:
//   node scripts/make_posters.mjs
// Where a title has data, the drawing is that data: the real seat pile, the real 600 points, the
// real hierarchy, 63 dots for 63 votes. The rest are plain shapes.
import fs from "node:fs";

const read = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const load = (p) => import(`data:text/javascript;base64,${Buffer.from(read(p)).toString("base64")}`);
const { governance } = await load("data/profile.js");
const { solve } = await load("lib/ism.js");
const forecast = JSON.parse(read("public/data/forecast.json"));
const clusters = JSON.parse(read("public/data/clusters.json"));

const W = 400, H = 600, C = ["#319cfc", "#b6770b", "#37b19e", "#952d9d"], n1 = (v) => +v.toFixed(1);
let seed = 7;
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const dot = (x, y, r, fill, more = "") => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" ${more}/>`;
const box = (x, y, w, h, fill, more = "") => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" fill="${fill}" ${more}/>`;
const line = (d, stroke, w, more = "") => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
const wave = (y, a, len, shift = 0, x1 = W) => { let d = `M0 ${n1(y + a * Math.sin(shift))}`; for (let x = 8; x <= x1; x += 8) d += `L${x} ${n1(y + a * Math.sin((x / len) * 2 * Math.PI + shift))}`; return d; };

/* ---------------------------------------------------- drawn from the data */

function seats(x0, w, base, room, win, lose) {
  const up = forecast.states.find((s) => s.code === "UP"), hist = up.histogram[up.government], bin = 15;
  const bins = Array(Math.ceil((up.seats + 1) / bin) + 1).fill(0), shift = (bin - (up.majority % bin)) % bin;
  for (const [v, c] of Object.entries(hist)) bins[Math.floor((+v + shift) / bin)] += c;
  const step = w / bins.length, most = Math.max(...bins), per = most / Math.floor(room / step);
  const mark = x0 + ((up.majority + shift) / bin) * step;
  return bins.map((c, b) => times(Math.round(c / per), (k) => dot(x0 + (b + 0.5) * step, base - (k + 0.5) * step, step * 0.44, b * bin - shift >= up.majority ? win : lose))).join("") + line(`M${n1(mark)} ${base - room - 26}V${base}`, win, 2);
}

function points(x0, y0, w, h, r, list = clusters, colour = (p) => C[p.cluster - 1]) {
  const xs = clusters.map((p) => p.x), ys = clusters.map((p) => p.y), a = Math.min(...xs), b = Math.max(...xs), c = Math.min(...ys), d = Math.max(...ys);
  return list.map((p) => dot(x0 + ((p.x - a) / (b - a)) * w, y0 + (1 - (p.y - c) / (d - c)) * h, r, colour(p))).join("");
}

function hierarchy(x0, y0, w, h, bw, bh, stroke, fill, sw = 4) {
  const m = solve(governance, governance.primary), at = [];
  m.levels.forEach((level, l) => level.forEach((i, k) => { at[i] = [x0 + w / 2 + (k - (level.length - 1) / 2) * (bw * 1.22), y0 + bh / 2 + (l * (h - bh)) / (m.levels.length - 1)]; }));
  const mid = (g) => [g.reduce((s, i) => s + at[i][0], 0) / g.length, at[g[0]][1]], root = m.levels.at(-1)[0];
  return m.links.map(([a, b]) => { const [x1, y1] = mid(a), [x2, y2] = mid(b); return line(`M${n1(x1)} ${n1(y1 - bh / 2)}L${n1(x2)} ${n1(y2 + bh / 2 + 6)}`, stroke, sw); }).join("")
    + at.map(([x, y], i) => box(x - bw / 2, y - bh / 2, bw, bh, i === root ? stroke : fill, `stroke="${stroke}" stroke-width="${sw}"`)).join("");
}

const grid = (n, across, x0, y0, gap, r, colour) => times(n, (i) => dot(x0 + (i % across) * gap, y0 + Math.floor(i / across) * gap, r, colour(i)));

/* ------------------------------------------------------------- the posters */

const art = {
  seats: ["#4c5bff", "light", () => seats(18, 364, 392, 300, "#f5f5f0", "#2731b8")],
  files: ["#111224", "light", () => points(22, 26, 356, 356, 5.2)],
  govern: ["#33113f", "light", () => hierarchy(20, 40, 360, 350, 76, 46, "#e7c6ff", "#33113f")],
  taxonomy: ["#ece6d8", "dark", () => { const k = "#191922", d = 'stroke-dasharray="11 10"'; return box(150, 36, 100, 56, "none", `stroke="${k}" stroke-width="4"`) + [70, 200, 330].map((x, i) => line(`M200 92V136H${x}V176`, k, 4, i === 2 ? d : "") + box(x - 50, 176, 100, 56, i === 2 ? "none" : k, `stroke="${k}" stroke-width="4" ${i === 2 ? d : ""}`)).join("") + [40, 100, 170, 230].map((x, i) => line(`M${i < 2 ? 70 : 200} 232V280H${x}V318`, k, 4, d) + box(x - 24, 318, 48, 48, "none", `stroke="${k}" stroke-width="4" ${d}`)).join(""); }],
  bluestock: ["#07335c", "light", () => times(6, (i) => box(26 + i * 58, 330 - i * 52, 58, 62 + i * 52, ["#0d5ea8", "#1470c4", "#1f84de", "#319cfc", "#6ab8ff", "#a9d6ff"][i]))],
  semester: ["#9fd0ff", "dark", () => [[60, "#0d1b4c"], [95, "#2f49c7"], [140, "#f5f5f0"]].map(([s, c], i) => { let d = ""; for (let x = 0; x <= W; x += 6) d += `${x ? "L" : "M"}${x} ${n1(384 - (330 * 60 / s) * Math.exp(-((x - 200) ** 2) / (2 * s * s)))}`; return line(d, c, 9 - i); }).join("") + line("M0 388H400", "#0d1b4c", 4)],
  waves: ["#0c5f55", "light", () => [70, 130, 190, 250, 310, 370].map((y, i) => line(wave(y, 26, 210 + i * 14, i * 1.1), ["#d6fff2", "#a5f0db", "#74dcc3", "#4cc3a9", "#33a48c", "#1f8672"][i], 24)).join("")],
  votes63: ["#0b0b0f", "light", () => grid(63, 7, 47, 38, 51, 19, () => "#e8ff3a").replaceAll('r="19"', 'r="17"')],
  forward: ["#1d3a9e", "light", () => times(5, (i) => line(`M${30 + i * 62} 70L${150 + i * 62} 210L${30 + i * 62} 350`, ["#2f55d4", "#4a74f0", "#7fa0ff", "#b6c8ff", "#f5f5f0"][i], 30))],
  cvit: ["#d8d0ff", "dark", () => `<path d="M10 210Q200 20 390 210Q200 400 10 210Z" fill="#f5f5f0"/>` + dot(200, 210, 104, "#3b2a8c") + times(24, (i) => { const a = (i / 24) * 2 * Math.PI; return line(`M${n1(200 + 58 * Math.cos(a))} ${n1(210 + 58 * Math.sin(a))}L${n1(200 + 94 * Math.cos(a))} ${n1(210 + 94 * Math.sin(a))}`, "#a99bf5", 6); }) + dot(200, 210, 46, "#0b0b0f") + dot(222, 188, 13, "#f5f5f0") + line("M10 210Q200 20 390 210", "#0b0b0f", 12)],
  rank217: ["#0f3b2c", "light", () => grid(217, 14, 31, 34, 26, 9, (i) => (i === 216 ? "#e8ff3a" : "#2f8f6c"))],
  scholar: ["#ffb020", "dark", () => times(18, (i) => { const a = Math.PI + (i / 17) * Math.PI, b = a + Math.PI / 36; return `<path d="M200 300L${n1(200 + 520 * Math.cos(a))} ${n1(300 + 520 * Math.sin(a))}L${n1(200 + 520 * Math.cos(b))} ${n1(300 + 520 * Math.sin(b))}Z" fill="#f08c00"/>`; }) + `<path d="M110 300a90 90 0 0 1 180 0Z" fill="#1a1206"/>` + box(0, 300, 400, 12, "#1a1206")],
  brics: ["#f2eee3", "dark", () => { const a = 74, b = 44, col = ["#319cfc", "#0b0b0f", "#37b19e", "#b6770b"]; let s = ""; for (let i = -6; i < 8; i++) for (let j = -6; j < 9; j++) { const x = i * a - j * b + 20, y = i * b + j * a - 10; if (x > 400 || y > 372 || x + a < 0 || y + a < 0) continue; s += box(x, y, a, a, col[(((i + 2 * j) % 4) + 4) % 4]) + box(x + a, y, b, b, "#e5dcc4"); } return `<g><clipPath id="c"><rect width="400" height="384"/></clipPath><g clip-path="url(#c)">${s}</g></g>`; }],
  essay: ["#3a1430", "light", () => `<path d="M200 30L282 214L232 372H168L118 214Z" fill="#cd8f4e"/><path d="M200 30L282 214L232 372H200Z" fill="#a96f35"/>` + dot(200, 214, 21, "#3a1430") + line("M200 214V40", "#3a1430", 6)],
  medals: ["#0b2a4a", "light", () => [[110, 130], [290, 130], [110, 300], [290, 300]].map(([x, y]) => `<path d="M${x - 42} ${y - 110}L${x - 8} ${y - 24}H${x + 8}L${x + 42} ${y - 110}H${x + 14}L${x} ${y - 66}L${x - 14} ${y - 110}Z" fill="#6ab8ff"/>` + dot(x, y + 10, 50, "#f0b429") + dot(x, y + 10, 35, "none", 'stroke="#0b2a4a" stroke-width="5"')).join("")],
  security: ["#10231f", "light", () => dot(200, 150, 92, "#8ff0cf") + `<path d="M168 200H232L268 372H132Z" fill="#8ff0cf"/>` + line("M172 122L200 150L172 178", "#10231f", 13) + line("M208 180H238", "#10231f", 13)],
  civic: ["#0c2f45", "light", () => [60, 150, 260, 340].map((x) => line(`M${x} 0V400`, "#1b5775", 16)).join("") + [70, 190, 300].map((y) => line(`M0 ${y}H400`, "#1b5775", 16)).join("") + `<path d="M200 320C130 226 118 196 118 158a82 82 0 0 1 164 0C282 196 270 226 200 320Z" fill="#37d6ae"/>` + dot(200, 158, 32, "#0c2f45")],
  fin: ["#2a1d5c", "light", () => { const f = (r) => { let d = ""; for (let t = 0; t <= 30; t++) d += `${t ? "L" : "M"}${n1(24 + t * 11.8)} ${n1(384 - 11 * (1 + r) ** t)}`; return d; }; return line(f(0.12), "#ffd166", 14) + line(f(0.09), "#c58bff", 10) + line(f(0.06), "#7f6bd6", 10) + line("M24 384H378", "#f5f5f0", 4); }],
  pill: ["#ff9ec7", "dark", () => `<g transform="rotate(-38 200 205)"><path d="M200 125H120a80 80 0 0 0 0 160H200Z" fill="#f5f5f0"/><path d="M200 125H280a80 80 0 0 1 0 160H200Z" fill="#4c5bff"/><path d="M112 152H188" stroke="#ff9ec7" stroke-width="10" stroke-linecap="round"/></g>`],
  smriti: ["#f3eee4", "dark", () => dot(200, 56, 24, "none", 'stroke="#1f3b5c" stroke-width="12"') + dot(200, 218, 142, "#c45a20") + dot(200, 218, 134, "#1f3b5c") + dot(200, 218, 102, "#fcf7f0") + `<path d="M200 282C150 238 136 214 136 190a32 32 0 0 1 64-6a32 32 0 0 1 64 6C264 214 250 238 200 282Z" fill="#c45a20"/>`],
  heat: ["#26140a", "light", () => dot(200, 205, 170, "#5b2a10") + dot(200, 205, 128, "#a8471a") + dot(200, 205, 84, "#ff9d3c") + [["#37b19e", 90], ["#ffd166", 200], ["#e5484d", 310]].map(([c, x]) => box(x - 36, 322, 72, 46, c, 'rx="8"')).join("")],
  quotes: ["#4b1fa3", "light", () => [70, 220].map((x) => `<path d="M${x} 250C${x - 14} 150 ${x + 20} 84 ${x + 98} 62L${x + 108} 96C${x + 72} 116 ${x + 58} 146 ${x + 58} 176H${x + 110}V276H${x + 6}Q${x} 266 ${x} 250Z" fill="#d9c2ff"/>`).join("")],
  nodes: ["#0d3a5c", "light", () => { const cols = [[80, 3], [200, 4], [320, 3]], at = cols.map(([x, n]) => Array.from({ length: n }, (_, i) => [x, 205 + (i - (n - 1) / 2) * 92])); return at.slice(0, 2).flatMap((c, k) => c.flatMap((a) => at[k + 1].map((b) => line(`M${a}L${b}`, "#2d7fb5", 4)))).join("") + at.flat().map(([x, y], i) => dot(x, y, 27, i % 3 ? "#7fd0ff" : "#f5f5f0")).join(""); }],
  mic: ["#15203f", "light", () => box(142, 40, 116, 210, "#9fb6ff", 'rx="58"') + line("M104 180a96 96 0 0 0 192 0M200 276V350M140 352H260", "#f5f5f0", 14) + [88, 124, 160].map((y) => line(`M142 ${y}H190`, "#15203f", 8)).join("")],
  papers: ["#cfe6d6", "dark", () => [[-13, "#8dbf9f"], [7, "#5b9c74"], [-2, "#f5f5f0"]].map(([a, c]) => `<g transform="rotate(${a} 200 215)">${box(96, 50, 208, 316, c)}</g>`).join("") + `<g transform="rotate(-2 200 215)">` + [100, 134, 168, 202, 236, 270].map((y, i) => box(126, y, i === 5 ? 80 : 148, 11, "#12291c")).join("") + "</g>"],
  globe: ["#0f5f78", "light", () => { const o = 'stroke="#c9f3ff" stroke-width="7"'; return dot(200, 205, 156, "none", o) + [52, 108].map((rx) => `<ellipse cx="200" cy="205" rx="${rx}" ry="156" fill="none" ${o}/>`).join("") + line("M200 49V361M44 205H356M67 125H333M67 285H333", "#c9f3ff", 7); }],
  checks: ["#f6d9a8", "dark", () => { let s = ""; for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) { const x = 34 + c * 88, y = 36 + r * 70; s += line(`M${x + 6} ${y + 26}L${x + 26} ${y + 46}L${x + 64} ${y + 2}`, (r * 4 + c) % 5 === 2 ? "#b4690e" : "#22170a", 13); } return s; }],
  models4: ["#23285f", "light", () => { const f = "#3d45a0", k = "#c8ceff", p = [[34, 34], [206, 34], [34, 206], [206, 206]]; return p.map(([x, y]) => box(x, y, 160, 160, f)).join("") + [64, 94, 124, 154].map((y, i) => box(58, y, [112, 88, 112, 60][i], 12, k)).join("") + box(236, 66, 96, 84, "none", `stroke="${k}" stroke-width="7"`) + box(236, 50, 48, 16, k) + `<path d="M66 340V238L92 262H136L162 238V340Z" fill="${k}"/>` + dot(96, 296, 8, f) + dot(132, 296, 8, f) + [[240, 250], [286, 236], [332, 250], [252, 292], [320, 292], [286, 312], [262, 338], [310, 338], [286, 346]].map(([x, y]) => dot(x, y, 8, k)).join(""); }],
  bulb: ["#ffd45c", "dark", () => dot(200, 170, 112, "#1c1605") + box(158, 262, 84, 34, "#1c1605") + box(158, 306, 84, 18, "#1c1605") + box(172, 334, 56, 18, "#1c1605") + line("M160 176L184 200L200 168L216 200L240 176M184 200V262M216 200V262", "#ffd45c", 9)],
  news: ["#e6e0d0", "dark", () => box(30, 34, 340, 52, "#15151a") + box(30, 104, 340, 6, "#15151a") + box(30, 128, 158, 130, "#4c5bff") + times(9, (i) => box(208, 128 + i * 27, i === 8 ? 90 : 162, 10, "#15151a")) + times(4, (i) => box(30, 276 + i * 27, i === 3 ? 100 : 158, 10, "#15151a"))],
  bursts: ["#3c0f52", "light", () => [[120, 130, 100, "#ff9ec7"], [290, 210, 88, "#ffd166"], [130, 320, 66, "#7ff0d0"]].map(([x, y, r, c]) => times(16, (i) => { const a = (i / 16) * 2 * Math.PI, s = r * 0.32; return line(`M${n1(x + s * Math.cos(a))} ${n1(y + s * Math.sin(a))}L${n1(x + r * Math.cos(a))} ${n1(y + r * Math.sin(a))}`, c, 9); }) + dot(x, y, r * 0.13, c)).join("")],
  stage: ["#161028", "light", () => `<path d="M60 -10H130L330 392H120Z" fill="#4a3a86"/><path d="M340 -10H280L70 392H290Z" fill="#6b57bd" opacity=".75"/><ellipse cx="205" cy="386" rx="150" ry="16" fill="#e9e1ff"/>` + box(178, 150, 54, 92, "#0b0b0f", 'rx="27"') + line("M205 242V380M168 380H242", "#0b0b0f", 10)],
  ribbon: ["#5b1533", "light", () => box(0, 180, 168, 64, "#ff9ec7") + `<path d="M168 180L196 212L168 244Z" fill="#5b1533"/>` + box(232, 180, 168, 64, "#ff9ec7") + `<path d="M232 180L204 212L232 244Z" fill="#ff9ec7"/>` + line("M178 330L226 120M222 330L174 120", "#f5f5f0", 14) + dot(166, 352, 27, "none", 'stroke="#f5f5f0" stroke-width="13"') + dot(234, 352, 27, "none", 'stroke="#f5f5f0" stroke-width="13"')],
  columns: ["#1c3b45", "light", () => [[34, 40, 210, "#f0b429"], [156, 140, 210, "#8fd6e8"], [54, 256, 180, "#f5f5f0"]].map(([x, y, w, c]) => `<path d="M${x} ${y}H${x + w}V${y + 84}H${x + 62}L${x + 34} ${y + 112}V${y + 84}H${x}Z" fill="${c}"/>`).join("")],
  tree: ["#d3f3e4", "dark", () => { const k = "#0d3324"; return box(26, 176, 84, 62, k) + [100, 314].map((y) => line(`M110 207H140V${y}H170`, k, 6) + box(170, y - 28, 76, 56, "#2f9d74")).join("") + [58, 142, 272, 356].map((y, i) => line(`M246 ${i < 2 ? 100 : 314}H272V${y}H298`, k, 6) + box(298, y - 24, 78, 48, "#4c5bff")).join(""); }],
  seal: ["#24408e", "light", () => times(20, (i) => { const a = (i / 20) * 2 * Math.PI; return dot(200 + 118 * Math.cos(a), 180 + 118 * Math.sin(a), 24, "#ffd166"); }) + dot(200, 180, 122, "#ffd166") + dot(200, 180, 92, "none", 'stroke="#24408e" stroke-width="7"') + line("M156 184L190 218L250 146", "#24408e", 20) + `<path d="M130 290L108 392L156 366L182 398V304ZM270 290L292 392L244 366L218 398V304Z" fill="#f0b429"/>`],
  loop: ["#0b4a45", "light", () => line("M200 205C160 130 40 120 40 205S160 280 200 205S360 120 360 205S240 280 200 205", "#5ce0c6", 40) + line("M200 205C160 130 40 120 40 205S160 280 200 205S360 120 360 205S240 280 200 205", "#0b4a45", 6)],
  terminal: ["#ded9f7", "dark", () => box(28, 48, 344, 300, "#17132b", 'rx="14"') + [58, 84, 110].map((x) => dot(x, 78, 8, "#7d72b8")).join("") + line("M66 150L108 190L66 230", "#e9e4ff", 18) + box(134, 214, 84, 18, "#e9e4ff") + [272, 300].map((y, i) => box(66, y, [210, 150][i], 12, "#5a5090")).join("")],
  bricks: ["#ffc2ad", "dark", () => { let s = ""; for (let r = 0; r < 6; r++) for (let c = -1; c < 4; c++) { if (r === 0 && c !== 1) continue; if (r === 1 && (c < 0 || c > 2)) continue; s += box(c * 112 + (r % 2) * 56 + 4, 46 + r * 56, 104, 48, ["#7a2f1b", "#a84a2c", "#8f3a22"][(r + c + 3) % 3]); } return s; }],
  ship: ["#a6dbff", "dark", () => `<path d="M200 40L306 236H94Z" fill="#f5f5f0"/><path d="M200 40V236H94Z" fill="#d6e6f2"/><path d="M46 236H354L296 324H104Z" fill="#4c5bff"/>` + [334, 366].map((y, i) => line(wave(y, 12, 100, i * 2), ["#1d6fa8", "#0e4a75"][i], 14)).join("")],
  latitude: ["#062a40", "light", () => dot(200, 205, 172, "#0a3f5e") + [-120, -80, -40, 0, 40, 80, 120].map((dy, i) => { const half = Math.sqrt(172 ** 2 - dy ** 2); let d = ""; for (let x = -half; x <= half; x += 6) d += `${d ? "L" : "M"}${n1(200 + x)} ${n1(205 + dy + 9 * Math.sin((x / 58) + i))}`; return line(d, i === 3 ? "#e8ff3a" : "#6fc7e8", i === 3 ? 11 : 6); }).join("")],
};

// Drawings that would run into a three-line title are drawn a little smaller, from the top centre
const smaller = { files: 0.84, govern: 0.82, votes63: 0.72, rank217: 0.88, checks: 0.84, terminal: 0.84, essay: 0.84, bursts: 0.82, cvit: 0.96, seats: 0.9, nodes: 0.84, fin: 0.84, heat: 0.88, waves: 0.94 };
const place = (id, body) => { const s = smaller[id]; return s ? `<g transform="translate(${n1(200 * (1 - s))} ${n1(30 * (1 - s))}) scale(${s})">${body}</g>` : body; };

/* ---------------------------------------------------------- profile avatars */

const sketch = `<filter id="s" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="7"/></filter>`;
const some = [...clusters].sort((a, b) => a.id.localeCompare(b.id)).filter((_, i) => i % 5 === 0);
const avatars = {
  research: ["#111224", points(24, 24, 152, 152, 5.5, some)],
  quant: ["#4c5bff", times(5, (r) => times(r % 2 ? 6 : 7, (i) => dot(16 + (r % 2) * 14 + i * 28, 22 + r * 17, 3, "#b9c0ff"))) + seats(12, 176, 188, 76, "#f5f5f0", "#2731b8")],
  ai: ["#0d4f4a", `<path d="M66 52 22 100l44 48M134 52l44 48-44 48" fill="none" stroke="#f5f5f0" stroke-width="15" stroke-linejoin="round" stroke-linecap="round"/>` + dot(100, 70, 11, "#319cfc") + dot(100, 100, 11, "#e8ff3a") + dot(100, 130, 11, "#ff5a36")],
  consulting: ["#33113f", hierarchy(12, 26, 176, 148, 36, 24, "#e7c6ff", "#33113f", 3.5)],
};

/* ----------------------------------------------- one picture per episode */

const P = "#f5f5f0", G = "#4a4a58", B = "#4c5bff", R = "#ff5a36";
const { clusterAgreement, modelComparison } = await load("data/profile.js");
const up17 = forecast.backtest_2017_up;
const thumbs = {
  steer: () => forecast.states.map((s, i) => { const f = s.forecast_2027[s.government], x = (v) => 30 + (260 * v) / s.seats, y = 34 + i * 28; return box(30, y, 260, 1.5, G) + box(x(f.low80), y - 5, x(f.high80) - x(f.low80), 11, "#39407a", 'rx="5"') + dot(x(f.expected), y, 8, B); }).join(""),
  model: () => seats(46, 228, 164, 132, B, "#3b417c"),
  backtest: () => forecast.states.map((s, i) => { const f = s.backtest_2022[s.government] ?? Object.values(s.backtest_2022)[0], x = (v) => 30 + (260 * v) / s.seats, y = 34 + i * 28; return box(30, y, 260, 1.5, G) + box(x(f.low80), y - 5, x(f.high80) - x(f.low80), 11, "#39407a", 'rx="5"') + `<rect x="${n1(x(f.actual) - 6)}" y="${y - 6}" width="12" height="12" transform="rotate(45 ${n1(x(f.actual))} ${y})" fill="none" stroke="${f.actual < f.low80 || f.actual > f.high80 ? R : P}" stroke-width="4"/>`; }).join(""),
  miss: () => { const f = up17.parties["BJP+"], x = (v) => 24 + (272 * v) / up17.seats; return box(24, 118, 272, 2, P) + box(x(f.low80), 96, x(f.high80) - x(f.low80), 22, "#39407a") + box(x(f.forecast) - 3, 74, 6, 44, B) + box(x(f.actual) - 5, 44, 10, 86, R); },
  models: () => modelComparison.map((m, i) => { const x = 34 + (252 * (m.brier - 0.35)) / 0.2, y = 36 + i * 36; return box(34, y, 252, 2, G) + dot(x, y, 10, m.mine ? B : "#101018", `stroke="${m.mine ? B : P}" stroke-width="4"`); }).join(""),
  quiz: () => [[30, 220], [54, 180]].map(([y, w]) => box(40, y, w, 10, G)).join("") + box(28, 84, 5, 58, R) + box(44, 88, 214, 14, P) + box(44, 118, 132, 14, P) + line("M44 142q8-9 16 0t16 0t16 0t16 0t16 0t16 0t16 0", R, 4),
  map: () => points(46, 14, 228, 152, 2.6),
  scores: () => [["dataset", B], ["label", P], ["chance", G]].map(([k, c], i) => box(34, 32 + i * 44, (252 * clusterAgreement[k]) / 0.45, 28, c)).join(""),
  agree: () => grid(50, 10, 47, 42, 25, 8.6, (i) => (i < 44 ? P : G)),
  votes: () => { const f = governance.factors.map((x) => x.code), v = {}; governance.votes.forEach((x) => { v[x.from + x.to] = x.forward; v[x.to + x.from] = x.reverse; }); return f.map((a, r) => f.map((b, c) => box(82 + c * 27, 11 + r * 27, 24, 24, a === b ? "#1b1b24" : B, a === b ? "" : `fill-opacity="${n1(0.12 + 0.88 * (v[a + b] / 11) ** 1.6)}"`)).join("")).join(""); },
  consensus: () => hierarchy(38, 20, 244, 140, 46, 26, P, "#101018", 3),
  stretch: () => [6, 7, 8, 9, 10, 11].map((need, k) => { const m = solve(governance, need), h = 132 / m.levels.length; return m.levels.map((l, i) => box(34 + k * 43, 24 + i * h, 36, h - 5, m.signature === solve(governance, governance.primary).signature ? B : G)).join(""); }).join(""),
  poem: () => [30, 58, 86, 114, 142].map((y, i) => line(wave(y, 7, 80, i, 320), ["#6fc7e8", "#6fc7e8", "#e8ff3a", "#6fc7e8", "#6fc7e8"][i], 6)).join(""),
  doors: () => [50, 130, 210].map((x, i) => box(x, 36, 60, 108, i === 1 ? "none" : P, `stroke="${P}" stroke-width="4"`)).join("") + dot(160, 92, 13, B),
};

const out = new URL("../public/posters/", import.meta.url);
fs.mkdirSync(out, { recursive: true });
const meta = {};
for (const [id, [bg, ink, draw]] of Object.entries(art)) {
  seed = 7;
  fs.writeFileSync(new URL(`${id}.svg`, out), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="${bg}"/>${place(id, draw())}</svg>\n`);
  meta[id] = { bg, ink };
}
for (const [id, [bg, body]] of Object.entries(avatars))
  fs.writeFileSync(new URL(`avatar-${id}.svg`, out), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs>${sketch}</defs><rect width="200" height="200" fill="${bg}"/><g filter="url(#s)">${body}</g></svg>\n`);
for (const [id, draw] of Object.entries(thumbs)) {
  seed = 7;
  fs.writeFileSync(new URL(`episode-${id}.svg`, out), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><rect width="320" height="180" fill="#101018"/>${draw()}</svg>\n`);
}
fs.writeFileSync(new URL("../data/art.json", import.meta.url), JSON.stringify(meta, null, 1) + "\n");
console.log(Object.keys(art).length, "posters,", Object.keys(avatars).length, "avatars,", Object.keys(thumbs).length, "episodes");
