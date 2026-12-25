import Note from "./Note";

// Layout pieces shared by every section.

export function Section({ id, n, title, claim, children }) {
  return (
    <section id={id} className="section wrap" aria-labelledby={`${id}-title`}>
      <div className="row section-head">
        <p className="section-n" aria-hidden="true"><span className="sign">§</span>{n}</p>
        <div className="section-title">
          <h2 id={`${id}-title`}>{title}</h2>
          {claim && <p className="section-claim">{claim}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}

// One band of the page: content on the left, notes in the margin.
export function Row({ children, notes, wide }) {
  return (
    <div className="row">
      <div className={wide ? "col-wide" : "col-main"}>{children}</div>
      {notes && <aside className="col-note">{notes}</aside>}
    </div>
  );
}

export function Figure({ n, caption, children, className = "" }) {
  return (
    <figure className={`figure ${className}`} id={`fig-${n}`}>
      {children}
      <figcaption>
        <span className="fig-n"><span className="short">Fig. {n}</span><span className="paper-only">Figure {n}:</span></span>
        {caption}
      </figcaption>
    </figure>
  );
}

export { Note };
