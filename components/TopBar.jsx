"use client";

import { useEffect, useState } from "react";
import { useSite } from "./Site";

const links = [["originals", "Originals"], ["built", "Built"], ["leading", "Leading"], ["poetry", "Poetry"], ["credits", "Contact"]];

export default function TopBar() {
  const { openPalette, openResumes } = useSite();
  const [keys, setKeys] = useState("Ctrl K");
  const [solid, setSolid] = useState(false);

  useEffect(() => { if (/Mac|iPhone|iPad/.test(navigator.platform)) setKeys("\u2318K"); }, []);
  useEffect(() => {
    const check = () => setSolid(scrollY > 40);
    check();
    addEventListener("scroll", check, { passive: true });
    return () => removeEventListener("scroll", check);
  }, []);

  return (
    <header className="bar" data-solid={solid || undefined}>
      <a className="logo" href="#top" aria-label="AU, Aryamaan Upadhyay: top of the page">AU</a>
      <nav aria-label="Rows">{links.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
      <div className="bar-tools">
        <button type="button" className="bar-btn" onClick={openPalette} aria-haspopup="dialog">Search <kbd aria-hidden="true">{keys}</kbd></button>
        <button type="button" className="bar-btn" onClick={openResumes} aria-haspopup="dialog">CV</button>
      </div>
    </header>
  );
}
