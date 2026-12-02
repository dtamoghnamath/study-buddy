// Built-in topics (Mathematics, graduate, Analytic number theory, part 2): sieve methods.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "sieve-methods-legendre-sieve-brun-sieve-selberg-upper-bound-large-sieve-and-the-parity-problem",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Sieve Methods: The Legendre Sieve, Brun's Sieve, Selberg's Upper Bound, the Large Sieve and the Parity Problem",
      keywords: ["sieve methods in number theory", "sieve of eratosthenes legendre inclusion exclusion", "brun sieve and convergence of twin prime reciprocals", "selberg sieve upper bound", "large sieve inequality", "twin prime constant and hardy littlewood conjecture", "parity problem in sieve theory", "chen theorem p plus two almost prime", "goldbach conjecture representation count", "brun titchmarsh inequality", "fundamental lemma of sieve theory", "sifting dimension and sifting limit", "bombieri vinogradov theorem and level of distribution", "almost primes and sieve of dimension one"],
      intro: [
        "A **sieve** counts integers in a set $\\mathcal A$ that avoid all residue classes $0\\pmod p$ for primes $p<z$: the sifted set has size $S(\\mathcal A,z)=\\#\\{a\\in\\mathcal A:\\gcd(a,P(z))=1\\}$ with $P(z)=\\prod_{p<z}p$. The **Legendre sieve** writes this exactly by inclusion-exclusion, $S=\\sum_{d\\mid P(z)}\\mu(d)|\\mathcal A_d|$, but the error terms add up to $2^{\\pi(z)}$ and the exact formula is useless for $z$ near $\\sqrt x$. Modern sieves (Brun, Selberg, the large sieve) trade the exact identity for **upper and lower bounds** with manageable errors.",
        "Sieves prove that primes and almost primes are plentiful in many sets: Brun showed the sum of reciprocals of twin primes converges, Selberg's sieve gives sharp upper bounds (e.g. $\\pi(x;q,a)\\le\\frac{2x}{\\varphi(q)\\ln(x/q)}$ in the Brun-Titchmarsh inequality), and Chen showed $p+2$ is a prime or a product of two primes for infinitely many primes $p$. The **parity problem** shows sieves cannot by themselves distinguish numbers with an even number of prime factors from those with an odd number, which is why twin primes and Goldbach's conjecture remain out of reach.",
        "This guide proves Legendre's identity and checks it numerically, shows why its error terms blow up, derives Brun's and Selberg's bounds in the model case, states the large sieve inequality and its arithmetic applications, and explains the parity barrier and the Hardy-Littlewood predictions that data support.",
      ],
      key: [
        "**Eratosthenes-Legendre.** For $\\mathcal A=\\{1,\\dots,x\\}$: $S(\\mathcal A,z)=\\sum_{d\\mid P(z)}\\mu(d)\\lfloor\\frac xd\\rfloor$ and $\\pi(x)=S(\\mathcal A,\\sqrt x)+\\pi(\\sqrt x)-1$. For $x=100$, $z=10$ (primes $2,3,5,7$): $22$ integers in $[1,100]$ are coprime to $210$ (including $1$), so $\\pi(100)=22+4-1=25$ ✓.",
        "**Density heuristics.** If $|\\mathcal A_d|=\\frac{\\omega(d)}dX+r_d$ then $S(\\mathcal A,z)\\approx X\\prod_{p<z}(1-\\frac{\\omega(p)}p)$. For primes $\\omega(p)=1$ and Mertens' theorem gives $\\prod_{p<z}(1-\\frac1p)\\sim\\frac{e^{-\\gamma}}{\\ln z}$ with $e^{-\\gamma}=0.5615$; at $z=\\sqrt x$ this predicts $\\frac{2e^{-\\gamma}x}{\\ln x}=1.123\\frac x{\\ln x}$ sifted numbers, but the truth is $\\frac x{\\ln x}$. The discrepancy factor $2e^{-\\gamma}$ is the Buchstab correction: $S(x,x^{1/u})\\sim\\omega(u)\\frac{ux}{\\ln x}$ with $\\omega(2)=\\frac12$, while $\\omega(u)\\to e^{-\\gamma}$ only as $u\\to\\infty$",
        "**Why Legendre fails.** The error is $\\sum_{d\\mid P(z)}|r_d|\\le2^{\\pi(z)}$ while the main term is $\\frac x{\\ln z}$. For $z\\approx\\ln x$ this is fine; for $z=x^{1/2}$ it is astronomically larger than $x$. Brun's idea: truncate the inclusion-exclusion at an even or odd depth (Bonferroni inequalities) to get upper and lower bounds with only $z^{O(1)}$ error terms, valid for $z=x^{c/\\ln\\ln x}$.",
        "**Brun's theorem.** The sum of reciprocals of twin primes $\\sum(\\frac1p+\\frac1{p+2})=(\\frac13+\\frac15)+(\\frac15+\\frac17)+(\\frac1{11}+\\frac1{13})+\\dots=1.9021605831\\ldots$ (Brun's constant) converges, since the number of twin primes up to $x$ is $O(\\frac x{\\ln^2x}\\ln\\ln^2x)$ by Brun's upper bound sieve. (For all primes the reciprocal sum diverges.) Hence the twin primes, if infinite, are a thin set.",
        "**Twin prime constant and prediction.** The Hardy-Littlewood conjecture states $\\pi_2(x)\\sim2C_2\\int_2^x\\frac{dt}{\\ln^2t}$ with $C_2=\\prod_{p>2}(1-\\frac1{(p-1)^2})=0.66016$. For $x=10^4$ the integral prediction is $214$ while the actual count of twin prime pairs below $10^4$ is $205$; the crude $\\frac{2C_2x}{\\ln^2x}$ gives only $156$ (the integral's lower-order terms matter).",
        "**Selberg's sieve.** Choose real weights $\\lambda_d$ with $\\lambda_1=1$ supported on $d\\le D$ and $d\\mid P(z)$, and use $S(\\mathcal A,z)\\le\\sum_{n\\in\\mathcal A}(\\sum_{d\\mid n}\\lambda_d)^2$. Minimizing the resulting quadratic form gives $S(\\mathcal A,z)\\le\\frac X{G(D)}+\\text{error}$ with $G(D)=\\sum_{d\\le D,\\,d\\mid P(z)}\\mu^2(d)\\prod_{p\\mid d}\\frac{\\omega(p)}{p-\\omega(p)}$. In the model case $\\omega\\equiv1$, $G(D)=\\sum_{d\\le D}\\frac{\\mu^2(d)}{\\varphi(d)}\\ge\\ln D$, so $S\\lesssim\\frac X{\\ln D}$. This yields Brun-Titchmarsh: $\\pi(x+y)-\\pi(x)\\le\\frac{2y}{\\ln y}$ and $\\pi(x;q,a)\\le\\frac{2x}{\\varphi(q)\\ln(x/q)}$",
        "**Large sieve inequality.** For any complex $a_n$ supported on $(M,M+N]$: $\\sum_{q\\le Q}\\sum_{a\\ (q)}^*\\Big|\\sum a_ne(\\frac{an}q)\\Big|^2\\le(N+Q^2)\\sum|a_n|^2$ (Montgomery-Vaughan constant $N+Q^2$). Taking the $a_n$ as the indicator of a set that avoids $\\omega(p)$ residue classes mod each prime $p\\le Q$ gives $|\\mathcal A|\\le\\frac{N+Q^2}{L}$ with $L=\\sum_{q\\le Q}\\mu^2(q)\\prod_{p\\mid q}\\frac{\\omega(p)}{p-\\omega(p)}$: for primes, $|\\mathcal A|\\le\\frac{N+Q^2}{\\ln Q}$ (so at most $\\ll\\frac N{\\ln N}$ primes up to $N$).",
        "**Parity problem.** Let $\\lambda(n)=(-1)^{\\Omega(n)}$ be Liouville's function. A sieve using only the information about $|\\mathcal A_d|$ cannot distinguish the set of $n\\le x$ with $\\lambda(n)=1$ from one with $\\lambda(n)=-1$, so it cannot give a nontrivial lower bound for primes: the sifting limit is $\\beta=2$ in dimension $1$, meaning one can only prove the existence of integers with at most $r$ prime factors for some $r\\ge2$. Hence Chen's $p+2=P_2$ is the best form of the twin prime conjecture via sieves.",
        "**Chen's theorem and Goldbach.** Every large even $N$ is $p+P_2$ (a prime plus a prime or a semiprime), and there are infinitely many primes $p$ with $p+2=P_2$. For comparison, $100=3+97=11+89=17+83=29+71=41+59=47+53$ has $6$ unordered representations ($12$ ordered). The Hardy-Littlewood conjecture $r(N)\\sim2C_2\\prod_{p\\mid N,\\,p>2}\\frac{p-1}{p-2}\\int_2^{N-2}\\frac{dt}{\\ln t\\,\\ln(N-t)}$ predicts $14.2$ ordered representations of $100$ (singular series $1.760$ since only $5$ divides $100$ among odd primes), against the true $12$",
      ],
      theory: [
        "**Inclusion-exclusion and the Legendre identity.** For squarefree $d\\mid P(z)$ let $\\mathcal A_d=\\{a\\in\\mathcal A:d\\mid a\\}$. The indicator of $\\gcd(a,P(z))=1$ is $\\sum_{d\\mid\\gcd(a,P(z))}\\mu(d)$ (since $\\sum_{d\\mid m}\\mu(d)=[m=1]$), and summing over $a$ gives $S=\\sum_{d\\mid P(z)}\\mu(d)|\\mathcal A_d|$. Writing $|\\mathcal A_d|=\\frac{\\omega(d)}dX+r_d$ splits main term $X\\prod_{p<z}(1-\\frac{\\omega(p)}p)$ and remainder $\\sum\\mu(d)r_d$ with $2^{\\pi(z)}$ terms each $|r_d|\\le\\omega(d)$.",
        "**Bonferroni and Brun's pure sieve.** Truncating the inclusion-exclusion sum to $d$ with at most $2k+1$ prime factors gives an upper bound and at most $2k$ a lower bound (Bonferroni inequalities); the error is at most $\\sum_{j\\le2k+1}\\binom{\\pi(z)}j\\le\\pi(z)^{2k+1}$ instead of $2^{\\pi(z)}$. Taking the depth $k\\asymp\\ln\\ln x$ balances the loss in the main term against this remainder and gives $S(x,z)\\sim x\\prod_{p<z}(1-\\frac1p)$ for $z=x^{1/(c\\ln\\ln x)}$; Brun's full sieve extends the range of useful upper bounds to $z=x^{\\varepsilon}$",
        "**Selberg's quadratic form.** The quantity $\\sum_{n\\in\\mathcal A}(\\sum_{d\\mid n}\\lambda_d)^2$ equals $X\\sum_{d_1,d_2}\\lambda_{d_1}\\lambda_{d_2}\\frac{\\omega([d_1,d_2])}{[d_1,d_2]}+\\sum_d\\Lambda_dr_d$. Diagonalizing the quadratic form (an exercise in completing squares over divisors) shows the minimum under $\\lambda_1=1$ is $\\frac1{G(D)}$, and the remainder is bounded by $\\sum_{d\\le D^2}3^{\\nu(d)}|r_d|$. The method is flexible (it works for arbitrary sets $\\mathcal A$) and gives the right order of magnitude, within a factor $2$ of the truth for the primes",
        "**Large sieve via duality.** The inequality is equivalent by duality to $\\sum_n|\\sum_\\alpha b_\\alpha e(\\alpha n)|^2\\le(N+\\delta^{-1})\\sum|b_\\alpha|^2$ for points $\\alpha=\\frac aq$ that are $\\delta$-spaced ($\\delta=Q^{-2}$). The proof uses Gallagher's Sobolev-type inequality $|S(\\alpha)|^2\\le\\delta^{-1}\\int_{\\alpha-\\delta/2}^{\\alpha+\\delta/2}|S|^2+\\frac12\\int_{\\alpha-\\delta/2}^{\\alpha+\\delta/2}|SS'|$. The arithmetic form follows because a set missing $\\omega(p)$ classes mod $p$ has large Fourier coefficients at fractions with denominator $p$ only in a controlled way",
        "**Bombieri-Vinogradov from the large sieve.** The large sieve in multiplicative form, $\\sum_{q\\le Q}\\frac q{\\varphi(q)}\\sum_\\chi^*|\\sum a_n\\chi(n)|^2\\le(N+Q^2)\\sum|a_n|^2$, controls character sums on average over moduli. Combined with Vaughan's identity to decompose $\\Lambda(n)$ into Type I and Type II sums, it gives equidistribution of primes in progressions to moduli $q\\le x^{1/2-\\varepsilon}$ on average: the **level of distribution** $\\frac12$, which is what sieve arguments (Chen, Bombieri-Friedlander-Iwaniec) need.",
        "**The parity barrier.** Consider the two sets $\\mathcal A^+=\\{n\\le x:\\lambda(n)=1\\}$ and $\\mathcal A^-=\\{n:\\lambda(n)=-1\\}$. Both have asymptotically the same densities $|\\mathcal A_d^\\pm|=\\frac x{2d}(1+o(1))$ for every $d$ (Liouville's function has mean zero in progressions), so the sieve input is identical, yet $\\mathcal A^+$ contains no primes. Any sieve argument that uses only that input cannot prove primes exist in $\\mathcal A$; one needs extra information (bilinear forms, Type II sums as in Vinogradov's three primes theorem or Friedlander-Iwaniec's $a^2+b^4$).",
      ],
      proofs: [
        "**Legendre count for $x=100$.** The primes below $10$ are $2,3,5,7$ with $P=210$. By inclusion-exclusion $S=\\sum_{d\\mid210}\\mu(d)\\lfloor\\frac{100}d\\rfloor=100-(50+33+20+14)+(16+10+7+6+4+2)-(3+2+1+0)+0=100-117+45-6=22$ ✓ (the pairs are $d=6,10,14,15,21,35$ with floors $16,10,7,6,4,2$; the triples $30,42,70,105$ with $3,2,1,0$; and $210$ with $0$). Then $\\pi(100)=S+\\pi(10)-1=22+4-1=25$ ✓. The main-term prediction is $100\\prod(1-\\frac1p)=100\\cdot\\frac12\\cdot\\frac23\\cdot\\frac45\\cdot\\frac67=22.9$, with remainder $-0.9$.",
        "**Why the exact sieve is hopeless at $z=\\sqrt x$.** For $x=10^6$, $z=1000$: $\\pi(z)=168$ primes, $2^{168}\\approx3.7\\times10^{50}$ terms in the Legendre sum, each with an error up to $1$: the remainder bound is $10^{50}\\gg x$. The main term is $x\\prod_{p<1000}(1-\\frac1p)\\approx\\frac{e^{-\\gamma}x}{\\ln1000}=81\\,300$, against the true $78\\,498-168+1=78\\,331$ sifted integers: the heuristic is within $4\\%$ but cannot be proved by this route.",
        "**Mertens and the factor $2e^{-\\gamma}$.** $\\prod_{p<z}(1-\\frac1p)\\sim\\frac{e^{-\\gamma}}{\\ln z}$ with $e^{-\\gamma}=0.56146$. Sifting $[1,x]$ by $p<\\sqrt x$ would naively predict $\\frac{0.56146\\,x}{\\frac12\\ln x}=1.1229\\frac x{\\ln x}$ survivors, but the truth is $\\frac x{\\ln x}$ (the survivors are $1$ and the primes in $[\\sqrt x,x]$). The ratio $2e^{-\\gamma}=1.1229$ is the Buchstab correction: $S(x,x^{1/u})\\sim\\omega(u)\\frac{ux}{\\ln x}$ with $\\omega(2)=\\frac12$ (not $e^{-\\gamma}$), and $\\omega(u)\\to e^{-\\gamma}$ only as $u\\to\\infty$ ($\\omega(3)=\\frac{1+\\ln2}3=0.564$, and the oscillation around $e^{-\\gamma}$ dies out quickly). At $x=10^6$ the naive count is $81\\,276$ against the true $78\\,331$ (ratio $1.038$, closer to $1$ than $1.123$ because of lower-order terms)",
        "**Twin primes: data against Hardy-Littlewood.** There are $205$ twin prime pairs $(p,p+2)$ below $10^4$ and $1224$ below $10^5$. The conjectural integral $2C_2\\int_2^x\\frac{dt}{\\ln^2t}$ gives $214$ and $1249$; the ratio actual/predicted is $0.957$ and $0.980$, approaching $1$ as $x$ grows. The Brun bound is $\\pi_2(x)\\ll\\frac x{\\ln^2x}$ with an implicit constant; the Selberg sieve gives $\\pi_2(x)\\le8C_2\\frac x{\\ln^2x}(1+o(1))$, four times the conjectured constant $2C_2$.",
        "**Goldbach counts.** The unordered representations of $100$ as a sum of two primes number $6$ ($3+97$, $11+89$, $17+83$, $29+71$, $41+59$, $47+53$), i.e. $12$ ordered. The singular series for $N=100=2^2\\cdot5^2$ is $2C_2\\frac{5-1}{5-2}=1.760$, and with the crude main term $\\frac N{\\ln^2N}=4.72$ the prediction is $8.3$ ordered representations, too low; using the integral $\\int_2^{N-2}\\frac{dt}{\\ln t\\,\\ln(N-t)}=8.04$ gives $1.760\\cdot8.04=14.2$, closer to the truth $12$ (the error shrinks as $N$ grows)",
        "**Sifting limit and parity: a numerical illustration.** Among $n\\le100$ the number with an even number of prime factors (with multiplicity), $\\lambda(n)=+1$, is $49$ and with an odd number $\\lambda(n)=-1$ is $51$ (including $1$ in the first class), but all $25$ primes lie in the second class. A sieve that sees only the counts $|\\mathcal A_d|$ (nearly identical $\\frac{50}d$ for both classes) cannot tell the classes apart, which is why Chen stops at $P_2$: a product of two primes is in the same parity class as the number $1$.",
      ],
      example: [
        "**Cryptography and primality.** Sieves generate primes quickly (Eratosthenes up to $10^9$ in seconds; segmented and wheel sieves in practice) and the Brun-Titchmarsh inequality bounds primes in short intervals, which is used to prove that random prime generation (picking a random $n$ and testing) succeeds in $O(\\ln n)$ trials; the Bertrand-type bounds follow from sieve upper bounds.",
        "**Analytic number theory.** Chen's theorem, Zhang's bounded gaps between primes ($\\liminf(p_{n+1}-p_n)<7\\times10^7$, now $\\le246$ by Maynard-Tao using a multidimensional Selberg sieve) and the Green-Tao theorem on arithmetic progressions in primes all rest on sieve weights and the large sieve; the parity barrier is overcome only by special structure.",
        "**Combinatorics and computer science.** The large sieve is used for counting integer points on varieties avoiding many residue classes and gives bounds on the Galois groups of random polynomials; the Selberg sieve underlies bounds for the number of values of polynomials that are almost primes, used in pseudorandom number analysis and in expander constructions (affine sieve of Bourgain-Gamburd-Sarnak).",
      ],
      mistakes: [
        "Using exact inclusion-exclusion over all squarefree $d\\mid P(z)$ for large $z$: the number of terms is $2^{\\pi(z)}$ and the rounding errors swamp the answer; one needs a truncated (Brun) or optimized (Selberg) sieve.",
        "Expecting the sieve to prove the twin prime conjecture or Goldbach: the parity problem blocks lower bounds for primes; sieves give upper bounds (Brun, Selberg) and almost-prime results ($P_2$), not primes.",
        "Applying the density heuristic $X\\prod(1-\\frac{\\omega(p)}p)$ with $z=\\sqrt x$ and reading it as a theorem: it is off by the factor $2e^{-\\gamma}\\approx1.12$ for the primes, and its error terms are not controlled.",
        "Confusing Brun's theorem (twin prime reciprocals converge) with a statement that twin primes are finite: convergence only shows that they are sparse, as the squares' reciprocals also converge.",
        "Forgetting the dimension: a sieve of dimension $\\kappa$ (here $\\omega(p)\\approx\\kappa$) has a sifting limit $\\beta_\\kappa$ (e.g. $2$ for $\\kappa=1$, about $4.27$ for $\\kappa=2$), which says how far $z$ can be pushed relative to the level of distribution $D$ ($z=D^{1/\\beta}$).",
      ],
      formulas: [
        "$S(\\mathcal A,z)=\\sum_{d\\mid P(z)}\\mu(d)|\\mathcal A_d|$; $|\\mathcal A_d|=\\frac{\\omega(d)}dX+r_d$; $\\prod_{p<z}(1-\\frac1p)\\sim\\frac{e^{-\\gamma}}{\\ln z}$",
        "Brun: $\\sum_{\\text{twins}}\\frac1p<\\infty$ ($B=1.90216$); Hardy-Littlewood: $\\pi_2(x)\\sim2C_2\\int_2^x\\frac{dt}{\\ln^2t}$, $C_2=0.66016$",
        "Selberg: $S\\le\\frac X{G(D)}+\\sum_{d\\le D^2}3^{\\nu(d)}|r_d|$; Brun-Titchmarsh: $\\pi(x;q,a)\\le\\frac{2x}{\\varphi(q)\\ln(x/q)}$",
        "large sieve: $\\sum_{q\\le Q}\\sum^*_{a\\ (q)}|\\sum a_ne(\\frac{an}q)|^2\\le(N+Q^2)\\sum|a_n|^2$; sifting limit $\\beta=2$ for $\\kappa=1$",
      ],
      deep: {
        intro: [
          "**Maynard-Tao and bounded gaps.** Goldston-Pintz-Yildirim used a Selberg-type weight $\\Lambda(n)$ sifted over admissible tuples to show $\\liminf\\frac{p_{n+1}-p_n}{\\ln p_n}=0$; Zhang proved bounded gaps by improving the level of distribution for smooth moduli above $\\frac12$; Maynard and Tao introduced a multidimensional sieve $\\sum_{n\\sim x}(\\sum_i\\mathbf 1_{\\text{prime}}(n+h_i)-1)\\,w_n$ with $w_n=(\\sum\\lambda_{d_1,\\dots,d_k})^2$, getting at least two primes among $k\\approx50$ shifts and $\\liminf(p_{n+1}-p_n)\\le600$ (then $246$ with Polymath8).",
          "**Beyond parity: bilinear sums, Type I/II information and the Friedlander-Iwaniec result.** Parity is broken by adding bilinear (Type II) information: Vinogradov's three primes theorem, Heath-Brown's primes represented by $x^3+2y^3$, and Friedlander-Iwaniec's $\\#\\{p=a^2+b^4\\}\\sim C\\frac{x^{3/4}}{\\ln x}$ use asymptotic sieve with bilinear forms to detect actual primes. The Bombieri asymptotic sieve formalizes this: with sufficient control on $\\sum\\lambda(n)\\mathbf 1_{\\mathcal A}$ one gets asymptotics for $P_r$ counts.",
        ],
        key: [
          "**Maynard-Tao.** Multidimensional Selberg sieve shows infinitely many bounded gaps (now $\\le246$).",
          "**Bilinear information.** Type II sums break parity (Friedlander-Iwaniec $a^2+b^4$).",
          "**Bombieri asymptotic sieve.** Asymptotics for almost primes given parity-type cancellation.",
        ],
        example: [
          "**Twin prime sieve limit.** For $\\kappa=2$ sifting (twin primes) with level of distribution $\\frac12$ the best provable results are $p(p+2)=P_k$ with $k=3$ (Chen gets the stronger $p+2=P_2$ by extra weighting).",
          "**Admissible tuples.** The tuple $(0,2,6,8,12)$ is admissible (it avoids a full residue system mod every prime): mod $5$ it covers $0,2,1,3,2$, i.e. four classes, so some shift can have five simultaneous primes ($5,7,11,13,17$ works with offsets $0,2,6,8,12$) ✓.",
          "**GPY threshold.** The Elliott-Halberstam conjecture (level $1$) would give bounded gaps $\\le16$ with the GPY method (and $12$ with Maynard-Tao); the proven level $\\frac12$ gives $\\le246$ after Polymath optimization.",
        ],
        mistakes: [
          "Using a tuple that is not admissible: if it covers every residue class mod some prime $p$ then one of the shifts is always divisible by $p$ and the tuple can't consist of primes (except for small ones).",
          "Equating the level of distribution with the strongest known result for all moduli: Bombieri-Vinogradov is on average over $q$, not for each $q$ (that would need GRH).",
          "Assuming the parity problem is a theorem about all methods: it is a limitation of sieves with only linear information about $|\\mathcal A_d|$, overcome by bilinear methods.",
        ],
        formulas: [
          "$\\liminf(p_{n+1}-p_n)\\le246$ (Polymath8b); admissible $k$-tuple: $\\#\\{h_i\\bmod p\\}<p$ for every $p$",
          "level of distribution: $\\theta=\\frac12$ (Bombieri-Vinogradov), $\\theta=1$ (Elliott-Halberstam conjecture)",
          "Friedlander-Iwaniec: $\\#\\{p\\le x:p=a^2+b^4\\}\\sim C\\frac{x^{3/4}}{\\ln x}$",
        ],
      },
      quiz: [
        mc("Basics", "A sieve counts integers that avoid", "residue classes modulo small primes", ["all primes", "squares", "multiples of $n$"], "Sifting by $p<z$."),
        mc("Basics", "Legendre's sieve is an application of", "inclusion-exclusion with the Mobius function", ["Fermat's little theorem", "Chebyshev's bound", "Dirichlet's theorem"], "$\\sum_{d\\mid n}\\mu(d)=[n=1]$."),
        mc("Key ideas", "The Legendre count of integers $\\le100$ coprime to $210$ is", "$22$", ["$25$", "$21$", "$28$"], "Then $\\pi(100)=22+4-1=25$."),
        mc("Key ideas", "Brun's theorem says the sum of twin prime reciprocals", "converges (to about $1.902$)", ["diverges", "equals $\\frac\\pi4$", "is $0$"], "Twin primes are sparse."),
        mc("Worked examples", "The number of twin prime pairs below $10^4$ is", "$205$ (Hardy-Littlewood predicts about $214$)", ["$1224$", "$25$", "$10^4$"], "Data support the conjecture."),
        mc("Worked examples", "The number of ways to write $100$ as an unordered sum of two primes is", "$6$", ["$2$", "$12$", "$25$"], "$3+97$, $11+89$, $17+83$, $29+71$, $41+59$, $47+53$."),
        mc("Worked examples", "$2e^{-\\gamma}\\approx$", "$1.123$, the overcount of the naive sieve heuristic for primes", ["$0.5$", "$2$", "$\\pi$"], "Mertens' product."),
        mc("Theory and proofs", "Legendre's exact sieve fails at $z=\\sqrt x$ because", "the error terms number $2^{\\pi(z)}$", ["$\\mu(d)=0$", "$z$ is not an integer", "it is only valid for twin primes"], "Remainder dwarfs the main term."),
        mc("Theory and proofs", "The parity problem says sieves cannot", "distinguish integers with an even number of prime factors from an odd number", ["count squares", "bound primes above", "handle $n>100$"], "Sieve input is identical."),
        mc("Theory and proofs", "The large sieve inequality has constant", "$N+Q^2$", ["$N\\cdot Q$", "$N-Q$", "$\\ln N$"], "Montgomery-Vaughan."),
        mc("Common mistakes", "Brun's theorem implies that there are finitely many twin primes", "false: convergence only shows they are sparse", ["true", "true only for $p>10^6$", "equivalent to RH"], "Squares are also reciprocally summable.", true),
        mc("Common mistakes", "Sieves can prove that infinitely many primes $p$ have $p+2$ prime", "no: they give $p+2=P_2$ (Chen), parity blocks the rest", ["yes (Brun)", "yes (Selberg)", "yes by the large sieve"], "Best known."),
        mc("Common mistakes", "A tuple $(0,2,4)$ cannot consist of three primes (beyond the first) because", "it is not admissible: it covers all classes mod $3$", ["$4$ is not prime", "$2$ is even", "it has odd length"], "One of $n,n+2,n+4$ is divisible by $3$."),
        mc("Quick reference", "Brun-Titchmarsh gives $\\pi(x;q,a)\\le$", "$\\frac{2x}{\\varphi(q)\\ln(x/q)}$", ["$\\frac x{q}$", "$\\frac{x}{\\ln x}$", "$\\varphi(q)\\ln x$"], "Selberg sieve."),
        mc("Quick reference", "Bombieri-Vinogradov has level of distribution", "$\\frac12$ (average over moduli $q\\le x^{1/2-\\varepsilon}$)", ["$1$", "$\\frac14$", "$0$"], "Elliott-Halberstam is $1$."),
      ],
    },
  );

  // ---- Figures: Eratosthenes grid up to 100 with survivors after sifting by 2, 3, 5, 7; twin-prime counts against the prediction. ----
  const grid = (() => {
    let inner = text(240, 14, "Sifting 1..100 by 2, 3, 5, 7 leaves 22 numbers (1 and 21 primes > 7)", label("fg-ta", "middle", 11));
    const ox = 30; const oy = 32; const cell = 16;
    for (let n = 1; n <= 100; n += 1) {
      const col = (n - 1) % 20; const row = Math.floor((n - 1) / 20);
      const sifted = n === 1 || (n % 2 !== 0 && n % 3 !== 0 && n % 5 !== 0 && n % 7 !== 0);
      const prime = (() => { if (n < 2) return false; for (let q = 2; q * q <= n; q += 1) if (n % q === 0) return false; return true; })();
      const x = ox + col * cell; const y = oy + row * 24;
      inner += rect(x, y, cell - 2, 20, sifted ? "fg-fill-a" : "fg-fill-d") + text(x + (cell - 2) / 2, y + 14, String(n), label(sifted ? "fg-ta" : "fg-tm", "middle", n > 9 ? 7 : 8));
    }
    inner += text(ox, 168, "blue = coprime to 210 (22 numbers); pi(100) = 22 + 4 - 1 = 25", label("fg-tm", "start", 8));
    return FG.svg(inner, "A grid of the integers from one to one hundred in five rows of twenty, with the twenty two numbers coprime to two hundred ten highlighted, namely one and the primes larger than seven up to ninety seven", { w: 480, h: 176 });
  })();
  const twin = (() => {
    let inner = text(240, 14, "Twin prime pairs up to x: actual versus Hardy-Littlewood", label("fg-ta", "middle", 11));
    const ox = 60; const oy = 140; const bw = 46;
    inner += line(ox - 8, oy, ox + 8 * bw, oy, "fg-axis");
    const rows = [["x = 10^4", 205, 214], ["x = 10^5", 1224, 1249]];
    rows.forEach((r, i) => {
      const x = ox + i * 3 * bw; const sc = i === 0 ? 0.42 : 0.0705;
      inner += rect(x, oy - r[1] * sc, bw - 6, r[1] * sc, "fg-fill-a") + rect(x + bw - 4, oy - r[2] * sc, bw - 6, r[2] * sc, "fg-fill-c");
      inner += text(x + bw - 4, oy + 14, r[0], label("fg-tm", "middle", 10)) + text(x + (bw - 6) / 2, oy - r[1] * sc - 5, String(r[1]), label("fg-ta", "middle", 10)) + text(x + bw + (bw - 6) / 2 - 4, oy - r[2] * sc - 5, String(r[2]), label("fg-tc", "middle", 10));
    });
    inner += text(300, 56, "blue: actual pairs", label("fg-ta", "start", 10)) + text(300, 72, "green: Hardy-Littlewood", label("fg-tc", "start", 10)) + text(300, 92, "ratio actual / predicted:", label("fg-t", "start", 10)) + text(300, 106, "0.957, then 0.980", label("fg-tb", "start", 10)) + text(300, 124, "(bars drawn to separate scales)", label("fg-tm", "start", 9));
    return FG.svg(inner, "Two pairs of bars comparing the actual number of twin prime pairs below ten thousand and one hundred thousand with the Hardy Littlewood prediction, two hundred five against two hundred fourteen and one thousand two hundred twenty four against one thousand two hundred forty nine", { w: 480, h: 176 });
  })();
  FIGURES["sieve-methods-legendre-sieve-brun-sieve-selberg-upper-bound-large-sieve-and-the-parity-problem"] = [
    { section: "Key ideas", caption: "Sifting by 2, 3, 5, 7 keeps 22 numbers up to 100; adding back the 4 sifting primes and removing 1 counts the 25 primes.", svg: grid },
    { section: "Worked examples", caption: "The Hardy-Littlewood twin prime count matches the data increasingly well.", svg: twin },
  ];
})();
