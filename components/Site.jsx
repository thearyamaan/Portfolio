"use client";

import dynamic from "next/dynamic";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { profiles } from "@/data/titles";
import { reducedMotion } from "@/lib/css";
import Gate from "./home/Gate";
import { part, useTitles } from "./useTitles";

// Site-wide state: paper mode, sound and the menus. Everything big loads only when it is opened.
const ResumePicker = dynamic(() => import("./ResumePicker"), { ssr: false });
const Palette = dynamic(() => import("./Palette"), { ssr: false });
const Puzzle = dynamic(() => import("./Puzzle"), { ssr: false });
const loadPaper = () => import("./PaperDoc");

const SiteContext = createContext(null);
export const useSite = () => useContext(SiteContext);

const save = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
// Canvases read their colours from CSS, so they redraw when this fires.
const announce = () => window.dispatchEvent(new Event("themechange"));

export default function Site({ children, paperData, photos }) {
  const [paper, setPaperState] = useState(false);
  const [Doc, setDoc] = useState(null); // the paper version, once loaded
  const [sound, setSoundState] = useState(false);
  const [dialog, setDialog] = useState(null);
  const [gate, setGateState] = useState(false);
  const [profile, setProfile] = useState(null); // who is watching: an id from data/titles.js, or null
  const [ready, setReady] = useState(false);
  const [now, setNow] = useState(null); // today, for progress bars and "New". Unknown while the page is built.
  const { view, openTitle, playTitle, switchScene, closeTitle } = useTitles();
  const printing = useRef(false), docReady = useRef(false);

  const needDoc = useCallback(async () => {
    const m = await loadPaper();
    flushSync(() => setDoc(() => m.default));
    docReady.current = true;
  }, []);

  const setPaper = useCallback(async (on) => {
    if (on) await needDoc();
    const apply = () => {
      document.documentElement.classList.toggle("paper", on);
      flushSync(() => setPaperState(on));
      announce();
      scrollTo({ top: 0, behavior: "instant" });
    };
    save("paper", on ? "on" : "off");
    if (document.startViewTransition && !reducedMotion()) document.startViewTransition(apply);
    else apply();
  }, [needDoc]);

  useEffect(() => {
    if (document.documentElement.classList.contains("paper")) { setPaperState(true); needDoc(); }
  }, [needDoc]);

  // The profile gate. The script in app/layout.jsx has already decided whether to show it.
  const setGate = useCallback((on) => { document.documentElement.classList.toggle("gate", on); setGateState(on); }, []);
  useEffect(() => {
    let id;
    try { id = sessionStorage.getItem("for"); } catch {}
    if (profiles.some((p) => p.id === id)) setProfile(id);
    setGateState(document.documentElement.classList.contains("gate"));
    setNow(Date.now());
    setReady(true);
  }, []);
  /** An id picks that profile and puts it in the address, ready to share. No id keeps things as they are. */
  const chooseProfile = useCallback((id) => {
    try { if (id || !sessionStorage.getItem("for")) sessionStorage.setItem("for", id ?? "anyone"); } catch {}
    if (id) {
      setProfile(id);
      history.replaceState(history.state, "", `/?for=${id}`);
      scrollTo({ top: 0, behavior: "instant" });
    }
    setGate(false);
  }, [setGate]);

  // Off on every visit: browsers only allow sound after a click anyway
  const setSound = useCallback(async (on) => {
    const s = await import("@/lib/sound");
    if (on) s.soundOn(); else s.soundOff();
    setSoundState(on);
  }, []);

  // Printing always uses the paper version. On a computer it is fetched quietly once someone has
  // used the page for a while, because the print command cannot wait for a download.
  useEffect(() => {
    if (!matchMedia("(hover: hover)").matches) return;
    let timer;
    const warm = () => {
      stop();
      timer = setTimeout(() => (window.requestIdleCallback ?? setTimeout)(async () => { await needDoc(); setTimeout(() => dispatchEvent(new Event("loadfigures")), 1500); }), 6000);
    };
    const first = ["scroll", "pointerdown", "keydown"], stop = () => first.forEach((e) => removeEventListener(e, warm));
    first.forEach((e) => addEventListener(e, warm, { passive: true }));
    return () => { stop(); clearTimeout(timer); };
  }, [needDoc]);
  useEffect(() => {
    const before = () => {
      const c = document.documentElement.classList;
      if (c.contains("paper") || !docReady.current) return;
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

  // The hidden puzzle: type "monte" anywhere outside a text box
  useEffect(() => {
    let typed = "";
    const key = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.key.length !== 1) return;
      if (e.target.closest?.("select, textarea, [contenteditable], input:not([type=range], [type=radio]), dialog")) { typed = ""; return; }
      typed = (typed + e.key.toLowerCase()).slice(-5);
      if (typed === "monte") { typed = ""; setDialog("puzzle"); }
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, []);

  const value = useMemo(
    () => ({ paper, sound, gate, profile, ready, now, photos, chooseProfile, openGate: () => setGate(true), covered: gate || paper || (view ? "title" : !!dialog), over: !!dialog, paperData, openTitle, playTitle, switchScene, closeTitle, setPaper, setSound, openPuzzle: () => setDialog("puzzle"), openResumes: () => setDialog("resumes"), openPalette: () => setDialog("palette") }),
    [paper, sound, gate, dialog, view, profile, ready, now, photos, paperData, openTitle, playTitle, switchScene, closeTitle, chooseProfile, setGate, setPaper, setSound]
  );

  const Detail = part("detail"), Player = part("player");
  return (
    <SiteContext.Provider value={value}>
      <Gate />
      <div id="app">{children}</div>
      {Doc && <Doc {...paperData} />}
      {view && Detail && (!view.scene || view.under) && <Detail id={view.id} under={!!view.scene} />}
      {view?.scene && Player && <Player id={view.id} scene={view.scene} />}
      {dialog === "resumes" && <ResumePicker onClose={() => setDialog(null)} />}
      {dialog === "puzzle" && <Puzzle onClose={() => setDialog(null)} />}
      {dialog === "palette" && <Palette onClose={() => setDialog(null)} />}
    </SiteContext.Provider>
  );
}
