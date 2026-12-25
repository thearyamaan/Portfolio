"use client";

import { resumes } from "@/data/profile";
import Dialog from "./Dialog";

export default function ResumePicker({ onClose }) {
  return (
    <Dialog title="Download a CV" onClose={onClose}>
      <p className="small quiet">Pick the version closest to why you&rsquo;re here. Each one is a PDF.</p>
      <ul className="resume-list">
        {resumes.map((r) => (
          <li key={r.id}>
            <a href={r.file} download onClick={onClose}>{r.label}</a>
            <span className="mono small quiet">{r.pages} {r.pages === 1 ? "page" : "pages"}</span>
          </li>
        ))}
      </ul>
    </Dialog>
  );
}
