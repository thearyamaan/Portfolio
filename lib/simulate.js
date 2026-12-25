// The election model's simulation, the same one the Python project runs:
//   seat result = predicted vote shares + state error + region error + seat error
// Each error is a bell curve whose size was measured on past elections (state.live.noise),
// and the party with the most votes takes the seat. scripts/check_simulation.mjs compares
// this file with the Python output.

// Bell-curve values at 16,384 evenly spaced probabilities, looked up instead of computed.
const SIZE = 1 << 14;
let bell;
function bellTable() {
  if (bell) return bell;
  bell = new Float32Array(SIZE);
  let sum = 0;
  for (let i = 0; i < SIZE; i++) { bell[i] = inverseNormal((i + 0.5) / SIZE); sum += bell[i] ** 2; }
  const scale = 1 / Math.sqrt(sum / SIZE);
  for (let i = 0; i < SIZE; i++) bell[i] *= scale;
  return bell;
}

// Acklam's approximation to the inverse normal distribution (error below 1.2e-9)
function inverseNormal(p) {
  const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239];
  const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
  const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
  const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
  if (p > 0.5) return -inverseNormal(1 - p);
  if (p < 0.02425) {
    const q = Math.sqrt(-2 * Math.log(p));
    return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  }
  const q = p - 0.5, r = q * q;
  return ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q) / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
}

/**
 * Seat totals for every simulated election: one row per draw, one column per party.
 * swing = points of vote share moved from the opposition to the government.
 * The seed is fixed, so moving the slider changes the votes and nothing else.
 */
export function simulate(state, swing = 0, draws = 4000, seed = 3) {
  const z = bellTable();
  const { shares, region, noise } = state.live;
  const parties = state.parties.length, seats = shares.length, regions = Math.max(...region) + 1;
  const gov = state.parties.indexOf(state.government), opp = state.parties.indexOf(state.opposition);
  const base = new Float32Array(seats * parties);
  shares.forEach((row, s) => row.forEach((v, p) => { base[s * parties + p] = v + (p === gov ? swing : p === opp ? -swing : 0); }));

  let x = 0x9e3779b9 ^ seed, y = 0x243f6a88, w = 0xb7e15162, k = seed; // sfc32
  const next = () => {
    const t = (((x + y) | 0) + k) | 0;
    k = (k + 1) | 0; x = y ^ (y >>> 9); y = (w + (w << 3)) | 0; w = (w << 21) | (w >>> 11); w = (w + t) | 0;
    return z[t >>> 18];
  };
  for (let i = 0; i < 20; i++) next();

  const counts = new Uint16Array(draws * parties);
  const local = new Float32Array(regions * parties);
  for (let d = 0; d < draws; d++) {
    for (let p = 0; p < parties; p++) {
      const wide = next() * noise.state;
      for (let r = 0; r < regions; r++) local[r * parties + p] = wide + next() * noise.region;
    }
    for (let s = 0; s < seats; s++) {
      const r = region[s] * parties, at = s * parties;
      let best = -Infinity, winner = 0;
      for (let p = 0; p < parties; p++) {
        const v = base[at + p] + local[r + p] + next() * noise.seat;
        if (v > best) { best = v; winner = p; }
      }
      counts[d * parties + winner]++;
    }
  }
  return counts;
}

const halfEven = (v) => { const r = Math.round(v); return Math.abs(v % 1) === 0.5 && r % 2 ? r - 1 : r; };

function quantile(sorted, q) {
  const i = (sorted.length - 1) * q, lo = Math.floor(i), hi = Math.ceil(i);
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (i - lo);
}

/** Expected seats, the 80% range and the chance of a majority for each party. */
export function summarise(counts, state) {
  const n = state.parties.length, draws = counts.length / n, out = {};
  state.parties.forEach((party, p) => {
    const totals = new Uint16Array(draws);
    let sum = 0, wins = 0;
    for (let d = 0; d < draws; d++) { const v = counts[d * n + p]; totals[d] = v; sum += v; if (v >= state.majority) wins++; }
    totals.sort();
    out[party] = { expected: halfEven(sum / draws), low80: halfEven(quantile(totals, 0.1)), high80: halfEven(quantile(totals, 0.9)), p_win: wins / draws, totals };
  });
  return out;
}

/** The exported Python run, unpacked from its histograms into the same shape. */
export function exported(state) {
  const out = {};
  for (const party of state.parties) {
    const totals = [];
    for (const [seats, count] of Object.entries(state.histogram[party])) for (let i = 0; i < count; i++) totals.push(+seats);
    out[party] = { ...state.forecast_2027[party], totals: Uint16Array.from(totals).sort() };
  }
  return out;
}
