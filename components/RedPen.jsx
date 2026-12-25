"use client";

import { useEffect, useRef } from "react";

// A hand-drawn red mark that appears once, when the number scrolls into view.
export default function RedPen({ type = "circle", padding = 6, children }) {
  const el = useRef(null);
  useEffect(() => {
    let mark, gone = false;
    const seen = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      const [{ annotate }] = await Promise.all([import("rough-notation"), document.fonts.ready]);
      if (gone || !el.current) return;
      mark = annotate(el.current, {
        type, padding, color: "currentColor", strokeWidth: 2, iterations: 2, animationDuration: 700,
        animate: !matchMedia("(prefers-reduced-motion: reduce)").matches,
      });
      mark.show();
      window.dispatchEvent(new Event("penmark"));
    }, { threshold: 1, rootMargin: "0px 0px -12% 0px" });
    seen.observe(el.current);
    return () => { gone = true; seen.disconnect(); mark?.remove(); };
  }, [type, padding]);
  return <span className="pen"><span ref={el}>{children}</span></span>;
}
