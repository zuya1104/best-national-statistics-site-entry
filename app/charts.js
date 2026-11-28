// Arunika charts: small dependency-free SVG chart builders.
// Every function takes plain data and returns an SVG string. No canvas,
// no network, no library — the charts are part of the page itself.

const INK = "#14324f";
const TEAL = "#0e7c7b";
const AMBER = "#d98e04";
const RUST = "#c2452d";
const SLATE = "#5b7288";
const GRID = "#dbe4ec";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function niceMax(values) {
  const m = Math.max(...values.map(Math.abs));
  if (m <= 0) return 1;
  const p = Math.pow(10, Math.floor(Math.log10(m)));
  const n = m / p;
  const step = n <= 1 ? 1 : n <= 1.5 ? 1.5 : n <= 2 ? 2 : n <= 3 ? 3 : n <= 4 ? 4 : n <= 5 ? 5 : n <= 6 ? 6 : n <= 8 ? 8 : 10;
  return step * p;
}

function axisLabels(min, max, count) {
  const out = [];
  for (let i = 0; i <= count; i++) out.push(min + ((max - min) * i) / count);
  return out;
}

// A line chart with labelled axes, gridlines and a dot on every point.
// opts: { width, height, years, values, unit, color, zeroLine }
export function lineChart(opts) {
  const w = opts.width || 560;
  const h = opts.height || 240;
  const padL = 46;
  const padR = 12;
  const padT = 12;
  const padB = 26;
  const iw = w - padL - padR;
  const ih = h - padT - padB;
  const vals = opts.values;
  const lo = opts.floor !== undefined ? opts.floor : Math.min(0, ...vals);
  const hi = niceMax(vals.map((v) => v - lo)) + lo;
  const top = hi;
  const y = (v) => padT + ih - ((v - lo) / (top - lo)) * ih;
  const x = (i) => padL + (i / (vals.length - 1)) * iw;
  const fmt = opts.format || ((v) => String(v));
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.label || "Line chart")}">`;
  for (const t of axisLabels(lo, top, 4)) {
    const yy = y(t);
    s += `<line x1="${padL}" y1="${yy}" x2="${w - padR}" y2="${yy}" stroke="${GRID}" stroke-width="1"/>`;
    s += `<text x="${padL - 6}" y="${yy + 4}" text-anchor="end" font-size="10" fill="${SLATE}">${esc(fmt(t))}</text>`;
  }
  if (lo < 0 && top > 0) {
    s += `<line x1="${padL}" y1="${y(0)}" x2="${w - padR}" y2="${y(0)}" stroke="${SLATE}" stroke-width="1"/>`;
  }
  const pts = vals.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  s += `<polyline points="${pts}" fill="none" stroke="${opts.color || TEAL}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  vals.forEach((v, i) => {
    s += `<circle cx="${x(i)}" cy="${y(v)}" r="3.2" fill="${opts.color || TEAL}" stroke="#fff" stroke-width="1.2"/>`;
    if (opts.showValues) {
      s += `<text x="${x(i)}" y="${y(v) - 8}" text-anchor="middle" font-size="10" fill="${INK}">${esc(fmt(v))}</text>`;
    }
  });
  opts.years.forEach((yr, i) => {
    if (i % 2 === 0 || i === opts.years.length - 1) {
      s += `<text x="${x(i)}" y="${h - 8}" text-anchor="middle" font-size="10" fill="${SLATE}">${yr}</text>`;
    }
  });
  s += "</svg>";
  return s;
}

// Vertical bars with a value label on each bar.
export function barChart(opts) {
  const w = opts.width || 560;
  const h = opts.height || 240;
  const padL = 46;
  const padR = 12;
  const padT = 16;
  const padB = 26;
  const iw = w - padL - padR;
  const ih = h - padT - padB;
  const vals = opts.values;
  const lo = Math.min(0, ...vals);
  const hi = niceMax(vals.map((v) => v - lo)) + lo;
  const y = (v) => padT + ih - ((v - lo) / (hi - lo)) * ih;
  const fmt = opts.format || ((v) => String(v));
  const n = vals.length;
  const slot = iw / n;
  const bw = Math.min(34, slot * 0.62);
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.label || "Bar chart")}">`;
  for (const t of axisLabels(lo, hi, 4)) {
    const yy = y(t);
    s += `<line x1="${padL}" y1="${yy}" x2="${w - padR}" y2="${yy}" stroke="${GRID}" stroke-width="1"/>`;
    s += `<text x="${padL - 6}" y="${yy + 4}" text-anchor="end" font-size="10" fill="${SLATE}">${esc(fmt(t))}</text>`;
  }
  if (lo < 0) {
    s += `<line x1="${padL}" y1="${y(0)}" x2="${w - padR}" y2="${y(0)}" stroke="${SLATE}" stroke-width="1"/>`;
  }
  vals.forEach((v, i) => {
    const bx = padL + i * slot + (slot - bw) / 2;
    const top = v >= 0 ? y(v) : y(0);
    const height = Math.abs(y(v) - y(0));
    const color = v < 0 ? RUST : opts.color || TEAL;
    s += `<rect x="${bx.toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(height, 1).toFixed(1)}" rx="2" fill="${color}"/>`;
    s += `<text x="${(bx + bw / 2).toFixed(1)}" y="${(top - 5).toFixed(1)}" text-anchor="middle" font-size="10" fill="${INK}">${esc(fmt(v))}</text>`;
    s += `<text x="${(bx + bw / 2).toFixed(1)}" y="${h - 8}" text-anchor="middle" font-size="10" fill="${SLATE}">${opts.years[i]}</text>`;
  });
  s += "</svg>";
  return s;
}

// Horizontal bars: a labelled list, best for ranked shares. Each row
// carries its size as `value`, or as `share` for share-of-total lists.
export function hbarList(rows, opts) {
  const w = (opts && opts.width) || 560;
  const rowH = (opts && opts.rowHeight) || 30;
  const sizeOf = (r) => (r.value !== undefined ? r.value : r.share);
  const max = Math.max(...rows.map(sizeOf));
  const labelW = (opts && opts.labelWidth) || 190;
  const valW = 52;
  const h = rows.length * rowH + 8;
  const fmt = (opts && opts.format) || ((v) => `${v.toFixed(1)}%`);
  const colors = (opts && opts.colors) || [TEAL, "#128a7a", "#2a9d8f", "#43aa8b", "#5fb89a", "#7cc4a8", "#95cdb6", "#aed6c4", "#c4ded0", "#d8e6dc", "#e6efe8", "#d98e04", "#c2452d"];
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc((opts && opts.label) || "Ranked bars")}">`;
  rows.forEach((r, i) => {
    const y = 8 + i * rowH;
    const v = sizeOf(r);
    const bw = ((w - labelW - valW - 8) * v) / max;
    s += `<text x="0" y="${y + 15}" font-size="12" fill="${INK}">${esc(r.name)}</text>`;
    s += `<rect x="${labelW}" y="${y + 4}" width="${Math.max(bw, 2).toFixed(1)}" height="14" rx="3" fill="${colors[i % colors.length]}"/>`;
    s += `<text x="${w - valW + 6}" y="${y + 15}" font-size="12" fill="${INK}">${esc(fmt(v))}</text>`;
  });
  s += "</svg>";
  return s;
}

// Population pyramid: male bars left, female bars right, age groups centre.
export function pyramid(groups, opts) {
  const w = (opts && opts.width) || 560;
  const rowH = (opts && opts.rowHeight) || 17;
  const mid = w / 2;
  const max = Math.max(...groups.map((g) => Math.max(g.male, g.female)));
  const h = groups.length * rowH + 34;
  const gap = 30;
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Population pyramid by age group, 2024">`;
  s += `<text x="${mid - gap}" y="14" text-anchor="end" font-size="11" font-weight="600" fill="${INK}">Male</text>`;
  s += `<text x="${mid + gap}" y="14" font-size="11" font-weight="600" fill="${INK}">Female</text>`;
  groups.forEach((g, i) => {
    const y = 20 + i * rowH;
    const mw = ((mid - gap - 16) * g.male) / max;
    const fw = ((mid - gap - 16) * g.female) / max;
    s += `<rect x="${(mid - gap - mw).toFixed(1)}" y="${y}" width="${mw.toFixed(1)}" height="${rowH - 4}" rx="2" fill="${TEAL}"/>`;
    s += `<rect x="${mid + gap}" y="${y}" width="${fw.toFixed(1)}" height="${rowH - 4}" rx="2" fill="${AMBER}"/>`;
    s += `<text x="${mid}" y="${y + 11}" text-anchor="middle" font-size="10" fill="${SLATE}">${esc(g.group)}</text>`;
  });
  s += `<text x="${mid - gap}" y="${h - 4}" text-anchor="end" font-size="10" fill="${SLATE}">Share of population, %</text>`;
  s += `<text x="${mid + gap}" y="${h - 4}" font-size="10" fill="${SLATE}">Share of population, %</text>`;
  s += "</svg>";
  return s;
}

// A simple donut: segments with a centre label. Each row carries its size
// as `value`, or as `share` for share-of-total lists.
export function donut(rows, opts) {
  const size = (opts && opts.size) || 220;
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const inner = r * 0.62;
  const sizeOf = (row) => (row.value !== undefined ? row.value : row.share);
  const total = rows.reduce((a, b) => a + sizeOf(b), 0);
  const colors = (opts && opts.colors) || [TEAL, AMBER, RUST, "#2a9d8f", "#e9c46a", "#6a994e", "#457b9d", "#8d99ae"];
  let s = `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="${esc((opts && opts.label) || "Donut chart")}">`;
  let angle = -Math.PI / 2;
  rows.forEach((row, i) => {
    const frac = sizeOf(row) / total;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    angle = a1;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1);
    const yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0);
    const yi0 = cy + inner * Math.sin(a0);
    s += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${colors[i % colors.length]}"/>`;
  });
  s += `<text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="15" font-weight="700" fill="${INK}">${esc((opts && opts.centre) || "")}</text>`;
  s += `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="${SLATE}">${esc((opts && opts.centreSub) || "")}</text>`;
  s += "</svg>";
  return s;
}
