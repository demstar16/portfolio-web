export default function SectionHead({ n, path, title }: { n: string; path: string; title: string }) {
  return (
    <header className="section-head reveal">
      <p className="section-path">
        <span className="accent">{n}</span> ~/{path}
      </p>
      <h2>{title}</h2>
    </header>
  );
}
