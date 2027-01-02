import { experience, identity, projects, record, skills } from "@/data/profile";
import { curly } from "@/lib/text";
import Claim from "../Claim";
import Rich from "../Rich";
import { Section } from "../parts";

// Numbers inside the plain-text notes that need a source
const noted = { "690-seat": "seats2027", "27-page": "report", "15+": "cv" };
const withSources = (text) => text.split(/(690-seat|27-page|15\+)/).map((t, i) => (noted[t] ? <Claim key={i} source={noted[t]}>{t}</Claim> : curly(t)));

function Entry({ item }) {
  return (
    <li>
      <span className="record-what">{item.claim ? <Claim source={item.claim}>{item.what}</Claim> : item.what}</span>
      <span className="record-where">
        {curly(item.where)}
        {item.votes && (
          <>
            {": elected with "}
            {item.votes.map(([count, when], i) => (
              <span key={when}>{i > 0 && " and "}<Claim source="election">{count}</Claim> votes ({when})</span>
            ))}
          </>
        )}
        {item.note && <>. {item.note}</>}
        {item.see && <> (<a href={`#${item.see}`}>read it</a>)</>}
      </span>
    </li>
  );
}

export default function Work() {
  return (
    <Section id="work" n={4} title="Work" claim="Everything else I have worked on, built, led or won.">
      <div className="row">
        <h3 className="band-title">Experience</h3>
        <ol className="ledger">
          {experience.map((e) => (
            <li key={e.org}>
              <span className="ledger-when">{e.period}</span>
              <div>
                <p><b>{e.org}</b></p>
                <p>{e.role}{e.mode && <span className="quiet">, {e.mode.toLowerCase()}</span>}</p>
                {e.note && <p className="ledger-note">{withSources(e.note)}{e.see && <> <a href={`#${e.see}`}>See the work</a></>}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="row">
        <h3 className="band-title">Projects</h3>
        <ol className="ledger">
          {projects.map((p) => (
            <li key={p.name}>
              <span className="ledger-when">{p.context}</span>
              <div>
                <p><b>{p.name}</b></p>
                <p className="ledger-note"><Rich>{curly(p.description)}</Rich></p>
                {p.links.length > 0 && <p className="ledger-links">{p.links.map((l) => <a key={l.href} href={l.href}>{l.label}<span className="sr-only"> for {p.name}</span></a>)}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="row">
        <h3 className="band-title">Education</h3>
        <div className="band">
          <p><b>{identity.institute}</b></p>
          <p>{identity.degree}, {identity.year}; {identity.semester}</p>
          <p className="ledger-note">
            CGPA <Claim source="grades">{identity.cgpa} / 10</Claim> after three semesters, with A grades in {identity.aGrades.slice(0, -1).join(", ")} and {identity.aGrades.at(-1)}.
          </p>
        </div>
      </div>

      <div className="row">
        <h3 className="band-title">Tools</h3>
        <p className="band">{skills.join(", ")}.</p>
      </div>

      <div className="row record-head"><h3 className="band-title">The full record</h3></div>
      {record.map((g) => (
        <div className="row record" key={g.title}>
          <h4 className="record-title">{g.title}</h4>
          <ul>{g.items.map((i) => <Entry key={i.what + i.where} item={i} />)}</ul>
        </div>
      ))}
    </Section>
  );
}
