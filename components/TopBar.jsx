"use client";

import { useEffect, useState } from "react";
import { reels } from "@/data/home";
import { Search } from "./icons";
import { useSite } from "./Site";

export default function TopBar() {
  const { openPalette, openResumes } = useSite();
  const [keys, setKeys] = useState("Ctrl K");
  useEffect(() => { if (/Mac|iPhone|iPad/.test(navigator.platform)) setKeys("\u2318K"); }, []);
  return (
    <header className="topbar">
      <a className="skip" href="#research">Skip to the work</a>
      <a className="topbar-name" href="#top" aria-label="A. Upadhyay, top of the page">A. Upadhyay</a>
      <nav aria-label="Sections">{reels.map((r) => <a key={r.id} href={`#${r.id}`}>{r.name}</a>)}</nav>
      <button type="button" className="topbar-search" onClick={openPalette} aria-haspopup="dialog" aria-label="Search"><Search size={17} /><span>Search</span> <kbd aria-hidden="true">{keys}</kbd></button>
      <button type="button" className="topbar-cv" onClick={openResumes} aria-haspopup="dialog">R&eacute;sum&eacute;</button>
    </header>
  );
}
