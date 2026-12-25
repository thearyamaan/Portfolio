"use client";

import { useEffect, useRef, useState } from "react";
import { reducedMotion, tokens } from "@/lib/css";
import { useTrailer } from "./useTrailer";

const ways = ["Coloured by cluster", "Coloured by dataset", "Coloured by my 50 labels"];
const HOLD = 3600, FADE = 900;
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

// The 600 points from the player's map, drifting slowly and changing colour.
export default function FilesTrailer({ playing, caption = true }) {
  const data = useTrailer();
  const canvas = useRef(null), clock = useRef(0);
  const [way, setWay] = useState(0);

  useEffect(() => {
    if (!data) return;
    const c = canvas.current, g = c.getContext("2d"), pts = data.points;
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    const mx = (Math.min(...xs) + Math.max(...xs)) / 2, my = (Math.min(...ys) + Math.max(...ys)) / 2, rx = (Math.max(...xs) - Math.min(...xs)) / 2, ry = (Math.max(...ys) - Math.min(...ys)) / 2;
    const t = tokens(["c1", "c2", "c3", "c4", "ink", "rule"]), col = [rgb(t.c1), rgb(t.c2), rgb(t.c3), rgb(t.c4), rgb(t.ink), rgb(t.rule)];
    // Three colours per point: cluster, dataset, and my label (grey where I gave none)
    const shades = pts.map((p) => [col[p[2] - 1], col[p[3] - 1], p[4] ? col[(p[4] - 1) % 5] : col[5]]);
    const still = reducedMotion();
    let frame, last = 0, shown = -1;

    const draw = (ms) => {
      const w = c.clientWidth, h = c.clientHeight, dpr = Math.min(devicePixelRatio || 1, 2);
      if (!w) return;
      if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, w, h);
      const phase = ms / HOLD, now = Math.floor(phase) % 3, next = (now + 1) % 3, f = Math.max(0, (ms % HOLD) - (HOLD - FADE)) / FADE;
      const lead = f > 0.5 ? next : now;
      if (lead !== shown) { shown = lead; setWay(lead); }
      const s = ms / 1000, turn = 0.07 * Math.sin(s * 0.16), zoom = 0.86 + 0.05 * Math.sin(s * 0.21), size = Math.min(w, h * 1.15), r = Math.max(2.2, size / 150);
      const cos = Math.cos(turn), sin = Math.sin(turn);
      pts.forEach((p, i) => {
        const x = ((p[0] - mx) / rx) * zoom + 0.012 * Math.sin(s * 0.7 + i), y = -((p[1] - my) / ry) * zoom + 0.012 * Math.cos(s * 0.6 + i * 1.7);
        const a = shades[i][now], b = shades[i][next], mine = 1 + (p[4] ? 0.55 : -0.25) * (now === 2 ? 1 - f : next === 2 ? f : 0);
        g.fillStyle = `rgb(${a.map((v, k) => Math.round(v + (b[k] - v) * f)).join()})`;
        g.beginPath(); g.arc(w / 2 + (x * cos - y * sin) * size * 0.48, h / 2 + (x * sin + y * cos) * Math.min(h * 0.46, size * 0.42), r * mine, 0, 6.2832); g.fill();
      });
    };
    const tick = (time) => {
      frame = requestAnimationFrame(tick);
      if (time - last < 32) return; // 30 frames a second is plenty for a slow drift
      clock.current += Math.min(60, time - last); last = time;
      draw(clock.current);
    };
    const size = new ResizeObserver(() => draw(clock.current));
    size.observe(c);
    if (playing && !still) frame = requestAnimationFrame((time) => { last = time; tick(time + 33); });
    return () => { cancelAnimationFrame(frame); size.disconnect(); };
  }, [data, playing]);

  return (
    <div className="trailer trailer-files" aria-hidden="true">
      <canvas ref={canvas} />
      {caption && data && <p className="trailer-note">600 wrong maths steps. {ways[way]}</p>}
    </div>
  );
}
