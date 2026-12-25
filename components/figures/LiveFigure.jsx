"use client";

import { useEffect, useRef, useState } from "react";

// Interactive figures load when they come near the screen, a few seconds after the reader first
// scrolls or presses something, or at once in paper mode, so a printed page has every figure.
// Until then the reader gets a short description.
const loaders = {
  galton: () => import("./Galton"),
  steer: () => import("./Steer"),
  quiz: () => import("./Quiz"),
  explorer: () => import("./Explorer"),
  consensus: () => import("./Consensus"),
};

export default function LiveFigure({ name, minHeight, describe, ...props }) {
  const box = useRef(null);
  const [Loaded, setLoaded] = useState(null);

  useEffect(() => {
    const load = loaders[name];
    if (!load) return;
    let gone = false;
    let started = false;
    const start = () => { if (started) return; started = true; stop(); load().then((m) => { if (!gone) setLoaded(() => m.default); }); };
    const seen = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) start(); }, { rootMargin: "900px 0px" });
    const onTheme = () => { if (document.documentElement.classList.contains("paper")) start(); };
    let timer;
    const first = ["scroll", "pointerdown", "keydown"];
    const warm = () => {
      first.forEach((e) => removeEventListener(e, warm));
      timer = setTimeout(() => (window.requestIdleCallback ?? setTimeout)(() => { if (!gone) start(); }), 1500);
    };
    const stop = () => {
      seen.disconnect(); clearTimeout(timer);
      removeEventListener("themechange", onTheme); removeEventListener("loadfigures", start);
      first.forEach((e) => removeEventListener(e, warm));
    };
    seen.observe(box.current);
    addEventListener("themechange", onTheme);
    addEventListener("loadfigures", start);
    first.forEach((e) => addEventListener(e, warm, { passive: true }));
    onTheme();
    return () => { gone = true; stop(); };
  }, [name]);

  if (Loaded) return <Loaded {...props} />;
  return <div ref={box} className="holder" style={{ minHeight }}><p>{describe}</p></div>;
}
