"use client";

import { useEffect, useState } from "react";
import { sections } from "@/data/profile";
import { useSite } from "./Site";

export default function TopBar() {
  const { paper, dark, setPaper, setDark } = useSite();
  const [current, setCurrent] = useState(null);

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => setCurrent((c) => (e.isIntersecting ? e.target.id : c === e.target.id ? null : c))),
      { rootMargin: "-30% 0px -65% 0px" }
    );
    sections.forEach((s) => { const el = document.getElementById(s.id); if (el) seen.observe(el); });
    return () => seen.disconnect();
  }, []);

  return (
    <header className="bar">
      <div className="wrap">
        <a href="#top">A. Upadhyay</a>
        <nav aria-label="Sections">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} aria-current={current === s.id ? "true" : undefined}>§{s.n} {s.label}</a>
          ))}
        </nav>
        <div className="tools">
          <button type="button" className="tool" aria-pressed={paper} onClick={() => setPaper(!paper)} title="Re-typeset the page as an academic paper">Paper</button>
          <button type="button" className="tool" aria-pressed={dark} onClick={() => setDark(!dark)} title="Lab at night" disabled={paper}>Dark</button>
        </div>
      </div>
    </header>
  );
}
