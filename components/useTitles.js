import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { titles } from "@/data/titles";

// Which title is open, and whether one of its scenes is on. The address says it too, so every title
// and scene can be linked to and the Back button closes things:
//   #690-seats          the detail page
//   #690-seats/miss     one of its scenes in the player
// Any plain link to an address like that opens it here, so most of the page needs no code of its own.
const loaders = { detail: () => import("./Detail"), player: () => import("./player/Player") };
const parts = {};
const need = async (name) => { parts[name] ??= (await loaders[name]()).default; };
export const part = (name) => parts[name];

function parse(hash) {
  let id, scene;
  try { [id, scene] = decodeURIComponent(hash.slice(1)).split("/"); } catch { return null; }
  const t = Object.hasOwn(titles, id) ? titles[id] : null;
  if (!t || (t.hidden && !scene)) return null;
  const scenes = [t.play, ...(t.episodes ?? []).map((e) => e.scene)];
  return { id, scene: scenes.includes(scene) ? scene : undefined };
}
const read = () => { const v = parse(location.hash); return v && { ...v, under: !!history.state?.under }; };
const address = (v) => location.pathname + location.search + (v ? `#${v.id}${v.scene ? `/${v.scene}` : ""}` : "");

export function useTitles() {
  const [view, setView] = useState(null);
  const now = useRef(null);

  const show = useCallback(async (next) => {
    now.current = next;
    if (next?.scene) await need("player");
    if (next && (!next.scene || next.under)) await need("detail");
    if (now.current === next) flushSync(() => setView(next)); // unless something else was opened meanwhile
  }, []);

  const go = useCallback((next) => {
    const depth = (history.state?.depth ?? 0) + 1;
    history.pushState({ depth, under: next.under }, "", address(next));
    show(next);
  }, [show]);

  const openTitle = useCallback((id) => {
    if (now.current?.id !== id || now.current.scene) dispatchEvent(new Event("whoosh"));
    go({ id });
  }, [go]);
  const playTitle = useCallback((id, scene) => go({ id, scene: scene ?? titles[id].play, under: !!now.current && !now.current.scene }), [go]);
  /** Another scene of the title that is playing: same place in the history */
  const switchScene = useCallback((scene) => {
    const next = { ...now.current, scene };
    history.replaceState(history.state, "", address(next));
    show(next);
  }, [show]);
  const closeTitle = useCallback(() => {
    const depth = history.state?.depth ?? 0, v = now.current;
    if (!v) return;
    if (depth > 0) { history.go(v.scene ? -1 : -depth); return; }
    // Opened from a link: a scene closes to its title, and the title closes to the home page
    const next = v.scene && !titles[v.id].hidden ? { id: v.id } : null;
    history.replaceState({}, "", address(next));
    show(next);
  }, [show]);

  useEffect(() => {
    const sync = () => { const next = read(); if (next || now.current) show(next); };
    const click = (e) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const v = parse(e.target.closest?.('a[href^="#"]')?.getAttribute("href") ?? "");
      if (!v) return;
      e.preventDefault();
      if (v.scene) playTitle(v.id, v.scene); else openTitle(v.id);
    };
    sync();
    addEventListener("popstate", sync);
    document.addEventListener("click", click);
    // Get the detail page ready as soon as someone is really using the page
    const warm = () => { stop(); setTimeout(() => need("detail"), 400); };
    const first = ["pointermove", "scroll", "keydown", "touchstart"], stop = () => first.forEach((n) => removeEventListener(n, warm));
    first.forEach((n) => addEventListener(n, warm, { passive: true }));
    return () => { removeEventListener("popstate", sync); document.removeEventListener("click", click); stop(); };
  }, [show, openTitle, playTitle]);
  useEffect(() => { document.title = view ? `${titles[view.id].name}, Aryamaan Upadhyay` : "Aryamaan Upadhyay"; }, [view]);

  return { view, openTitle, playTitle, switchScene, closeTitle };
}
