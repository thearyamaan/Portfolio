"use client";

import { useId, useLayoutEffect, useRef } from "react";

// The browser's own <dialog>: it traps focus, closes on Escape and returns focus after.
export default function Dialog({ title, onClose, children, wide }) {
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
          <h2 id={id}>{title}</h2>
          <button type="button" className="text-btn" onClick={onClose}>Close</button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
