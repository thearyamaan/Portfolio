"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { clusterAgreement, errorTypes } from "@/data/profile";
import { cite } from "@/data/sources";
import { tokens } from "@/lib/css";
import { load } from "@/lib/data";
import { snippet } from "@/lib/math";
import Claim from "../Claim";
import MathText from "../MathText";
import Scrub, { useInPlayer } from "../player/Scrub";

const DATASETS = { gsm8k: "GSM8K word problems", math: "MATH competition problems" };
const short = (id) => errorTypes.find((t) => t.id === id)?.name;

// Every group gets a colour and, for my labels, a shape too, so colour is never the only clue.
const SHAPES = {
  "calculation error": ["c1", "circle"],
  "misread the problem": ["c2", "square"],
  "wrong formula or concept": ["c3", "triangle"],
  "invalid logical step": ["c4", "diamond"],
  "unjustified assumption": ["ink", "cross"],
};

function shape(g, kind, x, y, r) {
  g.beginPath();
  if (kind === "circle") g.arc(x, y, r, 0, 7);
  else if (kind === "square") g.rect(x - r * 0.88, y - r * 0.88, r * 1.76, r * 1.76);
  else if (kind === "triangle") { g.moveTo(x, y - r * 1.15); g.lineTo(x + r * 1.1, y + r * 0.8); g.lineTo(x - r * 1.1, y + r * 0.8); g.closePath(); }
  else if (kind === "diamond") { g.moveTo(x, y - r * 1.25); g.lineTo(x + r * 1.1, y); g.lineTo(x, y + r * 1.25); g.lineTo(x - r * 1.1, y); g.closePath(); }
  else { const a = r * 0.38, b = r * 1.15; g.moveTo(x - a, y - b); for (const [u, v] of [[a, -b], [a, -a], [b, -a], [b, a], [a, a], [a, b], [-a, b], [-a, a], [-b, a], [-b, -a], [-a, -a]]) g.lineTo(x + u, y + v); g.closePath(); }
}

function Key({ colour, kind = "circle" }) {
  const box = { circle: <circle cx="7" cy="7" r="5" />, square: <rect x="2.4" y="2.4" width="9.2" height="9.2" />, triangle: <path d="M7 1.4 12.6 11.6H1.4z" />, diamond: <path d="M7 .8 12.6 7 7 13.2 1.4 7z" />, cross: <path d="M5 1h4v4h4v4H9v4H5V9H1V5h4z" /> };
  return <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" style={{ fill: `var(--${colour})` }}>{box[kind]}</svg>;
}

export default function Explorer({ mix }) {
  const [points, setPoints] = useState(null);
  const [by, setBy] = useState("cluster");
  const [picked, setPicked] = useState(null);
  const [zoom, setZoom] = useState(1);
  const canvas = useRef(null), view = useRef({ k: 1, x: 0, y: 0 }), drag = useRef(null), cross = useRef(null), read = useRef(null);
  const name = useId(), inPlayer = useInPlayer();

  useEffect(() => { load("clusters").then(setPoints); }, []);

  const box = useMemo(() => {
    if (!points) return null;
    const xs = points.map((p) => p.x), ys = points.map((p) => p.y);
    return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) };
  }, [points]);

  // Data to screen, at the current zoom
  const place = useCallback(() => {
    const { clientWidth: w, clientHeight: h } = canvas.current, pad = 22, v = view.current;
    const sx = (w - 2 * pad) / (box.x1 - box.x0), sy = (h - 2 * pad) / (box.y1 - box.y0);
    return {
      w, h,
      to: (p) => [((pad + (p.x - box.x0) * sx) - w / 2) * v.k + w / 2 + v.x, ((h - pad - (p.y - box.y0) * sy) - h / 2) * v.k + h / 2 + v.y],
      from: (px, py) => [box.x0 + (((px - v.x - w / 2) / v.k + w / 2) - pad) / sx, box.y0 + (h - pad - ((py - v.y - h / 2) / v.k + h / 2)) / sy],
    };
  }, [box]);

  const draw = useCallback(() => {
    const c = canvas.current;
    if (!c || !box) return;
    const dpr = Math.min(devicePixelRatio || 1, 2), { w, h, to } = place();
    if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
    const g = c.getContext("2d"), t = tokens(["ink", "ink-2", "rule", "paper", "c1", "c2", "c3", "c4"]);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, w, h);
    const r = (w < 600 ? 3.6 : 4.6) * Math.sqrt(view.current.k);
    const styled = (p) => {
      if (by === "cluster") return [`c${p.cluster}`, "circle"];
      if (by === "dataset") return [p.dataset === "gsm8k" ? "c1" : "c2", "circle"];
      return p.label ? SHAPES[p.label] : ["rule", "circle"];
    };
    const order = by === "label" ? [...points].sort((a, b) => !!a.label - !!b.label) : points;
    g.lineWidth = 1.2; g.strokeStyle = t.paper;
    for (const p of order) {
      const [x, y] = to(p);
      if (x < -20 || y < -20 || x > w + 20 || y > h + 20) continue;
      const [colour, kind] = styled(p), size = by === "label" ? (p.label ? r * 1.45 : r * 0.62) : r;
      g.fillStyle = t[colour];
      shape(g, kind, x, y, size); g.fill(); g.stroke();
    }
    if (picked) { const [x, y] = to(picked); g.strokeStyle = t.ink; g.lineWidth = 2; g.beginPath(); g.arc(x, y, r + 5, 0, 7); g.stroke(); }
  }, [box, by, picked, place, points]);

  useEffect(() => {
    draw();
    const size = new ResizeObserver(draw);
    size.observe(canvas.current);
    addEventListener("themechange", draw);
    return () => { size.disconnect(); removeEventListener("themechange", draw); };
  }, [draw]);

  const keep = () => { // never pan the points out of the frame
    const v = view.current, { w, h } = place();
    v.x = Math.max(-w * (v.k - 1) / 2, Math.min(w * (v.k - 1) / 2, v.x));
    v.y = Math.max(-h * (v.k - 1) / 2, Math.min(h * (v.k - 1) / 2, v.y));
  };
  const zoomTo = useCallback((k, px, py) => {
    const v = view.current, { w, h } = place(), next = Math.max(1, Math.min(6, k)), cx = (px ?? w / 2) - w / 2, cy = (py ?? h / 2) - h / 2;
    v.x = cx - ((cx - v.x) * next) / v.k; v.y = cy - ((cy - v.y) * next) / v.k; v.k = next;
    keep(); setZoom(next); draw();
  }, [draw, place]);

  useEffect(() => { // Ctrl/Cmd + wheel or a trackpad pinch zooms; a plain wheel still scrolls the page
    const c = canvas.current;
    const wheel = (e) => { if (!(e.ctrlKey || e.metaKey) || !box) return; e.preventDefault(); const b = c.getBoundingClientRect(); zoomTo(view.current.k * Math.exp(-e.deltaY / 160), e.clientX - b.left, e.clientY - b.top); };
    c.addEventListener("wheel", wheel, { passive: false });
    return () => c.removeEventListener("wheel", wheel);
  }, [box, zoomTo]);

  const nearest = (px, py, reach) => {
    const { to } = place();
    let best = null, far = reach;
    for (const p of points) { if (by === "label" && !p.label) continue; const [x, y] = to(p), d = Math.hypot(x - px, y - py); if (d < far) { far = d; best = p; } }
    return best;
  };
  const move = (e) => {
    if (!points) return;
    const b = canvas.current.getBoundingClientRect(), px = e.clientX - b.left, py = e.clientY - b.top;
    if (drag.current && view.current.k > 1) {
      const d = drag.current; view.current.x = d.vx + px - d.px; view.current.y = d.vy + py - d.py;
      if (Math.hypot(px - d.px, py - d.py) > 4) d.moved = true;
      keep(); draw(); return;
    }
    const [x, y] = place().from(px, py);
    cross.current.style.cssText = `--x:${px}px;--y:${py}px`; cross.current.hidden = e.pointerType === "touch";
    read.current.textContent = `x ${x.toFixed(2)}  y ${y.toFixed(2)}`;
    if (e.pointerType !== "touch") { const p = nearest(px, py, 26); if (p && p !== picked) setPicked(p); }
  };
  const down = (e) => { const b = canvas.current.getBoundingClientRect(); drag.current = { px: e.clientX - b.left, py: e.clientY - b.top, vx: view.current.x, vy: view.current.y }; if (view.current.k > 1) canvas.current.setPointerCapture(e.pointerId); };
  const up = (e) => { const d = drag.current; drag.current = null; if (!d || d.moved || !points) return; const p = nearest(d.px, d.py, e.pointerType === "touch" ? 34 : 26); if (p) setPicked(p); };
  const keys = (e) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step || !points) return;
    e.preventDefault();
    const list = [...points].filter((p) => by !== "label" || p.label).sort((a, b) => a.x - b.x), i = list.indexOf(picked);
    setPicked(list[(i + step + list.length) % list.length]);
  };

  const groups = by === "cluster"
    ? mix.map((m) => ({ key: m.cluster, colour: `c${m.cluster}`, text: `Cluster ${m.cluster}`, count: m.steps, more: `${m.gsm8k} from GSM8K` }))
    : by === "dataset"
      ? Object.entries(DATASETS).map(([k, text], i) => ({ key: k, colour: `c${i + 1}`, text, count: points?.filter((p) => p.dataset === k).length }))
      : Object.entries(SHAPES).map(([k, [colour, kind]]) => ({ key: k, colour, kind, text: short(k), count: points?.filter((p) => p.label === k).length }));

  const tabs = (
    <fieldset className="tabs no-print">
      <legend className={inPlayer ? "sr-only" : undefined}>Colour by</legend>
      {[["cluster", "Cluster"], ["label", "My label"], ["dataset", "Dataset"]].map(([k, text]) => (
        <label key={k}><input type="radio" name={name} checked={by === k} onChange={() => { setBy(k); setPicked(null); }} />{text}</label>
      ))}
    </fieldset>
  );

  return (
    <div className="explorer">
      <Scrub left="Colour by">{tabs}</Scrub>
      <div className="explorer-top">
        {!inPlayer && tabs}
        <div className="zoom no-print">
          <button type="button" className="btn" aria-label="Zoom in" onClick={() => zoomTo(view.current.k * 1.5)}>+</button>
          <button type="button" className="btn" aria-label="Zoom out" disabled={zoom <= 1} onClick={() => zoomTo(view.current.k / 1.5)}>&minus;</button>
        </div>
      </div>
      <div className="explorer-body">
        <div className="explorer-map">
          <canvas ref={canvas} tabIndex={0} role="img" style={{ touchAction: zoom > 1 ? "none" : "pan-y" }}
            aria-label={`Map of 600 wrong maths steps coloured by ${by === "label" ? "my label" : by}. Use the arrow keys to move through the points.`}
            onPointerMove={move} onPointerDown={down} onPointerUp={up} onPointerCancel={() => { drag.current = null; }} onPointerLeave={() => { cross.current.hidden = true; }} onKeyDown={keys} />
          <span ref={cross} className="crosshair" hidden aria-hidden="true"><i /><i /><span ref={read} /></span>
        </div>
        <div className="explorer-side">
          <ul className="legend" title={cite("points")}>
            {groups.map((g) => <li key={g.key}><Key colour={g.colour} kind={g.kind} /><span>{g.text}</span><span className="mono">{g.count}</span>{g.more && <span className="legend-more">{g.more}</span>}</li>)}
            {by === "label" && <li><Key colour="rule" /><span>Not labelled</span><span className="mono">550</span></li>}
          </ul>
          <p className="explorer-score">
            {by === "cluster" ? <>Four clusters. Now switch to the dataset, then to my labels.</>
              : by === "dataset" ? <>Match with the clusters: <Claim source="clusters">{clusterAgreement.dataset}</Claim></>
                : <>Match with the clusters: <Claim source="clusters">{clusterAgreement.label}</Claim></>}
          </p>
          <div className="explorer-step no-print" aria-live="polite">
            {picked ? (
              <>
                <p className="mono small quiet">{DATASETS[picked.dataset]}, cluster {picked.cluster}{picked.label && `, ${picked.label}`}</p>
                <p><MathText dollars={picked.dataset === "math"}>{snippet(picked.text, picked.dataset === "math")}</MathText></p>
              </>
            ) : <p className="quiet">Point at a step to read it.</p>}
          </div>
        </div>
      </div>
      <details className="data">
        <summary>Table of the clusters</summary>
        <div className="scroll-x">
          <table className="plain" title={cite("points")}>
            <thead><tr><th scope="col">Cluster</th><th scope="col" className="num">Steps</th><th scope="col" className="num">GSM8K</th><th scope="col" className="num">MATH</th>{Object.keys(SHAPES).map((k) => <th scope="col" className="num" key={k}>{short(k)}</th>)}</tr></thead>
            <tbody>{mix.map((m) => <tr key={m.cluster}><th scope="row">{m.cluster}</th><td className="num">{m.steps}</td><td className="num">{m.gsm8k}</td><td className="num">{m.steps - m.gsm8k}</td>{Object.keys(SHAPES).map((k) => <td className="num" key={k}>{points?.filter((p) => p.cluster === m.cluster && p.label === k).length}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
