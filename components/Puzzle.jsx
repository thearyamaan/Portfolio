"use client";

import { useEffect, useRef, useState } from "react";
import { puzzles } from "@/data/puzzles";
import { reducedMotion } from "@/lib/css";
import { hostOpens, newPrize, playMany } from "@/lib/monty";
import Dialog from "./Dialog";

const W = 560, H = 230, PAD = { l: 38, r: 136, t: 12, b: 26 };
const share = (won, games) => `${((100 * won) / games).toFixed(1)}%`;

function Doors() {
  const [game, setGame] = useState({ prize: newPrize() });
  const [score, setScore] = useState({ stay: [0, 0], change: [0, 0] });
  const { prize, mine, opened, final } = game, done = final !== undefined;

  const choose = (d) => {
    if (mine === undefined) return setGame({ prize, mine: d, opened: hostOpens(prize, d) });
    if (done || d === opened) return;
    const how = d === mine ? "stay" : "change";
    setGame({ ...game, final: d });
    setScore((s) => ({ ...s, [how]: [s[how][0] + (d === prize), s[how][1] + 1] }));
  };
  const say = mine === undefined ? "Pick a door."
    : !done ? `You picked door ${mine + 1}. The host opened door ${opened + 1}, and it is empty. Tap a closed door to stay or switch.`
      : `You ${final === mine ? "stayed" : "switched"} and ${final === prize ? "won" : "lost"}. The prize was behind door ${prize + 1}.`;

  return (
    <div className="doors">
      <div className="doors-row">
        {[0, 1, 2].map((d) => {
          const open = d === opened || done;
          return (
            <button key={d} type="button" className="door" data-open={open || undefined} data-mine={(done ? d === final : d === mine) || undefined} disabled={done || d === opened} onClick={() => choose(d)}
              aria-label={`Door ${d + 1}${open ? (d === prize ? ", the prize" : ", empty") : d === mine ? ", your pick" : ""}`}>
              {open ? (d === prize ? <i className="prize" /> : <span className="quiet">empty</span>) : d + 1}
            </button>
          );
        })}
        <div className="doors-say">
          <p aria-live="polite">{say}</p>
          {done && <button type="button" className="btn" onClick={() => setGame({ prize: newPrize() })}>Play again</button>}
          {score.stay[1] + score.change[1] > 0 && <p className="mono small quiet">Stayed: won {score.stay[0]} of {score.stay[1]}. Switched: won {score.change[0]} of {score.change[1]}.</p>}
        </div>
      </div>
    </div>
  );
}

function Simulator() {
  const [runs, setRuns] = useState([]); // win rates after each batch of games
  const [busy, setBusy] = useState(false);
  const tally = useRef({ games: 0, stay: 0, change: 0 }), frame = useRef(0);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const go = () => {
    const goal = tally.current.games + 1000;
    const note = () => { const t = { ...tally.current }; setRuns((r) => [...r, t]); };
    if (reducedMotion()) { while (tally.current.games < goal) { playMany(10, tally.current); note(); } return; }
    setBusy(true);
    const step = () => {
      playMany(10, tally.current); note();
      if (tally.current.games < goal) frame.current = requestAnimationFrame(step); else setBusy(false);
    };
    step();
  };

  const last = runs.at(-1), most = Math.max(1000, last?.games ?? 0);
  const x = (g) => PAD.l + (g / most) * (W - PAD.l - PAD.r), y = (p) => H - PAD.b - p * (H - PAD.t - PAD.b);
  const line = (key) => runs.map((r, i) => `${i ? "L" : "M"}${x(r.games).toFixed(1)} ${y(r[key] / r.games).toFixed(1)}`).join("");
  return (
    <div className="monty">
      <button type="button" className="btn" onClick={go} disabled={busy}>{last ? "Play 1,000 more" : "Let the computer play 1,000 games"}</button>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={last ? `After ${last.games} games, switching won ${share(last.change, last.games)} and staying won ${share(last.stay, last.games)}.` : "Empty chart of the share of games won."}>
        {[0, 1 / 3, 2 / 3, 1].map((p) => <g key={p}><line x1={PAD.l} x2={W - PAD.r} y1={y(p)} y2={y(p)} stroke="var(--rule)" /><text className="axis" x={PAD.l - 8} y={y(p) + 4} textAnchor="end">{["0", "1/3", "2/3", "1"][Math.round(p * 3)]}</text></g>)}
        <text className="axis" x={PAD.l} y={H - 6}>0 games</text><text className="axis" x={W - PAD.r} y={H - 6} textAnchor="end">{most.toLocaleString("en-IN")}</text>
        {last && <>
          <path d={line("stay")} fill="none" stroke="var(--ink-2)" strokeWidth="2" /><path d={line("change")} fill="none" stroke="var(--forecast)" strokeWidth="2" />
          <text className="axis-strong" x={x(last.games) + 8} y={y(last.change / last.games) + 4}>switch {share(last.change, last.games)}</text>
          <text className="axis-strong" x={x(last.games) + 8} y={y(last.stay / last.games) + 4}>stay {share(last.stay, last.games)}</text>
        </>}
      </svg>
    </div>
  );
}

export default function Puzzle({ onClose }) {
  const p = puzzles.find((q) => q.id === "monte");
  return (
    <Dialog title={p.title} onClose={onClose} wide>
      <p>{p.question}</p>
      <Doors />
      {p.simulate && <Simulator />}
      <details className="answer"><summary>Show the answer</summary><p><b>{p.answer}</b></p><p>{p.explanation}</p></details>
    </Dialog>
  );
}
