/* Analyse 1 - structure du parcours. */
window.ANALYSIS = window.ANALYSIS || {
  chapters: [
    { id: "ch1", title: "Suites réelles", short: "Suites", tone: "blue" },
    { id: "ch2", title: "Limites de fonctions", short: "Limites", tone: "violet" },
    { id: "ch3", title: "Continuité", short: "Continuité", tone: "amber" },
    { id: "ch4", title: "Dérivabilité", short: "Dérivées", tone: "rose" },
    { id: "ch5", title: "Fonctions monotones et réciproques", short: "Réciproques", tone: "green" },
    { id: "ch6", title: "Convexité", short: "Convexité", tone: "teal" }
  ],
  topics: [],
  exercises: []
};

window.ANAHELP = (function () {
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function axes(xmin, xmax, ymin, ymax, opts) {
    opts = opts || {}; var W = opts.w || 520, H = opts.h || 280, pad = 36;
    var sx = function (x) { return pad + (x - xmin) * (W - 2 * pad) / (xmax - xmin); };
    var sy = function (y) { return H - pad - (y - ymin) * (H - 2 * pad) / (ymax - ymin); };
    var x0 = sx(0), y0 = sy(0);
    var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(opts.label || 'Graphique') + '">';
    out += '<defs><marker id="ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#8a999d"/></marker></defs>';
    out += '<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="8" fill="#fbfcfc"/>';
    for (var gx = Math.ceil(xmin); gx <= Math.floor(xmax); gx++) { var X = sx(gx); out += '<line x1="' + X + '" y1="' + pad + '" x2="' + X + '" y2="' + (H - pad) + '" stroke="#edf2f3" stroke-width="1"/>'; }
    for (var gy = Math.ceil(ymin); gy <= Math.floor(ymax); gy++) { var Y = sy(gy); out += '<line x1="' + pad + '" y1="' + Y + '" x2="' + (W - pad) + '" y2="' + Y + '" stroke="#edf2f3" stroke-width="1"/>'; }
    out += '<line x1="' + pad + '" y1="' + y0 + '" x2="' + (W - pad + 8) + '" y2="' + y0 + '" stroke="#8a999d" stroke-width="1.2" marker-end="url(#ah)"/>';
    out += '<line x1="' + x0 + '" y1="' + (H - pad) + '" x2="' + x0 + '" y2="' + (pad - 8) + '" stroke="#8a999d" stroke-width="1.2" marker-end="url(#ah)"/>';
    out += '<text x="' + (W - pad + 10) + '" y="' + (y0 + 4) + '" font-size="12" fill="#6b7b80" font-family="Georgia,serif">x</text>';
    out += '<text x="' + (x0 + 6) + '" y="' + (pad - 10) + '" font-size="12" fill="#6b7b80" font-family="Georgia,serif">y</text>';
    for (var tx = Math.ceil(xmin); tx <= Math.floor(xmax); tx++) { if (tx === 0) continue; var X2 = sx(tx); out += '<line x1="' + X2 + '" y1="' + (y0 - 3) + '" x2="' + X2 + '" y2="' + (y0 + 3) + '" stroke="#8a999d"/><text x="' + X2 + '" y="' + (y0 + 15) + '" font-size="10" text-anchor="middle" fill="#7a8a8e">' + tx + '</text>'; }
    for (var ty = Math.ceil(ymin); ty <= Math.floor(ymax); ty++) { if (ty === 0) continue; var Y2 = sy(ty); out += '<line x1="' + (x0 - 3) + '" y1="' + Y2 + '" x2="' + (x0 + 3) + '" y2="' + Y2 + '" stroke="#8a999d"/><text x="' + (x0 - 8) + '" y="' + (Y2 + 4) + '" font-size="10" text-anchor="end" fill="#7a8a8e">' + ty + '</text>'; }
    out += '<text x="' + (x0 - 6) + '" y="' + (y0 + 14) + '" font-size="10" fill="#7a8a8e">0</text>';
    return { W: W, H: H, pad: pad, sx: sx, sy: sy, x0: x0, y0: y0, svg: out, opts: opts };
  }
  function close(g) { return g.svg + '</svg>'; }
  function path(g, fn, color, width, dash, xmin, xmax, n) {
    xmin = xmin == null ? -999 : xmin; xmax = xmax == null ? 999 : xmax; n = n || 400;
    var d = "", started = false;
    for (var i = 0; i <= n; i++) {
      var x = xmin + (xmax - xmin) * i / n;
      if (x < -999) continue;
      var y = fn(x);
      if (!isFinite(y) || Math.abs(y) > 1e4) { started = false; continue; }
      var X = g.sx(x), Y = g.sy(y);
      if (Y < g.pad - 40 || Y > g.H - g.pad + 40) { started = false; continue; }
      d += (started ? " L" : " M") + X.toFixed(2) + "," + Y.toFixed(2);
      started = true;
    }
    return '<path d="' + d + '" fill="none" stroke="' + (color || '#0b5563') + '" stroke-width="' + (width || 2.2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>';
  }
  function dot(g, x, y, color, r, labelText, dx, dy) {
    var X = g.sx(x), Y = g.sy(y), out = '<circle cx="' + X + '" cy="' + Y + '" r="' + (r || 3.5) + '" fill="' + (color || '#c77d2b') + '"/>';
    if (labelText) out += '<text x="' + (X + (dx || 6)) + '" y="' + (Y + (dy || -8)) + '" font-size="12" fill="' + (color || '#5b3a12') + '" font-family="Georgia,serif">' + esc(labelText) + '</text>';
    return out;
  }
  function hline(g, y, color, dash) { return '<line x1="' + g.pad + '" y1="' + g.sy(y) + '" x2="' + (g.W - g.pad) + '" y2="' + g.sy(y) + '" stroke="' + (color || '#c77d2b') + '" stroke-width="1.2"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function vline(g, x, color, dash) { return '<line x1="' + g.sx(x) + '" y1="' + g.pad + '" x2="' + g.sx(x) + '" y2="' + (g.H - g.pad) + '" stroke="' + (color || '#c77d2b') + '" stroke-width="1.2"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function label(g, x, y, text, color, anchor) { return '<text x="' + g.sx(x) + '" y="' + g.sy(y) + '" font-size="12" fill="' + (color || '#334') + '" text-anchor="' + (anchor || 'start') + '" font-family="Georgia,serif">' + esc(text) + '</text>'; }
  function area(g, fn, a, b, color, opacity) {
    var n = 200, d = "M" + g.sx(a).toFixed(2) + "," + g.sy(0).toFixed(2);
    for (var i = 0; i <= n; i++) { var x = a + (b - a) * i / n; var y = fn(x); d += " L" + g.sx(x).toFixed(2) + "," + g.sy(y).toFixed(2); }
    d += " L" + g.sx(b).toFixed(2) + "," + g.sy(0).toFixed(2) + " Z";
    return '<path d="' + d + '" fill="' + (color || '#0b5563') + '" fill-opacity="' + (opacity == null ? 0.12 : opacity) + '" stroke="none"/>';
  }
  function segment(g, x1, y1, x2, y2, color, dash, width) { return '<line x1="' + g.sx(x1) + '" y1="' + g.sy(y1) + '" x2="' + g.sx(x2) + '" y2="' + g.sy(y2) + '" stroke="' + (color || '#c77d2b') + '" stroke-width="' + (width || 1.5) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function textAt(g, x, y, text, color, size, anchor) { return '<text x="' + g.sx(x) + '" y="' + g.sy(y) + '" font-size="' + (size || 12) + '" fill="' + (color || '#334') + '" text-anchor="' + (anchor || 'start') + '" font-family="Georgia,serif">' + text + '</text>'; }
  function openDot(g, x, y, color) { var X = g.sx(x), Y = g.sy(y); return '<circle cx="' + X + '" cy="' + Y + '" r="3.5" fill="#fff" stroke="' + (color || '#c77d2b') + '" stroke-width="1.5"/>'; }
  return { esc: esc, axes: axes, close: close, path: path, dot: dot, hline: hline, vline: vline, label: label, area: area, segment: segment, textAt: textAt, openDot: openDot };
})();
