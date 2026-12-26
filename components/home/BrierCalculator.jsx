"use client";

import { useState } from "react";

const SURE = [55, 75, 95];
const WEATHER = [["rain", "It rained"], ["dry", "It stayed dry"]];

// The Brier score of one forecast: the squared gap between the chance given and what happened
function brier(sure, rained) {
  const p = sure / 100, b = rained ? (1 - p) ** 2 : p ** 2;
  const note = rained
    ? (p > 0.9 ? "Confident and right: almost a perfect score. Confidence earns a little when you are right." : "Right, but hedged. A modest score: you could have said what you believed more strongly.")
    : p > 0.9 ? "Confident and wrong: a heavy penalty. Saying 50% to everything would have scored 0.25."
      : p > 0.6 ? "Fairly sure, and wrong: more than double the 0.25 you would get for saying 50% every time."
        : "Wrong, but cautious, so it costs only a little more than the 0.25 you would get for saying 50%.";
  return { value: b < 0.01 ? b.toFixed(4) : b.toFixed(2), width: Math.round(b * 100), poor: b > 0.25, note };
}

export default function BrierCalculator() {
  const [sure, setSure] = useState(95), [weather, setWeather] = useState("dry");
  const { value, width, poor, note } = brier(sure, weather === "rain");
  return (
    <section className="panel score" aria-labelledby="brier-title">
      <div className="score-ask">
        <h3 className="kicker kicker-red" id="brier-title">Live {"\u00b7"} Brier score</h3>
        <fieldset>
          <legend>1. How sure is the forecaster it will rain?</legend>
          <div className="choices">{SURE.map((s) => <button key={s} type="button" className="choice" aria-pressed={s === sure} onClick={() => setSure(s)}>{s}%</button>)}</div>
        </fieldset>
        <fieldset>
          <legend>2. What actually happened?</legend>
          <div className="choices">{WEATHER.map(([id, name]) => <button key={id} type="button" className="choice" aria-pressed={id === weather} onClick={() => setWeather(id)}>{name}</button>)}</div>
        </fieldset>
      </div>
      <div className="score-say" aria-live="polite" aria-atomic="true">
        <p className="label">Score (lower is better)</p>
        <output>{value}</output>
        <span className="score-bar" data-poor={poor || undefined}><i style={{ width: `${width}%` }} /></span>
        <p className="score-note">{note}</p>
      </div>
    </section>
  );
}
