"use client";

import { titles } from "@/data/titles";
import { progressOf } from "@/lib/progress";
import Claim from "../Claim";
import { useSite } from "../Site";

/** How far along something is, from its real dates. The browser fills it in, because the page is built earlier. */
export default function Progress({ id }) {
  const p = progressOf(titles[id].progress, useSite().now);
  return (
    <div className="progress">
      <span className="progress-line"><i style={{ width: `${100 * (p.share ?? 0)}%` }} /></span>
      <p>{p.share !== null && <><Claim source="dates">{Math.round(100 * p.share)}%</Claim> {"\u00b7"} </>}{p.label}</p>
    </div>
  );
}
