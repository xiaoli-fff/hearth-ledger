// charts.js — small inline-SVG charts drawn from the household's own
// numbers. No library, no images: every chart is a string of SVG that
// views.js drops into the page.

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

const GRID = "#e6e1d5";
const AXIS = "#8a8578";
const INK = "#22392e";

// Donut chart: parts [{label, value, color}]. The centre shows the total.
export function donutChart(parts, opts = {}) {
  const size = opts.size || 230;
  const c = size / 2;
  const r = c - 14;
  const total = parts.reduce((a, p) => a + p.value, 0) || 1;
  let acc = 0;
  let s = `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="${esc(opts.label || "Donut chart")}">`;
  for (const p of parts) {
    if (p.value <= 0) continue;
    const a0 = (acc / total) * Math.PI * 2 - Math.PI / 2;
    acc += p.value;
    const a1 = (acc / total) * Math.PI * 2 - Math.PI / 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = c + r * Math.cos(a0);
    const y0 = c + r * Math.sin(a0);
    const x1 = c + r * Math.cos(a1);
    const y1 = c + r * Math.sin(a1);
    s += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${c} ${c} Z" fill="${p.color}"/>`;
  }
  s += `<circle cx="${c}" cy="${c}" r="${r - 36}" fill="#fffdf7"/>`;
  s += `<text x="${c}" y="${c - 2}" text-anchor="middle" font-size="24" font-weight="800" fill="${INK}">${esc(opts.center || "")}</text>`;
  s += `<text x="${c}" y="${c + 18}" text-anchor="middle" font-size="11" fill="${AXIS}">${esc(opts.centerSub || "")}</text>`;
  return s + "</svg>";
}

// Grouped vertical bars: groups [{label, income, spending}].
export function groupedBarChart(groups, opts = {}) {
  const w = opts.width || 640;
  const h = opts.height || 280;
  const padL = 58;
  const padB = 34;
  const padT = 16;
  const max = Math.max(...groups.flatMap((g) => [g.income, g.spending])) * 1.08;
  const plotW = w - padL - 14;
  const plotH = h - padT - padB;
  const gw = plotW / groups.length;
  const bw = Math.min(30, gw * 0.3);
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.label || "Bar chart")}">`;
  for (let i = 0; i <= 4; i++) {
    const y = padT + (plotH * i) / 4;
    const v = max * (1 - i / 4);
    s += `<line x1="${padL}" y1="${y}" x2="${w - 14}" y2="${y}" stroke="${GRID}" stroke-width="1"/>`;
    s += `<text x="${padL - 6}" y="${y + 4}" text-anchor="end" font-size="11" fill="${AXIS}">$${Math.round(v).toLocaleString("en-US")}</text>`;
  }
  groups.forEach((g, i) => {
    const cx = padL + i * gw + gw / 2;
    const ih = (g.income / max) * plotH;
    const sh = (g.spending / max) * plotH;
    s += `<rect x="${(cx - bw - 3).toFixed(1)}" y="${(padT + plotH - ih).toFixed(1)}" width="${bw}" height="${ih.toFixed(1)}" rx="2" fill="#2e6b4f"/>`;
    s += `<rect x="${(cx + 3).toFixed(1)}" y="${(padT + plotH - sh).toFixed(1)}" width="${bw}" height="${sh.toFixed(1)}" rx="2" fill="#d97b29"/>`;
    s += `<text x="${cx.toFixed(1)}" y="${h - 12}" text-anchor="middle" font-size="11" fill="${AXIS}">${esc(g.label)}</text>`;
  });
  return s + "</svg>";
}

// Horizontal bars: rows [{label, value, valueLabel, color}].
export function hbarChart(rows, opts = {}) {
  const rowH = opts.rowHeight || 32;
  const w = opts.width || 640;
  const labelW = opts.labelWidth || 150;
  const h = rows.length * rowH + 14;
  const max = Math.max(...rows.map((r) => r.value)) * 1.05;
  const barMax = w - labelW - 90;
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.label || "Horizontal bar chart")}">`;
  rows.forEach((r, i) => {
    const y = 7 + i * rowH;
    const bw = Math.max(2, (r.value / max) * barMax);
    s += `<text x="${labelW - 8}" y="${y + 15}" text-anchor="end" font-size="12" fill="${INK}">${esc(r.label)}</text>`;
    s += `<rect x="${labelW}" y="${y + 3}" width="${bw.toFixed(1)}" height="16" rx="3" fill="${r.color || "#2e6b4f"}"/>`;
    s += `<text x="${labelW + bw + 7}" y="${y + 15}" font-size="12" font-weight="700" fill="${INK}">${esc(r.valueLabel || r.value)}</text>`;
  });
  return s + "</svg>";
}

export const COLORS = { ink: INK, green: "#2e6b4f", amber: "#d97b29", grey: AXIS };
