import type { CSSProperties } from "react";
import { FaCircleCheck, FaCode, FaEyeSlash, FaKeyboard, FaPenNib } from "react-icons/fa6";
import { CountUp, Reveal, Stage } from "../components/motion";
import spectrum from "../data/spectrum.json";
import timelines from "../data/timelines.json";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

function Head({ no, title, sub }: { no: number; title: string; sub: string }) {
  return (
    <>
      <Reveal fx="fade" className="finding-no">Finding {no}</Reveal>
      <Reveal as="h2" className="section-title">{title}</Reveal>
      <Reveal className="section-sub" delay={120}>{sub}</Reveal>
    </>
  );
}

/* ---------------- 1. AI arrives in chunks ---------------- */
function Chunks() {
  const MAX = 188;
  const panels = [
    { lab: "Writing", ico: <FaPenNib />, own: 36, ai: 68, mult: "1.9×", z: 1.13 },
    { lab: "Programming", ico: <FaCode />, own: 51, ai: 188, mult: "3.7×", z: 3.54 },
  ];
  return (
    <div className="wrap finding">
      <Head no={1} title="AI arrives in chunks"
        sub="Characters per AI insertion vs. the same author’s own typing. The signature generalizes from prose to code." />
      <div className="chunks">
        {panels.map((p, i) => (
          <Stage key={p.lab} threshold={0.4}>
            <div className="panel-head">{p.ico}{p.lab}<span className="mult"><Reveal as="span" fx="zoom" delay={1100 + i * 300}>{p.mult}</Reveal></span></div>
            <div className="barchart">
              {[["own typing", p.own, "var(--ink)"], ["AI", p.ai, "var(--red)"]].map(([lab, v, col], k) => (
                <div className="barcol" key={lab as string}>
                  <div className="v" style={{ color: col as string }}><CountUp to={v as number} delay={i * 300 + k * 400} duration={1000} /></div>
                  <div className="bar" style={{ height: `${((v as number) / MAX) * 85}%`, background: col as string, ...d(i * 300 + k * 400) }} />
                </div>
              ))}
            </div>
            <div className="barlabels"><span>own typing</span><span>AI</span></div>
            <div className="dz">paired <i>d</i><sub>z</sub> = {p.z}</div>
          </Stage>
        ))}
        <Reveal className="callout" delay={600}>
          <FaKeyboard />
          <div className="big"><CountUp to={0.2} decimals={1} suffix="%" delay={900} /></div>
          <div className="t">of pre-LLM student traces ever inserted over 100 characters at once</div>
          <div className="s">CS1 2019 baseline, 1,331 traces</div>
        </Reveal>
      </div>
      <Reveal className="note" fx="fade">Code: characters inserted per 15–45 s editor snapshot (RealHumanEval). Writing: exact provenance of every GPT-3 insertion (CoAuthor).</Reveal>
    </div>
  );
}

/* ---------------- 2. Writers keep AI text, coders rework it ---------------- */
function Waffle({ keep }: { keep: number }) {
  return (
    <div className="waffle" role="img" aria-label={`${keep} of 100 squares kept`}>
      {Array.from({ length: 100 }, (_, k) => {
        // fill column-major from the bottom-left so survivors sit together
        const c = Math.floor(k / 10), r = 9 - (k % 10);
        const gone = k >= keep;
        return <i key={k} className={gone ? "gone" : ""}
          style={{ gridColumn: c + 1, gridRow: r + 1, "--a": `${k * 7}ms`, "--b": gone ? `${900 + (k - keep) * 16}ms` : "0ms" } as CSSProperties} />;
      })}
    </div>
  );
}

function Afterlife() {
  const W = [
    { lab: "Writing", tool: "GPT-3 suggestions", ico: <FaPenNib />, keep: 93, sub: "of AI text survived to the final essay" },
    { lab: "Programming", tool: "Copilot-style autocomplete", ico: <FaCode />, keep: 14, sub: "of accepted AI code survived intact" },
  ];
  return (
    <div className="wrap finding">
      <Head no={2} title="Writers keep AI text, coders rework it"
        sub="The afterlife of AI content: each square is 1% of what the AI inserted." />
      <div className="waffles">
        {W.map((w, i) => (
          <Stage key={w.lab} threshold={0.4}>
            <div className="panel-head">{w.ico}{w.lab}<span className="tool">{w.tool}</span></div>
            <div className="waffle-row">
              <Waffle keep={w.keep} />
              <div className="waffle-stat">
                <div className="big"><CountUp to={w.keep} suffix="%" delay={900 + i * 200} duration={1300} /></div>
                <div className="t">{w.sub}</div>
              </div>
            </div>
          </Stage>
        ))}
      </div>
      <Reveal fx="fade" className="legend">
        <span><i style={{ background: "var(--red)" }} />AI-inserted</span>
        <span><i style={{ background: "var(--gone)" }} />later deleted or reworked</span>
      </Reveal>
      <Reveal className="takeaway">
        One candidate explanation is verification pressure: code has to run, prose does not. Writing may be the higher-risk medium for silent delegation.
      </Reveal>
    </div>
  );
}

/* ---------------- 3. Delegation has a shape ---------------- */
type TL = { pts: number[][]; ai: number[][] };
const TLS = timelines as Record<string, TL>;

function Timeline({ k, lab, sub, col, delay }: { k: string; lab: string; sub: string; col: string; delay: number }) {
  const W = 300, H = 320, xMax = 11, yMax = 2200, DUR = 2600;
  const P = TLS[k].pts.map(([m, c]) => [(m / xMax) * W, H - (c / yMax) * H]);
  const cum = [0];
  for (let i = 1; i < P.length; i++) cum.push(cum[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const total = cum[cum.length - 1];
  const path = P.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join("");
  const marks = (TLS[k].ai ?? []).map(([m, c]) => {
    const x = (m / xMax) * W, y = H - (c / yMax) * H;
    let best = 0;
    P.forEach((p, i) => { if (Math.hypot(p[0] - x, p[1] - y) < Math.hypot(P[best][0] - x, P[best][1] - y)) best = i; });
    return { x, y, t: delay + (cum[best] / total) * DUR };
  });
  return (
    <div className="tl">
      <div className="tl-head"><b style={{ color: col }}>{lab}</b><i>{sub}</i></div>
      <svg viewBox={`-2 -8 ${W + 10} ${H + 10}`} role="img" aria-label={`${lab}: cumulative characters written over 11 minutes`}>
        <line x1={0} y1={H} x2={W} y2={H} stroke="var(--soft)" />
        <line x1={0} y1={0} x2={0} y2={H} stroke="var(--soft)" />
        <path className="curve" d={path} stroke={col} pathLength={1} style={d(delay)} />
        {marks.map((m, i) => <circle key={i} className="aidot" cx={m.x} cy={m.y} r={6} style={d(m.t)} />)}
      </svg>
    </div>
  );
}

function Shape() {
  return (
    <div className="wrap finding">
      <Head no={3} title="Delegation has a shape"
        sub="Cumulative characters written over a session. Real minimal-AI and collaborative sessions climb steadily; delegation jumps." />
      <Stage className="timelines" threshold={0.35}>
        <Timeline k="minimal" lab="Minimal AI" sub="real session" col="var(--ink)" delay={0} />
        <Timeline k="collab" lab="Collaborative AI" sub="real session" col="var(--ink)" delay={500} />
        <Timeline k="deleg" lab="Delegation" sub="simulated" col="var(--red)" delay={1000} />
      </Stage>
      <div className="tl-axes"><span>time (0–11 min) →</span><span className="legend" style={{ margin: 0 }}><span><i className="dot" style={{ background: "var(--red)" }} />AI suggestion accepted</span></span><span>↑ characters written</span></div>
    </div>
  );
}

/* ---------------- 4. Delegation gets caught ---------------- */
function Caught() {
  const COLS = 48, N = 1447, S = 10, RED = 23 * COLS + 42;
  const rows = Math.ceil(N / COLS);
  return (
    <div className="wrap finding">
      <Head no={4} title="Delegation gets caught"
        sub="A random forest using only timing features separates simulated delegation from authentic work, and almost never flags real work." />
      <Stage className="caught" threshold={0.35}>
        <div className="f1">
          <div className="k">Delegation detected (F1)</div>
          <div className="row"><span className="v"><CountUp to={0.998} decimals={3} duration={1600} /></span><span className="l">writing</span></div>
          <div className="row"><span className="v"><CountUp to={0.997} decimals={3} duration={1600} delay={300} /></span><span className="l">code</span></div>
        </div>
        <div className="dotfield">
          <svg viewBox={`0 0 ${COLS * S} ${rows * S}`} role="img" aria-label="1,447 dots, one per real writing session; one is red">
            <g className="dots" fill="#C4C4C4">
              {Array.from({ length: N }, (_, i) => i === RED ? null :
                <circle key={i} cx={(i % COLS) * S + S / 2} cy={Math.floor(i / COLS) * S + S / 2} r={3.1} />)}
            </g>
            <g className="flag" style={d(2000)}>
              <circle cx={(RED % COLS) * S + S / 2} cy={Math.floor(RED / COLS) * S + S / 2} r={3.4} fill="var(--red)" />
              <circle cx={(RED % COLS) * S + S / 2} cy={Math.floor(RED / COLS) * S + S / 2} r={13} fill="none" stroke="var(--red)" strokeWidth={1.6} />
            </g>
          </svg>
          <Reveal fx="fade" delay={2300} className="cap"><b className="red">1 of 1,447</b> real writing sessions flagged (0.07%). In code, <b>1 of 219</b> (0.46%).</Reveal>
        </div>
      </Stage>
      <Reveal className="note" fx="fade">The delegation condition is simulated, so these results establish sensitivity, not field accuracy.</Reveal>
    </div>
  );
}

/* ---------------- 5. Collaboration blends in ---------------- */
function Blend() {
  const W = 460, H = 290, X0 = 50, X1 = 4000, Y1 = 24;
  const xAt = (v: number) => (W * (Math.log10(v) - Math.log10(X0))) / (Math.log10(X1) - Math.log10(X0));
  const yAt = (v: number) => H - H * (Math.min(v, Y1) / Y1);
  const pts = spectrum as number[][];
  const layers: [number, string, number][] = [[1, "var(--ink)", 0], [0, "#9A9A9A", 700], [2, "var(--red)", 1500]];
  const bars: [string, number, string, string, number][] = [
    ["Minimal vs. collaborative, writing", 0.39, "0.39", "var(--ink)", 300],
    ["Minimal vs. collaborative, code", 0.17, "0.17", "var(--ink)", 600],
    ["Real work vs. delegation", 0.99, "0.98–1.00", "var(--red)", 1600],
  ];
  return (
    <div className="wrap finding">
      <Head no={5} title="Collaboration blends in, and that’s okay"
        sub="Each dot is a writing session, placed by two timing features. Permitted AI use overlaps with minimal-AI work; delegation lands far away." />
      <Stage className="blend" threshold={0.3}>
        <div className="scatter">
          <svg viewBox={`-40 -26 ${W + 50} ${H + 62}`} role="img" aria-label="Scatter plot of largest burst versus pause rate for writing sessions">
            <text x={-36} y={-12}>↑ pauses ≥ 2 s per 100 events</text>
            <line x1={0} y1={0} x2={0} y2={H} stroke="var(--soft)" />
            <line x1={0} y1={H} x2={W} y2={H} stroke="var(--soft)" />
            {[0, 10, 20].map((v) => <text key={v} x={-8} y={yAt(v) + 4} textAnchor="end">{v}</text>)}
            {[[100, "100"], [1000, "1,000"]].map(([v, l]) => <text key={l} x={xAt(v as number)} y={H + 16} textAnchor="middle">{l}</text>)}
            <text x={W / 2} y={H + 34} textAnchor="middle">largest single burst (characters) →</text>
            {layers.map(([c, col, delay]) => (
              <g key={c} className="layer" fill={col} fillOpacity={c === 1 ? 0.45 : 0.6} style={d(delay)}>
                {pts.filter((p) => p[2] === c).map((p, i) => <circle key={i} cx={xAt(Math.max(p[0], X0))} cy={yAt(p[1])} r={2.3} />)}
              </g>
            ))}
          </svg>
          <div className="legend">
            <span><i className="dot" style={{ background: "#9A9A9A" }} />minimal AI (n = 194)</span>
            <span><i className="dot" style={{ background: "var(--ink)" }} />collaborative (n = 1,253)</span>
            <span className="red"><i className="dot" style={{ background: "var(--red)" }} />delegation, sim. (n = 400)</span>
          </div>
        </div>
        <div>
          <div className="sep-hdr">How separable? (0 = overlap, 1 = apart)</div>
          {bars.map(([lab, v, vl, col, delay]) => (
            <div className="sep" key={lab}>
              <div className="lab" style={{ color: col }}>{lab}</div>
              <div className="track">
                <div className="tr"><div className="fill" style={{ width: `${v * 100}%`, background: col, ...d(delay) }} /></div>
                <span className="val" style={{ color: col }}>{vl}</span>
              </div>
            </div>
          ))}
          <div className="checks">
            <Reveal fx="left" delay={300}><FaCircleCheck />Permitted AI use isn’t flagged</Reveal>
            <Reveal fx="left" delay={450}><FaEyeSlash />Verbatim AI text is invisible to timing</Reveal>
          </div>
        </div>
      </Stage>
      <Reveal className="note" fx="fade">Separation is Cliff’s |δ| on the dominant feature. Writers kept AI prose verbatim, yet it arrived in small, evaluated increments, so timing covers only the delegation end of the spectrum.</Reveal>
    </div>
  );
}

export function Findings() {
  return (
    <section id="findings" style={{ padding: 0 }}>
      <Chunks />
      <Afterlife />
      <Shape />
      <Caught />
      <Blend />
    </section>
  );
}
