"use client";

import { useEffect, useRef, useState } from "react";
import { contact, identity, resumes, skills } from "@/data/profile";
import { profiles } from "@/data/titles";
import { reducedMotion } from "@/lib/css";
import { fit } from "@/lib/letterfit";
import status from "@/public/data/status.json";
import Claim from "../Claim";
import { useSite } from "../Site";

const SPEED = 46; // pixels a second

// The end credits: they roll once, slowly, when you reach them. Everything you might want to click
// stands still underneath.
export default function Credits({ commit }) {
  const { profile, setPaper, playTitle } = useSite();
  const yours = profiles.find((p) => p.id === profile)?.cv;
  const frame = useRef(null), reel = useRef(null), roll = useRef(null);
  const [state, setState] = useState("still"); // still, rolling, paused, done

  useEffect(() => {
    if (reducedMotion()) return;
    const start = () => {
      roll.current?.cancel();
      const far = reel.current.offsetHeight - frame.current.offsetHeight;
      if (far <= 0) return;
      roll.current = reel.current.animate([{ transform: "translateY(0)" }, { transform: `translateY(${-far}px)` }], { duration: (1000 * far) / SPEED, delay: 1600, fill: "both" });
      roll.current.onfinish = () => setState("done");
      setState("rolling");
    };
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); start(); } }, { threshold: 0.55 });
    io.observe(frame.current);
    reel.current.restart = start;
    return () => { io.disconnect(); roll.current?.cancel(); };
  }, []);

  const press = () => {
    if (state === "rolling") { roll.current.pause(); setState("paused"); } else if (state === "paused") { roll.current.play(); setState("rolling"); } else reel.current.restart();
  };

  return (
    <footer className="credits" id="credits" aria-labelledby="credits-name">
      <div className="reel" data-state={state} ref={frame} onFocus={() => roll.current?.finish()}>
        <div className="reel-in" ref={reel}>
          <div className="reel-first">
            <p>Written, directed and debugged by</p>
            <h2 id="credits-name">Aryamaan <br />Upadhyay</h2>
          </div>
          <dl>
            <div><dt>Studying at</dt><dd>{identity.institute}</dd></div>
            <div><dt>For a</dt><dd>{identity.degree}, {identity.year}</dd></div>
            <div><dt>CGPA</dt><dd><Claim source="grades">{identity.cgpa}</Claim> after three semesters</dd></div>
            <div><dt>A grades in</dt><dd>{identity.aGrades.map((g) => <span key={g}>{g}</span>)}</dd></div>
            <div><dt>Forecasting with</dt><dd><span>Revathy Nair</span><span>HPC-IBM Research Center</span></dd></div>
            <div><dt>Governance supervisor</dt><dd>Prof. Ravi Shankar</dd></div>
            <div><dt>Tools</dt><dd>{skills.map((s) => <span key={s}>{s}</span>)}</dd></div>
            <div><dt>Wrong maths steps</dt><dd>ProcessBench, by the Qwen team</dd></div>
            <div><dt>Set in</dt><dd><span>Archivo</span><span>Fraunces</span><span>JetBrains Mono</span></dd></div>
            <div><dt>Now studying</dt><dd>{status.studying}</dd></div>
            {commit && <div><dt>Latest commit</dt><dd><a href={commit.url} target="_blank" rel="noreferrer">{commit.repo}</a>, <time dateTime={commit.when}>{commit.day}</time></dd></div>}
          </dl>
          <p className="reel-last" aria-hidden="true">AU</p>
        </div>
      </div>
      {state !== "still" && <button type="button" className="text-btn reel-button" onClick={press}>{{ rolling: "Pause the credits", paused: "Carry on", done: "Roll them again" }[state]}</button>}

      <div className="end">
        <a className="end-mail" href={`mailto:${contact.email}`} style={{ "--fit": `${fit(contact.email, 100, 9).toFixed(2)}cqw` }}><span>{contact.email.split("@")[0]}<wbr />@{contact.email.split("@")[1]}</span></a>
        <div className="end-grid">
          <div>
            <h3>Find me on</h3>
            <ul><li><a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li><li><a href={contact.github} target="_blank" rel="noreferrer">GitHub</a></li><li><a href={contact.blog} target="_blank" rel="noreferrer">The Residual</a></li></ul>
          </div>
          <div>
            <h3>Download the script</h3>
            <ul>{resumes.map((r) => <li key={r.id}><a href={r.file} download data-yours={r.id === yours || undefined}>{r.label}</a>{r.id === yours && <span className="tag-new">For you</span>}</li>)}</ul>
          </div>
          <div>
            <h3>On paper</h3>
            <ul><li><button type="button" onClick={() => setPaper(true)}>Print the whole thing as a CV</button></li></ul>
          </div>
        </div>
        <button type="button" className="after" onClick={() => playTitle("monte")} aria-label="Post-credits scene: three doors">
          <i /><i /><i /><span>One more scene</span>
        </button>
      </div>
    </footer>
  );
}
