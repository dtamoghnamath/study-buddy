// Diagrams for the mathematics topics.
(() => {
  const { chart, text, line, arrow, circle, rect, poly, path, ellipse } = FG;
  const PI = Math.PI;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  // ---- Derivatives
  const secant = (() => {
    const c = chart({ x: [-0.5, 6], y: [-0.5, 8] });
    const f = (v) => 0.2 * v * v + 0.5;
    return c.wrap(
      c.axes({ xlabel: "x", ylabel: "y" }) + c.curve(f, "fg-a") +
      c.line(1, 0.7 - 1.0 * 1, 6, 0.7 + 1.0 * 5, "fg-b", true) +
      c.line(0.2, 0.7 - 0.4 * 0.8, 3.2, 0.7 + 0.4 * 2.2, "fg-c") +
      c.point(1, 0.7) + c.point(4, 3.7) +
      c.text(4.1, 2.9, "(x+h, f(x+h))", label("fg-tm", "start")) + c.text(0.9, 1.5, "(x, f(x))", label("fg-tm", "start")) +
      c.text(-0.3, 7.6, "secant (dashed): slope (f(x+h)−f(x))/h", label("fg-tb", "start")) +
      c.text(-0.3, 6.8, "tangent (solid): slope f′(x), when h → 0", label("fg-tc", "start")),
      "A curve with a secant line through two points and the tangent line at the first point");
  })();
  const slopeGraph = (() => {
    const c = chart({ x: [-2.6, 2.6], y: [-1.6, 2.2] });
    return c.wrap(
      c.axes({ xlabel: "x", xticks: [[-2], [-1], [1], [2]] }) +
      c.curve((v) => v ** 3 / 3 - v, "fg-a") + c.curve((v) => v * v - 1, "fg-b") +
      c.line(-1, -1.5, -1, 2.1, "fg-grid", true) + c.line(1, -1.5, 1, 2.1, "fg-grid", true) +
      c.point(-1, 2 / 3) + c.point(1, -2 / 3) +
      c.text(-1.1, 1.0, "peak: f′ = 0", label("fg-tm", "end")) + c.text(1.1, -1.15, "valley: f′ = 0", label("fg-tm", "start")) +
      c.text(0.1, 2.05, "f′(x) = x² − 1  (orange)", label("fg-tb", "start")) + c.text(0.1, -1.45, "f(x) = x³/3 − x  (blue)", label("fg-ta", "start")),
      "Graphs of f(x) = x³/3 − x and its derivative, which is zero where f has a peak or a valley");
  })();
  FIGURES.derivatives = [
    { section: "Key ideas", caption: "As h shrinks, the secant line turns into the tangent line, and its slope becomes the derivative.", svg: secant },
    { section: "Worked examples", caption: "Where the derivative f′ crosses zero, the original function f has a peak or a valley.", svg: slopeGraph },
  ];

  // ---- Quadratics
  const parabola = (() => {
    const c = chart({ x: [-0.8, 4.8], y: [-1.8, 4.6] });
    const f = (v) => v * v - 4 * v + 3;
    return c.wrap(
      c.axes({ xlabel: "x", ylabel: "y", xticks: [[1], [2], [3]], yticks: [[-1], [3]] }) + c.curve(f, "fg-a") +
      c.line(2, -1.7, 2, 4.3, "fg-grid", true) + c.point(1, 0) + c.point(3, 0) + c.point(2, -1, "fg-dot") +
      c.text(0.9, 0.55, "root", label("fg-tm", "end")) + c.text(3.1, 0.55, "root", label("fg-tm", "start")) +
      c.text(2.15, -1.45, "vertex (2, −1)", label("fg-tm", "start")) + c.text(2.1, 4.1, "axis x = −b/2a", label("fg-tm", "start")) +
      c.text(4.7, 4.1, "y = x² − 4x + 3", label("fg-ta", "end")),
      "The parabola y = x² − 4x + 3 with its two roots, vertex and axis of symmetry");
  })();
  const discriminant = (() => {
    const panels = [
      { f: (v) => v * v - 1, title: "Δ > 0", note: "two roots", roots: [-1, 1] },
      { f: (v) => v * v, title: "Δ = 0", note: "one root", roots: [0] },
      { f: (v) => v * v + 1, title: "Δ < 0", note: "no real roots", roots: [] },
    ];
    let inner = "";
    panels.forEach((p, i) => {
      const c = chart({ w: 150, h: 220, x: [-2, 2], y: [-1.6, 3], pad: { l: 8, r: 8, t: 30, b: 34 } });
      inner += `<g transform="translate(${i * 160},0)">` + c.axes({ origin: true }) + c.curve(p.f, "fg-a") +
        p.roots.map((r) => c.point(r, 0)).join("") +
        c.text(0, 3.3, p.title, label("fg-ta", "middle", 14)) + FG.text(75, 212, p.note, { cls: "fg-tm", size: 12 }) + "</g>";
    });
    return FG.svg(inner, "Three parabolas: two real roots when the discriminant is positive, one when it is zero, none when it is negative", { w: 480, h: 224 });
  })();
  FIGURES.quadratics = [
    { section: "Key ideas", caption: "The roots are where the parabola crosses the x-axis, and the vertex sits on the axis of symmetry.", svg: parabola },
    { section: "Worked examples", caption: "The sign of the discriminant Δ = b² − 4ac decides how many times the parabola meets the x-axis.", svg: discriminant },
  ];

  // ---- Probability
  const venn = FG.svg(
    rect(20, 20, 440, 230, "fg-ink", 8) +
    circle(190, 135, 80, "fg-fill-a") + circle(290, 135, 80, "fg-fill-b") +
    text(150, 138, "A only", label("fg-t")) + text(330, 138, "B only", label("fg-t")) + text(240, 130, "A ∩ B", label("fg-t")) + text(240, 148, "both", label("fg-tm", "middle", 11)) +
    text(34, 40, "Ω (all outcomes)", label("fg-tm", "start")) + text(120, 60, "A", label("fg-ta", "middle", 16)) + text(360, 60, "B", label("fg-tb", "middle", 16)) +
    text(240, 240, "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)", label("fg-t", "middle", 13)),
    "A Venn diagram of two overlapping events A and B inside the set of all outcomes");
  const dice = (() => {
    const c = chart({ x: [0.5, 12.5], y: [0, 7], pad: { l: 36, r: 16, t: 16, b: 34 } });
    const counts = [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1];
    let bars = "";
    counts.forEach((n, i) => {
      const s = i + 2;
      bars += c.rect(s - 0.4, 0, s + 0.4, n, s === 7 ? "fg-fill-b" : "fg-fill-a") + c.text(s, n + 0.45, `${n}/36`, label("fg-tm", "middle", 10));
    });
    return c.wrap(c.axes({ xlabel: "sum of two dice", xticks: counts.map((_, i) => [i + 2]), origin: false }) + bars + c.text(7, 6.9, "7 is the most likely sum", label("fg-tb", "middle", 12)),
      "A bar chart of how many of the 36 outcomes give each sum of two dice, with 7 the most likely");
  })();
  FIGURES.probability = [
    { section: "Key ideas", caption: "Adding P(A) and P(B) counts the overlap twice, so P(A ∩ B) is subtracted once.", svg: venn },
    { section: "Worked examples", caption: "Counting outcomes: 6 of the 36 rolls of two dice add to 7, so P(sum = 7) = 1/6.", svg: dice },
  ];

  // ---- Integrals
  const riemann = (() => {
    const c = chart({ x: [-0.4, 4.6], y: [-0.4, 6] });
    const f = (v) => 0.25 * v * v + 1;
    let bars = "";
    const n = 8;
    for (let i = 0; i < n; i++) {
      const x0 = (4 * i) / n;
      bars += c.rect(x0, 0, x0 + 4 / n, f(x0), "fg-fill-a");
    }
    return c.wrap(c.axes({ xlabel: "x", xticks: [[0], [4]] }) + bars + c.curve(f, "fg-b") +
      c.text(0.3, 5.5, "area ≈ Σ f(xᵢ)·Δx → ∫ f(x) dx", label("fg-ta", "start")) + c.text(2, 0.35, "width Δx", label("fg-tm", "middle", 11)),
      "Rectangles under a curve approximating the area, which the integral finds exactly");
  })();
  const between = (() => {
    const c = chart({ x: [-0.2, 1.3], y: [-0.2, 1.3], pad: { l: 36, r: 16, t: 16, b: 30 } });
    return c.wrap(c.axes({ xlabel: "x", xticks: [[0], [1]], yticks: [[1]] }) + c.area((v) => v, 0, 1, "fg-fill-c", { base: (v) => v * v }) +
      c.curve((v) => v, "fg-a", { from: 0, to: 1.2 }) + c.curve((v) => v * v, "fg-b", { from: 0, to: 1.12 }) +
      c.text(1.28, 1.2, "y = x", label("fg-ta", "end")) + c.text(1.28, 0.72, "y = x²", label("fg-tb", "end")) +
      c.text(-0.15, 1.2, "shaded area = ∫₀¹ (x − x²) dx = 1/6", label("fg-tc", "start")),
      "The area between the curves y = x and y = x² from 0 to 1");
  })();
  FIGURES.integrals = [
    { section: "Key ideas", caption: "The definite integral is the limit of the total area of thinner and thinner rectangles.", svg: riemann },
    { section: "Worked examples", caption: "Area between two curves is the integral of the upper curve minus the lower curve.", svg: between },
  ];

  // ---- Limits
  const hole = (() => {
    const c = chart({ x: [-1.5, 4], y: [-0.5, 5] });
    return c.wrap(c.axes({ xlabel: "x", xticks: [[1]], yticks: [[2]] }) + c.line(-1.2, -0.2, 3.8, 4.8, "fg-a") +
      c.line(1, 0, 1, 2, "fg-grid", true) + c.line(-1.5, 2, 1, 2, "fg-grid", true) + c.point(1, 2, "fg-dot", 6) +
      FG.circle(c.X(1), c.Y(2), 4, "fg-box") +
      c.text(1.2, 1.2, "f(1) is undefined (a hole)", label("fg-tm", "start")) + c.text(-1.4, 2.6, "limit = 2", label("fg-tb", "start", 13)) +
      c.text(3.9, 0.2, "f(x) = (x² − 1)/(x − 1)", label("fg-ta", "end")),
      "The graph of (x² − 1)/(x − 1) with a hole at x = 1 where the limit is 2");
  })();
  const epsDelta = (() => {
    const c = chart({ x: [1, 5], y: [1, 5.2], pad: { l: 44, r: 16, t: 16, b: 34 } });
    const f = (v) => 0.8 * v + 0.5;
    return c.wrap(c.axes({ xlabel: "x", origin: false, xticks: [[2.5, "a − δ"], [3, "a"], [3.5, "a + δ"]], yticks: [[2.5, "L − ε"], [2.9, "L"], [3.3, "L + ε"]] }) +
      c.rect(1, 2.5, 5, 3.3, "fg-fill-b") + c.rect(2.5, 1, 3.5, 5.2, "fg-fill-a") + c.curve(f, "fg-a") + c.point(3, 2.9) +
      c.text(4.95, 1.45, "for every ε there is a δ:", label("fg-t", "end")) + c.text(4.95, 1.18, "x within δ of a  ⇒  f(x) within ε of L", label("fg-tm", "end")),
      "The epsilon-delta picture: staying within delta of a keeps f(x) within epsilon of L");
  })();
  FIGURES.limits = [
    { section: "Key ideas", caption: "The limit is the height the graph approaches, even where the function has a hole.", svg: hole },
    { section: "Theory and proofs", thoroughOnly: true, caption: "The formal definition: every horizontal band around L has a vertical band around a that fits inside it.", svg: epsDelta },
  ];

  // ---- Linear systems
  const cross = (() => {
    const c = chart({ x: [-0.5, 6], y: [-0.5, 6] });
    return c.wrap(c.axes({ xlabel: "x", ylabel: "y", xticks: [[2]], yticks: [[3]] }) + c.line(-0.4, 0.6, 5.8, 6.8, "fg-a") + c.line(-0.4, 4.2, 5.8, 1.1, "fg-b") +
      c.line(2, 0, 2, 3, "fg-grid", true) + c.line(0, 3, 2, 3, "fg-grid", true) + c.point(2, 3, "fg-dot", 6) +
      c.text(2.15, 3.5, "solution (2, 3)", label("fg-t", "start")) + c.text(5.8, 5.6, "y = x + 1", label("fg-ta", "end")) + c.text(5.8, 1.6, "y = −x/2 + 4", label("fg-tb", "end")),
      "Two lines crossing at the single point that solves both equations");
  })();
  const cases = (() => {
    const titles = ["one solution", "no solution", "infinitely many"];
    const sub = ["lines cross", "parallel lines", "same line"];
    let inner = "";
    for (let i = 0; i < 3; i++) {
      const c = chart({ w: 150, h: 220, x: [-3, 3], y: [-3, 3], pad: { l: 8, r: 8, t: 30, b: 34 } });
      let lines;
      if (i === 0) lines = c.line(-2.8, -2.2, 2.8, 2.2, "fg-a") + c.line(-2.8, 2.5, 2.8, -1.5, "fg-b") + c.point(0.4, 0.2);
      else if (i === 1) lines = c.line(-2.8, -2.2, 2.8, 2.2, "fg-a") + c.line(-2.8, -0.8, 2.8, 3.6, "fg-b");
      else lines = c.line(-2.8, -2.2, 2.8, 2.2, "fg-a") + c.line(-2.8, -2.2, 2.8, 2.2, "fg-b", true);
      inner += `<g transform="translate(${i * 160},0)">` + c.axes() + lines + c.text(0, 3.5, titles[i], label("fg-ta", "middle", 13)) + FG.text(75, 212, sub[i], { cls: "fg-tm", size: 12 }) + "</g>";
    }
    return FG.svg(inner, "Three cases for two lines: they cross once, they are parallel, or they are the same line", { w: 480, h: 224 });
  })();
  FIGURES["linear-systems"] = [
    { section: "Key ideas", caption: "Solving a system means finding where the graphs meet.", svg: cross },
    { section: "Worked examples", caption: "Two lines can cross once, never meet, or lie on top of each other.", svg: cases },
  ];

  // ---- Exponents and logarithms
  const inverse = (() => {
    const c = chart({ x: [-2.5, 6], y: [-2.5, 6] });
    return c.wrap(c.axes({ xlabel: "x", ylabel: "y", xticks: [[1], [2], [3]], yticks: [[1], [2], [4]] }) +
      c.line(-2.3, -2.3, 5.8, 5.8, "fg-grid", true) + c.curve((v) => 2 ** v, "fg-a") + c.curve((v) => Math.log2(v), "fg-b", { from: 0.04 }) +
      c.point(1, 2) + c.point(2, 1) + c.text(3.3, 5.6, "y = 2ˣ", label("fg-ta", "end")) + c.text(5.9, 2.1, "y = log₂ x", label("fg-tb", "end")) +
      c.text(5.8, 5.9, "mirror line y = x", label("fg-tm", "end", 11)),
      "The exponential 2 to the x and the logarithm base 2 are mirror images across the line y = x");
  })();
  const growth = (() => {
    const c = chart({ x: [-4, 4], y: [-0.4, 6], pad: { l: 36, r: 16, t: 16, b: 30 } });
    return c.wrap(c.axes({ xlabel: "t" }) + c.curve((v) => Math.exp(0.5 * v), "fg-a") + c.curve((v) => Math.exp(-0.5 * v), "fg-b") +
      c.text(3.9, 5.5, "growth: y = e^(0.5t)", label("fg-ta", "end")) + c.text(-3.9, 5.5, "decay: y = e^(−0.5t)", label("fg-tb", "start")) +
      c.text(0.1, 0.5, "starts at 1", label("fg-tm", "start", 11)),
      "Exponential growth and exponential decay curves");
  })();
  FIGURES["exponents-logs"] = [
    { section: "Key ideas", caption: "A logarithm undoes an exponent, so their graphs mirror each other across y = x.", svg: inverse },
    { section: "Worked examples", caption: "Positive exponents in the rate give growth; negative ones give decay.", svg: growth },
  ];

  // ---- Trigonometry
  const unit = (() => {
    const cx = 170, cy = 140, r = 100, a = (40 * PI) / 180;
    const px = cx + r * Math.cos(a), py = cy - r * Math.sin(a);
    return FG.svg(
      line(cx - 125, cy, cx + 135, cy, "fg-axis") + line(cx, cy + 115, cx, cy - 125, "fg-axis") + circle(cx, cy, r, "fg-ink") +
      line(cx, cy, px, py, "fg-a") + line(px, py, px, cy, "fg-b") + line(cx, cy, px, cy, "fg-c") +
      path(`M${cx + 28},${cy} A28,28 0 0 0 ${cx + 28 * Math.cos(a)},${cy - 28 * Math.sin(a)}`, "fg-ink") + circle(px, py, 5, "fg-dot") +
      text(cx + 42, cy - 8, "θ", label("fg-t", "middle", 15)) + text(px + 8, (py + cy) / 2 + 4, "sin θ", label("fg-tb", "start")) +
      text((cx + px) / 2, cy + 18, "cos θ", label("fg-tc")) + text(cx + 38, cy - 56, "1", label("fg-ta")) +
      text(px + 10, py - 8, "(cos θ, sin θ)", label("fg-tm", "start", 12)) +
      text(400, 100, "sin²θ + cos²θ = 1", label("fg-t", "end", 13)) + text(400, 124, "tan θ = sin θ / cos θ", label("fg-tm", "end", 13)),
      "The unit circle with an angle theta, showing that cosine and sine are the coordinates of the point");
  })();
  const sine = (() => {
    const c = chart({ x: [-0.3, 7.2], y: [-1.6, 1.6], pad: { l: 36, r: 16, t: 16, b: 34 } });
    return c.wrap(c.axes({ xlabel: "θ (radians)", xticks: [[PI / 2, "π/2"], [PI, "π"], [1.5 * PI, "3π/2"], [2 * PI, "2π"]], yticks: [[1], [-1]] }) + c.curve(Math.sin, "fg-a", { from: 0, to: 2 * PI + 0.5 }) +
      c.line(PI / 2, 0, PI / 2, 1, "fg-b") + c.point(PI / 2, 1) + c.text(PI / 2 + 0.15, 1.3, "amplitude 1", label("fg-tb", "start")) +
      c.line(0, -1.35, 2 * PI, -1.35, "fg-c") + c.text(PI, -1.5, "one period = 2π", label("fg-tc")),
      "One cycle of the sine wave with its amplitude and period marked");
  })();
  FIGURES.trigonometry = [
    { section: "Key ideas", caption: "On the unit circle, cos θ is the horizontal coordinate and sin θ the vertical one.", svg: unit },
    { section: "Worked examples", caption: "Sine repeats every 2π radians and swings between −1 and 1.", svg: sine },
  ];

  // ---- Matrices
  const transform = (() => {
    const c = chart({ x: [-0.6, 4.2], y: [-0.6, 3], pad: { l: 30, r: 16, t: 16, b: 30 } });
    return c.wrap(c.axes({ xlabel: "x", ylabel: "y" }) + c.area(() => 1, 0, 1, "fg-fill-b", { base: () => 0 }) +
      FG.poly([[c.X(0), c.Y(0)], [c.X(2), c.Y(0)], [c.X(3), c.Y(1.5)], [c.X(1), c.Y(1.5)]], "fg-fill-a") +
      c.arrow(0, 0, 2, 0, "fg-a") + c.arrow(0, 0, 1, 1.5, "fg-a") +
      c.text(1.3, -0.35, "A·(1,0) = (2,0)", label("fg-ta", "middle", 11)) + c.text(0.35, 2.0, "A·(0,1) = (1,1.5)", label("fg-ta", "start", 11)) +
      c.text(0.5, 0.45, "unit square", label("fg-tb", "middle", 11)) + c.text(3.0, 2.6, "area × |det A| = 3", label("fg-t", "end", 13)),
      "A matrix stretching the unit square into a parallelogram whose area is the determinant");
  })();
  const product = (() => {
    const cell = (x, y, v, cls = "fg-box") => rect(x, y, 44, 36, cls, 4) + text(x + 22, y + 24, v, { size: 16 });
    return FG.svg(
      cell(40, 60, "1", "fg-fill-a") + cell(84, 60, "2", "fg-fill-a") + cell(40, 96, "3") + cell(84, 96, "4") +
      text(106, 50, "A", label("fg-ta", "middle", 15)) +
      text(168, 100, "×", label("fg-t", "middle", 22)) +
      cell(200, 60, "5", "fg-fill-b") + cell(200, 96, "6", "fg-fill-b") + text(222, 50, "x", label("fg-tb", "middle", 15)) +
      text(282, 100, "=", label("fg-t", "middle", 22)) +
      cell(310, 60, "17", "fg-fill-c") + cell(310, 96, "39") + text(332, 50, "Ax", label("fg-tc", "middle", 15)) +
      text(240, 175, "Top result = (row 1) · (column) = 1·5 + 2·6 = 17", label("fg-t", "middle", 14)) +
      text(240, 200, "Bottom result = 3·5 + 4·6 = 39", label("fg-tm", "middle", 14)) +
      text(240, 235, "Each entry of a product is a row of A times a column of B", label("fg-tm", "middle", 12)),
      "A matrix times a vector, showing each result entry as a row multiplied by the column");
  })();
  FIGURES.matrices = [
    { section: "Key ideas", caption: "A matrix transforms the plane; the determinant is the factor by which areas change.", svg: transform },
    { section: "Worked examples", caption: "Matrix multiplication: rows of the left matrix against columns of the right.", svg: product },
  ];

  // ---- Descriptive statistics
  const bell = (() => {
    const c = chart({ x: [-4, 4], y: [0, 0.46], pad: { l: 20, r: 16, t: 16, b: 34 } });
    const pdf = (v) => Math.exp(-v * v / 2) / Math.sqrt(2 * PI);
    return c.wrap(c.axes({ xticks: [[-3, "−3σ"], [-2, "−2σ"], [-1, "−σ"], [0, "μ"], [1, "σ"], [2, "2σ"], [3, "3σ"]], origin: false }) +
      c.area(pdf, -3, 3, "fg-fill-c") + c.area(pdf, -2, 2, "fg-fill-b") + c.area(pdf, -1, 1, "fg-fill-a") + c.curve(pdf, "fg-ink") +
      c.text(0, 0.19, "68%", label("fg-t", "middle", 15)) + c.text(1.5, 0.07, "95%", label("fg-t", "middle", 13)) + c.text(2.6, 0.03, "99.7%", label("fg-t", "middle", 11)),
      "The normal curve with the 68, 95 and 99.7 percent regions within one, two and three standard deviations");
  })();
  const box = (() => {
    const sx = (v) => 40 + v * 26;
    const y = 120;
    let ticks = "";
    for (let v = 0; v <= 16; v += 2) ticks += line(sx(v), y + 52, sx(v), y + 58, "fg-axis") + text(sx(v), y + 74, String(v), label("fg-tm", "middle", 11));
    return FG.svg(
      line(sx(0), y + 55, sx(16), y + 55, "fg-axis") + ticks +
      line(sx(1), y, sx(4), y, "fg-ink") + line(sx(12), y, sx(15), y, "fg-ink") + line(sx(1), y - 14, sx(1), y + 14, "fg-ink") + line(sx(15), y - 14, sx(15), y + 14, "fg-ink") +
      rect(sx(4), y - 28, sx(12) - sx(4), 56, "fg-fill-a") + line(sx(8), y - 28, sx(8), y + 28, "fg-b") +
      text(sx(1), y - 24, "min 1", label("fg-tm", "middle", 11)) + text(sx(4), y - 36, "Q₁ = 4", label("fg-t", "middle", 12)) + text(sx(8), y - 36, "median 8", label("fg-tb", "middle", 12)) +
      text(sx(12), y - 36, "Q₃ = 12", label("fg-t", "middle", 12)) + text(sx(15), y - 24, "max 15", label("fg-tm", "middle", 11)) +
      text(sx(8), y + 4, "IQR = 8", label("fg-ta", "middle", 13)) +
      text(240, 235, "Data: 1, 3, 5, 7, 9, 11, 13, 15", label("fg-tm", "middle", 12)),
      "A box plot showing the minimum, quartiles, median and maximum of a data set");
  })();
  FIGURES["descriptive-statistics"] = [
    { section: "Key ideas", caption: "In a normal distribution almost all values fall within three standard deviations of the mean.", svg: bell },
    { section: "Worked examples", caption: "A box plot summarizes spread: the box holds the middle half of the data.", svg: box },
  ];

  // ---- Sequences and series
  const bars = (() => {
    let inner = "";
    const arith = [3, 7, 11, 15, 19];
    const geom = [1, 2, 4, 8, 16];
    arith.forEach((v, i) => { inner += rect(30 + i * 40, 200 - v * 7, 30, v * 7, "fg-fill-a") + text(45 + i * 40, 195 - v * 7, String(v), label("fg-tm", "middle", 11)); });
    geom.forEach((v, i) => { inner += rect(270 + i * 40, 200 - v * 8.5, 30, v * 8.5, "fg-fill-b") + text(285 + i * 40, 195 - v * 8.5, String(v), label("fg-tm", "middle", 11)); });
    inner += line(20, 200, 235, 200, "fg-axis") + line(260, 200, 475, 200, "fg-axis") +
      text(128, 30, "Arithmetic: add d = 4", label("fg-ta", "middle", 14)) + text(368, 30, "Geometric: multiply by r = 2", label("fg-tb", "middle", 14)) +
      text(128, 225, "equal steps", label("fg-tm", "middle", 12)) + text(368, 225, "equal ratios", label("fg-tm", "middle", 12));
    return FG.svg(inner, "Bar charts comparing an arithmetic sequence that grows by equal steps with a geometric sequence that doubles", { w: 480, h: 240 });
  })();
  const halves = (() => {
    const x0 = 30, y0 = 20, s = 200;
    let inner = rect(x0, y0, s, s, "fg-ink");
    let x = x0, y = y0, w = s, h = s;
    const classes = ["fg-fill-a", "fg-fill-b", "fg-fill-c", "fg-fill-d", "fg-fill-a", "fg-fill-b"];
    for (let i = 0; i < 6; i++) {
      if (i % 2 === 0) { w /= 2; inner += rect(x, y, w, h, classes[i]); if (i < 5) { x += w; } }
      else { h /= 2; inner += rect(x, y, w, h, classes[i]); y += h; }
    }
    inner += text(x0 + 50, y0 + 105, "1/2", label("fg-t", "middle", 15)) + text(x0 + 150, y0 + 55, "1/4", label("fg-t", "middle", 14)) + text(x0 + 125, y0 + 135, "1/8", label("fg-t", "middle", 12)) +
      text(x0 + 175, y0 + 140, "…", label("fg-t", "middle", 14)) +
      text(260, 100, "1/2 + 1/4 + 1/8 + … = 1", label("fg-ta", "start", 14)) + text(260, 126, "a/(1 − r) with a = r = 1/2", label("fg-tm", "start", 12));
    return FG.svg(inner, "A square cut into halves, quarters and eighths showing that the geometric series one half plus one quarter and so on adds up to one", { w: 480, h: 240 });
  })();
  FIGURES["sequences-series"] = [
    { section: "Key ideas", caption: "Arithmetic sequences grow by a constant amount, geometric ones by a constant factor.", svg: bars },
    { section: "Worked examples", caption: "An infinite geometric series can have a finite sum: the pieces fill the whole square.", svg: halves },
  ];

  // ---- Combinatorics
  const pascal = (() => {
    let inner = "";
    for (let n = 0; n <= 5; n++) {
      let v = 1;
      for (let k = 0; k <= n; k++) {
        const x = 135 + (k - n / 2) * 50;
        const y = 35 + n * 38;
        inner += circle(x, y, 17, n === 5 ? "fg-fill-a" : "fg-fill-b") + text(x, y + 5, String(v), label("fg-t", "middle", 14));
        v = (v * (n - k)) / (k + 1);
      }
    }
    inner += text(280, 70, "Each number is the sum of", label("fg-tm", "start", 12)) + text(280, 88, "the two above it:", label("fg-tm", "start", 12)) + text(280, 112, "C(n,k) = C(n−1,k−1) + C(n−1,k)", label("fg-ta", "start", 11)) +
      text(280, 150, "Row n lists C(n,0), …, C(n,n)", label("fg-tm", "start", 12)) + text(280, 170, "and sums to 2ⁿ", label("fg-tm", "start", 12));
    return FG.svg(inner, "Pascal's triangle rows zero to five, where each number is the sum of the two above it", { w: 480, h: 250 });
  })();
  const tree = (() => {
    const shirts = ["Red", "Blue"];
    const pants = ["Jeans", "Khaki", "Shorts"];
    let inner = circle(40, 125, 6, "fg-solid-a") + text(40, 112, "Start", label("fg-tm", "middle", 11));
    shirts.forEach((s, i) => {
      const sy = 65 + i * 120;
      inner += line(40, 125, 150, sy, "fg-ink") + rect(150, sy - 14, 70, 28, "fg-fill-a", 6) + text(185, sy + 5, s, label("fg-t", "middle", 13));
      pants.forEach((p, j) => {
        const py = sy - 40 + j * 40;
        inner += line(220, sy, 290, py, "fg-ink") + rect(290, py - 13, 76, 26, "fg-fill-b", 6) + text(328, py + 5, p, label("fg-t", "middle", 12)) +
          text(380, py + 4, `${s} + ${p}`, label("fg-tm", "start", 11));
      });
    });
    inner += text(60, 250, "2 shirts × 3 pants = 6 outfits (multiplication principle)", label("fg-ta", "start", 13));
    return FG.svg(inner, "A tree diagram of two shirt choices and three pants choices giving six outfits", { w: 480, h: 262 });
  })();
  FIGURES.combinatorics = [
    { section: "Key ideas", caption: "Pascal's triangle lists every binomial coefficient C(n, k), built by adding the two numbers above.", svg: pascal },
    { section: "Worked examples", caption: "A tree shows the multiplication principle: stage-by-stage choices multiply.", svg: tree },
  ];

  // ---- Geometry
  const pythag = (() => {
    const x0 = 140, y0 = 20, a = 75, b = 125, s = a + b;
    const A = [x0 + a, y0], B = [x0 + s, y0 + a], C = [x0 + b, y0 + s], D = [x0, y0 + b];
    return FG.svg(
      rect(x0, y0, s, s, "fg-ink") + poly([[x0, y0], A, D], "fg-fill-a") + poly([A, [x0 + s, y0], B], "fg-fill-a") + poly([B, [x0 + s, y0 + s], C], "fg-fill-a") + poly([C, [x0, y0 + s], D], "fg-fill-a") +
      poly([A, B, C, D], "fg-fill-b") +
      text(x0 + a / 2 - 2, y0 + 18, "a", label("fg-t", "middle", 14)) + text(x0 + a + b / 2, y0 - 4 + 2, "b", label("fg-t", "middle", 14)) +
      text(x0 + 130, y0 + 120, "c²", label("fg-tb", "middle", 18)) + text(x0 - 12, y0 + 70, "b", label("fg-t", "middle", 14)) +
      text(350, 90, "Big square: (a + b)²", label("fg-t", "start", 13)) + text(350, 116, "= 4·(½ab) + c²", label("fg-t", "start", 13)) +
      text(350, 142, "⇒ a² + b² = c²", label("fg-ta", "start", 15)),
      "A square of side a plus b containing four right triangles and a tilted square of side c, proving the Pythagorean theorem");
  })();
  const circ = (() => {
    const cx = 140, cy = 130, r = 95, t = (60 * PI) / 180;
    const C = [cx + r * Math.cos(t), cy - r * Math.sin(t)];
    return FG.svg(
      circle(cx, cy, r, "fg-ink") + line(cx - r, cy, cx + r, cy, "fg-a") + line(cx - r, cy, C[0], C[1], "fg-b") + line(cx + r, cy, C[0], C[1], "fg-b") +
      circle(cx, cy, 3.5, "fg-solid-a") + circle(cx - r, cy, 4, "fg-dot") + circle(cx + r, cy, 4, "fg-dot") + circle(C[0], C[1], 4, "fg-dot") +
      path(`M${C[0] - 11},${C[1] + 5} l8,10 l11,-7`, "fg-ink") +
      text(cx - r - 10, cy + 5, "A", label("fg-t", "end", 14)) + text(cx + r + 10, cy + 5, "B", label("fg-t", "start", 14)) + text(C[0] + 4, C[1] - 10, "C", label("fg-t", "middle", 14)) +
      text(cx, cy + 20, "O", label("fg-tm", "middle", 12)) + text(cx - 45, cy - 6, "d = 2r", label("fg-ta", "middle", 12)) +
      text(270, 70, "AB is a diameter", label("fg-t", "start", 13)) + text(270, 94, "so ∠ACB = 90°", label("fg-tb", "start", 14)) +
      text(270, 118, "(angle in a semicircle)", label("fg-tm", "start", 12)) + text(270, 158, "Area = πr²", label("fg-tm", "start", 12)) + text(270, 178, "Circumference = 2πr", label("fg-tm", "start", 12)),
      "A circle with a diameter and an inscribed triangle whose angle at the circle is a right angle");
  })();
  FIGURES.geometry = [
    { section: "Key ideas", caption: "Comparing areas of one square in two ways proves a² + b² = c².", svg: pythag },
    { section: "Worked examples", caption: "Any angle inscribed in a semicircle is a right angle (Thales' theorem).", svg: circ },
  ];

  // ---- Hypothesis testing
  const rejection = (() => {
    const c = chart({ x: [-4, 4], y: [0, 0.46], pad: { l: 20, r: 16, t: 16, b: 34 } });
    const pdf = (v) => Math.exp(-v * v / 2) / Math.sqrt(2 * PI);
    return c.wrap(c.axes({ xticks: [[-1.96, "−1.96"], [0, "0"], [1.96, "1.96"], [2, ""]], origin: false }) + c.area(pdf, -4, -1.96, "fg-fill-b") + c.area(pdf, 1.96, 4, "fg-fill-b") + c.curve(pdf, "fg-ink") +
      c.line(2, 0, 2, 0.34, "fg-a") + c.text(2.1, 0.355, "observed z = 2", label("fg-ta", "start", 12)) +
      c.text(0, 0.2, "fail to reject H₀", label("fg-t", "middle", 13)) + c.text(-2.9, 0.08, "reject", label("fg-tb", "middle", 12)) + c.text(3.0, 0.08, "reject", label("fg-tb", "middle", 12)) +
      c.text(-3.4, 0.03, "2.5%", label("fg-tm", "middle", 10)) + c.text(3.4, 0.03, "2.5%", label("fg-tm", "middle", 10)),
      "A normal curve with the two rejection regions beyond 1.96 and the observed z of 2 falling inside one");
  })();
  const errors = (() => {
    const cell = (x, y, w, h, cls, t1, t2) => rect(x, y, w, h, cls, 6) + text(x + w / 2, y + h / 2 - 2, t1, label("fg-t", "middle", 13)) + text(x + w / 2, y + h / 2 + 16, t2, label("fg-tm", "middle", 11));
    return FG.svg(
      text(250, 38, "H₀ is true", label("fg-ta", "middle", 13)) + text(380, 38, "H₀ is false", label("fg-ta", "middle", 13)) +
      text(130, 98, "Reject H₀", label("fg-ta", "end", 13)) + text(130, 168, "Don't reject H₀", label("fg-ta", "end", 13)) +
      cell(190, 50, 120, 62, "fg-fill-b", "Type I error", "false positive, prob. α") + cell(320, 50, 120, 62, "fg-fill-c", "Correct", "power = 1 − β") +
      cell(190, 120, 120, 62, "fg-fill-c", "Correct", "prob. 1 − α") + cell(320, 120, 120, 62, "fg-fill-b", "Type II error", "false negative, prob. β") +
      text(240, 214, "The decision you make versus the truth you cannot see", label("fg-tm", "middle", 12)),
      "A two by two table of rejecting or not rejecting the null hypothesis against whether it is true, showing Type I and Type II errors", { w: 480, h: 230 });
  })();
  FIGURES["hypothesis-testing"] = [
    { section: "Key ideas", caption: "A result in the shaded tails would be rare if H₀ were true, so we reject H₀.", svg: rejection },
    { section: "Worked examples", caption: "Type I and Type II errors are the two ways a test can be wrong.", svg: errors },
  ];

  // ---- Logic and proof
  const dominoes = (() => {
    let inner = "";
    for (let i = 0; i < 8; i++) {
      const x = 40 + i * 50;
      const tilt = i < 3 ? 55 - i * 15 : 0;
      inner += `<g transform="rotate(${tilt} ${x + 14} 200)">` + rect(x, 130, 14, 70, i < 3 ? "fg-fill-b" : "fg-fill-a", 2) + "</g>";
    }
    inner += line(20, 202, 460, 202, "fg-axis") +
      text(60, 235, "base case:", label("fg-tb", "middle", 12)) + text(60, 250, "P(1) is true", label("fg-tb", "middle", 12)) +
      text(250, 100, "inductive step: if P(k) is true then P(k + 1) is true", label("fg-ta", "middle", 14)) +
      text(250, 235, "so P(n) is true for every n ≥ 1", label("fg-t", "middle", 13)) + text(250, 60, "Mathematical induction", label("fg-t", "middle", 16));
    return FG.svg(inner, "A row of dominoes where the first falls and each one knocks over the next, illustrating mathematical induction", { w: 480, h: 262 });
  })();
  const contradiction = (() => {
    const box = (y, t, cls) => rect(130, y, 220, 38, cls, 8) + text(240, y + 24, t, label("fg-t", "middle", 13));
    return FG.svg(
      box(14, "Assume the statement is false", "fg-fill-b") + arrow(240, 52, 240, 74, "fg-ink") +
      box(76, "Reason with valid steps", "fg-fill-a") + arrow(240, 114, 240, 136, "fg-ink") +
      box(138, "Reach a contradiction", "fg-fill-b") + arrow(240, 176, 240, 198, "fg-ink") +
      box(200, "So the statement is true", "fg-fill-c"),
      "A flow chart of proof by contradiction: assume the opposite, reason, reach a contradiction, conclude the statement is true", { w: 480, h: 250 });
  })();
  FIGURES["logic-proofs"] = [
    { section: "Key ideas", caption: "Induction works like dominoes: a first push and a guarantee that each one topples the next.", svg: dominoes },
    { section: "Worked examples", caption: "Proof by contradiction: showing the opposite is impossible proves the statement.", svg: contradiction },
  ];
})();
