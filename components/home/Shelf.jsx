"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { titles } from "@/data/titles";
import { reducedMotion } from "@/lib/css";
import { progressOf } from "@/lib/progress";
import { Left, Right } from "../icons";
import { useSite } from "../Site";
import Peek from "./Peek";
import Poster, { posterName } from "./Poster";

const GROW = 1.4, WAIT = 500;

/** One row of posters: swipe it, drag it, use the arrows at its ends, or the arrow keys */
export default function Shelf({ row }) {
  const { now, openTitle, covered } = useSite();
  const rail = useRef(null), wrap = useRef(null), drag = useRef(null), wait = useRef(null), glide = useRef(0);
  const [active, setActive] = useState(0); // the one card in the tab order
  const [ends, setEnds] = useState({ back: false, on: false });
  const [peek, setPeek] = useState(null);
  const List = row.ranked ? "ol" : "ul";

  const measure = useCallback(() => {
    const r = rail.current;
    const next = { back: r.scrollLeft > 4, on: r.scrollLeft < r.scrollWidth - r.clientWidth - 4 };
    setEnds((e) => (e.back === next.back && e.on === next.on ? e : next));
  }, []);
  useEffect(() => {
    const o = new ResizeObserver(measure);
    o.observe(rail.current);
    return () => { o.disconnect(); clearTimeout(wait.current); cancelAnimationFrame(glide.current); };
  }, [measure]);
  useEffect(() => { if (covered) { clearTimeout(wait.current); setPeek(null); } }, [covered]);

  /* The arrows move by almost a full screen of posters */
  const page = (dir) => { setPeek(null); rail.current.scrollBy({ left: dir * rail.current.clientWidth * 0.82, behavior: reducedMotion() ? "instant" : "smooth" }); };

  /* Dragging with the mouse, with some momentum after letting go. Touch screens do this themselves. */
  const down = (e) => { cancelAnimationFrame(glide.current); if (e.pointerType === "mouse" && e.button === 0) drag.current = { x: e.clientX, from: rail.current.scrollLeft, last: e.clientX, at: e.timeStamp, v: 0 }; };
  const move = (e) => {
    const d = drag.current;
    if (!d) return;
    if (!d.moved && Math.abs(e.clientX - d.x) < 6) return;
    if (!d.moved) { d.moved = true; clearTimeout(wait.current); setPeek(null); rail.current.setPointerCapture(e.pointerId); rail.current.dataset.dragging = ""; }
    const dt = Math.max(1, e.timeStamp - d.at);
    d.v = 0.7 * d.v + 0.3 * ((d.last - e.clientX) / dt);
    d.last = e.clientX; d.at = e.timeStamp;
    rail.current.scrollLeft = d.from + d.x - e.clientX;
  };
  const up = (e) => {
    const d = drag.current;
    if (!d) return;
    if (!d.moved) { drag.current = null; return; }
    setTimeout(() => { drag.current = null; }); // so the click that follows a drag opens nothing
    delete rail.current.dataset.dragging;
    let v = e.timeStamp - d.at > 80 || reducedMotion() ? 0 : d.v, last = performance.now();
    const run = (t) => {
      const dt = Math.min(32, t - last); last = t;
      rail.current.scrollLeft += v * dt;
      v *= Math.exp(-dt / 320);
      if (Math.abs(v) > 0.02) glide.current = requestAnimationFrame(run);
    };
    if (v) glide.current = requestAnimationFrame(run);
  };

  /* Rest the mouse on a poster for half a second and it grows */
  const enter = (id) => (e) => {
    if (e.pointerType !== "mouse" || !matchMedia("(hover: hover)").matches) return;
    const card = e.currentTarget;
    clearTimeout(wait.current);
    wait.current = setTimeout(() => {
      if (drag.current?.moved || !card.isConnected) return;
      const c = card.getBoundingClientRect(), w = wrap.current.getBoundingClientRect();
      const width = Math.round(Math.max(290, Math.min(row.big ? 400 : 330, c.width * GROW))), mid = c.left + c.width / 2;
      const left = Math.max(12, Math.min(document.documentElement.clientWidth - width - 12, mid - width / 2));
      setPeek({ id, width, left: left - w.left, top: c.top - w.top + c.height / 2, origin: `${Math.round(((mid - left) / width) * 100)}% 50%` });
    }, WAIT);
  };
  const leave = () => clearTimeout(wait.current);

  const focusCard = (i) => {
    const cards = rail.current.querySelectorAll(".card-face"), el = cards[Math.max(0, Math.min(cards.length - 1, i))];
    el?.focus({ preventScroll: true });
    el?.scrollIntoView({ block: "nearest", inline: "center", behavior: reducedMotion() ? "instant" : "smooth" });
  };
  const keys = (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const to = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: row.items.length - 1 }[e.key];
    if (to !== undefined) { e.preventDefault(); setPeek(null); focusCard(to); return; }
    const dir = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (!dir) return;
    const rails = [...document.querySelectorAll("#app .rail")], next = rails[rails.indexOf(rail.current) + dir];
    if (!next) return;
    e.preventDefault();
    const cards = next.querySelectorAll(".card-face"), here = e.target.getBoundingClientRect().left;
    const near = [...cards].reduce((a, b) => (Math.abs(b.getBoundingClientRect().left - here) < Math.abs(a.getBoundingClientRect().left - here) ? b : a));
    near.focus({ preventScroll: true });
    near.scrollIntoView({ block: "center", inline: "nearest", behavior: reducedMotion() ? "instant" : "smooth" });
  };

  return (
    <section className="shelf" id={row.id} data-kind={row.big ? "big" : row.ranked ? "ranked" : undefined} data-peeking={peek ? "" : undefined} aria-labelledby={`${row.id}-name`} style={{ "--tint": row.tint }}>
      <h2 id={`${row.id}-name`}>{row.name}</h2>
      <div className="rail-wrap" ref={wrap} onPointerLeave={() => { leave(); setPeek(null); }}>
        <List className="rail" ref={rail} onScroll={() => { measure(); if (peek) setPeek(null); }} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={keys}>
          {row.items.map((id, i) => {
            const t = titles[id], p = row.progress ? progressOf(t.progress, now) : null;
            return (
              <li key={id} className="card">
                {row.ranked && <span className="numeral" aria-hidden="true">{i + 1}</span>}
                <button type="button" className="card-face" tabIndex={i === active ? 0 : -1} onFocus={() => setActive(i)} aria-haspopup="dialog"
                  aria-label={`${posterName(id, now)}${p ? `. ${p.label}` : ""}`}
                  onPointerEnter={enter(id)} onPointerLeave={leave} onClick={(e) => { if (!drag.current?.moved) { clearTimeout(wait.current); openTitle(id, e.currentTarget.querySelector(".poster")); } }}>
                  <Poster id={id} sizes={row.big ? "(max-width: 700px) 56vw, 330px" : undefined} />
                </button>
                {p && (
                  <div className="watching" aria-hidden="true">
                    {p.share !== null && <span className="bar-track"><i style={{ width: `${100 * p.share}%` }} /></span>}
                    <span>{p.label}</span>
                  </div>
                )}
              </li>
            );
          })}
        </List>
        <button type="button" className="rail-arrow back" tabIndex={-1} aria-hidden="true" hidden={!ends.back} onClick={() => page(-1)}><Left size={30} /></button>
        <button type="button" className="rail-arrow on" tabIndex={-1} aria-hidden="true" hidden={!ends.on} onClick={() => page(1)}><Right size={30} /></button>
        {peek && <Peek key={peek.id} id={peek.id} spot={peek} onClose={() => setPeek(null)} />}
      </div>
    </section>
  );
}
