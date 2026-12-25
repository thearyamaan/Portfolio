"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { titles } from "@/data/titles";
import { Back, List, Out, SoundOff, SoundOn } from "../icons";
import Rich from "../Rich";
import { useSite } from "../Site";
import { scenes } from "./scenes";
import { ScrubSlot } from "./Scrub";

/** Everything a title can play: the thing Play opens, then its episodes */
export function playlist(t) {
  const list = (t.episodes ?? []).map((e, i) => ({ ...e, n: i + 1 }));
  return !t.play || list.some((e) => e.scene === t.play) ? list : [{ scene: t.play, name: t.playLabel }, ...list];
}

// Full screen, like a video: back arrow, the figure, a scrubber along the bottom, episodes at the side
export default function Player({ id, scene }) {
  const { closeTitle, switchScene, sound, setSound } = useSite();
  const t = titles[id], list = playlist(t), now = list.find((e) => e.scene === scene) ?? list[0], { View, lead, note, source, plain } = scenes[now.scene];
  const box = useRef(null), stage = useRef(null);
  const [slot, setSlot] = useState(null);
  const [panel, setPanel] = useState(false);

  useLayoutEffect(() => {
    const d = box.current;
    if (!d.open) d.showModal();
    d.querySelector(".player-stage").focus({ preventScroll: true });
    setPanel(list.length > 1 && innerWidth >= 1280);
    return () => d.close();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { stage.current.scrollTop = 0; if (!box.current.contains(document.activeElement) || document.activeElement === box.current) stage.current.focus({ preventScroll: true }); }, [now.scene]);

  const jump = (s) => { switchScene(s); if (innerWidth < 1000) setPanel(false); };
  // Left and right work the scrubber from anywhere in the player
  const keys = (e) => {
    const dir = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!dir || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.target.closest("input, select, textarea, canvas")) return;
    const range = slot?.querySelector("input[type=range]");
    if (range) { e.preventDefault(); range.focus(); return; }
    const next = list[list.indexOf(now) + dir];
    if (next && !slot?.childElementCount) { e.preventDefault(); switchScene(next.scene); }
  };

  return (
    <dialog ref={box} className="player" aria-label={`${t.name}: ${now.name}`} onKeyDown={keys} onCancel={(e) => { e.preventDefault(); if (panel && innerWidth < 1000) setPanel(false); else closeTitle(); }}>
      <header className="player-top">
        <button type="button" className="player-back" aria-label="Back" onClick={closeTitle}><Back size={26} /></button>
        <p><b>{t.name}</b> {t.name !== now.name && <span>{now.n ? `${now.n}. ` : ""}{now.name}</span>}</p>
        <button type="button" className="round" aria-pressed={sound} aria-label="Sound" title={sound ? "Sound is on" : "Sound is off"} onClick={() => setSound(!sound)}>{sound ? <SoundOn /> : <SoundOff />}</button>
        {list.length > 1 && <button type="button" className="bar-btn player-list" aria-expanded={panel} onClick={() => setPanel(!panel)}><List /> <span>Episodes</span></button>}
      </header>
      <div className="player-main">
        <div className="player-stage" ref={stage} tabIndex={-1}>
          <div className="player-scene figure" key={now.scene} data-scene={now.scene}>
            {!plain && <h2>{now.name}</h2>}
            {lead && <p className="player-lead"><Rich>{lead}</Rich></p>}
            <ScrubSlot value={slot}><View /></ScrubSlot>
            {note && <p className="player-note"><Rich>{note}</Rich></p>}
            {source && <p className="player-note"><a href={source[1]} target="_blank" rel="noreferrer">{source[0]} <Out size={13} /></a></p>}
          </div>
        </div>
        {panel && (
          <nav className="player-panel" aria-label="Episodes">
            <ol>
              {list.map((e) => (
                <li key={e.scene}>
                  <button type="button" aria-current={e === now ? "true" : undefined} onClick={() => jump(e.scene)}>
                    <span className="thumb"><img src={`/posters/episode-${e.scene}.svg`} alt="" width="320" height="180" /></span>
                    <span>{e.n && <span className="mono">{e.n} </span>}{e.name}</span>
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        )}
      </div>
      <footer className="player-foot">
        <div className="scrub-slot" ref={setSlot} />
        {list.length > 1 && (
          <div className="chapters" role="group" aria-label="Episodes">
            {list.map((e) => <button key={e.scene} type="button" aria-current={e === now ? "true" : undefined} onClick={() => jump(e.scene)}><i /><span>{e.n ? `${e.n}. ` : ""}{e.name}</span></button>)}
          </div>
        )}
      </footer>
    </dialog>
  );
}
