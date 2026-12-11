import { featured, sideQuests, type Project } from "../content";
import { Arrow, GitHub } from "./Icons";
import SectionHead from "./SectionHead";
import { RedisVisual } from "./Visuals";

function Visual({ p }: { p: Project }) {
  if (p.visual.kind === "redis") return <RedisVisual />;
  return (
    <img
      src={p.visual.src}
      alt={p.visual.alt}
      loading="lazy"
      width={1754}
      height={1059}
      style={p.visual.position ? { objectPosition: p.visual.position } : undefined}
    />
  );
}

function Links({ p }: { p: Project }) {
  if (!p.live && !p.code) return <p className="mono faint private">Private client work</p>;
  return (
    <div className="project-links">
      {p.live && (
        <a href={p.live} target="_blank" rel="noreferrer" className="link-live">
          {p.liveLabel ?? "Live site"} <Arrow />
        </a>
      )}
      {p.code && (
        <a href={p.code} target="_blank" rel="noreferrer" aria-label={`${p.title} source on GitHub`}>
          <GitHub /> Source
        </a>
      )}
    </div>
  );
}

export default function Projects() {
  return (
    <section id="work" className="section wrap">
      <SectionHead n="03." path="projects" title="Things I've built" />

      <ol className="featured">
        {featured.map((p, i) => (
          <li key={p.title} className={`feature reveal ${i % 2 ? "is-flipped" : ""}`}>
            <div className="feature-visual">
              {p.live ? (
                <a href={p.live} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
                  <Visual p={p} />
                </a>
              ) : (
                <Visual p={p} />
              )}
            </div>
            <div className="feature-body">
              <p className="mono accent feature-kind">{p.kind}</p>
              <h3>{p.title}</h3>
              <div className="feature-card">
                <p>{p.summary}</p>
                {p.detail.length > 0 && (
                  <ul className="arrow-list small">
                    {p.detail.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                )}
              </div>
              <ul className="stack mono">
                {p.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <Links p={p} />
            </div>
          </li>
        ))}
      </ol>

      <div className="quests">
        <h3 className="quests-title reveal">
          Side quests <span className="faint">· built because I wanted to know how, or because it was funny</span>
        </h3>
        <div className="quest-grid">
          {sideQuests.map((p) => (
            <article key={p.title} className="quest reveal">
              <div className="quest-visual">
                <Visual p={p} />
              </div>
              <div className="quest-body">
                <p className="mono accent feature-kind">{p.kind}</p>
                <h4>{p.title}</h4>
                <p>{p.summary}</p>
                <ul className="stack mono">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <Links p={p} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
