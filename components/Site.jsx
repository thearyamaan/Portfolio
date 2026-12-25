"use client";

import dynamic from "next/dynamic";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";

// Site-wide switches (paper, dark) and the two dialogs. Dialog code only loads when opened.
const ResumePicker = dynamic(() => import("./ResumePicker"), { ssr: false });
const Palette = dynamic(() => import("./Palette"), { ssr: false });

const SiteContext = createContext(null);
export const useSite = () => useContext(SiteContext);

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const save = (key, value) => { try { localStorage.setItem(key, value); } catch {} };

// Canvases read their colours from CSS, so they redraw when this fires.
const announce = () => window.dispatchEvent(new Event("themechange"));

export default function Site({ children }) {
  const [paper, setPaperState] = useState(false);
  const [dark, setDarkState] = useState(false);
  const [dialog, setDialog] = useState(null);
  const printing = useRef(false);

  useEffect(() => {
    const c = document.documentElement.classList;
    setPaperState(c.contains("paper"));
    setDarkState(c.contains("dark"));
  }, []);

  const setPaper = useCallback((on) => {
    const apply = () => {
      document.documentElement.classList.toggle("paper", on);
      flushSync(() => setPaperState(on));
      announce();
    };
    save("paper", on ? "on" : "off");
    if (document.startViewTransition && !reduced()) document.startViewTransition(apply);
    else apply();
  }, []);

  const setDark = useCallback((on) => {
    document.documentElement.classList.toggle("dark", on);
    setDarkState(on);
    save("dark-chosen", "yes");
    save("theme", on ? "dark" : "light");
    announce();
  }, []);

  // Printing always uses the paper layout, then puts things back.
  useEffect(() => {
    const before = () => {
      const c = document.documentElement.classList;
      if (c.contains("paper")) return;
      printing.current = true;
      c.add("paper");
      announce();
    };
    const after = () => {
      if (!printing.current) return;
      printing.current = false;
      document.documentElement.classList.remove("paper");
      announce();
    };
    addEventListener("beforeprint", before);
    addEventListener("afterprint", after);
    return () => { removeEventListener("beforeprint", before); removeEventListener("afterprint", after); };
  }, []);

  // Cmd+K or Ctrl+K opens the command palette from anywhere
  useEffect(() => {
    const key = (e) => {
      if (e.key.toLowerCase() !== "k" || !(e.metaKey || e.ctrlKey) || e.altKey || e.shiftKey) return;
      e.preventDefault();
      setDialog((d) => (d === "palette" ? null : "palette"));
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, []);

  const value = useMemo(
    () => ({ paper, dark, setPaper, setDark, openResumes: () => setDialog("resumes"), openPalette: () => setDialog("palette") }),
    [paper, dark, setPaper, setDark]
  );

  return (
    <SiteContext.Provider value={value}>
      {children}
      {dialog === "resumes" && <ResumePicker onClose={() => setDialog(null)} />}
      {dialog === "palette" && <Palette onClose={() => setDialog(null)} />}
    </SiteContext.Provider>
  );
}
