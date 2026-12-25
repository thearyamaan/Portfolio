"use client";

import { useId, useState } from "react";

// A margin note. Always open beside the text; under 1024px it opens with a tap.
export default function Note({ title, children }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="note" data-open={open || undefined}>
      <p className="note-title">{title}</p>
      <button type="button" className="note-tab" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>{title}</button>
      <div id={id} className="note-body">{children}</div>
    </div>
  );
}
