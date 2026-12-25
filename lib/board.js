import { monoFont, reducedMotion, tokens } from "./css";

// The Galton board. Every ball is one simulated election and lands on its real seat total.
// The way down (which pegs it hits) is made up, and only there to look at.

const ROW_TIME = 0.105; // seconds from one row of pegs to the next
const DROP_TIME = 8.5; // seconds until the last ball is released

export class Board {
  constructor(canvas, { onCount, onLand, dropTime = DROP_TIME } = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.pile = document.createElement("canvas"); // balls that have landed
    this.back = document.createElement("canvas"); // pegs and axis
    this.onCount = onCount ?? (() => {});
    this.onLand = onLand ?? (() => {});
    this.dropTime = dropTime;
    this.hover = null;
    this.playing = false;
    this.visible = true;
    this.tick = this.tick.bind(this);
  }

  /** totals: sorted seat totals, one per simulation */
  set(totals, seats, majority, how) {
    const old = this.totals && how === "morph" ? { x: this.nowX(), y: this.nowY() } : null;
    Object.assign(this, { totals, seats, majority, wins: totals.reduce((n, v) => n + (v >= majority), 0) });
    if (!this.order || this.order.length !== totals.length) this.shuffle(totals.length);
    this.layout();
    if (!this.w || reducedMotion() || how === "still") return this.finish(); // no width yet: the first resize draws it
    if (old) { this.from = old; this.morphStart = performance.now(); this.mode = "morph"; }
    else { this.mode = "drop"; this.released = this.landed = this.landedWins = 0; this.active = []; this.clock = 0; this.clear(this.pile); }
    this.play();
  }

  shuffle(n) {
    let s = 20270210;
    const rnd = () => ((s = Math.imul(s ^ (s >>> 15), 2246822519) + 0x6d2b79f5 | 0) >>> 0) / 2 ** 32;
    this.order = Uint16Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [this.order[i], this.order[j]] = [this.order[j], this.order[i]]; }
    this.rnd = rnd;
  }

  resize() {
    const { clientWidth: w, clientHeight: h } = this.canvas;
    if (!w || !h) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    if (w === this.w && h === this.h && dpr === this.dpr) return;
    Object.assign(this, { w, h, dpr });
    for (const c of [this.canvas, this.pile, this.back]) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); c.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0); }
    if (this.totals) { this.layout(); this.finish(); }
  }

  layout() {
    const { w, h, seats, totals } = this;
    if (!w) return;
    const small = w < 600;
    this.base = h - 30;
    this.pileTop = Math.round(h * (small ? 0.5 : 0.52));
    const room = this.base - this.pileTop - 26;
    this.bin = [1, 2, 5, 10, 20].find((b) => (w * b) / (seats + 1) >= (small ? 7 : 10));
    this.shift = (this.bin - (this.majority % this.bin)) % this.bin; // a column always starts at the majority mark
    this.bins = Math.ceil((seats + 1 + this.shift) / this.bin);
    this.binW = w / this.bins;
    const inBin = new Uint16Array(this.bins);
    totals.forEach((v) => inBin[Math.floor((v + this.shift) / this.bin)]++);
    this.inBin = inBin;
    const most = Math.max(...inBin);
    this.across = 1;
    while (Math.ceil(most / this.across) * (this.binW / this.across) > room) this.across++;
    this.d = this.binW / this.across;
    const used = new Uint16Array(this.bins);
    this.x = new Float32Array(totals.length);
    this.y = new Float32Array(totals.length);
    for (const i of this.order) {
      const b = Math.floor((totals[i] + this.shift) / this.bin), k = used[b]++;
      this.x[i] = b * this.binW + ((k % this.across) + 0.5) * this.d;
      this.y[i] = this.base - (Math.floor(k / this.across) + 0.5) * this.d;
    }
    this.rows = small ? 6 : 8;
    this.pegGap = small ? 26 : 38;
    this.pegTop = 26;
    this.rowGap = (this.pileTop - 22 - this.pegTop) / (this.rows - 1);
    this.chute = this.at(totals.reduce((s, v) => s + v, 0) / totals.length);
    this.drawBack();
  }

  at(v) { return ((v + 0.5 + this.shift) / this.bin) * this.binW; } // seats to pixels

  clear(c) { c.getContext("2d").clearRect(0, 0, this.w, this.h); }

  drawBack() {
    const g = this.back.getContext("2d"), { w, h } = this;
    const t = (this.t = tokens(["ink", "ink-2", "rule", "paper", "forecast", "forecast-2"]));
    g.clearRect(0, 0, w, h);
    g.fillStyle = t["ink-2"];
    for (let r = 0; r < this.rows; r++)
      for (let x = ((r % 2) * this.pegGap) / 2 + 4; x < w; x += this.pegGap) { g.beginPath(); g.arc(x, this.pegTop + r * this.rowGap, 1.6, 0, 7); g.fill(); }
    g.strokeStyle = t.ink; g.lineWidth = 1;
    g.beginPath(); g.moveTo(0, this.base + 0.5); g.lineTo(w, this.base + 0.5); g.stroke();
    // axis
    g.font = `400 11px ${monoFont()}`; g.textBaseline = "top"; g.fillStyle = t["ink-2"];
    const step = [5, 10, 20, 50, 100].find((s) => (w * s) / this.seats > 44);
    for (let v = 0; v <= this.seats; v += step) {
      const x = this.at(v);
      if (w - x < 26) continue;
      g.fillRect(Math.round(x), this.base, 1, 5);
      g.textAlign = v === 0 ? "left" : "center";
      g.fillText(v === 0 ? "0 seats" : String(v), v === 0 ? 0 : x, this.base + 10);
    }
    // majority mark
    const m = Math.round(this.at(this.majority - 0.5)) + 0.5;
    this.majorityX = m;
    g.strokeStyle = t.ink; g.beginPath(); g.moveTo(m, this.pileTop - 2); g.lineTo(m, this.base); g.stroke();
    g.font = `500 12px ${monoFont()}`; g.textAlign = "left"; g.fillStyle = t.ink;
    g.fillText(`${this.majority} for a majority`, m + 7, this.pileTop - 2);
  }

  // Where every ball is right now (used when the pile starts moving before it has settled)
  nowX() { return this.mode === "morph" ? this.mix(this.from.x, this.x) : this.x.slice(); }
  nowY() { return this.mode === "morph" ? this.mix(this.from.y, this.y) : this.y.slice(); }
  mix(a, b) { const e = this.ease(); return a.map((v, i) => v + (b[i] - v) * e); }
  ease() { const p = Math.min(1, (performance.now() - this.morphStart) / 420); return 1 - (1 - p) ** 3; }

  balls(g, xs, ys, count = xs.length, from = 0) {
    const r = Math.max(0.8, this.d / 2 - (this.d > 5 ? 0.5 : 0.2)), square = this.d < 3.2;
    for (const win of [false, true]) {
      g.fillStyle = win ? this.t.forecast : this.t["forecast-2"];
      g.beginPath();
      for (let k = from; k < count; k++) {
        if (this.totals[k] >= this.majority !== win) continue;
        if (square) g.rect(xs[k] - r, ys[k] - r, 2 * r, 2 * r);
        else { g.moveTo(xs[k] + r, ys[k]); g.arc(xs[k], ys[k], r, 0, 6.2832); }
      }
      g.fill();
    }
  }

  finish() {
    this.mode = "still"; this.playing = false; this.active = [];
    this.released = this.landed = this.totals.length; this.landedWins = this.wins;
    if (!this.w) return;
    this.clear(this.pile);
    this.balls(this.pile.getContext("2d"), this.x, this.y);
    this.onCount(this.landed, this.landedWins, true);
    this.draw();
  }

  release(i) {
    // Walk from the chute to the real landing spot, stepping from peg to peg
    const path = [this.chute], end = this.x[i];
    for (let r = 0; r < this.rows; r++) {
      const f = (r + 1) / (this.rows + 1), straight = this.chute + (end - this.chute) * f;
      const wander = (this.rnd() - 0.5) * this.pegGap * 2.6 * Math.sqrt(f * (1 - f)) * 2;
      const shift = ((r % 2) * this.pegGap) / 2 + 4;
      path.push(Math.round((straight + wander - shift) / this.pegGap) * this.pegGap + shift + (this.rnd() - 0.5) * 3);
    }
    path.push(end);
    this.active.push({ i, path, age: 0, hop: 3 + this.rnd() * 5 });
  }

  play() { if (!this.playing) { this.playing = true; this.last = performance.now(); requestAnimationFrame(this.tick); } }
  setVisible(v) { this.visible = v; if (v && this.playing) { this.last = performance.now(); requestAnimationFrame(this.tick); } }

  tick(now) {
    if (!this.playing || !this.visible) return;
    const dt = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    if (this.mode === "morph") {
      if (this.ease() >= 1) return this.finish();
      this.onCount(this.totals.length, this.wins, false);
      this.draw();
    } else {
      this.clock += dt;
      const n = this.totals.length, due = Math.min(n, Math.ceil(n * (this.clock / this.dropTime) ** 2.1));
      while (this.released < due) this.release(this.order[this.released++]);
      const settled = this.pile.getContext("2d");
      const r = Math.max(0.8, this.d / 2 - (this.d > 5 ? 0.5 : 0.2));
      this.active = this.active.filter((b) => {
        b.age += dt;
        const seg = b.age / ROW_TIME;
        if (seg < this.rows) return true;
        const fall = this.y[b.i] - this.lastRowY(), t = b.age - this.rows * ROW_TIME;
        if (t < Math.sqrt((2 * fall) / 2600)) return true;
        const win = this.totals[b.i] >= this.majority;
        settled.fillStyle = win ? this.t.forecast : this.t["forecast-2"];
        settled.beginPath(); settled.arc(this.x[b.i], this.y[b.i], r, 0, 7); settled.fill();
        this.landed++; if (win) this.landedWins++;
        this.onLand();
        return false;
      });
      if (this.landed === n) return this.finish();
      this.onCount(this.landed, this.landedWins, false);
      this.draw();
    }
    requestAnimationFrame(this.tick);
  }

  lastRowY() { return this.pegTop + (this.rows - 1) * this.rowGap - 6; }

  draw() {
    const g = this.ctx, { w, h } = this;
    if (!w) return;
    g.clearRect(0, 0, w, h);
    g.drawImage(this.back, 0, 0, w, h);
    if (this.mode === "morph") this.balls(g, this.nowX(), this.nowY());
    else {
      g.drawImage(this.pile, 0, 0, w, h);
      if (this.active?.length) {
        const r = Math.max(2.4, this.d / 2);
        for (const win of [false, true]) {
          g.fillStyle = win ? this.t.forecast : this.t["forecast-2"]; g.beginPath();
          for (const b of this.active) {
            if (this.totals[b.i] >= this.majority !== win) continue;
            const seg = b.age / ROW_TIME, k = Math.floor(seg), f = seg - k;
            let x, y;
            if (k < this.rows) {
              const y0 = k === 0 ? 0 : this.pegTop + (k - 1) * this.rowGap - 6, y1 = this.pegTop + k * this.rowGap - 6;
              x = b.path[k] + (b.path[k + 1] - b.path[k]) * f;
              y = y0 + (y1 - y0) * f * f - (k ? b.hop * 4 * f * (1 - f) : 0);
            } else {
              const t = b.age - this.rows * ROW_TIME, fall = this.y[b.i] - this.lastRowY(), whole = Math.sqrt((2 * fall) / 2600);
              const p = Math.min(1, t / whole);
              x = b.path[this.rows] + (b.path[this.rows + 1] - b.path[this.rows]) * p; y = this.lastRowY() + fall * p * p;
            }
            g.moveTo(x + r, y); g.arc(x, y, r, 0, 6.2832);
          }
          g.fill();
        }
      }
    }
    // the majority line stays visible through the pile
    g.fillStyle = this.t.ink; g.fillRect(this.majorityX - 0.5, this.pileTop - 2, 1, this.base - this.pileTop + 2);
    if (this.hover != null) {
      g.strokeStyle = this.t.ink; g.lineWidth = 1;
      g.strokeRect(this.hover * this.binW + 0.5, this.pileTop + 16.5, this.binW - 1, this.base - this.pileTop - 16);
    }
  }

  /** The bin under a pointer, for the crosshair readout */
  look(px) {
    if (px == null) { this.hover = null; if (!this.playing) this.draw(); return null; }
    const b = Math.max(0, Math.min(this.bins - 1, Math.floor(px / this.binW)));
    this.hover = b;
    if (!this.playing) this.draw();
    const from = b * this.bin - this.shift, low = Math.max(0, from), high = Math.min(this.seats, from + this.bin - 1);
    return { low, high, count: this.inBin[b], x: (b + 0.5) * this.binW };
  }

  restyle() { if (!this.w || !this.totals) return; this.drawBack(); if (this.mode === "still") { this.clear(this.pile); this.balls(this.pile.getContext("2d"), this.x, this.y); } this.draw(); }
}
