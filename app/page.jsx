import { contact, experience, identity, poem, projects, record, resumes, skills } from "@/data/profile";

// Plain listing of the new content. STEP 1 gives it its design.
export default function Page() {
  return (
    <main>
      <h1>{identity.name}</h1>
      <p>{identity.degree}, {identity.institute}, {identity.year}</p>
      <p><a href={`mailto:${contact.email}`}>{contact.email}</a></p>
      <ul>{resumes.map((r) => <li key={r.id}><a href={r.file} download>{r.label}</a></li>)}</ul>
      <ul>{experience.map((e) => <li key={e.org}>{e.org}: {e.role}, {e.period}</li>)}</ul>
      <ul>{projects.map((p) => <li key={p.name}>{p.name}: {p.description}</li>)}</ul>
      <p>{skills.join(", ")}</p>
      {record.map((g) => <ul key={g.title}>{g.items.map((i) => <li key={i.what + i.where}>{i.what}, {i.where}</li>)}</ul>)}
      <h2>{poem.title}</h2>
      {poem.stanzas.map((s, i) => <p key={i}>{s.join(" / ")}</p>)}
    </main>
  );
}
