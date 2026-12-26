"use client";

import { Command } from "cmdk";
import { useLayoutEffect, useRef } from "react";
import { contact, resumes } from "@/data/profile";
import { profiles, rows, titles } from "@/data/titles";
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

// Things to play, with the words people might type for them
const plays = [
  ["Steer the forecast", "690-seats", "steer", "swing slider votes 2027 election states"],
  ["Simulate an election", "690-seats", "model", "galton board balls run drop"],
  ["See the 2017 miss", "690-seats", "miss", "failure wrong uttar pradesh"],
  ["Show me a failure", "the-failure-files", "quiz", "spot the mistake quiz error wrong step"],
  ["Explore the map of 600 steps", "the-failure-files", "map", "latent space umap clusters hidden states"],
  ["Move the consensus", "who-governs-deepfakes", "consensus", "ism micmac votes experts slider"],
  ["Read the poem", "a-latitude-of-labour", "poem", "poetry latitude labour writing"],
  ["Try a puzzle", "monte", "doors", "monty hall probability game doors"],
];

export default function Palette({ onClose }) {
  const { sound, profile, setPaper, setSound, openTitle, playTitle, chooseProfile, closeTitle } = useSite();
  const box = useRef(null), input = useRef(null);

  useLayoutEffect(() => {
    const d = box.current;
    if (!d.open) d.showModal();
    // On a touch screen, leave the keyboard down so the whole menu is visible
    if (matchMedia("(hover: hover)").matches) input.current?.focus(); else d.focus();
    return () => d.close();
  }, []);

  const run = (action) => () => { onClose(); requestAnimationFrame(() => requestAnimationFrame(action)); };
  const go = (id) => run(() => { closeTitle(); setTimeout(() => document.getElementById(id)?.scrollIntoView(), 60); });
  const open = (href, download) => run(() => {
    const a = Object.assign(document.createElement("a"), { href });
    if (download) a.download = ""; else if (href.startsWith("http")) { a.target = "_blank"; a.rel = "noreferrer"; }
    a.click();
  });

  return (
    <dialog ref={box} className="dialog palette" aria-label="Search" tabIndex={-1}
      onCancel={(e) => { e.preventDefault(); onClose(); }} onClick={(e) => { if (e.target === box.current) onClose(); }}>
      <Command label="Commands" loop filter={match}>
        <div className="palette-top">
          <Command.Input ref={input} placeholder="Search titles, or type a command" />
          <button type="button" className="text-btn" onClick={onClose}>Close</button>
        </div>
        <Command.List>
          <Command.Empty>Nothing matches. Try &ldquo;failure&rdquo; or &ldquo;CV&rdquo;.</Command.Empty>
          <Command.Group heading="Play">
            {plays.map(([name, id, scene, words]) => <Command.Item key={scene} onSelect={run(() => playTitle(id, scene))} keywords={words.split(" ")}>{name}</Command.Item>)}
          </Command.Group>
          <Command.Group heading="Titles">
            {Object.entries(titles).filter(([, x]) => !x.hidden).map(([id, x]) => <Command.Item key={id} onSelect={run(() => openTitle(id))} keywords={x.tags.join(" ").split(" ")}>{x.name}</Command.Item>)}
          </Command.Group>
          <Command.Group heading="Go to">
            {rows.map((r) => <Command.Item key={r.id} onSelect={go(r.id)} keywords={["row"]}>{r.name}</Command.Item>)}
            <Command.Item onSelect={go("credits")} keywords={["contact", "email", "end"]}>Credits and contact</Command.Item>
          </Command.Group>
          <Command.Group heading="Watch as">
            {profiles.filter((p) => p.id !== profile).map((p) => <Command.Item key={p.id} value={`Watch as ${p.name}`} onSelect={run(() => { closeTitle(); setTimeout(() => chooseProfile(p.id), 60); })} keywords={["profile", "switch"]}>{p.name}</Command.Item>)}
          </Command.Group>
          <Command.Group heading="Take away">
            {resumes.map((r) => <Command.Item key={r.id} onSelect={open(r.file, true)} keywords={["resume", "pdf", ...r.keywords.split(" ")]}>Download CV: {r.label}</Command.Item>)}
            <Command.Item onSelect={open(`mailto:${contact.email}`)} keywords={["contact", "write", "mail"]}>Email me</Command.Item>
            <Command.Item onSelect={open(contact.github)} keywords={["code"]}>GitHub</Command.Item>
            <Command.Item onSelect={open(contact.linkedin)}>LinkedIn</Command.Item>
            <Command.Item onSelect={open(contact.blog)} keywords={["blog", "substack", "posts", "writing", "newsletter"]}>The Residual, my blog</Command.Item>
          </Command.Group>
          <Command.Group heading="View">
            <Command.Item onSelect={run(() => setPaper(true))} keywords={["latex", "academic", "print", "pdf"]}>Paper mode: the whole site as a CV</Command.Item>
            <Command.Item onSelect={run(() => setSound(!sound))} keywords={["audio", "tick", "mute"]}>{sound ? "Turn sound off" : "Turn sound on"}</Command.Item>
          </Command.Group>
        </Command.List>
      </Command>
    </dialog>
  );
}
