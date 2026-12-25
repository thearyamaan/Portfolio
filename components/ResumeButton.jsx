"use client";

import { useSite } from "./Site";

export default function ResumeButton({ children, className }) {
  const { openResumes } = useSite();
  return <button type="button" className={className} onClick={openResumes}>{children}</button>;
}
