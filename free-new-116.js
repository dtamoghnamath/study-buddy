// Free-response questions for guides added after the first library (batch 116: mathematics, research, arithmetic geometry).

(() => {
  Object.assign(FREE_RESPONSE, {
    "etale-cohomology-etale-topology-l-adic-cohomology-frobenius-lefschetz-trace-formula-and-kummer-theory": [
      fr(
        "(a) Count the points of $y^2=x^3+x$ over $\\mathbb F_5$ and find the Frobenius eigenvalues. (b) Predict $\\#E(\\mathbb F_{25})$. (c) Prove Hasse's bound.",
        "**(a)** $\\#E(\\mathbb F_5)=4$, so $a=2$ and the eigenvalues solve $T^2-2T+5=0$: $1\\pm2i$.",
        "**(b)** $\\#E(\\mathbb F_{25})=26-(\\alpha^2+\\beta^2)=26-(a^2-2\\cdot5)=32$.",
        "**(c)** $\\#E(\\mathbb F_q)=\\deg(1-F)$ and $\\deg(m-nF)=m^2-amn+qn^2\\ge0$ for all integers, so $a^2\\le4q$.",
      ),
      fr(
        "(a) Use the Kummer sequence to compute $H^1(C,\\mu_n)$ for a genus-$g$ curve. (b) State the Betti numbers and Euler characteristic of the quintic threefold. (c) Why is $\\ell\\ne p$ needed?",
        "**(a)** $H^1(C,\\mu_n)=\\mathrm{Pic}(C)[n]=J[n]\\cong(\\mathbb Z/n)^{2g}$ since $\\mathcal O^*(C)=k^*$ is $n$-divisible.",
        "**(b)** $1,0,1,204,1,0,1$ and $\\chi=-200$.",
        "**(c)** With $\\mathbb Z/p$ coefficients in characteristic $p$ Artin-Schreier covers make the cohomology huge and wrong; use $\\ell\\ne p$ or crystalline cohomology.",
      ),
    ],
    "the-weil-conjectures-zeta-functions-of-varieties-rationality-functional-equation-and-deligne-riemann-hypothesis": [
      fr(
        "(a) State the four Weil conjectures. (b) Write $Z(T)$ for $y^2=x^3+x$ over $\\mathbb F_5$ and its first coefficients. (c) Verify the functional equation.",
        "**(a)** Rationality, the functional equation, the Riemann hypothesis ($|\\alpha|=q^{i/2}$ on $H^i$), and $\\deg P_i=b_i$.",
        "**(b)** $Z=\\frac{1-2T+5T^2}{(1-T)(1-5T)}=1+4T+24T^2+124T^3+\\cdots$.",
        "**(c)** $P(\\frac1{qT})=\\frac{P(T)}{qT^2}$ and the denominator transforms the same way, so $Z(\\frac1{qT})=Z(T)$.",
      ),
      fr(
        "(a) Count the points of $\\mathrm{Gr}(2,4)$ over $\\mathbb F_q$. (b) State Weil's bound for Kloosterman sums with an example. (c) What does Deligne's theorem imply for $\\tau(p)$?",
        "**(a)** $1+q+2q^2+q^3+q^4$, from the six Schubert cells ($35$ for $q=2$).",
        "**(b)** $|\\mathrm{Kl}|\\le2\\sqrt p$; for $p=13$ the sum is $5.26\\le7.21$.",
        "**(c)** $|\\tau(p)|\\le2p^{11/2}$ (Ramanujan's conjecture).",
      ),
    ],
    "galois-representations-tate-modules-frobenius-elements-modularity-and-congruences-of-modular-forms": [
      fr(
        "(a) What are $\\mathrm{tr}$ and $\\det$ of $\\rho_{E,\\ell}(\\mathrm{Frob}_p)$? (b) Show $a_p\\equiv1+p\\bmod5$ for $11a1$. (c) State the modularity theorem.",
        "**(a)** $\\mathrm{tr}=a_p=p+1-\\#E(\\mathbb F_p)$ and $\\det=p$.",
        "**(b)** $E(\\mathbb Q)\\cong\\mathbb Z/5$ makes $\\bar\\rho_{E,5}$ reducible with trivial sub, so Frobenius has eigenvalues $1$ and $p$.",
        "**(c)** Every elliptic curve over $\\mathbb Q$ of conductor $N$ corresponds to a weight-$2$ newform of level $N$ with the same $L$-function.",
      ),
      fr(
        "(a) Explain how FLT follows from modularity and level lowering. (b) Verify $\\tau(2)\\equiv\\sigma_{11}(2)\\bmod691$. (c) Describe $a_p$ for $y^2=x^3+x$.",
        "**(a)** The Frey curve would be modular of level $2$ after level lowering, but $S_2(\\Gamma_0(2))=0$.",
        "**(b)** $\\tau(2)=-24\\equiv667$ and $\\sigma_{11}(2)=2049=2\\cdot691+667$.",
        "**(c)** $a_p=0$ for $p\\equiv3\\bmod4$, and for $p=x^2+y^2$ with $x$ odd $a_p=\\pm2x$ (e.g. $5\\mapsto2$, $13\\mapsto-6$).",
      ),
    ],
    "arakelov-theory-heights-arithmetic-intersection-neron-tate-height-faltings-height-and-the-mordell-conjecture": [
      fr(
        "(a) Count rationals of height at most $10$ and compare with Schanuel. (b) Compute $x(2P)$ for $P=(3,5)$ on $y^2=x^3-2$. (c) What is $\\hat h$ of a torsion point?",
        "**(a)** There are $128$ against $\\frac{12}{\\pi^2}\\cdot100=121.6$.",
        "**(b)** $\\lambda=\\frac{27}{10}$ and $x(2P)=\\frac{729}{100}-6=\\frac{129}{100}$.",
        "**(c)** $0$, since the heights of its multiples stay bounded.",
      ),
      fr(
        "(a) Compute the arithmetic degree of $\\mathbb Z[\\sqrt2]$. (b) State Faltings's theorem and why it is ineffective. (c) How are Szpiro and abc related?",
        "**(a)** The covolume is $2\\sqrt2=\\sqrt8$, so the degree is $-\\frac12\\log8=-1.04$.",
        "**(b)** A curve of genus $\\ge2$ over a number field has finitely many rational points; the proof gives no bound on their heights.",
        "**(c)** Szpiro's $|\\Delta|\\le CN^{6+\\varepsilon}$ is equivalent to abc via the Frey curve with $\\Delta\\approx(abc)^2$ and $N=\\mathrm{rad}(abc)$.",
      ),
    ],
    "perfectoid-spaces-tilting-fontaine-wintenberger-almost-purity-and-diamonds": [
      fr(
        "(a) Define a perfectoid field and its tilt. (b) Compute $v^\\flat(\\varepsilon-1)$ for $p=5$. (c) Show $O_K/p\\cong O_{K^\\flat}/t$.",
        "**(a)** A complete nondiscretely valued field of residue characteristic $p$ with Frobenius surjective on $O_K/p$; $K^\\flat=\\varprojlim_{x\\mapsto x^p}K$.",
        "**(b)** $\\frac p{p-1}=\\frac54$, from $v(\\zeta_{p^n}-1)=\\frac1{p^{n-1}(p-1)}$.",
        "**(c)** The first-coordinate projection $O_{K^\\flat}\\to O_K/p$ is surjective with kernel $tO_{K^\\flat}$ because $v^\\flat(x)\\ge1$ iff $x^\\sharp\\in pO_K$.",
      ),
      fr(
        "(a) State Fontaine-Wintenberger. (b) What is the kernel of $\\theta:A_{\\mathrm{inf}}\\to O_C$? (c) Why does perfection not change the etale site?",
        "**(a)** $G_{\\mathbb Q_p(\\zeta_{p^\\infty})}\\cong G_{\\mathbb F_p((t))}$ via the field of norms or tilting.",
        "**(b)** The ideal generated by $p-[p^\\flat]$.",
        "**(c)** Frobenius is a universal homeomorphism, so the etale sites of $A$ and its perfection agree.",
      ),
    ],
    "p-adic-hodge-theory-hodge-tate-decomposition-period-rings-crystalline-representations-and-filtered-phi-modules": [
      fr(
        "(a) State the Hodge-Tate decomposition and the weights of an elliptic curve. (b) For $11a1$ decide which of $p=2,3,5,19$ are ordinary. (c) Give the first $5$-adic digits of the unit root.",
        "**(a)** $H^n_{\\mathrm{et}}\\otimes\\mathbb C_p\\cong\\bigoplus H^{n-i}(X,\\Omega^i)\\otimes\\mathbb C_p(-i)$; weights $0,1$.",
        "**(b)** Ordinary iff $p\\nmid a_p$: $3$ and $5$ are ordinary; $2$ ($a_2=-2$) and $19$ ($a_{19}=0$) are supersingular.",
        "**(c)** $\\alpha=1+4\\cdot5+3\\cdot5^2+2\\cdot5^3+4\\cdot5^4+\\cdots$, a root of $T^2-T+5$.",
      ),
      fr(
        "(a) Define weak admissibility and check it for an ordinary curve. (b) Why is the Tate curve semistable but not crystalline? (c) State Mazur's inequality.",
        "**(a)** $t_H(D)=t_N(D)$ and $t_H(D')\\le t_N(D')$ for $\\varphi$-stable $D'$; the unit-root line needs $t_H=0$, i.e. the Hodge line differs from it.",
        "**(b)** Its monodromy operator is nonzero: $N\\varphi=p\\varphi N$ with $Ne_1=e_0$.",
        "**(c)** The Newton polygon lies above the Hodge polygon with the same endpoints, with equality for ordinary curves.",
      ),
    ],
  });
})();
