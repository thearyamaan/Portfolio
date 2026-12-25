"use client";

import { useEffect, useRef, useState } from "react";
import { featured, profiles, titles } from "@/data/titles";
import { reducedMotion } from "@/lib/css";
import { Info, Pause, Play, SoundOff, SoundOn } from "../icons";
import Rich from "../Rich";
import { useSite } from "../Site";
import Trailer from "../trailers";
import Wordmark from "./Wordmark";

const HOLD = 8000;

// The top of the home screen: three titles taking turns, each with its live figure running behind it.
export default function Billboard() {
  const { profile, ready, covered, sound, setSound, openTitle, playTitle } = useSite();
  const [at, setAt] = useState(0);
  const [seen, setSeen] = useState([]); // trailers that have been on once stay loaded
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false); // someone is reading or using the buttons
  const [visible, setVisible] = useState(true);
  const [calm, setCalm] = useState(true); // reduced motion: no turns, still pictures
  const box = useRef(null);
  const running = ready && visible && !covered && !paused;

  useEffect(() => {
    setCalm(reducedMotion());
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => { // start on the title that suits who is watching
    if (!ready) return;
    setAt(Math.max(0, featured.indexOf(profiles.find((p) => p.id === profile)?.billboard)));
    document.documentElement.classList.remove("wait");
  }, [profile, ready]);
  useEffect(() => {
    if (!running) return;
    // The first trailer waits until the page has settled, so it never slows the first look
    const t = setTimeout(() => setSeen((s) => (s.includes(at) ? s : [...s, at])), seen.length ? 0 : 250);
    return () => clearTimeout(t);
  }, [running, at, seen.length]);
  useEffect(() => {
    if (!running || held || calm) return;
    const t = setTimeout(() => setAt((i) => (i + 1) % featured.length), HOLD);
    return () => clearTimeout(t);
  }, [running, held, calm, at]);

  return (
    <section className="billboard" ref={box} aria-roledescription="carousel" aria-label="Featured originals">
      <h1 className="billboard-by">Aryamaan Upadhyay <span>presents</span></h1>
      {featured.map((id, i) => {
        const t = titles[id], now = i === at;
        return (
          <article key={id} className="slide" data-now={now || undefined} aria-hidden={now ? undefined : true} ref={(el) => { if (el) el.inert = !now; }} aria-label={t.name}>
            {seen.includes(i) && <Trailer name={t.trailer} playing={now && running} />}
            <div className="slide-in" onPointerEnter={(e) => { if (e.pointerType === "mouse") setHeld(true); }} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
              <Wordmark mark={t.mark} width={100} most={t.mark.length > 2 ? 25 : 33} as="h2" label={t.name} className={`mark-${id}`} />
              <p className="tags">{t.tags.join(" \u00b7 ")}</p>
              <p className="slide-line"><Rich>{t.line}</Rich></p>
              <div className="actions">
                <button type="button" className="cta" onClick={() => playTitle(id)}><Play /> Play <span>{t.playLabel}</span></button>
                <button type="button" className="cta cta-2" onClick={(e) => openTitle(id, e.currentTarget)}><Info /> More info</button>
              </div>
            </div>
          </article>
        );
      })}
      <div className="billboard-foot">
        <div className="dots">
          {featured.map((id, i) => (
            <button key={id} type="button" aria-label={`Show ${titles[id].name}`} aria-current={i === at ? "true" : undefined} onClick={() => setAt(i)}>
              <i key={i === at ? `${at}` : "idle"} data-run={(i === at && running && !held && !calm) || undefined} style={{ "--hold": `${HOLD}ms` }} />
            </button>
          ))}
          {!calm && <button type="button" className="round" aria-label={paused ? "Resume the billboard" : "Pause the billboard"} onClick={() => setPaused(!paused)}>{paused ? <Play size={16} /> : <Pause size={16} />}</button>}
        </div>
        <button type="button" className="round" aria-pressed={sound} aria-label="Sound" title={sound ? "Sound is on" : "Sound is off"} onClick={() => setSound(!sound)}>{sound ? <SoundOn /> : <SoundOff />}</button>
      </div>
    </section>
  );
}
