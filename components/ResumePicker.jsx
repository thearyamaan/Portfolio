"use client";

import { resumes } from "@/data/profile";
import Dialog from "./Dialog";
import { useSite } from "./Site";

export default function ResumePicker({ onClose }) {
  const { visitor } = useSite();
  return (
    <Dialog kicker="Choose your cut" title="Four r&eacute;sum&eacute;s, one person" onClose={onClose} wide>
      <ul className="cuts">
        {resumes.map((r, i) => (
          <li key={r.id}>
            <a href={r.file} download onClick={onClose} data-yours={r.id === visitor || undefined}>
              <span className="cut-top"><span>Cut 0{i + 1}</span>{r.id === visitor && <b>For you</b>}<span>{r.pages} {r.pages === 1 ? "page" : "pages"}</span></span>
              <span className="cut-name">{r.label}</span>
              <span className="cut-who">{r.who}</span>
              <span className="cut-get">Download PDF <span aria-hidden="true">{"\u2193"}</span></span>
            </a>
          </li>
        ))}
      </ul>
    </Dialog>
  );
}
