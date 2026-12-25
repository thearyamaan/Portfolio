"use client";

import katex from "katex";
import "katex/dist/katex.min.css";
import { Fragment, useMemo } from "react";
import { macros, parts } from "@/lib/math";

export default function MathText({ children, dollars }) {
  const list = useMemo(() => parts(children, dollars).map((p) => {
    if (!p.math) return p;
    try { return { ...p, html: katex.renderToString(p.math.trim(), { displayMode: p.block, throwOnError: true, strict: false, macros: { ...macros } }) }; }
    catch { return { text: p.math }; }
  }), [children, dollars]);
  return (
    <span className="math-text">
      {list.map((p, i) => p.html
        ? <span key={i} className={p.block ? "math-block" : undefined} dangerouslySetInnerHTML={{ __html: p.html }} />
        : <Fragment key={i}>{p.text.replace(/\\\$/g, "$").replace(/^\n+|\n+$/g, (s) => (s.length > 1 ? "\n" : " "))}</Fragment>)}
    </span>
  );
}
