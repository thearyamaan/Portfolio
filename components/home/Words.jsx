import { words } from "@/data/home";
import { contact, poem } from "@/data/profile";
import { curly } from "@/lib/text";
import Rich from "../Rich";
import Reel from "./Reel";

export default function Words({ posts }) {
  return (
    <Reel id="words" number="Reel five" title="The Words" also={["poetry"]}>
      <div className="two-sided words">
        <div className="blog">
          <p className="kicker kicker-red">The blog</p>
          <h3>The Residual.</h3>
          <p>{words.blog}</p>
          <ul>{posts.slice(0, 5).map((p) => <li key={p.url}><a href={p.url} target="_blank" rel="noreferrer"><span className="label">{p.series ?? p.day}</span>{p.title}</a></li>)}</ul>
          <a className="cta cta-cream" href={contact.blog} target="_blank" rel="noreferrer">Subscribe free</a>
        </div>
        <div className="verse">
          <h3 className="kicker">{words.poem}</h3>
          <blockquote>{poem.stanzas.at(-1).slice(-2).map((l) => <span key={l}>{curly(l)}</span>)}</blockquote>
          <a className="link" href="#a-latitude-of-labour/poem">Read the poem</a>
          <p className="verse-more"><Rich>{words.more}</Rich></p>
        </div>
      </div>
    </Reel>
  );
}
