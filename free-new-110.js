// Free-response questions for guides added after the first library (batch 110: mathematics, graduate, analytic number theory).

(() => {
  Object.assign(FREE_RESPONSE, {
    "dirichlet-characters-l-functions-orthogonality-dirichlet-theorem-class-number-formula-and-primes-in-progressions": [
      fr(
        "(a) State the orthogonality relations for Dirichlet characters and prove the first. (b) Use them to isolate the primes $p\\equiv a\\pmod q$. (c) Why does Dirichlet's theorem reduce to $L(1,\\chi)\\ne0$?",
        "**(a)** $\\sum_{a\\bmod q}\\chi(a)=\\varphi(q)$ if $\\chi=\\chi_0$ and $0$ otherwise. Proof: for $\\chi\\ne\\chi_0$ pick $b$ with $\\chi(b)\\ne1$; multiplying the sum by $\\chi(b)$ permutes the terms, so $(\\chi(b)-1)\\sum\\chi(a)=0$.",
        "**(b)** $\\mathbf 1_{p\\equiv a}=\\frac1{\\varphi(q)}\\sum_\\chi\\overline{\\chi(a)}\\chi(p)$, so $\\sum_{p\\equiv a}p^{-s}=\\frac1{\\varphi(q)}\\sum_\\chi\\overline{\\chi(a)}\\sum_p\\chi(p)p^{-s}$.",
        "**(c)** The principal character gives a divergent term $\\sim\\frac1{\\varphi(q)}\\ln\\frac1{s-1}$ as $s\\to1^+$; for $\\chi\\ne\\chi_0$, $\\sum\\chi(p)p^{-s}=\\ln L(s,\\chi)+O(1)$ stays bounded exactly when $L(1,\\chi)\\ne0$.",
      ),
      fr(
        "(a) State the class number formula for an imaginary quadratic field. (b) Verify it for $\\mathbb Q(i)$ using $L(1,\\chi_{-4})$. (c) What is Chebyshev's bias for primes modulo $4$?",
        "**(a)** $h=\\frac{w\\sqrt{|D|}}{2\\pi}L(1,\\chi_D)$ where $w$ is the number of roots of unity.",
        "**(b)** $D=-4$, $w=4$, $L(1,\\chi_{-4})=1-\\frac13+\\frac15-\\dots=\\frac\\pi4$, so $h=\\frac{4\\cdot2}{2\\pi}\\cdot\\frac\\pi4=1$.",
        "**(c)** Both classes $1$ and $3$ have density $\\frac12$, but $\\pi(x;4,3)\\ge\\pi(x;4,1)$ for most $x$ (e.g. $13$ against $11$ up to $100$).",
      ),
    ],
    "sieve-methods-legendre-sieve-brun-sieve-selberg-upper-bound-large-sieve-and-the-parity-problem": [
      fr(
        "(a) State the Legendre sieve identity and use it to count integers up to $100$ coprime to $210$. (b) Explain why it fails for $z=\\sqrt x$. (c) How does Brun fix this?",
        "**(a)** $S(\\mathcal A,z)=\\sum_{d\\mid P(z)}\\mu(d)|\\mathcal A_d|$; for $x=100$: $100-117+45-6=22$, so $\\pi(100)=22+4-1=25$.",
        "**(b)** There are $2^{\\pi(z)}$ terms, each with an error up to $1$, which dwarfs the main term $x\\prod(1-\\frac1p)$.",
        "**(c)** Truncate the inclusion-exclusion at a bounded number of prime factors (Bonferroni inequalities), obtaining upper and lower bounds with only polynomial error terms.",
      ),
      fr(
        "(a) State Brun's theorem and what it does not show. (b) Explain the parity problem. (c) State what Chen's theorem proves about twin primes.",
        "**(a)** $\\sum(\\frac1p+\\frac1{p+2})$ over twin primes converges ($\\approx1.902$), so twin primes are sparse; it does not show they are finite.",
        "**(b)** The sieve input $|\\mathcal A_d|$ is the same for the set of integers with an even number of prime factors and for those with an odd number, so a sieve cannot detect primes (only almost primes).",
        "**(c)** There are infinitely many primes $p$ with $p+2$ prime or a product of two primes.",
      ),
    ],
    "modular-forms-eisenstein-series-the-discriminant-hecke-operators-ramanujan-tau-and-l-functions": [
      fr(
        "(a) State the dimension formula for $M_k(SL_2(\\mathbb Z))$ and use it to prove $E_4^2=E_8$. (b) Check the $q^2$ coefficients. (c) State the valence formula.",
        "**(a)** $\\dim M_k=\\lfloor\\frac k{12}\\rfloor+1$ unless $k\\equiv2\\pmod{12}$ (then one less). So $\\dim M_8=1$ and $E_4^2,E_8$ both have constant term $1$.",
        "**(b)** $E_4^2=1+480q+(2\\cdot2160+240^2)q^2=1+480q+61\\,920q^2$ and $E_8=1+480\\sum\\sigma_7(n)q^n$ gives $480\\cdot129=61\\,920$.",
        "**(c)** $\\operatorname{ord}_\\infty f+\\frac12\\operatorname{ord}_if+\\frac13\\operatorname{ord}_\\rho f+\\sum_{P}\\operatorname{ord}_Pf=\\frac k{12}$.",
      ),
      fr(
        "(a) Define the discriminant $\\Delta$ and its coefficients $\\tau(n)$. (b) Use Hecke multiplicativity to compute $\\tau(6)$ and $\\tau(4)$. (c) State Ramanujan's congruence mod $691$ and Deligne's bound.",
        "**(a)** $\\Delta=\\frac{E_4^3-E_6^2}{1728}=q\\prod(1-q^n)^{24}=\\sum\\tau(n)q^n$, the weight $12$ cusp form.",
        "**(b)** $\\tau(6)=\\tau(2)\\tau(3)=-24\\cdot252=-6048$ and $\\tau(4)=\\tau(2)^2-2^{11}=576-2048=-1472$.",
        "**(c)** $\\tau(n)\\equiv\\sigma_{11}(n)\\pmod{691}$ (e.g. $-24-2049=-3\\cdot691$); Deligne: $|\\tau(p)|\\le2p^{11/2}$.",
      ),
    ],
  });
})();
