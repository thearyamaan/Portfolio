"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Board } from "@/lib/board";
import { cite } from "@/data/sources";
import { percent } from "@/lib/css";
import { load } from "@/lib/data";
import { runElection } from "@/lib/election";
import Claim from "../Claim";
import Scrub, { useInPlayer } from "../player/Scrub";
import Range from "../Range";

const signed = (v) => (v > 0 ? `+${v}` : v < 0 ? `\u2212${-v}` : "0");

export default function Galton() {
  const [data, setData] = useState(null);
  const [code, setCode] = useState("UP");
  const [party, setParty] = useState(null);
  const [swing, setSwing] = useState(0);
  const [result, setResult] = useState(null); // { code, swing, parties }
  const [settled, setSettled] = useState(false);
  const canvas = useRef(null), board = useRef(null), drawn = useRef({}), counter = useRef(null), tip = useRef(null);
  const slider = useId(), inPlayer = useInPlayer();

  const state = data?.states.find((s) => s.code === code);
  const shown = party ?? state?.government;

  useEffect(() => {
    let last = 0;
    board.current = new Board(canvas.current, {
      onCount: (n, wins, done) => {
        const now = performance.now();
        if (!done && now - last < 90) return;
        last = now;
        if (counter.current) counter.current.textContent = `${wins.toLocaleString("en-IN")} of ${n.toLocaleString("en-IN")}`;
        setSettled(done);
      },
      onLand: () => dispatchEvent(new Event("ballland")),
    });
    const b = board.current;
    b.resize();
    const size = new ResizeObserver(() => b.resize());
    size.observe(canvas.current);
    const seen = new IntersectionObserver(([e]) => b.setVisible(e.isIntersecting));
    seen.observe(canvas.current);
    const restyle = () => { b.resize(); b.restyle(); };
    addEventListener("themechange", restyle);
    const settle = () => { if (b.totals) b.finish(); }; // never print balls in mid-air
    addEventListener("beforeprint", settle);
    const again = () => drawn.current.redrop?.();
    addEventListener("simulate", again);
    load("forecast").then(setData);
    document.fonts.ready.then(restyle);
    return () => { size.disconnect(); seen.disconnect(); removeEventListener("themechange", restyle); removeEventListener("beforeprint", settle); removeEventListener("simulate", again); b.playing = false; };
  }, []);

  useEffect(() => {
    if (state) runElection("hero", state, swing, (parties) => setResult({ code, swing, parties }));
  }, [state, swing, code]);

  // New state or party: drop the balls. New swing: the pile slides over.
  useEffect(() => {
    if (!result || result.code !== code || !state) return;
    const key = `${code} ${shown}`;
    const how = drawn.current.key === key ? "morph" : "drop";
    drawn.current.key = key;
    board.current.set(result.parties[shown].totals, state.seats, state.majority, how);
    drawn.current.redrop = () => board.current.set(result.parties[shown].totals, state.seats, state.majority, "drop");
  }, [result, shown, code, state]);

  const now = result?.code === code ? result.parties[shown] : null;
  const point = (e) => {
    const box = canvas.current.getBoundingClientRect();
    const bin = board.current.totals && board.current.look(e.clientX - box.left);
    if (!bin) return;
    const t = tip.current;
    t.textContent = `${bin.low === bin.high ? bin.low : `${bin.low}\u2013${bin.high}`} seats: ${bin.count.toLocaleString("en-IN")} of 4,000`;
    t.hidden = false;
    t.style.left = `${Math.max(80, Math.min(box.width - 80, bin.x))}px`;
  };
  const leave = () => { board.current.look(null); tip.current.hidden = true; };

  const range = state && (
    <Range id={slider} from={0} min={-10} max={10} step={0.5} value={swing} onChange={(e) => setSwing(+e.target.value)}
      aria-valuetext={`${Math.abs(swing)} points to ${swing < 0 ? state.opposition : state.government}`} />
  );
  return (
    <div className="galton">
      {state && <Scrub htmlFor={slider} left={<>Swing <b>{signed(swing)} {Math.abs(swing) === 1 ? "point" : "points"}</b></>} right={swing === 0 ? `${state.opposition} or ${state.government}` : `to ${swing < 0 ? state.opposition : state.government}`}>{range}</Scrub>}
      <div className="galton-top">
        <fieldset className="tabs no-print">
          <legend className="sr-only">State</legend>
          {(data?.states ?? []).map((s) => (
            <label key={s.code}><input type="radio" name={`${slider}-state`} checked={s.code === code} onChange={() => { setCode(s.code); setParty(null); setSwing(0); }} />{s.name}</label>
          ))}
        </fieldset>
        <p className="galton-read" title={cite(swing ? "live" : "sims")} aria-live={settled ? "polite" : "off"}>
          {now ? (
            <>
              <strong>{percent(now.p_win)}</strong>
              <span>{shown} majority in <Claim source={swing ? "live" : "sims"}><span ref={counter} /></Claim></span>
            </>
          ) : <span>Loading the simulations</span>}
        </p>
      </div>
      <div className="galton-board">
        <canvas ref={canvas} onPointerMove={point} onPointerDown={point} onPointerLeave={leave} role="img"
          aria-label={now ? `Pile of 4,000 simulated elections in ${state.name}. ${shown} wins ${now.expected} seats on average, and between ${now.low80} and ${now.high80} in 80% of them. ${state.majority} seats make a majority, which happens ${percent(now.p_win)} of the time.` : "Loading"} />
        <span ref={tip} className="tip" hidden />
      </div>
      {state && (
        <div className="galton-controls no-print">
          {!inPlayer && <div className="swing">
            <label htmlFor={slider}>Swing <output className="mono">{signed(swing)} {Math.abs(swing) === 1 ? "point" : "points"}</output></label>
            <div className="swing-line">
              <span>to {state.opposition}</span>
              {range}
              <span>to {state.government}</span>
            </div>
          </div>}
          <label className="picker">Count seats for{" "}
            <select value={shown} onChange={(e) => setParty(e.target.value)}>{state.parties.map((p) => <option key={p}>{p}</option>)}</select>
          </label>
          <button type="button" className="btn" onClick={() => { if (settled) drawn.current.redrop?.(); else board.current.finish(); }}>{settled ? "Drop them again" : "Skip to the end"}</button>
        </div>
      )}
      {now && (
        <details className="data">
          <summary>Table of this forecast</summary>
          <div className="scroll-x">
            <table className="plain" title={cite(swing ? "live" : "sims")}>
              <thead><tr><th scope="col">{state.name}</th><th scope="col" className="num">Expected seats</th><th scope="col" className="num">80% range</th><th scope="col" className="num">Majority</th></tr></thead>
              <tbody>{state.parties.map((p) => <tr key={p}><th scope="row">{p}</th><td className="num">{result.parties[p].expected}</td><td className="num">{result.parties[p].low80} to {result.parties[p].high80}</td><td className="num">{percent(result.parties[p].p_win)}</td></tr>)}</tbody>
            </table>
          </div>
        </details>
      )}
    </div>
  );
}
