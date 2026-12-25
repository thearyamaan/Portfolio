"use client";

import { useEffect, useRef, useState } from "react";

// Interactive figures load when they come near the screen, or at once when paper mode is on
// (so a printed page has every figure). Until then the reader gets a short description.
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
    const start = () => { stop(); load().then((m) => { if (!gone) setLoaded(() => m.default); }); };
    const seen = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) start(); }, { rootMargin: "900px 0px" });
    const onTheme = () => { if (document.documentElement.classList.contains("paper")) start(); };
    const stop = () => { seen.disconnect(); removeEventListener("themechange", onTheme); };
    seen.observe(box.current);
    addEventListener("themechange", onTheme);
    onTheme();
    return () => { gone = true; stop(); };
  }, [name]);

  if (Loaded) return <Loaded {...props} />;
  return <div ref={box} className="holder" style={{ minHeight }}><p>{describe}</p></div>;
}
