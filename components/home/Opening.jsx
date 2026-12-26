import Image from "next/image";
import { identity } from "@/data/profile";
import { opening } from "@/data/home";
import { Play } from "../icons";
import ResumeButton from "./ResumeButton";

// The photo is placed by its width and the text starts below the chin, so the face is clear of the
// words at every screen size. The sums are in app/cinema.css.
export default function Opening() {
  return (
    <section className="opening" aria-labelledby="name">
      <div className="shot">
        <Image src="/photos/oar-podium.jpg" alt="Aryamaan speaking at a podium at an Office of Alumni Relations event" width={2400} height={1802} sizes="(max-width: 900px) 640px, 100vw" quality={70} priority />
      </div>
      <div className="grain" aria-hidden="true" />
      <div className="opening-in">
        <p className="now"><i aria-hidden="true" />{opening.now}</p>
        <h1 id="name">{identity.name}</h1>
        <p className="opening-line">{opening.line}</p>
        <p className="opening-text">{opening.text}</p>
        <div className="actions">
          <a className="cta cta-white" href="#research"><Play size={14} /> Play the reel</a>
          <ResumeButton className="cta">Choose your cut</ResumeButton>
        </div>
      </div>
    </section>
  );
}
