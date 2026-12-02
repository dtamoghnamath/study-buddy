// Built-in topics (Mathematics, graduate, Probability theory (measure-theoretic), part 3): martingales.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "martingales-filtrations-optional-stopping-doob-inequalities-convergence-theorems-and-azuma-hoeffding",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Martingales: Filtrations, Optional Stopping, Doob's Inequalities, Convergence Theorems and Azuma-Hoeffding",
      keywords: ["martingale with respect to a filtration", "submartingale and supermartingale", "stopping time and optional stopping theorem", "gambler's ruin by martingales", "doob maximal inequality for submartingales", "martingale convergence theorem and upcrossings", "uniformly integrable martingale and levy upward theorem", "azuma hoeffding inequality bounded differences", "waiting time for a pattern by the abracadabra martingale", "doob decomposition and predictable compensator", "polya urn martingale limit", "wald identity and sequential analysis"],
      intro: [
        "A **martingale** is the mathematical model of a **fair game**. Given a filtration $(\\mathcal F_n)$ (the information available at time $n$), an adapted integrable process $(M_n)$ is a martingale if $E[M_{n+1}\\mid\\mathcal F_n]=M_n$: the best prediction of the future value is the present value. If instead $E[M_{n+1}\\mid\\mathcal F_n]\\ge M_n$ it is a **submartingale** (a favourable game), and $\\le$ gives a **supermartingale**.",
        "Martingales are powerful because fairness is preserved under reasonable betting strategies. The **optional stopping theorem** says that no stopping rule can beat a fair game ($E[M_T]=E[M_0]$ under conditions), turning problems about hitting probabilities and waiting times into algebra. **Doob's maximal inequalities** control the whole path by its endpoint, and the **martingale convergence theorem** says bounded fair games settle down almost surely. The **Azuma-Hoeffding inequality** gives concentration for functions built from independent steps.",
        "This guide proves the main theorems and applies them: gambler's ruin, waiting times for patterns (including the ABRACADABRA argument), the Polya urn, product martingales that converge to zero while having mean one, and concentration by bounded differences.",
      ],
      key: [
        "**Definition and examples.** $(M_n)$ adapted to $(\\mathcal F_n)$, integrable, $E[M_{n+1}\\mid\\mathcal F_n]=M_n$. Examples: simple random walk $S_n$; $S_n^2-n$; $\\frac{e^{\\theta S_n}}{(\\cosh\\theta)^n}$; products $\\prod\\xi_i$ of independent mean-one factors; the Doob martingale $E[X\\mid\\mathcal F_n]$; likelihood ratios $\\frac{dQ}{dP}|_{\\mathcal F_n}$; Galton-Watson $Z_n/m^n$; the Polya urn fraction of red balls.",
        "**Stopping times.** $T$ is a stopping time if $\\{T\\le n\\}\\in\\mathcal F_n$ (the decision to stop depends on the past only). The stopped process $M_{T\\wedge n}$ is a martingale (a betting strategy cannot beat a fair game). **Optional stopping:** $E[M_T]=E[M_0]$ if $T$ is bounded, or if $T<\\infty$ a.s. and $(M_{T\\wedge n})$ is uniformly integrable (e.g. $|M_{n\\wedge T}|\\le K$, or $E[T]<\\infty$ with bounded increments).",
        "**Gambler's ruin.** Fair walk from $i$ with absorbing barriers $0$ and $N$: $S_{n\\wedge T}$ is bounded, so $i=E[S_T]=NP(\\text{hit }N)$, giving $P=\\frac iN$; $S_n^2-n$ gives $E[T]=i(N-i)$. From $i=3$, $N=10$: $0.3$ and $21$. Biased walk ($p=0.6$, $q=0.4$): $(q/p)^{S_n}$ is a martingale, $P(\\text{hit }N)=\\frac{1-(q/p)^i}{1-(q/p)^N}$: $i=5$, $N=10$: $0.884$.",
        "**Waiting times for patterns (ABRACADABRA).** Let a new gambler bet fairly on each letter of the pattern starting at each time; the stopped total fortune equals $T-\\sum(\\text{payoffs})$. Result: $E[T]=\\sum2^k$ (alphabet size $\\ell^k$) over lengths $k$ at which the pattern equals its own prefix. Fair coin: $E[T_{HH}]=6$, $E[T_{HT}]=4$, $E[T_{HHH}]=14$, $E[T_{HTH}]=10$, $E[T_{HHT}]=8$; for ABRACADABRA over $26$ letters: $26^{11}+26^4+26$.",
        "**Doob's maximal inequality.** For a nonnegative submartingale $X$: $\\lambda\\,P(\\max_{k\\le n}X_k\\ge\\lambda)\\le E[X_n\\mathbf 1_{\\{\\max\\ge\\lambda\\}}]\\le E[X_n]$. For a martingale $M$ and $p>1$: $\\lVert\\max_{k\\le n}|M_k|\\rVert_p\\le\\frac p{p-1}\\lVert M_n\\rVert_p$ (the $L^p$ maximal inequality). For the walk $S_n$ with $\\operatorname{Var}S_n=n$: $P(\\max_{k\\le n}|S_k|\\ge\\lambda)\\le\\frac n{\\lambda^2}$ (Kolmogorov's inequality).",
        "**Martingale convergence theorem.** If $\\sup_nE[M_n^+]<\\infty$ (e.g. $L^1$-bounded) then $M_n\\to M_\\infty$ a.s. and $M_\\infty\\in L^1$. In particular every nonnegative supermartingale converges a.s. The proof counts **upcrossings** of an interval $[a,b]$: Doob's upcrossing inequality $E[U_n[a,b]]\\le\\frac{E[(M_n-a)^-]}{b-a}$ shows only finitely many occur. If $(M_n)$ is bounded in $L^2$ the convergence also holds in $L^2$.",
        "**Uniform integrability and Levy's theorem.** For a martingale, uniform integrability $\\iff$ $L^1$ convergence $\\iff$ $M_n=E[M_\\infty\\mid\\mathcal F_n]$ (closed martingale). **Levy upward:** $E[X\\mid\\mathcal F_n]\\to E[X\\mid\\mathcal F_\\infty]$ a.s. and in $L^1$. Counterexample without UI: $X_n=\\prod_{i\\le n}\\xi_i$ with $\\xi_i\\in\\{0,2\\}$ equally likely has $EX_n=1$ for all $n$ but $X_n\\to0$ a.s. (it is eventually $0$).",
        "**Polya's urn.** Start with $1$ red and $1$ black ball; draw one, return it with another of its colour. The red fraction $R_n$ is a bounded martingale, so converges a.s.; the limit is **uniform on $[0,1]$** (and $P(\\text{k reds in n draws})=\\frac1{n+1}$ for each $k=0,\\dots,n$). For $a$ red and $b$ black initially, the limit is $\\mathrm{Beta}(a,b)$.",
        "**Azuma-Hoeffding.** If $|M_k-M_{k-1}|\\le c_k$ then $P(|M_n-M_0|\\ge t)\\le2\\exp\\!\\big(-\\frac{t^2}{2\\sum c_k^2}\\big)$. For a function $f(X_1,\\dots,X_n)$ changing by at most $c_k$ when $X_k$ changes (McDiarmid), the Doob martingale $E[f\\mid\\mathcal F_k]$ has these differences, giving concentration. Example: $n=100$ steps of size $1$, $t=20$: bound $2e^{-2}=0.27$ (the true probability of $|S_{100}|\\ge20$ is about $0.057$).",
      ],
      theory: [
        "**Stopped martingales.** Write $M_{T\\wedge n}=M_0+\\sum_{k\\le n}\\mathbf 1_{\\{T\\ge k\\}}(M_k-M_{k-1})$. Since $\\{T\\ge k\\}=\\{T\\le k-1\\}^c\\in\\mathcal F_{k-1}$ is predictable, each term has conditional mean zero, so $E[M_{T\\wedge n}]=E[M_0]$. Letting $n\\to\\infty$ needs a dominated or uniformly integrable justification, which is the optional stopping theorem.",
        "**Proof of Doob's maximal inequality.** Let $T=\\min\\{k:X_k\\ge\\lambda\\}\\wedge n$. Then $E[X_n]\\ge E[X_T]\\ge\\lambda P(\\max X_k\\ge\\lambda)+E[X_n\\mathbf 1_{\\{\\max<\\lambda\\}}]$ using that $X_T\\ge\\lambda$ on the event and optional stopping for submartingales; the $L^p$ version follows by integrating the weak-type inequality against $p\\lambda^{p-1}\\,d\\lambda$ and Holder.",
        "**Proof of upcrossing inequality.** A bounded predictable strategy buys when the process drops below $a$ and sells above $b$; its profit is at least $(b-a)U_n-(M_n-a)^-$, and the profit of a bounded predictable strategy against a supermartingale has nonpositive expectation. Hence $(b-a)E[U_n]\\le E[(M_n-a)^-]$; if $\\sup E[M_n^+]<\\infty$ then $U_\\infty[a,b]<\\infty$ a.s. for all rationals $a<b$, so $M_n$ converges (a sequence with finitely many upcrossings of every rational interval has a limit).",
        "**Doob decomposition.** Every submartingale $X$ decomposes uniquely as $X_n=M_n+A_n$ with $M$ a martingale and $A_n=\\sum_{k\\le n}(E[X_k\\mid\\mathcal F_{k-1}]-X_{k-1})$ predictable and increasing. For $M=S_n$ (simple random walk) the square $S_n^2$ has compensator $A_n=n$; in general $\\langle M\\rangle_n=\\sum E[(\\Delta M_k)^2\\mid\\mathcal F_{k-1}]$ is the predictable quadratic variation, central to the $L^2$ theory and stochastic calculus.",
        "**Proof of Azuma-Hoeffding.** By Hoeffding's lemma, a mean-zero increment bounded by $c_k$ satisfies $E[e^{\\lambda D_k}\\mid\\mathcal F_{k-1}]\\le e^{\\lambda^2c_k^2/2}$; iterating the tower property gives $E[e^{\\lambda(M_n-M_0)}]\\le e^{\\lambda^2\\sum c_k^2/2}$ and Markov's inequality with $\\lambda=t/\\sum c_k^2$ gives the bound (two-sided by symmetry).",
        "**Wald's identities.** If $T$ is a stopping time with $E[T]<\\infty$ and $X_i$ are i.i.d. integrable then $E[S_T]=E[T]E[X_1]$ (optional stopping for $S_n-nE[X_1]$); if also $EX_1=0$, $EX_1^2<\\infty$ then $E[S_T^2]=E[T]\\operatorname{Var}X_1$. These justify sequential probability ratio tests, where $T$ is the first time the likelihood ratio leaves an interval $(A,B)$, with error probabilities $\\approx\\frac1B$ and $A$.",
      ],
      proofs: [
        "**Gambler's ruin computation.** $S_{n\\wedge T}$ takes values in $[0,N]$, hence is bounded and optional stopping applies: $i=E[S_T]=N\\,P(S_T=N)$, so $P=\\frac iN$: $i=3$, $N=10$ gives $0.3$ ✓. For $E[T]$: $S_n^2-n$ is a martingale; $i^2=E[S_T^2]-E[T]=N^2\\cdot\\frac iN-E[T]$, so $E[T]=iN-i^2=i(N-i)=3\\cdot7=21$ ✓ (checked by solving $E_i=1+\\frac12(E_{i-1}+E_{i+1})$).",
        "**Biased ruin.** For $P(\\text{up})=p=0.6$, $q=0.4$, $r=\\frac qp=\\frac23$: $r^{S_n}$ is a martingale ($E[r^{\\xi}]=pr+qr^{-1}=0.6\\cdot\\frac23+0.4\\cdot\\frac32=0.4+0.6=1$). Stopping at $0$ or $N$: $r^i=P(\\text{hit }N)r^N+(1-P)$, so $P=\\frac{1-r^i}{1-r^N}$; $i=5$, $N=10$: $\\frac{1-0.1317}{1-0.0173}=0.8836$ ✓.",
        "**Waiting time for $HH$ and $HTH$.** For $HH$: at time $T$ the gamblers who started at $T-1$ (won $4$ after betting on $HH$) and at $T$ (won $2$ after betting on the final $H$) are the only winners still in play, total fortune $4+2=6$ and total stake $T$, so $E[T]=6$ ✓. For $HTH$: overlaps at lengths $3$ and $1$: $8+2=10$ ✓. For ABRACADABRA the overlaps are $\\text{ABRACADABRA}$, $\\text{ABRA}$, $\\text{A}$ so $E[T]=26^{11}+26^4+26$.",
        "**A martingale with no $L^1$ convergence.** $X_n=\\prod_{i\\le n}\\xi_i$, $\\xi_i\\in\\{0,2\\}$ with probability $\\frac12$ each. $E[X_{n+1}\\mid\\mathcal F_n]=X_n\\cdot E\\xi=X_n$. $X_n=2^n$ with probability $2^{-n}$ and $0$ otherwise, so $P(X_n\\ne0)\\to0$ and $X_n\\to0$ a.s. (a nonnegative martingale converges), yet $E[X_n]=1$: not uniformly integrable (the mass escapes to the rare large values).",
        "**Polya urn.** Start with $1$ red and $1$ black. The sequence R R B has probability $\\frac12\\cdot\\frac23\\cdot\\frac14=\\frac1{12}$. In general a specific sequence with $k$ reds in $n$ draws has probability $\\frac{k!(n-k)!}{(n+1)!}$ (it depends only on $k$: exchangeability), so $P(k\\text{ reds})=\\binom nk\\frac{k!(n-k)!}{(n+1)!}=\\frac1{n+1}$ for every $k=0,\\dots,n$ ✓. De Finetti then identifies the limit fraction as uniform on $[0,1]$.",
      ],
      example: [
        "**Finance and gambling.** Discounted asset prices are martingales under the risk-neutral measure, and no-arbitrage is equivalent to the existence of such a measure (fundamental theorem of asset pricing); Kelly betting maximizes log-wealth, a martingale statement; \"doubling strategies\" fail because the stopping time has infinite expectation or the losses are unbounded.",
        "**Algorithms and combinatorics.** Azuma and McDiarmid give concentration for the chromatic number of random graphs and for randomized algorithms (balls into bins, hashing); the potential-function arguments of online algorithms are supermartingale arguments; the Doob martingale exposes random graph edges one at a time.",
        "**Statistics and biology.** Wald's sequential probability ratio test stops sampling as soon as the likelihood ratio martingale leaves an interval; Galton-Watson branching processes ($Z_n/m^n$ is a martingale) model population extinction and epidemics; Polya urns model reinforcement and preferential attachment.",
      ],
      mistakes: [
        "Applying optional stopping without conditions: for simple random walk and $T=$ first hit of $1$, $E[S_T]=1\\ne0=E[S_0]$ because $T$ is a.s. finite but $E[T]=\\infty$ and the stopped walk is not uniformly integrable.",
        "Assuming a martingale that converges a.s. converges in $L^1$: it needs uniform integrability ($\\prod\\xi_i$ example).",
        "Forgetting that a stopping time may not look into the future: \"stop at the maximum\" is not a stopping time.",
        "Using Doob's maximal inequality for a non-submartingale or without nonnegativity (apply it to $|M_n|$, which is a submartingale).",
        "Believing a fair game cannot be won: with unbounded credit and infinite expected stopping time a doubling strategy wins $1$ almost surely; optional stopping fails there.",
      ],
      formulas: [
        "martingale: $E[M_{n+1}\\mid\\mathcal F_n]=M_n$; optional stopping: $E[M_T]=E[M_0]$ ($T$ bounded or UI); gambler's ruin: $P=\\frac iN$, $E[T]=i(N-i)$",
        "pattern waiting time $=\\sum_{k:\\text{ pattern overlaps itself at }k}\\ell^k$; fair coin: $HH$: $6$, $HHH$: $14$, $HTH$: $10$",
        "Doob: $\\lambda P(\\max X_k\\ge\\lambda)\\le E[X_n]$; $\\lVert\\max_k|M_k|\\rVert_p\\le\\frac p{p-1}\\lVert M_n\\rVert_p$; convergence: $\\sup E[M_n^+]<\\infty\\Rightarrow M_n\\to M_\\infty$ a.s.",
        "Azuma: $P(|M_n-M_0|\\ge t)\\le2e^{-t^2/(2\\sum c_k^2)}$; Wald: $E[S_T]=E[T]E[X_1]$; Polya: limit $\\mathrm{Beta}(a,b)$",
      ],
      deep: {
        intro: [
          "**Continuous-time martingales and the optional sampling theorem.** For right-continuous martingales with respect to a filtration satisfying the usual conditions, optional sampling, Doob's inequalities and convergence carry over; local martingales (martingales up to a localizing sequence of stopping times) are the natural class for stochastic integration, and the Doob-Meyer decomposition writes a submartingale as a martingale plus a predictable increasing process.",
          "**Martingale methods for random walks and branching.** The Kesten-Stigum theorem says the Galton-Watson martingale $Z_n/m^n$ converges in $L^1$ to a nondegenerate limit iff $E[\\xi\\log^+\\xi]<\\infty$; the Azuma-type bounds extend to Freedman's and Bernstein's inequalities with variance information; martingale central limit theorems give $\\frac{M_n}{\\sqrt n}\\Rightarrow N(0,\\sigma^2)$ under conditional-variance convergence.",
        ],
        key: [
          "**Doob-Meyer:** submartingale $=$ martingale $+$ predictable increasing process (continuous time).",
          "**Kesten-Stigum:** $Z_n/m^n$ converges in $L^1$ iff $E[\\xi\\log^+\\xi]<\\infty$.",
          "**Martingale CLT:** $M_n/\\sqrt n\\Rightarrow N(0,\\sigma^2)$ when $\\frac1n\\sum E[\\Delta M_k^2\\mid\\mathcal F_{k-1}]\\to\\sigma^2$.",
        ],
        example: [
          "**Galton-Watson.** Offspring $\\{0,2\\}$ with probability $\\frac14,\\frac34$: $m=1.5$, extinction probability $q=\\frac13$ (root of $q=\\frac14+\\frac34q^2$), $Z_n/1.5^n\\to W$ with $P(W=0)=\\frac13$.",
          "**Freedman.** For martingales with increments bounded by $1$ and predictable variance $\\le V$: $P(M_n\\ge t)\\le\\exp(-\\frac{t^2}{2(V+t/3)})$.",
          "**Quadratic variation.** For $S_n$, $\\langle S\\rangle_n=n$ and $S_n^2-\\langle S\\rangle_n$ is a martingale.",
        ],
        mistakes: [
          "Applying the Doob-Meyer decomposition without right-continuity and the usual conditions on the filtration.",
          "Using Azuma with the wrong normalization of $c_k$ (it needs a deterministic bound on each increment).",
          "Assuming a supercritical branching process survives with probability $1$: survival probability is $1-q<1$ whenever $P(\\xi=0)>0$.",
        ],
        formulas: [
          "$X=M+A$ (Doob-Meyer); $\\langle M\\rangle_n=\\sum E[\\Delta M_k^2\\mid\\mathcal F_{k-1}]$",
          "extinction: $q=\\sum_kP(\\xi=k)q^k$; $Z_n/m^n\\to W$",
          "Freedman: $P(M_n\\ge t)\\le\\exp(-\\frac{t^2}{2(V+ct/3)})$",
        ],
      },
      quiz: [
        mc("Basics", "A martingale satisfies", "$E[M_{n+1}\\mid\\mathcal F_n]=M_n$", ["$M_{n+1}=M_n$ always", "$E[M_{n+1}]=0$", "$M_{n+1}\\ge M_n$"], "A fair game."),
        mc("Basics", "A stopping time $T$ must satisfy", "$\\{T\\le n\\}\\in\\mathcal F_n$", ["$T$ is constant", "$T$ looks ahead", "$T=\\infty$"], "The decision uses only the past."),
        mc("Key ideas", "For a fair walk from $3$ with barriers $0$ and $10$, $P(\\text{hit }10\\text{ first})=$", "$0.3$", ["$0.5$", "$0.7$", "$0.03$"], "$\\frac iN$ by optional stopping."),
        mc("Key ideas", "The expected duration of that gambler's ruin is", "$21$", ["$10$", "$30$", "$7$"], "$i(N-i)=3\\cdot7$."),
        mc("Worked examples", "The expected time to see $HHH$ in fair tosses is", "$14$", ["$8$", "$6$", "$10$"], "$8+4+2$."),
        mc("Worked examples", "In Polya's urn starting with one ball of each colour the limit proportion is", "uniform on $[0,1]$", ["$\\frac12$ a.s.", "$0$", "Bernoulli"], "$\\mathrm{Beta}(1,1)$."),
        mc("Worked examples", "$X_n=\\prod\\xi_i$ with $\\xi_i\\in\\{0,2\\}$ equally likely converges", "to $0$ a.s. though $EX_n=1$", ["in $L^1$ to $1$", "to $2$", "not at all"], "Not uniformly integrable."),
        mc("Theory and proofs", "Optional stopping $E[M_T]=E[M_0]$ holds for", "bounded stopping times", ["all stopping times", "no stopping times", "only $T=\\infty$"], "Or with uniform integrability."),
        mc("Theory and proofs", "The martingale convergence theorem needs", "$\\sup_nE[M_n^+]<\\infty$", ["independence of increments", "boundedness of $T$", "$M_n\\ge1$"], "Proved by upcrossings."),
        mc("Theory and proofs", "Azuma-Hoeffding needs", "bounded martingale differences $|M_k-M_{k-1}|\\le c_k$", ["independent increments only", "$M_n\\to0$", "normality"], "Gives $2e^{-t^2/2\\sum c_k^2}$."),
        mc("Common mistakes", "For simple random walk and $T=$ first hit of $1$,", "$E[S_T]=1\\ne E[S_0]=0$ because UI fails", ["$E[S_T]=0$", "$T$ is not finite", "$S_T=0$"], "$E[T]=\\infty$."),
        mc("Common mistakes", "Doob's maximal inequality applies to", "nonnegative submartingales (e.g. $|M_n|$)", ["any process", "supermartingales only", "constant processes only"], "$\\lambda P(\\max\\ge\\lambda)\\le E[X_n]$."),
        mc("Common mistakes", "A.s. convergence of a martingale implies $L^1$ convergence", "only under uniform integrability", ["always", "never", "if $n$ is even"], "Closed martingales.", true),
        mc("Quick reference", "Wald's identity is", "$E[S_T]=E[T]E[X_1]$", ["$E[S_T]=E[T]+E[X_1]$", "$E[S_T]=0$", "$E[S_T]=T$"], "For integrable $T$."),
        mc("Quick reference", "The Doob decomposition writes a submartingale as", "a martingale plus a predictable increasing process", ["two martingales", "a product", "a constant"], "Compensator."),
      ],
    },
  );

  // ---- Figures: gambler's ruin paths between barriers; a product martingale with mean one but a.s. limit zero. ----
  const ruin = (() => {
    let inner = text(240, 14, "Gambler's ruin from 3 with barriers 0 and 10: P(win) = 3/10, E[T] = 21", label("fg-ta", "middle", 11));
    const ox = 50; const oy = 150; const sx = 14; const sy = 11;
    inner += line(ox, oy, ox + 30 * sx, oy, "fg-c") + line(ox, oy - 10 * sy, ox + 30 * sx, oy - 10 * sy, "fg-b") + text(ox - 6, oy + 4, "0", label("fg-tc", "end", 10)) + text(ox - 6, oy - 10 * sy + 4, "N = 10", label("fg-tb", "end", 10)) + text(ox - 6, oy - 3 * sy + 4, "3", label("fg-tm", "end", 10));
    const paths = [[3, 4, 3, 4, 5, 6, 5, 6, 7, 8, 9, 10], [3, 2, 3, 2, 1, 2, 1, 0], [3, 4, 5, 4, 3, 4, 3, 2, 3, 4, 5, 6, 7, 6, 7, 8, 7, 8, 9, 10, 9, 8, 9, 10]];
    ["fg-a", "fg-c", "fg-b"].forEach((cl, k) => { let d = ""; paths[k].forEach((v, i) => { d += `${i === 0 ? "M" : "L"}${FG.n(ox + i * sx)},${FG.n(oy - v * sy)} `; }); inner += path(d, cl); });
    inner += text(300, oy - 5 * sy, "martingale S_n:", label("fg-t", "start", 10)) + text(300, oy - 5 * sy + 14, "E[S_T] = 3 = 10 P(win)", label("fg-ta", "start", 10)) + text(300, oy - 5 * sy + 28, "S_n^2 - n: E[T] = 21", label("fg-tb", "start", 10));
    return FG.svg(inner, "Three sample paths of a fair random walk started at 3 between a lower barrier at 0 and an upper barrier at 10, one ending at 10, one at 0 and one longer path ending at 10, with the explanation that stopping the martingale gives probability 3 over 10 and the square of the walk minus n gives expected duration 21", { w: 480, h: 176 });
  })();
  const product = (() => {
    let inner = text(240, 14, "X_n = product of xi_i, xi_i in {0, 2}: E[X_n] = 1 but X_n -> 0 a.s.", label("fg-ta", "middle", 11));
    const ox = 60; const oy = 150; const sx = 50; const sy = 15;
    inner += line(ox, oy, ox + 7 * sx, oy, "fg-axis") + line(ox, oy, ox, 30, "fg-axis");
    const drop = (k, cl, end) => { let d = ""; for (let n = 0; n <= end; n += 1) { d += `${n === 0 ? "M" : "L"}${FG.n(ox + n * sx)},${FG.n(oy - Math.min(2 ** n, 8) * sy)} `; } d += `L${FG.n(ox + (end + 1) * sx)},${FG.n(oy)} L${FG.n(ox + 7 * sx)},${FG.n(oy)}`; inner += path(d, cl); };
    drop(0, "fg-a", 0); drop(1, "fg-c", 1); drop(2, "fg-b", 2); drop(3, "fg-axis", 3);
    inner += text(270, 44, "each path doubles until the first 0,", label("fg-t", "start", 10)) + text(270, 58, "then stays at 0 forever", label("fg-t", "start", 10)) + text(270, 78, "P(X_n = 2^n) = 2^-n, E[X_n] = 1", label("fg-ta", "start", 10)) + text(270, 98, "limit 0 a.s.: mean 1 is lost,", label("fg-tc", "start", 10)) + text(270, 112, "not uniformly integrable", label("fg-tc", "start", 10));
    inner += text(ox + 3.5 * sx, oy + 14, "time n", label("fg-tm", "middle", 10));
    return FG.svg(inner, "Four sample paths of a product martingale each doubling at every step until the first factor equal to zero and then staying at zero forever, with the note that the expectation stays one while the almost sure limit is zero so the martingale is not uniformly integrable", { w: 480, h: 176 });
  })();
  FIGURES["martingales-filtrations-optional-stopping-doob-inequalities-convergence-theorems-and-azuma-hoeffding"] = [
    { section: "Key ideas", caption: "Optional stopping turns hitting probabilities and times into algebra.", svg: ruin },
    { section: "Worked examples", caption: "A martingale can keep mean one while converging to zero: uniform integrability fails.", svg: product },
  ];
})();
