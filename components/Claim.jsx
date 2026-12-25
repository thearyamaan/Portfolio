"use client";

import { useEffect, useId, useRef, useState } from "react";
import { sourceNumber, sources } from "@/data/sources";

// A number with its source. Hover, focus or tap opens the source in the margin (a sheet on
// small screens). In paper mode the source becomes a numbered reference instead.
let closeOpen = null; // only one source is open at a time

export default function Claim({ source, children }) {
  const s = sources[source];
  if (!s) throw new Error(`Claim: no source called "${source}" in data/sources.js`);
  const [open, setOpen] = useState(false);
  const [top, setTop] = useState(0);
  const pinned = useRef(false);
  const timer = useRef(null);
  const root = useRef(null);
  const id = useId();

  const close = useRef(() => { clearTimeout(timer.current); pinned.current = false; setOpen(false); }).current;

  const show = () => {
    clearTimeout(timer.current);
    if (closeOpen !== close) closeOpen?.();
    closeOpen = close;
    const row = root.current.closest(".row");
    if (row) {
      const r = row.getBoundingClientRect(), c = root.current.getBoundingClientRect();
      const under = c.right > r.left + r.width * 0.75; // a number in the margin column: open below it, not over it
      setTop(Math.max(0, (under ? c.bottom + 6 : c.top - 4) - r.top));
    }
    setOpen(true);
  };
  const hoverable = () => matchMedia("(hover: hover) and (min-width: 1024px)").matches;
  const enter = () => { if (!hoverable()) return; clearTimeout(timer.current); timer.current = setTimeout(show, open ? 0 : 90); };
  const leave = () => { if (pinned.current || !hoverable()) return; clearTimeout(timer.current); timer.current = setTimeout(close, 450); };

  useEffect(() => {
    if (!open) return;
    const key = (e) => { if (e.key === "Escape") { close(); } };
    const away = (e) => { if (!root.current?.contains(e.target)) close(); };
    addEventListener("keydown", key);
    addEventListener("pointerdown", away);
    return () => { removeEventListener("keydown", key); removeEventListener("pointerdown", away); };
  }, [open, close]);
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <span ref={root} className="claim" data-open={open || undefined} onMouseEnter={enter} onMouseLeave={leave}>
      <button
        type="button"
        className="claim-num"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        aria-label={`${typeof children === "string" || typeof children === "number" ? children : ""} (show source)`.trim()}
        onClick={() => { if (open && pinned.current) close(); else { show(); pinned.current = true; } }}
      >
        {children}
      </button>
      <span className="cite paper-only"><a href={`#ref-${source}`}>[{sourceNumber[source]}]</a></span>
      {open && (
        <span id={id} role="note" className="claim-note" style={{ top }}>
          <b>{s.title}</b>
          {s.text}{" "}
          {s.href && <a href={s.href} target="_blank" rel="noreferrer">{s.link}</a>}
          <button type="button" className="claim-close text-btn" onClick={close}>Close</button>
        </span>
      )}
    </span>
  );
}
