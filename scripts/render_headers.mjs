#!/usr/bin/env node
// Deterministic SVG masthead generator for github.com/thebasedcapital
// Uses the exact FNV-1a PRNG and hand-inked Catmull-Rom primitives from tbcresearch.org (src/art/ink.js & glyph.js).

import fs from "node:fs";
import path from "node:path";

function hash(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function rng(seed) {
  let s = typeof seed === "string" ? hash(seed) : seed >>> 0;
  const next = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  next.range = (a, b) => a + (b - a) * next();
  next.int = (a, b) => Math.floor(next.range(a, b + 1));
  next.jitter = (amount) => (next() - 0.5) * 2 * amount;
  return next;
}

const f = (n) => Math.round(n * 10) / 10;

function smooth(points, closed = false) {
  if (points.length < 2) return "";
  const p = closed ? [points.at(-1), ...points, points[0], points[1]] : [points[0], ...points, points.at(-1)];
  let d = `M${f(p[1][0])} ${f(p[1][1])}`;
  for (let i = 1; i < p.length - 2; i++) {
    const [x0, y0] = p[i - 1], [x1, y1] = p[i], [x2, y2] = p[i + 1], [x3, y3] = p[i + 2];
    d += `C${f(x1 + (x2 - x0) / 6)} ${f(y1 + (y2 - y0) / 6)} ${f(x2 - (x3 - x1) / 6)} ${f(y2 - (y3 - y1) / 6)} ${f(x2)} ${f(y2)}`;
  }
  return d;
}

function stroke(r, x1, y1, x2, y2, wobble = 1.2) {
  const steps = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1) / 40));
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const w = i === 0 || i === steps ? wobble * 0.3 : wobble;
    pts.push([x1 + (x2 - x1) * t + r.jitter(w), y1 + (y2 - y1) * t + r.jitter(w)]);
  }
  return smooth(pts);
}

function loop(r, cx, cy, radius, { gap = 0.08, start = -0.9, wobble = 0.035, points = 18 } = {}) {
  const pts = [];
  const sweep = Math.PI * 2 * (1 - gap);
  for (let i = 0; i <= points; i++) {
    const a = start + (sweep * i) / points;
    const k = 1 + r.jitter(wobble) + (i / points) * wobble * 0.8;
    pts.push([cx + Math.cos(a) * radius * k, cy + Math.sin(a) * radius * k]);
  }
  return smooth(pts);
}

const forms = {
  agents(r, p) {
    const n = r.int(4, 5);
    const d = loop(r, 60, 60, 34, { gap: 0.1, start: r.range(-2, 0) });
    let small = "";
    let fx = 60, fy = 60;
    for (let i = 0; i < n; i++) {
      const a = -1.2 + (i * Math.PI * 1.7) / n;
      const cx = 60 + Math.cos(a) * 34;
      const cy = 60 + Math.sin(a) * 34;
      if (i === n - 1) { fx = cx; fy = cy; }
      small += loop(r, cx, cy, r.range(4.5, 6.5), { gap: 0.15, points: 8 });
    }
    return `<path d="${d}" fill="none" stroke="${p.ink}" stroke-width="2.3" stroke-linecap="round"/>` +
           `<path d="${small}" fill="none" stroke="${p.muted}" stroke-width="1.6" stroke-linecap="round"/>` +
           `<circle cx="${f(fx)}" cy="${f(fy)}" r="4.2" fill="${p.accent}"/>`;
  },
  inference(r, p) {
    const n = 9;
    let d = "";
    for (let i = 0; i < n; i++) {
      const x = 22 + (76 * i) / (n - 1);
      d += stroke(r, 60 + r.jitter(0.8), 26, x, 94, 0.8);
    }
    const base = stroke(r, 18, 94, 102, 94, 1);
    return `<path d="${d}" fill="none" stroke="${p.muted}" stroke-width="1.55" stroke-linecap="round"/>` +
           `<path d="${base}" fill="none" stroke="${p.ink}" stroke-width="2.3" stroke-linecap="round"/>` +
           `<circle cx="60" cy="26" r="4.5" fill="${p.accent}"/>`;
  },
  diagnostics(r, p) {
    const a = [], b = [];
    for (let i = 0; i <= 8; i++) {
      const x = 16 + i * 11;
      const mid = Math.sin((i / 8) * Math.PI);
      a.push([x, 60 + Math.sin(i * 1.3 + r()) * 16 * mid]);
      b.push([x, 60 - Math.sin(i * 1.1 + r()) * 18 * mid]);
    }
    return `<path d="${smooth(a)}" fill="none" stroke="${p.ink}" stroke-width="2.3" stroke-linecap="round"/>` +
           `<path d="${smooth(b)}" fill="none" stroke="${p.sage}" stroke-width="2.0" stroke-linecap="round"/>` +
           `<circle cx="16" cy="60" r="3.6" fill="${p.accent}"/>` +
           `<circle cx="104" cy="60" r="3.6" fill="${p.ink}"/>`;
  },
  notes(r, p) {
    const u = [[13, 4], [-4, 12], [9, -9]];
    let d = "";
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 3; j++)
        for (let k = 0; k < 3; k++) {
          const x = 60 + (i - 1) * u[0][0] + (j - 1) * u[1][0] + (k - 1) * u[2][0];
          const y = 60 + (i - 1) * u[0][1] + (j - 1) * u[1][1] + (k - 1) * u[2][1];
          if (i < 2) d += `M${f(x)} ${f(y)}l${u[0][0]} ${u[0][1]}`;
          if (j < 2) d += `M${f(x)} ${f(y)}l${u[1][0]} ${u[1][1]}`;
          if (k < 2) d += `M${f(x)} ${f(y)}l${u[2][0]} ${u[2][1]}`;
        }
    const ring = loop(r, 60, 60, 44, { gap: 0.12 });
    return `<path d="${d}" fill="none" stroke="${p.muted}" stroke-width="1.35" stroke-linecap="round"/>` +
           `<path d="${ring}" fill="none" stroke="${p.ink}" stroke-width="2.1" stroke-linecap="round"/>` +
           `<circle cx="60" cy="60" r="4.2" fill="${p.accent}"/>`;
  }
};

const THEMES = {
  light: {
    paper: "#f6f1e4",
    ink: "#2a2620",
    muted: "#5c5549",
    accent: "#b83e2d",
    rule: "#d5ccb8",
    sage: "#5d6845"
  },
  dark: {
    paper: "#1b1713",
    ink: "#ebe3d1",
    muted: "#b5ac9b",
    accent: "#e0705a",
    rule: "#463f36",
    sage: "#93a87e"
  }
};

const repoCount = Number(process.env.TBC_PUBLIC_REPOS || 16);
const starCount = Number(process.env.TBC_TOTAL_STARS || 91);

const TILES = [
  { area: "notes",       seed: "crystal-lean4",       label: "FORMAL",  sub: "4 repos", x: 444, y: 28 },
  { area: "diagnostics", seed: "sparse-weight-atlas", label: "INTERP",  sub: "2 repos", x: 588, y: 28 },
  { area: "inference",   seed: "ane-infer-silicon",   label: "SILICON", sub: "5 repos", x: 444, y: 102 },
  { area: "agents",      seed: "nightcrawler-loop",   label: "AGENTS",  sub: "4 repos", x: 588, y: 102 }
];

function buildSvg(mode) {
  const p = THEMES[mode];
  const tilesMarkup = TILES.map(t => {
    const r = rng(t.seed);
    const art = forms[t.area](r, p);
    return `
    <g transform="translate(${t.x}, ${t.y})">
      <rect x="0" y="0" width="132" height="64" rx="3" fill="${p.paper}" stroke="${p.rule}" stroke-width="1"/>
      <g transform="translate(6, 6) scale(0.4333)">
        ${art}
      </g>
      <text x="64" y="29" fill="${p.ink}" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="11" font-weight="600" letter-spacing="0.8">${t.label}</text>
      <text x="64" y="45" fill="${p.muted}" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="10">${t.sub}</text>
    </g>`;
  }).join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 212" width="720" height="212" role="img" aria-labelledby="tbc-title tbc-desc">
  <title id="tbc-title">TBC Research — Independent ML Systems &amp; Weight-Space Lab</title>
  <desc id="tbc-desc">Weight-space programming, bare-metal silicon inference, formal Lean 4 proofs, mechanistic interpretability, and auditable neural decoders. London, ON.</desc>

  <!-- Top archival registration hairline + vermilion datum -->
  <line x1="0" y1="10" x2="720" y2="10" stroke="${p.rule}" stroke-width="1"/>
  <rect x="0" y="9" width="48" height="2.5" fill="${p.accent}"/>

  <!-- Left editorial masthead (collision-proof fixed left vermilion spine + right-aligned column seal) -->
  <text x="0" y="38" fill="${p.accent}" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="11.5" font-weight="600" letter-spacing="1.6">TBC RESEARCH  ·  LONDON, ON</text>
  <g transform="translate(402, 24)">
    <rect x="0" y="0" width="18" height="18" rx="2" fill="none" stroke="${p.accent}" stroke-width="1.25"/>
    <rect x="6" y="6" width="6" height="6" fill="${p.accent}"/>
  </g>

  <line x1="1" y1="58" x2="1" y2="95" stroke="${p.accent}" stroke-width="1.75"/>
  <text x="14" y="91" fill="${p.ink}" font-family="Georgia, 'Iowan Old Style', 'Palatino Linotype', 'Times New Roman', serif" font-size="44" font-weight="400" letter-spacing="-0.6">TBC Research</text>

  <text x="14" y="124" fill="${p.muted}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="14.5">Weight-space programming, bare-metal silicon,</text>
  <text x="14" y="146" fill="${p.muted}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="14.5">formal Lean 4 proofs, and neural decoders.</text>

  <!-- Right 2x2 procedural ink specimen key (tbcresearch.org glyph.js) -->
  ${tilesMarkup}

  <!-- Bottom colophon rule & live inventory line -->
  <line x1="0" y1="182" x2="720" y2="182" stroke="${p.rule}" stroke-width="1"/>
  <text x="0" y="203" fill="${p.muted}" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="11">${repoCount} PUBLIC REPOS  ·  ${starCount} ★  ·  RUST / C++20 / LEAN 4 / MLX</text>
  <text x="720" y="203" text-anchor="end" fill="${p.ink}" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="11" font-weight="600"><tspan fill="${p.sage}">● </tspan>TBCRESEARCH.ORG</text>
</svg>\n`;
}

const outDir = path.resolve("assets");
for (const mode of ["light", "dark"]) {
  const svg = buildSvg(mode);
  fs.writeFileSync(path.join(outDir, `tbc-header-${mode}-v2.svg`), svg, "utf8");
  fs.writeFileSync(path.join(outDir, `tbc-header-${mode}.svg`), svg, "utf8");
}
console.log(`Generated light and dark specimen headers (${repoCount} repos, ${starCount} stars).`);
