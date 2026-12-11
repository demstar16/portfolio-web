import { hero, site } from "../content";
import { useTypewriter } from "../hooks/useTypewriter";
import { Download, GitHub, LinkedIn, Mail, Notes } from "./Icons";

export default function Hero() {
  const name = useTypewriter(`${site.first} here.`);
  const done = name.length === `${site.first} here.`.length;

  return (
    <section id="top" className="hero wrap">
      <div className="hero-copy">
        <p className="hero-kicker mono">
          <span className={`dot ${site.available ? "" : "dot-off"}`} aria-hidden="true" />
          {site.available ? hero.status : hero.statusOff}
        </p>
        <h1 className="hero-title" aria-label={`hi, ${site.first} here.`}>
          <span aria-hidden="true">
            {hero.greeting}
            <span className="hero-name">{name}</span>
            <span className={`cursor ${done ? "is-done" : ""}`}>|</span>
          </span>
        </h1>
        <p className="hero-role">
          {site.role}. <em>{hero.tagline}</em>
        </p>
        <p className="hero-blurb">{hero.blurb}</p>
        <div className="hero-ctas">
          <a className="btn btn-solid" href="#contact">
            Start a project
          </a>
          <a className="btn" href="#work">
            See my work
          </a>
          <a className="btn btn-ghost" href={site.resume} download="Dempsey-Thompson-Resume.pdf">
            <Download /> Résumé
          </a>
        </div>
        <ul className="socials" aria-label="Elsewhere">
          <li>
            <a href={site.links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <GitHub />
            </a>
          </li>
          <li>
            <a href={site.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedIn />
            </a>
          </li>
          <li>
            <a href={site.links.notes} target="_blank" rel="noreferrer" aria-label="My notes">
              <Notes />
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}`} aria-label="Email">
              <Mail />
            </a>
          </li>
        </ul>
      </div>

      <figure className="hero-portrait">
        <div className="portrait-frame">
          <img
            src="/images/portrait.webp"
            width={900}
            height={958}
            alt="Dempsey smiling at a pub table with a beer, in front of an old brick wall"
          />
        </div>
        <figcaption className="mono">
          <span className="accent">$</span> whoami <span className="faint">→ engineer, rugby player, beach regular</span>
        </figcaption>
      </figure>
    </section>
  );
}
