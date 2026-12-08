import { FaArrowRight, FaBookOpen, FaCode, FaFileLines, FaGithub, FaKeyboard, FaPenNib, FaRobot, FaStopwatch, FaYoutube } from "react-icons/fa6";
import { SiArxiv } from "react-icons/si";
import { Barcode } from "../components/Barcode";
import { Reveal, Stage } from "../components/motion";
import { LINKS, img } from "../links";

export function LinkPills() {
  return (
    <div className="links">
      <a className="pill primary" href={LINKS.paper} target="_blank" rel="noreferrer"><FaFileLines /> Paper</a>
      <a className="pill" href={LINKS.arxiv} target="_blank" rel="noreferrer"><SiArxiv /> arXiv</a>
      <a className="pill" href={LINKS.github} target="_blank" rel="noreferrer"><FaGithub /> Code</a>
      <a className="pill" href="#talk"><FaYoutube /> Talk</a>
    </div>
  );
}

export function Hero() {
  return (
    <section className="dark hero" id="top">
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <Reveal fx="fade" className="hero-label">AHFE 2026 · Hawai‘i</Reveal>
            <Reveal as="h1" delay={100}>
              Does AI Assistance Leave a <span className="red">Temporal Fingerprint?</span>
            </Reveal>
            <Reveal className="hero-sub" delay={450}>
              Detecting overreliance in AI-assisted writing and programming, from timing alone.
            </Reveal>
            <Reveal delay={700}><LinkPills /></Reveal>
            <Reveal fx="fade" delay={900} className="hero-venue">
              In <a href={LINKS.doi} target="_blank" rel="noreferrer"><i>Human Factors in Design, Engineering, and Computing</i></a>, AHFE Open Access, 2026.
              DOI 10.54941/ahfe1008353
            </Reveal>
          </div>
          <div className="authors">
            <Reveal fx="zoom" delay={700} className="author">
              <img src={img("eduardo.png")} alt="Eduardo Davalos" />
              <div className="name"><a href={LINKS.eduardo} target="_blank" rel="noreferrer">Eduardo Davalos</a></div>
              <div className="aff">Trinity University</div>
              <a href={LINKS.trinity} target="_blank" rel="noreferrer"><img className="logo" src={img("trinity_white.png")} alt="Trinity University" /></a>
            </Reveal>
            <Reveal fx="zoom" delay={850} className="author">
              <img src={img("yike.png")} alt="Yike Zhang" />
              <div className="name"><a href={LINKS.yike} target="_blank" rel="noreferrer">Yike Zhang</a></div>
              <div className="aff">St. Mary’s University</div>
              <a href={LINKS.stmarys} target="_blank" rel="noreferrer"><img className="logo" src={img("stmarys_white.png")} alt="St. Mary's University" /></a>
            </Reveal>
          </div>
        </div>
        <div className="hero-barcode">
          <Barcode color="#E8E8E8" seed={11} height={56} start={1000} duration={2600} labelSize={16}
            tokens={[7, 4, 9, { gap: 20 }, 5, 8, { ai: 110, label: "AI" }, 3, 6, { gap: 25 }, 9, 4, 7, 5, { gap: 15 }, 8, 6, 3, 7, { gap: 18 }, 5, 9, 4, 6]} />
          <Reveal fx="fade" delay={3400} className="cap">each bar = a keystroke</Reveal>
        </div>
        <div className="scroll-cue" />
      </div>
    </section>
  );
}

function Skeleton({ widths }: { widths: number[] }) {
  return <>{widths.map((w, i) => <div key={i} className="skel" style={{ width: `${w}%` }} />)}</>;
}

export function WhichOne() {
  return (
    <section className="paper">
      <div className="wrap">
        <Reveal as="h2" className="section-title">Which one did the student actually write?</Reveal>
        <Reveal className="section-sub" delay={150}>Two polished essays. The finished product cannot tell you. The keystrokes can.</Reveal>
        <div className="essays">
          {[
            { tag: "A", title: "How AI Is Changing the Way I Think", time: "0:07", red: true,
              tokens: [{ ai: 150, label: "pasted" }, { gap: 6 }, 2] as const, widths: [100, 96, 100, 88, 100, 93, 61, 0, 100, 97, 100, 74] },
            { tag: "B", title: "Learning to Swim at Nineteen", time: "41:26", red: false,
              tokens: [5, 3, { gap: 10 }, 6, 2, { del: 3 }, 4, 7, { gap: 14 }, 3, 5, 6, { del: 2 }, 4] as const, widths: [100, 92, 100, 97, 84, 0, 100, 95, 100, 89, 100, 58] },
          ].map((e, i) => (
            <Reveal key={e.tag} delay={250 + i * 200}>
              <div className="essay-card">
                <div className="tag">{e.tag}</div>
                <h4>{e.title}</h4>
                <Skeleton widths={e.widths.filter(Boolean)} />
              </div>
              <div className="essay-time">
                <Reveal fx="zoom" delay={1000 + i * 400} className={`clock ${e.red ? "red" : ""}`}><FaStopwatch />{e.time}</Reveal>
                <Barcode tokens={[...e.tokens]} height={34} seed={3 + i} start={1100 + i * 400} duration={900} labelSize={13} minWidth={150} />
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="verdict" delay={2200}>
          Essay <b>A</b> arrived in <span className="red serif"><b>seven seconds</b></span>, one paste. Essay <b>B</b> took <b className="serif">41 minutes</b> of typing, pausing and revising.
        </Reveal>
      </div>
    </section>
  );
}

export function Statement() {
  return (
    <section className="dark statement">
      <div className="wrap">
        <Reveal as="h2">The product hides the learning.</Reveal>
        <Reveal as="h2" className="red" delay={500}>The process reveals it.</Reveal>
        <div className="barcode-wrap">
          <Barcode color="#E8E8E8" seed={21} height={64} start={300} duration={2400} labelSize={16}
            tokens={[8, 5, { gap: 30 }, 6, 9, { gap: 30 }, 4, { del: 4 }, 7, { gap: 30 }, 5, 8, { ai: 120, label: "AI" }, 6, 4, { gap: 30 }, 7, 5]}
            annotations={[
              { span: 0, text: "burst" }, { span: 2, text: "pause ≥ 2 s" }, { span: 4, text: "revision", pos: "bottom" },
              { span: 10, text: "AI insertion", color: "var(--red)" },
            ]} />
        </div>
        <Reveal className="cap" delay={2600}>
          Keystroke logs make the learning process visible, <span className="red">without reading a single word.</span>
        </Reveal>
      </div>
    </section>
  );
}

export function Overview() {
  return (
    <section id="overview">
      <div className="wrap">
        <Reveal className="eyebrow">Abstract</Reveal>
        <Reveal as="h2" className="section-title">Three questions</Reveal>
        <div className="abstract">
          <Reveal delay={150}>
            <p>
              Generative AI has made the finished essay or program unreliable evidence of student learning, and AI detectors that
              judge only the final product are inaccurate and ethically contentious. Process data offers an alternative, but prior
              work covers only English essay writing. We ask whether AI assistance carries a <b>temporal signature</b>, whether it
              <b> generalizes from writing to programming</b>, and whether it distinguishes <b>ordinary collaboration from wholesale delegation</b>.
            </p>
            <p>
              We analyze three public corpora (CoAuthor, RealHumanEval and a pre-LLM CS1 baseline) and compare minimal-AI work,
              collaborative AI use and simulated wholesale delegation. Every feature is computed from <b>timing alone</b>, with no text content and no AI labels.
            </p>
          </Reveal>
          <Reveal fx="fade" delay={300} className="keywords">
            {["AI in Education", "Academic Integrity", "AI Overreliance", "Keystroke Logging", "Learning Analytics", "Cognitive Offloading"].map((k) => <span key={k}>{k}</span>)}
          </Reveal>
        </div>

        <div className="questions">
          {[
            { q: "Does AI leave a temporal signature?", lab: "Minimal AI", tokens: [6, 4, 7, { gap: 10 }, 5, 8, 3, 6], c: "" },
            { q: "Does it generalize from writing to code?", lab: "Collaborative AI", tokens: [4, { ai: 9 }, 3, 5, { ai: 11 }, 4, { ai: 8 }, 6, { ai: 10 }, 3], c: "" },
            { q: "Can timing separate collaboration from delegation?", lab: "Wholesale delegation", tokens: [{ ai: 130 }, 4, 3], c: "red" },
          ].map((x, i) => (
            <Reveal key={i} className="question" delay={i * 250}>
              <div className="q"><span className="num">{i + 1}</span><span className="qt">{x.q}</span></div>
              <Barcode tokens={x.tokens as never} height={56} seed={31 + i} start={300 + i * 250} duration={900} minWidth={175} />
              <div className={`lab ${x.c}`}>{x.lab}</div>
            </Reveal>
          ))}
        </div>
        <Reveal fx="fade" delay={1000} className="spectrum-arrow"><div className="line" />more reliance on AI</Reveal>
      </div>
    </section>
  );
}

export function Data() {
  const cards = [
    { ico: <FaPenNib />, big: "1,447", what: "writing sessions", src: <>CoAuthor, <a href="https://coauthor.stanford.edu" target="_blank" rel="noreferrer">Lee et al. 2022</a>; GPT-3 suggestions</>,
      tokens: [4, { ai: 14 }, 3, 5, { ai: 9 }, 4] },
    { ico: <FaCode />, big: "219", what: "programming traces", src: <>RealHumanEval, <a href="https://huggingface.co/datasets/hsseinmz/realhumaneval" target="_blank" rel="noreferrer">Mozannar et al. 2025</a>; Copilot-style autocomplete + chat</>,
      tokens: [3, 5, { ai: 16 }, 4, 3] },
    { ico: <FaKeyboard />, big: "5.1M", what: "pre-LLM keystrokes", src: <>CS1 2019, <a href="https://doi.org/10.7910/DVN/6BPCXN" target="_blank" rel="noreferrer">Edwards et al. 2023</a>; human-only baseline</>,
      tokens: [5, 4, 6, 3, 5] },
    { ico: <FaRobot />, big: "550", what: "simulated delegations", src: <>400 writing, 150 code; wholesale paste, then cosmetic edits</>,
      tokens: [{ ai: 60 }, 2, 3], sim: true },
  ];
  return (
    <section className="paper" id="data">
      <div className="wrap">
        <Reveal className="eyebrow">Data</Reveal>
        <Reveal as="h2" className="section-title">Three public corpora + one simulation</Reveal>
        <Reveal className="section-sub" delay={100}>All three datasets are public. Delegation is simulated: wholesale pasting of AI output followed by cosmetic edits.</Reveal>
        <div className="corpora">
          {cards.map((c, i) => (
            <Reveal key={i} delay={i * 150} className={`corpus ${c.sim ? "sim" : ""}`}>
              <div className="ico">{c.ico}</div>
              <div className="big">{c.big}</div>
              <div className="what">{c.what}</div>
              <div className="src">{c.src}</div>
              <Barcode tokens={c.tokens as never} height={28} seed={41 + i} start={400 + i * 150} duration={700} minWidth={90} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Method() {
  return (
    <section id="method">
      <div className="wrap">
        <Reveal className="eyebrow">Method</Reveal>
        <Reveal as="h2" className="section-title">From keystrokes to evidence</Reveal>
        <Reveal className="section-sub" delay={100}>Content-free and label-free: only when characters were inserted or deleted, never what they said.</Reveal>
        <Stage className="steps">
          <Reveal className="step" delay={0}>
            <h3><span>1</span>Log</h3>
            <Barcode tokens={[6, 3, { gap: 8 }, 5, 4, { del: 2 }, 3]} height={50} seed={51} start={200} duration={800} />
            <div className="cap">timestamped inserts &amp; deletes</div>
          </Reveal>
          <Reveal className="step" delay={300}>
            <h3><span>2</span>Segment</h3>
            <Barcode tokens={[6, { gap: 16, split: true }, 4, 3, { gap: 16, split: true }, 5, 2]} height={50} seed={51} start={500} duration={800} />
            <div className="cap">bursts split at ≥ 2 s pauses</div>
          </Reveal>
          <Reveal className="step" delay={600}>
            <h3><span>3</span>Measure</h3>
            <div className="measure-pills">
              {["burst size", "pauses", "deletions", "survival"].map((m, i) => <Reveal key={m} as="span" fx="zoom" delay={800 + i * 120}>{m}</Reveal>)}
            </div>
            <div className="cap">observable timing features</div>
          </Reveal>
          <Reveal className="step" delay={900}>
            <h3><span>4</span>Classify</h3>
            <div className="classes">
              <Reveal fx="left" delay={1100}><i />minimal</Reveal>
              <Reveal fx="left" delay={1220}><i style={{ background: "var(--soft)" }} />collaborative</Reveal>
              <Reveal fx="left" delay={1340} className="red"><i style={{ background: "var(--red)", borderColor: "var(--red)" }} />delegation</Reveal>
            </div>
            <div className="cap">random forest, 5-fold CV</div>
          </Reveal>
        </Stage>
        <Reveal as="figure" className="figure" delay={200}>
          <img src={img("fig0_methods_overview.png")} width={6804} height={2184} alt="Study overview: four datasets feed within-author comparisons, content-survival analysis, and three-class classification" loading="lazy" />
          <figcaption>Figure 1 of the paper: study overview. Red marks AI-origin content.</figcaption>
        </Reveal>
        <Reveal fx="fade" className="video-links" delay={200}>
          <a href="#findings" className="grey" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><FaBookOpen /> Read the findings <FaArrowRight /></a>
        </Reveal>
      </div>
    </section>
  );
}
