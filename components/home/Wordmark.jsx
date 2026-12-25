import { fit } from "@/lib/letterfit";

// The title treatment: each line is set to the same width, so short words get huge. Sizes are in
// cqw, a share of the nearest container's width, so one rule serves posters and the billboard.
export default function Wordmark({ mark, width = 86, most = 23, as: Tag = "span", className = "", label, gaps }) {
  return (
    <Tag className={`mark ${className}`} aria-label={label}>
      {mark.map((line, i) => <span key={i} aria-hidden={label ? true : undefined} style={{ fontSize: `${fit(line, width, most).toFixed(2)}cqw` }}>{line}{gaps ? gaps[i] : i < mark.length - 1 ? " " : ""}</span>)}
    </Tag>
  );
}
