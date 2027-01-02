"use client";

import { closing } from "@/data/home";
import { contact } from "@/data/profile";
import { useSite } from "../Site";
import ResumeButton from "./ResumeButton";

export default function Closing() {
  const { setPaper } = useSite();
  return (
    <footer className="closing">
      <h2>Roll the <em>sequel.</em></h2>
      <p>{closing}</p>
      <div className="actions">
        <ResumeButton className="cta cta-cream">Download r&eacute;sum&eacute;</ResumeButton>
        <a className="cta" href={`mailto:${contact.email}`}>Email</a>
        <a className="cta" href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a className="cta" href={contact.github} target="_blank" rel="noreferrer">GitHub</a>
        <a className="cta" href={contact.blog} target="_blank" rel="noreferrer">Substack</a>
      </div>
      <p className="closing-end">To be continued.</p>
      <p className="label" suppressHydrationWarning>{`\u00a9 ${new Date().getFullYear()} Aryamaan Upadhyay`}</p>
      <p className="closing-paper"><button type="button" className="text-btn" onClick={() => setPaper(true)}>Read or print the whole site as a paper</button></p>
      <a className="after" href="#monte/doors" aria-label="One more scene: three doors"><i /><i /><i /><span>One more scene</span></a>
    </footer>
  );
}
