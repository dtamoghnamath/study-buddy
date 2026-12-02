// Built-in topics (Mathematics, graduate, Dynamical systems and ergodic theory, part 4): entropy.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "entropy-of-dynamical-systems-kolmogorov-sinai-and-topological-entropy-variational-principle-and-the-ornstein-isomorphism-theorem",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Entropy of Dynamical Systems: Kolmogorov-Sinai and Topological Entropy, the Variational Principle, Shannon-McMillan-Breiman and Ornstein's Theorem",
      keywords: ["kolmogorov sinai entropy", "topological entropy and bowen definition", "variational principle for entropy", "shannon mcmillan breiman theorem", "entropy of bernoulli shifts and markov chains", "ornstein isomorphism theorem", "subshift of finite type and golden mean shift", "rokhlin entropy formula and pesin formula", "entropy of the gauss map", "measure of maximal entropy and parry measure", "generating partition and kolmogorov sinai theorem", "shannon entropy of a partition", "entropy of toral automorphisms", "ledrappier young dimension formula"],
      intro: [
        "**Entropy** measures how fast a dynamical system generates information, or equivalently how fast the number of distinguishable orbit segments grows. For a probability space $(X,\\mu)$ with a measure-preserving map $T$ and a finite partition $\\mathcal P$, the **Shannon entropy** $H(\\mathcal P)=-\\sum\\mu(P_i)\\ln\\mu(P_i)$ measures the uncertainty of which piece a random point lies in, and the **Kolmogorov-Sinai entropy** $h_\\mu(T)=\\sup_{\\mathcal P}\\lim_n\\frac1nH(\\mathcal P\\vee T^{-1}\\mathcal P\\vee\\dots\\vee T^{-(n-1)}\\mathcal P)$ is the asymptotic information rate. It is an isomorphism invariant, introduced by Kolmogorov in 1958 to show that Bernoulli shifts with different entropies are not isomorphic.",
        "The **topological entropy** $h_{top}(T)$ of a continuous map of a compact metric space counts orbit segments distinguishable at scale $\\varepsilon$: $\\lim_{\\varepsilon\\to0}\\limsup\\frac1n\\ln r(n,\\varepsilon)$. The **variational principle** says $h_{top}=\\sup_\\mu h_\\mu$ over invariant measures, and the measure achieving the supremum (the measure of maximal entropy) is the most random one the system carries. For Anosov systems and subshifts of finite type it is unique and explicitly computable; for expanding maps and hyperbolic systems entropy equals the sum of positive Lyapunov exponents (Rokhlin, Pesin).",
        "This guide computes entropies of the standard examples: Bernoulli and Markov shifts ($0.918$ and $0.874$ bits), the golden mean shift ($\\ln\\varphi=0.4812$ with the Parry measure), the doubling map ($\\ln2$), the cat map ($0.9624$), the Gauss map ($\\frac{\\pi^2}{6\\ln2}=2.373$), and rotations ($0$), proves the generator theorem and the entropy of Bernoulli and Markov shifts, and states Ornstein's theorem that entropy is a complete invariant for Bernoulli shifts.",
      ],
      key: [
        "**Shannon entropy.** For probabilities $p_1,\\dots,p_k$: $H=-\\sum p_i\\ln p_i\\in[0,\\ln k]$, maximal for the uniform distribution. Examples (in bits, $\\log_2$): $H(\\frac12,\\frac12)=1$; $H(\\frac13,\\frac23)=0.9183$; $H(\\frac14,\\frac14,\\frac12)=1.5$; $H(\\frac12,\\frac18,\\frac18,\\frac18,\\frac18)=2$. Nats are $\\ln2=0.693$ times bits.",
        "**Kolmogorov-Sinai entropy.** $h_\\mu(T,\\mathcal P)=\\lim\\frac1nH(\\bigvee_{k<n}T^{-k}\\mathcal P)$ and $h_\\mu(T)=\\sup_{\\mathcal P}h_\\mu(T,\\mathcal P)$. If $\\mathcal P$ is a **generator** (the partitions $\\bigvee T^{-k}\\mathcal P$ generate the $\\sigma$-algebra) then $h_\\mu(T)=h_\\mu(T,\\mathcal P)$ (Kolmogorov-Sinai theorem), so one good partition suffices.",
        "**Bernoulli and Markov shifts.** The Bernoulli shift with probability vector $p$ has $h=-\\sum p_i\\ln p_i$. A stationary Markov chain with transition matrix $P$ and stationary vector $\\pi$ has $h=-\\sum_i\\pi_i\\sum_jP_{ij}\\ln P_{ij}$. For $P=\\begin{pmatrix}\\frac12&\\frac12\\\\\\frac14&\\frac34\\end{pmatrix}$, $\\pi=(\\frac13,\\frac23)$: $h=0.6059$ nats $=0.874$ bits, less than the $1$ bit of the fair coin because the chain is predictable.",
        "**Standard values.** Irrational rotation: $h=0$. Doubling map $x\\mapsto2x$ and tent map: $\\ln2$ (so is logistic $r=4$); $x\\mapsto3x\\bmod1$: $\\ln3$. Cat map: $\\ln\\frac{3+\\sqrt5}2=0.9624$. Gauss map $G(x)=\\{\\frac1x\\}$ with its invariant measure: $\\frac{\\pi^2}{6\\ln2}=2.373$ nats, twice Levy's constant exponent $\\frac{\\pi^2}{12\\ln2}=1.187$. Smale horseshoe: $\\ln2$.",
        "**Rokhlin and Pesin formulas.** For an expanding map with an absolutely continuous invariant measure, $h_\\mu=\\int\\ln|T'|\\,d\\mu$ (Rokhlin); for the Gauss map this is $\\int-2\\ln x\\,\\frac{dx}{\\ln2(1+x)}=\\frac{\\pi^2}{6\\ln2}$. For smooth systems preserving a smooth measure, $h_\\mu=\\int\\sum_{\\lambda_i>0}\\lambda_i\\,d\\mu$ (Pesin): for the cat map the sum is the single exponent $0.9624$.",
        "**Topological entropy of subshifts of finite type.** For a $0$-$1$ transition matrix $M$ the shift has $h_{top}=\\ln\\rho(M)$, $\\rho$ the Perron eigenvalue. The golden mean shift (no two consecutive $1$s), $M=\\begin{pmatrix}1&1\\\\1&0\\end{pmatrix}$, has $\\rho=\\varphi=1.618$ and $F_{n+2}$ admissible words of length $n$ ($2,3,5,8,13,21,\\dots$): $\\frac1{10}\\ln144=0.497\\to\\ln\\varphi=0.4812$.",
        "**Variational principle and maximal entropy.** $h_{top}(T)=\\sup_\\mu h_\\mu(T)$. For a mixing SFT the maximizer is unique, the **Parry measure**: the Markov chain with $P_{ij}=\\frac{M_{ij}v_j}{\\rho v_i}$ ($v$ the right Perron vector). For the golden mean shift: $P(0\\to0)=\\frac1\\varphi=0.618$, $P(0\\to1)=\\frac1{\\varphi^2}=0.382$, $P(1\\to0)=1$, with entropy exactly $\\ln\\varphi$.",
        "**Shannon-McMillan-Breiman.** For ergodic $T$ and finite partition $\\mathcal P$, $-\\frac1n\\ln\\mu(\\mathcal P^n(x))\\to h_\\mu(T,\\mathcal P)$ for a.e. $x$: typical $n$-orbit segments have probability $e^{-nh}$ and there are about $e^{nh}$ of them. For the Bernoulli $(\\frac13,\\frac23)$ shift and $n=20$ there are $2^{20\\cdot0.9183}=3.4\\times10^5$ typical words out of $2^{20}=1.05\\times10^6$.",
        "**Ornstein's theorem.** Two Bernoulli shifts are measure-theoretically isomorphic **if and only if** they have the same entropy. So the Bernoulli shifts with probability vectors $(\\frac14,\\frac14,\\frac14,\\frac14)$ and $(\\frac12,\\frac18,\\frac18,\\frac18,\\frac18)$ (both $2$ bits) are isomorphic although they have different numbers of symbols, while $(\\frac12,\\frac12)$ and $(\\frac14,\\frac14,\\frac14,\\frac14)$ are not. Mixing Markov chains, the cat map and geodesic flows on negatively curved surfaces are all Bernoulli.",
      ],
      theory: [
        "**Properties of Shannon entropy.** $H(\\mathcal P\\vee\\mathcal Q)\\le H(\\mathcal P)+H(\\mathcal Q)$ with equality iff independent; conditional entropy $H(\\mathcal P|\\mathcal Q)=H(\\mathcal P\\vee\\mathcal Q)-H(\\mathcal Q)$ is decreasing in $\\mathcal Q$; and $H(\\mathcal P)\\le\\ln|\\mathcal P|$. Subadditivity of $a_n=H(\\bigvee_{k<n}T^{-k}\\mathcal P)$ (invariance of $\\mu$ gives $a_{m+n}\\le a_m+a_n$) makes $\\frac{a_n}n$ converge (Fekete), and it also gives $h(T,\\mathcal P)=\\lim H(\\mathcal P|\\bigvee_{k=1}^nT^{-k}\\mathcal P)$.",
        "**The Kolmogorov-Sinai theorem.** If $\\mathcal P$ is a generator, $h_\\mu(T)=h_\\mu(T,\\mathcal P)$: any finer partition $\\mathcal Q$ is approximated (in the Rokhlin metric) by partitions measurable with respect to $\\bigvee_{|k|\\le N}T^{k}\\mathcal P$, and $h(T,\\mathcal Q)\\le h(T,\\mathcal P)+H(\\mathcal Q|\\bigvee_{|k|\\le N}T^k\\mathcal P)$, whose last term can be made as small as needed. For the doubling map the partition into halves is a generator (binary digits determine the point).",
        "**Rotations and finite entropy bounds.** For an irrational rotation, $\\mathcal P^n$ has at most $kn$ pieces for a partition into $k$ intervals (each iterate adds at most $k$ new endpoints), so $H(\\mathcal P^n)\\le\\ln(kn)$ and $h=0$. More generally any system with subexponential complexity has zero entropy; zero-entropy systems are the \"deterministic\" ones (Pinsker), whereas $K$-systems have completely positive entropy: every nontrivial partition has $h(T,\\mathcal P)>0$.",
        "**Topological entropy via spanning sets.** For the metric $d_n(x,y)=\\max_{k<n}d(T^kx,T^ky)$ let $r(n,\\varepsilon)$ be the minimal cardinality of an $(n,\\varepsilon)$-spanning set. Then $h_{top}=\\lim_{\\varepsilon\\to0}\\limsup_n\\frac1n\\ln r(n,\\varepsilon)$ (Bowen, Dinaburg). Conjugate systems have equal $h_{top}$; $h_{top}(T^m)=mh_{top}(T)$; for the full shift on $k$ symbols it is $\\ln k$; for a continuous map of an interval, $h_{top}>0$ iff there is a periodic point whose period is not a power of $2$ (Misiurewicz-Szlenk, Sharkovskii).",
        "**Proof idea of the variational principle.** The inequality $h_\\mu\\le h_{top}$ follows by comparing a partition's cylinder measures with spanning sets (Misiurewicz). For the reverse, choose $\\varepsilon$-separated sets $E_n$ of maximal size, place equal masses on them, average over $k<n$ and take a weak-$*$ limit $\\mu$ which is invariant; a combinatorial lemma shows $h_\\mu\\ge\\limsup\\frac1n\\ln|E_n|$ up to $\\varepsilon$-errors. For expansive systems the supremum is attained.",
        "**Entropy and dimension.** For a hyperbolic system the dimension of an invariant measure splits into its unstable and stable parts: $\\dim\\mu=\\frac{h}{\\lambda_u}+\\frac{h}{|\\lambda_s|}$ for a conformal horseshoe (Young, Ledrappier-Young). For the horseshoe with expansion $3$ and contraction $\\frac13$ and the measure of maximal entropy $h=\\ln2$: $\\dim=\\frac{\\ln2}{\\ln3}+\\frac{\\ln2}{\\ln3}=1.262$, the Hausdorff dimension of the invariant set ✓.",
      ],
      proofs: [
        "**Bernoulli shift entropy.** Let $\\mathcal P$ be the partition into the symbols of the Bernoulli $(p_i)$ shift. The cylinder partition $\\mathcal P^n=\\bigvee_{k<n}T^{-k}\\mathcal P$ has $\\mu(\\text{cylinder }i_0\\dots i_{n-1})=\\prod p_{i_k}$, so $H(\\mathcal P^n)=-\\sum\\prod p_{i_k}\\ln\\prod p_{i_k}=nH(\\mathcal P)$ and $h(T,\\mathcal P)=H(\\mathcal P)=-\\sum p_i\\ln p_i$. $\\mathcal P$ is a generator, so $h_\\mu(T)=H(\\mathcal P)$ ✓. Fair coin: $\\ln2$; $(\\frac13,\\frac23)$: $\\frac13\\ln3+\\frac23\\ln\\frac32=0.6365$ nats $=0.9183$ bits ✓; $(\\frac14,\\frac14,\\frac12)$: $\\frac12\\ln4+\\frac12\\ln2=1.0397$ nats $=1.5$ bits ✓.",
        "**Entropy of a Markov shift.** For a stationary Markov chain, $H(\\mathcal P^n)=H(\\mathcal P)+(n-1)H(\\mathcal P|T^{-1}\\mathcal P)$ because each new symbol is conditioned only on the previous one, so $h=\\sum_i\\pi_iH(P_{i\\cdot})=-\\sum_{i,j}\\pi_iP_{ij}\\ln P_{ij}$. For $P=\\begin{pmatrix}.5&.5\\\\.25&.75\\end{pmatrix}$, $\\pi=(\\frac13,\\frac23)$ (solving $\\pi P=\\pi$: $\\frac12\\pi_1+\\frac14\\pi_2=\\pi_1$): row entropies $\\ln2=0.6931$ and $-\\frac14\\ln\\frac14-\\frac34\\ln\\frac34=0.5623$, so $h=\\frac13(0.6931)+\\frac23(0.5623)=0.6059$ nats $=0.874$ bits ✓ (less than $\\ln2$).",
        "**Golden mean shift and the Parry measure.** Admissible words of length $n$ (no $11$) satisfy $w_n=w_{n-1}+w_{n-2}$ with $w_1=2$, $w_2=3$: Fibonacci $F_{n+2}$, so $h_{top}=\\lim\\frac1n\\ln F_{n+2}=\\ln\\varphi=0.4812$ (check $n=10$: $\\frac{\\ln144}{10}=0.497$; $n=100$: $0.4828$, converging like $\\frac{0.158}n$). The Perron vector of $\\begin{pmatrix}1&1\\\\1&0\\end{pmatrix}$ is $v=(\\varphi,1)$ and $P_{ij}=\\frac{M_{ij}v_j}{\\varphi v_i}$ gives $P_{00}=\\frac{\\varphi}{\\varphi\\cdot\\varphi}=\\frac1\\varphi=0.618$, $P_{01}=\\frac{1}{\\varphi^2}=0.382$, $P_{10}=\\frac{\\varphi}{\\varphi\\cdot1}=1$ ✓. The stationary vector is $\\pi=(\\frac{\\varphi^2}{1+\\varphi^2},\\frac1{1+\\varphi^2})=(0.724,0.276)$ and $h=\\pi_0(-0.618\\ln0.618-0.382\\ln0.382)=0.724\\cdot0.6648=0.4812=\\ln\\varphi$ ✓: the Parry measure attains the topological entropy.",
        "**Rokhlin formula for the Gauss map.** $h_\\nu(G)=\\int\\ln|G'|\\,d\\nu$ with $|G'(x)|=\\frac1{x^2}$ and $d\\nu=\\frac{dx}{\\ln2\\,(1+x)}$: $h=\\frac{-2}{\\ln2}\\int_0^1\\frac{\\ln x}{1+x}dx$. Since $\\int_0^1\\frac{\\ln x}{1+x}dx=-\\frac{\\pi^2}{12}$, $h=\\frac{2}{\\ln2}\\cdot\\frac{\\pi^2}{12}=\\frac{\\pi^2}{6\\ln2}=2.3731$ nats ✓. It equals twice the exponent $\\frac{\\pi^2}{12\\ln2}=1.1866$ in Levy's theorem $\\frac1n\\ln q_n\\to\\frac{\\pi^2}{12\\ln2}$ because the Lyapunov exponent of $G$ is $2\\times$ the denominators' growth rate ✓. Digits are as informative as about $3.4$ bits each: a typical real's first $n$ continued fraction digits specify it to precision $e^{-2.37n}$.",
        "**Cat map entropy.** A Markov partition $\\mathcal P$ of the torus into rectangles (Adler-Weiss) is a generator and turns the cat map into a mixing SFT whose transition matrix has Perron eigenvalue $\\lambda=\\frac{3+\\sqrt5}2$, so $h_{top}=\\ln\\lambda$. Equivalently, by the periodic point count $\\#\\mathrm{Fix}(A^n)=L_{2n}-2$: $\\frac1n\\ln(L_{2n}-2)\\to\\ln\\lambda$ ($n=10$: $\\frac{\\ln15125}{10}=0.9624$). Since $A$ preserves Lebesgue measure and has exponents $\\pm\\ln\\lambda$, Pesin gives $h_{Leb}=\\ln\\lambda=0.9624$ too: Lebesgue measure is the measure of maximal entropy, and the system is isomorphic (Ornstein) to the Bernoulli shift with entropy $0.9624$ nats $=1.388$ bits.",
        "**Irrational rotations have zero entropy.** Let $\\mathcal P=\\{[0,\\frac12),[\\frac12,1)\\}$. The partition $\\bigvee_{k<n}R^{-k}\\mathcal P$ is cut by the $2n$ points $R^{-k}\\{0,\\frac12\\}$, so it has at most $2n$ cells and $H\\le\\ln2n$. Therefore $\\frac1nH\\le\\frac{\\ln2n}n\\to0$ and $h(R,\\mathcal P)=0$. The cut points $0,\\frac12$ have dense orbits, so $\\mathcal P$ is a generator and $h_\\mu(R)=0$ ✓. Numerically, a rotation orbit of length $n$ has only about $2n$ distinct length-$n$ binary itineraries, versus $2^n$ for the doubling map.",
      ],
      example: [
        "**Data compression.** Shannon's source coding theorem is the SMB theorem in disguise: a stationary ergodic source with entropy rate $h$ bits per symbol can be compressed to about $h$ bits per symbol and no further. Text with $h\\approx1.0$-$1.5$ bits per character compresses by a factor of $5$-$8$; a Markov model with $h=0.874$ bits compresses a $1$-bit-per-symbol stream by about $13\\%$.",
        "**Weather and predictability.** The KS entropy bounds how fast forecasts lose information: an atmospheric model with positive exponents $\\lambda_i$ has $h=\\sum\\lambda_i^+$ nats per unit time, so the information in the measured initial conditions is used up at that rate and every extra day of useful forecast costs a fixed factor in the precision of the initial data.",
        "**Statistical physics and thermodynamics.** Boltzmann entropy, Gibbs entropy and KS entropy are linked: the thermodynamic pressure of an SFT or Anosov system is $P(\\phi)=\\sup_\\mu(h_\\mu+\\int\\phi\\,d\\mu)$ (the variational principle for pressure), the exact analog of $F=\\min(E-TS)$; equilibrium states of lattice systems are the measures achieving the sup, and phase transitions are non-uniqueness of the maximizer.",
      ],
      mistakes: [
        "Using $\\log_2$ and $\\ln$ interchangeably: entropy values differ by the factor $\\ln2=0.693$ ($1$ bit $=0.693$ nats); always state the unit.",
        "Believing positive entropy means every orbit is complicated: $h_\\mu$ is a property of a measure; topological entropy can be positive while the physically relevant measure has zero entropy (e.g. a system with a horseshoe and an attracting fixed point).",
        "Believing equal entropy gives isomorphism for all systems: Ornstein's theorem is specific to Bernoulli systems; in general entropy is only an invariant, and there are $K$-systems that are not Bernoulli (Ornstein-Shields) and systems of equal entropy that are not isomorphic.",
        "Computing the entropy of a Markov chain as the entropy of its stationary distribution: the entropy rate averages the conditional entropies of the rows; for the example above $H(\\pi)=0.6365$ nats exceeds the rate $0.6059$.",
        "Assuming the generator partition can be arbitrary: the Kolmogorov-Sinai theorem needs a generator; a coarse partition (for instance the trivial partition, which gives $h(T,\\mathcal P)=0$ for every system) may give $h(T,\\mathcal P)<h_\\mu(T)$.",
      ],
      formulas: [
        "$H(p)=-\\sum p_i\\ln p_i$; $h_\\mu(T)=\\sup_{\\mathcal P}\\lim\\frac1nH(\\bigvee_{k<n}T^{-k}\\mathcal P)$; Bernoulli $h=H(p)$; Markov $h=-\\sum\\pi_iP_{ij}\\ln P_{ij}$",
        "SFT: $h_{top}=\\ln\\rho(M)$; golden mean $\\ln\\varphi=0.4812$; Parry $P_{ij}=\\frac{M_{ij}v_j}{\\rho v_i}$; variational principle $h_{top}=\\sup_\\mu h_\\mu$",
        "Rokhlin $h=\\int\\ln|T'|\\,d\\mu$; Pesin $h=\\int\\sum\\lambda_i^+d\\mu$; Gauss map $\\frac{\\pi^2}{6\\ln2}=2.373$; cat map $\\ln\\frac{3+\\sqrt5}2=0.9624$; doubling $\\ln2$",
        "SMB: $-\\frac1n\\ln\\mu(\\mathcal P^n(x))\\to h$; Ornstein: Bernoulli shifts isomorphic iff equal entropy; horseshoe dimension $\\frac h{\\lambda_u}+\\frac h{|\\lambda_s|}$",
      ],
      deep: {
        intro: [
          "**Ornstein theory, finitely determined processes and the K versus Bernoulli question.** Ornstein proved (1970) that entropy is a complete invariant for Bernoulli shifts and that a process is isomorphic to a Bernoulli shift iff it is **finitely determined** (a process is finitely determined if every nearby process with nearby entropy is $\\bar d$-close). Mixing Markov chains, Anosov diffeomorphisms with smooth measures (Ornstein-Weiss), geodesic flows of negative curvature, and hard-ball gases are Bernoulli. Ornstein-Shields built $K$-automorphisms that are not Bernoulli, and Kolmogorov's question of whether $K$ implies Bernoulli was settled in the negative.",
          "**Entropy theory beyond $\\mathbb Z$-actions.** For amenable groups the Ornstein-Weiss theorem extends the isomorphism theory, and the Lindenstrauss pointwise ergodic theorem gives SMB; for **sofic groups** Lewis Bowen defined entropy and proved that Bernoulli shifts over free groups $F_2$ with $(\\frac12,\\frac12)$ and $(\\frac13,\\frac13,\\frac13)$ are not isomorphic (sofic entropy, 2010), resolving the Ornstein-Weiss question for non-amenable groups. Positive entropy also controls rigidity: Katok's entropy conjecture and the Margulis-Ratner measure rigidity results use entropy to force an invariant measure to be algebraic.",
        ],
        key: [
          "**Finitely determined.** The class of processes isomorphic to Bernoulli shifts.",
          "**K not Bernoulli.** Ornstein-Shields: complete positive entropy does not imply Bernoulli.",
          "**Sofic entropy.** Bowen: Bernoulli shifts over $F_2$ with different base entropies are not isomorphic.",
        ],
        example: [
          "**Hard spheres.** Sinai's billiard (hard disks on a torus) is Bernoulli (Ornstein-Weiss) with entropy equal to the sum of positive Lyapunov exponents; its entropy rate is of order one nat per mean free time $\\frac\\ell v$, which is the microscopic origin of irreversibility and of the decay of memory in a gas.",
          "**Counting periodic orbits.** For a mixing Anosov system with $h_{top}=h$ the number of periodic points of period dividing $n$ is $\\sim e^{nh}$, and the number of prime periodic orbits of period $\\le n$ is $\\sim\\frac{e^{nh}}{nh}$ (Bowen, Margulis), a dynamical prime number theorem. For the cat map ($h=0.9624$): $\\#\\mathrm{Fix}(A^{10})=L_{20}-2=15125$ against $e^{9.624}=15127$.",
          "**Zero entropy but complex.** The Thue-Morse substitution subshift ($0\\to01$, $1\\to10$) has zero topological entropy, with only between $3n$ and $\\frac{10n}3$ words of length $n$, yet is not periodic or quasi-periodic: complexity classes beyond entropy (word complexity, slow entropy) distinguish zero-entropy systems.",
        ],
        mistakes: [
          "Assuming $K$ implies Bernoulli: it does not (Ornstein-Shields); nor does mixing plus positive entropy.",
          "Reading entropy as speed of mixing: entropy is the information rate, mixing speed (decay of correlations) is controlled by the spectral gap; a system can have large entropy and slow correlation decay.",
          "Using the Parry measure for non-mixing SFTs: uniqueness of the maximal measure needs irreducibility (the adjacency matrix must be irreducible, and aperiodic for mixing).",
        ],
        formulas: [
          "mixing SFT and Anosov: $\\#\\mathrm{Fix}(f^n)\\sim e^{nh}$, prime orbits of period $\\le n$: $\\sim\\frac{e^{nh}}{nh}$",
          "pressure: $P(\\phi)=\\sup_\\mu(h_\\mu+\\int\\phi\\,d\\mu)$; equilibrium states; Thue-Morse complexity $p(n)\\le4n$",
          "Bowen's sofic entropy: $F_2$ Bernoulli shifts $B(\\frac12,\\frac12)\\not\\cong B(\\frac13,\\frac13,\\frac13)$",
        ],
      },
      quiz: [
        mc("Basics", "The Shannon entropy of a fair coin is", "$1$ bit ($\\ln2$ nats)", ["$0$", "$2$ bits", "$\\frac12$ bit"], "Maximum for two outcomes."),
        mc("Basics", "An irrational rotation has entropy", "$0$", ["$\\ln2$", "$1$", "$\\infty$"], "Complexity grows only linearly."),
        mc("Key ideas", "The entropy of a Bernoulli shift with probabilities $p_i$ is", "$-\\sum p_i\\ln p_i$", ["$\\sum p_i^2$", "$\\max p_i$", "$\\ln k$ always"], "$H(\\mathcal P^n)=nH(\\mathcal P)$."),
        mc("Key ideas", "The variational principle states", "$h_{top}=\\sup_\\mu h_\\mu$", ["$h_{top}=h_\\mu$ for all $\\mu$", "$h_{top}=0$", "$h_\\mu=\\int\\phi\\,d\\mu$"], "Topological entropy is the largest metric entropy."),
        mc("Worked examples", "The entropy of the doubling map is", "$\\ln2$", ["$0$", "$\\ln4$", "$1$ nat"], "Two preimages, slope $2$."),
        mc("Worked examples", "The topological entropy of the golden mean shift is", "$\\ln\\frac{1+\\sqrt5}2\\approx0.481$", ["$\\ln2$", "$0$", "$\\ln3$"], "Words counted by Fibonacci numbers."),
        mc("Worked examples", "The Gauss map has KS entropy", "$\\frac{\\pi^2}{6\\ln2}\\approx2.37$", ["$\\ln2$", "$0$", "$\\pi$"], "Rokhlin's formula $\\int\\ln|G'|d\\nu$."),
        mc("Theory and proofs", "The Kolmogorov-Sinai theorem says entropy can be computed from", "a generating partition", ["any partition", "a single orbit", "the Lyapunov exponents only"], "Generators suffice."),
        mc("Theory and proofs", "Shannon-McMillan-Breiman says typical $n$-segments have probability about", "$e^{-nh}$", ["$e^{nh}$", "$\\frac1n$", "$2^{-n}$ always"], "Hence $e^{nh}$ typical segments."),
        mc("Theory and proofs", "Ornstein's theorem says Bernoulli shifts are isomorphic iff they have", "the same entropy", ["the same number of symbols", "the same Lyapunov exponent", "the same period"], "Entropy is a complete invariant."),
        mc("Common mistakes", "A Markov chain's entropy equals the entropy of its stationary distribution", "false: it is the average of the row entropies", ["true", "true if the chain is reversible", "true for two states"], "$0.6059<0.6365$ nats in the example.", true),
        mc("Common mistakes", "Equal entropy implies isomorphism for every system", "false: only for Bernoulli shifts (and systems isomorphic to them)", ["true", "true for mixing systems", "true for flows"], "Entropy is an invariant, complete only in Ornstein theory."),
        mc("Common mistakes", "Entropy values in bits and nats are the same number", "false: $1$ bit $=\\ln2\\approx0.693$ nats", ["true", "true for $\\ln$ base $e$", "true up to rounding"], "Name the unit."),
        mc("Quick reference", "Entropy of the cat map is", "$\\ln\\frac{3+\\sqrt5}2\\approx0.962$", ["$\\ln2$", "$0$", "$1.5$"], "Log of the expanding eigenvalue."),
        mc("Quick reference", "For a subshift of finite type $h_{top}=$", "$\\ln\\rho(M)$ for the Perron eigenvalue", ["$\\operatorname{tr}M$", "$\\det M$", "$\\ln k$"], "Growth of admissible words."),
      ],
    },
  );

  // ---- Figures: the binary entropy function; the golden mean shift automaton with the Parry measure. ----
  const binary = (() => {
    const x0 = 56; const x1 = 296; const y1 = 148; const y0 = 30;
    const X = (p) => x0 + (x1 - x0) * p; const Y = (h) => y1 - h * (y1 - y0);
    let inner = text(240, 14, "Entropy of a two-symbol source, H(p) in bits", label("fg-ta", "middle", 11));
    inner += line(x0, y1, x1, y1, "fg-axis") + line(x0, y1, x0, y0 - 4, "fg-axis");
    let d = "";
    for (let k = 1; k < 100; k += 1) { const p = k / 100; const h = -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p)); d += (k === 1 ? "M" : "L") + X(p).toFixed(1) + " " + Y(h).toFixed(1) + " "; }
    inner += path(d, "fg-a");
    const h13 = -(1 / 3 * Math.log2(1 / 3) + 2 / 3 * Math.log2(2 / 3));
    inner += circle(X(0.5), Y(1), 4, "fg-fill-b") + circle(X(1 / 3), Y(h13), 4, "fg-fill-c");
    inner += line(X(1 / 3), Y(h13), X(1 / 3), y1, "fg-axis", true) + line(X(0.5), Y(1), X(0.5), y1, "fg-axis", true);
    inner += text(X(0.5), Y(1) - 8, "fair coin: 1 bit", label("fg-tb", "middle", 10)) + text(X(1 / 3) - 6, Y(h13) + 18, "(1/3, 2/3): 0.918", label("fg-tc", "end", 10));
    inner += text(x0, y1 + 14, "0", label("fg-tm", "middle", 10)) + text(x1, y1 + 14, "1", label("fg-tm", "middle", 10)) + text(X(0.5), y1 + 14, "p", label("fg-tm", "middle", 10));
    inner += text(x0 - 6, Y(1) + 4, "1", label("fg-tm", "end", 10)) + text(x0 - 6, y1 + 4, "0", label("fg-tm", "end", 10));
    inner += text(314, 62, "H = -p log2 p - q log2 q", label("fg-tm", "start", 10));
    inner += text(314, 84, "Markov example: 0.874 bits", label("fg-ta", "start", 11)) + text(314, 100, "below 1 bit: predictable", label("fg-tm", "start", 10));
    inner += text(314, 124, "Gauss map: 3.42 bits/digit", label("fg-tc", "start", 11));
    return FG.svg(inner, "The binary entropy curve rising from zero at probability zero to a maximum of one bit at probability one half and falling back to zero, with markers at one half and one third", { w: 480, h: 176 });
  })();
  const golden = (() => {
    let inner = text(240, 14, "Golden mean shift (no two 1s in a row) with its measure of maximal entropy", label("fg-ta", "middle", 11));
    const ax = 110; const bx = 250; const cy = 96;
    inner += circle(ax, cy, 24, "fg-a") + circle(bx, cy, 24, "fg-b");
    inner += text(ax, cy + 5, "0", label("fg-ta", "middle", 14)) + text(bx, cy + 5, "1", label("fg-tb", "middle", 14));
    inner += arrow(ax + 24, cy - 8, bx - 24, cy - 8, "fg-c") + arrow(bx - 24, cy + 12, ax + 24, cy + 12, "fg-c");
    inner += text((ax + bx) / 2, cy - 14, "0.382", label("fg-tc", "middle", 11)) + text((ax + bx) / 2, cy + 28, "1", label("fg-tc", "middle", 11));
    inner += path("M" + (ax - 14) + " " + (cy - 21) + " C " + (ax - 40) + " " + (cy - 70) + " " + (ax + 10) + " " + (cy - 70) + " " + (ax + 10) + " " + (cy - 23), "fg-a");
    inner += text(ax - 6, cy - 62, "0.618", label("fg-ta", "middle", 11));
    inner += text(314, 46, "words of length n:", label("fg-tm", "start", 11)) + text(314, 64, "2, 3, 5, 8, 13, 21, ...", label("fg-ta", "start", 11)) + text(314, 82, "(Fibonacci F(n+2))", label("fg-tm", "start", 10));
    inner += text(314, 106, "entropy = ln 1.618 = 0.4812", label("fg-tb", "start", 11));
    inner += text(314, 122, "stationary: (0.724, 0.276)", label("fg-tm", "start", 10));
    inner += text(240, 160, "Transition probabilities P(i to j) = M(ij) v(j) / (rho v(i)), v = (1.618, 1)", label("fg-tm", "middle", 10));
    return FG.svg(inner, "Two circles labelled zero and one joined by arrows, an arrow from zero to one with probability zero point three eight two, an arrow from one back to zero with probability one, and a self loop at zero with probability zero point six one eight, next to the Fibonacci word counts", { w: 480, h: 176 });
  })();
  FIGURES["entropy-of-dynamical-systems-kolmogorov-sinai-and-topological-entropy-variational-principle-and-the-ornstein-isomorphism-theorem"] = [
    { section: "Key ideas", caption: "Shannon entropy of a two-symbol source: largest for the fair coin, smaller for biased sources.", svg: binary },
    { section: "Worked examples", caption: "The golden mean shift and its Parry measure, which attains the topological entropy ln(1.618).", svg: golden },
  ];
})();
