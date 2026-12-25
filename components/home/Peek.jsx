"use client";

import Image from "next/image";
import { useState } from "react";
import art from "@/data/art.json";
import { resumes } from "@/data/profile";
import { titles } from "@/data/titles";
import { Down, Info, Play } from "../icons";
import Claim from "../Claim";
import Trailer from "../trailers";
import { usePhoto } from "./Poster";
import { useSite } from "../Site";

// The bigger card that grows out of a poster when the mouse rests on it
export default function Peek({ id, spot, onClose }) {
  const t = titles[id], photo = usePhoto(id), { openTitle, playTitle } = useSite();
  const [note, setNote] = useState(null);
  const cv = resumes.find((r) => r.id === t.cv);
  const tip = (text) => ({ onMouseEnter: () => setNote(text), onMouseLeave: () => setNote(null), onFocus: () => setNote(text), onBlur: () => setNote(null) });
  return (
    <div className="peek" role="group" aria-label={t.name} style={{ left: spot.left, top: spot.top, width: spot.width, transformOrigin: spot.origin }} onPointerLeave={onClose}>
      <button type="button" className="peek-media" tabIndex={-1} aria-label={`More about ${t.name}`} style={{ backgroundColor: art[t.art].bg }} onClick={(e) => openTitle(id, e.currentTarget)}>
        {t.trailer ? <Trailer name={t.trailer} playing caption={false} quick />
          : photo ? <Image className="pan" src={photo} alt="" fill sizes="360px" style={{ objectPosition: t.shot ? "top" : t.focus }} />
            : <img className="pan" src={`/posters/${t.art}.svg`} alt="" />}
      </button>
      <div className="peek-in">
        <div className="peek-buttons">
          {t.play && <button type="button" className="round round-play" aria-label={`Play: ${t.playLabel}`} {...tip(t.playLabel)} onClick={() => playTitle(id)}><Play /></button>}
          {t.open && <a className="round round-play" href={t.open[1]} target="_blank" rel="noreferrer" aria-label={`${t.open[0]} (new tab)`} {...tip(t.open[0])}><Play /></a>}
          <button type="button" className="round" aria-label="More info" {...tip("More info")} onClick={(e) => openTitle(id, e.currentTarget.closest(".peek").querySelector(".peek-media"))}><Info /></button>
          {cv && <a className="round" href={cv.file} download aria-label={`Download the ${cv.label} CV`} {...tip(`${cv.label} CV`)}><Down /></a>}
          <span className="peek-note" aria-hidden="true">{note}</span>
        </div>
        <p className="peek-name">{t.name}</p>
        {t.stat && <p className="peek-stat"><b>{t.stat[2] ? <Claim source={t.stat[2]}>{t.stat[0]}</Claim> : t.stat[0]}</b> {t.stat[1]}</p>}
        <p className="tags">{t.tags.join(" \u00b7 ")}</p>
      </div>
    </div>
  );
}
