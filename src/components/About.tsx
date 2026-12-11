import { about } from "../content";
import SectionHead from "./SectionHead";

export default function About() {
  return (
    <section id="about" className="section wrap">
      <SectionHead n="01." path="about" title="A bit about me" />
      <div className="about-grid">
        <div className="about-copy reveal">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        <aside className="about-side reveal">
          <p className="mono label">Things I reach for</p>
          <ul className="arrow-list two-col">
            {about.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <p className="mono label">Educated</p>
          <div className="edu">
            <p className="edu-school">{about.education.school}</p>
            <p className="edu-degree">{about.education.degree}</p>
            <p className="mono edu-detail">{about.education.detail}</p>
          </div>
          <p className="mono label">Certified</p>
          <ul className="certs">
            {about.certs.map((c) => (
              <li key={c.name}>
                <img src={c.image} alt="" width={76} height={76} loading="lazy" />
                <span>{c.name}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
