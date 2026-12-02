// Free-response questions for guides added after the first library (batch 104: mathematics, graduate, Algebraic number theory).

(() => {
  Object.assign(FREE_RESPONSE, {
    "number-fields-and-rings-of-integers-algebraic-integers-discriminant-dedekind-domains-and-splitting-of-primes": [
      fr(
        "(a) Give the ring of integers and discriminant of $\\mathbb Q(\\sqrt{-5})$ and $\\mathbb Q(\\sqrt5)$. (b) Factor $(2)$, $(3)$ and $(1+\\sqrt{-5})$ in $\\mathbb Z[\\sqrt{-5}]$ and explain why $6$ has two factorizations. (c) How do $2,3,5,7,11$ behave in $\\mathbb Q(\\sqrt{-5})$?",
        "**(a)** $\\mathbb Z[\\sqrt{-5}]$ with $D=-20$ ($d=-5\\equiv3\\pmod4$); $\\mathbb Z[\\frac{1+\\sqrt5}2]$ with $D=5$.",
        "**(b)** $(2)=\\mathfrak p^2$ with $\\mathfrak p=(2,1+\\sqrt{-5})$; $(3)=\\mathfrak q\\bar{\\mathfrak q}$; $(1+\\sqrt{-5})=\\mathfrak p\\mathfrak q$, $(1-\\sqrt{-5})=\\mathfrak p\\bar{\\mathfrak q}$. So $(6)=\\mathfrak p^2\\mathfrak q\\bar{\\mathfrak q}$ either way: the element factorizations regroup the same prime ideals.",
        "**(c)** $2$, $5$ ramify ($\\mid D$); $3$ and $7$ split ($-5$ is a square mod $3$ and mod $7$); $11$ is inert ($-5\\equiv6$ is not a square mod $11$).",
      ),
      fr(
        "(a) State $\\sum e_if_i=n$ and prove it for a quadratic field. (b) Describe how $5$, $11$ and $2$ behave in $\\mathbb Q(\\zeta_5)$.",
        "**(a)** $\\dim_{\\mathbb F_p}\\mathcal O_K/p\\mathcal O_K=n$, and by the Chinese remainder theorem $\\mathcal O_K/p=\\prod\\mathcal O_K/\\mathfrak P_i^{e_i}$ with $\\dim\\mathcal O_K/\\mathfrak P^e=ef$. For a quadratic field the possibilities are $1\\cdot1+1\\cdot1$ (split), $2\\cdot1$ (ramified) or $1\\cdot2$ (inert), all summing to $2$.",
        "**(b)** $5$ is totally ramified ($\\Phi_5\\equiv(x-1)^4$); $11\\equiv1\\pmod5$ splits completely into $4$ primes; $2$ has order $4$ mod $5$, so $\\Phi_5$ stays irreducible and $2$ is inert with $f=4$.",
      ),
    ],
    "ideal-class-group-fractional-ideals-minkowski-bound-class-number-computations-and-quadratic-forms": [
      fr(
        "(a) Define the class group and the Minkowski bound for an imaginary quadratic field. (b) Compute the class number of $\\mathbb Q(\\sqrt{-5})$. (c) What does $h=1$ mean?",
        "**(a)** $\\operatorname{Cl}=I_K/P_K$; $M=\\frac2\\pi\\sqrt{|D|}$, and every class contains an integral ideal of norm at most $M$.",
        "**(b)** $M=\\frac2\\pi\\sqrt{20}=2.85$, so only the prime above $2$ matters: $\\mathfrak p=(2,1+\\sqrt{-5})$ has norm $2$, is not principal, and $\\mathfrak p^2=(2)$. So $\\operatorname{Cl}\\cong\\mathbb Z/2$, $h=2$.",
        "**(c)** $\\mathcal O_K$ is a PID, hence a UFD.",
      ),
      fr(
        "(a) Count the reduced forms of discriminant $-23$. (b) For which primes is $p=x^2+5y^2$? (c) Explain why $x^2+x+41$ is prime for $x=0,\\dots,39$.",
        "**(a)** Reduced forms $|b|\\le a\\le c$ with $b^2-4ac=-23$: $(1,1,6)$, $(2,1,3)$, $(2,-1,3)$. So $h=3$.",
        "**(b)** $p=5$ or $p\\equiv1,9\\pmod{20}$ (for example $29=3^2+5\\cdot2^2$, $41=6^2+5\\cdot1^2$); primes $\\equiv3,7\\pmod{20}$ are represented by $2x^2+2xy+3y^2$.",
        "**(c)** $\\mathbb Q(\\sqrt{-163})$ has class number one and every prime $\\le M=8.1$ is inert, so $x^2+x+41$, the norm form, has no small prime factors for small $x$.",
      ),
    ],
    "dirichlet-unit-theorem-logarithmic-embedding-fundamental-units-pell-equations-and-the-regulator": [
      fr(
        "(a) State Dirichlet's unit theorem. (b) What are the ranks of the unit groups of $\\mathbb Q(i)$, $\\mathbb Q(\\sqrt2)$, $\\mathbb Q(\\sqrt[3]2)$ and $\\mathbb Q(\\zeta_7)$? (c) Give the fundamental unit and the regulator of $\\mathbb Q(\\sqrt2)$.",
        "**(a)** $\\mathcal O_K^\\ast\\cong\\mu(K)\\times\\mathbb Z^{r_1+r_2-1}$.",
        "**(b)** $0$, $1$, $1$ (signature $(1,1)$), and $2$ ($(0,3)$, rank $3-1$).",
        "**(c)** $\\varepsilon=1+\\sqrt2$ (norm $-1$); $R=\\log(1+\\sqrt2)=0.8814$.",
      ),
      fr(
        "(a) Solve $x^2-7y^2=1$ and explain why $x^2-7y^2=-1$ has no solutions. (b) Why does the logarithmic embedding land in the hyperplane $\\sum x_i=0$?",
        "**(a)** The smallest solution is $(8,3)$ ($64-63=1$); all solutions are powers of $8+3\\sqrt7$. Mod $7$, $x^2\\equiv-1\\equiv6$ is impossible since the squares mod $7$ are $0,1,2,4$.",
        "**(b)** For a unit $|N(u)|=\\prod|\\sigma_iu|=1$ (with complex places counted twice), so the sum of the weighted logarithms is $0$.",
      ),
    ],
    "p-adic-numbers-ultrametric-absolute-value-hensels-lemma-ostrowski-product-formula-and-the-hasse-principle": [
      fr(
        "(a) Compute $|12|_2$, $|12|_3$, $|12|_5$ and check the product formula. (b) Find the first four digits of $\\sqrt2\\in\\mathbb Z_7$ by Hensel's lemma. (c) Why is $\\sqrt{-1}\\notin\\mathbb Q_3$?",
        "**(a)** $\\frac14$, $\\frac13$, $1$; $12\\cdot\\frac14\\cdot\\frac13=1$ ✓.",
        "**(b)** $a_0=3$ ($9-2=7$), $a_1=10$, $a_2=108$, $a_3=2166$: $\\sqrt2=3+1\\cdot7+2\\cdot7^2+6\\cdot7^3+\\cdots$.",
        "**(c)** A unit of $\\mathbb Z_3$ is a square iff its residue mod $3$ is a square; $-1\\equiv2$ is not.",
      ),
      fr(
        "(a) State Hensel's lemma and Ostrowski's theorem. (b) Evaluate $1+2+4+8+\\cdots$ in $\\mathbb Z_2$. (c) What does the Hasse principle say and where does it fail?",
        "**(a)** If $f(a)\\equiv0$ and $f'(a)\\not\\equiv0\\pmod p$ then $a$ lifts to a unique root in $\\mathbb Z_p$. Every nontrivial absolute value on $\\mathbb Q$ is equivalent to $|\\cdot|_\\infty$ or $|\\cdot|_p$.",
        "**(b)** $\\frac1{1-2}=-1$ ($2$-adically, since $2^n\\to0$).",
        "**(c)** A quadratic form is isotropic over $\\mathbb Q$ iff it is over $\\mathbb R$ and every $\\mathbb Q_p$. It fails for cubics, e.g. Selmer's $3x^3+4y^3+5z^3=0$.",
      ),
    ],
    "local-fields-finite-extensions-of-q-p-unramified-and-totally-ramified-extensions-eisenstein-polynomials-and-krasners-lemma": [
      fr(
        "(a) State $n=ef$ and describe the tower $\\mathbb Q_p\\subset K_0\\subset K$. (b) Show $\\mathbb Q_2(i)/\\mathbb Q_2$ is totally ramified. (c) How many quadratic extensions do $\\mathbb Q_3$ and $\\mathbb Q_2$ have?",
        "**(a)** $[K:\\mathbb Q_p]=ef$; $K_0=\\mathbb Q_{p^f}$ is the maximal unramified subextension (degree $f$) and $K/K_0$ is totally ramified of degree $e$, generated by a root of an Eisenstein polynomial.",
        "**(b)** $(x+1)^2+1=x^2+2x+2$ is Eisenstein at $2$, so $e=2$, $f=1$, with uniformizer $i-1$.",
        "**(c)** $3$ for $\\mathbb Q_3$ (one unramified $\\mathbb Q_3(i)$, two ramified $\\mathbb Q_3(\\sqrt{\\pm3})$) and $7$ for $\\mathbb Q_2$.",
      ),
      fr(
        "(a) Find $\\mathbb Q(\\sqrt{-5})\\otimes\\mathbb Q_p$ for $p=3,5,11$. (b) State Krasner's lemma and one consequence.",
        "**(a)** $p=3$: $\\mathbb Q_3\\times\\mathbb Q_3$ (split); $p=5$: $\\mathbb Q_5(\\sqrt{-5})$ (ramified, $x^2+5$ Eisenstein); $p=11$: the unramified quadratic extension $\\mathbb Q_{121}$ ($-5$ is a nonsquare mod $11$).",
        "**(b)** If $\\beta$ is closer to $\\alpha$ than any other conjugate of $\\alpha$ then $K(\\alpha)\\subseteq K(\\beta)$. Consequence: $\\mathbb Q_p$ has only finitely many extensions of each degree.",
      ),
    ],
    "class-field-theory-artin-reciprocity-hilbert-class-field-kronecker-weber-and-the-chebotarev-density-theorem": [
      fr(
        "(a) State Artin reciprocity and the Kronecker-Weber theorem. (b) Identify the Hilbert class field of $\\mathbb Q(\\sqrt{-5})$ and use it to characterize primes $x^2+5y^2$.",
        "**(a)** For an abelian extension $L/K$ the Frobenius map on prime ideals factors through a ray class group and gives a surjection onto $\\operatorname{Gal}(L/K)$ with kernel the norms. Kronecker-Weber: every abelian extension of $\\mathbb Q$ lies in some $\\mathbb Q(\\zeta_n)$.",
        "**(b)** $H=\\mathbb Q(i,\\sqrt5)$ ($h=2$). $p=x^2+5y^2$ iff $p$ splits completely in $H$ iff $p\\equiv1\\pmod4$ and $p\\equiv\\pm1\\pmod5$, i.e. $p\\equiv1,9\\pmod{20}$.",
      ),
      fr(
        "(a) What does Chebotarev's theorem say, and what fractions does it predict for the number of roots of $x^3-2$ mod $p$? (b) Why is quadratic reciprocity a case of Artin reciprocity?",
        "**(a)** The primes with Frobenius in a conjugacy class $C$ have density $|C|/|G|$. For $G=S_3$: $\\frac16$ have $3$ roots, $\\frac12$ have $1$ root, $\\frac13$ have $0$ roots.",
        "**(b)** $\\mathbb Q(\\sqrt d)\\subset\\mathbb Q(\\zeta_{|D|})$, and the Frobenius of $p$ acts on $\\sqrt d$ by $(\\frac dp)$; since Frobenius in $\\mathbb Q(\\zeta_n)$ depends only on $p\\bmod n$, so does $(\\frac dp)$.",
      ),
    ],
  });
})();
