"use client";

import { useId, useLayoutEffect, useRef } from "react";
import { Close } from "./icons";

// The browser's own <dialog>: it traps focus, closes on Escape and returns focus after.
export default function Dialog({ kicker, title, onClose, children, wide }) {
  const el = useRef(null);
  const id = useId();
  useLayoutEffect(() => { // closes before it leaves the page, or the browser cannot give focus back
    const d = el.current;
    if (!d.open) d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog
      ref={el}
      className={`dialog ${wide ? "dialog-wide" : ""}`}
      aria-labelledby={id}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => { if (e.target === el.current) onClose(); }}
    >
      <div className="dialog-in">
        <div className="dialog-head">
          <div>{kicker && <p className="kicker kicker-red">{kicker}</p>}<h2 id={id}>{title}</h2></div>
          <button type="button" className="square" aria-label="Close" onClick={onClose}><Close size={16} /></button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
