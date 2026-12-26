"use client";

import { useSite } from "../Site";

export default function ResumeButton({ className, children }) {
  const { openResumes } = useSite();
  return <button type="button" className={className} onClick={openResumes} aria-haspopup="dialog">{children}</button>;
}
