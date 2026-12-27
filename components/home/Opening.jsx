import Image from "next/image";
import { contact, identity } from "@/data/profile";
import { opening } from "@/data/home";
import { Play } from "../icons";
import Rich from "../Rich";
import ResumeButton from "./ResumeButton";

// A tiny copy of the photo, shown while the real one loads
const BLUR = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABIMDRANCxIQDhAUExIVGywdGxgYGzYnKSAsQDlEQz85Pj1HUGZXR0thTT0+WXlaYWltcnNyRVV9hnxvhWZwcm7/2wBDARMUFBsXGzQdHTRuST5Jbm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm7/wAARCAAPABQDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDodTvJ7O3PkOhlyCARnC55NaiEsik4yRziuT8VXwt9SCRg+Z5YXqQMkk9q0dDuLmWyg/eLg/eyCen1NS5+9YpR908/8RKB4gvx/wBNm/nRTvE4I8Q3ue8hNFWQf//Z";

// The photo is placed by its width and the text starts below the chin, so the face is clear of the
// words at every screen size. The sums are in app/cinema.css.
export default function Opening() {
  return (
    <section className="opening" aria-labelledby="name">
      <div className="shot">
        <Image src="/photos/oar-podium.jpg" alt="Aryamaan speaking at a podium at an Office of Alumni Relations event" width={2400} height={1802} sizes="(max-width: 900px) 640px, 100vw" quality={70} priority placeholder="blur" blurDataURL={BLUR} />
      </div>
      <div className="grain" aria-hidden="true" />
      <div className="opening-in">
        <p className="now"><i aria-hidden="true" />{opening.now}</p>
        <h1 id="name">{identity.name}</h1>
        <p className="opening-line">{opening.line}</p>
        <p className="opening-text"><Rich>{opening.text}</Rich></p>
        <p className="opening-looking">{opening.looking}</p>
        <div className="actions">
          <a className="cta cta-white" href="#research"><Play size={14} /> Play the reel</a>
          <ResumeButton className="cta">R&eacute;sum&eacute;</ResumeButton>
        </div>
        <p className="opening-links">
          <a href={contact.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={`mailto:${contact.email}`}>Email</a>
        </p>
      </div>
    </section>
  );
}
