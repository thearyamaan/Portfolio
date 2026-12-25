import Image from "next/image";
import art from "@/data/art.json";
import { titles } from "@/data/titles";
import { isNew } from "@/lib/progress";
import { useSite } from "../Site";
import Wordmark from "./Wordmark";

/** The photo a title may use, if the file is really there */
export function usePhoto(id) {
  const { photos } = useSite(), t = titles[id];
  return t.photo && photos.includes(t.photo) ? `/photos/${t.photo}` : null;
}

// A 2:3 poster: a drawing (or a photo over a block of the drawing's colour), the title on top,
// a little grain, and a faint tint of the row it sits in.
export default function Poster({ id, sizes = "(max-width: 700px) 42vw, 240px", badge = true }) {
  const t = titles[id], { bg, ink } = art[t.art], photo = usePhoto(id), { now } = useSite();
  const note = t.badge ?? (isNew(t.isNew, now) ? "New" : null);
  const pictured = photo && !t.shot;
  return (
    <span className="poster" data-id={id} data-ink={ink} data-photo={pictured || undefined} style={{ backgroundColor: bg }}>
      {pictured
        ? <span className="poster-photo"><Image src={photo} alt="" fill sizes={sizes} draggable={false} style={{ objectPosition: t.focus }} /></span>
        : <img className="poster-art" src={`/posters/${t.art}.svg`} alt="" width="400" height="600" loading="lazy" decoding="async" draggable={false} />}
      <Wordmark mark={t.mark} most={t.mark.length > 2 ? 25 : 34} />
      {badge && note && <span className="badge" data-new={note === "New" || undefined}>{note}</span>}
    </span>
  );
}
