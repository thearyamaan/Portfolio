"use client";

import { useState } from "react";
import { spot } from "@/data/home";

// One wrong step to try right on the page. The other 49 are in the player.
export default function SpotTheMistake({ step }) {
  const [picked, setPicked] = useState(null);
  const answer = spot.answers.find((a) => a.id === picked), [verdict, why] = answer?.right ? spot.right : spot.wrong;
  return (
    <section className="panel spot" aria-labelledby="spot-title">
      <h3 className="kicker kicker-red" id="spot-title">Interactive scene {"\u00b7"} Spot the mistake</h3>
      <blockquote>{"\u201c"}{step}{"\u201d"}</blockquote>
      <p id="spot-ask">{spot.ask}</p>
      <div className="choices" role="group" aria-labelledby="spot-ask">
        {spot.answers.map((a) => <button key={a.id} type="button" className="choice" aria-pressed={a.id === picked} onClick={() => setPicked(a.id)}>{a.label}</button>)}
      </div>
      <p className="spot-say" aria-live="polite">{answer && <><b data-right={answer.right || undefined}>{verdict}</b> {why}</>}</p>
      <p className="links">
        <a className="link" href="#the-failure-files/quiz">Try all 50</a>
        <a className="link" href="#the-failure-files/map">See the map of 600</a>
        <a className="link link-quiet" href={spot.study} target="_blank" rel="noreferrer">Read the full study</a>
      </p>
    </section>
  );
}
