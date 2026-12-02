// Helpers for drawing the diagrams in figures-*.js as inline SVG strings. Colors come from CSS
// classes (fg-*) so the diagrams follow light and dark mode. Text in diagrams is plain Unicode.

const FIGURES = {};

const FG = {
  W: 480,
  H: 280,

  esc(text) {
    return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  },

  n(value) {
    return Math.round(value * 10) / 10;
  },

  // Wraps drawing commands in an <svg> with an accessible label.
  svg(inner, label, { w = FG.W, h = FG.H } = {}) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${FG.esc(label)}">${inner}</svg>`;
  },

  line(x1, y1, x2, y2, cls = "fg-ink", dash = false) {
    return `<line x1="${FG.n(x1)}" y1="${FG.n(y1)}" x2="${FG.n(x2)}" y2="${FG.n(y2)}" class="${cls}"${dash ? ' stroke-dasharray="5 4"' : ""}/>`;
  },

  arrow(x1, y1, x2, y2, cls = "fg-ink") {
    const angle = Math.atan2(y2 - y1, x2 - x1);
    const size = 8;
    const left = [x2 - size * Math.cos(angle - 0.4), y2 - size * Math.sin(angle - 0.4)];
    const right = [x2 - size * Math.cos(angle + 0.4), y2 - size * Math.sin(angle + 0.4)];
    return FG.line(x1, y1, x2, y2, cls) +
      `<polygon points="${FG.n(x2)},${FG.n(y2)} ${FG.n(left[0])},${FG.n(left[1])} ${FG.n(right[0])},${FG.n(right[1])}" class="${cls} fg-head"/>`;
  },

  circle(cx, cy, r, cls = "fg-ink") {
    return `<circle cx="${FG.n(cx)}" cy="${FG.n(cy)}" r="${FG.n(r)}" class="${cls}"/>`;
  },

  ellipse(cx, cy, rx, ry, cls = "fg-ink") {
    return `<ellipse cx="${FG.n(cx)}" cy="${FG.n(cy)}" rx="${FG.n(rx)}" ry="${FG.n(ry)}" class="${cls}"/>`;
  },

  rect(x, y, w, h, cls = "fg-ink", r = 0) {
    return `<rect x="${FG.n(x)}" y="${FG.n(y)}" width="${FG.n(w)}" height="${FG.n(h)}" rx="${r}" class="${cls}"/>`;
  },

  poly(points, cls = "fg-ink") {
    return `<polygon points="${points.map(([x, y]) => `${FG.n(x)},${FG.n(y)}`).join(" ")}" class="${cls}"/>`;
  },

  path(d, cls = "fg-ink") {
    return `<path d="${d}" class="${cls}"/>`;
  },

  // anchor: "start", "middle" or "end". cls picks the color: fg-t, fg-tm (muted), fg-ta (accent).
  text(x, y, content, { cls = "fg-t", anchor = "middle", size = 13 } = {}) {
    return `<text x="${FG.n(x)}" y="${FG.n(y)}" class="${cls}" text-anchor="${anchor}" font-size="${size}">${FG.esc(content)}</text>`;
  },

  // A chart with its own coordinate system. Every drawing method takes data coordinates.
  chart({ w = FG.W, h = FG.H, x = [-5, 5], y = [-5, 5], pad = { l: 36, r: 16, t: 16, b: 30 } } = {}) {
    const X = (v) => pad.l + ((v - x[0]) / (x[1] - x[0])) * (w - pad.l - pad.r);
    const Y = (v) => h - pad.b - ((v - y[0]) / (y[1] - y[0])) * (h - pad.t - pad.b);
    const api = {
      X,
      Y,
      w,
      h,
      wrap(inner, label) {
        return FG.svg(inner, label, { w, h });
      },
      axes({ xlabel = "", ylabel = "", xticks = [], yticks = [], origin = true } = {}) {
        const ox = origin && x[0] <= 0 && x[1] >= 0 ? X(0) : X(x[0]);
        const oy = origin && y[0] <= 0 && y[1] >= 0 ? Y(0) : Y(y[0]);
        let out = FG.arrow(X(x[0]), oy, X(x[1]) + 6, oy, "fg-axis") + FG.arrow(ox, Y(y[0]), ox, Y(y[1]) - 6, "fg-axis");
        for (const [value, label] of xticks) {
          out += FG.line(X(value), oy - 3, X(value), oy + 3, "fg-axis") + FG.text(X(value), oy + 16, label ?? value, { cls: "fg-tm", size: 11 });
        }
        for (const [value, label] of yticks) {
          out += FG.line(ox - 3, Y(value), ox + 3, Y(value), "fg-axis") + FG.text(ox - 7, Y(value) + 4, label ?? value, { cls: "fg-tm", anchor: "end", size: 11 });
        }
        if (xlabel) out += FG.text(w - pad.r, h - 6, xlabel, { cls: "fg-tm", anchor: "end", size: 12 });
        if (ylabel) out += FG.text(pad.l + 6, pad.t + 2, ylabel, { cls: "fg-tm", anchor: "start", size: 12 });
        return out;
      },
      curve(fn, cls = "fg-a", { from = x[0], to = x[1], steps = 240 } = {}) {
        let d = "";
        let pen = false;
        for (let i = 0; i <= steps; i++) {
          const v = from + ((to - from) * i) / steps;
          const value = fn(v);
          if (!Number.isFinite(value) || value < y[0] - (y[1] - y[0]) || value > y[1] + (y[1] - y[0])) {
            pen = false;
            continue;
          }
          d += `${pen ? "L" : "M"}${FG.n(X(v))},${FG.n(Y(value))} `;
          pen = true;
        }
        return FG.path(d, `${cls} fg-curve`);
      },
      area(fn, a, b, cls = "fg-fill-a", { base = () => 0, steps = 120 } = {}) {
        const top = [];
        const bottom = [];
        for (let i = 0; i <= steps; i++) {
          const v = a + ((b - a) * i) / steps;
          top.push([X(v), Y(fn(v))]);
          bottom.unshift([X(v), Y(base(v))]);
        }
        return FG.poly([...top, ...bottom], cls);
      },
      line(x1, y1, x2, y2, cls = "fg-ink", dash = false) {
        return FG.line(X(x1), Y(y1), X(x2), Y(y2), cls, dash);
      },
      arrow(x1, y1, x2, y2, cls = "fg-ink") {
        return FG.arrow(X(x1), Y(y1), X(x2), Y(y2), cls);
      },
      point(px, py, cls = "fg-dot", r = 4.5) {
        return FG.circle(X(px), Y(py), r, cls);
      },
      text(px, py, content, opts = {}) {
        return FG.text(X(px), Y(py), content, opts);
      },
      rect(x1, y1, x2, y2, cls = "fg-fill-a") {
        return FG.rect(X(x1), Y(y2), X(x2) - X(x1), Y(y1) - Y(y2), cls);
      },
    };
    return api;
  },
};
