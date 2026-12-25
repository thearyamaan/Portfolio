"use client";

import { resumes } from "@/data/profile";
import { profiles } from "@/data/titles";
import Dialog from "./Dialog";
import { useSite } from "./Site";

export default function ResumePicker({ onClose }) {
  const { profile } = useSite();
  const yours = profiles.find((p) => p.id === profile)?.cv;
  const list = [...resumes].sort((a, b) => (b.id === yours) - (a.id === yours));
  return (
    <Dialog title="Download a CV" onClose={onClose}>
      <p className="small quiet">Pick the version closest to why you&rsquo;re here. Each one is a PDF.</p>
      <ul className="resume-list">
        {list.map((r) => (
          <li key={r.id} data-yours={r.id === yours || undefined}>
            <a href={r.file} download onClick={onClose}>{r.label}{r.id === yours && <span className="tag-new">For you</span>}</a>
            <span className="mono small quiet">{r.pages} {r.pages === 1 ? "page" : "pages"}</span>
          </li>
        ))}
      </ul>
    </Dialog>
  );
}
