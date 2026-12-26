// One section of the page. `also` keeps the addresses of the old home screen working.
export default function Reel({ id, number, title, lead, also = [], centred = true, children }) {
  return (
    <section id={id} className="reel" aria-labelledby={`${id}-title`}>
      {also.map((old) => <i key={old} id={old} className="reel-anchor" />)}
      {title && (
        <header className="reel-head" data-centred={centred || undefined}>
          <p className="kicker">{number}</p>
          <h2 id={`${id}-title`}>{title}</h2>
          {lead && <p className="reel-lead">{lead}</p>}
        </header>
      )}
      {children}
    </section>
  );
}
