// Compares the browser simulation (lib/simulate.js) with the Python model's exported run.
// Usage: node scripts/check_simulation.mjs [swing results from Python, optional]
import { readFileSync } from "node:fs";
import { simulate, summarise } from "../lib/simulate.js";

const { states } = JSON.parse(readFileSync(new URL("../public/data/forecast.json", import.meta.url)));
const swings = process.argv[2] ? JSON.parse(readFileSync(process.argv[2])) : null;
let worstSeats = 0, worstChance = 0, checks = 0;
const compare = (label, a, b, seats) => {
  for (const party of Object.keys(b)) {
    checks++;
    for (const k of ["expected", "low80", "high80"]) worstSeats = Math.max(worstSeats, Math.abs(a[party][k] - b[party][k]) / seats);
    const gap = Math.abs(a[party].p_win - b[party].p_win);
    worstChance = Math.max(worstChance, gap);
    if (gap > 0.035 || Math.abs(a[party].expected - b[party].expected) / seats > 0.015) console.log("LOOK", label, party, a[party], b[party]);
  }
};
for (const s of states) {
  const t = performance.now();
  const mine = summarise(simulate(s, 0), s);
  const ms = Math.round(performance.now() - t);
  for (const p of s.parties) delete mine[p].totals;
  compare(`${s.name} today`, mine, s.forecast_2027, s.seats);
  if (swings) for (const [swing, result] of Object.entries(swings[s.code])) { const there = summarise(simulate(s, +swing), s); for (const p of s.parties) delete there[p].totals; compare(`${s.name} ${swing}`, there, result, s.seats); }
  console.log(s.name.padEnd(14), `${ms} ms`, s.parties.map((p) => `${p} ${mine[p].expected} (${mine[p].low80}-${mine[p].high80}) ${(100 * mine[p].p_win).toFixed(1)}%`).join("  "));
}
console.log(`${checks} party forecasts compared. Largest gap: ${(100 * worstSeats).toFixed(1)}% of a state's seats, ${(100 * worstChance).toFixed(1)} points of majority chance.`);
