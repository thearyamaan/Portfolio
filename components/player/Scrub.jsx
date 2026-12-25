"use client";

import { createContext, useContext } from "react";
import { createPortal } from "react-dom";

// Inside the player, a figure's main control moves down into the scrubber.
// undefined: not in the player. null: in the player, but its scrubber is not on the page yet.
const Slot = createContext(undefined);
export const ScrubSlot = Slot.Provider;
export const useInPlayer = () => useContext(Slot) !== undefined;

export default function Scrub({ htmlFor, left, right, children }) {
  const slot = useContext(Slot);
  if (!slot) return null;
  const Left = htmlFor ? "label" : "span";
  return createPortal(
    <div className="scrub">
      <Left className="scrub-left" htmlFor={htmlFor}>{left}</Left>
      <div className="scrub-main">{children}</div>
      <span className="scrub-right">{right}</span>
    </div>, slot);
}
