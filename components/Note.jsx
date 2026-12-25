// A side note in the paper.
export default function Note({ title, children }) {
  return (
    <div className="note">
      <p className="note-title">{title}</p>
      <div className="note-body">{children}</div>
    </div>
  );
}
