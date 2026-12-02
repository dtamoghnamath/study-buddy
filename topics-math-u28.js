// Built-in topics (Mathematics, undergraduate, Introductory abstract algebra, part 2): polynomial rings;
// homomorphisms and the isomorphism theorems.
(() => {
  const { text, arrow, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "polynomial-rings-division-algorithm-irreducibles-eisenstein-quotient-fields",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Polynomial Rings: Division Algorithm, Irreducibles, Eisenstein's Criterion and Quotient Fields",
      keywords: ["polynomial rings over a field", "division algorithm for polynomials", "remainder theorem and factor theorem for polynomials over a field", "polynomial gcd by the euclidean algorithm", "irreducible polynomials over a field", "eisenstein's criterion", "eisensteins criterion", "quotient of a polynomial ring is a field", "irreducible polynomials over finite fields", "number of roots of a polynomial over a field", "unique factorization in polynomial rings", "constructing finite fields from polynomials"],
      intro: [
        "Polynomials over a field $F$ behave a great deal like the integers: they have a division algorithm, greatest common divisors found by Euclid's algorithm, irreducible polynomials that play the role of primes, and unique factorization. The ring $F[x]$ is therefore the natural place to see how number-theory ideas extend to other settings.",
        "Whether a polynomial is irreducible depends on the field: $x^2+1$ cannot be factored over $\\mathbb R$ but splits over $\\mathbb C$, and over finite fields the answer depends on the arithmetic of the field. The payoff is a recipe for building new fields: quotient by an irreducible polynomial.",
        "This guide gives the division algorithm and its consequences (remainder and factor theorems, root counting), polynomial gcds, irreducibility over different fields, Eisenstein's criterion, and the construction of fields as $F[x]/(p)$.",
      ],
      key: [
        "**The ring $F[x]$.** For a field $F$, $\\deg(fg)=\\deg f+\\deg g$. The units are the nonzero constants, and $F[x]$ is an integral domain.",
        "**Division algorithm.** For $f,g\\in F[x]$ with $g\\ne0$ there are unique $q,r$ with $f=qg+r$ and $\\deg r<\\deg g$. For $f=x^3-2x^2-x+2$ and $g=x-2$: $q=x^2-1$, $r=0$.",
        "**Remainder and factor theorems.** The remainder of $f$ on division by $x-a$ is $f(a)$, so $x-a$ divides $f$ iff $f(a)=0$. Here $f(2)=8-8-2+2=0$ and $f=(x-2)(x-1)(x+1)$.",
        "**Root counting.** A nonzero polynomial of degree $n$ over a field has at most $n$ roots. This can fail over rings with zero divisors: $x^2-1$ has the four roots $1,3,5,7$ in $\\mathbb Z/8$.",
        "**Euclid's algorithm.** $\\gcd(x^3-1,x^2-1)$ over $\\mathbb Q$: $x^3-1=x\\cdot(x^2-1)+(x-1)$ and $x^2-1=(x+1)(x-1)$, so the gcd is $x-1$.",
        "**Irreducibility depends on the field.** $x^2+1$ is irreducible over $\\mathbb R$ and over $\\mathbb F_3$, equals $(x-i)(x+i)$ over $\\mathbb C$, equals $(x+1)^2$ over $\\mathbb F_2$, and equals $(x-2)(x+2)$ over $\\mathbb F_5$ (since $2^2+1=5\\equiv0$). A polynomial of degree $2$ or $3$ is irreducible over a field iff it has no root there.",
        "**Unique factorization.** Every nonconstant polynomial over a field is a product of irreducibles, uniquely up to order and constant factors. Warning: degree $4$ can fail the root test, since $x^4+4=(x^2+2x+2)(x^2-2x+2)$ has no rational roots yet is reducible.",
        "**Quotient fields.** $F[x]/(p)$ is a field iff $p$ is irreducible. Its elements are the polynomials of degree less than $\\deg p$. $\\mathbb R[x]/(x^2+1)\\cong\\mathbb C$; $\\mathbb F_2[x]/(x^2+x+1)$ is the field with $4$ elements; $\\mathbb F_5[x]/(x^2+2)$ is a field with $25$ elements because $-2\\equiv3$ is not a square modulo $5$. **Counting irreducibles.** The number of monic irreducible quadratics over $\\mathbb F_p$ is $\\frac{p^2-p}2$: $1,3,10,21$ for $p=2,3,5,7$. Over $\\mathbb F_3$ they are $x^2+1$, $x^2+x+2$, $x^2+2x+2$.",
        "**Eisenstein's criterion.** If a prime $p$ divides every coefficient of $f\\in\\mathbb Z[x]$ except the leading one, and $p^2$ does not divide the constant term, then $f$ is irreducible over $\\mathbb Q$. For example $x^3+2x+2$ with $p=2$.",
      ],
      theory: [
        "**Proof of the division algorithm.** Induct on $\\deg f$. If $\\deg f<\\deg g$, take $q=0$, $r=f$. Otherwise subtract $\\frac{a_n}{b_m}x^{n-m}g$ from $f$ to cancel the leading term, lowering the degree, and apply the hypothesis. Uniqueness follows because $qg+r=q'g+r'$ gives $(q-q')g=r'-r$, which has degree below $\\deg g$ unless both sides vanish.",
        "**Why the remainder is $f(a)$.** Writing $f=q\\cdot(x-a)+r$ with $r$ constant and substituting $x=a$ gives $f(a)=r$. The root bound follows: each root gives a factor $x-a$, and degrees add.",
        "**Why $F[x]/(p)$ is a field when $p$ is irreducible.** If $f\\not\\equiv0$ modulo $p$, then $\\gcd(f,p)=1$ (a common divisor of positive degree would be $p$ itself, which does not divide $f$). Euclid's algorithm gives $uf+vp=1$, so $uf\\equiv1$ and $f$ is invertible.",
        "**Why Eisenstein works.** Suppose $f=gh$ factors with both of positive degree. Reducing modulo $p$, $\\bar f=a_nx^n$ is a single power, so $\\bar g$ and $\\bar h$ are powers of $x$ and both constant terms are divisible by $p$; then $p^2$ divides $f(0)$, a contradiction.",
      ],
      proofs: [
        "**Dividing.** $x^3-2x^2-x+2=(x-2)(x^2-1)$: $(x-2)x^2=x^3-2x^2$, remainder $-x+2$, then $(x-2)(-1)=-x+2$, remainder $0$. So $f=(x-2)(x-1)(x+1)$.",
        "**Four roots modulo 8.** $1^2=1$, $3^2=9\\equiv1$, $5^2=25\\equiv1$, $7^2=49\\equiv1$ modulo $8$, so $x^2-1$ has four roots in $\\mathbb Z/8$. The root bound holds in fields, and $\\mathbb Z/8$ is not a field (it has zero divisors).",
        "**$x^2+1$ over several fields.** Over $\\mathbb F_5$: $2^2+1=5\\equiv0$, so $(x-2)(x+2)=x^2-4\\equiv x^2+1$. Over $\\mathbb F_3$: $0^2+1=1$, $1^2+1=2$, $2^2+1=5\\equiv2$, so no root and $x^2+1$ is irreducible. Over $\\mathbb F_2$: $(x+1)^2=x^2+2x+1=x^2+1$.",
        "**Sophie Germain's factorization.** $(x^2+2x+2)(x^2-2x+2)=(x^2+2)^2-(2x)^2=x^4+4x^2+4-4x^2=x^4+4$. A rational root test finds no roots (the candidates $\\pm1,\\pm2,\\pm4$ all fail), so the root test alone would wrongly suggest irreducibility.",
        "**A field with 25 elements.** Squares modulo $5$ are $0,1,4$, and $-2\\equiv3$ is not among them, so $x^2+2$ has no root and is irreducible over $\\mathbb F_5$. Therefore $\\mathbb F_5[x]/(x^2+2)$, with elements $a+bx$ for $a,b\\in\\mathbb F_5$, is a field with $5^2=25$ elements.",
        "**Eisenstein and counting.** For $x^3+2x+2$, $p=2$ divides $0,2,2$ (the non-leading coefficients), does not divide $1$, and $4\\nmid2$, so it is irreducible over $\\mathbb Q$. Over $\\mathbb F_3$ the monic quadratics without roots are exactly $x^2+1$, $x^2+x+2$, $x^2+2x+2$, matching $\\frac{9-3}2=3$.",
      ],
      example: [
        "**Error-correcting codes.** Reed-Solomon codes (used in QR codes, CDs and deep-space communication) are built from polynomials over finite fields, and encoding and decoding use the division algorithm and polynomial gcds.",
        "**Constructing new number systems.** Adjoining a root of an irreducible polynomial builds $\\mathbb C$ from $\\mathbb R$, and extension fields of $\\mathbb Q$ such as $\\mathbb Q(\\sqrt2)=\\mathbb Q[x]/(x^2-2)$.",
        "**Computer algebra.** Polynomial factorization over $\\mathbb Z$ and finite fields underlies symbolic computation, cryptography (AES uses arithmetic in $\\mathbb F_2[x]/(x^8+x^4+x^3+x+1)$) and the classification of roots.",
      ],
      mistakes: [
        "Declaring a polynomial irreducible because it has no roots, which is valid only for degree $2$ or $3$.",
        "Forgetting that irreducibility depends on the field: $x^2+1$ is irreducible over $\\mathbb R$ but not over $\\mathbb C$.",
        "Using the root bound in a ring that is not an integral domain.",
        "Applying Eisenstein with a prime that divides the leading coefficient, or with $p^2$ dividing the constant term.",
        "Treating $F[x]/(p)$ as a field when $p$ is reducible; it then has zero divisors.",
      ],
      formulas: [
        "$f=qg+r$, $\\deg r<\\deg g$",
        "$f\\bmod(x-a)=f(a)$",
        "$\\deg f=n\\Rightarrow$ at most $n$ roots over a field",
        "$F[x]/(p)$ field $\\iff p$ irreducible",
        "monic irreducible quadratics over $\\mathbb F_p$: $\\frac{p^2-p}2$",
      ],
      deep: {
        intro: [
          "**Gauss's lemma.** A primitive polynomial in $\\mathbb Z[x]$ (coefficients with gcd $1$) that is irreducible over $\\mathbb Z$ stays irreducible over $\\mathbb Q$. So factorization over $\\mathbb Q$ reduces to factorization over $\\mathbb Z$, and $\\mathbb Z[x]$ is a unique factorization domain although it is not a principal ideal domain.",
          "**Cyclotomic polynomials.** $\\Phi_p(x)=x^{p-1}+\\cdots+x+1$ is irreducible over $\\mathbb Q$ for prime $p$: substitute $x\\mapsto x+1$ to get $\\frac{(x+1)^p-1}x$, whose coefficients $\\binom pk$ satisfy Eisenstein at $p$.",
          "**Finite fields and roots.** Over $\\mathbb F_p$, $x^p-x=\\prod_{a\\in\\mathbb F_p}(x-a)$, a polynomial form of Fermat's little theorem. In general $x^{q}-x$ splits over $\\mathbb F_q$, and $\\mathbb F_{p^k}$ is the splitting field of $x^{p^k}-x$.",
        ],
        key: [
          "**Gauss's lemma** links $\\mathbb Z[x]$ and $\\mathbb Q[x]$.",
          "**Cyclotomic polynomials** are irreducible by Eisenstein after a shift.",
          "**$x^p-x$** encodes Fermat's theorem.",
        ],
        example: [
          "**Shift.** $\\Phi_3(x+1)=x^2+3x+3$, Eisenstein at $3$.",
          "**Fermat.** Over $\\mathbb F_3$: $x^3-x=x(x-1)(x+1)$.",
          "**UFD not PID.** The ideal $(2,x)$ in $\\mathbb Z[x]$ is not principal.",
        ],
        mistakes: [
          "Applying Eisenstein directly to $\\Phi_p$ without the shift.",
          "Assuming every UFD is a principal ideal domain.",
          "Forgetting that primitive means the coefficients have gcd $1$.",
        ],
        formulas: [
          "$x^p-x=\\prod_{a\\in\\mathbb F_p}(x-a)$",
          "$\\Phi_p(x+1)=\\frac{(x+1)^p-1}x$",
          "$\\mathbb Z[x]$: UFD but not PID",
        ],
      },
      quiz: [
        mc("Basics", "The division algorithm for polynomials gives $f=qg+r$ with", "$\\deg r<\\deg g$", ["$r=0$", "$\\deg r=\\deg g$", "$\\deg q=0$"], "Like the integers, the remainder is smaller."),
        mc("Basics", "The remainder of $f$ on division by $x-a$ is", "$f(a)$", ["$f'(a)$", "$a$", "$0$"], "The remainder theorem."),
        mc("Key ideas", "A nonzero polynomial of degree $n$ over a field has", "at most $n$ roots", ["exactly $n$ roots", "at least $n$ roots", "no roots"], "Each root gives a linear factor."),
        mc("Key ideas", "$F[x]/(p)$ is a field iff", "$p$ is irreducible", ["$p$ has degree $2$", "$p$ has a root", "$p$ is monic"], "Otherwise there are zero divisors."),
        mc("Worked examples", "$x^2+1$ over $\\mathbb F_5$ factors as", "$(x-2)(x+2)$", ["is irreducible", "$(x+1)^2$", "$(x-1)(x+1)$"], "$2^2+1=5\\equiv0$."),
        mc("Worked examples", "The polynomial $x^4+4$ over $\\mathbb Q$ is", "reducible, $(x^2+2x+2)(x^2-2x+2)$", ["irreducible", "a perfect square", "constant"], "No rational root, yet it factors."),
        mc("Worked examples", "$\\mathbb F_5[x]/(x^2+2)$ is a field with how many elements?", "$25$", ["$10$", "$5$", "$7$"], "Elements $a+bx$, $a,b\\in\\mathbb F_5$.", true),
        mc("Theory and proofs", "A polynomial of degree $3$ over a field is irreducible iff", "it has no root in the field", ["it has a repeated root", "it is monic", "its constant term is $0$"], "A reducible cubic has a linear factor."),
        mc("Theory and proofs", "To prove $F[x]/(p)$ is a field one shows that nonzero residues have inverses by using", "Euclid's algorithm to write $uf+vp=1$", ["the root bound", "Eisenstein's criterion", "induction on $\\deg f$"], "$\\gcd(f,p)=1$."),
        mc("Theory and proofs", "Eisenstein's criterion applies to $x^3+2x+2$ at $p=2$ and shows it is", "irreducible over $\\mathbb Q$", ["reducible", "equal to $(x+1)^3$", "a unit"], "$2\\mid0,2,2$, $2\\nmid1$, $4\\nmid2$.", true),
        mc("Common mistakes", "Irreducibility of a polynomial", "depends on the field", ["is the same over every field", "holds iff it has no roots (all degrees)", "is automatic for degree $2$"], "$x^2+1$: irreducible over $\\mathbb R$, not over $\\mathbb C$."),
        mc("Common mistakes", "In $\\mathbb Z/8$, $x^2-1$ has", "four roots, because $\\mathbb Z/8$ is not a field", ["two roots", "no roots", "eight roots"], "$1,3,5,7$."),
        mc("Common mistakes", "A monic irreducible quadratic over $\\mathbb F_3$ is", "$x^2+1$", ["$x^2-1$", "$x^2+2$", "$x^2$"], "$x^2+2\\equiv x^2-1=(x-1)(x+1)$.", true),
        mc("Quick reference", "$\\mathbb R[x]/(x^2+1)$ is isomorphic to", "$\\mathbb C$", ["$\\mathbb R\\times\\mathbb R$", "$\\mathbb Q$", "$\\mathbb Z$"], "$x\\mapsto i$."),
        mc("Quick reference", "$\\gcd(x^3-1,x^2-1)$ over $\\mathbb Q$ is", "$x-1$", ["$x+1$", "$1$", "$x^2-1$"], "By Euclid's algorithm."),
      ],
    },
    {
      id: "homomorphisms-kernels-isomorphism-theorems-quotient-groups-and-rings",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Homomorphisms and Isomorphism Theorems: Kernels, Images, Quotient Groups and Rings",
      keywords: ["kernel and image of a homomorphism", "first isomorphism theorem", "second and third isomorphism theorems", "ring homomorphism kernel is an ideal", "evaluation homomorphism of polynomials", "homomorphisms from z mod m to z mod n", "isomorphic groups invariants", "cayley's theorem", "cayleys theorem", "correspondence theorem for subgroups", "homomorphism preserves identity and inverses", "chinese remainder theorem as an isomorphism"],
      intro: [
        "A **homomorphism** is a map between algebraic structures that respects the operation: it translates the structure of one into the structure of the other. Reducing integers modulo $n$, taking the determinant of a matrix, and taking the sign of a permutation are all homomorphisms, and recognizing them is the key to comparing and simplifying structures.",
        "Every homomorphism comes with a **kernel**, the elements sent to the identity, and an **image**. The **first isomorphism theorem** says the image is exactly the quotient of the domain by the kernel, so every homomorphism is 'a quotient followed by an inclusion'. That ties together everything in this field: normal subgroups, ideals and quotient structures.",
        "This guide defines homomorphisms and isomorphisms for groups and rings, develops kernels and images, states and proves the isomorphism theorems with worked examples, and shows how to prove two structures are not isomorphic.",
      ],
      key: [
        "**Definition.** A homomorphism of groups is $\\varphi:G\\to H$ with $\\varphi(ab)=\\varphi(a)\\varphi(b)$. Then $\\varphi(e)=e$ and $\\varphi(a^{-1})=\\varphi(a)^{-1}$. An **isomorphism** is a bijective homomorphism; isomorphic groups have the same structure.",
        "**Kernel and image.** $\\ker\\varphi=\\{g:\\varphi(g)=e\\}$ is a **normal** subgroup of $G$, and $\\operatorname{im}\\varphi$ is a subgroup of $H$. $\\varphi$ is injective iff $\\ker\\varphi=\\{e\\}$.",
        "**Examples.** $\\det:GL_n(\\mathbb R)\\to\\mathbb R^\\times$ with kernel $SL_n$. $\\exp:(\\mathbb R,+)\\to(\\mathbb R_{>0},\\cdot)$, an isomorphism. $\\operatorname{sign}:S_n\\to\\{\\pm1\\}$ with kernel $A_n$. Reduction $\\mathbb Z\\to\\mathbb Z/n$ with kernel $n\\mathbb Z$. Reduction $\\mathbb Z/12\\to\\mathbb Z/4$ with kernel $\\{0,4,8\\}$. And $z\\mapsto e^z$ from $(\\mathbb C,+)$ to $(\\mathbb C^\\times,\\cdot)$ with kernel $2\\pi i\\mathbb Z$.",
        "**A non-example.** $x\\mapsto x^2$ on $(\\mathbb Z,+)$ is not a homomorphism: $\\varphi(1+1)=4$ but $\\varphi(1)+\\varphi(1)=2$.",
        "**First isomorphism theorem.** $G/\\ker\\varphi\\cong\\operatorname{im}\\varphi$ via $g\\ker\\varphi\\mapsto\\varphi(g)$. So $S_3/A_3\\cong\\{\\pm1\\}$, $(\\mathbb Z/12)/\\{0,4,8\\}\\cong\\mathbb Z/4$ and $GL_n/SL_n\\cong\\mathbb R^\\times$. Counting: $|G|=|\\ker\\varphi|\\cdot|\\operatorname{im}\\varphi|$, e.g. $6=3\\cdot2$ and $12=3\\cdot4$.",
        "**Second isomorphism theorem.** For $H\\le G$ and $N\\trianglelefteq G$: $HN/N\\cong H/(H\\cap N)$. In $\\mathbb Z$ with $H=4\\mathbb Z$, $N=6\\mathbb Z$: $HN=2\\mathbb Z$ and $H\\cap N=12\\mathbb Z$, so $2\\mathbb Z/6\\mathbb Z\\cong4\\mathbb Z/12\\mathbb Z$ (both of order $3$). **Third isomorphism theorem and correspondence.** For $N\\le M$ both normal in $G$: $(G/N)/(M/N)\\cong G/M$, e.g. $(\\mathbb Z/12)/\\langle4\\rangle\\cong\\mathbb Z/4$. The subgroups of $G/N$ correspond to the subgroups of $G$ containing $N$: the six subgroups of $\\mathbb Z/12$ correspond to the divisors of $12$.",
        "**Rings.** A ring homomorphism preserves $+$, $\\cdot$ and $1$. Its kernel is an **ideal** and $R/\\ker\\varphi\\cong\\operatorname{im}\\varphi$. The evaluation map $f\\mapsto f(a)$ from $R[x]$ to $R$ has kernel $(x-a)$ (the factor theorem), so $R[x]/(x-a)\\cong R$. The map $x\\mapsto i$ from $\\mathbb R[x]$ onto $\\mathbb C$ has kernel $(x^2+1)$, so $\\mathbb R[x]/(x^2+1)\\cong\\mathbb C$.",
        "**The Chinese Remainder Theorem as an isomorphism.** For coprime $m,n$ the map $\\mathbb Z\\to\\mathbb Z/m\\times\\mathbb Z/n$, $a\\mapsto(a\\bmod m,a\\bmod n)$ is onto with kernel $mn\\mathbb Z$, so $\\mathbb Z/mn\\cong\\mathbb Z/m\\times\\mathbb Z/n$. Example: $\\mathbb Z/6\\cong\\mathbb Z/2\\times\\mathbb Z/3$.",
        "**Telling groups apart.** Isomorphic groups have the same order, the same number of elements of each order, and are both abelian or both not. So $\\mathbb Z/4\\not\\cong V_4$ (one has elements of order $4$), and $\\mathbb Z/6\\not\\cong S_3$ (one is abelian). **Cayley's theorem:** $g\\mapsto(x\\mapsto gx)$ is an injective homomorphism $G\\to\\operatorname{Sym}(G)$.",
      ],
      theory: [
        "**Why $\\varphi(e)=e$.** $\\varphi(e)=\\varphi(ee)=\\varphi(e)\\varphi(e)$, and cancelling gives $\\varphi(e)=e$. Then $\\varphi(a)\\varphi(a^{-1})=\\varphi(e)=e$ shows $\\varphi(a^{-1})=\\varphi(a)^{-1}$.",
        "**Why the kernel is normal.** If $k\\in\\ker\\varphi$ and $g\\in G$, then $\\varphi(gkg^{-1})=\\varphi(g)\\,e\\,\\varphi(g)^{-1}=e$, so $gkg^{-1}\\in\\ker\\varphi$. Conversely every normal subgroup is a kernel: the quotient map $G\\to G/N$ has kernel $N$.",
        "**Why injective iff trivial kernel.** $\\varphi(a)=\\varphi(b)$ iff $\\varphi(ab^{-1})=e$ iff $ab^{-1}\\in\\ker\\varphi$. So injectivity is equivalent to $\\ker\\varphi=\\{e\\}$.",
        "**Proof of the first isomorphism theorem.** The cosets of $K=\\ker\\varphi$ are the fibres of $\\varphi$: $aK=bK$ iff $\\varphi(a)=\\varphi(b)$. So $aK\\mapsto\\varphi(a)$ is well defined and injective; it is onto the image by definition, and it is a homomorphism because $\\varphi$ is. The same proof works for rings with ideals.",
      ],
      proofs: [
        "**Reduction $\\mathbb Z/12\\to\\mathbb Z/4$.** $(a+b)\\bmod12\\bmod4=(a\\bmod4+b\\bmod4)\\bmod4$, so $a\\mapsto a\\bmod4$ is a homomorphism. It is onto and has kernel $\\{0,4,8\\}$. The four fibres are $\\{0,4,8\\},\\{1,5,9\\},\\{2,6,10\\},\\{3,7,11\\}$, the cosets of the kernel, matching $12=3\\cdot4$.",
        "**The sign map.** $\\operatorname{sign}:S_3\\to\\{\\pm1\\}$ sends even permutations to $1$ and odd ones to $-1$. The kernel is $A_3=\\{e,(123),(132)\\}$. Since the image has $2$ elements and the kernel $3$, $|S_3|=6$ and $S_3/A_3\\cong\\{\\pm1\\}\\cong\\mathbb Z/2$.",
        "**The determinant.** $\\det(AB)=\\det A\\det B$, so $\\det$ is a homomorphism $GL_n(\\mathbb R)\\to\\mathbb R^\\times$ onto $\\mathbb R^\\times$, with kernel $SL_n(\\mathbb R)$ (determinant $1$), hence $GL_n/SL_n\\cong\\mathbb R^\\times$.",
        "**$\\mathbb Z/6\\cong\\mathbb Z/2\\times\\mathbb Z/3$.** The map $a\\mapsto(a\\bmod2,a\\bmod3)$ sends $0,1,2,3,4,5$ to $(0,0),(1,1),(0,2),(1,0),(0,1),(1,2)$: six different pairs, so it is a bijective homomorphism (an isomorphism).",
        "**Evaluation.** $f\\mapsto f(a)$ is a ring homomorphism $\\mathbb R[x]\\to\\mathbb R$ (it respects sums and products of polynomials), onto, with kernel the multiples of $x-a$ by the factor theorem. So $\\mathbb R[x]/(x-a)\\cong\\mathbb R$.",
        "**Non-isomorphic groups.** $\\mathbb Z/4$ has an element of order $4$ and $V_4$ does not, so no isomorphism exists. $\\mathbb Z/6$ is abelian while $S_3$ is not ($(12)(23)\\ne(23)(12)$), so they are different although both have order $6$.",
      ],
      example: [
        "**Simplifying problems.** A homomorphism lets you compute in a simpler structure and lift the answer: reducing modulo $n$, taking determinants, or checking parity of permutations each throw away detail while keeping the structure you care about.",
        "**Representations.** In physics and chemistry, a representation is a homomorphism from a symmetry group into a group of matrices, which turns abstract symmetry into computable linear algebra.",
        "**Cryptography.** The homomorphic property $E(a)E(b)=E(a+b)$ of schemes such as ElGamal lets computations be done on encrypted data; the structure is exactly that of a group homomorphism.",
      ],
      mistakes: [
        "Checking only that a map is bijective or only that it preserves one operation. An isomorphism must be a bijective homomorphism.",
        "Believing groups of the same order are isomorphic. $\\mathbb Z/6$ and $S_3$ are not.",
        "Forgetting that the kernel must be normal, so not every subgroup is a kernel.",
        "Using a map like $x\\mapsto x^2$ on $(\\mathbb Z,+)$ without checking the homomorphism property.",
        "Confusing the image of a ring homomorphism (a subring) with an ideal; images are not ideals in general.",
      ],
      formulas: [
        "$\\varphi(ab)=\\varphi(a)\\varphi(b)$, $\\varphi(e)=e$",
        "$G/\\ker\\varphi\\cong\\operatorname{im}\\varphi$; $|G|=|\\ker\\varphi||\\operatorname{im}\\varphi|$",
        "$HN/N\\cong H/(H\\cap N)$; $(G/N)/(M/N)\\cong G/M$",
        "$R[x]/(x-a)\\cong R$; $\\mathbb R[x]/(x^2+1)\\cong\\mathbb C$",
        "$\\mathbb Z/mn\\cong\\mathbb Z/m\\times\\mathbb Z/n$ for $\\gcd(m,n)=1$",
      ],
      deep: {
        intro: [
          "**Universal property of the quotient.** If $N\\le\\ker\\varphi$, then $\\varphi$ factors uniquely through $G/N$: there is a unique homomorphism $\\bar\\varphi:G/N\\to H$ with $\\varphi=\\bar\\varphi\\circ\\pi$. This is how maps out of quotients are defined and why 'well defined' is the main thing to check.",
          "**Automorphisms.** An isomorphism from a group to itself is an automorphism; the automorphisms of $G$ form a group $\\operatorname{Aut}(G)$. For $\\mathbb Z/n$ it is $(\\mathbb Z/n)^\\times$ (multiplication by a unit), and conjugation by an element gives an inner automorphism with kernel the center.",
          "**Exact sequences.** A sequence $1\\to N\\to G\\to Q\\to1$ with $N$ the kernel of $G\\to Q$ says $G$ is built from $N$ and $Q$. Different groups can have the same $N$ and $Q$: both $\\mathbb Z/6$ and $S_3$ are extensions of $\\mathbb Z/2$ by $\\mathbb Z/3$.",
        ],
        key: [
          "**Universal property:** maps out of $G/N$ are maps out of $G$ killing $N$.",
          "**Automorphisms** of $\\mathbb Z/n$ are multiplications by units.",
          "**Extensions** assemble a group from a normal subgroup and a quotient.",
        ],
        example: [
          "**Factoring.** The map $\\mathbb Z\\to\\mathbb Z/4$ factors through $\\mathbb Z/12$ because $12\\mathbb Z\\subseteq4\\mathbb Z$.",
          "**Automorphisms.** $\\operatorname{Aut}(\\mathbb Z/12)$ has $\\varphi(12)=4$ elements.",
          "**Extensions.** $1\\to\\mathbb Z/3\\to S_3\\to\\mathbb Z/2\\to1$.",
        ],
        mistakes: [
          "Defining a map on a quotient through representatives without checking independence.",
          "Thinking $\\operatorname{Aut}(\\mathbb Z/n)$ is $\\mathbb Z/n$.",
          "Assuming an extension of $\\mathbb Z/2$ by $\\mathbb Z/3$ must be abelian.",
        ],
        formulas: [
          "$N\\le\\ker\\varphi\\Rightarrow\\varphi=\\bar\\varphi\\circ\\pi$",
          "$\\operatorname{Aut}(\\mathbb Z/n)\\cong(\\mathbb Z/n)^\\times$",
          "$1\\to N\\to G\\to Q\\to1$",
        ],
      },
      quiz: [
        mc("Basics", "A group homomorphism $\\varphi$ satisfies", "$\\varphi(ab)=\\varphi(a)\\varphi(b)$", ["$\\varphi(a+b)=\\varphi(a)\\varphi(b)$ always", "$\\varphi(a)=a$", "$\\varphi(ab)=\\varphi(a)+\\varphi(b)$ always"], "It respects the group operations."),
        mc("Basics", "An isomorphism is a homomorphism that is", "bijective", ["injective only", "surjective only", "the identity"], "It is a perfect translation."),
        mc("Key ideas", "The kernel of a homomorphism is", "a normal subgroup", ["any subgroup", "the image", "the whole group always"], "$\\varphi(gkg^{-1})=e$."),
        mc("Key ideas", "A homomorphism is injective iff its kernel is", "trivial", ["the whole group", "normal", "cyclic"], "$\\varphi(a)=\\varphi(b)\\iff ab^{-1}\\in\\ker\\varphi$."),
        mc("Worked examples", "The kernel of $\\operatorname{sign}:S_3\\to\\{\\pm1\\}$ is", "$A_3$, the even permutations", ["$\\{e\\}$", "$S_3$", "$\\{e,(12)\\}$"], "$\\{e,(123),(132)\\}$."),
        mc("Worked examples", "$\\mathbb Z/12\\to\\mathbb Z/4$, $a\\mapsto a\\bmod4$ has kernel", "$\\{0,4,8\\}$", ["$\\{0\\}$", "$\\{0,3,6,9\\}$", "$\\{0,6\\}$"], "The multiples of $4$."),
        mc("Worked examples", "$\\det:GL_n(\\mathbb R)\\to\\mathbb R^\\times$ has kernel", "$SL_n(\\mathbb R)$", ["$O_n$", "$\\{I\\}$", "$\\mathbb R^\\times$"], "Matrices of determinant $1$.", true),
        mc("Theory and proofs", "The first isomorphism theorem says", "$G/\\ker\\varphi\\cong\\operatorname{im}\\varphi$", ["$G\\cong\\operatorname{im}\\varphi$", "$G/\\operatorname{im}\\varphi\\cong\\ker\\varphi$", "$\\ker\\varphi\\cong\\operatorname{im}\\varphi$"], "The fibres of $\\varphi$ are the cosets."),
        mc("Theory and proofs", "For a homomorphism of finite groups, $|G|=$", "$|\\ker\\varphi|\\cdot|\\operatorname{im}\\varphi|$", ["$|\\ker\\varphi|+|\\operatorname{im}\\varphi|$", "$|\\operatorname{im}\\varphi|$", "$|\\ker\\varphi|^2$"], "Cosets of the kernel are the fibres."),
        mc("Theory and proofs", "The kernel of a ring homomorphism is an", "ideal", ["subgroup that is not an ideal", "unit", "field"], "Closed under multiplication by any ring element.", true),
        mc("Common mistakes", "$\\mathbb Z/6$ and $S_3$ are", "not isomorphic, since one is abelian", ["isomorphic, both have order $6$", "equal", "both cyclic"], "Order alone does not decide."),
        mc("Common mistakes", "$x\\mapsto x^2$ on $(\\mathbb Z,+)$ is", "not a homomorphism", ["a homomorphism", "an isomorphism", "the identity"], "$(1+1)^2=4\\ne1+1$."),
        mc("Common mistakes", "Every subgroup is the kernel of a homomorphism", "False: only normal subgroups are", ["True", "True for abelian groups only", "True only for cyclic groups"], "Kernels are normal.", true),
        mc("Quick reference", "$\\mathbb R[x]/(x^2+1)$ is isomorphic to", "$\\mathbb C$", ["$\\mathbb R$", "$\\mathbb R\\times\\mathbb R$", "$\\mathbb Q$"], "Evaluation at $i$."),
        mc("Quick reference", "For coprime $m,n$, $\\mathbb Z/mn$ is isomorphic to", "$\\mathbb Z/m\\times\\mathbb Z/n$", ["$\\mathbb Z/(m+n)$", "$\\mathbb Z/\\gcd(m,n)$", "$\\mathbb Z/m\\cdot n$ with no structure"], "The Chinese Remainder Theorem."),
      ],
    },
  );

  // ---- Polynomial rings: the division; x^2 + 1 over four fields. ----
  const polyDivision = (() => {
    let inner = text(240, 14, "division with remainder, and the factor theorem", label("fg-ta", "middle", 12));
    inner += rect(16, 34, 448, 40, "fg-fill-a", 8) + text(240, 59, "x^3 - 2x^2 - x + 2  =  (x - 2)(x^2 - 1)  +  0", label("fg-ta", "middle", 15));
    inner += rect(16, 88, 210, 54, "fg-fill-c", 8) + text(121, 108, "f(2) = 8 - 8 - 2 + 2 = 0", label("fg-tc", "middle", 12)) + text(121, 128, "so x - 2 divides f", label("fg-tc", "middle", 12));
    inner += rect(254, 88, 210, 54, "fg-fill-b", 8) + text(359, 108, "f = (x - 2)(x - 1)(x + 1)", label("fg-tb", "middle", 12)) + text(359, 128, "roots 2, 1, -1: at most 3", label("fg-tb", "middle", 12));
    inner += text(240, 164, "remainder of f on division by x - a is f(a)", label("fg-tm", "middle", 11));
    return FG.svg(inner, "The polynomial x cubed minus 2 x squared minus x plus 2 divided by x minus 2 gives quotient x squared minus 1 and remainder 0; since f of 2 equals 0, by the factor theorem x minus 2 divides f, and f factors completely as x minus 2 times x minus 1 times x plus 1 with three roots, the maximum for a cubic", { w: 480, h: 176 });
  })();
  const irreducibleByField = (() => {
    const cols = [["over R", "irreducible", "no real root", "fg-tc", "fg-fill-c"], ["over C", "(x - i)(x + i)", "splits", "fg-tb", "fg-fill-b"], ["over F2", "(x + 1)^2", "1 + 1 = 0", "fg-tb", "fg-fill-b"], ["over F3", "irreducible", "no root mod 3", "fg-tc", "fg-fill-c"], ["over F5", "(x - 2)(x + 2)", "2^2 + 1 = 5 = 0", "fg-tb", "fg-fill-b"]];
    let inner = text(240, 14, "is x^2 + 1 irreducible? it depends on the field", label("fg-ta", "middle", 12));
    cols.forEach(([f, r, why, c, fill], i) => {
      const x = 8 + i * 94;
      inner += rect(x, 34, 88, 100, fill, 8) + text(x + 44, 54, f, label("fg-t", "middle", 12)) + text(x + 44, 86, r, label(c, "middle", 10)) + text(x + 44, 116, why, label("fg-tm", "middle", 9));
    });
    inner += text(240, 158, "green: no factorization, so F[x]/(x^2 + 1) is a field", label("fg-tc", "middle", 11));
    return FG.svg(inner, "Five boxes comparing the polynomial x squared plus 1 over different fields: over the reals it is irreducible; over the complex numbers it splits as x minus i times x plus i; over F2 it equals x plus 1 squared; over F3 it is irreducible; over F5 it factors as x minus 2 times x plus 2 because 2 squared plus 1 is 5, which is 0 mod 5; the irreducible cases give quotient fields", { w: 480, h: 176 });
  })();
  FIGURES["polynomial-rings-division-algorithm-irreducibles-eisenstein-quotient-fields"] = [
    { section: "Key ideas", caption: "Division by x - a leaves f(a), so roots correspond to linear factors.", svg: polyDivision },
    { section: "Worked examples", caption: "The same polynomial can be irreducible or reducible depending on the field.", svg: irreducibleByField },
  ];

  // ---- Homomorphisms: the sign map's fibres; Z/12 onto Z/4. ----
  const signMap = (() => {
    let inner = text(240, 14, "first isomorphism theorem: S3 / A3 is isomorphic to {+1, -1}", label("fg-ta", "middle", 12));
    inner += rect(14, 36, 168, 96, "fg-fill-a", 8) + text(98, 54, "S3", label("fg-ta", "middle", 13));
    inner += rect(26, 62, 144, 28, "fg-fill-c", 6) + text(98, 81, "A3 = ker: e, (123), (132)", label("fg-tc", "middle", 10));
    inner += rect(26, 96, 144, 28, "fg-fill-b", 6) + text(98, 115, "(12), (13), (23)", label("fg-tb", "middle", 10));
    inner += arrow(186, 76, 288, 76, "fg-ink") + text(237, 68, "sign", label("fg-t", "middle", 12));
    inner += arrow(186, 110, 288, 110, "fg-ink");
    inner += rect(296, 36, 120, 96, "fg-fill-a", 8) + text(356, 54, "{ +1, -1 }", label("fg-ta", "middle", 13)) + text(356, 80, "+1", label("fg-tc", "middle", 14)) + text(356, 114, "-1", label("fg-tb", "middle", 14));
    inner += text(240, 152, "two cosets of the kernel match the two values: 6 = 3 . 2", label("fg-t", "middle", 12));
    inner += text(240, 170, "S3 / ker is a group of order 2, and it matches the image", label("fg-tm", "middle", 10));
    return FG.svg(inner, "The symmetric group S3 split into the kernel A3 of three even permutations and the three odd transpositions, with arrows labelled sign mapping the kernel to plus 1 and the transpositions to minus 1 in the group of two elements; the two cosets of the kernel correspond to the two values, illustrating that S3 modulo A3 is isomorphic to the image", { w: 480, h: 176 });
  })();
  const fibres = (() => {
    const fib = [[0, 4, 8], [1, 5, 9], [2, 6, 10], [3, 7, 11]]; const cls = ["fg-fill-c", "fg-fill-a", "fg-fill-b", "fg-fill-d"]; const tc = ["fg-tc", "fg-ta", "fg-tb", "fg-td"];
    let inner = text(240, 14, "a mod 4 from Z/12 to Z/4: the fibres are the cosets of the kernel", label("fg-ta", "middle", 12));
    fib.forEach((f, i) => {
      const x = 16 + i * 112;
      inner += rect(x, 36, 100, 52, cls[i], 8) + text(x + 50, 56, `{ ${f.join(", ")} }`, label(tc[i], "middle", 12)) + text(x + 50, 76, i === 0 ? "kernel" : "coset", label("fg-tm", "middle", 10));
      inner += arrow(x + 50, 90, x + 50, 112, "fg-ink");
      inner += rect(x + 30, 114, 40, 26, cls[i], 6) + text(x + 50, 132, String(i), label(tc[i], "middle", 13));
    });
    inner += text(240, 158, "12 = 3 . 4: kernel of size 3, image of size 4", label("fg-t", "middle", 12));
    inner += text(240, 172, "(Z/12) / {0, 4, 8} is isomorphic to Z/4", label("fg-tm", "middle", 10));
    return FG.svg(inner, "Four boxes of Z mod 12 sorted by remainder modulo 4: the kernel 0, 4, 8, and the cosets 1, 5, 9; 2, 6, 10; and 3, 7, 11, each mapped by an arrow to one of the values 0, 1, 2 and 3 in Z mod 4; the sizes give 12 equals 3 times 4, so the quotient of Z mod 12 by the kernel is isomorphic to Z mod 4", { w: 480, h: 176 });
  })();
  FIGURES["homomorphisms-kernels-isomorphism-theorems-quotient-groups-and-rings"] = [
    { section: "Key ideas", caption: "The cosets of the kernel are exactly the fibres of the map, one for each value in the image.", svg: signMap },
    { section: "Worked examples", caption: "Reduction mod 4 sorts the twelve residues into four cosets of the kernel.", svg: fibres },
  ];
})();
