import { useEffect, useState } from "react";
import { FaGithub, FaYoutube } from "react-icons/fa6";
import { SiArxiv } from "react-icons/si";
import { LINKS } from "./links";
import { Close, Cite, Figures, Footer, Implications, Talk } from "./sections/Closing";
import { Findings } from "./sections/Findings";
import { Data, Hero, Method, Overview, Statement, WhichOne } from "./sections/Opening";

function Nav() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > window.innerHeight * 0.6);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <nav className={`nav ${solid ? "solid" : ""}`}>
      <div className="wrap">
        <a className="nav-brand" href="#top">Temporal <span className="red">Fingerprint</span></a>
        <div className="nav-links">
          <a className="text-link" href="#overview">Overview</a>
          <a className="text-link" href="#findings">Findings</a>
          <a className="text-link" href="#talk">Talk</a>
          <a className="text-link" href="#cite">Cite</a>
          <a className="text-link" href={LINKS.paper} target="_blank" rel="noreferrer">Paper</a>
          <a className="icon-link" href={LINKS.arxiv} target="_blank" rel="noreferrer" aria-label="arXiv"><SiArxiv /></a>
          <a className="icon-link" href={LINKS.video} target="_blank" rel="noreferrer" aria-label="YouTube"><FaYoutube /></a>
          <a className="icon-link" href={LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
        </div>
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <WhichOne />
        <Statement />
        <Overview />
        <Data />
        <Method />
        <Findings />
        <Implications />
        <Talk />
        <Figures />
        <Close />
        <Cite />
      </main>
      <Footer />
    </>
  );
}
