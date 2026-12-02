// Diagrams for the physics, chemistry and biology topics.
(() => {
  const { chart, text, line, arrow, circle, rect, poly, path, ellipse } = FG;
  const PI = Math.PI;
  const rad = (deg) => (deg * PI) / 180;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  // =========================== PHYSICS ===========================
  // ---- Kinematics
  const projectile = (() => {
    const v0 = 20, th = rad(40), g = 9.8;
    const R = (v0 * v0 * Math.sin(2 * th)) / g, H = (v0 * v0 * Math.sin(th) ** 2) / (2 * g);
    const c = chart({ x: [-3, 46], y: [-2.5, 12.5], pad: { l: 20, r: 16, t: 16, b: 30 } });
    const y = (x) => x * Math.tan(th) - (g * x * x) / (2 * v0 * v0 * Math.cos(th) ** 2);
    return c.wrap(c.axes({ xlabel: "horizontal distance" }) + c.curve(y, "fg-a", { from: 0, to: R }) +
      c.arrow(0, 0, 9 * Math.cos(th) * 1.3, 9 * Math.sin(th) * 1.3, "fg-b") + c.line(0, 0, 11.7 * Math.cos(th), 0, "fg-b", true) + c.line(11.7 * Math.cos(th), 0, 11.7 * Math.cos(th), 11.7 * Math.sin(th) * 0.77, "fg-b", true) +
      c.text(7.5, 4.8, "v₀", label("fg-tb", "middle", 14)) + c.text(5.5, -1.2, "v₀ cos θ (constant)", label("fg-tb", "start", 11)) +
      c.line(R / 2, 0, R / 2, H, "fg-c", true) + c.point(R / 2, H) + c.text(R / 2 + 1, H / 2, "max height H", label("fg-tc", "start")) +
      c.line(0, -1.7, R, -1.7, "fg-ink") + c.text(R / 2, -2.4, `range R = v₀² sin 2θ / g ≈ ${R.toFixed(0)} m`, label("fg-t", "middle", 12)) +
      c.text(R / 2 + 2, H + 1.1, "top: vertical speed = 0", label("fg-tm", "start", 11)),
      "A projectile path with its launch velocity components, maximum height and range");
  })();
  const motionGraphs = (() => {
    const specs = [
      { title: "position x", f: (t) => 0.5 * t * t, y: [-0.4, 8.5], cls: "fg-a", note: "curved: speed rising" },
      { title: "velocity v", f: (t) => 2 * t, y: [-0.4, 8.5], cls: "fg-b", note: "slope = acceleration" },
      { title: "acceleration a", f: () => 2, y: [-0.4, 4], cls: "fg-c", note: "constant" },
    ];
    let inner = "";
    specs.forEach((s, i) => {
      const c = chart({ w: 150, h: 220, x: [-0.3, 4], y: s.y, pad: { l: 12, r: 8, t: 34, b: 36 } });
      inner += `<g transform="translate(${i * 160},0)">` + c.axes({ xlabel: "t" }) + c.curve(s.f, s.cls, { from: 0, to: 3.8 }) + FG.text(75, 20, s.title, { cls: "fg-ta", size: 13 }) + FG.text(75, 214, s.note, { cls: "fg-tm", size: 11 }) + "</g>";
    });
    return FG.svg(inner, "Position, velocity and acceleration graphs for motion with constant acceleration", { w: 480, h: 224 });
  })();
  FIGURES.kinematics = [
    { section: "Key ideas", caption: "Horizontal motion is steady while vertical motion slows, stops at the top, and reverses.", svg: projectile },
    { section: "Worked examples", caption: "With constant acceleration, position curves, velocity rises in a straight line, and acceleration is flat.", svg: motionGraphs },
  ];

  // ---- Newton's laws
  const fbd = FG.svg(
    line(60, 200, 420, 200, "fg-ink") + rect(190, 130, 100, 70, "fg-fill-a", 4) + text(240, 170, "block", label("fg-t", "middle", 14)) +
    arrow(240, 130, 240, 55, "fg-c") + text(262, 62, "N (normal)", label("fg-tc", "start", 13)) +
    arrow(240, 200, 240, 262, "fg-b") + text(262, 258, "W = mg", label("fg-tb", "start", 13)) +
    arrow(290, 165, 380, 165, "fg-a") + text(385, 160, "applied force F", label("fg-ta", "start", 12)) +
    arrow(190, 190, 120, 190, "fg-d") + text(112, 184, "friction f", label("fg-t", "end", 12)) +
    text(60, 30, "Free-body diagram: draw only the forces on the block", label("fg-tm", "start", 13)) +
    text(240, 25 + 4, "", label("fg-tm")),
    "A free-body diagram of a block with normal force, weight, an applied force and friction", { w: 480, h: 272 });
  const incline = (() => {
    const th = rad(30), bx = 40, by = 230, len = 380;
    const top = [bx + len * Math.cos(th), by - len * Math.sin(th)];
    const u = [Math.cos(th), -Math.sin(th)];      // up the slope
    const nrm = [-Math.sin(th), -Math.cos(th)];   // out of the slope
    const s = 0.55 * len, cx = bx + u[0] * s, cy = by + u[1] * s;
    const h = 46, w = 64;
    const corners = [[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]].map(([a, b]) => [cx + u[0] * a + nrm[0] * b, cy + u[1] * a + nrm[1] * b]);
    const mid = [cx + nrm[0] * h / 2, cy + nrm[1] * h / 2];
    const L = 80;
    const down = [mid[0], mid[1] + L];
    const along = [mid[0] - u[0] * L * Math.sin(th), mid[1] - u[1] * L * Math.sin(th)];
    const perp = [mid[0] - nrm[0] * L * Math.cos(th), mid[1] - nrm[1] * L * Math.cos(th)];
    return FG.svg(
      poly([[bx, by], [bx + len * Math.cos(th), by], top], "fg-ink") + poly(corners, "fg-fill-a") +
      arrow(mid[0], mid[1], down[0], down[1], "fg-b") + arrow(mid[0], mid[1], along[0], along[1], "fg-d") + arrow(mid[0], mid[1], perp[0], perp[1], "fg-c") +
      arrow(mid[0], mid[1], mid[0] + nrm[0] * 70, mid[1] + nrm[1] * 70, "fg-a") +
      text(down[0] + 8, down[1] + 4, "mg", label("fg-tb", "start", 14)) + text(along[0] - 6, along[1] + 18, "mg sin θ (along slope)", label("fg-t", "end", 11)) +
      text(perp[0] + 10, perp[1] + 4, "mg cos θ", label("fg-tc", "start", 11)) + text(mid[0] + nrm[0] * 70 - 8, mid[1] + nrm[1] * 70 - 4, "N", label("fg-ta", "end", 14)) +
      path(`M${bx + 70},${by} A70,70 0 0 0 ${bx + 70 * Math.cos(th)},${by - 70 * Math.sin(th)}`, "fg-ink") + text(bx + 95, by - 8, "θ", label("fg-t", "middle", 15)) +
      text(400, 60, "a = g sin θ", label("fg-ta", "end", 14)) + text(400, 82, "(frictionless)", label("fg-tm", "end", 12)),
      "A block on an incline with its weight split into a component along the slope and one into the slope", { w: 480, h: 262 });
  })();
  FIGURES["newtons-laws"] = [
    { section: "Key ideas", caption: "Net force is the vector sum of every force drawn on the object; here F and friction act sideways, N and W vertically.", svg: fbd },
    { section: "Worked examples", caption: "On a slope, only the component mg sin θ pulls the block along the surface.", svg: incline },
  ];

  // ---- Work and energy
  const coaster = (() => {
    const c = chart({ x: [0, 10], y: [0, 6.2], pad: { l: 8, r: 8, t: 8, b: 8 } });
    const track = (x) => 2.6 + 2.4 * Math.cos((x / 10) * PI * 1.6) * (1 - x / 14);
    let bars = "";
    [[1.2, 0.0], [5.2, 0.5], [8.4, 1.0]].forEach(([x, ke]) => {
      const py = track(x);
      bars += circle(c.X(x), c.Y(py + 0.2), 8, "fg-fill-b");
    });
    const bar = (x, pe, ke) => {
      const bx = c.X(x) - 20, base = 258;
      return rect(bx, base - pe * 50, 18, pe * 50, "fg-fill-a") + rect(bx + 22, base - ke * 50, 18, ke * 50, "fg-fill-b");
    };
    return FG.svg(
      c.curve(track, "fg-ink") + bars + bar(1.2, 1, 0) + bar(5.2, 0.5, 0.5) + bar(8.4, 0.12, 0.88) +
      text(40, 24, "PE", label("fg-ta", "start", 12)) + text(70, 24, "KE", label("fg-tb", "start", 12)) + text(100, 24, "PE + KE stays constant (no friction)", label("fg-tm", "start", 12)) +
      text(c.X(1.2), 276, "top: all PE", label("fg-tm", "middle", 11)) + text(c.X(5.2), 276, "half and half", label("fg-tm", "middle", 11)) + text(c.X(8.4), 276, "low: mostly KE", label("fg-tm", "middle", 11)),
      "A roller coaster track with bars showing potential energy turning into kinetic energy as the cart descends", { w: FG.W, h: 284 });
  })();
  const springGraph = (() => {
    const c = chart({ x: [-0.3, 4], y: [-0.3, 4.4], pad: { l: 44, r: 16, t: 16, b: 34 } });
    return c.wrap(c.axes({ xlabel: "stretch x", ylabel: "force F", xticks: [[3, "x"]], yticks: [[3, "kx"]] }) +
      FG.poly([[c.X(0), c.Y(0)], [c.X(3), c.Y(0)], [c.X(3), c.Y(3)]], "fg-fill-a") + c.line(0, 0, 3.6, 3.6, "fg-b") +
      c.text(0.6, 3.9, "F = kx (Hooke's law)", label("fg-tb", "start", 13)) + c.text(2.35, 1.0, "work = area", label("fg-t", "middle", 12)) + c.text(2.35, 0.65, "= ½ · x · kx = ½kx²", label("fg-ta", "middle", 12)),
      "A force against stretch graph for a spring, where the shaded triangle is the stored energy");
  })();
  FIGURES["work-energy"] = [
    { section: "Key ideas", caption: "Without friction, energy only changes form: potential becomes kinetic and back.", svg: coaster },
    { section: "Worked examples", caption: "The work done stretching a spring is the area under its force graph.", svg: springGraph },
  ];

  // ---- Circuits
  const resistor = (x1, y, x2) => {
    const n = 6, w = (x2 - x1) / n;
    let d = `M${x1},${y}`;
    for (let i = 0; i < n; i++) d += ` l${w / 2},${i % 2 === 0 ? -10 : 10} l${w / 2},${i % 2 === 0 ? 10 : -10}`;
    return path(d, "fg-ink");
  };
  const resistorV = (x, y1, y2) => {
    const n = 6, w = (y2 - y1) / n;
    let d = `M${x},${y1}`;
    for (let i = 0; i < n; i++) d += ` l${i % 2 === 0 ? -10 : 10},${w / 2} l${i % 2 === 0 ? 10 : -10},${w / 2}`;
    return path(d, "fg-ink");
  };
  const battery = (x, y1, y2, label2 = "9 V") => line(x - 14, (y1 + y2) / 2 - 7, x + 14, (y1 + y2) / 2 - 7, "fg-ink") + line(x - 8, (y1 + y2) / 2 + 7, x + 8, (y1 + y2) / 2 + 7, "fg-ink") + text(x - 22, (y1 + y2) / 2 + 4, label2, label("fg-tm", "end", 12));
  const circuits = (() => {
    const series =
      line(40, 60, 40, 100, "fg-ink") + line(40, 120, 40, 180, "fg-ink") + battery(40, 100, 120, "") +
      line(40, 60, 70, 60, "fg-ink") + resistor(70, 60, 140, 0) + resistor(150, 60, 220, 0) + line(140, 60, 150, 60, "fg-ink") + line(220, 60, 220, 180, "fg-ink") + line(40, 180, 220, 180, "fg-ink") +
      text(105, 42, "R₁", label("fg-t", "middle", 13)) + text(185, 42, "R₂", label("fg-t", "middle", 13)) + text(130, 205, "Series: R = R₁ + R₂", label("fg-ta", "middle", 13)) + text(130, 224, "same current, voltages add", label("fg-tm", "middle", 11));
    const parallel =
      line(290, 60, 290, 100, "fg-ink") + line(290, 120, 290, 180, "fg-ink") + battery(290, 100, 120, "") +
      line(290, 60, 440, 60, "fg-ink") + line(290, 180, 440, 180, "fg-ink") +
      line(350, 60, 350, 80, "fg-ink") + resistorV(350, 80, 160) + line(350, 160, 350, 180, "fg-ink") +
      line(420, 60, 420, 80, "fg-ink") + resistorV(420, 80, 160) + line(420, 160, 420, 180, "fg-ink") +
      text(372, 48, "R₁", label("fg-t", "middle", 13)) + text(442, 48, "R₂", label("fg-t", "middle", 13)) + text(365, 205, "Parallel: 1/R = 1/R₁ + 1/R₂", label("fg-ta", "middle", 13)) + text(365, 224, "same voltage, currents add", label("fg-tm", "middle", 11)) +
      "";
    return FG.svg(series + parallel, "Circuit diagrams of two resistors in series and two resistors in parallel", { w: 480, h: 236 });
  })();
  const divider = FG.svg(
    line(60, 40, 60, 105, "fg-ink") + line(60, 125, 60, 230, "fg-ink") + battery(60, 105, 125, "9 V") + line(60, 40, 200, 40, "fg-ink") +
    line(200, 40, 200, 60, "fg-ink") + resistorV(200, 60, 120) + text(224, 94, "R₁ = 1 kΩ", label("fg-t", "start", 13)) +
    line(200, 120, 200, 130, "fg-ink") + circle(200, 130, 4, "fg-dot") + line(200, 130, 330, 130, "fg-ink") + text(340, 134, "V_out = 6 V", label("fg-tb", "start", 14)) +
    line(200, 130, 200, 140, "fg-ink") + resistorV(200, 140, 200) + text(224, 174, "R₂ = 2 kΩ", label("fg-t", "start", 13)) + line(200, 200, 200, 230, "fg-ink") + line(60, 230, 200, 230, "fg-ink") +
    text(240, 240, "V_out = V_in · R₂ / (R₁ + R₂) = 9 · 2/3 = 6 V", label("fg-ta", "middle", 13)),
    "A voltage divider with two resistors in series, showing how the battery voltage is split", { w: 480, h: 256 });
  FIGURES.circuits = [
    { section: "Key ideas", caption: "Series resistors share one path; parallel resistors give the current extra paths.", svg: circuits },
    { section: "Worked examples", caption: "A voltage divider splits the supply in proportion to the resistances.", svg: divider },
  ];

  // ---- Waves
  const waveFig = (() => {
    const c = chart({ x: [-0.3, 13.5], y: [-2.2, 2.2], pad: { l: 20, r: 16, t: 16, b: 30 } });
    const f = (x) => 1.3 * Math.sin((2 * PI * x) / 6);
    return c.wrap(c.axes({ xlabel: "distance" }) + c.curve(f, "fg-a", { from: 0, to: 12.5 }) +
      c.line(1.5, 0, 1.5, 1.3, "fg-b") + c.text(1.65, 0.6, "amplitude A", label("fg-tb", "start", 12)) +
      c.arrow(1.5, -1.7, 7.5, -1.7, "fg-c") + c.arrow(7.5, -1.7, 1.5, -1.7, "fg-c") + c.text(4.5, -2.05, "wavelength λ", label("fg-tc", "middle", 13)) +
      c.text(13.4, 1.9, "v = f λ", label("fg-ta", "end", 14)) + c.text(13.4, 1.4, "period T = 1/f", label("fg-tm", "end", 12)),
      "A wave with its amplitude and wavelength marked");
  })();
  const snell = (() => {
    const cx = 240, cy = 130, t1 = rad(50), n1 = 1.0, n2 = 1.5;
    const t2 = Math.asin((n1 * Math.sin(t1)) / n2), L = 105;
    return FG.svg(
      rect(40, cy, 400, 105, "fg-fill-a") + line(40, cy, 440, cy, "fg-ink") + line(cx, 20, cx, 240, "fg-axis", true) +
      arrow(cx - L * Math.sin(t1), cy - L * Math.cos(t1), cx, cy, "fg-b") + arrow(cx, cy, cx + L * Math.sin(t2), cy + L * Math.cos(t2), "fg-b") +
      line(cx, cy, cx + L * Math.sin(t1) * 0.9, cy - L * Math.cos(t1) * 0.9, "fg-grid", true) +
      text(cx + 12, 36, "normal", label("fg-tm", "start", 11)) + text(cx - 70, cy - 66, "incident ray", label("fg-tb", "end", 12)) + text(cx + 54, cy + 90, "refracted ray", label("fg-tb", "start", 12)) +
      text(cx - 16, cy - 30, "θ₁", label("fg-t", "end", 14)) + text(cx + 14, cy + 52, "θ₂", label("fg-t", "start", 14)) +
      text(70, cy - 12, "air  n₁ = 1.0", label("fg-ta", "start", 13)) + text(70, cy + 24, "glass  n₂ = 1.5", label("fg-ta", "start", 13)) +
      text(400, 60, "n₁ sin θ₁ = n₂ sin θ₂", label("fg-t", "end", 13)) + text(400, 80, "slower medium: ray bends toward the normal", label("fg-tm", "end", 11)),
      "A light ray bending toward the normal as it enters glass from air, with the angles marked", { w: 480, h: 248 });
  })();
  FIGURES.waves = [
    { section: "Key ideas", caption: "Wavelength is the length of one cycle, amplitude the height of a crest; speed is frequency times wavelength.", svg: waveFig },
    { section: "Worked examples", caption: "Entering a slower medium, a ray bends toward the normal (Snell's law).", svg: snell },
  ];

  // =========================== CHEMISTRY ===========================
  // ---- Atomic structure
  const carbon = (() => {
    const cx = 170, cy = 125;
    let inner = circle(cx, cy, 55, "fg-grid") + circle(cx, cy, 100, "fg-grid") + circle(cx, cy, 24, "fg-fill-b") + text(cx, cy + 4, "6p 6n", label("fg-t", "middle", 11));
    [0, 180].forEach((a) => { inner += circle(cx + 55 * Math.cos(rad(a + 30)), cy + 55 * Math.sin(rad(a + 30)), 6, "fg-solid-a"); });
    [45, 135, 225, 315].forEach((a) => { inner += circle(cx + 100 * Math.cos(rad(a)), cy + 100 * Math.sin(rad(a)), 6, "fg-solid-a"); });
    inner += text(cx + 112, cy - 74, "valence shell: 4 e⁻", label("fg-ta", "start", 12)) + text(cx + 66, cy + 4, "shell 1: 2 e⁻", label("fg-ta", "start", 11)) +
      text(350, 70, "Carbon-12", label("fg-t", "start", 15)) + text(350, 94, "Z = 6 protons", label("fg-tm", "start", 12)) + text(350, 114, "N = 6 neutrons", label("fg-tm", "start", 12)) + text(350, 134, "A = Z + N = 12", label("fg-tm", "start", 12)) + text(350, 154, "6 electrons: 2 + 4", label("fg-tm", "start", 12)) +
      text(350, 190, "1s² 2s² 2p²", label("fg-tb", "start", 13));
    return FG.svg(inner, "A carbon atom with a nucleus of six protons and six neutrons and six electrons in two shells", { w: 480, h: 250 });
  })();
  const trends = (() => {
    let inner = "";
    const left = 70, top = 30, cw = 14, ch = 24;
    const rows = [[1, 17], [2, 6], [2, 6], [2, 16], [2, 16]];
    const spans = [[0, 1, 17, 1], [1, 2], [1, 2], [1, 2], [1, 2]];
    for (let r = 0; r < 5; r++) {
      const count = r === 0 ? 18 : 18;
      for (let k = 0; k < count; k++) {
        const skip = (r === 0 && k > 0 && k < 17) || (r > 0 && r < 3 && k > 1 && k < 12);
        if (skip) continue;
        inner += rect(left + k * cw, top + r * ch, cw - 1, ch - 1, "fg-fill-a", 2);
      }
    }
    inner += arrow(left + 18 * cw + 14, top + 10, left + 18 * cw + 14, top + 110, "fg-b") + text(left + 18 * cw + 22, top + 66, "atomic radius ↑", label("fg-tb", "start", 11)) +
      arrow(left + 2, top + 140, left + 18 * cw - 6, top + 140, "fg-c") + text(left + 9 * cw, top + 162, "ionization energy and electronegativity ↑ (left to right)", label("fg-tc", "middle", 11)) +
      text(left + 9 * cw, 16, "Periodic table (schematic): groups are columns, periods are rows", label("fg-tm", "middle", 11)) +
      text(left + 9 * cw, top + 184, "atomic radius ↓ left to right, ↑ down a group", label("fg-tb", "middle", 11));
    return FG.svg(inner, "A schematic periodic table with arrows showing how atomic radius, ionization energy and electronegativity change across a period and down a group", { w: 480, h: 240 });
  })();
  FIGURES["atomic-structure"] = [
    { section: "Key ideas", caption: "A carbon atom: protons and neutrons in the nucleus, electrons filling shells around it.", svg: carbon },
    { section: "Worked examples", caption: "Trends across the periodic table follow from nuclear charge and shell size.", svg: trends },
  ];

  // ---- Bonding
  const shapes = (() => {
    const atom = (x, y, r, sym, cls) => circle(x, y, r, cls) + text(x, y + 4, sym, label("fg-t", "middle", 13));
    const co2 = atom(55, 100, 14, "O", "fg-fill-b") + atom(95, 100, 12, "C", "fg-fill-a") + atom(135, 100, 14, "O", "fg-fill-b") + line(69, 97, 83, 97, "fg-ink") + line(69, 103, 83, 103, "fg-ink") + line(107, 97, 121, 97, "fg-ink") + line(107, 103, 121, 103, "fg-ink") +
      text(95, 150, "linear", label("fg-ta", "middle", 13)) + text(95, 168, "CO₂  180°", label("fg-tm", "middle", 12));
    const h2o = atom(250, 90, 15, "O", "fg-fill-b") + atom(215, 130, 11, "H", "fg-fill-a") + atom(285, 130, 11, "H", "fg-fill-a") + line(240, 102, 222, 122, "fg-ink") + line(260, 102, 278, 122, "fg-ink") +
      ellipse(240, 68, 7, 4, "fg-fill-c") + ellipse(262, 68, 7, 4, "fg-fill-c") + text(250, 150, "bent", label("fg-ta", "middle", 13)) + text(250, 168, "H₂O  104.5°", label("fg-tm", "middle", 12)) + text(250, 50, "lone pairs", label("fg-tc", "middle", 10));
    const ch4 = atom(395, 95, 13, "C", "fg-fill-a") + atom(395, 50, 10, "H", "fg-fill-b") + atom(355, 125, 10, "H", "fg-fill-b") + atom(435, 125, 10, "H", "fg-fill-b") + atom(395, 140, 10, "H", "fg-fill-b") +
      line(395, 82, 395, 60, "fg-ink") + line(385, 103, 363, 119, "fg-ink") + line(405, 103, 427, 119, "fg-ink") + line(395, 108, 395, 130, "fg-ink") +
      text(395, 175, "tetrahedral", label("fg-ta", "middle", 13)) + text(395, 193, "CH₄  109.5°", label("fg-tm", "middle", 12));
    return FG.svg(co2 + h2o + ch4 + text(240, 24, "Electron groups spread out as far apart as possible (VSEPR)", label("fg-tm", "middle", 12)), "Molecular shapes: linear carbon dioxide, bent water and tetrahedral methane", { w: 480, h: 210 });
  })();
  const bondTypes = (() => {
    const ion = circle(80, 90, 24, "fg-fill-a") + text(80, 94, "Na", label("fg-t", "middle", 14)) + circle(190, 90, 28, "fg-fill-b") + text(190, 94, "Cl", label("fg-t", "middle", 14)) +
      arrow(108, 82, 160, 82, "fg-c") + text(134, 72, "e⁻ transferred", label("fg-tc", "middle", 11)) +
      text(135, 150, "Na⁺  Cl⁻", label("fg-t", "middle", 15)) + text(135, 172, "ionic bond: attraction", label("fg-ta", "middle", 12)) + text(135, 190, "between opposite charges", label("fg-tm", "middle", 11));
    const cov = circle(335, 90, 26, "fg-fill-a") + circle(385, 90, 26, "fg-fill-a") + text(335, 94, "H", label("fg-t", "middle", 14)) + text(385, 94, "H", label("fg-t", "middle", 14)) +
      circle(360, 90, 4, "fg-solid-b") + circle(360, 100, 4, "fg-solid-b") + text(360, 150, "H–H", label("fg-t", "middle", 15)) + text(360, 172, "covalent bond: a shared", label("fg-ta", "middle", 12)) + text(360, 190, "pair of electrons", label("fg-tm", "middle", 11));
    return FG.svg(ion + cov + line(255, 40, 255, 200, "fg-grid", true), "Ionic bonding with sodium giving an electron to chlorine, and covalent bonding with two hydrogen atoms sharing a pair of electrons", { w: 480, h: 210 });
  })();
  FIGURES["chemical-bonding"] = [
    { section: "Key ideas", caption: "Lone pairs and bonds repel each other, which sets a molecule's shape.", svg: shapes },
    { section: "Worked examples", caption: "Ionic bonds transfer electrons; covalent bonds share them.", svg: bondTypes },
  ];

  // ---- Stoichiometry
  const moleMap = (() => {
    const box = (x, t1, t2, cls) => rect(x, 80, 120, 70, cls, 10) + text(x + 60, 112, t1, label("fg-t", "middle", 15)) + text(x + 60, 134, t2, label("fg-tm", "middle", 11));
    return FG.svg(
      box(30, "Grams", "mass m", "fg-fill-a") + box(180, "Moles", "amount n", "fg-fill-b") + box(330, "Particles", "atoms, molecules", "fg-fill-c") +
      arrow(152, 100, 178, 100, "fg-ink") + arrow(178, 130, 152, 130, "fg-ink") + arrow(302, 100, 328, 100, "fg-ink") + arrow(328, 130, 302, 130, "fg-ink") +
      text(90, 62, "÷ molar mass M  →", label("fg-t", "middle", 11)) + text(165, 175, "× M  ←", label("fg-tm", "middle", 11)) +
      text(315, 62, "× 6.022×10²³", label("fg-t", "middle", 11)) + text(315, 175, "÷ 6.022×10²³", label("fg-tm", "middle", 11)) +
      text(240, 215, "Moles are the bridge: n = m / M and N = n × 6.022×10²³", label("fg-ta", "middle", 13)),
      "A diagram converting between grams, moles and particles using molar mass and Avogadro's number", { w: 480, h: 232 });
  })();
  const limiting = (() => {
    const c = chart({ x: [0, 3], y: [0, 5], pad: { l: 44, r: 16, t: 34, b: 44 } });
    return c.wrap(c.axes({ ylabel: "moles available", origin: false }) +
      c.rect(0.35, 0, 1.05, 4, "fg-fill-a") + c.rect(1.65, 0, 2.35 - 0.05, 3, "fg-fill-b") +
      c.text(0.7, -0.35, "H₂", label("fg-ta", "middle", 13)) + c.text(2.0, -0.35, "O₂", label("fg-tb", "middle", 13)) +
      c.text(0.7, 4.3, "4 mol ÷ 2 = 2", label("fg-t", "middle", 12)) + c.text(2.0, 3.3, "3 mol ÷ 1 = 3", label("fg-t", "middle", 12)) +
      c.text(1.4, -0.9, "2H₂ + O₂ → 2H₂O: the smaller ratio (H₂) is the limiting reactant", label("fg-tm", "middle", 11)),
      "A bar chart comparing the moles of hydrogen and oxygen divided by their coefficients to find the limiting reactant");
  })();
  FIGURES.stoichiometry = [
    { section: "Key ideas", caption: "The mole connects the mass you weigh to the number of particles reacting.", svg: moleMap },
    { section: "Worked examples", caption: "Divide each reactant's moles by its coefficient; the smallest value is the limiting reactant.", svg: limiting },
  ];

  // ---- Acids and bases
  const phScale = (() => {
    const colors = ["#d6336c", "#e8590c", "#f08c00", "#e6b800", "#94d82d", "#40c057", "#20c997", "#22b8cf", "#339af0", "#4c6ef5", "#7048e8", "#9c36b5", "#862e9c", "#6a1b9a"];
    let inner = "";
    colors.forEach((col, i) => { inner += `<rect x="${30 + i * 31}" y="90" width="31" height="40" fill="${col}"/>` + text(45 + i * 31, 150, String(i), label("fg-t", "middle", 12)); });
    const mark = (ph, t, up) => line(30 + ph * 31 + 15, up ? 82 : 138, 30 + ph * 31 + 15, up ? 56 : 168, "fg-ink") + text(30 + ph * 31 + 15, up ? 48 : 180, t, label("fg-t", "middle", 11));
    inner += mark(2, "lemon juice", true) + mark(5, "coffee", true) + mark(7, "pure water", true) + mark(10, "baking soda", true) + mark(13, "bleach", true) +
      mark(1, "stomach acid", false) + mark(8, "blood (7.4)", false) + mark(11, "ammonia", false) +
      text(110, 218, "◄ more acidic", label("fg-tb", "middle", 13)) + text(368, 218, "more basic ►", label("fg-ta", "middle", 13)) + text(240, 20, "pH = −log [H⁺]   (each step is 10×)", label("fg-tm", "middle", 12));
    return FG.svg(inner, "The pH scale from 0 to 14 with common examples such as lemon juice, pure water and bleach", { w: 480, h: 230 });
  })();
  const titration = (() => {
    const c = chart({ x: [0, 50], y: [0, 14], pad: { l: 40, r: 16, t: 16, b: 34 } });
    const f = (v) => 1.2 + 11.4 / (1 + Math.exp(-(v - 25) / 1.1));
    return c.wrap(c.axes({ xlabel: "volume of NaOH added (mL)", ylabel: "pH", origin: false, xticks: [[0], [25], [50]], yticks: [[0], [7], [14]] }) + c.curve(f, "fg-a") +
      c.line(25, 0, 25, 7, "fg-grid", true) + c.line(0, 7, 25, 7, "fg-grid", true) + c.point(25, 7) +
      c.text(26.5, 5.2, "equivalence point", label("fg-tb", "start", 12)) + c.text(26.5, 4.2, "pH 7 for strong acid + strong base", label("fg-tm", "start", 11)) +
      c.text(2, 13, "25 mL of 0.1 M HCl titrated with 0.1 M NaOH", label("fg-t", "start", 12)),
      "A titration curve of pH against base added, rising steeply at the equivalence point");
  })();
  FIGURES["acids-bases"] = [
    { section: "Key ideas", caption: "Each pH unit is a tenfold change in hydrogen ion concentration.", svg: phScale },
    { section: "Worked examples", caption: "In a titration, pH jumps sharply where moles of acid equal moles of base.", svg: titration },
  ];

  // ---- Equilibrium
  const approach = (() => {
    const c = chart({ x: [0, 10], y: [0, 1.15], pad: { l: 40, r: 16, t: 16, b: 34 } });
    const rt = (t) => 0.3 + 0.7 * Math.exp(-0.7 * t), pr = (t) => 0.7 - 0.7 * Math.exp(-0.7 * t);
    return c.wrap(c.axes({ xlabel: "time", ylabel: "concentration", origin: false }) + c.curve(rt, "fg-a") + c.curve(pr, "fg-b") +
      c.line(5.5, 0, 5.5, 1.05, "fg-grid", true) + c.text(5.6, 1.05, "equilibrium reached", label("fg-tm", "start", 11)) +
      c.text(9.9, 0.37, "reactants", label("fg-ta", "end", 13)) + c.text(9.9, 0.62, "products", label("fg-tb", "end", 13)) +
      c.text(7.5, 0.5, "constant, not equal", label("fg-tm", "middle", 11)),
      "Reactant and product concentrations changing until they level off at equilibrium");
  })();
  const energy = (() => {
    const c = chart({ x: [0, 10], y: [0, 10], pad: { l: 40, r: 16, t: 16, b: 34 } });
    const hill = (peak) => (x) => 6 - 3 * (x / 10) * 1.5 + (peak - 6 + 3 * 0) * Math.exp(-((x - 4) ** 2) / 3) * 1;
    const base = (x) => 6 - 3.6 * (1 / (1 + Math.exp(-(x - 6.5) * 1.2)));
    const withHill = (peak) => (x) => base(x) + peak * Math.exp(-((x - 4.6) ** 2) / 1.6);
    return c.wrap(c.axes({ xlabel: "reaction progress", ylabel: "energy", origin: false }) + c.curve(withHill(3.4), "fg-a") + c.curve(withHill(1.7), "fg-c") +
      c.line(0.2, 6, 3.4, 6, "fg-grid", true) + c.arrow(3.2, 6.1, 3.2, 9.3, "fg-b") + c.text(3.3, 8.0, "Ea", label("fg-tb", "start", 13)) +
      c.text(0.4, 6.6, "reactants", label("fg-tm", "start", 12)) + c.text(9.9, 2.0, "products", label("fg-tm", "end", 12)) +
      c.text(9.9, 9.4, "without catalyst", label("fg-ta", "end", 12)) + c.text(9.9, 8.7, "with catalyst: lower Ea", label("fg-tc", "end", 12)) +
      c.arrow(9.2, 5.9, 9.2, 2.5, "fg-ink") + c.text(8.9, 4.3, "ΔH", label("fg-t", "end", 12)),
      "An energy profile showing the activation energy hill, a lower hill with a catalyst, and a lower energy for the products");
  })();
  FIGURES["chemical-equilibrium"] = [
    { section: "Key ideas", caption: "Equilibrium is reached when the concentrations stop changing, not when they become equal.", svg: approach },
    { section: "Worked examples", caption: "A catalyst lowers the activation energy for both directions; it does not change where equilibrium lies.", svg: energy },
  ];

  // =========================== BIOLOGY ===========================
  // ---- Cell biology
  const cell = (() => {
    const lab = (x1, y1, x2, y2, t, anchor = "start") => line(x1, y1, x2, y2, "fg-grid") + text(x2 + (anchor === "start" ? 4 : -4), y2 + 4, t, label("fg-t", anchor, 11));
    return FG.svg(
      ellipse(200, 130, 150, 105, "fg-fill-a") + ellipse(165, 120, 38, 32, "fg-fill-b") + circle(165, 120, 8, "fg-solid-b") +
      ellipse(250, 80, 20, 10, "fg-fill-c") + ellipse(268, 168, 22, 11, "fg-fill-c") + ellipse(135, 185, 18, 9, "fg-fill-c") +
      path("M220,125 q12,-10 24,0 q12,10 24,0", "fg-ink") + path("M222,140 q12,-10 24,0 q12,10 24,0", "fg-ink") + path("M224,155 q12,-10 24,0 q12,10 24,0", "fg-ink") +
      ellipse(120, 95, 14, 6, "fg-fill-d") + ellipse(124, 78, 14, 6, "fg-fill-d") + ellipse(128, 61, 14, 6, "fg-fill-d") +
      [[205, 92], [212, 100], [190, 175], [215, 188], [100, 140], [95, 160]].map(([x, y]) => circle(x, y, 2.5, "fg-solid-a")).join("") +
      lab(165, 120, 360, 40, "nucleus (DNA)") + lab(250, 80, 360, 70, "mitochondrion (ATP)") + lab(250, 130, 360, 105, "rough ER (proteins)") +
      lab(124, 78, 360, 140, "Golgi (packages)") + lab(205, 92, 360, 175, "ribosomes") + lab(330, 130, 360, 205, "cell membrane") +
      text(200, 250, "Animal cell (schematic)", label("fg-tm", "middle", 12)),
      "An animal cell showing the nucleus, mitochondria, rough endoplasmic reticulum, Golgi apparatus, ribosomes and cell membrane", { w: 480, h: 262 });
  })();
  const osmosis = (() => {
    const specs = [
      { title: "Hypotonic", sub: "water flows in: cell swells", r: 44, arrows: "in", cls: "fg-fill-a" },
      { title: "Isotonic", sub: "no net movement", r: 32, arrows: "both", cls: "fg-fill-a" },
      { title: "Hypertonic", sub: "water flows out: cell shrinks", r: 20, arrows: "out", cls: "fg-fill-b" },
    ];
    let inner = "";
    specs.forEach((s, i) => {
      const cx = 80 + i * 160, cy = 110;
      inner += rect(cx - 70, 30, 140, 150, "fg-box", 6) + circle(cx, cy, s.r, s.cls);
      const a = (dx, dy, out) => out ? arrow(cx + dx * (s.r + 4), cy + dy * (s.r + 4), cx + dx * (s.r + 30), cy + dy * (s.r + 30), "fg-c") : arrow(cx + dx * (s.r + 30), cy + dy * (s.r + 30), cx + dx * (s.r + 4), cy + dy * (s.r + 4), "fg-c");
      if (s.arrows === "in") inner += a(-0.7, -0.7, false) + a(0.7, -0.7, false) + a(0, 1, false);
      if (s.arrows === "out") inner += a(-0.7, -0.7, true) + a(0.7, -0.7, true) + a(0, 1, true);
      if (s.arrows === "both") inner += arrow(cx - 52, cy - 12, cx - 36, cy - 12, "fg-c") + arrow(cx + 36, cy + 12, cx + 52, cy + 12, "fg-c");
      inner += text(cx, 202, s.title, label("fg-ta", "middle", 14)) + text(cx, 220, s.sub, label("fg-tm", "middle", 11));
    });
    return FG.svg(inner + text(240, 18, "Outside solution compared with the cell", label("fg-tm", "middle", 12)), "Three beakers showing a cell swelling in a hypotonic solution, staying the same in an isotonic one and shrinking in a hypertonic one", { w: 480, h: 232 });
  })();
  FIGURES["cell-biology"] = [
    { section: "Key ideas", caption: "Each organelle has a job: the nucleus stores DNA, mitochondria make ATP, ribosomes build proteins.", svg: cell },
    { section: "Worked examples", caption: "Water moves by osmosis toward the side with more dissolved solute.", svg: osmosis },
  ];

  // ---- Genetics
  const punnett = (() => {
    const cell2 = (x, y, t, cls) => rect(x, y, 90, 56, cls, 4) + text(x + 45, y + 35, t, label("fg-t", "middle", 18));
    return FG.svg(
      text(250, 38, "A", label("fg-ta", "middle", 18)) + text(340, 38, "a", label("fg-ta", "middle", 18)) + text(190, 112, "A", label("fg-tb", "middle", 18)) + text(190, 172, "a", label("fg-tb", "middle", 18)) +
      text(295, 18, "Parent 2 (Aa) gametes", label("fg-tm", "middle", 11)) + text(130, 142, "Parent 1 (Aa)", label("fg-tm", "middle", 11)) + text(130, 158, "gametes", label("fg-tm", "middle", 11)) +
      cell2(205, 50, "AA", "fg-fill-a") + cell2(295, 50, "Aa", "fg-fill-b") + cell2(205, 110, "Aa", "fg-fill-b") + cell2(295, 110, "aa", "fg-fill-c") +
      text(240, 192, "genotypes 1 AA : 2 Aa : 1 aa", label("fg-t", "middle", 13)) + text(240, 212, "phenotypes 3 dominant : 1 recessive", label("fg-ta", "middle", 13)),
      "A Punnett square for a cross between two heterozygous parents showing the 1 to 2 to 1 genotype ratio", { w: 480, h: 224 });
  })();
  const pedigree = (() => {
    const sq = (x, y, filled, half) => rect(x - 14, y - 14, 28, 28, filled ? "fg-fill-b" : half ? "fg-fill-c" : "fg-ink");
    const ci = (x, y, filled, half) => circle(x, y, 15, filled ? "fg-fill-b" : half ? "fg-fill-c" : "fg-ink");
    return FG.svg(
      sq(150, 50, false, true) + ci(260, 50, false, true) + line(164, 50, 245, 50, "fg-ink") + line(205, 50, 205, 100, "fg-ink") + line(120, 100, 290, 100, "fg-ink") +
      line(120, 100, 120, 120, "fg-ink") + line(205, 100, 205, 120, "fg-ink") + line(290, 100, 290, 120, "fg-ink") +
      ci(120, 135, false, false) + sq(205, 135, true, false) + sq(290, 135, false, true) +
      text(110, 48, "Gen I", label("fg-tm", "end", 11)) + text(80, 138, "Gen II", label("fg-tm", "end", 11)) +
      text(150, 78, "carrier", label("fg-tc", "middle", 10)) + text(260, 78, "carrier", label("fg-tc", "middle", 10)) + text(205, 170, "affected", label("fg-tb", "middle", 11)) +
      text(330, 40, "□ male   ○ female", label("fg-tm", "start", 12)) + text(330, 62, "filled = shows the trait", label("fg-tb", "start", 12)) + text(330, 84, "half-shaded = carrier", label("fg-tc", "start", 12)) +
      text(330, 120, "Two unaffected parents", label("fg-t", "start", 12)) + text(330, 138, "with an affected child:", label("fg-t", "start", 12)) + text(330, 156, "the trait is recessive.", label("fg-ta", "start", 12)),
      "A pedigree chart of a recessive trait showing two carrier parents and an affected child", { w: 480, h: 190 });
  })();
  FIGURES.genetics = [
    { section: "Key ideas", caption: "A Punnett square lists every allele combination two parents can produce.", svg: punnett },
    { section: "Worked examples", caption: "A pedigree traces a trait through a family; unaffected parents with an affected child reveal a recessive allele.", svg: pedigree },
  ];

  // ---- DNA and protein synthesis
  const helix = (() => {
    const pairs = ["A-T", "G-C", "T-A", "C-G", "A-T", "G-C", "T-A", "C-G"];
    let inner = "";
    const x0 = 50, x1 = 380;
    let d1 = "", d2 = "";
    for (let i = 0; i <= 120; i++) {
      const x = x0 + ((x1 - x0) * i) / 120;
      const y = 120 + 52 * Math.sin((i / 120) * PI * 4);
      d1 += `${i ? "L" : "M"}${FG.n(x)},${FG.n(y)} `;
      d2 += `${i ? "L" : "M"}${FG.n(x)},${FG.n(240 - y)} `;
    }
    pairs.forEach((p, i) => {
      const t = 0.0625 + i * 0.125, x = x0 + (x1 - x0) * t, y = 120 + 52 * Math.sin(t * PI * 4);
      const a = p[0], b = p[2];
      const col = (ch) => (ch === "A" || ch === "T" ? "fg-solid-a" : "fg-solid-b");
      inner += line(x, y, x, 240 - y, "fg-grid") + circle(x, y, 7, col(a)) + circle(x, 240 - y, 7, col(b)) + text(x, y - 11, a, label("fg-t", "middle", 11)) + text(x, 240 - y + 22, b, label("fg-t", "middle", 11));
    });
    inner += path(d1, "fg-a") + path(d2, "fg-b") +
      text(420, 90, "A pairs with T", label("fg-t", "start", 12)) + text(420, 108, "G pairs with C", label("fg-t", "start", 12)) + text(420, 140, "two antiparallel", label("fg-tm", "start", 11)) + text(420, 156, "sugar-phosphate", label("fg-tm", "start", 11)) + text(420, 172, "backbones", label("fg-tm", "start", 11));
    return FG.svg(inner, "A DNA double helix with two backbones joined by base pairs A to T and G to C", { w: 520, h: 250 });
  })();
  const dogma = (() => {
    const box = (x, t, sub, cls) => rect(x, 90, 110, 64, cls, 10) + text(x + 55, 120, t, label("fg-t", "middle", 15)) + text(x + 55, 140, sub, label("fg-tm", "middle", 10));
    return FG.svg(
      box(20, "DNA", "in the nucleus", "fg-fill-a") + box(190, "mRNA", "copy of one gene", "fg-fill-b") + box(360, "Protein", "chain of amino acids", "fg-fill-c") +
      arrow(130, 122, 188, 122, "fg-ink") + arrow(300, 122, 358, 122, "fg-ink") +
      text(160, 78, "transcription", label("fg-ta", "middle", 13)) + text(160, 62, "RNA polymerase", label("fg-tm", "middle", 10)) + text(330, 78, "translation", label("fg-ta", "middle", 13)) + text(330, 62, "ribosome + tRNA", label("fg-tm", "middle", 10)) +
      path("M75,90 q-35,-50 -10,-50 q40,0 25,50", "fg-grid") +
      text(240, 195, "AUG GCC UAA → start, Ala, stop", label("fg-t", "middle", 13)) + text(240, 215, "three bases (a codon) code for one amino acid", label("fg-tm", "middle", 12)),
      "The central dogma: DNA is transcribed to mRNA, which is translated into protein", { w: 480, h: 232 });
  })();
  FIGURES["dna-protein-synthesis"] = [
    { section: "Key ideas", caption: "The two strands of DNA are held together by A–T and G–C base pairs.", svg: helix },
    { section: "Worked examples", caption: "Information flows from DNA to RNA to protein, three bases at a time.", svg: dogma },
  ];

  // ---- Photosynthesis and respiration
  const cycle = (() => {
    const sx = 40, ex = 360;
    return FG.svg(
      rect(30, 40, 170, 70, "fg-fill-c", 12) + text(115, 66, "Chloroplast", label("fg-tc", "middle", 14)) + text(115, 86, "photosynthesis", label("fg-tm", "middle", 12)) +
      rect(280, 40, 170, 70, "fg-fill-b", 12) + text(365, 66, "Mitochondrion", label("fg-tb", "middle", 14)) + text(365, 86, "cellular respiration", label("fg-tm", "middle", 12)) +
      arrow(202, 62, 278, 62, "fg-ink") + text(240, 52, "glucose + O₂", label("fg-t", "middle", 11)) +
      arrow(278, 92, 202, 92, "fg-ink") + text(240, 112, "CO₂ + H₂O", label("fg-t", "middle", 11)) +
      arrow(115, 10, 115, 38, "fg-a") + text(115, 8, "light energy", label("fg-ta", "middle", 11)) + arrow(365, 112, 365, 150, "fg-b") + text(365, 166, "ATP (usable energy) + heat", label("fg-tb", "middle", 11)) +
      text(240, 215, "6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂", label("fg-t", "middle", 13)) + text(240, 235, "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP", label("fg-t", "middle", 13)) +
      text(240, 190, "Each process's products are the other's reactants", label("fg-tm", "middle", 12)),
      "A cycle diagram in which the chloroplast makes glucose and oxygen used by the mitochondrion, which returns carbon dioxide and water", { w: 480, h: 248 });
  })();
  const atp = (() => {
    const c = chart({ x: [0, 4], y: [0, 32], pad: { l: 44, r: 16, t: 28, b: 40 } });
    const bars = [["Glycolysis", 2, "fg-fill-a"], ["Krebs cycle", 2, "fg-fill-b"], ["Electron transport", 28, "fg-fill-c"]];
    let inner = "";
    bars.forEach(([name, v, cls], i) => { inner += c.rect(i + 0.5, 0, i + 1.4, v, cls) + c.text(i + 0.95, v + 1.6, `≈ ${v} ATP`, label("fg-t", "middle", 12)) + c.text(i + 0.95, -3.0, name, label("fg-tm", "middle", 11)); });
    return c.wrap(c.axes({ ylabel: "ATP per glucose", origin: false }) + inner + c.text(0.1, 28, "total ≈ 30–32 ATP", label("fg-ta", "start", 13)) + c.text(0.1, 24.5, "with oxygen", label("fg-tm", "start", 11)),
      "A bar chart of how many ATP each stage of aerobic respiration makes, with the electron transport chain making most");
  })();
  FIGURES["photosynthesis-respiration"] = [
    { section: "Key ideas", caption: "Photosynthesis and respiration are opposite processes that recycle the same molecules.", svg: cycle },
    { section: "Worked examples", caption: "Most of the ATP from a glucose molecule comes from the electron transport chain.", svg: atp },
  ];

  // ---- Evolution
  const tree = (() => {
    return FG.svg(
      line(40, 120, 120, 120, "fg-ink") + line(120, 60, 120, 190, "fg-ink") +
      line(120, 60, 200, 60, "fg-ink") + line(120, 190, 200, 190, "fg-ink") + line(200, 30, 200, 90, "fg-ink") + line(200, 30, 320, 30, "fg-ink") + line(200, 90, 320, 90, "fg-ink") +
      line(200, 160, 200, 220, "fg-ink") + line(200, 160, 320, 160, "fg-ink") + line(200, 220, 320, 220, "fg-ink") +
      circle(120, 120, 4, "fg-solid-b") + circle(200, 60, 4, "fg-solid-b") + circle(200, 190, 4, "fg-solid-b") +
      text(330, 34, "Species A", label("fg-t", "start", 13)) + text(330, 94, "Species B", label("fg-t", "start", 13)) + text(330, 164, "Species C", label("fg-t", "start", 13)) + text(330, 224, "Species D", label("fg-t", "start", 13)) +
      text(40, 112, "common ancestor", label("fg-tm", "start", 11)) + text(124, 52, "A and B share", label("fg-tb", "start", 10)) + text(124, 68, "a recent ancestor", label("fg-tb", "start", 10)) +
      text(420, 120, "time →", label("fg-tm", "end", 12)) + arrow(380, 130, 440, 130, "fg-axis") +
      text(240, 252, "Closer branches = more recent common ancestor = closer relatives", label("fg-ta", "middle", 12)),
      "A phylogenetic tree of four species showing which share more recent common ancestors", { w: 480, h: 266 });
  })();
  const hw = (() => {
    const c = chart({ x: [0, 1], y: [0, 1.08], pad: { l: 44, r: 16, t: 16, b: 38 } });
    return c.wrap(c.axes({ xlabel: "allele frequency p", ylabel: "genotype frequency", origin: false, xticks: [[0], [0.5], [1]], yticks: [[0], [0.5], [1]] }) +
      c.curve((p) => p * p, "fg-a") + c.curve((p) => 2 * p * (1 - p), "fg-b") + c.curve((p) => (1 - p) ** 2, "fg-c") +
      c.text(0.98, 0.9, "AA = p²", label("fg-ta", "end", 13)) + c.text(0.5, 0.55, "Aa = 2pq", label("fg-tb", "middle", 13)) + c.text(0.02, 0.9, "aa = q²", label("fg-tc", "start", 13)) +
      c.text(0.5, 1.03, "p² + 2pq + q² = 1", label("fg-t", "middle", 12)),
      "Hardy-Weinberg genotype frequencies p squared, 2pq and q squared plotted against allele frequency");
  })();
  FIGURES.evolution = [
    { section: "Key ideas", caption: "A phylogenetic tree shows how species split from common ancestors over time.", svg: tree },
    { section: "Worked examples", caption: "Hardy-Weinberg: genotype frequencies follow from allele frequencies when nothing is evolving.", svg: hw },
  ];
})();
