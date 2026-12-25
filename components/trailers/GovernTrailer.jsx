"use client";

import { useEffect, useMemo, useState } from "react";
import { governance } from "@/data/profile";
import { reducedMotion } from "@/lib/css";
import { solve } from "@/lib/ism";

const W = 900, H = 640, BW = 196, BH = 92;
const wrap = (name) => name.split(" ").reduce((out, word) => { const last = out.at(-1); if (last && `${last} ${word}`.length <= 15) out[out.length - 1] = `${last} ${word}`; else out.push(word); return out; }, []);

// The hierarchy worked out from the experts' votes, building itself from the root up.
export default function GovernTrailer({ playing, caption = true }) {
  const [take, setTake] = useState(0);
  const { at, links, levels } = useMemo(() => {
    const m = solve(governance, governance.primary), at = [], top = m.levels.length - 1;
    m.levels.forEach((level, l) => level.forEach((i, k) => {
      // The top level has four boxes: set them in two staggered pairs so the names stay readable
      const wide = level.length > 3, x = wide ? W / 2 + (k - 1.5) * 222 : W / 2 + (k - (level.length - 1) / 2) * 240;
      at[i] = { x, y: 70 + (l * (H - 150)) / top + (wide && k % 2 ? 34 : 0), level: top - l };
    }));
    return { at, levels: m.levels.length, links: m.links.flatMap(([a, b]) => b.map((j) => [a[0], j])) };
  }, []);

  useEffect(() => {
    if (!playing || reducedMotion()) return;
    setTake((t) => t + 1);
    const again = setInterval(() => setTake((t) => t + 1), 9000);
    return () => clearInterval(again);
  }, [playing]);

  return (
    <div className="trailer trailer-govern" aria-hidden="true">
      <svg key={take} viewBox={`0 0 ${W} ${H}`} className={take ? "building" : undefined}>
        {links.map(([a, b]) => {
          const A = at[a], B = at[b];
          return <path key={`${a}-${b}`} pathLength="1" d={`M${A.x} ${A.y - BH / 2}C${A.x} ${A.y - BH / 2 - 60} ${B.x} ${B.y + BH / 2 + 60} ${B.x} ${B.y + BH / 2 + 4}`} style={{ "--t": `${A.level * 1.5 + 0.7}s` }} />;
        })}
        {at.map((p, i) => {
          const lines = wrap(governance.factors[i].name), root = p.level === 0;
          return (
            <g key={i} className={root ? "root" : undefined} style={{ "--t": `${p.level * 1.5}s`, transformOrigin: `${p.x}px ${p.y}px` }}>
              <rect x={p.x - BW / 2} y={p.y - BH / 2} width={BW} height={BH} rx="5" />
              {lines.map((l, k) => <text key={l} x={p.x} y={p.y + 7 + (k - (lines.length - 1) / 2) * 25} textAnchor="middle">{l}</text>)}
            </g>
          );
        })}
      </svg>
      {caption && <p className="trailer-note">{levels} levels, worked out from {governance.experts} experts&rsquo; votes</p>}
    </div>
  );
}
