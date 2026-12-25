"use client";

import Rich from "../Rich";
import { useSite } from "../Site";
import Wordmark from "./Wordmark";

/** The two magazine pages between the rows */
export function Quote() {
  return (
    <section className="spread spread-quote" aria-label="Quote">
      <p>I measure <br />how things <span>fail.</span></p>
    </section>
  );
}

export function Votes() {
  const { openTitle } = useSite();
  return (
    <section className="spread spread-stat" aria-label="63 of 63 votes">
      <div><Wordmark mark={["63 of 63"]} width={100} most={60} /></div>
      <p>
        <Rich>{"{63 of 63|election} votes made me class representative in second year. In first year it was {47 of 59|election}."}</Rich>{" "}
        <button type="button" className="text-btn" onClick={(e) => openTitle("class-rep", e.currentTarget)}>More info</button>
      </p>
    </section>
  );
}
