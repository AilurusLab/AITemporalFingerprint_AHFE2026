import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";

/** True once the element has scrolled into view (never resets, like a slide build). */
export function useInView<T extends Element>(threshold = 0.25) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) { setInView(true); return; }
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect(); } },
      { threshold, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, inView] as const;
}

type Fx = "fade" | "rise" | "zoom" | "left";

/** One animated element: fades / rises / zooms in when scrolled into view. */
export function Reveal({ children, fx = "rise", delay = 0, as, className = "", style, threshold }: {
  children?: ReactNode; fx?: Fx; delay?: number; as?: ElementType; className?: string; style?: CSSProperties; threshold?: number;
}) {
  const [ref, inView] = useInView<HTMLElement>(threshold ?? 0.2);
  const Tag = (as ?? "div") as ElementType;
  return (
    <Tag ref={ref} className={`rv ${fx === "fade" ? "" : fx} ${inView ? "in" : ""} ${className}`}
      style={{ ...style, "--d": `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  );
}

/** A block whose children animate via CSS once it is in view (adds the `in` class). */
export function Stage({ children, className = "", threshold = 0.3, as, id }: {
  children: ReactNode; className?: string; threshold?: number; as?: ElementType; id?: string;
}) {
  const [ref, inView] = useInView<HTMLElement>(threshold);
  const Tag = (as ?? "div") as ElementType;
  return <Tag ref={ref} id={id} className={`${className} ${inView ? "in" : ""}`}>{children}</Tag>;
}

/** Number that counts up from 0 when it scrolls into view. */
export function CountUp({ to, decimals = 0, duration = 1400, delay = 0, suffix = "", prefix = "" }: {
  to: number; decimals?: number; duration?: number; delay?: number; suffix?: string; prefix?: string;
}) {
  const [ref, inView] = useInView<HTMLSpanElement>(0.5);
  const reduced = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduced) { setV(to); return; }
    let raf = 0;
    const t0 = performance.now() + delay;
    const tick = (now: number) => {
      const p = Math.min(1, Math.max(0, (now - t0) / duration));
      setV(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration, delay, reduced]);
  const s = v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return <span ref={ref}>{prefix}{s}{suffix}</span>;
}
