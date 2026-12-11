import { useState, type FormEvent } from "react";
import { site, work } from "../content";
import { GitHub, LinkedIn, Mail } from "./Icons";
import SectionHead from "./SectionHead";

type Status = { state: "idle" | "sending" | "sent" | "error"; message?: string; errors?: Record<string, string> };

export default function Contact() {
  const [status, setStatus] = useState<Status>({ state: "idle" });

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = (await res.json().catch(() => ({}))) as { error?: string; errors?: Record<string, string> };
      if (!res.ok) throw Object.assign(new Error(body.error ?? "Something went wrong."), { errors: body.errors });
      setStatus({ state: "sent" });
    } catch (err) {
      const e2 = err as Error & { errors?: Record<string, string> };
      setStatus({
        state: "error",
        message: e2.errors ? e2.message : `Couldn't send that. Please email me at ${site.email}.`,
        errors: e2.errors,
      });
    }
  };

  const err = (k: string) => status.errors?.[k];

  return (
    <section id="contact" className="section wrap contact">
      <SectionHead n="05." path="contact" title="Work with me" />

      <div className="contact-grid">
        <div className="contact-pitch reveal">
          <h3 className="contact-heading">{work.heading}</h3>
          <p className="muted">{work.sub}</p>
          <ul className="offers">
            {work.offers.map((o, i) => (
              <li key={o.title}>
                <span className="mono accent">{String.fromCharCode(65 + i)}</span>
                <div>
                  <h4>{o.title}</h4>
                  <p>{o.blurb}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="contact-direct">
            Prefer email? <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>

        <div className="contact-form-wrap reveal">
          {status.state === "sent" ? (
            <div className="sent" role="status">
              <p className="mono accent">200 OK</p>
              <h3>Thanks, that's landed.</h3>
              <p className="muted">I'll get back to you within a couple of days.</p>
            </div>
          ) : (
            <form className="form" onSubmit={onSubmit} noValidate>
              <div className="field-row">
                <label className="field">
                  <span>Name</span>
                  <input name="name" autoComplete="name" required aria-invalid={!!err("name")} />
                  {err("name") && <small>{err("name")}</small>}
                </label>
                <label className="field">
                  <span>Email</span>
                  <input name="email" type="email" autoComplete="email" required aria-invalid={!!err("email")} />
                  {err("email") && <small>{err("email")}</small>}
                </label>
              </div>
              <fieldset className="field">
                <legend>What are you after?</legend>
                <div className="pills">
                  {work.types.map((t, i) => (
                    <label key={t.value} className="pill">
                      <input type="radio" name="type" value={t.value} defaultChecked={i === 0} />
                      <span>{t.label}</span>
                    </label>
                  ))}
                </div>
                {err("type") && <small>{err("type")}</small>}
              </fieldset>
              <label className="field">
                <span>Tell me a bit about it</span>
                <textarea
                  name="message"
                  rows={5}
                  required
                  placeholder="What you're building, rough timeline, anything I should know."
                  aria-invalid={!!err("message")}
                />
                {err("message") && <small>{err("message")}</small>}
              </label>
              <label className="hp" aria-hidden="true">
                Company <input name="company" tabIndex={-1} autoComplete="off" />
              </label>
              <div className="form-foot">
                <button className="btn btn-solid" disabled={status.state === "sending"}>
                  {status.state === "sending" ? "Sending…" : "Send it"}
                </button>
                {status.state === "error" && (
                  <p className="form-error" role="alert">
                    {status.message}
                  </p>
                )}
              </div>
            </form>
          )}
        </div>
      </div>

      <footer className="footer">
        <ul className="socials">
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
            <a href={`mailto:${site.email}`} aria-label="Email">
              <Mail />
            </a>
          </li>
        </ul>
        <p className="mono faint">
          Designed & built by {site.name} · {new Date().getFullYear()}
        </p>
      </footer>
    </section>
  );
}
