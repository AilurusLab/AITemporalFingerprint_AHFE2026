import { useState } from "react";
import {
  FaChalkboardUser, FaCheck, FaClipboardCheck, FaCode, FaComments, FaCopy, FaEye, FaFlag, FaGithub, FaGlobe,
  FaHandshake, FaPenNib, FaPlay, FaScaleBalanced, FaUserGraduate, FaYoutube,
} from "react-icons/fa6";
import { Barcode } from "../components/Barcode";
import { Reveal } from "../components/motion";
import { LINKS, img } from "../links";
import { LinkPills } from "./Opening";

export function Implications() {
  const pr = [
    [<FaEye />, "Disclose", "students know what is logged"],
    [<FaScaleBalanced />, "Symmetric", "students see the same timeline"],
    [<FaComments />, "Conversation", "a flag never settles a case"],
    [<FaClipboardCheck />, "Audit first", "test for false positives across subgroups first"],
  ] as const;
  return (
    <section className="paper" id="implications">
      <div className="wrap">
        <Reveal className="eyebrow">Implications</Reveal>
        <Reveal as="h2" className="section-title">A flag opens a conversation, not a verdict</Reveal>
        <Reveal className="section-sub" delay={100}>Temporal evidence flags delegation, not assistance. How it is used matters as much as how accurate it is.</Reveal>
        <div className="implications">
          <Reveal>
            <div className="convo" style={{ background: "var(--white)" }}>
              <div className="flagwrap" style={{ paddingTop: 30 }}>
                <Reveal fx="zoom" delay={1500} className="flagicon" style={{ left: "57%" }}><FaFlag /></Reveal>
                <Barcode tokens={[6, 4, { gap: 12 }, 5, 3, { ai: 95 }, 4, 6, 3]} height={56} seed={61} start={200} duration={1200} />
              </div>
              <div className="people">
                <Reveal fx="fade" delay={1800}><FaChalkboardUser size={46} title="instructor" /></Reveal>
                <div className="bubbles">
                  <Reveal fx="rise" delay={2100} className="bubble q">What happened here?</Reveal>
                  <Reveal fx="rise" delay={2700} className="bubble a" style={{ background: "var(--paper)" }}>Let me walk you through it</Reveal>
                </div>
                <Reveal fx="fade" delay={1800}><FaUserGraduate size={46} title="student" /></Reveal>
              </div>
            </div>
            <Reveal className="fortyfive" delay={300}>
              <b>45 s</b>
              <span>autosave logs are enough: every feature works on coarse, content-free snapshots. <b style={{ fontFamily: "var(--sans)", fontSize: "inherit", color: "inherit" }}>No new surveillance.</b></span>
            </Reveal>
          </Reveal>
          <div className="principles">
            {pr.map(([ico, h, t], i) => (
              <Reveal key={h} fx="left" delay={300 + i * 180} className="principle">
                <div className="ic">{ico}</div>
                <div><b>{h}</b><span>{t}</span></div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Talk() {
  const [playing, setPlaying] = useState(false);
  const [thumb, setThumb] = useState(`https://i.ytimg.com/vi/${LINKS.videoId}/maxresdefault.jpg`);
  return (
    <section className="dark" id="talk">
      <div className="wrap">
        <Reveal className="eyebrow">AHFE 2026 talk</Reveal>
        <Reveal as="h2" className="section-title">Watch the talk</Reveal>
        <Reveal className="section-sub" delay={100}>The full conference presentation, with every animation above in motion.</Reveal>
        <Reveal fx="zoom" delay={200} className="video">
          {playing ? (
            <iframe src={`https://www.youtube-nocookie.com/embed/${LINKS.videoId}?autoplay=1&rel=0`}
              title="Does AI Assistance Leave a Temporal Fingerprint? AHFE 2026 talk"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
          ) : (
            <button onClick={() => setPlaying(true)} aria-label="Play the talk video">
              <img src={thumb} alt="" onError={() => setThumb(`https://i.ytimg.com/vi/${LINKS.videoId}/hqdefault.jpg`)} />
              <span className="play"><FaPlay /></span>
            </button>
          )}
        </Reveal>
        <Reveal fx="fade" className="video-links" delay={300}>
          <a className="pill" href={LINKS.video} target="_blank" rel="noreferrer"><FaYoutube /> Open on YouTube</a>
        </Reveal>
      </div>
    </section>
  );
}

export function Figures() {
  const figs = [
    { f: "fig1_signatures_spectrum.png", w: 6900, h: 5100, n: 2, t: "Temporal signatures and the reliance spectrum.", d: "(a, b) Insertion sizes, human vs. AI, in writing and programming; (c, d) the three-condition reliance spectrum from observable features." },
    { f: "fig2_afterlife.png", w: 4111, h: 2478, narrow: true, n: 3, t: "The afterlife of inserted content.", d: "Share of own and AI-inserted content retained, edited, or discarded in the final artifact." },
    { f: "fig3_example_timelines.png", w: 7500, h: 2280, n: 4, t: "Example timelines.", d: "Cumulative changed characters over time for a minimal-AI, a collaborative, and a simulated delegation session." },
  ];
  return (
    <section className="paper" id="figures">
      <div className="wrap">
        <Reveal className="eyebrow">From the paper</Reveal>
        <Reveal as="h2" className="section-title">Figures</Reveal>
        <Reveal className="section-sub" delay={100}>Generated by the scripts in the repository; click a figure for full resolution.</Reveal>
        <div className="gallery">
          {figs.map((x, i) => (
            <Reveal as="figure" key={x.f} delay={i * 120} className={x.narrow ? "narrow" : ""}>
              <a href={img(x.f)} target="_blank" rel="noreferrer"><img src={img(x.f)} width={x.w} height={x.h} alt={`Figure ${x.n}: ${x.t}`} loading="lazy" /></a>
              <figcaption><b>Figure {x.n}.</b> {x.t} {x.d}</figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Close() {
  return (
    <section className="dark">
      <div className="wrap close-grid">
        <div>
          <Reveal as="h2">Stop judging the product.<br /><span className="red">Start seeing the process.</span></Reveal>
          <div className="tk">
            {[
              [<FaPenNib />, "AI leaves a temporal fingerprint, in prose and in code"],
              [<FaCode />, "Writers keep AI text; programmers rework it"],
              [<FaFlag />, "Timing flags delegation, not assistance"],
            ].map(([ico, t], i) => (
              <Reveal key={i} fx="left" delay={300 + i * 200}><span className="ic">{ico}</span>{t}</Reveal>
            ))}
          </div>
          <Reveal fx="fade" delay={1000} className="next">Next: validation in authentic coursework.</Reveal>
        </div>
        <Reveal fx="zoom" delay={400} className="card">
          <h3><FaHandshake className="red" /> Let’s collaborate</h3>
          <p>We are looking for classrooms and partners to test process visibility in real courses.</p>
          <div className="links">
            <a className="pill" href={LINKS.eduardo} target="_blank" rel="noreferrer"><FaGlobe /> edavalosanaya.github.io</a>
            <a className="pill" href={LINKS.github} target="_blank" rel="noreferrer"><FaGithub /> Code</a>
          </div>
          <div className="faces">
            <img src={img("eduardo.png")} alt="Eduardo Davalos" />
            <img src={img("yike.png")} alt="Yike Zhang" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const BIB = {
  "AHFE 2026": `@inproceedings{davalos2026temporal,
  title     = {Does AI Assistance Leave a Temporal Fingerprint? Detecting Overreliance in AI-Assisted Writing and Programming},
  author    = {Davalos, Eduardo and Zhang, Yike},
  booktitle = {Human Factors in Design, Engineering, and Computing},
  series    = {AHFE Open Access},
  publisher = {AHFE International},
  year      = {2026},
  doi       = {10.54941/ahfe1008353},
  url       = {https://doi.org/10.54941/ahfe1008353}
}`,
  arXiv: `@misc{davalos2026temporal,
  title         = {Does AI Assistance Leave a Temporal Fingerprint? Detecting Overreliance in AI-Assisted Writing and Programming},
  author        = {Eduardo Davalos and Yike Zhang},
  year          = {2026},
  eprint        = {2609.17883},
  archivePrefix = {arXiv},
  primaryClass  = {cs.HC},
  url           = {https://arxiv.org/abs/2609.17883}
}`,
  "Learning Visibility Framework": `@misc{davalos2026measurement,
  title         = {AI Misuse in Education is a Measurement Problem: Toward a Learning Visibility Framework},
  author        = {Eduardo Davalos and Yike Zhang},
  year          = {2026},
  eprint        = {2603.07834},
  archivePrefix = {arXiv}
}`,
};

export function Cite() {
  const [tab, setTab] = useState<keyof typeof BIB>("AHFE 2026");
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(BIB[tab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };
  return (
    <section id="cite">
      <div className="wrap cite">
        <Reveal className="eyebrow">Reference</Reveal>
        <Reveal as="h2" className="section-title" style={{ marginBottom: 40 }}>Cite this work</Reveal>
        <Reveal delay={100}>
          <div className="tabs" role="tablist">
            {(Object.keys(BIB) as (keyof typeof BIB)[]).map((k) => (
              <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{k}</button>
            ))}
          </div>
          <div className="bib">
            <button className="copy" onClick={copy}>{copied ? <><FaCheck /> Copied</> : <><FaCopy /> Copy</>}</button>
            {BIB[tab]}
          </div>
        </Reveal>
        <Reveal fx="fade" className="builds" delay={200}>
          This work builds on the <a href={LINKS.lvf} target="_blank" rel="noreferrer">Learning Visibility Framework</a>.
          The paper is open access under <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/" target="_blank" rel="noreferrer">CC BY-NC-ND 4.0</a>;
          the code is <a href={`${LINKS.github}/blob/main/LICENSE`} target="_blank" rel="noreferrer">MIT-licensed</a>.
        </Reveal>
        <Reveal fx="fade" delay={300} style={{ display: "flex", justifyContent: "center", marginTop: 36 }}>
          <LinkPills />
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div>
          © 2026 Eduardo Davalos &amp; Yike Zhang · <a href={LINKS.trinity} target="_blank" rel="noreferrer">Ailurus Lab</a>, Trinity University ·{" "}
          <a href={LINKS.stmarys} target="_blank" rel="noreferrer">KnotLab</a>, St. Mary’s University
        </div>
        <div className="logos">
          <img src={img("trinity_white.png")} alt="Trinity University" />
          <img src={img("stmarys_white.png")} alt="St. Mary's University" />
        </div>
      </div>
    </footer>
  );
}
