"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef } from "react";
import { resumes } from "@/data/profile";
import { titles } from "@/data/titles";
import Claim from "./Claim";
import Progress from "./home/Progress";
import { Close, Out, Play } from "./icons";
import Rich from "./Rich";
import { useSite } from "./Site";

/** Everything about one thing I have done: what it is, its scenes, how it was made and with whom */
export default function Detail({ id }) {
  const { closeTitle, photos } = useSite();
  const t = titles[id], box = useRef(null), inside = useRef(null);
  const cv = resumes.find((r) => r.id === t.cv);
  const photo = photos.includes(t.photo) && t.photo, second = t.second && photos.includes(t.second[0]) && t.second;
  const pair = photo && second, side = (photo && !pair) || t.stat || t.progress?.end;

  useLayoutEffect(() => {
    const d = box.current;
    if (!d.open) d.showModal();
    return () => d.close();
  }, []);
  useEffect(() => { box.current.scrollTop = 0; inside.current.focus({ preventScroll: true }); }, [id]);

  return (
    <dialog ref={box} className="detail" aria-labelledby="detail-name" onCancel={(e) => { e.preventDefault(); closeTitle(); }} onClick={(e) => { if (e.target === box.current) closeTitle(); }}>
      <div className="detail-in" ref={inside} tabIndex={-1}>
        <div className="detail-bar">
          <p aria-hidden="true">{t.name}</p>
          <button type="button" className="square" aria-label="Close" onClick={closeTitle}><Close size={16} /></button>
        </div>
        <div className="detail-body">
          <header className="detail-head" data-side={side ? "" : undefined}>
            <div>
              <p className="label">{t.meta.map((m, i) => <span key={m}>{i > 0 && " \u00b7 "}<Rich>{m}</Rich></span>)}</p>
              <h2 id="detail-name">{t.name}</h2>
              <p className="synopsis"><Rich>{t.synopsis}</Rich></p>
              <div className="actions">
                {t.play && <a className="cta cta-cream" href={`#${id}/${t.play}`}><Play size={14} /> {t.playLabel}</a>}
                {t.open && <a className="cta cta-cream" href={t.open[1]} target="_blank" rel="noreferrer">{t.open[0]} <Out size={14} /></a>}
                <a className="cta" href={cv.file} download>{cv.label} r&eacute;sum&eacute; <span aria-hidden="true">{"\u2193"}</span></a>
              </div>
            </div>
            {side && (
              <div className="detail-side">
                {photo && !pair && <span className="detail-photo" data-wide={t.wide || undefined}><Image src={`/photos/${photo}`} alt={t.alt ?? ""} fill sizes="(max-width: 760px) 92vw, 380px" style={{ objectPosition: t.focus ?? "left top" }} /></span>}
                {t.progress?.end ? <Progress id={id} /> : t.stat && <div className="detail-stat"><b>{t.stat[2] ? <Claim source={t.stat[2]}>{t.stat[0]}</Claim> : t.stat[0]}</b><p>{t.stat[1]}</p></div>}
              </div>
            )}
          </header>

          {pair && (
            <div className="detail-pair">
              {[[photo, t.alt], second].map(([file, alt, caption]) => (
                <figure key={file}><Image src={`/photos/${file}`} alt={alt} width={1200} height={1600} sizes="(max-width: 760px) 92vw, 440px" />{caption && <figcaption>{caption}</figcaption>}</figure>
              ))}
            </div>
          )}

          {t.scenes && (
            <section aria-labelledby="scenes">
              <h3 id="scenes" className="label">Scenes</h3>
              <ol className="scene-list">
                {t.scenes.map((s, i) => (
                  <li key={s.scene} data-fail={s.fail || undefined}>
                    <span aria-hidden="true">{i + 1}</span>
                    <div>
                      <h4><a href={`#${id}/${s.scene}`}>{s.name}</a></h4>
                      <p><Rich>{s.text}</Rich></p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {t.behind && (
            <section aria-labelledby="behind">
              <h3 id="behind" className="label">Behind the scenes</h3>
              <dl className="behind">{t.behind.map(([k, v]) => <div key={k}><dt>{k}</dt><dd><Rich>{v}</Rich></dd></div>)}</dl>
            </section>
          )}

          {(t.cast || t.links) && (
            <section aria-labelledby="crew">
              <h3 id="crew" className="label">{t.cast ? "Cast and crew" : "Links"}</h3>
              {t.cast && <dl className="crew">{t.cast.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
              {t.links && <p className="links">{t.links.map(([label, href]) => <a key={href} className="link" href={href} target="_blank" rel="noreferrer">{label}</a>)}</p>}
              {t.linksNote && <p className="small correction"><Rich>{t.linksNote}</Rich></p>}
            </section>
          )}

          <section aria-labelledby="related">
            <h3 id="related" className="label">Related</h3>
            <ul className="also">{t.more.map((m) => <li key={m}><h4><a href={`#${m}`}>{titles[m].name}</a></h4><p className="label">{titles[m].tags.slice(0, 2).join(" \u00b7 ")}</p></li>)}</ul>
          </section>
        </div>
      </div>
    </dialog>
  );
}
