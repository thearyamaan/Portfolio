"use client";

import { useRef, useState } from "react";
import { Pause, Play } from "../icons";

const Item = ({ post, copy }) => (
  <a href={post.url} target="_blank" rel="noreferrer" tabIndex={copy ? -1 : undefined}>
    {post.fresh && <><i>New</i> {"\u00b7"} </>}{post.series ?? post.day}{(post.series ?? post.day) && ` \u00b7 `}<b>{post.title}</b>
  </a>
);

// The newest posts, sliding past. It stops under a mouse, while a link has focus, or for good with
// the button. The posts are there four times so the loop has no gap on a wide screen; only the
// first set counts for the keyboard and for screen readers.
export default function Ticker({ posts }) {
  const [paused, setPaused] = useState(false), box = useRef(null);
  return (
    <section className="ticker" aria-label="Latest from The Residual" data-paused={paused || undefined}>
      <div className="ticker-box" ref={box} onBlur={() => { box.current.scrollLeft = 0; }}>
        <div className="ticker-line" style={{ "--n": 2 * posts.length }}>
          {[0, 1, 2, 3].map((copy) => (
            <ul key={copy} aria-hidden={copy > 0 || undefined}>{posts.map((p) => <li key={p.url}><Item post={p} copy={copy > 0} /></li>)}</ul>
          ))}
        </div>
      </div>
      <button type="button" className="ticker-stop" onClick={() => setPaused(!paused)} aria-label={paused ? "Start the ticker" : "Pause the ticker"}>{paused ? <Play size={14} /> : <Pause size={14} />}</button>
    </section>
  );
}
