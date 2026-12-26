"use client";

import { useId, useState } from "react";
import { poem } from "@/data/profile";
import { curly } from "@/lib/text";
import { Left, Right } from "../icons";
import Range from "../Range";
import Scrub from "./Scrub";

// The poem, one stanza at a time
export default function PoemReader() {
  const [at, setAt] = useState(0);
  const id = useId(), n = poem.stanzas.length;
  const turn = (d) => setAt((a) => Math.max(0, Math.min(n - 1, a + d)));
  return (
    <div className="reader">
      <Scrub htmlFor={id} left={<>Stanza <b>{at + 1} of {n}</b></>} right="alèy 2026, 1st place">
        <Range id={id} min={1} max={n} step={1} value={at + 1} onChange={(e) => setAt(+e.target.value - 1)} aria-valuetext={`Stanza ${at + 1} of ${n}`} />
      </Scrub>
      <button type="button" className="square" aria-label="Previous stanza" disabled={at === 0} onClick={() => turn(-1)}><Left /></button>
      <div className="reader-page" aria-live="polite">
        <p key={at} className="reader-stanza">{poem.stanzas[at].map((l) => <span key={l}>{curly(l)}</span>)}</p>
        {at === n - 1 && <p className="reader-award"><b>1st place</b> {poem.award.replace(/^1st place, /, "")}</p>}
      </div>
      <button type="button" className="square" aria-label="Next stanza" disabled={at === n - 1} onClick={() => turn(1)}><Right /></button>
    </div>
  );
}
