"use client";

import { useEffect, useRef } from "react";
import { profiles } from "@/data/titles";
import { useSite } from "../Site";
import Avatar from "./Avatar";

// The first screen of a visit. It is in the page from the start and shown by a class on <html>,
// so it never flashes in late. The choices are real links, so they work before React wakes up.
export default function Gate() {
  const { gate, profile, chooseProfile } = useSite();
  const box = useRef(null), before = useRef(null);

  useEffect(() => {
    const app = document.getElementById("app");
    if (!gate) return;
    before.current = document.activeElement;
    app.inert = true;
    box.current.querySelector("a")?.focus({ preventScroll: true, focusVisible: false });
    const key = (e) => { if (e.key === "Escape") { e.preventDefault(); chooseProfile(undefined); } };
    addEventListener("keydown", key);
    return () => {
      app.inert = false;
      removeEventListener("keydown", key);
      if (before.current?.isConnected && before.current !== document.body) before.current.focus({ preventScroll: true });
    };
  }, [gate, chooseProfile]);

  const pick = (id) => (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return; // let people open the tailored link in a new tab
    e.preventDefault();
    chooseProfile(id);
  };

  return (
    <div id="gate" ref={box} role="dialog" aria-modal="true" aria-labelledby="gate-title">
      <p className="logo" aria-hidden="true">AU</p>
      <h2 id="gate-title">Who&rsquo;s here?</h2>
      <ul>
        {profiles.map((p) => (
          <li key={p.id}>
            <a href={`/?for=${p.id}`} onClick={pick(p.id)} aria-current={profile === p.id ? "true" : undefined}>
              <Avatar id={p.id} size={200} />
              <span>{p.name}</span>
            </a>
          </li>
        ))}
      </ul>
      <a className="gate-skip" href="/?for=anyone" onClick={pick(undefined)}>Just browsing</a>
    </div>
  );
}
