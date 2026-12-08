import type { CSSProperties } from "react";
import { useInView } from "./motion";

/* The deck's visual motif: a keystroke "barcode".
   number       -> a cluster of n human keystroke bars
   {ai: w}      -> an AI insertion block of width w (optionally labelled)
   {gap: w}     -> a pause (with split: true, drawn as a dashed burst boundary)
   {del: n}     -> n short deletion bars hanging below the baseline              */
export type Token = number | { ai: number; label?: string } | { gap: number; split?: boolean } | { del: number };

export type Annotation = { span: number; text: string; pos?: "top" | "bottom"; color?: string; italic?: boolean };

const BW = 2.8, BG = 3.2, CG = 13;

function rng(seed: number) {
  let t = seed;
  return () => { t = (t * 1664525 + 1013904223) % 4294967296; return t / 4294967296; };
}

type Item =
  | { kind: "bar"; x: number; h: number }
  | { kind: "ai"; x: number; w: number; label?: string }
  | { kind: "del"; x: number }
  | { kind: "split"; x: number };

function layout(tokens: Token[], h: number, seed: number) {
  const r = rng(seed);
  const items: Item[] = [];
  const spans: { x0: number; x1: number }[] = [];
  let cx = 0;
  for (const t of tokens) {
    const sx = cx;
    if (typeof t === "number") {
      for (let i = 0; i < t; i++) { items.push({ kind: "bar", x: cx, h: h * (0.72 + 0.28 * r()) }); cx += BW + BG; }
      cx += CG - BG;
      spans.push({ x0: sx, x1: cx - CG });
    } else if ("ai" in t) {
      items.push({ kind: "ai", x: cx, w: t.ai, label: t.label });
      cx += t.ai + CG;
      spans.push({ x0: sx, x1: sx + t.ai });
    } else if ("gap" in t) {
      spans.push({ x0: sx - CG, x1: cx + t.gap });
      if (t.split) items.push({ kind: "split", x: cx + t.gap / 2 - CG / 2 });
      cx += t.gap;
    } else {
      for (let i = 0; i < t.del; i++) { items.push({ kind: "del", x: cx }); cx += BW + BG; }
      cx += CG - BG;
      spans.push({ x0: sx, x1: cx - CG });
    }
  }
  return { items, spans, width: Math.max(1, cx - CG) };
}

export function Barcode({
  tokens, height = 60, seed = 7, color = "var(--ink)", aiColor = "var(--red)", delColor = "var(--grey)",
  start = 0, duration = 1600, annotations = [], className = "", title, labelSize = 15, minWidth,
}: {
  tokens: Token[]; height?: number; seed?: number; color?: string; aiColor?: string; delColor?: string;
  start?: number; duration?: number; annotations?: Annotation[]; className?: string; title?: string;
  labelSize?: number; minWidth?: number;
}) {
  const [ref, inView] = useInView<SVGSVGElement>(0.3);
  const { items, spans, width: w0 } = layout(tokens, height, seed);
  const width = Math.max(w0, minWidth ?? 0);
  const hasBelow = items.some((i) => i.kind === "del") || annotations.some((a) => a.pos === "bottom");
  const top = annotations.some((a) => a.pos !== "bottom") ? 24 : 2;
  const bottom = hasBelow ? (annotations.some((a) => a.pos === "bottom") ? 40 : height * 0.36) : 2;
  const delay = (x: number) => ({ "--d": `${Math.round(start + (x / w0) * duration)}ms` }) as CSSProperties;

  return (
    <svg ref={ref} className={`barcode ${inView ? "in" : ""} ${className}`} viewBox={`0 ${-top} ${width} ${height + top + bottom}`} preserveAspectRatio="xMinYMid meet"
      role="img" aria-label={title ?? "Keystroke timeline: each bar is a keystroke, red blocks are AI insertions"}>
      {items.map((it, i) => {
        if (it.kind === "bar") return <rect key={i} className="b" x={it.x} y={height - it.h} width={BW} height={it.h} fill={color} style={delay(it.x)} />;
        if (it.kind === "del") return <rect key={i} className="b del" x={it.x} y={height + 4} width={BW} height={height * 0.28} fill={delColor} style={delay(it.x)} />;
        if (it.kind === "split") return <line key={i} className="b" x1={it.x} x2={it.x} y1={-6} y2={height + 6} stroke="var(--red)" strokeWidth={1.2} strokeDasharray="4 3" style={delay(it.x)} />;
        return (
          <g key={i}>
            <rect className="b ai" x={it.x} y={0} width={it.w} height={height} fill={aiColor} style={delay(it.x)} />
            {it.label && (
              <text className="ann" x={it.x + it.w / 2} y={height / 2} dy="0.35em" textAnchor="middle" fill="#fff"
                fontSize={labelSize} fontWeight={700} style={{ fontFamily: "var(--serif)", ...delay(it.x + it.w) }}>{it.label}</text>
            )}
          </g>
        );
      })}
      {annotations.map((a, i) => {
        const s = spans[a.span];
        if (!s) return null;
        const y = a.pos === "bottom" ? height + height * 0.36 + 18 : -10;
        return (
          <text key={`a${i}`} className="ann" x={(s.x0 + s.x1) / 2} y={y} textAnchor="middle" fontSize={11}
            fill={a.color ?? "var(--grey)"} fontStyle={a.italic === false ? "normal" : "italic"} style={delay(s.x1)}>{a.text}</text>
        );
      })}
    </svg>
  );
}
