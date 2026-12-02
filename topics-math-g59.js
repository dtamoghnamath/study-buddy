// Built-in topics (Mathematics, graduate, Analytic number theory, part 3): modular forms.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "modular-forms-eisenstein-series-the-discriminant-hecke-operators-ramanujan-tau-and-l-functions",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Modular Forms: Eisenstein Series, the Discriminant, Hecke Operators, Ramanujan's Tau Function and L-functions",
      keywords: ["ramanujan tau function", "modular forms for sl2 z", "eisenstein series and fourier expansion", "ramanujan discriminant delta function and tau", "hecke operators and eigenforms", "valence formula and dimension of spaces of modular forms", "congruence for ramanujan tau mod 691", "sums of four squares and theta function", "l function of a modular form and functional equation", "ramanujan conjecture deligne bound", "cusp forms and petersson inner product", "modularity theorem and elliptic curves", "weight and level of a modular form"],
      intro: [
        "A **modular form** of weight $k$ for $SL_2(\\mathbb Z)$ is a holomorphic function $f$ on the upper half-plane $\\mathbb H$ with $f(\\frac{az+b}{cz+d})=(cz+d)^kf(z)$ for all $\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}\\in SL_2(\\mathbb Z)$, holomorphic at the cusp $\\infty$. Because $f(z+1)=f(z)$ it has a **Fourier expansion** (a $q$-expansion) $f(z)=\\sum_{n\\ge0}a_nq^n$, $q=e^{2\\pi iz}$. It is a **cusp form** if $a_0=0$. The space $M_k$ of weight $k$ forms is finite-dimensional and the arithmetic of the coefficients $a_n$ (divisor sums, Ramanujan's $\\tau(n)$, representation numbers) is the heart of the subject.",
        "Modular forms are exceptionally symmetric objects. The two Eisenstein series $E_4,E_6$ generate all of them: $\\bigoplus M_k=\\mathbb C[E_4,E_6]$. The unique weight $12$ cusp form is the **discriminant** $\\Delta=q\\prod(1-q^n)^{24}=\\sum\\tau(n)q^n$. **Hecke operators** $T_p$ act on $M_k$, commute, and their simultaneous eigenforms have multiplicative coefficients; the associated **L-function** $L(s,f)=\\sum a_nn^{-s}$ has an Euler product and a functional equation. By the modularity theorem every elliptic curve over $\\mathbb Q$ arises from a weight $2$ form, which proves Fermat's Last Theorem.",
        "This guide computes the first coefficients of $E_4,E_6,\\Delta$ exactly, proves the identity $E_4^2=E_8$ and the congruence $\\tau(n)\\equiv\\sigma_{11}(n)\\pmod{691}$ numerically, derives the dimension formula from the valence formula, shows Jacobi's four squares theorem as a modular form identity and explains the Hecke theory and Deligne's bound.",
      ],
      key: [
        "**Eisenstein series.** For even $k\\ge4$: $G_k(z)=\\sum_{(m,n)\\ne(0,0)}(mz+n)^{-k}$ is a modular form of weight $k$ and $E_k=\\frac{G_k}{2\\zeta(k)}=1-\\frac{2k}{B_k}\\sum_{n\\ge1}\\sigma_{k-1}(n)q^n$. In particular $E_4=1+240\\sum\\sigma_3(n)q^n$ and $E_6=1-504\\sum\\sigma_5(n)q^n$, $E_8=1+480\\sum\\sigma_7(n)q^n$, $E_{10}=1-264\\sum\\sigma_9(n)q^n$.",
        "**Structure theorem.** $M_k$ has dimension $\\lfloor\\frac k{12}\\rfloor$ if $k\\equiv2\\pmod{12}$ and $\\lfloor\\frac k{12}\\rfloor+1$ otherwise ($k$ even $\\ge0$; $M_k=0$ for odd $k$ and for $k<0$). So $\\dim M_4=\\dim M_6=\\dim M_8=\\dim M_{10}=1$, $\\dim M_{12}=2$, $\\dim M_{14}=1$ and $\\dim M_{24}=3$. Consequently $E_4^2=E_8$ and $E_4E_6=E_{10}$ (one-dimensional spaces).",
        "**The discriminant.** $\\Delta=\\frac{E_4^3-E_6^2}{1728}=q-24q^2+252q^3-1472q^4+4830q^5-6048q^6-16744q^7+\\dots=\\sum\\tau(n)q^n$, a cusp form of weight $12$ and the Jacobi product $\\Delta=q\\prod(1-q^n)^{24}$. Hecke multiplicativity: $\\tau(2)\\tau(3)=-24\\cdot252=-6048=\\tau(6)$ and $\\tau(4)=\\tau(2)^2-2^{11}=576-2048=-1472$.",
        "**Valence formula.** For nonzero $f\\in M_k$: $\\operatorname{ord}_\\infty f+\\frac12\\operatorname{ord}_if+\\frac13\\operatorname{ord}_\\rho f+\\sum_{P\\ne i,\\rho}\\operatorname{ord}_Pf=\\frac k{12}$ ($\\rho=e^{2\\pi i/3}$). It shows $E_4$ vanishes only at $\\rho$ (simple), $E_6$ only at $i$, and $\\Delta$ has a simple zero at $\\infty$ and no zero in $\\mathbb H$ (since $\\frac{12}{12}=1$).",
        "**Congruences.** $\\tau(n)\\equiv\\sigma_{11}(n)\\pmod{691}$ for all $n$ (Ramanujan): $\\tau(2)=-24$ and $\\sigma_{11}(2)=2049$, difference $2073=3\\cdot691$ ✓. The prime $691$ appears because it divides the numerator of $\\frac{B_{12}}{24}$: $B_{12}=-\\frac{691}{2730}$, so $E_{12}\\equiv\\Delta$-type congruence mod $691$.",
        "**Four squares via theta.** $\\theta(z)=\\sum_{n\\in\\mathbb Z}q^{n^2}$ is a weight $\\frac12$ form for $\\Gamma_0(4)$; $\\theta^4=\\sum r_4(n)q^n$ is a weight $2$ form with $r_4(n)=8\\sum_{d\\mid n,\\,4\\nmid d}d$ (Jacobi). Check: $r_4(1)=8$, $r_4(2)=24$, $r_4(3)=32$, $r_4(4)=24$, $r_4(5)=48$, $r_4(6)=96$. Since $r_4(n)>0$, every integer is a sum of four squares (Lagrange).",
        "**Hecke operators.** For prime $p$: $(T_pf)(z)=\\sum_n(a_{pn}+p^{k-1}a_{n/p})q^n$. They commute and are self-adjoint for the Petersson inner product, so $S_k$ has a basis of **eigenforms** $f=\\sum a_nq^n$ normalized $a_1=1$ with $T_pf=a_pf$; then $a_{mn}=a_ma_n$ for coprime $m,n$ and $a_{p^{r+1}}=a_pa_{p^r}-p^{k-1}a_{p^{r-1}}$. For $\\Delta$: $\\tau(4)=\\tau(2)^2-2^{11}$ ✓.",
        "**L-functions.** For an eigenform $f\\in S_k$: $L(s,f)=\\sum a_nn^{-s}=\\prod_p(1-a_pp^{-s}+p^{k-1-2s})^{-1}$, which converges for $\\operatorname{Re}s>\\frac{k+1}2$, extends to an entire function and satisfies $\\Lambda(s,f)=(2\\pi)^{-s}\\Gamma(s)L(s,f)=(-1)^{k/2}\\Lambda(k-s,f)$. For $\\Delta$: the central point is $s=6$ and the sign is $(-1)^6=+1$.",
        "**Ramanujan-Petersson and Deligne.** The conjecture $|a_p|\\le2p^{(k-1)/2}$ (equivalently the zeros of the Euler factor lie on the unit circle) was proved by Deligne (1974) using the Weil conjectures. For $\\Delta$: $|\\tau(p)|\\le2p^{11/2}$, e.g. $|\\tau(2)|=24\\le2\\cdot2^{5.5}=90.5$ and $|\\tau(3)|=252\\le2\\cdot3^{5.5}=840.5$. Elementary bounds only give $|\\tau(n)|\\ll n^{6}$ (Hecke) and Rankin's $O(n^{29/5})$.",
        "**Modularity.** Every elliptic curve $E/\\mathbb Q$ of conductor $N$ has $L(E,s)=L(f,s)$ for a weight $2$ newform of level $\\Gamma_0(N)$ (Wiles, Taylor-Wiles, Breuil-Conrad-Diamond-Taylor). The coefficients are $a_p=p+1-\\#E(\\mathbb F_p)$, with Hasse's bound $|a_p|\\le2\\sqrt p$ exactly the Ramanujan bound. This is why counting points on curves over finite fields is a problem about modular forms.",
      ],
      theory: [
        "**Proof that $G_k$ is modular.** For $\\gamma=\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}$: $G_k(\\gamma z)=\\sum(m\\frac{az+b}{cz+d}+n)^{-k}=(cz+d)^k\\sum((ma+nc)z+(mb+nd))^{-k}=(cz+d)^kG_k(z)$ because $(m,n)\\mapsto(ma+nc,mb+nd)$ permutes $\\mathbb Z^2\\setminus\\{0\\}$ and the series converges absolutely for $k\\ge4$. The Fourier expansion comes from the Lipschitz formula $\\sum_{n}(z+n)^{-k}=\\frac{(-2\\pi i)^k}{(k-1)!}\\sum_{r\\ge1}r^{k-1}q^r$, giving $G_k=2\\zeta(k)+\\frac{2(2\\pi i)^k}{(k-1)!}\\sum\\sigma_{k-1}(n)q^n$.",
        "**Proof of the valence formula.** Integrate $\\frac{f'}f\\,dz$ over the boundary of the truncated fundamental domain $\\{|\\operatorname{Re}z|\\le\\frac12,\\ |z|\\ge1,\\ \\operatorname{Im}z\\le T\\}$ (with small indentations around zeros on the boundary). The vertical sides cancel by $z\\mapsto z+1$. The two halves of the arc are exchanged by $z\\mapsto-\\frac1z$, under which $\\frac{f'}f(-\\frac1z)z^{-2}=\\frac{f'}f(z)+\\frac kz$, and the extra term $\\frac kz$ integrates over the arc to give $2\\pi i\\frac k{12}$ in total. The top edge contributes $-2\\pi i\\operatorname{ord}_\\infty f$, and the indentations at $i$ and $\\rho$ contribute $\\frac12$ and $\\frac13$ of the orders there. Equating the boundary integral to $2\\pi i\\sum\\operatorname{ord}_Pf$ gives the formula",
        "**Dimension formula.** Multiplication by $\\Delta$ maps $M_{k-12}$ isomorphically onto $S_k$ (division by $\\Delta$ is valid since $\\Delta$ has no zeros in $\\mathbb H$ and a simple zero at $\\infty$, by the valence formula), and $M_k=S_k\\oplus\\mathbb CE_k$ for $k\\ge4$ (the constant term gives one linear condition). Hence $\\dim M_k=\\dim M_{k-12}+1$ for $k\\ge4$ even, with $\\dim M_0=1$, $\\dim M_2=0$, and the stated formula follows by induction.",
        "**Hecke operators and multiplicativity.** On $\\Gamma\\backslash\\mathbb H$ the Hecke operator $T_p$ averages $f$ over the $p+1$ sublattices of index $p$ of $\\mathbb Z^2+\\mathbb Zz$; on $q$-expansions $T_pf=\\sum(a_{pn}+p^{k-1}a_{n/p})q^n$. They commute (Hecke algebra) and are Hermitian for the Petersson product $\\langle f,g\\rangle=\\int_{\\Gamma\\backslash\\mathbb H}f\\bar gy^{k-2}dxdy$, so $S_k$ has an orthogonal basis of eigenforms. If $T_nf=\\lambda_nf$, comparing the coefficient of $q^1$ gives $a_n=\\lambda_na_1$; hence the normalized eigenform has $a_n=\\lambda_n$ and the multiplicativity of Hecke eigenvalues gives $a_{mn}=a_ma_n$.",
        "**Functional equation.** Mellin transform of $f(iy)$: $\\Lambda(s,f)=\\int_0^\\infty f(iy)y^{s-1}dy=(2\\pi)^{-s}\\Gamma(s)L(s,f)$. The relation $f(\\frac{-1}z)=z^kf(z)$ at $z=iy$ gives $f(\\frac iy)=i^ky^kf(iy)$; splitting the integral at $y=1$ and substituting $y\\mapsto\\frac1y$ yields $\\Lambda(s,f)=i^k\\Lambda(k-s,f)=(-1)^{k/2}\\Lambda(k-s,f)$ and shows $L$ is entire for cusp forms (exponential decay of $f$ at both cusps).",
        "**Rankin-Selberg, the Petersson formula and the Sato-Tate law.** The Rankin-Selberg convolution $\\sum|a_n|^2n^{-s}$ has a pole at $s=k$ with residue proportional to $\\langle f,f\\rangle$, which gives the bound $\\sum_{n\\le x}|a_n|^2\\sim cx^k$ and the average size $|\\tau(n)|\\approx n^{11/2}$; Deligne's theorem implies $a_p=2p^{(k-1)/2}\\cos\\theta_p$ and the Sato-Tate law (proved for all non-CM eigenforms of weight $\\ge2$ by Barnet-Lamb, Geraghty, Harris and Taylor) states that $\\theta_p$ is distributed with density $\\frac2\\pi\\sin^2\\theta$ on $[0,\\pi]$.",
      ],
      proofs: [
        "**$E_4^2=E_8$ from the dimension formula.** $\\dim M_8=\\lfloor\\frac8{12}\\rfloor+1=1$, and $E_4^2$ and $E_8$ are both in $M_8$ with constant term $1$, hence equal. Compare coefficients: $E_4^2=(1+240q+2160q^2+\\dots)^2=1+480q+(2\\cdot2160+240^2)q^2+\\dots=1+480q+61\\,920q^2+\\dots$, and $E_8=1+480\\sum\\sigma_7(n)q^n$ has $q$-coefficient $480\\sigma_7(1)=480$ and $q^2$-coefficient $480\\sigma_7(2)=480\\cdot129=61\\,920$ ✓. The identity $\\sigma_7(n)=\\sigma_3(n)+120\\sum_{m<n}\\sigma_3(m)\\sigma_3(n-m)$ follows — a nontrivial divisor-sum identity proved by a dimension count.",
        "**The discriminant from $E_4,E_6$.** $E_4^3=1+720q+\\dots$ and $E_6^2=1-1008q+\\dots$ so $E_4^3-E_6^2=1728q+\\dots$ and $\\Delta=\\frac{E_4^3-E_6^2}{1728}=q+\\dots$. Expanding to $q^6$ gives the coefficients $1,-24,252,-1472,4830,-6048$ ✓ (the same coefficients arise from $q\\prod(1-q^n)^{24}$: the coefficient of $q^2$ is $-24$ from the single factor $(1-q)^{24}$ ✓). This agreement of two completely different definitions is a nontrivial theorem (Jacobi); the weight $12$ cusp space is one-dimensional ($\\dim S_{12}=\\dim M_0=1$).",
        "**Ramanujan's congruence mod $691$.** For $n=1,2,3$: $\\tau(1)-\\sigma_{11}(1)=0$; $\\tau(2)-\\sigma_{11}(2)=-24-2049=-2073=-3\\cdot691$ ✓; $\\tau(3)-\\sigma_{11}(3)=252-177148=-176896=-256\\cdot691$ ✓. The reason: $E_{12}=1+\\frac{65520}{691}\\sum\\sigma_{11}(n)q^n$ and $E_{12}-E_4^3=-\\frac{432000}{691}\\Delta$ (both sides lie in the two-dimensional $M_{12}$ and have equal constant terms; compare the $q$-coefficient $\\frac{65520}{691}-720=-\\frac{432000}{691}$). Multiplying by $691$: $65520\\sum\\sigma_{11}(n)q^n-691(E_4^3-1)=-432000\\Delta$. Modulo $691$, $65520\\equiv-432000\\equiv566$ (their sum is $497\\,520=720\\cdot691$), so $566(\\sum\\sigma_{11}(n)q^n-\\Delta)\\equiv0$ and $\\gcd(566,691)=1$ gives $\\tau(n)\\equiv\\sigma_{11}(n)\\pmod{691}$",
        "**Jacobi's four squares formula.** The theta series $\\theta^4$ lies in the space of weight $2$ forms on $\\Gamma_0(4)$, which is $2$-dimensional (spanned by Eisenstein series $E_2(z)-2E_2(2z)$ and $E_2(2z)-2E_2(4z)$-type combinations), so it is determined by its first two coefficients $r_4(0)=1$, $r_4(1)=8$. This gives $r_4(n)=8\\sum_{4\\nmid d\\mid n}d$. Verify: $n=2$: lattice vectors of length$^2$ $2$ in $\\mathbb Z^4$ are $(\\pm1,\\pm1,0,0)$ with $\\binom42\\cdot4=24$ ✓ and the formula gives $8(1+2)=24$ ✓; $n=4$: $8\\cdot(1+2)=24$ (the divisor $4$ is excluded) ✓ ($(\\pm2,0,0,0)$: $8$ vectors and $(\\pm1,\\pm1,\\pm1,\\pm1)$: $16$ vectors, total $24$ ✓).",
        "**Hecke relations for $\\tau$.** $\\tau(2)=-24$ and $\\tau(3)=252$ are the Hecke eigenvalues at $2$ and $3$. $\\tau(6)=\\tau(2)\\tau(3)=-6048$ ✓ (multiplicativity). $\\tau(4)=\\tau(2)^2-2^{11}=576-2048=-1472$ ✓ and $\\tau(9)=\\tau(3)^2-3^{11}=63\\,504-177\\,147=-113\\,643$ ✓ (this matches the series coefficient of $q^9$). Deligne's bound for $p=2$: $|\\tau(2)|=24<2\\cdot2^{11/2}=90.5$, and the Euler factor $1+24\\cdot2^{-s}+2^{11-2s}$ has roots $\\alpha,\\beta$ with $\\alpha+\\beta=-24$, $\\alpha\\beta=2048$, discriminant $576-8192<0$: complex conjugates of modulus $\\sqrt{2048}=2^{5.5}$ ✓.",
        "**Valence check for $\\Delta$ and $E_4$.** For $\\Delta$ of weight $12$: $\\frac{12}{12}=1=\\operatorname{ord}_\\infty\\Delta=1$ so no zeros in $\\mathbb H$ ✓ ($\\Delta(z)=q\\prod(1-q^n)^{24}\\ne0$). For $E_4$ with $\\frac4{12}=\\frac13=\\frac13\\operatorname{ord}_\\rho$: $\\operatorname{ord}_\\rho E_4=1$ ✓, so $E_4(\\rho)=0$; for $E_6$: $\\frac6{12}=\\frac12$, forcing $\\operatorname{ord}_iE_6=1$, so $E_6(i)=0$. Then $\\Delta(i)=\\frac{E_4(i)^3}{1728}\\ne0$ and the $j$-invariant $j=\\frac{1728E_4^3}{E_4^3-E_6^2}$ takes the value $1728$ at $i$ and $0$ at $\\rho$ ✓.",
      ],
      example: [
        "**Fermat's Last Theorem and elliptic curves.** The modularity theorem identifies $a_p(E)=p+1-\\#E(\\mathbb F_p)$ with Hecke eigenvalues of a weight $2$ newform; Ribet's level lowering showed a hypothetical Frey curve could not be modular, so Wiles' proof of modularity for semistable curves gave Fermat's Last Theorem. The Birch and Swinnerton-Dyer conjecture is a statement about $L(E,1)$.",
        "**Coding, lattices and sphere packing.** Theta series of lattices are modular forms: $\\theta_{E_8}=E_4$ (the $E_8$ lattice has $240$ minimal vectors, the coefficient of $q$), which gives the kissing number $240$ in dimension $8$; the Leech lattice theta series is $E_{12}$ minus a multiple of $\\Delta$ and gives $196\\,560$ minimal vectors in dimension $24$. Viazovska's solution of sphere packing in $8$ and $24$ dimensions uses quasi-modular forms.",
        "**Physics and combinatorics.** Partition-type generating functions ($\\prod(1-q^n)^{-1}=\\frac{q^{1/24}}{\\eta}$) are modular, giving Hardy-Ramanujan's asymptotics for $p(n)$; characters of conformal field theories and string partition functions are modular (modular invariance of the torus), and monstrous moonshine relates $j(z)-744$ to the Monster group.",
      ],
      mistakes: [
        "Forgetting the weight factor: a modular form transforms by $(cz+d)^k$, not invariantly (that is a modular function, like $j$, of weight $0$); odd weights vanish for $SL_2(\\mathbb Z)$ because $-I$ forces $f=(-1)^kf$.",
        "Using $E_2$ as a modular form: $E_2=1-24\\sum\\sigma(n)q^n$ is only quasi-modular, $E_2(-\\frac1z)=z^2E_2(z)+\\frac{12z}{2\\pi i}$, so it lies in no $M_k$ (consistent with $\\dim M_2=0$).",
        "Treating $\\tau(n)$ as multiplicative without exception: $\\tau(mn)=\\tau(m)\\tau(n)$ only for coprime $m,n$; prime powers need the recursion $\\tau(p^{r+1})=\\tau(p)\\tau(p^r)-p^{11}\\tau(p^{r-1})$ (so $\\tau(4)\\ne\\tau(2)^2$).",
        "Assuming the Ramanujan bound is elementary: $|\\tau(p)|\\le2p^{11/2}$ needs Deligne's proof of the Weil conjectures; Hecke's trivial bound is $O(n^6)$, a half-power weaker.",
        "Quoting dimensions without the exception at $k\\equiv2\\pmod{12}$: $\\dim M_{14}=1$ (not $2$), $\\dim M_{2}=0$.",
      ],
      formulas: [
        "$E_k=1-\\frac{2k}{B_k}\\sum\\sigma_{k-1}(n)q^n$; $E_4=1+240\\sum\\sigma_3q^n$, $E_6=1-504\\sum\\sigma_5q^n$; $\\Delta=\\frac{E_4^3-E_6^2}{1728}=q\\prod(1-q^n)^{24}$",
        "valence: $\\operatorname{ord}_\\infty f+\\frac12\\operatorname{ord}_i+\\frac13\\operatorname{ord}_\\rho+\\sum\\operatorname{ord}_P=\\frac k{12}$; $\\dim M_k=\\lfloor\\frac k{12}\\rfloor+[k\\not\\equiv2\\ (12)]$",
        "Hecke: $a_{mn}=a_ma_n$ $(m,n)=1$; $a_{p^{r+1}}=a_pa_{p^r}-p^{k-1}a_{p^{r-1}}$; Deligne: $|a_p|\\le2p^{(k-1)/2}$; $r_4(n)=8\\sum_{4\\nmid d\\mid n}d$",
        "$\\Lambda(s,f)=(2\\pi)^{-s}\\Gamma(s)L(s,f)=(-1)^{k/2}\\Lambda(k-s,f)$; $\\tau(n)\\equiv\\sigma_{11}(n)\\pmod{691}$",
      ],
      deep: {
        intro: [
          "**Congruence subgroups, newforms and Galois representations.** For the congruence subgroups $\\Gamma_0(N)$, $\\Gamma_1(N)$, $\\Gamma(N)$ the spaces $M_k(\\Gamma_0(N),\\chi)$ decompose into oldforms (from lower levels) and newforms, which are eigenforms for all Hecke operators including those at primes dividing the level (Atkin-Lehner theory), with strong multiplicity one. Deligne attached to each newform a $2$-dimensional $\\ell$-adic Galois representation $\\rho_f:G_\\mathbb Q\\to GL_2(\\overline{\\mathbb Q}_\\ell)$ with $\\operatorname{tr}\\rho_f(\\operatorname{Frob}_p)=a_p$ and $\\det=\\chi\\cdot\\varepsilon_\\ell^{k-1}$, realizing modular forms as pieces of cohomology of Kuga-Sato varieties; Serre's conjecture (Khare-Wintenberger) classifies mod $\\ell$ representations as coming from modular forms.",
          "**Half-integral weight, Maass forms and automorphic forms.** Shimura's correspondence relates half-integral weight forms (like $\\theta$ and Zagier's Eisenstein series, with coefficients $L(\\frac12,\\chi_D)$-related) to integral weight; Maass forms are eigenfunctions of the hyperbolic Laplacian on $\\Gamma\\backslash\\mathbb H$ with Selberg's eigenvalue conjecture $\\lambda_1\\ge\\frac14$ (known with $\\lambda_1\\ge\\frac{975}{4096}$); all these are special cases of **automorphic forms** on $GL_n$ and general reductive groups, and the Langlands program conjectures that their L-functions account for all arithmetic L-functions (Artin, Hasse-Weil).",
        ],
        key: [
          "**Newforms and strong multiplicity one.** Eigenforms for all Hecke operators are determined by almost all $a_p$.",
          "**Galois representations.** $\\rho_f$ with $\\operatorname{tr}\\rho_f(\\operatorname{Frob}_p)=a_p$ (Deligne).",
          "**Selberg's conjecture.** $\\lambda_1\\ge\\frac14$ for congruence subgroups.",
        ],
        example: [
          "**Elliptic curve of conductor 11.** The curve $y^2+y=x^3-x^2-10x-20$ has $a_p$ given by the weight $2$ level $11$ newform $\\eta(z)^2\\eta(11z)^2=q-2q^2-q^3+2q^4+q^5+2q^6-2q^7-2q^9+\\dots$; $a_2=-2$ and $\\#E(\\mathbb F_2)=2+1-(-2)=5$ ✓ (Hasse: $|a_2|\\le2\\sqrt2=2.83$).",
          "**Dimension for $\\Gamma_0(11)$.** $\\dim S_2(\\Gamma_0(11))=1$ (genus of $X_0(11)$ is $1$), spanned by that newform; $\\dim S_2(\\Gamma_0(37))=2$.",
          "**Partition congruences.** Ramanujan's $p(5n+4)\\equiv0\\pmod5$ follows from a Hecke-type argument on $\\eta(z)^{-1}$; the first values $p(4)=5$, $p(9)=30$, $p(14)=135$ are all multiples of $5$ ✓.",
        ],
        mistakes: [
          "Applying the $SL_2(\\mathbb Z)$ dimension formula to forms of level $N>1$: the dimensions grow with the index $[SL_2(\\mathbb Z):\\Gamma_0(N)]$ and there are oldforms.",
          "Assuming every Hecke eigenform of level $N$ is a newform: oldforms $f(z)$, $f(dz)$ with $d\\mid\\frac NM$ are eigenforms for the Hecke operators prime to $N$ but not for those at bad primes.",
          "Confusing the Ramanujan bound for Maass forms ($|\\alpha_p|=1$, still open) with the proved holomorphic case (Deligne).",
        ],
        formulas: [
          "$\\operatorname{tr}\\rho_f(\\operatorname{Frob}_p)=a_p$, $\\det\\rho_f=\\chi\\varepsilon_\\ell^{k-1}$; $a_p(E)=p+1-\\#E(\\mathbb F_p)$, $|a_p|\\le2\\sqrt p$",
          "$[SL_2(\\mathbb Z):\\Gamma_0(N)]=N\\prod_{p\\mid N}(1+\\frac1p)$; $\\dim S_2(\\Gamma_0(11))=1$",
          "Selberg: $\\lambda_1\\ge\\frac14$ (known $\\ge\\frac{975}{4096}$); $\\theta_{E_8}=E_4$",
        ],
      },
      quiz: [
        mc("Basics", "A modular form of weight $k$ satisfies", "$f(\\frac{az+b}{cz+d})=(cz+d)^kf(z)$", ["$f(z+1)=f(z)$ only", "$f(-z)=f(z)$", "$f(2z)=2f(z)$"], "Plus holomorphy including at the cusp."),
        mc("Basics", "A cusp form is a modular form whose constant term $a_0$ is", "$0$", ["$1$", "$-1$", "$k$"], "It vanishes at the cusp."),
        mc("Key ideas", "$E_4=$", "$1+240\\sum\\sigma_3(n)q^n$", ["$1-24\\sum\\sigma(n)q^n$", "$1+120\\sum\\sigma_2q^n$", "$q\\prod(1-q^n)^{24}$"], "$-\\frac{2k}{B_k}=240$ for $k=4$."),
        mc("Key ideas", "The dimension of $M_{12}$ is", "$2$ (spanned by $E_{12}$ and $\\Delta$, or $E_4^3$ and $E_6^2$)", ["$1$", "$3$", "$0$"], "$\\lfloor12/12\\rfloor+1$."),
        mc("Worked examples", "$\\tau(2)=$", "$-24$", ["$24$", "$252$", "$-1$"], "The $q^2$ coefficient of $q\\prod(1-q^n)^{24}$."),
        mc("Worked examples", "$r_4(3)$, the number of ways to write $3$ as a sum of four integer squares (with signs and order), equals", "$32$", ["$8$", "$24$", "$16$"], "$8(1+3)$."),
        mc("Worked examples", "$\\tau(6)=$", "$\\tau(2)\\tau(3)=-6048$", ["$\\tau(2)+\\tau(3)$", "$0$", "$-1472$"], "Hecke multiplicativity."),
        mc("Theory and proofs", "The valence formula states that $\\sum\\operatorname{ord}$ weighted by $1,\\frac12,\\frac13$ equals", "$\\frac k{12}$", ["$k$", "$12k$", "$0$"], "Contour integral over the fundamental domain."),
        mc("Theory and proofs", "Hecke operators on cusp forms are", "commuting and self-adjoint for the Petersson inner product", ["nilpotent", "unbounded", "unrelated to coefficients"], "So there is an eigenbasis."),
        mc("Theory and proofs", "Deligne proved the Ramanujan conjecture $|\\tau(p)|\\le$", "$2p^{11/2}$", ["$p^{12}$", "$2p$", "$p$"], "Via the Weil conjectures."),
        mc("Common mistakes", "$E_2$ is", "only quasi-modular, so it is not in $M_2$", ["a weight $2$ modular form", "a cusp form", "equal to $\\Delta$"], "$\\dim M_2=0$."),
        mc("Common mistakes", "$\\tau(4)$ equals", "$\\tau(2)^2-2^{11}=-1472$ (not $\\tau(2)^2$)", ["$\\tau(2)^2=576$", "$2\\tau(2)$", "$\\tau(2)+\\tau(2)$"], "Prime power recursion."),
        mc("Common mistakes", "The congruence $\\tau(n)\\equiv\\sigma_{11}(n)$ holds modulo", "$691$ (numerator of $B_{12}$)", ["$12$", "$7$", "$1728$"], "$-24-2049=-3\\cdot691$.", true),
        mc("Quick reference", "$\\Delta=$", "$\\frac{E_4^3-E_6^2}{1728}=q\\prod(1-q^n)^{24}$", ["$E_4E_6$", "$E_{12}$", "$\\theta^{24}$"], "Weight $12$ cusp form."),
        mc("Quick reference", "By modularity the coefficients $a_p$ of an elliptic curve satisfy", "$|a_p|\\le2\\sqrt p$ (Hasse), the Ramanujan bound in weight $2$", ["$|a_p|\\le p$", "$a_p=0$", "$a_p>p$"], "$a_p=p+1-\\#E(\\mathbb F_p)$."),
      ],
    },
  );

  // ---- Figures: the fundamental domain of SL2(Z); the first coefficients of the discriminant tau(n). ----
  const domain = (() => {
    let inner = text(240, 14, "Fundamental domain of SL2(Z) in the upper half-plane", label("fg-ta", "middle", 11));
    const ox = 150; const oy = 150; const s = 100;
    inner += line(ox - 1.2 * s, oy, ox + 1.2 * s, oy, "fg-axis") + line(ox, oy, ox, 24, "fg-axis");
    inner += line(ox - 0.5 * s, oy - Math.sqrt(0.75) * s, ox - 0.5 * s, 28, "fg-a") + line(ox + 0.5 * s, oy - Math.sqrt(0.75) * s, ox + 0.5 * s, 28, "fg-a");
    let d = ""; for (let k = 0; k <= 30; k += 1) { const t = (Math.PI / 3) + ((Math.PI / 3) * k) / 30; d += `${k === 0 ? "M" : "L"}${FG.n(ox + Math.cos(t) * s)},${FG.n(oy - Math.sin(t) * s)} `; }
    inner += path(d, "fg-a") + circle(ox, oy - s, 4, "fg-fill-c") + circle(ox + 0.5 * s, oy - Math.sqrt(0.75) * s, 4, "fg-fill-b") + circle(ox - 0.5 * s, oy - Math.sqrt(0.75) * s, 4, "fg-fill-b");
    inner += text(ox + 8, oy - s + 4, "i", label("fg-tc", "start", 11)) + text(ox + 0.5 * s + 8, oy - Math.sqrt(0.75) * s + 14, "rho + 1", label("fg-tb", "start", 11)) + text(ox - 0.5 * s - 8, oy - Math.sqrt(0.75) * s + 14, "rho", label("fg-tb", "end", 11));
    inner += text(ox - 0.5 * s, oy + 14, "-1/2", label("fg-tm", "middle", 10)) + text(ox + 0.5 * s, oy + 14, "1/2", label("fg-tm", "middle", 10)) + text(ox, 36, "cusp at infinity", label("fg-tm", "middle", 9));
    inner += text(300, 56, "|Re z| <= 1/2 and |z| >= 1", label("fg-t", "start", 10)) + text(300, 74, "E_4 vanishes at rho (order 1)", label("fg-tb", "start", 10)) + text(300, 90, "E_6 vanishes at i (order 1)", label("fg-tc", "start", 10)) + text(300, 106, "Delta has no zero in the domain:", label("fg-ta", "start", 10)) + text(300, 120, "valence 12/12 = 1 at infinity", label("fg-ta", "start", 10));
    return FG.svg(inner, "The standard fundamental domain of the modular group in the upper half plane bounded by the vertical lines at real part minus one half and one half and by the unit circle, with the points i and the cube roots of unity marked", { w: 480, h: 176 });
  })();
  const tau = (() => {
    let inner = text(240, 14, "Ramanujan tau(n), the coefficients of the discriminant Delta", label("fg-ta", "middle", 11));
    const ox = 40; const oy = 90; const dx = 38;
    inner += line(ox - 6, oy, ox + 11 * dx, oy, "fg-axis");
    const t = [1, -24, 252, -1472, 4830, -6048, -16744, 84480, -113643, -115920, 534612];
    t.forEach((v, i) => { const n = i + 1; const h = Math.sign(v) * Math.sqrt(Math.abs(v)) * 0.07; inner += rect(ox + (n - 1) * dx + 6, h >= 0 ? oy - h : oy, dx - 12, Math.max(Math.abs(h), 1.5), v >= 0 ? "fg-fill-a" : "fg-fill-b") + text(ox + (n - 0.5) * dx, h >= 0 ? oy - h - 4 : oy + Math.abs(h) + 11, String(v), label("fg-tm", "middle", 8)); });
    inner += text(ox, 168, "n = 1 to 11 (square-root height scale); tau(6) = tau(2) tau(3) = -6048", label("fg-tm", "start", 8));
    inner += text(ox, 30, "blue: positive, orange: negative", label("fg-ta", "start", 10));
    return FG.svg(inner, "A bar chart of the first eleven coefficients of the Ramanujan discriminant function showing changing signs and rapidly growing sizes on a square root scale, with a note about the Hecke multiplicativity relations", { w: 480, h: 176 });
  })();
  FIGURES["modular-forms-eisenstein-series-the-discriminant-hecke-operators-ramanujan-tau-and-l-functions"] = [
    { section: "Key ideas", caption: "Every point of the upper half-plane is equivalent to one in this domain.", svg: domain },
    { section: "Worked examples", caption: "The first coefficients of the discriminant change sign and grow quickly, like n^(11/2) on average.", svg: tau },
  ];
})();
