"use client";

import { poem } from "@/data/profile";
import { titles } from "@/data/titles";
import { curly } from "@/lib/text";
import { Info, Play } from "../icons";
import { useSite } from "../Site";
import Poster, { posterName } from "./Poster";

// A row with one title in it gets the whole width instead of a lonely poster
export default function Feature({ row }) {
  const { openTitle, playTitle, now } = useSite();
  const id = row.items[0], t = titles[id], last = poem.stanzas.at(-1).slice(-2);
  const open = (e) => openTitle(id, e.currentTarget.closest(".feature").querySelector(".poster"));
  return (
    <section className="shelf feature" id={row.id} aria-labelledby={`${row.id}-name`} style={{ "--tint": row.tint }}>
      <h2 id={`${row.id}-name`}>{row.name}</h2>
      <div className="rail feature-in">
        <button type="button" className="card-face" aria-haspopup="dialog" aria-label={posterName(id, now)} onClick={open}><Poster id={id} sizes="(max-width: 700px) 60vw, 330px" /></button>
        <div>
          {row.feature === "poem"
            ? <blockquote>{last.map((l) => <span key={l}>{curly(l)}</span>)}</blockquote>
            : <p className="feature-text">{t.synopsis}</p>}
          <p className="tags">{row.feature === "poem" ? poem.award : t.tags.join(" \u00b7 ")}</p>
          <div className="actions">
            {t.play && <button type="button" className="cta" onClick={() => playTitle(id)}><Play /> {t.playLabel}</button>}
            <button type="button" className="cta cta-2" onClick={open}><Info /> More info</button>
          </div>
        </div>
      </div>
    </section>
  );
}
