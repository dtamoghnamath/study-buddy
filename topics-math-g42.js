// Built-in topics (Mathematics, graduate, Combinatorics (graduate), part 3): the probabilistic method.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "probabilistic-method-linearity-of-expectation-alterations-lovasz-local-lemma-second-moment-and-thresholds",
      subject: "Mathematics",
      stage: "Graduate",
      title: "The Probabilistic Method: Linearity of Expectation, Alterations, the Lovasz Local Lemma, the Second Moment and Thresholds",
      keywords: ["probabilistic method existence by positive probability", "linearity of expectation and expected value argument in combinatorics", "alteration method delete bad elements from a random structure", "lovasz local lemma symmetric version e p (d+1) at most 1", "second moment method and chebyshev threshold for a subgraph", "threshold function for connectivity of the random graph g(n,p)", "caro wei independence number lower bound", "erdos girth and chromatic number random graph argument", "tournaments with many hamiltonian paths szele", "max cut at least half the edges", "sum free subset of a set of integers erdos", "chernoff bound and concentration for sums of independent indicators"],
      intro: [
        "The **probabilistic method**, pioneered by Erdos, proves that an object with a given property exists by showing that a **random** object has the property with positive probability. No construction is needed, and often none is known. The simplest form: if the expected value of a random variable $X$ is $\\mu$, then some outcome has $X\\ge\\mu$ and some has $X\\le\\mu$.",
        "Four techniques cover most applications. **Linearity of expectation** computes $\\mathbb E[X]=\\sum\\mathbb E[X_i]$ without any independence. The **alteration method** builds a random object and then repairs it by deleting a few bad pieces. The **Lovasz Local Lemma** shows that a collection of mostly independent bad events can all be avoided even when each has substantial probability. The **second moment method** ($\\operatorname{Var}X$, Chebyshev) proves that a random variable is concentrated, giving **threshold** phenomena in random graphs.",
        "This guide develops the four techniques with the classical applications: Ramsey lower bounds, tournaments, MAX-CUT, independent sets (Caro-Wei), sum-free subsets, the local lemma for satisfiability, and the thresholds of the random graph $G(n,p)$ for $K_4$, triangles and connectivity.",
      ],
      key: [
        "**The basic principle.** If $\\Pr[\\text{random object has property }P]>0$ then an object with $P$ exists. Equivalently, if $\\mathbb E[X]=\\mu$ there is an outcome with $X\\ge\\mu$. Union bound: $\\Pr[\\bigcup A_i]\\le\\sum\\Pr[A_i]$, so if $\\sum\\Pr[A_i]<1$ all the bad events can be avoided.",
        "**Linearity of expectation.** Random tournament on $n$ players: the expected number of Hamiltonian paths is $\\frac{n!}{2^{n-1}}$ (each of the $n!$ orderings is a path with probability $2^{-(n-1)}$), so some tournament has at least that many: $n=4$: $3$ (the true maximum is $5$); $n=5$: $7.5$, so $\\ge8$; $n=10$: $\\ge7088$.",
        "**MAX-CUT.** Put each vertex on a side by a fair coin: each edge is cut with probability $\\frac12$, so the expected cut has $\\frac m2$ edges. Hence every graph has a cut of at least $\\frac m2$ edges. For $K_5$: $m=10$, guarantee $5$, true maximum $6$.",
        "**Ramsey lower bound.** In a random $2$-colouring of $K_n$ the expected number of monochromatic $K_k$ is $\\binom nk2^{1-\\binom k2}$; if $<1$ then $R(k,k)>n$. For $k=5$: $n=11$; $k=10$: $n=100$; in general $R(k,k)>2^{k/2}$.",
        "**Alterations.** Take a random colouring, then delete one vertex from each bad $K_k$: if there are $X$ bad copies with $\\mathbb E[X]=\\binom nk2^{1-\\binom k2}$ then $n-\\mathbb E[X]$ vertices remain, so $R(k,k)>n-\\binom nk2^{1-\\binom k2}$ for every $n$: $k=10$ gives $>115$ (versus $100$), $k=6$ gives $>17$, improving the leading constant to $\\frac{\\sqrt2}ek2^{k/2}$.",
        "**Caro-Wei and independent sets.** Order the vertices randomly and select $v$ if it precedes all its neighbours: $\\Pr=\\frac1{d(v)+1}$. So $\\alpha(G)\\ge\\sum_v\\frac1{d(v)+1}\\ge\\frac{n}{\\bar d+1}$ (which also reproves Turan). For $C_5$: $\\frac53$, hence $\\alpha\\ge2$ ✓. Erdos: any set of $n$ nonzero integers has a sum-free subset of size $>\\frac n3$ (random dilation modulo a prime $p=3k+2$ and the middle third).",
        "**Lovasz Local Lemma (symmetric).** Let $A_1,\\dots,A_N$ be events with $\\Pr[A_i]\\le p$, each $A_i$ mutually independent of all but at most $d$ others. If $ep(d+1)\\le1$ then $\\Pr[\\bigcap\\overline{A_i}]>0$. Application: a $k$-CNF formula in which every clause shares variables with at most $d$ others and $d+1\\le2^k/e$ is satisfiable ($k=3$: $d\\le1$; $k=5$: $d\\le10$; $k=10$: $d\\le375$).",
        "**Second moment and thresholds.** If $\\mathbb E[X]\\to0$ then $X=0$ w.h.p. (Markov); if $\\operatorname{Var}X=o(\\mathbb E[X]^2)$ and $\\mathbb E[X]\\to\\infty$ then $X>0$ w.h.p. (Chebyshev). In $G(n,p)$: the **threshold** for a triangle is $p=\\frac1n$ ($\\mathbb E[\\#K_3]=\\binom n3p^3\\to\\frac{c^3}6$ at $p=\\frac cn$); for $K_4$ it is $n^{-2/3}$ ($\\binom n4p^6\\to\\frac{c^6}{24}$ at $p=cn^{-2/3}$); for connectivity it is $\\frac{\\ln n}n$: at $p=\\frac{\\ln n+c}n$ the number of isolated vertices tends to a Poisson variable with mean $e^{-c}$, and $\\Pr[\\text{connected}]\\to e^{-e^{-c}}$.",
        "**Erdos's theorem on girth and chromatic number.** For all $g,k$ there are graphs with girth $>g$ and chromatic number $>k$. Proof: $G(n,p)$ with $p=n^{\\theta-1}$, $\\theta<\\frac1g$: the expected number of cycles of length $\\le g$ is $o(n)$, so deleting a vertex from each leaves $\\ge\\frac n2$ vertices, while $\\alpha(G)<\\frac n{2k}$ w.h.p., forcing $\\chi>k$.",
      ],
      theory: [
        "**Expectation and the first moment.** For an indicator $X_i$ of an event of probability $p_i$, $\\mathbb E[\\sum X_i]=\\sum p_i$ regardless of dependence. Markov: $\\Pr[X\\ge a]\\le\\frac{\\mathbb E X}a$ for $X\\ge0$; so $\\Pr[X\\ge1]\\le\\mathbb E X$, the first moment bound used for nonexistence in the sparse regime of a threshold.",
        "**Variance and Chebyshev.** $\\Pr[|X-\\mu|\\ge t]\\le\\frac{\\operatorname{Var}X}{t^2}$, so $\\Pr[X=0]\\le\\frac{\\operatorname{Var}X}{(\\mathbb EX)^2}$. For $X=\\sum X_i$ in $G(n,p)$, $\\operatorname{Var}X=\\sum_{i,j}\\operatorname{Cov}(X_i,X_j)$ and only pairs of copies sharing an edge contribute, which is why density thresholds depend on the densest subgraph (Bollobas: $p=n^{-1/m(H)}$ with $m(H)=\\max_{F\\subseteq H}\\frac{e(F)}{v(F)}$).",
        "**Concentration.** Chernoff: for a sum $X$ of independent indicators with mean $\\mu$, $\\Pr[|X-\\mu|\\ge\\delta\\mu]\\le2e^{-\\delta^2\\mu/3}$ ($0<\\delta\\le1$); Azuma and McDiarmid extend this to martingales and bounded-difference functions (chromatic number of $G(n,\\frac12)$ concentrated in an interval of width $\\sqrt n$). Talagrand's inequality gives tighter concentration.",
        "**Proof of the local lemma (idea).** Order the events and show by induction on a set $S$ of events that $\\Pr[A_i\\mid\\bigcap_{j\\in S}\\overline{A_j}]\\le\\frac1{d+1}$: split $S$ into the $\\le d$ events dependent on $A_i$ and the rest; by mutual independence the numerator is $\\le p$, the denominator is bounded below by induction, giving the ratio $\\le p(1-\\frac1{d+1})^{-d}\\le ep\\le\\frac1{d+1}$; then $\\Pr[\\bigcap\\overline{A_i}]\\ge(1-\\frac1{d+1})^N>0$.",
        "**Algorithmic versions.** Moser and Tardos showed the local lemma is algorithmic: resample the variables of any violated event; the expected number of resamplings is $\\le\\frac{N}{d}$ under the same condition. This turned existential results (satisfiability, hypergraph colourings, packet routing) into polynomial algorithms.",
        "**Why the sum-free argument works.** Choose a prime $p=3k+2$ larger than twice the largest element; for random $x\\in\\{1,\\dots,p-1\\}$, the dilates $xa_i\\bmod p$ fall in the middle third $\\{k+1,\\dots,2k+1\\}$ with probability $\\frac{k+1}{3k+1}>\\frac13$; the elements landing there form a sum-free set (sum of two middle-third elements lies in $[2k+2,4k+2]$, outside it modulo $p$). By linearity the expected size is $>\\frac n3$.",
      ],
      proofs: [
        "**Hamiltonian paths in tournaments.** For $n=4$: $4!/2^3=3$. The maximum over all $2^6=64$ tournaments is $5$ (checked by computer), consistent with the bound $\\ge3$; the average over all $64$ tournaments is exactly $3$ ✓.",
        "**MAX-CUT bound check.** $K_5$: $m=10$; a random cut has expectation $5$, the best cut separates $2$ from $3$ vertices: $2\\cdot3=6\\ge5$ ✓. For $K_n$: $\\lfloor n^2/4\\rfloor\\ge\\frac{n(n-1)}4$, i.e. $\\frac{n^2}4\\ge\\frac{n^2-n}4$ ✓.",
        "**Alteration for $R(10,10)$.** Take $n=127$: the expected number of monochromatic $K_{10}$ is $\\binom{127}{10}2^{-44}\\approx11.9$, so deleting one vertex from each leaves about $127-12=115$ vertices with no monochromatic $K_{10}$, i.e. $R(10,10)>115$, better than the $100$ of the plain union bound. In general the gain is a factor of about $\\frac{k}{e}\\sqrt2$ over $2^{k/2}$.",
        "**Local lemma for $5$-SAT.** Each clause has probability $2^{-5}=\\frac1{32}$ of being violated by a random assignment; it depends on the clauses sharing a variable with it. If each clause shares variables with at most $d=10$ others, $ep(d+1)=e\\cdot\\frac{11}{32}=0.934\\le1$, so a satisfying assignment exists regardless of the number of clauses.",
        "**Thresholds numerically.** $n=10^4$, $p=n^{-2/3}$: $\\mathbb E[\\#K_4]=\\binom n4p^6\\approx\\frac1{24}=0.0417$. For connectivity at $n=10^5$ and $p=\\frac{\\ln n+1}n$: $n(1-p)^{n-1}=0.3676\\approx e^{-1}=0.3679$ expected isolated vertices ✓, so $\\Pr[\\text{connected}]\\to e^{-e^{-1}}\\approx0.692$.",
      ],
      example: [
        "**Computer science.** Randomized algorithms (hashing, sampling, fingerprinting) are the probabilistic method run forward: derandomization via method of conditional expectations turns existence into algorithms (MAX-CUT $\\frac12$-approximation); the local lemma gives satisfiability and colouring results used in algorithm design.",
        "**Coding and information theory.** Shannon's channel coding theorem shows a random code achieves capacity; Gilbert-Varshamov and expander constructions come from random choice; compressed sensing matrices with restricted isometry are random.",
        "**Discrete geometry and analysis.** Random sampling gives epsilon-nets, Johnson-Lindenstrauss dimension reduction, and the existence of high-girth high-chromatic graphs; the method proves existence of objects (Ramsey graphs, expanders, error-correcting codes) for which explicit constructions are open or much worse.",
      ],
      mistakes: [
        "Using the union bound when events are not rare: the sum of probabilities must be below $1$; otherwise use the local lemma or second moment.",
        "Assuming linearity of expectation needs independence: it does not, but variance computations do.",
        "Applying the local lemma without bounding dependence: each event must be independent of all but $d$ others (mutual independence), not merely pairwise.",
        "Treating a threshold as a sharp transition at a specific probability: it is a scale; at $p=c\\cdot n^{-2/3}$ the count is Poisson with mean $c^6/24$ for $K_4$.",
        "Believing the probabilistic method gives explicit objects: it proves existence only (derandomization and Moser-Tardos give algorithms for some cases).",
      ],
      formulas: [
        "$\\mathbb E[\\sum X_i]=\\sum\\mathbb E[X_i]$; Markov: $\\Pr[X\\ge a]\\le\\mathbb EX/a$; Chebyshev: $\\Pr[X=0]\\le\\operatorname{Var}X/(\\mathbb EX)^2$",
        "Ramsey: $\\binom nk2^{1-\\binom k2}<1\\Rightarrow R(k,k)>n$; alteration: $R(k,k)>n-\\binom nk2^{1-\\binom k2}$",
        "Caro-Wei: $\\alpha(G)\\ge\\sum_v\\frac1{d(v)+1}$; MAX-CUT $\\ge\\frac m2$; tournaments: $\\ge\\frac{n!}{2^{n-1}}$ Hamiltonian paths",
        "LLL: $ep(d+1)\\le1$; thresholds in $G(n,p)$: triangle $\\frac1n$, $K_4$ $n^{-2/3}$, connectivity $\\frac{\\ln n}n$; Chernoff: $2e^{-\\delta^2\\mu/3}$",
      ],
      deep: {
        intro: [
          "**Sharp thresholds and the Friedgut theorem.** Monotone graph properties have thresholds; Bollobas-Thomason: every monotone property has a threshold, and Friedgut-Kalai show that symmetric properties have sharp thresholds (window of width $o(p)$); the Kahn-Kalai conjecture, proved by Park and Pham, states that the threshold is within a logarithmic factor of the expectation threshold.",
          "**Entropy, nibble and the polynomial method.** The Rodl nibble (semirandom method) constructs near-perfect packings and colourings by repeated random small choices (Pippenger-Spencer, Kim's $R(3,t)$); Kim-Vu polynomial concentration, Talagrand's inequality and containers give counting results for independent sets in hypergraphs (Balogh-Morris-Samotij, Saxton-Thomason).",
        ],
        key: [
          "**Kahn-Kalai (Park-Pham):** thresholds are within a log factor of the expectation threshold.",
          "**Rodl nibble:** repeated small random choices give near-perfect structures.",
          "**Containers:** hypergraph independent sets live in few small containers.",
        ],
        example: [
          "**Nibble.** $R(3,t)\\ge c\\frac{t^2}{\\log t}$ via the triangle-free process; the packing of a Steiner triple system is near perfect by the nibble.",
          "**Hamiltonicity threshold.** $G(n,p)$ is Hamiltonian w.h.p. at $p=\\frac{\\ln n+\\ln\\ln n+\\omega(1)}n$, exactly when the minimum degree reaches $2$.",
          "**Moser-Tardos.** For $k$-SAT with each clause meeting $\\le2^k/e-1$ others, resampling finds a solution in expected $O(N)$ rounds.",
        ],
        mistakes: [
          "Confusing threshold width with the threshold location: sharp thresholds have narrow windows.",
          "Treating the nibble as one random choice: it is an iterative process whose analysis is the hard part.",
          "Using containers for counting without checking the supersaturation hypothesis.",
        ],
        formulas: [
          "Hamiltonicity: $p=\\frac{\\ln n+\\ln\\ln n+\\omega(1)}n$; connectivity: $p=\\frac{\\ln n+\\omega(1)}n$",
          "Kahn-Kalai: $p_c\\le K\\,q\\log\\ell$ with $q$ the expectation threshold",
          "Moser-Tardos: expected resamplings $\\le N/d$",
        ],
      },
      quiz: [
        mc("Basics", "The probabilistic method proves existence by showing a random object", "has the property with positive probability", ["is always unique", "has probability $1$", "is explicit"], "No construction is given."),
        mc("Basics", "Linearity of expectation $\\mathbb E[X+Y]=\\mathbb E[X]+\\mathbb E[Y]$ holds", "without independence", ["only for independent $X,Y$", "only for indicators", "only for integers"], "This is its power."),
        mc("Key ideas", "A random cut in a graph with $m$ edges has expected size", "$\\frac m2$", ["$m$", "$\\frac m4$", "$2m$"], "Each edge is cut with probability $\\frac12$."),
        mc("Key ideas", "The expected number of Hamiltonian paths in a random tournament on $n$ vertices is", "$n!/2^{n-1}$", ["$n!$", "$2^n$", "$n!/2^n$"], "Each ordering is a path with probability $2^{-(n-1)}$."),
        mc("Worked examples", "Caro-Wei gives $\\alpha(C_5)\\ge$", "$\\frac53$, so $\\alpha\\ge2$", ["$1$", "$5$", "$\\frac{5}{2}$ exactly"], "$\\sum1/(d+1)=5/3$."),
        mc("Worked examples", "The alteration bound for $R(10,10)$ gives about", "$115$", ["$100$", "$32$", "$1000$"], "Versus $100$ from the union bound."),
        mc("Worked examples", "The threshold for a triangle in $G(n,p)$ is", "$p=1/n$", ["$p=n^{-2/3}$", "$p=\\ln n/n$", "$p=1/2$"], "$\\binom n3p^3\\to c^3/6$."),
        mc("Theory and proofs", "The symmetric local lemma condition is", "$ep(d+1)\\le1$", ["$p<\\frac12$", "$pd\\ge1$", "$d\\le p$"], "Probability of each event and dependence degree."),
        mc("Theory and proofs", "The second moment method concludes $X>0$ w.h.p. when", "$\\operatorname{Var}X=o((\\mathbb EX)^2)$ and $\\mathbb EX\\to\\infty$", ["$\\mathbb EX\\to0$", "$\\operatorname{Var}X$ is large", "the events are independent"], "Chebyshev."),
        mc("Theory and proofs", "Moser-Tardos makes the local lemma", "algorithmic by resampling violated events", ["false", "weaker", "only for $2$-SAT"], "Expected $O(N/d)$ resamplings."),
        mc("Common mistakes", "The union bound is useful when", "the sum of the bad-event probabilities is below $1$", ["events are independent", "events are likely", "there are infinitely many events"], "Otherwise use LLL or second moment."),
        mc("Common mistakes", "The local lemma requires each event to be independent of", "all but $d$ other events (mutually)", ["every other event", "no other event", "its complement only"], "Pairwise independence is not enough."),
        mc("Common mistakes", "The probabilistic method usually yields", "existence, not an explicit object", ["an explicit construction", "a unique object", "a deterministic algorithm always"], "Derandomization is a separate step.", true),
        mc("Quick reference", "The connectivity threshold of $G(n,p)$ is", "$\\frac{\\ln n}n$", ["$\\frac1n$", "$n^{-2/3}$", "$\\frac12$"], "Isolated vertices disappear."),
        mc("Quick reference", "Erdos showed graphs exist with", "large girth and large chromatic number", ["only small girth", "no cycles and large $\\chi$", "girth $3$ and $\\chi=2$"], "Random graph plus deletion."),
      ],
    },
  );

  // ---- Figures: threshold curve for connectivity; local lemma regime. ----
  const connectivity = (() => {
    let inner = text(240, 14, "Connectivity threshold of G(n,p): P[connected] -> exp(-exp(-c)) at p = (ln n + c)/n", label("fg-ta", "middle", 10));
    const ox = 60; const oy = 140; const sx = 36; const sy = 100;
    inner += line(ox, oy, ox + 10.5 * sx, oy, "fg-axis") + line(ox, oy, ox, 36, "fg-axis");
    let d = ""; for (let i = 0; i <= 100; i += 1) { const c = -3 + (9 * i) / 100; const v = Math.exp(-Math.exp(-c)); d += `${i === 0 ? "M" : "L"}${FG.n(ox + (c + 3) * sx * 1.1)},${FG.n(oy - v * sy)} `; }
    inner += path(d, "fg-a");
    [[-2, "c = -2"], [0, "c = 0"], [1, "c = 1: 0.69"], [3, "c = 3"]].forEach(([c, t], k) => { const v = Math.exp(-Math.exp(-c)); const x = ox + (c + 3) * sx * 1.1; inner += circle(x, oy - v * sy, 3.5, "fg-fill-c") + text(x + (k === 3 ? -6 : 8), oy - v * sy + (k === 0 ? -8 : k === 2 ? 16 : k === 1 ? 14 : -8), t, label("fg-tc", k === 3 ? "end" : "start", 9)); });
    inner += text(ox + 4.5 * sx, oy + 14, "c  (p = (ln n + c)/n)", label("fg-tm", "middle", 10)) + text(ox - 6, oy - 6, "0", label("fg-tm", "end", 9)) + text(ox - 6, oy - sy + 4, "1", label("fg-tm", "end", 9));
    inner += text(290, 112, "isolated vertices ~ Poisson(e^-c)", label("fg-t", "start", 9));
    return FG.svg(inner, "An S-shaped curve for the limiting probability that the random graph is connected as a function of c in p equals ln n plus c over n, rising from near zero at c equal minus 3 through 0.37 at c equal 0 and 0.69 at c equal 1 to near one at c equal 3, with the text that the number of isolated vertices is asymptotically Poisson with mean e to the minus c", { w: 480, h: 176 });
  })();
  const lllFig = (() => {
    let inner = text(240, 14, "Three tools, three regimes of bad events A_i", label("fg-ta", "middle", 12));
    inner += rect(30, 34, 130, 110, "fg-fill-a", 4) + text(95, 54, "Union bound", label("fg-ta", "middle", 12)) + text(95, 76, "sum P[A_i] < 1", label("fg-t", "middle", 11)) + text(95, 98, "events rare", label("fg-tm", "middle", 10)) + text(95, 118, "Ramsey: C(n,k)2^(1-C(k,2)) < 1", label("fg-tm", "middle", 8));
    inner += rect(175, 34, 130, 110, "fg-fill-b", 4) + text(240, 54, "Local lemma", label("fg-tb", "middle", 12)) + text(240, 76, "e p (d+1) <= 1", label("fg-t", "middle", 11)) + text(240, 98, "events frequent but", label("fg-tm", "middle", 10)) + text(240, 112, "mostly independent", label("fg-tm", "middle", 10)) + text(240, 130, "k-SAT: d+1 <= 2^k/e", label("fg-tm", "middle", 9));
    inner += rect(320, 34, 130, 110, "fg-fill-c", 4) + text(385, 54, "Second moment", label("fg-tc", "middle", 12)) + text(385, 76, "Var X = o((E X)^2)", label("fg-t", "middle", 11)) + text(385, 98, "show X > 0 w.h.p.", label("fg-tm", "middle", 10)) + text(385, 118, "thresholds in G(n,p)", label("fg-tm", "middle", 9));
    inner += text(240, 164, "alteration: build randomly, then delete the few bad pieces", label("fg-tb", "middle", 10));
    return FG.svg(inner, "Three boxes comparing methods: the union bound for rare bad events whose probabilities sum to less than one, the Lovasz local lemma for frequent but mostly independent events with e p times d plus one at most one, and the second moment method showing a count is positive with high probability when its variance is small, and a note on alterations", { w: 480, h: 176 });
  })();
  FIGURES["probabilistic-method-linearity-of-expectation-alterations-lovasz-local-lemma-second-moment-and-thresholds"] = [
    { section: "Key ideas", caption: "Which tool to use depends on how likely the bad events are and how dependent.", svg: lllFig },
    { section: "Worked examples", caption: "The random graph becomes connected around p = ln n / n, with an explicit limiting probability.", svg: connectivity },
  ];
})();
