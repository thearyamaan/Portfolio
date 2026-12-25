"use client";

import { sections } from "@/data/profile";
import { PaperHead, References } from "./PaperParts";
import Contact from "./sections/Contact";
import Failure from "./sections/Failure";
import Forecasting from "./sections/Forecasting";
import Governance from "./sections/Governance";
import Hero from "./sections/Hero";
import Work from "./sections/Work";
import Writing from "./sections/Writing";
import { useSite } from "./Site";

// Wait for every figure before printing (four seconds at most)
export async function printPaper() {
  dispatchEvent(new Event("loadfigures"));
  for (let i = 0; i < 40 && document.querySelector("#paper .holder"); i++) await new Promise((done) => setTimeout(done, 100));
  setTimeout(() => print(), 300);
}

// The whole portfolio as one typeset paper. It loads on its own, only when someone wants it.
export default function PaperDoc({ summary, miss, mix }) {
  const { setPaper } = useSite();
  return (
    <div id="paper">
      <header className="paper-bar">
        <div className="wrap">
          <button type="button" onClick={() => setPaper(false)}>Back to the screen</button>
          <button type="button" onClick={printPaper}>Print or save as PDF</button>
          <nav aria-label="Sections">{sections.map((s) => <a key={s.id} href={`#${s.id}`}>{s.n} {s.label}</a>)}</nav>
        </div>
      </header>
      <main>
        <PaperHead summary={summary} />
        <Hero />
        <Forecasting summary={summary} miss={miss} />
        <Failure mix={mix} />
        <Governance />
        <Work />
        <Writing />
        <Contact />
        <References />
      </main>
    </div>
  );
}
