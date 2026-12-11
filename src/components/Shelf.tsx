import { useState, type CSSProperties } from "react";
import { shelf } from "../content";
import SectionHead from "./SectionHead";

/** "Robert C. Martin" -> "R. C. Martin"; single names ("Abelson") stay as they are. */
const shortAuthor = (author: string) =>
  author
    .split(" & ")
    .map((name) => {
      const parts = name.trim().split(/\s+/);
      if (parts.length < 2) return name;
      const last = parts.pop();
      return [...parts.map((p) => `${p[0]}.`), last].join(" ");
    })
    .join(" & ");

export default function Shelf() {
  const [open, setOpen] = useState(0);
  const book = shelf[open];

  return (
    <section id="shelf" className="section wrap">
      <SectionHead n="04." path="bookshelf" title="What shaped how I work" />
      <p className="section-intro reveal">
        Not projects exactly. These are the books and courses I keep coming back to, plus the one that started it all. Pull one off the shelf.
      </p>

      <div className="shelf reveal">
        <div className="shelf-row" role="tablist" aria-label="Books and courses">
          {shelf.map((b, i) => (
            <button
              key={b.short}
              role="tab"
              aria-selected={i === open}
              aria-controls="shelf-card"
              id={`spine-${i}`}
              className={`spine ${i === open ? "is-out" : ""} kind-${b.kind.toLowerCase()}`}
              style={{ "--spine": b.colors[0], "--spine-ink": b.colors[1], "--h": `${b.height}%` } as CSSProperties}
              onClick={() => setOpen(i)}
            >
              <span className="spine-title">{b.short}</span>
              <span className="spine-author">{b.kind === "Wargame" ? b.author : shortAuthor(b.author)}</span>
            </button>
          ))}
          <div className="shelf-plant" aria-hidden="true">
            <span />
          </div>
        </div>
        <div className="shelf-board" aria-hidden="true" />

        <div className="shelf-card" id="shelf-card" role="tabpanel" aria-labelledby={`spine-${open}`} key={book.short}>
          <div className="shelf-card-head">
            <span className="chip-kind mono" style={{ background: book.colors[0], color: book.colors[1] }}>
              {book.kind}
            </span>
            <span className="mono faint">{book.status}</span>
          </div>
          <h3>{book.title}</h3>
          <p className="faint">{book.author}</p>
          <blockquote>{book.note}</blockquote>
        </div>
      </div>
    </section>
  );
}
