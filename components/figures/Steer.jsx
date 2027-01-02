"use client";

import { useEffect, useId, useState } from "react";
import { steer } from "@/data/home";
import { cite } from "@/data/sources";
import { percent } from "@/lib/css";
import { load } from "@/lib/data";
import { runElection } from "@/lib/election";
import Claim from "../Claim";
import Scrub, { useInPlayer } from "../player/Scrub";
import Range from "../Range";

const share = (v, seats) => `${(100 * v) / seats}%`;

// One party's line on the shared axis: 80% range, expected seats, and the real result if known
function Track({ seats, majority, low, high, dot, actual, miss }) {
  return (
    <div className="track" aria-hidden="true">
      <i className="track-majority" style={{ left: share(majority, seats) }} />
      <i className="track-range" style={{ left: share(low, seats), width: share(high - low, seats) }} />
      <i className="track-dot" style={{ left: share(dot, seats) }} />
      {actual !== undefined && <i className={`track-actual ${miss ? "missed" : ""}`} style={{ left: share(actual, seats) }} />}
    </div>
  );
}

const say = (swing, { government, opposition }) => (swing === 0 ? "No swing" : `${Math.abs(swing)} ${Math.abs(swing) === 1 ? "point" : "points"} to ${swing > 0 ? government : opposition}`);

function Swing({ id, state, swing, setSwing }) {
  return <Range id={id} from={0} min={-10} max={10} step={0.5} value={swing} onChange={(e) => setSwing(+e.target.value)} aria-label={`Swing in ${state.name}`} aria-valuetext={say(swing, state)} />;
}

function State({ state, year, swing, setSwing, picked, onPick, heading: Name }) {
  const [result, setResult] = useState(null);
  const id = useId();
  const { name, seats, majority, government, opposition } = state;

  useEffect(() => { runElection(id, state, swing, setResult); }, [state, swing]);

  const past = year === "2022", score = state.score_2022;
  const rows = past ? Object.entries(state.backtest_2022) : result ? state.parties.map((p) => [p, result[p]]) : [];
  const nobody = result ? Math.max(0, 1 - state.parties.reduce((sum, p) => sum + result[p].p_win, 0)) : null;

  return (
    <section className="steer-state" aria-labelledby={`${id}-name`}>
      <div className="steer-left">
        <Name id={`${id}-name`}>{name}</Name>
        <p className="mono small quiet" title={cite("seats2027")}>{seats} seats, {majority} for a majority</p>
        {past ? (
          <p className="steer-score">
            Called <Claim source="backtest2022">{score.seats_right}</Claim> right. Repeating the last result gets{" "}
            <Claim source="backtest2022">{score.baseline_seats_right}</Claim>.
          </p>
        ) : (
          <>
            {onPick ? (
              <p className="steer-pick">
                <button type="button" className="btn" aria-pressed={picked} onClick={onPick}>{picked ? "On the slider" : "Steer this one"}</button>
                <span>{say(swing, state)}</span>
              </p>
            ) : (
              <div className="steer-swing no-print">
                <label htmlFor={id}>{say(swing, state)}</label>
                <button type="button" className="text-btn" onClick={() => setSwing(0)} hidden={swing === 0}>Reset</button>
                <Swing id={id} state={state} swing={swing} setSwing={setSwing} />
                <span className="steer-ends" aria-hidden="true"><span>{opposition}</span><span>{government}</span></span>
              </div>
            )}
            {nobody !== null && <p className="steer-score" aria-live="polite">No majority for anyone: <Claim source={swing ? "live" : "sims"}>{percent(nobody)}</Claim></p>}
          </>
        )}
      </div>
      <table className="steer-table" title={cite(past ? "backtest2022" : swing ? "live" : "sims")}>
        <caption className="sr-only">{name}, {past ? "2022 forecast against the real result" : "2027 forecast"}</caption>
        <thead>
          <tr>
            <th scope="col">Party</th>
            <th scope="col" className="steer-axis"><span className="sr-only">Range drawn on a line</span><span aria-hidden="true">0%</span><span aria-hidden="true">of seats</span><span aria-hidden="true">100%</span></th>
            <th scope="col" className="num">{past ? "Forecast" : "Expected"}</th>
            <th scope="col" className="num steer-range">80% range</th>
            <th scope="col" className="num">{past ? "Result" : "Majority"}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([party, r]) => {
            const dot = past ? r.forecast : r.expected, miss = past && (r.actual < r.low80 || r.actual > r.high80);
            return (
              <tr key={party}>
                <th scope="row">{party}</th>
                <td><Track seats={seats} majority={majority} low={r.low80} high={r.high80} dot={dot} actual={past ? r.actual : undefined} miss={miss} /></td>
                <td className="num">{dot}</td>
                <td className="num steer-range">{r.low80}&ndash;{r.high80}</td>
                <td className={`num ${miss ? "redpen" : ""}`}>{past ? r.actual : percent(r.p_win)}{miss && <span className="sr-only"> (outside the range)</span>}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}

export default function Steer({ start = "2027", heading = "h3" }) {
  const [states, setStates] = useState(null);
  const [year, setYear] = useState(start);
  const [swings, setSwings] = useState({});
  const [code, setCode] = useState("UP"); // in the player, the state on the scrubber
  const name = useId(), inPlayer = useInPlayer();
  const swingOf = (c) => swings[c] ?? 0, move = (c) => (v) => setSwings((s) => ({ ...s, [c]: v }));
  useEffect(() => { load("forecast").then((d) => setStates(d.states)); }, []);
  if (!states) return <div className="holder" style={{ minHeight: 640 }}><p>Loading the forecasts</p></div>;
  const on = states.find((s) => s.code === code);
  return (
    <div className="steer">
      {year === "2027" && (
        <Scrub
          left={<><select aria-label="State on the slider" value={code} onChange={(e) => setCode(e.target.value)}>{states.map((s) => <option key={s.code} value={s.code}>{s.name}</option>)}</select></>}
          right={<>{say(swingOf(code), on)} <button type="button" className="text-btn" onClick={() => setSwings({})} hidden={!Object.values(swings).some(Boolean)}>Reset</button></>}>
          <Swing id={`${name}-scrub`} state={on} swing={swingOf(code)} setSwing={move(code)} />
        </Scrub>
      )}
      <div className="steer-top">
        <fieldset className="tabs no-print">
          <legend className="sr-only">Which election</legend>
          {[["2027", "2027 forecast"], ["2022", "2022 forecast against the result"]].map(([y, text]) => (
            <label key={y}><input type="radio" name={name} checked={year === y} onChange={() => setYear(y)} />{text}</label>
          ))}
        </fieldset>
        <ul className="steer-key" aria-hidden="true">
          <li><i className="track-range" /> 80% range</li>
          <li><i className="track-dot" /> {year === "2022" ? "forecast" : "expected"}</li>
          {year === "2022" && <li><i className="track-actual" /> result</li>}
          {year === "2022" && <li className="redpen"><i className="track-actual missed" /> miss</li>}
          <li><i className="track-majority" /> majority</li>
        </ul>
      </div>
      {year === "2027" && <p className="steer-issued">{steer.issued}</p>}
      {states.map((s) => <State key={s.code} heading={heading} state={s} year={year} swing={swingOf(s.code)} setSwing={move(s.code)} picked={inPlayer && s.code === code} onPick={inPlayer ? () => setCode(s.code) : undefined} />)}
    </div>
  );
}
