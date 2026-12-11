import Hero from "./components/Hero";
import Nav from "./components/Nav";
export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="backdrop" aria-hidden="true" />
      <Nav />
      <main id="main">
        <Hero />
      </main>
    </>
  );
}
