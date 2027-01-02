import { contact, identity } from "@/data/profile";
import { sources } from "@/data/sources";

// Shown only in paper mode and in print: a title block on top, references at the end.

export function PaperHead({ summary }) {
  return (
    <header className="paper-head wrap">
      <h1 className="paper-title">Forecasts, Failures and Expert Votes</h1>
      <p>{identity.name}</p>
      <p className="small">{identity.institute}</p>
      <p className="small">{contact.email}</p>
      <div className="abstract">
        <h2>Abstract</h2>
        <p>
          I forecast {summary.seats} seats in five 2027 state elections in India. In a backtest on 2022 the model called{" "}
          {summary.seats_right} of {summary.seats} seats, against {summary.baseline_seats_right} for repeating the last result; in a
          backtest on Uttar Pradesh in 2017 it missed. I then cluster 600 wrong maths steps by a language model&rsquo;s hidden states
          and find that the clusters follow maths topic more than error type. On 300 of a model&rsquo;s own mistakes, they match the type of
          error weakly (0.10), though better than plain text does (0.03). Last, I analyse the votes of 11 experts on deepfake
          governance in India and find that legal framework strength is the sole root driver.
        </p>
      </div>
    </header>
  );
}

export function References() {
  return (
    <section className="references wrap section" aria-label="References">
      <h2>References</h2>
      <ol>
        {Object.entries(sources).filter(([, s]) => !s.screen).map(([key, s]) => (
          <li key={key} id={`ref-${key}`}>
            {s.title}. {s.text} {s.href?.startsWith("http") && <a href={s.href}>{s.href.replace("https://", "")}</a>}
          </li>
        ))}
      </ol>
    </section>
  );
}
