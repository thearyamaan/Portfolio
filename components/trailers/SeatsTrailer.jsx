"use client";

import { useEffect, useRef, useState } from "react";
import { Board } from "@/lib/board";
import { percent, reducedMotion } from "@/lib/css";
import { useTrailer } from "./useTrailer";

// The Galton board from the player, running by itself: one 2027 election after another.
export default function SeatsTrailer({ playing, caption = true, quick }) {
  const data = useTrailer();
  const [at, setAt] = useState(0);
  const [done, setDone] = useState(false);
  const canvas = useRef(null), board = useRef(null), on = useRef(playing);
  const state = data?.states[at % data.states.length];

  useEffect(() => {
    const b = (board.current = new Board(canvas.current, {
      dropTime: quick ? 2.6 : 4.6,
      onCount: (n, wins, finished) => setDone(finished),
      onLand: () => dispatchEvent(new Event("ballland")),
    }));
    b.resize();
    const size = new ResizeObserver(() => b.resize()), restyle = () => { b.resize(); b.restyle(); };
    size.observe(canvas.current);
    addEventListener("themechange", restyle);
    document.fonts.ready.then(restyle);
    return () => { size.disconnect(); removeEventListener("themechange", restyle); b.playing = false; };
  }, [quick]);

  useEffect(() => {
    if (!state) return;
    const totals = [];
    for (const [seats, count] of Object.entries(state.histogram)) for (let i = 0; i < count; i++) totals.push(+seats);
    setDone(false);
    board.current.set(Uint16Array.from(totals).sort(), state.seats, state.majority, "drop");
    if (!on.current) board.current.setVisible(false);
  }, [state]);

  useEffect(() => { on.current = playing; board.current.setVisible(playing); }, [playing]);
  useEffect(() => {
    if (!done || !playing || reducedMotion()) return;
    const t = setTimeout(() => setAt((i) => i + 1), 2400);
    return () => clearTimeout(t);
  }, [done, playing]);

  return (
    <div className="trailer trailer-seats" aria-hidden="true">
      <canvas ref={canvas} />
      {caption && state && <p className="trailer-note">{state.name} 2027: {state.party} majority in {percent(state.chance)} of {data.simulations.toLocaleString("en-IN")} simulations</p>}
    </div>
  );
}
