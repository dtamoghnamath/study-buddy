// Free-response questions for guides added after the first library (batch 92: mathematics, graduate, Abstract algebra).

(() => {
  Object.assign(FREE_RESPONSE, {
    "solvable-and-simple-groups-derived-series-composition-series-jordan-holder-simplicity-of-a5": [
      fr(
        "(a) Compute the derived series of $S_4$ and say whether $S_4$ is solvable. (b) List a composition series and its factors. (c) Why does Jordan-Holder not tell you $\\mathbb Z/6\\cong S_3$?",
        "**(a)** $S_4'=A_4$ (order $12$), $A_4'=V_4$ (order $4$), $V_4'=1$. The series $24,12,4,1$ reaches $1$, so $S_4$ is solvable of derived length $3$.",
        "**(b)** $1\\triangleleft\\langle(12)(34)\\rangle\\triangleleft V_4\\triangleleft A_4\\triangleleft S_4$ with factors $\\mathbb Z/2,\\mathbb Z/2,\\mathbb Z/3,\\mathbb Z/2$.",
        "**(c)** Jordan-Holder says the multiset of factors is an invariant, not that it determines the group: $\\mathbb Z/6$ and $S_3$ both have factors $\\mathbb Z/2,\\mathbb Z/3$, but one is abelian and the other is not.",
      ),
      fr(
        "(a) Give the conjugacy class sizes of $A_5$. (b) Prove that $A_5$ is simple. (c) Why does this show the general quintic is not solvable by radicals?",
        "**(a)** $1,\\ 20$ ($3$-cycles), $15$ (double transpositions), $12$ and $12$ (two classes of $5$-cycles); total $60$.",
        "**(b)** A normal subgroup is a union of conjugacy classes containing $e$, so its order is $1$ plus a subset sum of $\\{12,12,15,20\\}$: $1,13,16,21,25,28,33,36,40,45,48,60$. Only $1$ and $60$ divide $60$, so the normal subgroup is trivial or all of $A_5$.",
        "**(c)** A polynomial is solvable by radicals iff its Galois group is solvable. The generic quintic has Galois group $S_5$, which contains the nonabelian simple group $A_5$ as a composition factor, so it is not solvable.",
      ),
    ],
    "rings-ideals-and-modules-submodules-quotients-structure-theorem-smith-normal-form-rational-canonical-form": [
      fr(
        "(a) State the structure theorem for finitely generated modules over a PID. (b) How many abelian groups have order $72$? (c) Find $\\mathbb Z^2/\\operatorname{im}\\begin{pmatrix}2&4\\\\6&8\\end{pmatrix}$.",
        "**(a)** $M\\cong R^r\\oplus R/(d_1)\\oplus\\cdots\\oplus R/(d_k)$ with $d_1\\mid d_2\\mid\\cdots\\mid d_k$, and the $r$ and $d_i$ are determined by $M$.",
        "**(b)** $72=2^3\\cdot3^2$; there are $3$ groups of order $8$ and $2$ of order $9$, so $3\\cdot2=6$.",
        "**(c)** $d_1=\\gcd(2,4,6,8)=2$ and $|\\det|=|16-24|=8$, so $d_2=4$. The quotient is $\\mathbb Z/2\\oplus\\mathbb Z/4$.",
      ),
      fr(
        "A linear operator has $V\\cong k[x]/(x-2)^2$ and another has $V\\cong k[x]/(x-2)\\oplus k[x]/(x-2)$. (a) Write the matrices. (b) Do they have the same characteristic polynomial? (c) Are they similar?",
        "**(a)** The first is the Jordan block $\\begin{pmatrix}2&1\\\\0&2\\end{pmatrix}$ and the second is $2I$.",
        "**(b)** Yes, both have characteristic polynomial $(x-2)^2$ (the product of the invariant factors).",
        "**(c)** No. Their minimal polynomials differ, $(x-2)^2$ versus $x-2$; the $k[x]$-modules are not isomorphic, and similarity of matrices is exactly isomorphism of these modules.",
      ),
    ],
    "pids-euclidean-domains-and-ufds-gaussian-integers-irreducible-versus-prime-failure-in-z-sqrt-minus-5": [
      fr(
        "(a) Show $6$ has two factorizations into irreducibles in $\\mathbb Z[\\sqrt{-5}]$. (b) Why are the factors irreducible? (c) Show that $2$ is irreducible but not prime.",
        "**(a)** $6=2\\cdot3=(1+\\sqrt{-5})(1-\\sqrt{-5})$.",
        "**(b)** The norm $N(a+b\\sqrt{-5})=a^2+5b^2$ is multiplicative and takes the values $4,9,6,6$ on these elements. No element has norm $2$ or $3$, so none of them splits into two nonunits, and the only units are $\\pm1$, so the factorizations are genuinely different.",
        "**(c)** $2$ is irreducible as above, but $2\\mid6=(1+\\sqrt{-5})(1-\\sqrt{-5})$ while $2$ divides neither factor ($\\frac{1\\pm\\sqrt{-5}}2\\notin\\mathbb Z[\\sqrt{-5}]$), so $2$ is not prime.",
      ),
      fr(
        "(a) Compute $\\gcd(11+3i,1+8i)$ in $\\mathbb Z[i]$. (b) Factor $13$ in $\\mathbb Z[i]$. (c) Which primes are sums of two squares, and why?",
        "**(a)** $11+3i=(1-i)(1+8i)+(2-4i)$, $1+8i=(-2+i)(2-4i)+(1-2i)$, and $2-4i=2(1-2i)$, so the gcd is $1-2i$.",
        "**(b)** $13=3^2+2^2=(3+2i)(3-2i)$.",
        "**(c)** $p=a^2+b^2=(a+bi)(a-bi)$ means $p$ splits in $\\mathbb Z[i]$, which happens exactly for $p=2$ and $p\\equiv1\\pmod4$. Primes $\\equiv3\\pmod4$ stay prime (norm $a^2+b^2=p$ has no solution), so they are not sums of two squares.",
      ),
    ],
    "field-extensions-degree-and-tower-law-minimal-polynomials-algebraic-closure-finite-fields-constructibility": [
      fr(
        "(a) Find the minimal polynomial of $\\sqrt2+\\sqrt3$ over $\\mathbb Q$. (b) Find $[\\mathbb Q(\\sqrt2,\\sqrt3):\\mathbb Q]$. (c) Explain why $\\mathbb Q(\\sqrt2+\\sqrt3)=\\mathbb Q(\\sqrt2,\\sqrt3)$.",
        "**(a)** With $x=\\sqrt2+\\sqrt3$, $x^2=5+2\\sqrt6$, so $(x^2-5)^2=24$ and $x^4-10x^2+1=0$, irreducible over $\\mathbb Q$.",
        "**(b)** $[\\mathbb Q(\\sqrt2):\\mathbb Q]=2$ and $\\sqrt3\\notin\\mathbb Q(\\sqrt2)$, so the tower law gives $2\\cdot2=4$.",
        "**(c)** $\\mathbb Q(\\sqrt2+\\sqrt3)\\subseteq\\mathbb Q(\\sqrt2,\\sqrt3)$ and it has degree $4$ (the minimal polynomial has degree $4$), so the two fields are equal.",
      ),
      fr(
        "(a) Why is it impossible to double the cube with straightedge and compass? (b) How many monic irreducible cubics are there over $\\mathbb F_2$? (c) Is the regular $17$-gon constructible?",
        "**(a)** It requires constructing $\\sqrt[3]2$, which has degree $3$ over $\\mathbb Q$ ($x^3-2$ is irreducible). Constructible numbers have degree a power of $2$, and $3$ is not.",
        "**(b)** $\\frac13(2^3-2)=2$, namely $x^3+x+1$ and $x^3+x^2+1$.",
        "**(c)** Yes: $\\varphi(17)=16=2^4$, and $17$ is a Fermat prime (Gauss).",
      ),
    ],
    "tensor-products-universal-property-extension-of-scalars-right-exactness-hom-tensor-adjunction-kronecker-product": [
      fr(
        "(a) Compute $\\mathbb Z/4\\otimes\\mathbb Z/6$ and $\\mathbb Z/2\\otimes\\mathbb Z/3$. (b) Why is $\\mathbb Q\\otimes_{\\mathbb Z}\\mathbb Z/n=0$? (c) What is $\\dim(\\mathbb R^2\\otimes\\mathbb R^3)$?",
        "**(a)** $\\mathbb Z/m\\otimes\\mathbb Z/n\\cong\\mathbb Z/\\gcd(m,n)$, so $\\mathbb Z/4\\otimes\\mathbb Z/6\\cong\\mathbb Z/2$ and $\\mathbb Z/2\\otimes\\mathbb Z/3=0$.",
        "**(b)** For $q\\otimes a$, write $q=n\\cdot\\frac qn$; then $q\\otimes a=\\frac qn\\otimes na=\\frac qn\\otimes0=0$.",
        "**(c)** $2\\cdot3=6$, with basis $e_i\\otimes f_j$.",
      ),
      fr(
        "(a) Show tensoring is not left exact using $0\\to\\mathbb Z\\xrightarrow2\\mathbb Z\\to\\mathbb Z/2\\to0$. (b) Is $e_1\\otimes f_1+e_2\\otimes f_2$ a pure tensor? (c) Find $\\det$ and trace of $A\\otimes B$ for $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$, $B=\\operatorname{diag}(1,2,3)$.",
        "**(a)** Tensoring with $\\mathbb Z/2$ turns multiplication by $2$ into the zero map $\\mathbb Z/2\\to\\mathbb Z/2$, which is not injective, although $\\mathbb Z\\xrightarrow2\\mathbb Z$ is.",
        "**(b)** No. Its coefficient matrix is the identity, of rank $2$; a pure tensor $u\\otimes v$ has rank $1$.",
        "**(c)** $\\operatorname{tr}=5\\cdot6=30$ and $\\det=(\\det A)^3(\\det B)^2=(-2)^3\\cdot6^2=-288$.",
      ),
    ],
    "noetherian-rings-ascending-chain-condition-hilbert-basis-theorem-primary-decomposition-nakayama-lemma": [
      fr(
        "(a) State three equivalent definitions of Noetherian. (b) Show $k[x_1,x_2,\\dots]$ is not Noetherian. (c) What does the Hilbert basis theorem say?",
        "**(a)** Ascending chains of ideals stabilize; every nonempty set of ideals has a maximal element; every ideal is finitely generated.",
        "**(b)** $(x_1)\\subsetneq(x_1,x_2)\\subsetneq(x_1,x_2,x_3)\\subsetneq\\cdots$ is strictly increasing forever, since $x_{n+1}\\notin(x_1,\\dots,x_n)$.",
        "**(c)** If $R$ is Noetherian then so is $R[x]$; hence $k[x_1,\\dots,x_n]$ is Noetherian and every algebraic set is cut out by finitely many polynomials.",
      ),
      fr(
        "(a) Write $(12)\\subset\\mathbb Z$ as a primary decomposition. (b) Show $(x^2,xy)=(x)\\cap(x^2,y)$ in $k[x,y]$. (c) What geometric feature does the second component represent?",
        "**(a)** $(12)=(4)\\cap(3)$, with $(4)$ and $(3)$ primary.",
        "**(b)** An element $xf$ of $(x)$ lies in $(x^2,y)$ iff $xf=0$ in $k[x,y]/(x^2,y)$ (basis $1,x$), iff $f$ has zero constant term, i.e. $f\\in(x,y)$. So the intersection is $x(x,y)=(x^2,xy)$.",
        "**(c)** $(x)$ is the $y$-axis; the component $(x^2,y)$ has radical $(x,y)$, the origin, so it is an embedded point on the axis.",
      ),
    ],
  });
})();
