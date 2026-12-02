// Free-response questions for guides added after the first library (batch 98: mathematics, graduate, Commutative algebra).

(() => {
  Object.assign(FREE_RESPONSE, {
    "localization-rings-of-fractions-local-rings-primes-of-a-localization-and-local-global-principles": [
      fr(
        "(a) Describe $\\mathbb Z_{(2)}$, its units, maximal ideal and residue field. (b) Which primes of $\\mathbb Z$ survive in $\\mathbb Z[\\frac16]$? (c) Compute $(\\mathbb Z/12)_{(2)}$ and $(\\mathbb Z/12)_{(3)}$.",
        "**(a)** $\\mathbb Z_{(2)}=\\{\\frac ab:b\\text{ odd}\\}$. A fraction is a unit iff its numerator is odd, so the unique maximal ideal is $2\\mathbb Z_{(2)}$ with residue field $\\mathbb F_2$.",
        "**(b)** The primes missing $\\{1,6,36,\\dots\\}$: $(0)$ and $(p)$ for $p\\ne2,3$. So $\\operatorname{Spec}\\mathbb Z[\\frac16]$ is $\\operatorname{Spec}\\mathbb Z$ minus $(2),(3)$.",
        "**(c)** $\\mathbb Z/12\\cong\\mathbb Z/4\\times\\mathbb Z/3$. Inverting $3$ (which is $(3,0)$) kills the $\\mathbb Z/3$ factor, so $(\\mathbb Z/12)_{(2)}=\\mathbb Z/4$; similarly $(\\mathbb Z/12)_{(3)}=\\mathbb Z/3$.",
      ),
      fr(
        "(a) State how primes of $S^{-1}R$ correspond to primes of $R$. (b) Why is localization exact? (c) State and prove the local-global principle for $M=0$.",
        "**(a)** Primes of $S^{-1}R$ correspond bijectively (by contraction and extension) to primes of $R$ disjoint from $S$.",
        "**(b)** $S^{-1}M=S^{-1}R\\otimes_RM$ and $S^{-1}R$ is flat (it is a direct limit of free modules): exactness of $A\\to B\\to C$ is preserved because a fraction killed in the localization is killed by some $t\\in S$ before localizing.",
        "**(c)** $M=0$ iff $M_{\\mathfrak m}=0$ for all maximal $\\mathfrak m$. If $m\\ne0$, choose a maximal $\\mathfrak m\\supseteq\\operatorname{Ann}(m)$; then $\\frac m1\\ne0$ in $M_{\\mathfrak m}$, since $\\frac m1=0$ would give $s\\in\\operatorname{Ann}(m)\\setminus\\mathfrak m$.",
      ),
    ],
    "primary-decomposition-associated-primes-radicals-minimal-primes-and-embedded-components-uniqueness-theorems": [
      fr(
        "(a) Define primary ideals and give a primary decomposition of $(72)\\subset\\mathbb Z$. (b) Decompose $(xy,xz,yz)$ and describe its zero set. (c) What are the associated primes of $(x^2,xy)$?",
        "**(a)** $Q$ is primary if $xy\\in Q$, $x\\notin Q$ imply $y^n\\in Q$ for some $n$. $(72)=(8)\\cap(9)$, prime-power ideals.",
        "**(b)** $(xy,xz,yz)=(x,y)\\cap(x,z)\\cap(y,z)$, an intersection of three minimal primes, so it is radical; its zero set is the three coordinate axes.",
        "**(c)** $(x)$ (minimal, the $y$-axis) and $(x,y)$ (embedded, the origin).",
      ),
      fr(
        "(a) Show $(x^2,xy)$ has two primary decompositions. (b) Which parts are unique? (c) Give a prime whose square is not primary.",
        "**(a)** $(x^2,xy)=(x)\\cap(x^2,y)=(x)\\cap(x,y)^2$; in each case an element $xf$ lies in the second component iff $f\\in(x,y)$.",
        "**(b)** The associated primes and the components at minimal primes (here $(x)$) are unique, namely $IR_{\\mathfrak p}\\cap R$; the embedded component at $(x,y)$ is not.",
        "**(c)** In $k[x,y,z]/(xy-z^2)$ the prime $\\mathfrak p=(x,z)$ has $\\mathfrak p^2\\ni xy=z^2$ with $x\\notin\\mathfrak p^2$ and no power of $y$ in $\\mathfrak p^2$, so $\\mathfrak p^2$ is not primary.",
      ),
    ],
    "integral-extensions-integral-closure-lying-over-going-up-normal-domains-and-noether-normalization": [
      fr(
        "(a) Show $\\frac{1+\\sqrt5}2$ is integral over $\\mathbb Z$ but $\\frac{\\sqrt2}2$ is not. (b) Is $\\mathbb Z[\\sqrt{-3}]$ normal? (c) How do $2$, $3$ and $5$ factor in $\\mathbb Z[i]$?",
        "**(a)** $\\theta=\\frac{1+\\sqrt5}2$ satisfies $\\theta^2-\\theta-1=0$. $\\frac{\\sqrt2}2$ has minimal polynomial $x^2-\\frac12$, not in $\\mathbb Z[x]$, and $\\mathbb Z$ is normal, so it is not integral.",
        "**(b)** No: $\\omega=\\frac{-1+\\sqrt{-3}}2\\in\\operatorname{Frac}$ satisfies $x^2+x+1=0$ but is not in $\\mathbb Z[\\sqrt{-3}]$.",
        "**(c)** $2=-i(1+i)^2$ (ramified), $3$ stays prime (inert), $5=(2+i)(2-i)$ (split); $\\sum e_if_i=2$ each time.",
      ),
      fr(
        "(a) State lying over, going up and incomparability. (b) Normalize $k[x,y]/(xy-1)$ over $k[t]$ with $t=x+y$. (c) Deduce the weak Nullstellensatz from Noether normalization.",
        "**(a)** For $A\\subseteq B$ integral: every prime of $A$ is the contraction of a prime of $B$; chains of primes in $A$ lift to chains in $B$; primes of $B$ with the same contraction are incomparable. Hence $\\dim A=\\dim B$.",
        "**(b)** In $A=k[x,y]/(xy-1)$, $x^2-tx+1=1-xy=0$, so $x$ is integral over $k[t]$, as is $y=t-x$. $A$ is free of rank $2$ over $k[t]$ and $\\dim A=1$.",
        "**(c)** If $K=k[x_1,\\dots,x_n]/\\mathfrak m$ is a field, Noether normalization makes it finite over some $k[y_1,\\dots,y_d]$; a field integral over a polynomial ring forces $d=0$, so $K$ is a finite extension of $k$.",
      ),
    ],
    "dimension-theory-krull-dimension-height-krulls-principal-ideal-theorem-hilbert-polynomials-and-regular-local-rings": [
      fr(
        "(a) Define Krull dimension and compute $\\dim\\mathbb Z[x]$. (b) State Krull's principal ideal theorem. (c) Compute the Hilbert function of a conic and read off its dimension.",
        "**(a)** The supremum of lengths of chains of primes. $(0)\\subset(x)\\subset(2,x)$ has length $2$ and $\\dim R[x]=\\dim R+1$, so $\\dim\\mathbb Z[x]=2$.",
        "**(b)** In a Noetherian ring a prime minimal over $(f)$ has height at most $1$; more generally minimal over $n$ elements gives height at most $n$.",
        "**(c)** $H(n)=\\binom{n+2}2-\\binom n2=2n+1$, a polynomial of degree $1$, so the cone has dimension $2$ and the conic has degree $2$.",
      ),
      fr(
        "(a) Define regular local rings. (b) Show the cusp is singular at the origin and the parabola is smooth. (c) For which rings does $\\operatorname{ht}\\mathfrak p+\\dim R/\\mathfrak p=\\dim R$ hold?",
        "**(a)** A Noetherian local ring $(R,\\mathfrak m,k)$ with $\\dim_k\\mathfrak m/\\mathfrak m^2=\\dim R$.",
        "**(b)** At the cusp $y^2=x^3$, $\\mathfrak m=(x,y)$ and the relation lies in $\\mathfrak m^2$, so $\\dim\\mathfrak m/\\mathfrak m^2=2>1=\\dim R$: singular. For $y=x^2$, $\\nabla f=(-2x,1)\\ne0$, so $\\dim\\mathfrak m/\\mathfrak m^2=1=\\dim$: regular everywhere.",
        "**(c)** For finitely generated domains over a field (catenary, dimension equal to transcendence degree); it can fail for general Noetherian rings.",
      ),
    ],
    "completions-and-the-artin-rees-lemma-adic-topologies-krull-intersection-theorem-p-adic-integers-and-hensels-lemma": [
      fr(
        "(a) Define the $I$-adic completion and identify the completions of $k[x]$ at $(x)$ and $\\mathbb Z$ at $(p)$. (b) Show $-1=1+2+4+\\cdots$ in $\\mathbb Z_2$. (c) State Hensel's lemma.",
        "**(a)** $\\hat R=\\varprojlim R/I^n$. $k[x]\\to k[[x]]$ (formal power series) and $\\mathbb Z\\to\\mathbb Z_p$ ($p$-adic integers).",
        "**(b)** The partial sums are $2^k-1$, congruent to $-1$ modulo $2^k$, so the series converges to $-1$ ($(1-2)\\sum2^n=1$).",
        "**(c)** In a complete local ring $(R,\\mathfrak m)$, a simple root of $\\bar f$ in $R/\\mathfrak m$ ($\\bar f'(\\bar a)\\ne0$) lifts to a unique root of $f$ in $R$, by Newton iteration.",
      ),
      fr(
        "(a) Lift the root $3$ of $x^2\\equiv2\\pmod 7$ to a root modulo $49$. (b) State Artin-Rees and one consequence. (c) Explain why completion splits the node $y^2=x^2(1+x)$.",
        "**(a)** Write $x=3+7a$: $9+42a\\equiv2\\pmod{49}$ gives $1+6a\\equiv0\\pmod7$, $a=1$, $x=10$ ($10^2=100\\equiv2$).",
        "**(b)** For Noetherian $R$, finitely generated $M\\supseteq N$: $I^nM\\cap N=I^{n-k}(I^kM\\cap N)$ for $n\\ge k$. Consequences: completion is exact on finitely generated modules, $\\hat R$ is flat, and Krull's intersection theorem.",
        "**(c)** $\\sqrt{1+x}=1+\\frac x2-\\cdots\\in k[[x]]$ (characteristic $\\ne2$), so $y^2-x^2(1+x)=(y-x\\sqrt{1+x})(y+x\\sqrt{1+x})$ factors in $k[[x,y]]$: two branches, though the original local ring is a domain.",
      ),
    ],
  });
})();
