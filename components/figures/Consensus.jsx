"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { governance } from "@/data/profile";
import { reducedMotion } from "@/lib/css";
import { quadrant, solve } from "@/lib/ism";
import Claim from "../Claim";
import Scrub, { useInPlayer } from "../player/Scrub";
import Range from "../Range";

const { factors, experts, primary } = governance;

// Moves values towards their targets like weights on springs, so nodes settle into place.
function useSprings(targets) {
  const [now, setNow] = useState(targets);
  const live = useRef({ x: targets, v: targets.map(() => 0) });
  useEffect(() => {
    const s = live.current;
    if (reducedMotion() || s.x.length !== targets.length || document.documentElement.classList.contains("paper")) { s.x = targets; s.v = targets.map(() => 0); setNow(targets); return; }
    let frame, last = performance.now();
    const step = (t) => {
      const dt = Math.min(0.032, (t - last) / 1000); last = t;
      let moving = false;
      s.x = s.x.map((x, i) => { const a = 170 * (targets[i] - x) - 17 * s.v[i]; s.v[i] += a * dt; const y = x + s.v[i] * dt; if (Math.abs(targets[i] - y) > 0.2 || Math.abs(s.v[i]) > 2) { moving = true; return y; } s.v[i] = 0; return targets[i]; });
      setNow(s.x);
      if (moving) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [targets]);
  return now;
}

function useWidth() {
  const ref = useRef(null);
  const [w, setW] = useState(0);
  useEffect(() => {
    const o = new ResizeObserver(([e]) => setW(Math.round(e.contentRect.width)));
    o.observe(ref.current);
    // Printing switches to the paper layout and takes the page at once, before the observer runs
    const now = () => flushSync(() => setW(Math.round(ref.current.getBoundingClientRect().width)));
    addEventListener("themechange", now);
    return () => { o.disconnect(); removeEventListener("themechange", now); };
  }, []);
  return [ref, w];
}

function Hierarchy({ model, width }) {
  // With four or more levels the boxes turn wide and short, so the arrows between them stay visible
  const small = width < 520, tall = model.levels.length > 3, gapX = small ? 6 : 14, H = small ? 400 : 470;
  const fit = (width - 18 - 5 * gapX) / 6;
  const nodeW = small ? Math.min(58, fit) : tall ? 176 : Math.min(112, fit), nodeH = small ? 34 : tall ? 50 : 78;
  const spots = useMemo(() => {
    const out = [];
    model.levels.forEach((level, l) => {
      const y = model.levels.length === 1 ? H / 2 : nodeH / 2 + 12 + (l * (H - nodeH - 24)) / (model.levels.length - 1);
      // Factors that drive each other sit side by side
      const row = [...level].sort((a, b) => model.groups.findIndex((g) => g.includes(a)) - model.groups.findIndex((g) => g.includes(b)) || a - b);
      const gap = nodeW + gapX, start = width / 2 - ((row.length - 1) * gap) / 2;
      row.forEach((i, k) => { out[2 * i] = start + k * gap; out[2 * i + 1] = y; });
    });
    return out;
  }, [model, width, nodeW, nodeH, H, gapX]);
  const pos = useSprings(spots);
  if (!width) return <div style={{ height: H }} />;
  const span = (g) => { const xs = g.map((i) => pos[2 * i]), y = pos[2 * g[0] + 1]; return { x0: Math.min(...xs) - nodeW / 2, x1: Math.max(...xs) + nodeW / 2, y }; };
  const levelOf = (g) => model.levels.findIndex((l) => l.includes(g[0]));
  const bottom = model.levels.at(-1);
  return (
    <div className="ism" style={{ height: H }} aria-hidden="true">
      <svg width={width} height={H}>
        <defs><marker id="tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0 10 5 0 10z" fill="var(--ink)" /></marker></defs>
        {model.links.map(([a, b]) => {
          const A = span(a), B = span(b), pad = 9, x = (A.x0 + A.x1) / 2, x2 = (B.x0 + B.x1) / 2;
          const end = B.y + nodeH / 2 + (b.length > 1 ? pad : 3), skips = levelOf(a) - levelOf(b) > 1;
          // A link that jumps a level swings out to the side instead of passing behind the boxes between
          const side = x2 < width / 2 - 1 ? -1 : 1, from = side > 0 ? A.x1 : A.x0, into = x2 + side * nodeW * 0.3, out = Math.max(from * side, into * side) * side + side * (small ? 26 : 60);
          const d = skips
            ? `M${from + side * 2} ${A.y}C${out} ${A.y} ${into + side * 14} ${end + (A.y - end) * 0.45} ${into} ${end}`
            : `M${x} ${A.y - nodeH / 2 - (a.length > 1 ? pad : 2)}L${x2} ${end}`;
          return <path key={`${a}-${b}`} className="ism-link" d={d} fill="none" stroke="var(--ink)" strokeWidth="1.4" markerEnd="url(#tip)" />;
        })}
        {model.groups.filter((g) => g.length > 1).map((g) => { const s = span(g); return <rect key={g.join()} x={s.x0 - 7} y={s.y - nodeH / 2 - 7} width={s.x1 - s.x0 + 14} height={nodeH + 14} fill="none" stroke="var(--ink)" strokeWidth="1.2" strokeDasharray="4 4" />; })}
      </svg>
      {factors.map((f, i) => (
        <div key={f.code} className={`ism-node ${bottom.length === 1 && bottom[0] === i && model.levels.length > 1 ? "root" : ""}`} style={{ width: nodeW, height: nodeH, transform: `translate(${pos[2 * i]}px, ${pos[2 * i + 1]}px) translate(-50%, -50%)` }}>
          <b>{f.code}</b>{!small && <span>{f.name}</span>}
        </div>
      ))}
    </div>
  );
}

function Micmac({ model, width }) {
  const H = Math.min(470, Math.max(300, width)), pad = { l: 34, r: 8, t: 8, b: 38 };
  const X = (v) => pad.l + ((v - 0.5) / 6) * (width - pad.l - pad.r), Y = (v) => H - pad.b - ((v - 0.5) / 6) * (H - pad.t - pad.b);
  const targets = useMemo(() => factors.flatMap((_, i) => [X(model.dependence[i]), Y(model.driving[i])]), [model, width]); // eslint-disable-line
  const pos = useSprings(targets);
  if (!width) return <div style={{ height: H }} />;
  const spots = {};
  factors.forEach((f, i) => { (spots[`${model.dependence[i]},${model.driving[i]}`] ??= []).push(i); });
  const names = [["Independent", 0.62, 6.3, "start"], ["Linkage", 6.4, 6.3, "end"], ["Autonomous", 0.62, 0.62, "start"], ["Dependent", 6.4, 0.62, "end"]];
  return (
    <svg className="micmac" width={width} height={H} viewBox={`0 0 ${width} ${H}`} aria-hidden="true">
      <rect x={pad.l} y={pad.t} width={width - pad.l - pad.r} height={H - pad.t - pad.b} fill="none" stroke="var(--rule)" />
      <path d={`M${X(3.5)} ${pad.t}V${H - pad.b}M${pad.l} ${Y(3.5)}H${width - pad.r}`} stroke="var(--rule)" />
      {names.map(([t, x, y, a]) => <text key={t} x={X(x)} y={Y(y) + 4} textAnchor={a} className="axis">{t}</text>)}
      {[1, 2, 3, 4, 5, 6].map((v) => <g key={v}><text className="axis" x={X(v)} y={H - pad.b + 17} textAnchor="middle">{v}</text><text className="axis" x={pad.l - 10} y={Y(v) + 4} textAnchor="end">{v}</text></g>)}
      <text className="axis" x={(pad.l + width - pad.r) / 2} y={H - 4} textAnchor="middle">Dependence</text>
      <text className="axis" transform={`translate(9 ${(H - pad.b + pad.t) / 2}) rotate(-90)`} textAnchor="middle">Driving power</text>
      {factors.map((f, i) => <circle key={f.code} cx={pos[2 * i]} cy={pos[2 * i + 1]} r="6" fill="var(--ink)" stroke="var(--paper)" strokeWidth="2" />)}
      {Object.values(spots).map((g) => {
        const i = g[0], right = model.dependence[i] > 3.5, x = pos[2 * i] + (right ? -12 : 12), y = pos[2 * i + 1];
        const lines = g.length > 3 ? [g.slice(0, 3), g.slice(3)] : [g];
        return lines.map((l, k) => <text key={`${i}-${k}`} className="axis-strong" x={x} y={y + 4 + (k - (lines.length - 1) / 2) * 15} textAnchor={right ? "end" : "start"}>{l.map((j) => factors[j].code).join(", ")}{k < lines.length - 1 ? "," : ""}</text>);
      })}
    </svg>
  );
}

export default function Consensus() {
  const [need, setNeed] = useState(primary);
  const id = useId(), inPlayer = useInPlayer();
  const [left, leftW] = useWidth(), [right, rightW] = useWidth();
  const model = useMemo(() => solve(governance, need), [need]);
  const paper = useMemo(() => solve(governance, primary), []);
  const same = model.signature === paper.signature;
  const list = (ix) => ix.map((i) => factors[i].code).join(", ");
  const bottom = model.levels.at(-1);
  // Which factors sit in a different MICMAC quadrant than they do under the paper's rule
  const spot = (m, i) => quadrant(m.driving[i], m.dependence[i]);
  const shifts = {};
  factors.forEach((f, i) => { if (spot(model, i) !== spot(paper, i)) (shifts[spot(model, i)] ??= []).push(f.code); });
  const moved = Object.entries(shifts).map(([q, codes]) => ` On the plot, ${codes.length > 1 ? `${codes.slice(0, -1).join(", ")} and ${codes.at(-1)} move` : `${codes[0]} moves`} to ${q}.`).join("");

  const range = (
    <>
      <Range id={id} min={6} max={11} step={1} value={need} onChange={(e) => setNeed(+e.target.value)} aria-valuetext={`${need} of ${experts} experts`} />
      <div className="ticks" aria-hidden="true">{[6, 7, 8, 9, 10, 11].map((v) => <span key={v} className={v === primary ? "on" : undefined}>{v}{v === primary && <i>the paper&rsquo;s rule</i>}</span>)}</div>
    </>
  );

  return (
    <div className="consensus">
      <Scrub htmlFor={id} left="Experts who must agree" right={<b>{need} of {experts}</b>}>{range}</Scrub>
      <div className="consensus-top">
        {!inPlayer && (
          <div className="consensus-slider no-print">
            <label htmlFor={id}>Experts who must agree: <output className="mono">{need} of {experts} ({Math.round((100 * need) / experts)}%)</output></label>
            {range}
          </div>
        )}
        <p className="consensus-read" aria-live="polite">
          {model.levels.length === 1
            ? <>Every factor ends up driving every other, so there is no hierarchy at all.</>
            : <>{model.levels.length} levels{bottom.length === 1 ? <>, with {factors[bottom[0]].name.toLowerCase()} alone at the root</> : null}. <b>{need === primary ? "This is the paper\u2019s hierarchy." : same ? "The same levels as the paper." : "Not the paper\u2019s hierarchy."}</b>{same && moved}</>}
          {" "}<span className="quiet"><Claim source="votes">{model.directLinks}</Claim> links have enough votes, and <Claim source="votes">{model.addedLinks}</Claim> more {model.addedLinks === 1 ? "follows" : "follow"} from them.</span>
        </p>
      </div>
      <div className="consensus-body">
        <div ref={left}><Hierarchy model={model} width={leftW} /></div>
        <div ref={right}><Micmac model={model} width={rightW} /></div>
      </div>
      <ul className="codes">{factors.map((f) => <li key={f.code}><b>{f.code}</b> {f.name}</li>)}</ul>
      <p className="sr-only">
        Levels from outcomes to drivers: {model.levels.map(list).join("; then ")}. Driving power and dependence: {factors.map((f, i) => `${f.code} ${model.driving[i]} and ${model.dependence[i]}, ${quadrant(model.driving[i], model.dependence[i])}`).join("; ")}.
      </p>
    </div>
  );
}
