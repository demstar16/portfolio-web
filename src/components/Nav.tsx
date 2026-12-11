import { useEffect, useState } from "react";
import { site } from "../content";

const links = [
  ["about", "About"],
  ["experience", "Experience"],
  ["work", "Projects"],
  ["shelf", "Bookshelf"],
] as const;

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`nav ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`} aria-label="Main">
      <div className="nav-inner wrap">
        <a href="#top" className="nav-logo" aria-label={`${site.name}, back to top`}>
          <span className="accent">~/</span>dsons
        </a>
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span className="sr-only">Menu</span>
        </button>
        <ul id="nav-links" className="nav-links">
          {links.map(([id, label], i) => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setOpen(false)}>
                <span className="accent">0{i + 1}.</span> {label}
              </a>
            </li>
          ))}
          <li>
            <a href={site.resume} download="Dempsey-Thompson-Resume.pdf" onClick={() => setOpen(false)}>
              Résumé
            </a>
          </li>
          <li>
            <a className="btn btn-sm" href="#contact" onClick={() => setOpen(false)}>
              Work with me
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
