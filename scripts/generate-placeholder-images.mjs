/**
 * Generates the ORIGINAL placeholder illustrations used by the site and saves
 * them as WebP (and the Open Graph image as JPEG) under /public/images.
 *
 * All artwork is drawn here from simple SVG shapes, so it is free of any
 * third-party copyright. Replace the files with real photos whenever you like
 * (same file names = no code changes). See IMAGE-LICENCES.md.
 *
 *   npm run images:placeholders
 */
import { mkdir, writeFile, copyFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(ROOT, "public", "images");

const C = {
  navy: "#0B3C5D",
  navyDark: "#072A42",
  aqua: "#1FB6C1",
  aquaLight: "#8EE3E9",
  green: "#4CAF50",
  grey: "#F4F7FA",
  white: "#FFFFFF",
};

// ---------- helpers ---------------------------------------------------------
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const svg = (w, h, body, defs = "") =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<defs>
  <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EAF3F8"/><stop offset="1" stop-color="#DCEAF2"/></linearGradient>
  <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9B79C"/><stop offset="1" stop-color="#B49F80"/></linearGradient>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE9F2"/><stop offset="1" stop-color="#EAF8FB"/></linearGradient>
  <linearGradient id="navyGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.navy}"/><stop offset="1" stop-color="#145C86"/></linearGradient>
  <radialGradient id="glow" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".55"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>
  <filter id="dull"><feColorMatrix type="matrix" values=".62 .22 .1 0 .02  .2 .58 .1 0 .015  .16 .2 .42 0 0  0 0 0 1 0"/></filter>
  <filter id="soft"><feGaussianBlur stdDeviation="6"/></filter>
  <filter id="blur2"><feGaussianBlur stdDeviation="2"/></filter>
  ${defs}
</defs>
${body}
</svg>`;

const star = (x, y, r, fill = C.white, op = 1) =>
  `<path d="M${x} ${y - r}L${x + r * 0.28} ${y - r * 0.28}L${x + r} ${y}L${x + r * 0.28} ${y + r * 0.28}L${x} ${y + r}L${x - r * 0.28} ${y + r * 0.28}L${x - r} ${y}L${x - r * 0.28} ${y - r * 0.28}Z" fill="${fill}" opacity="${op}"/>`;

function sparkles(seed, box, n = 7) {
  const r = rng(seed);
  let out = "";
  for (let i = 0; i < n; i++) {
    const x = box.x + r() * box.w;
    const y = box.y + r() * box.h;
    out += star(x, y, 10 + r() * 18, i % 3 === 0 ? C.aquaLight : C.white, 0.85);
  }
  return out;
}

function stains(seed, box, n = 9, colors = ["#5B4630", "#6E5A3C", "#3E3426", "#7D6A4A"]) {
  const r = rng(seed);
  let out = "";
  for (let i = 0; i < n; i++) {
    const cx = box.x + r() * box.w;
    const cy = box.y + r() * box.h;
    const rx = 14 + r() * 46;
    const ry = rx * (0.5 + r() * 0.5);
    const rot = r() * 180;
    out += `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" transform="rotate(${rot.toFixed(0)} ${cx.toFixed(1)} ${cy.toFixed(1)})" fill="${colors[i % colors.length]}" opacity="${(0.22 + r() * 0.3).toFixed(2)}" filter="url(#blur2)"/>`;
  }
  return out;
}

function dust(seed, w, h, n = 220) {
  const r = rng(seed);
  let out = "";
  for (let i = 0; i < n; i++) {
    out += `<circle cx="${(r() * w).toFixed(0)}" cy="${(r() * h).toFixed(0)}" r="${(0.8 + r() * 2.6).toFixed(1)}" fill="#6B5B45" opacity="${(0.15 + r() * 0.35).toFixed(2)}"/>`;
  }
  return out;
}

function room(w, h, floorY, { windowX = w * 0.62, windowW = w * 0.26 } = {}) {
  return `
  <rect width="${w}" height="${floorY}" fill="url(#wall)"/>
  <rect x="${windowX}" y="${h * 0.1}" width="${windowW}" height="${floorY * 0.62}" rx="8" fill="url(#sky)" stroke="#FFFFFF" stroke-width="14"/>
  <line x1="${windowX + windowW / 2}" y1="${h * 0.1}" x2="${windowX + windowW / 2}" y2="${h * 0.1 + floorY * 0.62}" stroke="#FFFFFF" stroke-width="10"/>
  <rect x="${windowX}" y="${h * 0.1}" width="${windowW}" height="${floorY * 0.62}" fill="url(#glow)"/>
  <rect y="${floorY}" width="${w}" height="${h - floorY}" fill="url(#floor)"/>
  <rect y="${floorY - 10}" width="${w}" height="12" fill="#FFFFFF" opacity=".85"/>`;
}

function plant(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M0 0h70l-10 90H10Z" fill="#E7E1D6"/>
    <path d="M35 0C10-40 -10-80 20-140C30-90 40-60 35 0Z" fill="#2E8B57"/>
    <path d="M35 0C60-50 90-70 80-130C55-90 45-55 35 0Z" fill="#3FA36A"/>
    <path d="M35 0C30-60 45-120 40-170C60-120 55-60 35 0Z" fill="#26794A"/>
  </g>`;
}

function sofa(x, y, w, color, { lShape = false } = {}) {
  const h = w * 0.42;
  const arm = w * 0.1;
  const seatH = h * 0.32;
  const cushions = 3;
  const cw = (w - arm * 2) / cushions;
  let cush = "";
  for (let i = 0; i < cushions; i++) {
    cush += `<rect x="${x + arm + i * cw + 4}" y="${y + h * 0.08}" width="${cw - 8}" height="${h * 0.5}" rx="22" fill="${color}" stroke="#000" stroke-opacity=".08" stroke-width="3"/>`;
    cush += `<rect x="${x + arm + i * cw + 2}" y="${y + h * 0.55}" width="${cw - 4}" height="${seatH}" rx="18" fill="${color}" stroke="#000" stroke-opacity=".1" stroke-width="3"/>`;
  }
  const ext = lShape
    ? `<rect x="${x + w - arm - cw}" y="${y + h * 0.55}" width="${cw + arm}" height="${seatH + h * 0.42}" rx="20" fill="${color}" stroke="#000" stroke-opacity=".12" stroke-width="3"/>`
    : "";
  return `<g>
    <ellipse cx="${x + w / 2}" cy="${y + h + 26}" rx="${w * 0.55}" ry="22" fill="#000" opacity=".12" filter="url(#soft)"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h * 0.95}" rx="34" fill="${color}"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h * 0.95}" rx="34" fill="#000" opacity=".12"/>
    ${cush}
    <rect x="${x - 6}" y="${y + h * 0.3}" width="${arm + 6}" height="${h * 0.68}" rx="24" fill="${color}" stroke="#000" stroke-opacity=".12" stroke-width="3"/>
    <rect x="${x + w - arm}" y="${y + h * 0.3}" width="${arm + 6}" height="${h * 0.68}" rx="24" fill="${color}" stroke="#000" stroke-opacity=".12" stroke-width="3"/>
    ${ext}
    <rect x="${x + 30}" y="${y + h * 0.97}" width="14" height="26" rx="3" fill="#4A3826"/>
    <rect x="${x + w - 44}" y="${y + h * 0.97}" width="14" height="26" rx="3" fill="#4A3826"/>
  </g>`;
}

function mattress(x, y, w, h) {
  let quilt = "";
  for (let i = 1; i < 6; i++) {
    quilt += `<line x1="${x + (w / 6) * i}" y1="${y + 18}" x2="${x + (w / 6) * i}" y2="${y + h - 18}" stroke="#C9D6E0" stroke-width="3" stroke-dasharray="10 10"/>`;
  }
  for (let j = 1; j < 4; j++) {
    quilt += `<line x1="${x + 18}" y1="${y + (h / 4) * j}" x2="${x + w - 18}" y2="${y + (h / 4) * j}" stroke="#C9D6E0" stroke-width="3" stroke-dasharray="10 10"/>`;
  }
  return `<g>
    <ellipse cx="${x + w / 2}" cy="${y + h + 70}" rx="${w * 0.55}" ry="26" fill="#000" opacity=".13" filter="url(#soft)"/>
    <rect x="${x - 20}" y="${y + h - 10}" width="${w + 40}" height="70" rx="10" fill="#7A5A3E"/>
    <rect x="${x - 40}" y="${y - 160}" width="${w + 80}" height="200" rx="18" fill="#8A6848"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="28" fill="#FBFCFD" stroke="#D5DEE6" stroke-width="5"/>
    <rect x="${x}" y="${y + h - 40}" width="${w}" height="40" rx="14" fill="#E6EDF2"/>
    ${quilt}
  </g>`;
}

function rug(cx, cy, w, h, base, accent) {
  const top = w * 0.72;
  const pts = `${cx - top / 2},${cy - h / 2} ${cx + top / 2},${cy - h / 2} ${cx + w / 2},${cy + h / 2} ${cx - w / 2},${cy + h / 2}`;
  const inset = (k) => {
    const tw = top * k;
    const bw = w * k;
    const hh = h * k;
    return `${cx - tw / 2},${cy - hh / 2} ${cx + tw / 2},${cy - hh / 2} ${cx + bw / 2},${cy + hh / 2} ${cx - bw / 2},${cy + hh / 2}`;
  };
  return `<g>
    <polygon points="${pts}" fill="${base}"/>
    <polygon points="${inset(0.86)}" fill="none" stroke="${accent}" stroke-width="10"/>
    <polygon points="${inset(0.62)}" fill="none" stroke="${accent}" stroke-width="6" opacity=".8"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${w * 0.12}" ry="${h * 0.16}" fill="${accent}" opacity=".85"/>
  </g>`;
}

function carpetTiles(w, h, y0, seed, dirty) {
  const r = rng(seed);
  let out = "";
  const rows = 7;
  for (let j = 0; j < rows; j++) {
    const t0 = j / rows;
    const t1 = (j + 1) / rows;
    const ya = y0 + (h - y0) * t0 * t0 * 0.6 + (h - y0) * t0 * 0.4;
    const yb = y0 + (h - y0) * t1 * t1 * 0.6 + (h - y0) * t1 * 0.4;
    const cols = 10;
    for (let i = 0; i < cols; i++) {
      const spreadA = 0.55 + 0.45 * t0;
      const spreadB = 0.55 + 0.45 * t1;
      const xa0 = w / 2 + (i / cols - 0.5) * w * 1.4 * spreadA;
      const xa1 = w / 2 + ((i + 1) / cols - 0.5) * w * 1.4 * spreadA;
      const xb0 = w / 2 + (i / cols - 0.5) * w * 1.4 * spreadB;
      const xb1 = w / 2 + ((i + 1) / cols - 0.5) * w * 1.4 * spreadB;
      const shade = (i + j) % 2 === 0 ? "#5E6F80" : "#6C7E90";
      out += `<polygon points="${xa0},${ya} ${xa1},${ya} ${xb1},${yb} ${xb0},${yb}" fill="${dirty && r() > 0.6 ? "#565A55" : shade}" stroke="#4A5A6A" stroke-width="2"/>`;
    }
  }
  return out;
}

function desk(x, y, w) {
  return `<g>
    <rect x="${x}" y="${y}" width="${w}" height="22" rx="4" fill="#E9EEF2"/>
    <rect x="${x + 10}" y="${y + 22}" width="12" height="150" fill="#9AA8B5"/>
    <rect x="${x + w - 22}" y="${y + 22}" width="12" height="150" fill="#9AA8B5"/>
    <rect x="${x + w * 0.28}" y="${y - 110}" width="${w * 0.44}" height="96" rx="8" fill="#1F2A36"/>
    <rect x="${x + w * 0.31}" y="${y - 104}" width="${w * 0.38}" height="82" rx="4" fill="#2E6F98"/>
    <rect x="${x + w * 0.47}" y="${y - 14}" width="${w * 0.06}" height="14" fill="#1F2A36"/>
    <rect x="${x + w * 0.1}" y="${y - 8}" width="${w * 0.14}" height="8" rx="2" fill="#C7D1DA"/>
  </g>`;
}

function chair(x, y) {
  return `<g>
    <rect x="${x}" y="${y}" width="80" height="90" rx="16" fill="${C.navy}"/>
    <rect x="${x - 6}" y="${y + 80}" width="92" height="26" rx="10" fill="#0E4C74"/>
    <rect x="${x + 36}" y="${y + 106}" width="8" height="50" fill="#5D6B78"/>
    <rect x="${x + 6}" y="${y + 152}" width="68" height="8" rx="4" fill="#5D6B78"/>
  </g>`;
}

function person(x, y, s = 1, { tool = "mop", skin = "#8D5B3C" } = {}) {
  const toolSvg =
    tool === "mop"
      ? `<line x1="64" y1="70" x2="120" y2="300" stroke="#8C9AA6" stroke-width="7" stroke-linecap="round"/><path d="M95 296h55l6 14H88Z" fill="${C.aqua}"/>`
      : tool === "vacuum"
        ? `<line x1="64" y1="90" x2="130" y2="290" stroke="#8C9AA6" stroke-width="8" stroke-linecap="round"/><rect x="110" y="282" width="70" height="20" rx="8" fill="${C.navy}"/><rect x="-80" y="210" width="80" height="90" rx="22" fill="${C.aqua}"/><circle cx="-60" cy="300" r="10" fill="#333"/><circle cx="-20" cy="300" r="10" fill="#333"/><path d="M0 240 C40 240 40 140 64 120" fill="none" stroke="#333" stroke-width="6"/>`
        : tool === "cloth"
          ? `<rect x="40" y="90" width="80" height="40" rx="8" fill="${C.aqua}" transform="rotate(-20 80 110)"/>`
          : "";
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${toolSvg}
    <circle cx="0" cy="0" r="30" fill="${skin}"/>
    <path d="M-30 -6a30 30 0 0 1 60 0c0-22-14-34-30-34s-30 12-30 34Z" fill="#1E1E1E"/>
    <rect x="-42" y="36" width="84" height="130" rx="30" fill="${C.navy}"/>
    <rect x="-42" y="80" width="84" height="12" fill="${C.aqua}"/>
    <path d="M30 50 L66 82" stroke="${C.navy}" stroke-width="20" stroke-linecap="round"/>
    <circle cx="68" cy="84" r="11" fill="${skin}"/>
    <path d="M-30 50 L-40 120" stroke="${C.navy}" stroke-width="20" stroke-linecap="round"/>
    <rect x="-36" y="160" width="30" height="130" rx="12" fill="#22313F"/>
    <rect x="6" y="160" width="30" height="130" rx="12" fill="#22313F"/>
    <rect x="-40" y="282" width="38" height="16" rx="6" fill="#111"/>
    <rect x="4" y="282" width="38" height="16" rx="6" fill="#111"/>
  </g>`;
}

function machine(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="0" y="40" width="160" height="190" rx="26" fill="${C.aqua}"/>
    <rect x="0" y="40" width="160" height="60" rx="26" fill="#159AA4"/>
    <rect x="20" y="120" width="120" height="16" rx="8" fill="#FFFFFF" opacity=".6"/>
    <circle cx="30" cy="236" r="18" fill="#2B2B2B"/><circle cx="130" cy="236" r="18" fill="#2B2B2B"/>
    <path d="M140 60 C220 40 230 -40 170 -60" fill="none" stroke="#2B2B2B" stroke-width="10"/>
    <rect x="70" y="0" width="20" height="44" fill="#5D6B78"/>
    <rect x="40" y="-14" width="80" height="18" rx="8" fill="${C.navy}"/>
  </g>`;
}

function carSeats(w, h, color, dirty, seed) {
  const seat = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M40 0h120q30 0 30 30v250H10V30Q10 0 40 0Z" fill="${color}"/>
      <path d="M60 30h80v220H60Z" fill="#000" opacity=".08"/>
      ${[60, 110, 160, 210].map((yy) => `<line x1="60" y1="${yy}" x2="140" y2="${yy}" stroke="#000" stroke-opacity=".15" stroke-width="4"/>`).join("")}
      <rect x="40" y="-70" width="120" height="70" rx="26" fill="${color}"/>
      <path d="M-10 280h220q20 0 20 20v80H-30v-80q0-20 20-20Z" fill="${color}"/>
      <path d="M-10 280h220q20 0 20 20v80H-30v-80q0-20 20-20Z" fill="#000" opacity=".1"/>
    </g>`;
  return `
    <rect width="${w}" height="${h}" fill="#26323E"/>
    <path d="M0 0H${w}V${h * 0.25}Q${w / 2} ${h * 0.4} 0 ${h * 0.25}Z" fill="#33414F"/>
    <rect x="0" y="${h * 0.82}" width="${w}" height="${h * 0.18}" fill="#1B242D"/>
    ${seat(w * 0.14, h * 0.25, 1.15)}
    ${seat(w * 0.6, h * 0.25, 1.15)}
    <rect x="${w * 0.43}" y="${h * 0.62}" width="${w * 0.12}" height="${h * 0.2}" rx="14" fill="#1B242D"/>
    ${dirty ? stains(seed, { x: w * 0.12, y: h * 0.3, w: w * 0.76, h: h * 0.5 }, 11) + dust(seed + 1, w, h, 160) : sparkles(seed, { x: w * 0.1, y: h * 0.15, w: w * 0.8, h: h * 0.6 }, 8)}
  `;
}

function curtains(w, h, floorY) {
  let folds = "";
  const left = (x0, x1) => {
    let s = "";
    const n = 6;
    for (let i = 0; i < n; i++) {
      const x = x0 + ((x1 - x0) / n) * i;
      s += `<path d="M${x} ${h * 0.06} q${(x1 - x0) / n / 2} 40 ${(x1 - x0) / n} 0 V${floorY} q-${(x1 - x0) / n / 2} 24 -${(x1 - x0) / n} 0Z" fill="${i % 2 ? "#C9A7C7" : "#B88FB6"}"/>`;
    }
    return s;
  };
  folds += left(w * 0.04, w * 0.28);
  folds += left(w * 0.72, w * 0.96);
  return `<rect x="0" y="${h * 0.05}" width="${w}" height="14" rx="7" fill="#8A7F74"/>${folds}`;
}

// ---------- scene builders --------------------------------------------------
function heroScene(w, h) {
  const floorY = h * 0.68;
  return svg(
    w,
    h,
    `
    <rect width="${w}" height="${h}" fill="url(#wall)"/>
    ${[0, 1, 2, 3].map((i) => `<rect x="${w * 0.08 + i * w * 0.22}" y="${h * 0.08}" width="${w * 0.19}" height="${floorY * 0.78}" fill="url(#sky)" stroke="#FFFFFF" stroke-width="16"/><rect x="${w * 0.08 + i * w * 0.22}" y="${h * 0.08}" width="${w * 0.19}" height="${floorY * 0.78}" fill="url(#glow)"/>`).join("")}
    <path d="M${w * 0.1} ${h * 0.5} l60 -120 l50 70 l70 -160 l90 210 Z" fill="#9FC7D9" opacity=".5"/>
    <path d="M${w * 0.55} ${h * 0.5} l80 -180 l60 110 l50 -60 l70 130 Z" fill="#9FC7D9" opacity=".5"/>
    <rect y="${floorY}" width="${w}" height="${h - floorY}" fill="#D9E2E8"/>
    <path d="M0 ${floorY} L${w} ${floorY} L${w} ${h} L0 ${h}Z" fill="url(#glow)" opacity=".6"/>
    ${[0.15, 0.4, 0.65].map((t) => desk(w * t, floorY - 40, w * 0.16)).join("")}
    ${chair(w * 0.2, floorY - 10)}${chair(w * 0.45, floorY - 10)}
    ${plant(w * 0.9, floorY + 60, 1.4)}
    <path d="M${w * 0.55} ${h} Q${w * 0.68} ${floorY + 80} ${w * 0.95} ${floorY + 60} L${w} ${h}Z" fill="#FFFFFF" opacity=".55"/>
    ${person(w * 0.78, floorY - 170, 1.25, { tool: "mop" })}
    ${sparkles(11, { x: w * 0.55, y: floorY + 40, w: w * 0.4, h: h - floorY - 80 }, 9)}
  `,
  );
}

function serviceScene(kind, w, h) {
  const floorY = h * 0.66;
  switch (kind) {
    case "office":
      return svg(
        w,
        h,
        `${room(w, h, floorY, { windowX: w * 0.08, windowW: w * 0.4 })}
        ${desk(w * 0.08, floorY - 30, w * 0.32)}${chair(w * 0.2, floorY + 10)}
        ${person(w * 0.68, floorY - 190, 1.1, { tool: "cloth" })}
        ${plant(w * 0.86, floorY + 40, 1.1)}
        ${sparkles(3, { x: w * 0.08, y: floorY - 160, w: w * 0.4, h: 140 }, 6)}`,
      );
    case "sparkle":
      return svg(
        w,
        h,
        `${room(w, h, floorY)}
        <rect x="${w * 0.06}" y="${h * 0.12}" width="${w * 0.2}" height="${floorY - h * 0.12}" fill="#F7E3C3" opacity=".7"/>
        <path d="M${w * 0.05} ${floorY + 40} h${w * 0.3} l-30 70 h-${w * 0.25}Z" fill="#A7B2BB" opacity=".6"/>
        ${machine(w * 0.12, floorY - 40, 0.9)}
        ${person(w * 0.48, floorY - 190, 1.1, { tool: "vacuum" })}
        ${sparkles(4, { x: w * 0.3, y: h * 0.15, w: w * 0.65, h: h * 0.7 }, 9)}`,
      );
    case "sofa":
      return svg(
        w,
        h,
        `${room(w, h, floorY)}
        ${sofa(w * 0.08, floorY - 200, w * 0.52, "#5C86A8")}
        ${machine(w * 0.72, floorY - 60, 0.8)}
        ${sparkles(5, { x: w * 0.1, y: floorY - 220, w: w * 0.5, h: 220 }, 7)}`,
      );
    case "carpet":
      return svg(
        w,
        h,
        `${room(w, h, floorY, { windowX: w * 0.36, windowW: w * 0.28 })}
        ${curtains(w, h, floorY)}
        ${rug(w * 0.5, floorY + (h - floorY) * 0.5, w * 0.8, (h - floorY) * 0.7, "#B5523B", "#F2D9A6")}
        ${person(w * 0.74, floorY - 150, 0.95, { tool: "vacuum" })}
        ${sparkles(6, { x: w * 0.2, y: floorY + 20, w: w * 0.5, h: h - floorY - 40 }, 6)}`,
      );
    case "car":
      return svg(w, h, carSeats(w, h, "#8D9AA5", false, 7));
    default:
      throw new Error(kind);
  }
}

function galleryPair(kind, seed) {
  const w = 1200;
  const h = 900;
  const floorY = h * 0.68;
  let base = "";
  let dirtArea = { x: 0, y: 0, w, h };
  switch (kind) {
    case "sofa1":
      base = `${room(w, h, floorY)}${sofa(w * 0.14, floorY - 260, w * 0.72, "#C9B7A0")}${plant(w * 0.02, floorY + 30, 0.9)}`;
      dirtArea = { x: w * 0.18, y: floorY - 240, w: w * 0.64, h: 260 };
      break;
    case "sofa2":
      base = `${room(w, h, floorY, { windowX: w * 0.08 })}${sofa(w * 0.1, floorY - 240, w * 0.78, "#7F9BB3", { lShape: true })}`;
      dirtArea = { x: w * 0.14, y: floorY - 220, w: w * 0.72, h: 300 };
      break;
    case "carpet1":
      base = `${room(w, h, floorY * 0.8)}${rug(w * 0.5, floorY * 0.8 + (h - floorY * 0.8) * 0.52, w * 0.92, (h - floorY * 0.8) * 0.8, "#2F6E8F", "#E8D6B0")}`;
      dirtArea = { x: w * 0.12, y: floorY * 0.85, w: w * 0.76, h: h - floorY * 0.85 - 40 };
      break;
    case "carpet2":
      base = `<rect width="${w}" height="${h * 0.3}" fill="url(#wall)"/>${carpetTiles(w, h, h * 0.3, seed, false)}${desk(w * 0.62, h * 0.3 + 10, w * 0.26)}`;
      dirtArea = { x: w * 0.05, y: h * 0.38, w: w * 0.9, h: h * 0.58 };
      break;
    case "office1":
      base = `${room(w, h, floorY, { windowX: w * 0.55, windowW: w * 0.38 })}<rect y="${floorY}" width="${w}" height="${h - floorY}" fill="#C8D2DA"/>${desk(w * 0.06, floorY - 40, w * 0.3)}${desk(w * 0.4, floorY - 40, w * 0.3)}${chair(w * 0.16, floorY)}${chair(w * 0.5, floorY)}`;
      dirtArea = { x: 0, y: floorY - 200, w, h: h - floorY + 200 };
      break;
    case "mattress1":
      base = `${room(w, h, floorY)}${mattress(w * 0.14, floorY - 170, w * 0.72, 230)}`;
      dirtArea = { x: w * 0.18, y: floorY - 160, w: w * 0.64, h: 190 };
      break;
    default:
      throw new Error(kind);
  }
  const before = svg(
    w,
    h,
    `<g filter="url(#dull)">${base}</g>
     ${stains(seed, dirtArea, kind.startsWith("office") ? 6 : 12)}
     ${dust(seed + 9, w, h, kind.startsWith("office") ? 420 : 200)}
     ${kind.startsWith("office") ? `<path d="M${w * 0.1} ${h * 0.92} q30 -20 60 0 t60 0" stroke="#7A6A50" stroke-width="8" fill="none" opacity=".5"/><rect x="${w * 0.8}" y="${h * 0.82}" width="60" height="40" fill="#9C8B70" opacity=".7" transform="rotate(12 ${w * 0.8} ${h * 0.82})"/>` : ""}
     <rect width="${w}" height="${h}" fill="#6B5A3C" opacity=".08"/>`,
  );
  const after = svg(
    w,
    h,
    `${base}
     <rect width="${w}" height="${h}" fill="url(#glow)" opacity=".35"/>
     ${sparkles(seed + 3, dirtArea, 8)}`,
  );
  return { before, after };
}

function blogScene(kind, w, h) {
  switch (kind) {
    case "default":
      return svg(
        w,
        h,
        `<rect width="${w}" height="${h}" fill="url(#navyGrad)"/>
        ${[...Array(9)].map((_, i) => `<circle cx="${(i * 173) % w}" cy="${(i * 97) % h}" r="${60 + ((i * 37) % 90)}" fill="${C.aqua}" opacity=".08"/>`).join("")}
        <g transform="translate(${w / 2 - 120} ${h / 2 - 150}) scale(4)">
          <path d="M30 2C30 2 8 25 8 40a22 22 0 0 0 44 0C52 25 30 2 30 2Z" fill="#FFFFFF"/>
          <path d="M16 43q7-7 14 0t14 0" fill="none" stroke="${C.aqua}" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M52 3l2.2 6.3L60.5 11.5l-6.3 2.2L52 20l-2.2-6.3-6.3-2.2 6.3-2.2Z" fill="${C.aqua}"/>
        </g>
        ${sparkles(21, { x: 80, y: 60, w: w - 160, h: h - 120 }, 10)}`,
      );
    case "sofa-care":
      return serviceScene("sofa", w, h);
    case "office-hygiene":
      return serviceScene("office", w, h);
    case "carpet-care":
      return serviceScene("carpet", w, h);
    case "mattress-care":
      return svg(w, h, `${room(w, h, h * 0.68)}${mattress(w * 0.16, h * 0.68 - 150, w * 0.68, 200)}${sparkles(31, { x: w * 0.2, y: h * 0.3, w: w * 0.6, h: h * 0.4 }, 9)}`);
    case "move-in":
      return serviceScene("sparkle", w, h);
    default:
      throw new Error(kind);
  }
}

function teamPlaceholder(w, h) {
  const skins = ["#8D5B3C", "#A0694A", "#7A4B30", "#B07A55", "#6E4428"];
  const people = skins.map((skin, i) => person(w * (0.18 + i * 0.16), h * 0.3 + (i % 2) * 20, 1.15, { tool: "none", skin })).join("");
  return svg(
    w,
    h,
    `<rect width="${w}" height="${h}" fill="url(#wall)"/>
    <rect y="${h * 0.78}" width="${w}" height="${h * 0.22}" fill="#CFDAE2"/>
    ${people}
    <rect x="${w * 0.18}" y="${h * 0.05}" width="${w * 0.64}" height="64" rx="32" fill="${C.navy}"/>
    <text x="${w / 2}" y="${h * 0.05 + 42}" text-anchor="middle" font-family="Arial, sans-serif" font-size="30" font-weight="700" fill="#FFFFFF">TEAM PHOTO PLACEHOLDER - REPLACE</text>`,
  );
}

function equipmentScene(w, h) {
  const floorY = h * 0.72;
  return svg(
    w,
    h,
    `${room(w, h, floorY, { windowX: w * 0.7, windowW: w * 0.22 })}
    ${machine(w * 0.08, floorY - 200, 1)}
    <g transform="translate(${w * 0.36} ${floorY - 260})">
      <rect x="0" y="120" width="120" height="150" rx="20" fill="${C.navy}"/>
      <rect x="10" y="130" width="100" height="30" rx="10" fill="${C.aqua}"/>
      <line x1="60" y1="120" x2="60" y2="0" stroke="#5D6B78" stroke-width="12"/>
      <rect x="20" y="-10" width="80" height="20" rx="8" fill="#2B2B2B"/>
      <circle cx="25" cy="272" r="14" fill="#2B2B2B"/><circle cx="95" cy="272" r="14" fill="#2B2B2B"/>
    </g>
    <g transform="translate(${w * 0.56} ${floorY - 160})">
      <rect x="0" y="40" width="110" height="120" rx="40" fill="${C.green}"/>
      <rect x="20" y="60" width="70" height="16" rx="8" fill="#FFFFFF" opacity=".6"/>
      <path d="M100 70 C170 60 180 -10 130 -40" fill="none" stroke="#2B2B2B" stroke-width="8"/>
      <rect x="110" y="-60" width="16" height="40" rx="6" fill="#5D6B78"/>
    </g>
    ${sparkles(41, { x: w * 0.05, y: h * 0.15, w: w * 0.7, h: h * 0.5 }, 8)}`,
  );
}

function ogImage(w, h) {
  return svg(
    w,
    h,
    `<rect width="${w}" height="${h}" fill="url(#navyGrad)"/>
    ${[...Array(7)].map((_, i) => `<circle cx="${900 + (i * 61) % 300}" cy="${(i * 113) % h}" r="${80 + ((i * 29) % 80)}" fill="${C.aqua}" opacity=".1"/>`).join("")}
    <g transform="translate(90 150) scale(3)">
      <path d="M30 2C30 2 8 25 8 40a22 22 0 0 0 44 0C52 25 30 2 30 2Z" fill="#FFFFFF"/>
      <path d="M16 43q7-7 14 0t14 0" fill="none" stroke="${C.aqua}" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M52 3l2.2 6.3L60.5 11.5l-6.3 2.2L52 20l-2.2-6.3-6.3-2.2 6.3-2.2Z" fill="${C.aqua}"/>
    </g>
    <text x="320" y="270" font-family="Arial, sans-serif" font-size="74" font-weight="700" fill="#FFFFFF">Inter Clean Services</text>
    <text x="324" y="345" font-family="Arial, sans-serif" font-size="40" font-weight="700" fill="${C.aquaLight}">Deep Clean. Fresh Living.</text>
    <text x="324" y="430" font-family="Arial, sans-serif" font-size="28" fill="#DCEAF2">Corporate carpet, sofa, curtain and blind cleaning</text>
    <text x="324" y="472" font-family="Arial, sans-serif" font-size="28" fill="#DCEAF2">Island-wide, Sri Lanka  |  interclean.lk  |  +94 77 594 6040</text>`,
  );
}

function certificatePlaceholder(n) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160" role="img" aria-label="Certificate logo placeholder ${n}">
  <rect x="2" y="2" width="236" height="156" rx="14" fill="#F4F7FA" stroke="#0B3C5D" stroke-width="3" stroke-dasharray="10 8"/>
  <circle cx="120" cy="62" r="30" fill="none" stroke="#0B6E76" stroke-width="5"/>
  <path d="M106 62l10 10 18-20" fill="none" stroke="#0B6E76" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="120" y="122" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="700" fill="#0B3C5D">CERTIFICATE LOGO ${n}</text>
  <text x="120" y="142" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" fill="#33475B">PLACEHOLDER</text>
</svg>`;
}

// ---------- write files -----------------------------------------------------
// Never overwrite a real photo that has replaced a placeholder: existing files are
// skipped unless you run `npm run images:placeholders -- --force`.
const FORCE = process.argv.includes("--force");
// `--og` regenerates only the social-share image (public/images/og-default.jpg).
const OG_ONLY = process.argv.includes("--og");

function keepExisting(target) {
  if (FORCE || !existsSync(target)) return false;
  console.log("  - kept existing", path.relative(ROOT, target));
  return true;
}

async function webp(svgString, file, quality = 80) {
  const target = path.join(OUT, file);
  if (keepExisting(target)) return;
  await mkdir(path.dirname(target), { recursive: true });
  await sharp(Buffer.from(svgString)).webp({ quality, effort: 5 }).toFile(target);
  console.log("  ✓", path.relative(ROOT, target));
}

async function writeOg() {
  const og = path.join(OUT, "og-default.jpg");
  if (!OG_ONLY && keepExisting(og)) return;
  await sharp(Buffer.from(ogImage(1200, 630))).jpeg({ quality: 86 }).toFile(og);
  console.log("  ✓", path.relative(ROOT, og));
}

async function main() {
  if (OG_ONLY) return writeOg();
  console.log("Generating placeholder images...");
  await webp(heroScene(1920, 1080), "hero/hero-office-clean.webp", 72);

  const services = {
    "carpet-cleaning": "carpet",
    "sofa-cleaning": "sofa",
    "curtain-blind-cleaning": "carpet",
  };
  for (const [slug, kind] of Object.entries(services)) {
    await webp(serviceScene(kind, 1200, 800), `services/${slug}.webp`);
  }

  const pairs = [
    ["sofa1", "sofa-1", 101],
    ["sofa2", "sofa-2", 202],
    ["carpet2", "carpet-2", 404],
    ["carpet1", "carpet-1", 303],
  ];
  for (const [kind, name, seed] of pairs) {
    const { before, after } = galleryPair(kind, seed);
    await webp(before, `gallery/${name}-before.webp`);
    await webp(after, `gallery/${name}-after.webp`);
  }

  for (const kind of ["default", "sofa-care", "office-hygiene", "carpet-care"]) {
    await webp(blogScene(kind, 1200, 675), `blog/${kind}.webp`);
  }

  await webp(teamPlaceholder(1200, 800), "about/team-placeholder.webp");
  await webp(equipmentScene(1200, 800), "about/equipment.webp");

  await writeOg();

  for (const n of [1, 2, 3]) {
    const file = path.join(OUT, "certificates", `certificate-placeholder-${n}.svg`);
    if (keepExisting(file)) continue;
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, certificatePlaceholder(n));
    console.log("  ✓", path.relative(ROOT, file));
  }

  // Apple touch icon from the favicon
  const icon = path.join(ROOT, "app", "icon.svg");
  await sharp(icon, { density: 400 }).resize(180, 180).png().toFile(path.join(ROOT, "app", "apple-icon.png"));
  await copyFile(icon, path.join(ROOT, "public", "brand", "favicon.svg"));
  console.log("  ✓ app/apple-icon.png, public/brand/favicon.svg");
  console.log("Done.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
