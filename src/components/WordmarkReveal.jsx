import { useEffect, useRef, useState } from "react";
import "./WordmarkReveal.css";

/* Falling-code reveal: ambient "rain" glyphs sweep down and progressively
   paint the ANDRII-IT wordmark solid, hold with the tagline, then dissolve
   back to loop. Ported from a Claude Design animation prototype into a
   plain, self-driven SVG component (no external composition engine). */

const CHARSET = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ#$%&*+-/<>=";

function hash(seed) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}
function glyphAt(seed) {
  return CHARSET[Math.floor(hash(seed) * CHARSET.length)];
}
function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}
function interpolateLinear(input, output) {
  return (t) => {
    if (t <= input[0]) return output[0];
    if (t >= input[input.length - 1]) return output[output.length - 1];
    for (let i = 0; i < input.length - 1; i++) {
      if (t >= input[i] && t <= input[i + 1]) {
        const span = input[i + 1] - input[i];
        const local = span === 0 ? 0 : (t - input[i]) / span;
        return output[i] + (output[i + 1] - output[i]) * local;
      }
    }
    return output[output.length - 1];
  };
}
const easeOutQuad = (t) => t * (2 - t);
const easeInQuad = (t) => t * t;
function animate({ from, to, start, end, ease }) {
  return (t) => {
    if (t <= start) return from;
    if (t >= end) return to;
    const local = (t - start) / (end - start);
    return from + (to - from) * ease(local);
  };
}

const W = 1920;
const H = 1080;
const MASK = { x: 360, y: 400, w: 1200, h: 190 };
const COLS = 60;
const ROWS = 10;
const CELL_W = MASK.w / COLS;
const CELL_H = MASK.h / ROWS;

const COLUMNS = Array.from({ length: COLS }, (_, i) => {
  const r1 = hash(i * 3.17 + 0.5);
  const r2 = hash(i * 7.71 + 1.2);
  const r3 = hash(i * 11.3 + 2.1);
  return {
    passDur: 1.1 + r1 * 1.3,
    fillStart: 0.1 + i * 0.028 + r2 * 0.35,
    loopOffset: r3 * 4,
    x: MASK.x + (i + 0.5) * CELL_W,
  };
});

const CUES = { Rain: 0, Filling: 1.2, Hold: 5.5, Fade: 7.0 };
const TOTAL = 8.0;

function AmbientRain({ T }) {
  const N = 30;
  return (
    <g>
      {Array.from({ length: N }, (_, i) => {
        const seed = i * 5.13;
        const x = 30 + i * ((W - 60) / N) + hash(seed) * 16;
        const speed = H / (2.2 + hash(seed + 1) * 3.2);
        const y = ((T * speed + hash(seed + 2) * (H + 300)) % (H + 300)) - 150;
        const op = interpolateLinear([-150, 0, H - 150, H + 150], [0, 0.38, 0.38, 0])(y);
        return (
          <text
            key={i}
            x={x}
            y={y}
            fontFamily="var(--font-mono)"
            fontSize="21"
            fill="var(--wm-settled)"
            opacity={op}
          >
            {glyphAt(seed + Math.floor(T * 2.4))}
          </text>
        );
      })}
    </g>
  );
}

function LetterFill({ T, fillOpacity, fillBase }) {
  return (
    <g opacity={fillOpacity} mask="url(#wordmask)">
      <rect x={MASK.x - 20} y={MASK.y - 60} width={MASK.w + 40} height={MASK.h + 100} fill="var(--wm-bg)" />
      {COLUMNS.map((col, ci) => {
        const distFallen = Math.max(0, T - (fillBase + col.fillStart)) * (MASK.h / col.passDur);
        return Array.from({ length: ROWS }, (_, ri) => {
          const rowY = MASK.y + ri * CELL_H + CELL_H * 0.78;
          const cellDepth = (ri + 1) * CELL_H;
          const filled = distFallen >= cellDepth - CELL_H * 0.4;
          const revealT = clamp((distFallen - (cellDepth - CELL_H)) / (CELL_H * 0.9), 0, 1);
          if (!filled && revealT <= 0) return null;
          const seed = ci * 41 + ri * 13 + Math.floor((T + col.loopOffset) * 1.4);
          const isBright = revealT < 1;
          return (
            <text
              key={ci + "-" + ri}
              x={col.x}
              y={rowY}
              textAnchor="middle"
              fontFamily="var(--font-mono)"
              fontWeight={isBright ? 700 : 500}
              fontSize="19"
              fill={isBright ? "var(--wm-bright)" : "var(--wm-settled-2)"}
              opacity={Math.max(revealT, filled ? 0.92 : 0)}
            >
              {glyphAt(seed)}
            </text>
          );
        });
      })}
    </g>
  );
}

function HeadSparks({ T, fillOpacity, fillBase }) {
  return (
    <g opacity={fillOpacity} mask="url(#wordmask)">
      {COLUMNS.map((col, ci) => {
        const elapsed = T - (fillBase + col.fillStart);
        if (elapsed < 0) return null;
        const yLocal = ((elapsed * (MASK.h / col.passDur)) % (MASK.h + 60)) - 30;
        const y = MASK.y + yLocal;
        const op = interpolateLinear([-30, 0, MASK.h - 20, MASK.h + 30], [0, 1, 1, 0])(yLocal);
        return (
          <text
            key={ci}
            x={col.x}
            y={y}
            textAnchor="middle"
            fontFamily="var(--font-mono)"
            fontWeight="700"
            fontSize="19"
            fill="var(--wm-bright)"
            opacity={op * fillOpacity}
          >
            {glyphAt(ci * 71 + Math.floor(T * 8))}
          </text>
        );
      })}
    </g>
  );
}

function Scene({ T }) {
  const fadeIn = animate({ from: 0, to: 1, start: CUES.Filling, end: CUES.Filling + 0.4, ease: easeOutQuad });
  const fadeOut = animate({ from: 1, to: 0, start: CUES.Fade, end: TOTAL, ease: easeInQuad });
  const fillOpacity = Math.min(fadeIn(T), fadeOut(T));

  const tagOp =
    animate({ from: 0, to: 1, start: CUES.Hold, end: CUES.Hold + 0.5, ease: easeOutQuad })(T) *
    animate({ from: 1, to: 0, start: CUES.Fade, end: CUES.Fade + 0.4, ease: easeInQuad })(T);

  return (
    <svg className="wordmark-reveal-svg" viewBox="0 180 1920 650" preserveAspectRatio="xMidYMid meet">
      <defs>
        <mask id="wordmask">
          <rect width={W} height={H} fill="black" />
          <text
            x={W / 2}
            y={MASK.y + MASK.h * 0.86}
            textAnchor="middle"
            fontFamily="var(--font-mono)"
            fontWeight="700"
            fontSize="220"
            letterSpacing="2"
            fill="white"
          >
            ANDRII-IT
          </text>
        </mask>
      </defs>
      <AmbientRain T={T} />
      <LetterFill T={T} fillOpacity={fillOpacity} fillBase={CUES.Filling} />
      <HeadSparks T={T} fillOpacity={fillOpacity} fillBase={CUES.Filling} />
      <text
        x={W / 2}
        y={MASK.y + MASK.h + 140}
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="26"
        letterSpacing="6"
        fill="var(--wm-bright)"
        opacity={tagOp}
      >
        IT-SECURITY &middot; COMPLIANCE &middot; KI-ENTWICKLUNG
      </text>
    </svg>
  );
}

export default function WordmarkReveal() {
  const [T, setT] = useState(CUES.Hold + 0.2);
  const rafRef = useRef(null);
  const lastRef = useRef(null);
  const reducedMotion = useRef(false);

  useEffect(() => {
    reducedMotion.current =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion.current) return undefined;

    const step = (ts) => {
      if (lastRef.current == null) lastRef.current = ts;
      const dt = (ts - lastRef.current) / 1000;
      lastRef.current = ts;
      setT((t) => (t + dt) % TOTAL);
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div className="wordmark-reveal" role="img" aria-label="Andrii-IT — IT-Security, Compliance, KI-Entwicklung">
      <Scene T={T} />
    </div>
  );
}
