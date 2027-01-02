"use client";

import { useEffect, useRef, useState } from "react";
import { credits } from "@/data/home";
import { contact, identity, skills } from "@/data/profile";
import { reducedMotion } from "@/lib/css";
import status from "@/public/data/status.json";
import Claim from "../Claim";

const START = 0.3; // how far down they begin, as a share of the screen's height
const ROLL = 3500; // milliseconds from there into place

const Group = ({ name, lines, children }) => (
  <div>
    <h3>{name}</h3>
    <ul>{lines?.slice(0, 1).map(line)}{children}{lines?.slice(1).map(line)}</ul>
  </div>
);
const line = ([text, to]) => <li key={text}><a href={`#${to}`}>{text}</a></li>;

// The end credits. They roll up into place once, when you reach them, and then stand still so
// everything can be read and clicked. Without motion they simply stand still.
export default function Credits({ commit }) {
  const frame = useRef(null), reel = useRef(null), roll = useRef(null);
  const [state, setState] = useState("still"); // still, rolling, paused, done

  const start = () => {
    roll.current?.cancel();
    const far = Math.round(Math.min(frame.current.offsetHeight, innerHeight * START));
    roll.current = reel.current.animate([{ transform: `translateY(${far}px)` }, { transform: "none" }], { duration: ROLL, fill: "backwards" });
    roll.current.onfinish = () => setState("done");
    setState("rolling");
  };
  useEffect(() => {
    if (reducedMotion()) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); start(); } }, { rootMargin: "0px 0px -12% 0px" });
    io.observe(frame.current);
    return () => { io.disconnect(); roll.current?.cancel(); };
  }, []);
  const press = () => {
    if (state === "rolling") { roll.current.pause(); setState("paused"); } else if (state === "paused") { roll.current.play(); setState("rolling"); } else start();
  };

  return (
    <section className="credits" id="credits" aria-labelledby="credits-title">
      <i id="top10" className="reel-anchor" /><i id="certified" className="reel-anchor" />
      <h2 className="kicker" id="credits-title">End credits</h2>
      <div className="credits-frame" ref={frame} onFocus={() => roll.current?.finish()}>
        <div className="credits-in" ref={reel}>
          <Group name="Awards" lines={credits.awards} />
          <Group name="Training and certificates" lines={credits.training}>
            <li>CGPA <Claim source="grades">{identity.cgpa}</Claim></li>
          </Group>
          <Group name="Hosted and organised" lines={credits.hosted} />
          <Group name="Tools"><li>{skills.join(", ")}</li></Group>
          <Group name="With thanks to">
            <li>Ishana Sahoo, who labelled 130 claims and facts for <a className="inline-link" href="https://github.com/thearyamaan/claim-checker#thanks" target="_blank" rel="noreferrer">the claim checker</a> without seeing my answers</li>
            <li>Ojesh Dwivedi, who labelled 100 wrong steps for <a className="inline-link" href="https://github.com/thearyamaan/failure-type-clusters#thanks" target="_blank" rel="noreferrer">the failure clusters</a> without seeing my labels</li>
            <li>The ProcessBench team, for <a className="inline-link" href="https://huggingface.co/datasets/Qwen/ProcessBench" target="_blank" rel="noreferrer">the wrong maths steps</a></li>
          </Group>
          <Group name="Still rolling">
            <li>Blog: <a className="inline-link" href={contact.blog} target="_blank" rel="noreferrer">The Residual</a></li>
            {commit && <li>Latest commit: <a className="inline-link" href={commit.url} target="_blank" rel="noreferrer">{commit.repo}</a>, <time dateTime={commit.when}>{commit.day}</time></li>}
            <li>Studying {status.studying.replace(/^P/, "p")}</li>
          </Group>
        </div>
      </div>
      <p className="credits-stop">{state !== "still" && <button type="button" className="text-btn" onClick={press}>{{ rolling: "Pause the credits", paused: "Carry on", done: "Roll them again" }[state]}</button>}</p>
    </section>
  );
}
