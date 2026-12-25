import { poem } from "@/data/profile";
import { curly } from "@/lib/text";
import { Section } from "../parts";

export default function Writing() {
  return (
    <Section id="writing" n={5} title="Writing" claim="I write poems too. This one won first place at alèy 2026.">
      <div className="row">
        <article className="poem col-wide" aria-labelledby="poem-title">
          <h3 id="poem-title">{poem.title}</h3>
          <div className="stanzas">
            {poem.stanzas.map((lines, i) => (
              <p className="stanza" key={i}>{lines.map((l, j) => <span className="line" key={j}>{curly(l)}</span>)}</p>
            ))}
          </div>
          <p className="small quiet">{poem.award}</p>
        </article>
      </div>
    </Section>
  );
}
