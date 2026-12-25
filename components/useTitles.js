import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { titles } from "@/data/titles";
import { reducedMotion } from "@/lib/css";

// Which title is open, and whether it is playing. The address says it too, so every title and
// scene can be linked to and the Back button closes things:
//   #690-seats          the detail page
//   #690-seats/miss     one of its scenes in the player
const loaders = { detail: () => import("./Detail"), player: () => import("./player/Player") };
const parts = {};
const need = async (name) => { parts[name] ??= (await loaders[name]()).default; };
export const part = (name) => parts[name];

const NAME = "title-card";
const named = (el, on) => { if (el) el.style.viewTransitionName = on ? NAME : ""; };
const onScreen = (el) => { if (!el?.isConnected) return false; const b = el.getBoundingClientRect(); return b.bottom > 0 && b.top < innerHeight && b.right > 0 && b.left < innerWidth; };

function read() {
  const [id, scene] = decodeURIComponent(location.hash.slice(1)).split("/");
  const t = Object.hasOwn(titles, id) ? titles[id] : null;
  if (!t || (t.hidden && !scene)) return null;
  const scenes = [t.play, ...(t.episodes ?? []).map((e) => e.scene)];
  return { id, scene: scenes.includes(scene) ? scene : undefined, under: !!history.state?.under };
}
const address = (v) => location.pathname + location.search + (v ? `#${v.id}${v.scene ? `/${v.scene}` : ""}` : "");

export function useTitles() {
  const [view, setView] = useState(null);
  const now = useRef(null), from = useRef(null); // from: the poster on the home screen that opened

  const show = useCallback(async (next, el, plain) => {
    if (next?.scene) await need("player");
    if (next && (!next.scene || next.under)) await need("detail");
    const before = now.current;
    now.current = next;
    const update = () => flushSync(() => setView(next));
    const opening = next && !next.scene && !before?.scene, closing = !next && before && !before.scene;
    if (opening && before?.id !== next.id) dispatchEvent(new Event("whoosh"));
    if (plain || !document.startViewTransition || reducedMotion() || !(opening || closing) || document.hidden) { update(); return; }

    // The poster and the top of the detail page share one name, so the browser turns one into the other
    const hero = document.querySelector(".detail-hero"), target = closing && onScreen(from.current) ? from.current : null;
    if (opening) { if (hero && el) hero.style.viewTransitionName = "none"; if (el && !hero?.contains(el)) named(el, true); }
    const t = document.startViewTransition(() => { if (opening) named(el, false); named(hero, false); update(); named(target, true); });
    t.finished.finally(() => named(target, false));
  }, []);

  const go = useCallback((next, el) => {
    const depth = (history.state?.depth ?? 0) + 1;
    history.pushState({ depth, under: next.under }, "", address(next));
    show(next, el);
  }, [show]);

  const openTitle = useCallback((id, el) => {
    if (!now.current) from.current = el?.closest(".peek") ? document.querySelector(`#app .shelf[data-peeking] .card-face[tabindex] .poster[data-id="${id}"]`) : el;
    go({ id }, el);
  }, [go]);
  const playTitle = useCallback((id, scene) => {
    if (!now.current) from.current = null;
    go({ id, scene: scene ?? titles[id].play, under: !!now.current && !now.current.scene });
  }, [go]);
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
    // Opened from a link: a scene closes to its title, and the title closes to the home screen
    const next = v.scene && !titles[v.id].hidden ? { id: v.id } : null;
    history.replaceState({}, "", address(next));
    show(next, null, !!next);
  }, [show]);

  useEffect(() => {
    const sync = (e) => { const next = read(); if (next || now.current) show(next, null, e?.hasUAVisualTransition); };
    if (read()) show(read(), null, true);
    addEventListener("popstate", sync);
    // Get the detail page ready as soon as someone is really using the page
    const warm = () => { stop(); setTimeout(() => need("detail"), 400); };
    const first = ["pointermove", "scroll", "keydown", "touchstart"], stop = () => first.forEach((n) => removeEventListener(n, warm));
    first.forEach((n) => addEventListener(n, warm, { passive: true }));
    return () => { removeEventListener("popstate", sync); stop(); };
  }, [show]);
  useEffect(() => { document.title = view ? `${titles[view.id].name}, Aryamaan Upadhyay` : "Aryamaan Upadhyay"; }, [view]);

  return { view, openTitle, playTitle, switchScene, closeTitle };
}
