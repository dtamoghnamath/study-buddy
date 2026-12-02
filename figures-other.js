// Diagrams for the computer science, economics and finance, and psychology topics.
(() => {
  const { chart, text, line, arrow, circle, rect, poly, path, ellipse } = FG;
  const PI = Math.PI;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  // =========================== COMPUTER SCIENCE ===========================
  // ---- Big-O
  const growth = (() => {
    const c = chart({ x: [0, 10], y: [0, 60], pad: { l: 40, r: 70, t: 16, b: 34 } });
    return c.wrap(c.axes({ xlabel: "input size n", ylabel: "steps", origin: false }) +
      c.curve((n) => Math.pow(2, n), "fg-d", { from: 0, to: 5.9 }) + c.curve((n) => n * n, "fg-b", { from: 0, to: 7.7 }) + c.curve((n) => n * Math.log2(Math.max(n, 1)), "fg-c") +
      c.curve((n) => n, "fg-a") + c.curve((n) => Math.log2(Math.max(n, 1)), "fg-ink") + c.line(0, 1, 10, 1, "fg-grid", true) +
      c.text(5.95, 57, "2ⁿ", label("fg-tb", "start", 13)) + c.text(7.8, 57, "n²", label("fg-tb", "start", 13)) + c.text(10.1, 33, "n log n", label("fg-tc", "start", 12)) + c.text(10.1, 11, "n", label("fg-ta", "start", 12)) + c.text(10.1, 4.2, "log n", label("fg-t", "start", 12)) + c.text(10.1, -1.8, "1", label("fg-tm", "start", 11)),
      "Curves for constant, logarithmic, linear, n log n, quadratic and exponential growth, rising at very different speeds");
  })();
  const halving = (() => {
    let inner = "";
    const sizes = [16, 8, 4, 2, 1];
    sizes.forEach((n, i) => {
      const w = n * 22, x = 240 - w / 2, y = 30 + i * 40;
      inner += rect(x, y, w, 26, i === 4 ? "fg-fill-b" : "fg-fill-a", 4) + text(x + w + 14, y + 18, `${n} left`, label("fg-tm", "start", 12));
      if (i < 4) inner += arrow(240, y + 28, 240, y + 38, "fg-ink");
    });
    inner += text(70, 200, "check the middle,", label("fg-t", "middle", 12)) + text(70, 216, "discard half", label("fg-t", "middle", 12)) + arrow(70, 172, 70, 128, "fg-ink") +
      text(240, 244, "16 items → 4 halvings: log₂ 16 = 4 steps", label("fg-ta", "middle", 13)) + text(240, 262, "1,000,000 items → about 20 steps", label("fg-tm", "middle", 12));
    return FG.svg(inner, "Binary search halving the remaining range at each step until one item is left", { w: 480, h: 274 });
  })();
  FIGURES["big-o"] = [
    { section: "Key ideas", caption: "Growth rates matter more than constants: exponential and quadratic algorithms quickly become impractical.", svg: growth },
    { section: "Worked examples", caption: "Binary search discards half the data each step, so it needs only about log₂ n steps.", svg: halving },
  ];

  // ---- Number systems
  const bits = (() => {
    const bs = [0, 0, 1, 0, 1, 1, 0, 1], vals = [128, 64, 32, 16, 8, 4, 2, 1];
    let inner = "";
    bs.forEach((b, i) => {
      const x = 40 + i * 52;
      inner += rect(x, 70, 44, 50, b ? "fg-fill-b" : "fg-fill-a", 6) + text(x + 22, 103, String(b), label("fg-t", "middle", 22)) + text(x + 22, 62, String(vals[i]), label("fg-tm", "middle", 12)) + text(x + 22, 52, `2^${7 - i}`, label("fg-tm", "middle", 10));
    });
    inner += text(240, 28, "8 bits = 1 byte (place values are powers of 2)", label("fg-tm", "middle", 13)) +
      text(240, 160, "00101101₂ = 32 + 8 + 4 + 1 = 45", label("fg-ta", "middle", 15)) +
      text(240, 190, "only the bits that are 1 contribute", label("fg-tm", "middle", 12)) + text(240, 215, "n bits can represent 2ⁿ values: 8 bits → 256 (0 to 255)", label("fg-t", "middle", 13));
    return FG.svg(inner, "Eight bits with their place values showing that binary 00101101 equals 45", { w: 480, h: 232 });
  })();
  const hex = (() => {
    const group = (x, h, b, dec) => rect(x, 50, 110, 40, "fg-fill-a", 6) + text(x + 55, 78, h, label("fg-t", "middle", 20)) + arrow(x + 55, 92, x + 55, 128, "fg-ink") +
      [0, 1, 2, 3].map((i) => rect(x + i * 28 - 1, 130, 26, 40, b[i] === "1" ? "fg-fill-b" : "fg-box", 4) + text(x + i * 28 + 12, 157, b[i], label("fg-t", "middle", 16))).join("") + text(x + 55, 190, dec, label("fg-tm", "middle", 12));
    return FG.svg(
      group(60, "A", "1010", "10") + group(280, "3", "0011", "3") +
      text(240, 28, "One hex digit = four bits", label("fg-tm", "middle", 13)) +
      text(240, 220, "A3₁₆ = 1010 0011₂ = 10·16 + 3 = 163", label("fg-ta", "middle", 15)) +
      text(240, 244, "0–9, then A=10, B=11, C=12, D=13, E=14, F=15", label("fg-tm", "middle", 12)),
      "Each hexadecimal digit expands into four binary digits, so A3 hex is 10100011 binary or 163 decimal", { w: 480, h: 256 });
  })();
  FIGURES["number-systems"] = [
    { section: "Key ideas", caption: "In binary, each position is worth a power of 2; add up the places holding a 1.", svg: bits },
    { section: "Worked examples", caption: "Hexadecimal is a compact way to write binary: one hex digit per four bits.", svg: hex },
  ];

  // ---- Boolean logic
  const gate = (kind, x, y, t) => {
    let body = "";
    if (kind === "AND") body = path(`M${x},${y} h26 a22,22 0 0 1 0,44 h-26 z`, "fg-fill-a");
    if (kind === "OR" || kind === "XOR") body = path(`M${x},${y} q22,0 48,22 q-26,22 -48,22 q14,-22 0,-44 z`, "fg-fill-a") + (kind === "XOR" ? path(`M${x - 8},${y} q14,22 0,44`, "fg-ink") : "");
    if (kind === "NOT") body = poly([[x, y + 2], [x, y + 42], [x + 38, y + 22]], "fg-fill-a") + circle(x + 43, y + 22, 5, "fg-ink");
    const ins = kind === "NOT" ? line(x - 18, y + 22, x, y + 22, "fg-ink") : line(x - 18, y + 11, x + 2, y + 11, "fg-ink") + line(x - 18, y + 33, x + 2, y + 33, "fg-ink");
    return body + ins + line(x + (kind === "NOT" ? 48 : 48), y + 22, x + 66, y + 22, "fg-ink") + text(x + 20, y - 12, kind, label("fg-ta", "middle", 14)) + text(x + 20, y + 66, t, label("fg-tm", "middle", 10));
  };
  const gates = FG.svg(
    gate("AND", 30, 40, "1 only if both 1") + gate("OR", 150, 40, "1 if either is 1") + gate("NOT", 280, 40, "flips the input") + gate("XOR", 390, 40, "1 if inputs differ") +
    [["A", "B", "AND", "OR", "XOR"], ["0", "0", "0", "0", "0"], ["0", "1", "0", "1", "1"], ["1", "0", "0", "1", "1"], ["1", "1", "1", "1", "0"]]
      .map((row, r) => row.map((cellText, k) => text(150 + k * 45, 150 + r * 20, cellText, label(r === 0 ? "fg-ta" : "fg-t", "middle", 13))).join("")).join(""),
    "Logic gate symbols for AND, OR, NOT and XOR with a truth table", { w: 480, h: 246 });
  const halfAdder = FG.svg(
    text(40, 66, "A", label("fg-tb", "middle", 15)) + text(40, 146, "B", label("fg-tb", "middle", 15)) +
    line(55, 62, 130, 62, "fg-ink") + line(55, 142, 130, 142, "fg-ink") + line(95, 62, 95, 112, "fg-ink") + line(75, 142, 75, 78, "fg-ink") + circle(95, 62, 3, "fg-solid-a") + circle(75, 142, 3, "fg-solid-a") + circle(95, 142, 0.1, "fg-ink") +
    rect(130, 40, 80, 50, "fg-fill-a", 8) + text(170, 70, "XOR", label("fg-t", "middle", 14)) + line(210, 65, 300, 65, "fg-ink") + text(330, 70, "Sum = A XOR B", label("fg-tb", "start", 14)) +
    rect(130, 120, 80, 50, "fg-fill-b", 8) + text(170, 150, "AND", label("fg-t", "middle", 14)) + line(210, 145, 300, 145, "fg-ink") + text(330, 150, "Carry = A · B", label("fg-tb", "start", 14)) +
    line(95, 112, 130, 78, "fg-ink") + line(75, 78, 130, 52, "fg-ink") + line(95, 142, 130, 132, "fg-ink") + line(75, 142, 130, 158, "fg-ink") +
    text(240, 205, "1 + 1 = 10₂ → sum 0, carry 1", label("fg-ta", "middle", 14)) + text(240, 228, "Chaining adders adds numbers of any length", label("fg-tm", "middle", 12)),
    "A half adder circuit built from an XOR gate for the sum and an AND gate for the carry", { w: 480, h: 242 });
  FIGURES["boolean-logic"] = [
    { section: "Key ideas", caption: "The basic gates: each output follows directly from its truth table.", svg: gates },
    { section: "Worked examples", caption: "A half adder adds two bits using just an XOR gate and an AND gate.", svg: halfAdder },
  ];

  // ---- Recursion and sorting
  const mergeTree = (() => {
    const box = (cx, y, items, cls = "fg-fill-a") => {
      const w = items.length * 26 + 8;
      return rect(cx - w / 2, y, w, 28, cls, 5) + text(cx, y + 19, items.join("  "), label("fg-t", "middle", 13));
    };
    return FG.svg(
      box(240, 20, [8, 3, 5, 1]) + line(215, 50, 150, 78, "fg-ink") + line(265, 50, 330, 78, "fg-ink") +
      box(150, 80, [8, 3]) + box(330, 80, [5, 1]) +
      line(135, 110, 110, 134, "fg-ink") + line(165, 110, 190, 134, "fg-ink") + line(315, 110, 290, 134, "fg-ink") + line(345, 110, 370, 134, "fg-ink") +
      box(105, 136, [8]) + box(195, 136, [3]) + box(285, 136, [5]) + box(375, 136, [1]) +
      box(150, 190, [3, 8], "fg-fill-c") + box(330, 190, [1, 5], "fg-fill-c") + box(240, 234, [1, 3, 5, 8], "fg-fill-c") +
      text(450, 40, "split", label("fg-tb", "end", 13)) + text(60, 154, "1 item", label("fg-tb", "middle", 11)) + text(60, 168, "is sorted", label("fg-tb", "middle", 11)) + text(450, 208, "merge", label("fg-tc", "end", 13)) +
      text(240, 286, "log₂ n levels × n work per level = O(n log n)", label("fg-ta", "middle", 12)),
      "Merge sort splitting a list of four numbers down to single items and then merging the sorted halves back together", { w: 480, h: 296 });
  })();
  const callStack = (() => {
    let inner = text(120, 24, "going down (calls)", label("fg-tb", "middle", 12)) + text(360, 24, "coming back (returns)", label("fg-tc", "middle", 12));
    const calls = [["fact(4)", "4 · fact(3)", "24"], ["fact(3)", "3 · fact(2)", "6"], ["fact(2)", "2 · fact(1)", "2"], ["fact(1)", "base case → 1", "1"]];
    calls.forEach(([name, body, ret], i) => {
      const y = 40 + i * 48;
      inner += rect(40, y, 160, 38, i === 3 ? "fg-fill-c" : "fg-fill-a", 6) + text(120, y + 16, name, label("fg-t", "middle", 13)) + text(120, y + 31, body, label("fg-tm", "middle", 11)) +
        rect(280, y, 160, 38, "fg-fill-b", 6) + text(360, y + 25, `${name} returns ${ret}`, label("fg-t", "middle", 12));
      if (i < 3) inner += arrow(120, y + 38, 120, y + 48, "fg-ink");
      if (i > 0) inner += arrow(360, y, 360, y - 10, "fg-ink");
    });
    inner += text(240, 252, "Each call waits on the stack until the smaller call returns", label("fg-tm", "middle", 12));
    return FG.svg(inner, "The call stack for factorial of 4 growing down to the base case and then returning values back up", { w: 480, h: 266 });
  })();
  FIGURES["sorting-recursion"] = [
    { section: "Key ideas", caption: "Merge sort splits the list until each piece is trivially sorted, then merges the pieces.", svg: mergeTree },
    { section: "Worked examples", caption: "A recursive call waits on the stack until the smaller problem returns an answer.", svg: callStack },
  ];

  // =========================== ECONOMICS AND FINANCE ===========================
  // ---- Supply and demand
  const market = (() => {
    const c = chart({ x: [0, 100], y: [0, 50], pad: { l: 44, r: 16, t: 16, b: 38 } });
    const D = (q) => (100 - q) / 2, S = (q) => (q - 20) / 3;
    return c.wrap(c.axes({ xlabel: "quantity", ylabel: "price", origin: false }) + c.curve(D, "fg-a", { from: 0, to: 96 }) + c.curve(S, "fg-b", { from: 22, to: 100 }) +
      c.line(68, 0, 68, 16, "fg-grid", true) + c.line(0, 16, 68, 16, "fg-grid", true) + c.point(68, 16, "fg-dot", 6) +
      c.text(98, 12, "equilibrium (68, 16)", label("fg-tb", "end", 12)) +
      c.text(8, 46, "demand", label("fg-ta", "start", 13)) + c.text(98, 46, "supply", label("fg-tb", "end", 13)) +
      c.line(44, 28, 90, 28, "fg-c") + c.text(70, 31.5, "surplus above equilibrium", label("fg-tc", "middle", 11)) +
      c.line(30, 7, 62, 7, "fg-c") + c.text(46, 3.4, "shortage below", label("fg-tc", "middle", 11)),
      "Supply and demand curves crossing at the equilibrium price and quantity, with a surplus above and a shortage below");
  })();
  const shift = (() => {
    const c = chart({ x: [0, 100], y: [0, 50], pad: { l: 44, r: 16, t: 16, b: 38 } });
    const D1 = (q) => (100 - q) / 2, D2 = (q) => (130 - q) / 2, S = (q) => (q - 20) / 3;
    return c.wrap(c.axes({ xlabel: "quantity", ylabel: "price", origin: false }) + c.curve(D1, "fg-a", { from: 0, to: 96 }) + c.curve(D2, "fg-d", { from: 22, to: 100 }) + c.curve(S, "fg-b", { from: 22, to: 100 }) +
      c.point(68, 16) + c.point(77, 17.7, "fg-dot", 6) + c.arrow(60, 38, 76, 38, "fg-ink") +
      c.text(8, 46, "D₁", label("fg-ta", "start", 13)) + c.text(30, 47.5, "D₂ (demand rises)", label("fg-tb", "start", 13)) +
      c.text(98, 6, "higher price and quantity", label("fg-tc", "end", 11)) + c.text(98, 30, "S", label("fg-tb", "end", 13)),
      "A rightward shift of the demand curve raising both the equilibrium price and quantity");
  })();
  FIGURES["supply-demand"] = [
    { section: "Key ideas", caption: "Price moves toward the level where the quantity demanded equals the quantity supplied.", svg: market },
    { section: "Worked examples", caption: "A change in a non-price factor shifts a whole curve and moves the equilibrium.", svg: shift },
  ];

  // ---- Macroeconomics
  const gdpBar = (() => {
    const parts = [["Consumption C", 600, "fg-fill-a"], ["Investment I", 200, "fg-fill-b"], ["Government G", 300, "fg-fill-c"]];
    const sc = 0.18, base = 232;
    let inner = line(80, base, 80, base - 1100 * sc, "fg-axis") + line(60, base, 280, base, "fg-axis");
    let y = base;
    parts.forEach(([n, v, cls]) => { const h = v * sc; y -= h; inner += rect(100, y, 90, h, cls) + text(210, y + h / 2 + 4, `${n} = ${v}`, label("fg-t", "start", 13)); });
    inner += rect(100, base, 90, 50 * sc, "fg-fill-d") + text(210, base + 10, "Net exports X − M = 100 − 150 = −50", label("fg-t", "start", 12)) +
      text(250, 38, "GDP = C + I + G + (X − M)", label("fg-ta", "start", 15)) + text(250, 60, "= 600 + 200 + 300 − 50 = 1050", label("fg-tm", "start", 13));
    return FG.svg(inner, "A stacked bar of GDP built from consumption, investment and government spending, with net exports subtracting a little", { w: 480, h: 252 });
  })();
  const cycle2 = (() => {
    const c = chart({ x: [0, 12], y: [-2, 3.6], pad: { l: 40, r: 16, t: 16, b: 34 } });
    return c.wrap(c.axes({ xlabel: "time", ylabel: "real GDP", origin: false }) + c.curve((t) => 0.2 * t, "fg-grid", { from: 0, to: 12 }) + c.curve((t) => 0.2 * t + 1.1 * Math.sin(t * 1.05) + 0.4, "fg-a") +
      c.text(1.5, 2.25, "peak", label("fg-tm", "middle", 11)) + c.text(3.6, 1.45, "recession", label("fg-tb", "start", 12)) + c.text(4.5, -0.15, "trough", label("fg-tm", "middle", 11)) + c.text(5.6, 2.5, "expansion", label("fg-tc", "start", 12)) +
      c.text(11.8, 0.7, "long-run trend", label("fg-tm", "end", 11)),
      "The business cycle: real GDP rising and falling around a long-run upward trend");
  })();
  FIGURES.macroeconomics = [
    { section: "Key ideas", caption: "GDP adds up spending: consumption, investment, government purchases, and net exports.", svg: gdpBar },
    { section: "Worked examples", caption: "Output grows over the long run but swings through expansions and recessions.", svg: cycle2 },
  ];

  // ---- Time value of money
  const compound = (() => {
    const c = chart({ x: [0, 40], y: [0, 8000], pad: { l: 52, r: 16, t: 16, b: 38 } });
    return c.wrap(c.axes({ xlabel: "years", ylabel: "balance ($)", origin: false, xticks: [[0], [10], [20], [30], [40]], yticks: [[0], [2000], [4000], [6000]] }) +
      c.curve((t) => 1000 * 1.05 ** t, "fg-b") + c.curve((t) => 1000 + 50 * t, "fg-a") +
      c.text(39.5, 7200, "compound: 1000·1.05ᵗ ≈ $7040", label("fg-tb", "end", 12)) + c.text(39.5, 3500, "simple: 1000 + 50t = $3000", label("fg-ta", "end", 12)) +
      c.text(2, 7400, "$1000 at 5% a year", label("fg-t", "start", 12)),
      "Balances over forty years under simple interest growing in a straight line and compound interest growing faster and faster");
  })();
  const timeline = FG.svg(
    line(50, 110, 430, 110, "fg-ink") + circle(60, 110, 6, "fg-solid-a") + circle(420, 110, 6, "fg-solid-b") +
    text(60, 135, "Now", label("fg-ta", "middle", 13)) + text(60, 154, "PV = $1000", label("fg-t", "middle", 13)) + text(410, 135, "In 10 years", label("fg-tb", "middle", 13)) + text(410, 154, "FV = $1629", label("fg-t", "middle", 13)) +
    path("M70,98 Q240,30 410,98", "fg-a") + text(240, 46, "compound: FV = PV · (1 + r)ᵗ", label("fg-ta", "middle", 13)) + text(240, 64, "× 1.05¹⁰ at 5%", label("fg-tm", "middle", 12)) +
    path("M410,124 Q240,196 70,124", "fg-b") + text(240, 196, "discount: PV = FV / (1 + r)ᵗ", label("fg-tb", "middle", 13)) + text(240, 214, "÷ 1.05¹⁰ at 5%", label("fg-tm", "middle", 12)) +
    text(240, 20, "Money today is worth more than the same money later", label("fg-t", "middle", 12)),
    "A timeline showing a present value growing to a future value by compounding and the future value discounted back to the present", { w: 480, h: 230 });
  FIGURES["time-value-of-money"] = [
    { section: "Key ideas", caption: "Compound interest earns interest on interest, so it pulls away from simple interest over time.", svg: compound },
    { section: "Worked examples", caption: "Compounding moves money forward in time; discounting moves it back.", svg: timeline },
  ];

  // ---- Opportunity cost
  const ppf = (() => {
    const c = chart({ x: [0, 12], y: [0, 12], pad: { l: 44, r: 16, t: 16, b: 38 } });
    const f = (x) => Math.sqrt(Math.max(0, 100 - x * x));
    return c.wrap(c.axes({ xlabel: "wheat", ylabel: "cloth", origin: false }) + c.curve(f, "fg-a", { from: 0, to: 10 }) +
      c.point(6, 8, "fg-dot") + c.point(8, 6, "fg-dot") + c.point(4, 4, "fg-solid-c", 4.5) + c.point(11, 10, "fg-solid-b", 4.5) +
      c.arrow(6.2, 7.8, 7.8, 6.2, "fg-b") + c.text(6.3, 8.9, "A", label("fg-t", "middle", 13)) + c.text(8.5, 6.4, "B", label("fg-t", "middle", 13)) +
      c.text(7.6, 7.7, "more wheat = less cloth", label("fg-tb", "start", 11)) + c.text(4, 3.0, "inside: unused resources", label("fg-tc", "middle", 11)) + c.text(11, 9.0, "outside: unattainable", label("fg-tb", "end", 11)) +
      c.text(0.4, 11.2, "slope = opportunity cost", label("fg-tm", "start", 12)),
      "A production possibilities frontier showing the trade-off between wheat and cloth, with points inside and outside the curve");
  })();
  const marginal = (() => {
    const c = chart({ x: [0, 10], y: [0, 10], pad: { l: 44, r: 16, t: 16, b: 38 } });
    return c.wrap(c.axes({ xlabel: "quantity (hours, units, …)", ylabel: "$ / benefit", origin: false }) +
      c.area((q) => 9 - 0.9 * q, 0, 5, "fg-fill-c", { base: (q) => 1 + 0.8 * q }) + c.curve((q) => 9 - 0.9 * q, "fg-a", { from: 0, to: 9.8 }) + c.curve((q) => 1 + 0.8 * q, "fg-b") +
      c.line(4.7, 0, 4.7, 4.77, "fg-grid", true) + c.point(4.7, 4.77, "fg-dot", 6) +
      c.text(9.8, 1.1, "MB", label("fg-ta", "end", 14)) + c.text(9.8, 8.7, "MC", label("fg-tb", "end", 14)) +
      c.text(2.2, 6.4, "MB > MC: do more", label("fg-tc", "middle", 12)) + c.text(7.4, 6.2, "MB < MC: do less", label("fg-tm", "middle", 12)) + c.text(4.8, 0.5, "best amount: MB = MC", label("fg-t", "start", 11)),
      "Marginal benefit falling and marginal cost rising, crossing at the best quantity");
  })();
  FIGURES["opportunity-cost"] = [
    { section: "Key ideas", caption: "On the production possibilities frontier, getting more of one good means giving up some of the other.", svg: ppf },
    { section: "Worked examples", caption: "Keep going while marginal benefit exceeds marginal cost; stop where they meet.", svg: marginal },
  ];

  // =========================== PSYCHOLOGY ===========================
  const classical = (() => {
    const stage = (x, title, rows) => text(x + 70, 28, title, label("fg-ta", "middle", 14)) + rows.map(([a, b, r, cls], i) => {
      const y = 50 + i * 78;
      return rect(x, y, 56, 34, "fg-fill-a", 6) + text(x + 28, y + 21, a, label("fg-t", "middle", 11)) + (b ? text(x + 70, y + 21, "+", label("fg-t", "middle", 14)) + rect(x + 84, y, 56, 34, "fg-fill-b", 6) + text(x + 112, y + 21, b, label("fg-t", "middle", 11)) : "") +
        arrow(x + 70, y + 40, x + 70, y + 62, "fg-ink") + text(x + 70, y + 74, r, label(cls, "middle", 11));
    }).join("");
    return FG.svg(
      stage(10, "Before", [["Bell", "", "no response", "fg-tm"], ["Food", "", "salivation (UCR)", "fg-tb"]]) +
      stage(170, "During", [["Bell", "Food", "salivation", "fg-tb"]]) +
      stage(330, "After", [["Bell", "", "salivation (CR)", "fg-tc"]]) +
      text(240, 252, "Bell = neutral stimulus → conditioned stimulus (CS)", label("fg-tm", "middle", 11)) + text(240, 268, "Food = unconditioned stimulus (UCS)", label("fg-tm", "middle", 11)),
      "Three stages of classical conditioning: before, during and after pairing a bell with food", { w: 480, h: 278 });
  })();
  const quadrant = (() => {
    const cell = (x, y, t1, t2, t3, cls) => rect(x, y, 160, 70, cls, 8) + text(x + 80, y + 26, t1, label("fg-t", "middle", 14)) + text(x + 80, y + 44, t2, label("fg-tm", "middle", 11)) + text(x + 80, y + 60, t3, label("fg-ta", "middle", 11));
    return FG.svg(
      text(240, 30, "Behavior becomes…", label("fg-tm", "middle", 12)) + text(212, 50, "MORE likely", label("fg-tc", "middle", 13)) + text(382, 50, "LESS likely", label("fg-tb", "middle", 13)) +
      text(110, 100, "Add a", label("fg-ta", "end", 13)) + text(110, 116, "stimulus", label("fg-ta", "end", 13)) + text(110, 178, "Remove a", label("fg-ta", "end", 13)) + text(110, 194, "stimulus", label("fg-ta", "end", 13)) +
      cell(130, 60, "Positive reinforcement", "add something pleasant", "praise, sticker", "fg-fill-c") + cell(300, 60, "Positive punishment", "add something unpleasant", "extra chores", "fg-fill-b") +
      cell(130, 140, "Negative reinforcement", "remove something unpleasant", "seat belt stops beeping", "fg-fill-c") + cell(300, 140, "Negative punishment", "remove something pleasant", "lose phone time", "fg-fill-b") +
      text(240, 232, "Reinforcement increases behavior; punishment decreases it", label("fg-t", "middle", 12)),
      "A two by two grid of positive and negative reinforcement and punishment", { w: 480, h: 246 });
  })();
  FIGURES["learning-conditioning"] = [
    { section: "Key ideas", caption: "In classical conditioning, a neutral stimulus paired with an unconditioned stimulus comes to trigger the response alone.", svg: classical },
    { section: "Worked examples", caption: "Positive and negative describe adding or removing; reinforcement and punishment describe the effect on behavior.", svg: quadrant },
  ];

  const stores = (() => {
    const box = (x, t1, t2, cls) => rect(x, 70, 120, 80, cls, 10) + text(x + 60, 102, t1, label("fg-t", "middle", 13)) + text(x + 60, 122, t2, label("fg-tm", "middle", 11));
    return FG.svg(
      box(20, "Sensory memory", "under a few seconds", "fg-fill-a") + box(180, "Short-term /", "working memory", "fg-fill-b") + box(340, "Long-term memory", "large, lasting", "fg-fill-c") +
      arrow(142, 100, 178, 100, "fg-ink") + arrow(302, 100, 338, 100, "fg-ink") + text(160, 88, "attention", label("fg-ta", "middle", 11)) + text(320, 88, "encoding", label("fg-ta", "middle", 11)) +
      path("M400,152 Q260,226 240,152", "fg-ink") + text(320, 218, "retrieval", label("fg-ta", "middle", 11)) + text(240, 164, "", label("fg-tm")) +
      text(240, 36, "Atkinson–Shiffrin model of memory", label("fg-t", "middle", 14)) + text(240, 54, "forgetting happens at every stage", label("fg-tm", "middle", 11)) +
      text(240, 250, "Short-term holds about 7 ± 2 items for roughly 15–30 seconds", label("fg-tm", "middle", 11)),
      "The Atkinson-Shiffrin model: sensory memory passes information through attention to short-term memory, then through encoding to long-term memory, with retrieval back", { w: 480, h: 262 });
  })();
  const forgetting = (() => {
    const c = chart({ x: [0, 14], y: [0, 1.1], pad: { l: 44, r: 16, t: 16, b: 38 } });
    return c.wrap(c.axes({ xlabel: "days since learning", ylabel: "retention", origin: false, xticks: [[0], [5], [10]], yticks: [[0, "0%"], [0.5, "50%"], [1, "100%"]] }) +
      c.curve((t) => Math.exp(-t / 5), "fg-b") + c.curve((t) => Math.exp(-t / 15), "fg-c") +
      c.line(5, 0, 5, 0.37, "fg-grid", true) + c.point(5, 0.37) + c.text(5.3, 0.45, "37% after 5 days", label("fg-tb", "start", 11)) +
      c.text(13.8, 1.0, "R = e^(−t/S)", label("fg-t", "end", 13)) + c.text(13.8, 0.62, "stronger memory (S = 15)", label("fg-tc", "end", 12)) +
      c.text(8.0, 0.3, "weak memory (S = 5)", label("fg-tb", "start", 12)),
      "Forgetting curves showing retention dropping quickly then slowly, and dropping more slowly for a memory that has been strengthened by review");
  })();
  FIGURES.memory = [
    { section: "Key ideas", caption: "Information must be attended to and encoded to move from sensory to long-term memory.", svg: stores },
    { section: "Worked examples", caption: "Forgetting is steep at first; review makes the curve flatter.", svg: forgetting },
  ];
})();
