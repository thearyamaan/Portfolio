import { contact, resumes } from "@/data/profile";
import { Section } from "../parts";

export default function Contact() {
  return (
    <Section id="contact" n={6} title="Contact" claim={<a className="contact-mail" href={`mailto:${contact.email}`}>{contact.email}</a>}>
      <div className="row">
        <h3 className="band-title">Elsewhere</h3>
        <p className="band contact-links">
          <a href={contact.github}>github.com/thearyamaan</a>
          <a href={contact.linkedin}>linkedin.com/in/aryamaan-upadhyay-ishie</a>
          <a href={contact.blog}>thearyamaan.substack.com</a>
        </p>
      </div>
      <div className="row no-print">
        <h3 className="band-title">CVs</h3>
        <ul className="band contact-links">
          {resumes.map((r) => <li key={r.id}><a href={r.file} download>{r.label}</a> <span className="quiet">(PDF)</span></li>)}
        </ul>
      </div>
    </Section>
  );
}
