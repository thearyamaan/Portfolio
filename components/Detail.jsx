"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef } from "react";
import art from "@/data/art.json";
import { resumes } from "@/data/profile";
import { titles } from "@/data/titles";
import { progressOf } from "@/lib/progress";
import Claim from "./Claim";
import Poster, { posterName, usePhoto } from "./home/Poster";
import Wordmark from "./home/Wordmark";
import { Close, Down, Out, Play } from "./icons";
import Rich from "./Rich";
import { useSite } from "./Site";
import Trailer from "./trailers";

/** The big page a poster grows into: trailer, synopsis, episodes, how it was made, who made it */
export default function Detail({ id, under }) {
  const { closeTitle, openTitle, playTitle, now, covered, over, photos } = useSite();
  const t = titles[id], { bg, ink } = art[t.art], photo = usePhoto(id), box = useRef(null);
  const cv = resumes.find((r) => r.id === t.cv), p = progressOf(t.progress, now);
  const second = t.second && photos.includes(t.second[0]) ? t.second : null;

  useLayoutEffect(() => {
    const d = box.current;
    if (!d.open) d.showModal();
    d.querySelector(".detail-in").focus({ preventScroll: true });
    return () => d.close();
  }, []);
  useEffect(() => { box.current.scrollTop = 0; box.current.querySelector(".detail-in").focus({ preventScroll: true }); }, [id]);

  return (
    <dialog ref={box} className="detail" aria-labelledby="detail-name" onCancel={(e) => { e.preventDefault(); closeTitle(); }} onClick={(e) => { if (e.target === box.current) closeTitle(); }}>
      <div className="detail-in" tabIndex={-1}>
        <button type="button" className="round detail-close" aria-label="Close" onClick={closeTitle}><Close /></button>
        <header className="detail-hero" data-kind={t.trailer ? "live" : photo ? "photo" : "art"} data-ink={t.trailer ? "light" : ink} style={t.trailer ? undefined : { backgroundColor: bg }}>
          <div className="detail-media" key={id}>
            {t.trailer ? <Trailer name={t.trailer} playing={!under && !over && covered === "title"} caption={false} quick />
              : photo ? <Image src={photo} alt={t.shot ? `Screenshot of ${t.name}` : ""} fill sizes="(max-width: 760px) 100vw, 560px" style={{ objectPosition: t.shot ? "left top" : t.focus }} />
                : <img src={`/posters/${t.art}.svg`} alt="" />}
          </div>
          <div className="detail-title">
            <Wordmark mark={t.mark} width={100} most={t.mark.length > 2 ? 27 : 32} as="h2" label={t.name} className={`mark-${id}`} />
            <div className="actions">
              {t.play && <button type="button" className="cta" onClick={() => playTitle(id)}><Play /> {t.playLabel}</button>}
              {t.open && <a className="cta" href={t.open[1]} target="_blank" rel="noreferrer"><Play /> {t.open[0]}</a>}
              {cv && <a className="cta cta-2" href={cv.file} download aria-label={`Download the ${cv.label} CV`}><Down /> {cv.label} CV</a>}
            </div>
          </div>
        </header>

        <div className="detail-body">
          <p className="meta" id="detail-name"><span className="sr-only">{t.name}. </span>{t.meta.map((m, i) => <span key={m}>{i > 0 && " \u00b7 "}<Rich>{m}</Rich></span>)}</p>
          <div className="detail-top" data-alone={!t.stat && !second && p?.share == null ? "" : undefined}>
            <p className="synopsis"><Rich>{t.synopsis}</Rich></p>
            {p?.share != null ? (
              <div className="detail-stat"><b><Claim source="dates">{Math.round(100 * p.share)}%</Claim></b><span className="bar-track"><i style={{ width: `${100 * p.share}%` }} /></span><p>{p.label}</p></div>
            ) : t.stat && (
              <div className="detail-stat"><b>{t.stat[2] ? <Claim source={t.stat[2]}>{t.stat[0]}</Claim> : t.stat[0]}</b><p>{t.stat[1]}</p></div>
            )}
            {second && <figure className="detail-second"><Image src={`/photos/${second[0]}`} alt={second[1]} width={1199} height={1600} sizes="(max-width: 760px) 100vw, 360px" /><figcaption>{second[2]}</figcaption></figure>}
          </div>

          {t.episodes && (
            <section aria-labelledby="episodes">
              <h3 id="episodes">Episodes</h3>
              <ol className="episodes">
                {t.episodes.map((e, i) => (
                  <li key={e.scene} data-fail={e.fail || undefined}>
                    <button type="button" onClick={() => playTitle(id, e.scene)} aria-label={`Play episode ${i + 1}: ${e.name}`}>
                      <span className="thumb"><img src={`/posters/episode-${e.scene}.svg`} alt="" width="320" height="180" /><i><Play size={18} /></i></span>
                      <span className="episode-name"><span className="mono">{i + 1}</span> {e.name}</span>
                    </button>
                    <p><Rich>{e.text}</Rich></p>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {t.behind && (
            <section aria-labelledby="behind">
              <h3 id="behind">Behind the scenes</h3>
              <dl className="behind">{t.behind.map(([k, v]) => <div key={k}><dt>{k}</dt><dd><Rich>{v}</Rich></dd></div>)}</dl>
            </section>
          )}

          {(t.cast || t.links) && (
            <section aria-labelledby="cast">
              <h3 id="cast">{t.cast ? "Cast and crew" : "Links"}</h3>
              {t.cast && <dl className="cast">{t.cast.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
              {t.links && <p className="detail-links">{t.links.map(([label, href]) => <a key={href} href={href} target="_blank" rel="noreferrer">{label} <Out size={15} /></a>)}</p>}
            </section>
          )}

          <section aria-labelledby="more">
            <h3 id="more">More like this</h3>
            <ul className="more">
              {t.more.map((m) => (
                <li key={m}><button type="button" className="card-face" aria-label={posterName(m, now)} onClick={(e) => openTitle(m, e.currentTarget.querySelector(".poster"))}><Poster id={m} sizes="(max-width: 700px) 30vw, 200px" /></button></li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </dialog>
  );
}
