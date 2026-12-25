"use client";

import { Command } from "cmdk";
import { useEffect, useRef } from "react";
import { contact, resumes, sections } from "@/data/profile";
import { useSite } from "./Site";

// Every word typed must start a word in the command, or in its keywords (which count for less).
function match(value, search, keywords = []) {
  const label = value.toLowerCase().split(/[^a-z0-9]+/), extra = keywords.join(" ").toLowerCase().split(/\s+/);
  const typed = search.toLowerCase().trim().split(/\s+/);
  let score = 0;
  for (const word of typed) {
    const at = label.findIndex((w) => w.startsWith(word));
    if (at >= 0) score += at === 0 ? 1 : 0.8;
    else if (extra.some((w) => w.startsWith(word))) score += 0.4;
    else return 0;
  }
  return score / typed.length;
}

// Wait for every figure before printing (four seconds at most)
async function printPage() {
  dispatchEvent(new Event("loadfigures"));
  for (let i = 0; i < 40 && document.querySelector(".holder"); i++) await new Promise((done) => setTimeout(done, 100));
  setTimeout(() => print(), 300);
}

const fire = (name, after = 0) => setTimeout(() => dispatchEvent(new Event(name)), after);

export default function Palette({ onClose }) {
  const { paper, dark, sound, setPaper, setDark, setSound, openPuzzle } = useSite();
  const box = useRef(null), input = useRef(null);

  useEffect(() => {
    const d = box.current;
    if (!d.open) d.showModal();
    // On a touch screen, leave the keyboard down so the whole menu is visible
    if (matchMedia("(hover: hover)").matches) input.current?.focus(); else d.focus();
    return () => d.close();
  }, []);

  const run = (action) => () => { onClose(); requestAnimationFrame(() => requestAnimationFrame(action)); };
  const go = (id, then) => run(() => {
    document.getElementById(id)?.scrollIntoView();
    history.replaceState(null, "", id === "top" ? location.pathname : `#${id}`);
    then?.();
  });
  const open = (href, download) => run(() => {
    const a = Object.assign(document.createElement("a"), { href });
    if (download) a.download = ""; else if (href.startsWith("http")) { a.target = "_blank"; a.rel = "noreferrer"; }
    a.click();
  });

  return (
    <dialog ref={box} className="dialog palette" aria-label="Menu" tabIndex={-1}
      onCancel={(e) => { e.preventDefault(); onClose(); }} onClick={(e) => { if (e.target === box.current) onClose(); }}>
      <Command label="Commands" loop filter={match}>
        <div className="palette-top">
          <Command.Input ref={input} placeholder="Type a command or a section" />
          <button type="button" className="text-btn" onClick={onClose}>Close</button>
        </div>
        <Command.List>
          <Command.Empty>Nothing matches. Try &ldquo;failure&rdquo; or &ldquo;CV&rdquo;.</Command.Empty>
          <Command.Group heading="Do">
            <Command.Item onSelect={go("fig-1", () => fire("simulate", 450))} keywords={["galton", "balls", "run", "drop"]}>Simulate an election</Command.Item>
            <Command.Item onSelect={go("fig-2")} keywords={["swing", "slider", "votes", "2027", "states"]}>Steer the forecast</Command.Item>
            <Command.Item onSelect={go("fig-5", () => fire("showfailure"))} keywords={["mistake", "quiz", "error", "wrong", "spot"]}>Show me a failure</Command.Item>
            <Command.Item onSelect={go("fig-7")} keywords={["ism", "micmac", "votes", "experts", "deepfake"]}>Change the consensus rule</Command.Item>
            <Command.Item onSelect={run(openPuzzle)} keywords={["monte", "monty", "hall", "probability", "game", "doors"]}>Try a puzzle</Command.Item>
          </Command.Group>
          <Command.Group heading="Go to">
            <Command.Item onSelect={go("top")} keywords={["home", "start"]}>Top of the page</Command.Item>
            {sections.map((s) => <Command.Item key={s.id} value={s.label} onSelect={go(s.id)}><span className="palette-n">§{s.n}</span>{s.label}</Command.Item>)}
          </Command.Group>
          <Command.Group heading="Take away">
            {resumes.map((r) => <Command.Item key={r.id} onSelect={open(r.file, true)} keywords={["resume", "pdf", ...r.keywords.split(" ")]}>Download CV: {r.label}</Command.Item>)}
            <Command.Item onSelect={open(`mailto:${contact.email}`)} keywords={["contact", "write", "mail"]}>Email me</Command.Item>
            <Command.Item onSelect={open(contact.github)} keywords={["code"]}>GitHub</Command.Item>
            <Command.Item onSelect={open(contact.linkedin)}>LinkedIn</Command.Item>
          </Command.Group>
          <Command.Group heading="View">
            <Command.Item onSelect={run(() => setPaper(!paper))} keywords={["latex", "academic", "typeset", "mode"]}>{paper ? "Leave paper mode" : "Paper mode"}</Command.Item>
            {!paper && <Command.Item onSelect={run(() => setDark(!dark))} keywords={["theme", "night", "light", "dark"]}>{dark ? "Light mode" : "Dark mode"}</Command.Item>}
            <Command.Item onSelect={run(() => setSound(!sound))} keywords={["audio", "tick", "mute"]}>{sound ? "Turn sound off" : "Turn sound on"}</Command.Item>
            <Command.Item onSelect={run(printPage)} keywords={["pdf", "save"]}>Print as a paper</Command.Item>
          </Command.Group>
        </Command.List>
      </Command>
    </dialog>
  );
}
