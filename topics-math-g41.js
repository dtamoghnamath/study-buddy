// Built-in topics (Mathematics, graduate, Combinatorics (graduate), part 2): Ramsey theory.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "ramsey-theory-ramsey-numbers-erdos-szekeres-schur-van-der-waerden-and-hales-jewett-theorems",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Ramsey Theory: Ramsey Numbers, Erdos-Szekeres, Schur's Theorem, van der Waerden and Hales-Jewett",
      keywords: ["erdos szekeres theorem", "ramsey numbers r(s,t) and the party problem", "r(3,3) equals 6 and the pentagon coloring", "erdos szekeres recursive bound on ramsey numbers", "erdos lower bound for ramsey numbers by the probabilistic method", "schur theorem and schur numbers sum free partitions", "van der waerden theorem arithmetic progressions in colorings", "hales jewett theorem", "erdos szekeres monotone subsequence theorem", "happy ending problem convex polygons in point sets", "infinite ramsey theorem", "ramsey theory for hypergraphs", "rado theorem on partition regular equations"],
      intro: [
        "**Ramsey theory** is the study of unavoidable order: complete disorder is impossible in a large enough structure. The prototype is the party problem: among any six people there are three mutual friends or three mutual strangers. Colour the edges of the complete graph $K_6$ red or blue and a monochromatic triangle always appears, while five people can avoid it (colour the edges of a pentagon red and its diagonals blue).",
        "The **Ramsey number** $R(s,t)$ is the least $n$ such that every red/blue colouring of the edges of $K_n$ contains a red $K_s$ or a blue $K_t$. Ramsey's theorem asserts that $R(s,t)$ is finite; computing it is notoriously hard ($R(5,5)$ is known only to lie between $43$ and $46$). The same principle appears in number theory, geometry and logic: **Schur's theorem** on sum-free colourings, **van der Waerden's theorem** on arithmetic progressions, the **Erdos-Szekeres** monotone subsequence and convex polygon theorems, and the **Hales-Jewett theorem** that underlies them all.",
        "This guide proves finiteness and the Erdos-Szekeres bound, computes small Ramsey numbers, gives Erdos's probabilistic lower bound, and develops the arithmetic Ramsey theorems with their sharp small values.",
      ],
      key: [
        "**Ramsey's theorem.** For all $s,t$ there is $n$ with every red/blue colouring of $E(K_n)$ containing a red $K_s$ or blue $K_t$. $R(s,t)=R(t,s)$, $R(2,t)=t$, $R(3,3)=6$, $R(3,4)=9$, $R(3,5)=14$, $R(4,4)=18$, $R(3,6)=18$, $R(4,5)=25$; $43\\le R(5,5)\\le46$. More colours: $R(3,3,3)=17$.",
        "**The recursive bound (Erdos-Szekeres).** $R(s,t)\\le R(s-1,t)+R(s,t-1)$, hence $R(s,t)\\le\\binom{s+t-2}{s-1}$: $R(3,3)\\le\\binom42=6$ ✓; $R(4,4)\\le\\binom63=20$ (true value $18$). If both summands are even the bound drops by $1$: $R(3,4)\\le R(2,4)+R(3,3)-1=4+6-1=9$ ✓.",
        "**Proof of $R(3,3)=6$.** In $K_6$ fix a vertex $v$: it has $5$ edges, so $\\ge3$ share a colour, say red to $a,b,c$. If any of $ab,bc,ca$ is red we have a red triangle with $v$; otherwise $abc$ is a blue triangle. Lower bound: colour $K_5$'s edges by pentagon (red) and pentagram (blue); both are $5$-cycles, so no monochromatic triangle.",
        "**Erdos's lower bound.** $R(k,k)>2^{k/2}$ for $k\\ge3$. Colour each edge of $K_n$ independently at random; the expected number of monochromatic $K_k$ is $\\binom nk2^{1-\\binom k2}$, which is $<1$ for $n=\\lfloor2^{k/2}\\rfloor$, so some colouring has none. Small cases from the same computation: $k=5$: $n=11$; $k=10$: $n=100$. Together with $R(k,k)\\le4^k$: $2^{k/2}<R(k,k)<4^k$; the upper bound was improved to $(4-\\varepsilon)^k$ (Campos-Griffiths-Morris-Sahasrabudhe 2023).",
        "**Erdos-Szekeres monotone subsequences.** Every sequence of $(r-1)(s-1)+1$ distinct reals contains an increasing subsequence of length $r$ or a decreasing one of length $s$. Proof: label each term by the length of the longest increasing subsequence ending there; if all labels are $\\le r-1$ and no decreasing run has length $s$, pigeonhole contradicts the count. Example: $10=3\\cdot3+1$ numbers contain a monotone subsequence of length $4$; $5=2\\cdot2+1$ numbers contain one of length $3$.",
        "**Schur's theorem.** For every $r$ there is $S$ such that any $r$-colouring of $\\{1,\\dots,S\\}$ has a monochromatic solution to $x+y=z$. The least such value minus one is the **Schur number**: $S(1)=1$, $S(2)=4$, $S(3)=13$, $S(4)=44$, $S(5)=160$. A sum-free $3$-colouring of $\\{1,\\dots,13\\}$ exists but none of $\\{1,\\dots,14\\}$.",
        "**Van der Waerden's theorem.** For all $k,r$ there is $W(k,r)$ such that every $r$-colouring of $\\{1,\\dots,W\\}$ has a monochromatic $k$-term arithmetic progression. $W(3,2)=9$ (the set $\\{1,\\dots,8\\}$ can be $2$-coloured without a monochromatic $3$-AP: $RRBBRRBB$; $\\{1,\\dots,9\\}$ cannot), $W(4,2)=35$, $W(3,3)=27$. Szemeredi's theorem is the density version.",
        "**Hales-Jewett and Rado.** **Hales-Jewett:** for all $t,r$, if $n$ is large, any $r$-colouring of $[t]^n$ contains a monochromatic combinatorial line; van der Waerden, Gallai's theorem and the multidimensional versions follow. **Rado's theorem** classifies linear systems that are partition regular via the columns condition; $x+y=z$ (Schur) and $x+y=2z$ (3-AP) are regular, $x+y=3z$ is not (it needs the columns condition: here $1+1\\ne3$).",
      ],
      theory: [
        "**Proof of the recursive bound.** Let $n=R(s-1,t)+R(s,t-1)$ and fix a vertex $v$ in a colouring of $K_n$. Its $n-1$ edges split into red neighbours $A$ and blue neighbours $B$; either $|A|\\ge R(s-1,t)$ or $|B|\\ge R(s,t-1)$. In the first case $A$ has a red $K_{s-1}$ (giving a red $K_s$ with $v$) or a blue $K_t$; the second case is symmetric. Induction with $R(2,t)=t$ gives the binomial bound (Pascal's rule).",
        "**Probabilistic lower bound computation.** For $k\\ge3$ and $n=\\lfloor2^{k/2}\\rfloor$: $\\binom nk<\\frac{n^k}{k!}\\le\\frac{2^{k^2/2}}{k!}$, so $\\binom nk2^{1-\\binom k2}<\\frac{2^{k^2/2}\\cdot2^{1-k(k-1)/2}}{k!}=\\frac{2^{1+k/2}}{k!}<1$ ($k=3$: $\\frac{2^{2.5}}6=0.94$). So some colouring of $K_n$ has no monochromatic $K_k$.",
        "**Infinite Ramsey theorem.** For every $r$-colouring of the $k$-subsets of $\\mathbb N$ there is an infinite subset all of whose $k$-subsets have the same colour. Proof by induction on $k$ (build a sequence $x_1,x_2,\\dots$ with each $x_i$'s colour on pairs with later vertices constant) and pigeonhole; the finite Ramsey theorem follows by compactness.",
        "**Van der Waerden by induction (Shelah-style idea).** Colour blocks of length $m$ by their pattern; use a large-colour induction hypothesis to find many repeats of the same pattern forming an arithmetic progression of blocks, and inside a block a monochromatic progression whose common difference combines with the block step to extend the length by $1$. Quantitative bounds from this argument are of Ackermann type; Shelah proved primitive recursive bounds, and Gowers tower-type bounds via Szemeredi's theorem.",
        "**Hales-Jewett implies van der Waerden.** Map $[k]^n\\to\\{1,\\dots,kn\\}$ by $x\\mapsto\\sum x_i$; a combinatorial line (a template with wildcards on a set $S$ of coordinates) maps to the progression $a,a+|S|,\\dots,a+(k-1)|S|$. So a monochromatic line gives a monochromatic $k$-AP, with $W(k,r)\\le kn$.",
        "**Schur from Ramsey.** Colour $\\{1,\\dots,N\\}$ with $r$ colours and give each edge $\\{i,j\\}$ of $K_{N+1}$ the colour of $|i-j|$; if $N+1\\ge R_r(3)$ there is a monochromatic triangle $i<j<k$ with $j-i$, $k-j$, $k-i$ of one colour: $x+y=z$ with $x=j-i$, $y=k-j$.",
      ],
      proofs: [
        "**$R(3,3)>5$ and $R(3,3)\\le6$.** Pentagon colouring of $K_5$: red edges $\\{i,i+1\\}$, blue edges $\\{i,i+2\\}$ (mod $5$); a monochromatic triangle $a,b,c$ would need the three differences $b-a$, $c-b$, $a-c$ (summing to $0$) all in $\\{\\pm1\\}$ or all in $\\{\\pm2\\}$ mod $5$, but $\\pm1\\pm1\\pm1\\in\\{\\pm1,\\pm3\\}$ and $\\pm2\\pm2\\pm2\\in\\{\\pm2,\\pm6\\}$ are never $\\equiv0\\pmod5$. Brute force confirms: all $2^{15}$ colourings of $K_6$ contain a monochromatic triangle.",
        "**$R(3,4)=9$.** $R(3,4)\\le R(2,4)+R(3,3)-1=4+6-1=9$ (both even). A $2$-colouring of $K_8$ with no red triangle and no blue $K_4$ exists: take red to be the Wagner graph (vertices $\\mathbb Z_8$, differences $\\pm1,4$), which is triangle-free with independence number $3$ (checked by computer), so $R(3,4)=9$.",
        "**Schur numbers.** $S(2)=4$: the classes $\\{1,4\\}$ and $\\{2,3\\}$ are sum-free ($1+1=2$, $2+2=4$, $1+3=4$ and $3+3=6$ all leave the class); $5$ cannot be added since $5=1+4$ blocks the first class and $5=2+3$ the second. $S(3)=13$: $\\{1,4,7,10,13\\}$, $\\{2,3,11,12\\}$, $\\{5,6,8,9\\}$ is sum-free (checked), while $\\{1,\\dots,14\\}$ admits no sum-free $3$-colouring (computer search).",
        "**Van der Waerden $W(3,2)=9$.** The colouring $RRBBRRBB$ of $1,\\dots,8$ has no monochromatic $3$-AP (for instance $1,3,5$ reads $R,B,R$ and $1,4,7$ reads $R,B,B$; every progression mixes colours, checked by computer). In $1,\\dots,9$, a colouring avoiding monochromatic $3$-APs fails after checking all $2^9$ colourings (verified by computer).",
        "**Erdos-Szekeres convex polygons.** Any $5$ points in general position contain $4$ in convex position (the Happy Ending problem; $ES(4)=5$, $ES(5)=9$, $ES(6)=17$ proven by computer, conjecture $ES(n)=2^{n-2}+1$); Ramsey's theorem for $4$-subsets (a quadruple is convex or not) gives finiteness for every $n$.",
      ],
      example: [
        "**Computer science.** Ramsey arguments give lower bounds in circuit and communication complexity, the existence of large homogeneous sets in algorithm analysis, and Ramsey-type results for network design; the van der Waerden numbers and Schur numbers have been computed with SAT solvers (the Boolean Pythagorean triples problem needed a $200$-terabyte proof).",
        "**Geometry and analysis.** Erdos-Szekeres convex position, Ramsey-type theorems in Banach spaces (Dvoretzky, Milman: every high-dimensional normed space has a nearly Euclidean subspace), and the Ramsey property in topology and Ramsey ultrafilters in set theory.",
        "**Number theory.** Szemeredi's theorem, Green-Tao (primes contain arbitrarily long arithmetic progressions), and Rado's theorem on partition regularity of linear equations connect Ramsey theory with additive combinatorics.",
      ],
      mistakes: [
        "Thinking $R(s,t)$ can be computed from the recurrence: it is only an upper bound; $R(4,4)=18<20$ and $R(5,5)$ is still unknown.",
        "Mixing the roles of $s$ and $t$ in the recurrence $R(s,t)\\le R(s-1,t)+R(s,t-1)$.",
        "Reading the Erdos lower bound as constructive: it proves existence of good colourings by probability, and no explicit colouring achieving $2^{k/2}$ is known.",
        "Believing every colouring avoids monochromatic progressions of length $3$ for large $N$: van der Waerden forbids it for $N\\ge9$ with $2$ colours.",
        "Assuming Schur's equation $x+y=z$ allows $x\\ne y$ only: $x=y$ is allowed in the standard statement (which makes $S(2)=4$ and not $5$).",
      ],
      formulas: [
        "$R(s,t)\\le R(s-1,t)+R(s,t-1)$; $R(s,t)\\le\\binom{s+t-2}{s-1}$; $R(3,3)=6$, $R(3,4)=9$, $R(4,4)=18$, $R(3,5)=14$",
        "$2^{k/2}<R(k,k)\\le4^k$ (improved to $(4-\\varepsilon)^k$); random bound: $\\binom nk2^{1-\\binom k2}<1$",
        "Erdos-Szekeres: $(r-1)(s-1)+1$ reals contain increasing of length $r$ or decreasing of length $s$",
        "Schur: $S(2)=4$, $S(3)=13$, $S(4)=44$, $S(5)=160$; van der Waerden: $W(3,2)=9$, $W(4,2)=35$, $W(3,3)=27$",
      ],
      deep: {
        intro: [
          "**Off-diagonal Ramsey numbers.** $R(3,t)=\\Theta(t^2/\\log t)$ (Kim; Ajtai-Komlos-Szemeredi upper bound; the lower bound via the triangle-free process, with the constant recently improved by Campos-Jenssen-Michelen-Sahasrabudhe and Hefty-Horn-King-Pfender), a landmark of the nibble method. The diagonal problem $R(k,k)$ still has a gap between $\\sqrt2^k$ and $3.8^k$; the gap in the exponent base is the central open question.",
          "**Ramsey theory in structures.** Structural Ramsey theory (Nesetril-Rodl) classifies when classes of finite structures have the Ramsey property, linking to topological dynamics (Kechris-Pestov-Todorcevic: extreme amenability of automorphism groups). Gowers' dichotomy and Ramsey-type theorems in Banach spaces produce unconditional basic sequences.",
        ],
        key: [
          "**$R(3,t)=\\Theta(t^2/\\log t)$:** the order of magnitude is known, the constant is not.",
          "**Diagonal gap:** $\\sqrt2^k$ versus $3.8^k$ remains open.",
          "**Structural Ramsey theory** links colouring properties to topological dynamics.",
        ],
        example: [
          "**$R(3,t)$ values.** $R(3,3)=6$, $R(3,4)=9$, $R(3,5)=14$, $R(3,6)=18$, $R(3,7)=23$, $R(3,8)=28$, $R(3,9)=36$.",
          "**Boolean Pythagorean triples.** The integers $1,\\dots,7824$ can be $2$-coloured with no monochromatic $a^2+b^2=c^2$; $7825$ cannot (Heule-Kullmann-Marek).",
          "**Ramsey property.** Finite ordered graphs form a Ramsey class (Nesetril-Rodl), unlike unordered graphs.",
        ],
        mistakes: [
          "Treating $R(3,t)$ as exponential: it is quadratic up to a log factor.",
          "Assuming Ramsey properties hold without an ordering for structures like graphs: the ordering is essential in structural Ramsey theory.",
          "Confusing the Heule-Kullmann-Marek bound (a finite computation) with a theoretical asymptotic result.",
        ],
        formulas: [
          "$R(3,t)=\\Theta(t^2/\\log t)$; known $R(3,t)$: $6,9,14,18,23,28,36$ for $t=3,\\dots,9$",
          "Pythagorean triples: $7824$ is the maximal $2$-colourable bound",
          "$\\sqrt2^k\\lesssim R(k,k)\\le3.8^k$",
        ],
      },
      quiz: [
        mc("Basics", "$R(3,3)$ equals", "$6$", ["$5$", "$9$", "$3$"], "Among six people there are three mutual friends or strangers."),
        mc("Basics", "A $2$-colouring of $K_5$ without monochromatic triangles is", "the pentagon and pentagram", ["impossible", "a perfect matching", "a spanning star"], "Both are $5$-cycles."),
        mc("Key ideas", "The recursion for Ramsey numbers is", "$R(s,t)\\le R(s-1,t)+R(s,t-1)$", ["$R(s,t)=R(s-1,t-1)$", "$R(s,t)=st$", "$R(s,t)\\ge2^{st}$"], "Fix a vertex and split its neighbours."),
        mc("Key ideas", "Erdos-Szekeres: $10$ distinct reals always contain a monotone subsequence of length", "$4$", ["$10$", "$5$", "$3$ only"], "$(4-1)(4-1)+1=10$."),
        mc("Worked examples", "$S(3)$, the largest $n$ with a sum-free $3$-colouring of $1,\\dots,n$, is", "$13$", ["$44$", "$4$", "$9$"], "Schur numbers: $1,4,13,44,160$."),
        mc("Worked examples", "$W(3,2)=9$ means", "every $2$-colouring of $1,\\dots,9$ has a monochromatic $3$-AP", ["$9$ colours are needed", "there are $9$ progressions", "$1,\\dots,8$ always has one"], "$RRBBRRBB$ avoids it on $1,\\dots,8$."),
        mc("Worked examples", "$R(4,4)$ is", "$18$", ["$20$", "$16$", "$24$"], "The binomial bound $20$ is not sharp."),
        mc("Theory and proofs", "Erdos's lower bound for $R(k,k)$ uses", "a random colouring and expected number of monochromatic $K_k$", ["an explicit construction", "Turan's theorem", "the pentagon colouring"], "Probabilistic method."),
        mc("Theory and proofs", "Hales-Jewett implies", "van der Waerden's theorem", ["Mantel's theorem", "Hall's theorem", "Cayley's formula"], "A combinatorial line maps to an arithmetic progression."),
        mc("Theory and proofs", "The infinite Ramsey theorem says every colouring of $k$-subsets of $\\mathbb N$", "has an infinite monochromatic subset", ["has a finite one only", "is constant", "has no pattern"], "By induction on $k$ and pigeonhole."),
        mc("Common mistakes", "The explicit value of $R(5,5)$ is", "unknown: between $43$ and $46$", ["$43$", "$50$", "known to be $42$"], "Hard even with computers."),
        mc("Common mistakes", "The probabilistic lower bound $2^{k/2}$ for $R(k,k)$ is", "non-constructive", ["explicit", "equal to the true value", "an upper bound"], "No explicit colouring is known."),
        mc("Common mistakes", "$R(3,4)$ is $9$ rather than $10$ because", "both summands $R(2,4)$ and $R(3,3)$ are even", ["$3+4=7$", "$R(2,4)=3$", "the recursion is false"], "The parity refinement subtracts $1$.", true),
        mc("Quick reference", "The Erdos bounds give $R(k,k)$ between", "$2^{k/2}$ and $4^k$", ["$k$ and $k^2$", "$2^k$ and $3^k$ exactly", "$k!$ and $k^k$"], "Up to small improvements."),
        mc("Quick reference", "$R(3,5)=$", "$14$", ["$9$", "$25$", "$10$"], "Known small values: $6,9,14,18$."),
      ],
    },
  );

  // ---- Figures: the pentagon colouring; small Ramsey numbers table. ----
  const pent = (() => {
    let inner = text(240, 14, "R(3,3) > 5: pentagon (red) and pentagram (blue) have no monochromatic triangle", label("fg-ta", "middle", 11));
    const cx = 130; const cy = 98; const r = 62; const pts = Array.from({ length: 5 }, (_, i) => [cx + r * Math.sin((2 * Math.PI * i) / 5), cy - r * Math.cos((2 * Math.PI * i) / 5)]);
    for (let i = 0; i < 5; i += 1) { const j = (i + 2) % 5; inner += line(pts[i][0], pts[i][1], pts[j][0], pts[j][1], "fg-b"); }
    for (let i = 0; i < 5; i += 1) { const j = (i + 1) % 5; inner += line(pts[i][0], pts[i][1], pts[j][0], pts[j][1], "fg-c"); }
    pts.forEach((p, i) => { inner += circle(p[0], p[1], 5, "fg-fill-a") + text(p[0] + (p[0] < cx ? -11 : p[0] > cx ? 11 : 0), p[1] + (p[1] < cy - 40 ? -9 : 14), String(i), label("fg-tm", "middle", 10)); });
    inner += text(300, 56, "red: i ~ i+1 (5-cycle)", label("fg-tc", "start", 11)) + text(300, 76, "blue: i ~ i+2 (5-cycle)", label("fg-tb", "start", 11)) + text(300, 102, "a triangle needs three equal", label("fg-t", "start", 10)) + text(300, 116, "differences summing to 0 mod 5:", label("fg-t", "start", 10)) + text(300, 130, "1+1+1, 2+2+2 never do", label("fg-ta", "start", 10)) + text(300, 152, "K6 always has one: R(3,3) = 6", label("fg-tc", "start", 10));
    return FG.svg(inner, "A regular pentagon with its five sides in red and its five diagonals in blue, forming a pentagram, so that the complete graph on five vertices is coloured with no monochromatic triangle, plus text explaining that each colour class is a five-cycle and that any colouring of six vertices must contain one", { w: 480, h: 176 });
  })();
  const ramseyTable = (() => {
    let inner = text(240, 14, "Small Ramsey numbers R(s,t)", label("fg-ta", "middle", 12));
    const vals = [[3, 3, 6], [3, 4, 9], [3, 5, 14], [3, 6, 18], [4, 4, 18], [4, 5, 25]];
    inner += text(80, 40, "s, t", label("fg-tb", "middle", 11)) + text(190, 40, "R(s,t)", label("fg-tb", "middle", 11)) + text(340, 40, "bound  C(s+t-2, s-1)", label("fg-tb", "middle", 11)) + line(30, 46, 450, 46, "fg-axis");
    const C = (n, k) => { let r = 1; for (let i = 0; i < k; i += 1) r = (r * (n - i)) / (i + 1); return Math.round(r); };
    vals.forEach(([s, t, v], i) => { const y = 66 + i * 17; inner += text(80, y, `${s}, ${t}`, label("fg-t", "middle", 11)) + text(190, y, String(v), label("fg-tc", "middle", 11)) + text(340, y, String(C(s + t - 2, s - 1)), label("fg-ta", "middle", 11)); });
    inner += text(240, 172, "R(5,5) is between 43 and 46: even R(5,5) is unknown", label("fg-tm", "middle", 10));
    return FG.svg(inner, "A table of small Ramsey numbers with their Erdos-Szekeres binomial upper bounds: R of 3 and 3 is 6 with bound 6, R of 3 and 4 is 9 with bound 10, R of 3 and 5 is 14 with bound 15, R of 3 and 6 is 18 with bound 21, R of 4 and 4 is 18 with bound 20, and R of 4 and 5 is 25 with bound 35", { w: 480, h: 176 });
  })();
  FIGURES["ramsey-theory-ramsey-numbers-erdos-szekeres-schur-van-der-waerden-and-hales-jewett-theorems"] = [
    { section: "Key ideas", caption: "The pentagon colouring shows five people can avoid three mutual friends or strangers.", svg: pent },
    { section: "Worked examples", caption: "Known small Ramsey numbers against the binomial upper bound.", svg: ramseyTable },
  ];
})();
