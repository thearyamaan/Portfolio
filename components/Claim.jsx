"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { sourceNumber, sources } from "@/data/sources";

// A number with its source. Hover, focus or tap opens the source next to it (a sheet on small
// screens). In paper mode the source becomes a numbered reference instead.
let closeOpen = null; // only one source is open at a time
const useSync = typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function Claim({ source, children }) {
  const s = sources[source];
  if (!s) throw new Error(`Claim: no source called "${source}" in data/sources.js`);
  const text = [children].flat().filter((c) => typeof c !== "object").join(""); // empty when a figure fills the number in itself
  const [open, setOpen] = useState(false);
  const pinned = useRef(false);
  const timer = useRef(null);
  const root = useRef(null), note = useRef(null);
  const id = useId();

  const close = useRef(() => { clearTimeout(timer.current); pinned.current = false; setOpen(false); }).current;
  const show = () => {
    clearTimeout(timer.current);
    if (closeOpen !== close) closeOpen?.();
    closeOpen = close;
    setOpen(true);
  };
  const hoverable = () => matchMedia("(hover: hover) and (min-width: 761px)").matches;
  const enter = () => { if (!hoverable()) return; clearTimeout(timer.current); timer.current = setTimeout(show, open ? 0 : 120); };
  const leave = () => { if (pinned.current || !hoverable()) return; clearTimeout(timer.current); timer.current = setTimeout(close, 350); };

  // The note sits in the browser's top layer, so no dialog or scrolling row can cut it off
  useSync(() => {
    if (!open) return;
    const n = note.current, c = root.current.getBoundingClientRect();
    n.showPopover?.();
    if (innerWidth <= 760) return;
    const below = c.bottom + 8, above = c.top - n.offsetHeight - 8;
    n.style.left = `${Math.max(12, Math.min(innerWidth - n.offsetWidth - 12, c.left))}px`;
    n.style.top = `${below + n.offsetHeight > innerHeight - 12 && above > 12 ? above : below}px`;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    // Escape closes the note only, not the page or player underneath it
    const key = (e) => { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); } };
    const away = (e) => { if (!root.current?.contains(e.target)) close(); };
    const scrolled = (e) => { if (innerWidth > 760 && !note.current?.contains(e.target)) close(); };
    addEventListener("keydown", key, true);
    addEventListener("pointerdown", away);
    addEventListener("scroll", scrolled, { capture: true, passive: true });
    return () => { removeEventListener("keydown", key, true); removeEventListener("pointerdown", away); removeEventListener("scroll", scrolled, { capture: true }); };
  }, [open, close]);
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <span ref={root} className="claim" data-open={open || undefined} onMouseEnter={enter} onMouseLeave={leave}>
      <button
        type="button"
        className="claim-num"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        aria-label={text ? `${text} (show source)` : undefined}
        onClick={() => { if (open && pinned.current) close(); else { show(); pinned.current = true; } }}
      >
        {children}
      </button>
      <span className="cite paper-only"><a href={`#ref-${source}`}>[{sourceNumber[source]}]</a></span>
      {open && (
        <span ref={note} id={id} role="note" className="claim-note" popover="manual">
          <b>{s.title}</b>
          {s.text}{" "}
          {s.href && <a href={s.href} target="_blank" rel="noreferrer">{s.link}</a>}
          <button type="button" className="claim-close text-btn" onClick={close}>Close</button>
        </span>
      )}
    </span>
  );
}
