import { useRef, useState, type KeyboardEvent } from "react";
import { experience } from "../content";
import SectionHead from "./SectionHead";

export default function Experience() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const job = experience[active];

  const onKey = (e: KeyboardEvent) => {
    const dir = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    const next = (active + dir + experience.length) % experience.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="experience" className="section wrap">
      <SectionHead n="02." path="experience" title="Where I've worked" />
      <div className="xp reveal">
        <div className="xp-tabs" role="tablist" aria-label="Employers" aria-orientation="vertical" onKeyDown={onKey}>
          {experience.map((j, i) => (
            <button
              key={j.company}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`xp-tab-${i}`}
              aria-selected={i === active}
              aria-controls="xp-panel"
              tabIndex={i === active ? 0 : -1}
              className={`xp-tab ${i === active ? "is-active" : ""}`}
              onClick={() => setActive(i)}
            >
              {j.company}
            </button>
          ))}
        </div>

        <div className="xp-panel" role="tabpanel" id="xp-panel" aria-labelledby={`xp-tab-${active}`} key={job.company}>
          <h3 className="xp-company">
            <span className="accent">@</span> {job.company}
          </h3>
          {job.blurb && <p className="xp-blurb">{job.blurb}</p>}
          <ol className={`xp-roles ${job.roles.length > 1 ? "is-timeline" : ""}`}>
            {job.roles.map((r) => (
              <li key={r.org + r.title} className="xp-role">
                {r.org && <p className="mono xp-org">{r.org}</p>}
                <div className="xp-role-head">
                  <h4>{r.title}</h4>
                  <span className="mono faint">{r.date}</span>
                </div>
                <ul className="arrow-list">
                  {r.points.map((p) => (
                    <li key={p.slice(0, 30)}>{p}</li>
                  ))}
                </ul>
                {r.tags && (
                  <ul className="chips">
                    {r.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
