// Built-in topics (Mathematics, graduate, Abstract algebra, part 1): solvable and simple groups;
// rings, ideals and modules.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "solvable-and-simple-groups-derived-series-composition-series-jordan-holder-simplicity-of-a5",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Solvable and Simple Groups: Derived Series, Composition Series, Jordan-Holder and the Simplicity of A5",
      keywords: ["solvable group", "solvable groups", "derived series of s4", "composition series and jordan holder theorem", "simplicity of a5 by class equation", "commutator subgroup and perfect groups", "classification of finite simple groups", "burnside p a q b theorem", "feit thompson odd order theorem", "nilpotent groups and upper central series", "simple groups as building blocks", "composition factors of a finite group", "normal series with abelian quotients", "alternating group is simple for n at least 5"],
      intro: [
        "Every finite group can be broken down by taking a normal subgroup and its quotient. Keep going until the pieces cannot be broken further: those pieces are **simple groups**, groups whose only normal subgroups are the trivial group and the whole group. Simple groups play the role of **atoms** for finite groups, and the **Jordan-Holder theorem** says the atoms of a given group are unique.",
        "A group is **solvable** when all these atoms are cyclic of prime order, equivalently when it can be built from abelian groups by repeated extensions. The name comes from Galois theory: a polynomial is solvable by radicals exactly when its Galois group is solvable. The non-solvability of $A_5$ is why the general quintic has no formula.",
        "This guide defines the derived series and composition series, works them out for $S_4$, proves that $A_5$ is simple using its conjugacy classes, and surveys the great classification of finite simple groups.",
      ],
      key: [
        "**Simple group.** A nontrivial group $G$ whose only normal subgroups are $\\{e\\}$ and $G$. The abelian simple groups are exactly $\\mathbb Z/p$ for primes $p$. The smallest nonabelian simple group is $A_5$ of order $60$.",
        "**Composition series.** A chain $1=G_0\\triangleleft G_1\\triangleleft\\cdots\\triangleleft G_n=G$ in which each $G_{i+1}/G_i$ is simple. Every finite group has one. For $S_4$: $1\\triangleleft\\mathbb Z/2\\triangleleft V_4\\triangleleft A_4\\triangleleft S_4$ with factors $\\mathbb Z/2,\\mathbb Z/2,\\mathbb Z/3,\\mathbb Z/2$.",
        "**Jordan-Holder theorem.** Any two composition series of $G$ have the same length and the same simple factors up to isomorphism and reordering. For $\\mathbb Z/12$ every series has factors $\\mathbb Z/2,\\mathbb Z/2,\\mathbb Z/3$. But the factors do not determine the group: $\\mathbb Z/6$ and $S_3$ share factors $\\mathbb Z/2,\\mathbb Z/3$.",
        "**Derived series.** The commutator subgroup $G'=\\langle aba^{-1}b^{-1}\\rangle$ is the smallest normal subgroup with abelian quotient. Set $G^{(0)}=G$ and $G^{(i+1)}=(G^{(i)})'$. For $S_4$ the orders are $24,12,4,1$ ($S_4\\to A_4\\to V_4\\to1$).",
        "**Solvable group.** $G$ is solvable if its derived series reaches $1$; equivalently there is a normal series with abelian factors; equivalently all composition factors are cyclic of prime order. $S_4$ is solvable of derived length $3$. Subgroups, quotients and extensions of solvable groups are solvable.",
        "**Perfect and non-solvable.** $A_5$ is **perfect** ($A_5'=A_5$), so its derived series is stuck at $A_5$ and it is not solvable. Since $A_5\\le S_n$ for $n\\ge5$, the groups $S_n$ ($n\\ge5$) are not solvable.",
        "**Simplicity of $A_5$.** Its conjugacy classes have sizes $1,12,12,15,20$ (the identity, two classes of $5$-cycles, the double transpositions, the $3$-cycles). A normal subgroup is a union of classes containing the identity, so its order is $1$ plus a subset sum of $\\{12,12,15,20\\}$ and must divide $60$. The only possibilities are $1$ and $60$.",
        "**Which groups are solvable?** Every $p$-group and every abelian group; Burnside: every group of order $p^aq^b$; Feit-Thompson: every group of **odd** order (a $255$-page proof).",
        "**Classification of finite simple groups.** Every finite simple group is cyclic of prime order, alternating $A_n$ ($n\\ge5$), a group of Lie type (such as $\\mathrm{PSL}_n(q)$), or one of $26$ sporadic groups, the largest being the Monster of order about $8\\times10^{53}$. The second smallest nonabelian simple group is $\\mathrm{PSL}_2(7)$ of order $168$.",
      ],
      theory: [
        "**Why composition series exist.** Pick a maximal proper normal subgroup $N$ of $G$ (it exists since $G$ is finite). Then $G/N$ is simple, by the correspondence between normal subgroups of $G/N$ and normal subgroups of $G$ containing $N$. Repeat with $N$.",
        "**Proof idea of Jordan-Holder.** Induct on $|G|$. If two series begin with different maximal normal subgroups $N_1,N_2$, let $K=N_1\\cap N_2$. The second isomorphism theorem gives $N_1/K\\cong G/N_2$ and $N_2/K\\cong G/N_1$, both simple, so a series through $K$ can be compared with each of the two original series, and induction on $N_1$ and $N_2$ matches the factors.",
        "**Solvable equals prime-cyclic factors.** An abelian simple group is cyclic of prime order, and a finite abelian group has a series with cyclic prime factors. Conversely a series with abelian factors can be refined to one with prime-cyclic factors. So the three definitions of solvable agree.",
        "**Solvability and Galois theory.** A polynomial is solvable by radicals if and only if its Galois group is solvable (the radical tower corresponds to a series with cyclic quotients). The generic quintic has Galois group $S_5$, which is not solvable because $A_5$ is simple and nonabelian; hence no quintic formula.",
        "**Nilpotent groups.** A group is nilpotent if its upper central series $1\\le Z_1\\le Z_2\\le\\cdots$ reaches $G$, where $Z_{i+1}/Z_i=Z(G/Z_i)$. A finite group is nilpotent iff it is the direct product of its Sylow subgroups. Nilpotent implies solvable, but $S_3$ is solvable and not nilpotent.",
      ],
      proofs: [
        "**Derived series of $S_4$.** $S_4/A_4$ has order $2$, abelian, and the commutator of two transpositions is a product of $3$-cycles, so $S_4'=A_4$ (order $12$). $A_4'=V_4=\\{e,(12)(34),(13)(24),(14)(23)\\}$ (order $4$) with $A_4/V_4\\cong\\mathbb Z/3$ abelian. $V_4$ is abelian, so $V_4'=1$. Orders $24,12,4,1$ confirmed by computing all commutators. So $S_4$ is solvable with derived length $3$.",
        "**Conjugacy classes of $A_5$.** Computed by conjugating each element by all $60$ group elements: identity ($1$); $3$-cycles ($20$); double transpositions ($15$); $5$-cycles split into two classes of $12$ each (a $5$-cycle and its square are not conjugate in $A_5$, though they are in $S_5$). Total $1+20+15+12+12=60$ ✓.",
        "**$A_5$ is simple.** A normal subgroup $N$ is a union of conjugacy classes including $\\{e\\}$, so $|N|\\in\\{1+\\text{subset sum of }12,12,15,20\\}$. The possible orders are $1,13,16,21,25,28,33,36,40,45,48,60$. By Lagrange $|N|$ divides $60$: only $1$ and $60$ do. So $N=1$ or $N=A_5$.",
        "**$A_5$ is perfect.** $A_5'$ is a nontrivial normal subgroup (a $3$-cycle is a commutator, e.g. $(123)=[(12)(45),(13)(45)]$ up to conjugation), so by simplicity $A_5'=A_5$.",
        "**Composition factors of $S_4$.** $S_4/A_4\\cong\\mathbb Z/2$, $A_4/V_4\\cong\\mathbb Z/3$, $V_4/\\langle(12)(34)\\rangle\\cong\\mathbb Z/2$, $\\langle(12)(34)\\rangle\\cong\\mathbb Z/2$. Product of orders $2\\cdot3\\cdot2\\cdot2=24=|S_4|$ ✓.",
        "**Jordan-Holder for $\\mathbb Z/12$.** Series through $\\mathbb Z/6$: $1<\\mathbb Z/2<\\mathbb Z/6<\\mathbb Z/12$ has factors $2,3,2$; through $\\mathbb Z/4$: $1<\\mathbb Z/2<\\mathbb Z/4<\\mathbb Z/12$ has factors $2,2,3$; through $\\mathbb Z/3$: $1<\\mathbb Z/3<\\mathbb Z/6<\\mathbb Z/12$ has factors $3,2,2$. Same multiset $\\{2,2,3\\}$ in different orders.",
      ],
      example: [
        "**Galois theory and the quintic.** The polynomial $x^5-6x+3$ has Galois group $S_5$ over $\\mathbb Q$ (irreducible with exactly three real roots), which is not solvable, so its roots cannot be written with radicals.",
        "**Rubik's cube.** The cube group is built from pieces of $A_8$, $A_{12}$ and abelian groups; the solvability structure explains why solving methods proceed layer by layer.",
        "**The classification.** Reducing a question about finite groups to simple groups, then checking each family, is a standard strategy; the classification (completed over decades by hundreds of authors) is the most extensive theorem in the subject.",
      ],
      mistakes: [
        "Thinking the composition factors determine the group. $\\mathbb Z/6$ and $S_3$ have the same factors.",
        "Calling $S_n$ simple. $A_n$ is a normal subgroup of index $2$ in $S_n$; the simple one is $A_n$ for $n\\ge5$.",
        "Mixing up solvable with abelian, or nilpotent with solvable. Abelian $\\Rightarrow$ nilpotent $\\Rightarrow$ solvable, and neither arrow reverses.",
        "Forgetting that a normal subgroup is a **union of conjugacy classes**; that fact is what makes the class-equation proof of simplicity work.",
        "Assuming a quotient of a simple group is interesting; its quotients are only itself and trivial.",
      ],
      formulas: [
        "$G'=\\langle[a,b]\\rangle$; $G^{(i+1)}=(G^{(i)})'$; solvable $\\iff G^{(n)}=1$",
        "composition series factors are simple and unique (Jordan-Holder)",
        "class equation $|G|=\\sum|\\text{class sizes}|$; $A_5$: $60=1+15+20+12+12$",
        "Burnside: $|G|=p^aq^b\\Rightarrow$ solvable; Feit-Thompson: $|G|$ odd $\\Rightarrow$ solvable",
        "$A_n$ simple for $n\\ge5$; $S_n$ not solvable for $n\\ge5$",
      ],
      deep: {
        intro: [
          "**Extensions and Schur-Zassenhaus.** A group with a given normal subgroup and quotient is called an extension. If $|N|$ and $|G/N|$ are coprime, the extension splits as a semidirect product (Schur-Zassenhaus), so solvable groups can be understood by building up prime-order pieces.",
          "**Hall subgroups.** In a solvable group, for every set of primes there is a subgroup whose order is the product of the full prime powers for those primes (Hall's theorem); this extends Sylow's theorem, and it characterizes solvable groups.",
          "**Infinite groups.** The notions change: an infinite simple group may have no composition series at all, and there are finitely generated infinite simple groups (such as Thompson's group $T$).",
        ],
        key: [
          "**Schur-Zassenhaus:** coprime extensions split.",
          "**Hall's theorem:** solvable groups have subgroups of every Hall order.",
          "**Infinite groups:** composition series may fail to exist.",
        ],
        example: [
          "**Split extension.** $S_3\\cong\\mathbb Z/3\\rtimes\\mathbb Z/2$, since $3$ and $2$ are coprime.",
          "**Hall subgroup.** $S_4$ has a Hall $\\{2\\}$-subgroup ($D_4$ of order $8$) and a Hall $\\{3\\}$-subgroup of order $3$.",
          "**Infinite example.** $\\mathbb Z$ has no composition series, since a finite chain $\\mathbb Z\\supset p_1\\mathbb Z\\supset p_1p_2\\mathbb Z\\supset\\cdots$ of prime-index subgroups never reaches $0$.",
        ],
        mistakes: [
          "Applying Schur-Zassenhaus without coprimality.",
          "Expecting Hall subgroups in nonsolvable groups ($A_5$ has none of order $20$ or $15$ with those prime sets).",
          "Treating infinite groups as if they always had composition series.",
        ],
        formulas: [
          "$\\gcd(|N|,|G/N|)=1\\Rightarrow G=N\\rtimes H$",
          "Hall $\\pi$-subgroup: $|H|=\\prod_{p\\in\\pi}p^{a_p}$",
          "$\\mathbb Z$: $n\\mathbb Z\\supset2n\\mathbb Z\\supset\\cdots$ never ends at simple",
        ],
      },
      quiz: [
        mc("Basics", "A simple group is one whose only normal subgroups are", "the trivial subgroup and the whole group", ["the center and the group", "all of its subgroups", "its Sylow subgroups"], "It has no proper nontrivial normal subgroup."),
        mc("Basics", "A group is solvable if its derived series", "reaches the trivial group", ["reaches the whole group", "is infinite", "is constant"], "$G^{(n)}=1$."),
        mc("Key ideas", "The orders in the derived series of $S_4$ are", "$24,12,4,1$", ["$24,6,2,1$", "$24,12,6,1$", "$24,8,2,1$"], "$S_4,A_4,V_4,1$."),
        mc("Key ideas", "The Jordan-Holder theorem says the composition factors of a finite group are", "unique up to isomorphism and order", ["unique with their order", "always cyclic", "all of order $2$"], "The atoms are well defined."),
        mc("Worked examples", "The conjugacy classes of $A_5$ have sizes", "$1,12,12,15,20$", ["$1,15,20,24$", "$1,12,15,32$", "$1,10,20,29$"], "They sum to $60$."),
        mc("Worked examples", "A normal subgroup of $A_5$ must have an order that is", "$1$ plus a subset sum of $12,12,15,20$ and also divides $60$", ["any divisor of $60$", "a multiple of $12$", "a prime"], "Only $1$ and $60$ qualify."),
        mc("Worked examples", "$\\mathbb Z/6$ and $S_3$ have", "the same composition factors but are not isomorphic", ["different factors", "the same group structure", "no composition series"], "One is abelian, one is not.", true),
        mc("Theory and proofs", "Galois groups of polynomials solvable by radicals are", "solvable", ["simple", "abelian", "of prime order"], "The radical tower gives cyclic quotients."),
        mc("Theory and proofs", "The generic quintic is not solvable by radicals because", "$S_5$ is not solvable ($A_5$ is simple and nonabelian)", ["$5$ is prime", "$S_5$ is abelian", "its roots are real"], "No series with abelian factors."),
        mc("Theory and proofs", "The Feit-Thompson theorem states that groups of odd order are", "solvable", ["simple", "abelian", "cyclic"], "A very long proof.", true),
        mc("Common mistakes", "A normal subgroup is a union of", "conjugacy classes", ["cosets of the center", "Sylow subgroups", "cyclic subgroups"], "Closed under conjugation."),
        mc("Common mistakes", "Among $A_4$, $S_5$, $A_5$ and $\\mathbb Z/7$, the nonabelian simple group is", "$A_5$", ["$A_4$", "$S_5$", "$\\mathbb Z/7$"], "$A_4$ has the normal subgroup $V_4$."),
        mc("Common mistakes", "The implications between group classes are", "abelian $\\Rightarrow$ nilpotent $\\Rightarrow$ solvable", ["solvable $\\Rightarrow$ abelian", "nilpotent $\\Rightarrow$ abelian", "simple $\\Rightarrow$ solvable"], "$S_3$ is solvable but not nilpotent.", true),
        mc("Quick reference", "The smallest nonabelian simple group has order", "$60$", ["$12$", "$24$", "$168$"], "$A_5$."),
        mc("Quick reference", "The finite simple groups are cyclic of prime order, alternating, Lie type, or", "one of $26$ sporadic groups", ["one of $5$ exceptional groups", "a direct product", "an infinite family only"], "The Monster is the largest."),
      ],
    },
    {
      id: "rings-ideals-and-modules-submodules-quotients-structure-theorem-smith-normal-form-rational-canonical-form",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Rings, Ideals and Modules: Submodules, Quotients, the Structure Theorem, Smith Normal Form and Canonical Forms",
      keywords: ["modules over a ring definition and examples", "structure theorem for finitely generated modules over a pid", "smith normal form worked example", "invariant factors and elementary divisors", "abelian groups as z modules", "k x module from a linear operator", "rational canonical form and jordan form from modules", "chinese remainder theorem for ideals", "prime ideal and maximal ideal quotients", "exact sequences of modules", "hom of modules z mod m to z mod n", "free module torsion module"],
      intro: [
        "A **module** over a ring $R$ is what a vector space becomes when the scalars are allowed to be a ring instead of a field: an abelian group $M$ with a multiplication $R\\times M\\to M$ satisfying the familiar rules. Modules unify several topics: an abelian group is the same thing as a $\\mathbb Z$-module, and a vector space $V$ together with a linear map $T$ is the same thing as a $k[x]$-module.",
        "The payoff of this viewpoint is the **structure theorem for finitely generated modules over a principal ideal domain**. It classifies all finite abelian groups at once and, applied to $k[x]$, gives the **rational canonical form** and **Jordan form** of a matrix. Computationally the classification is carried out by the **Smith normal form** of a matrix of integers or polynomials.",
        "This guide recalls ideals and quotient rings, defines modules and homomorphisms, states the structure theorem, computes a Smith normal form, and shows how a single theorem recovers both the classification of abelian groups and Jordan form.",
      ],
      key: [
        "**Ideals and quotients.** An ideal $I\\subseteq R$ is an additive subgroup absorbing multiplication. $R/I$ is a ring. $I$ is **prime** if $R/I$ is an integral domain and **maximal** if $R/I$ is a field. In $\\mathbb Z$, $(p)$ is both; in $\\mathbb Z[x]$ the ideal $(x)$ is prime but not maximal, and $(2,x)$ is maximal with $\\mathbb Z[x]/(2,x)\\cong\\mathbb F_2$.",
        "**Chinese remainder theorem.** If $I+J=R$ then $R/(I\\cap J)\\cong R/I\\times R/J$. For $R=\\mathbb Z$: $\\mathbb Z/12\\cong\\mathbb Z/4\\times\\mathbb Z/3$.",
        "**Module.** An abelian group $M$ with $r(m+n)=rm+rn$, $(r+s)m=rm+sm$, $(rs)m=r(sm)$, $1m=m$. Examples: a field $k$ makes vector spaces; $R$ itself and ideals; $\\mathbb Z$-modules are abelian groups; for a matrix $T$ the space $k^n$ is a $k[x]$-module via $f(x)\\cdot v=f(T)v$.",
        "**Submodules, quotients, homomorphisms.** A homomorphism $\\varphi:M\\to N$ is $R$-linear; $\\ker\\varphi$ and $\\operatorname{im}\\varphi$ are submodules, and the isomorphism theorems hold: $M/\\ker\\varphi\\cong\\operatorname{im}\\varphi$. Unlike vector spaces, modules need not have bases: $\\mathbb Z/n$ over $\\mathbb Z$ is not free.",
        "**Free and torsion.** $R^n$ is free of rank $n$. An element $m$ is torsion if $rm=0$ for some nonzero $r$. Over a PID a finitely generated module is $M\\cong R^r\\oplus T$ with $T$ torsion.",
        "**Structure theorem.** Over a PID $R$, every finitely generated module is $M\\cong R^r\\oplus R/(d_1)\\oplus\\cdots\\oplus R/(d_k)$ with $d_1\\mid d_2\\mid\\cdots\\mid d_k$ (**invariant factors**), or equivalently as a sum of $R/(p^e)$ for primes $p$ (**elementary divisors**). The data are unique.",
        "**Abelian groups.** Over $\\mathbb Z$: every finitely generated abelian group is $\\mathbb Z^r\\oplus\\mathbb Z/d_1\\oplus\\cdots$. The number of abelian groups of order $72=2^3\\cdot3^2$ is $p(3)p(2)=3\\cdot2=6$, where $p$ counts partitions of the exponents.",
        "**Smith normal form.** A matrix over a PID can be reduced by row and column operations to a diagonal matrix with $d_1\\mid d_2\\mid\\cdots$. The group $\\mathbb Z^3/\\operatorname{im}(A)$ for $A=\\begin{pmatrix}2&4&4\\\\-6&6&12\\\\10&-4&-16\\end{pmatrix}$ is $\\mathbb Z/2\\oplus\\mathbb Z/6\\oplus\\mathbb Z/12$, of order $|\\det A|=144$.",
        "**Linear operators.** For $V=k^n$ with operator $T$, the $k[x]$-module structure decomposes as $\\bigoplus k[x]/(f_i)$ with $f_1\\mid f_2\\mid\\cdots$ (rational canonical form), and over an algebraically closed field the elementary divisors $(x-\\lambda)^e$ are the Jordan blocks. $T=2I$ gives $k[x]/(x-2)^{\\oplus2}$; the Jordan block $\\begin{pmatrix}2&1\\\\0&2\\end{pmatrix}$ gives $k[x]/(x-2)^2$.",
      ],
      theory: [
        "**Why the structure theorem is true.** Present $M$ with generators $e_1,\\dots,e_n$ and relations given by the rows of a matrix $A$ with entries in $R$, so $M\\cong R^n/\\operatorname{im}(A)$. Over a Euclidean domain (or any PID), Smith normal form diagonalizes $A$ by invertible row and column operations, which change the generators and relations but not the module. Diagonal relations $d_ie_i=0$ give the direct sum $\\bigoplus R/(d_i)$.",
        "**Smith algorithm.** Move the entry with the smallest norm to the corner, use it to clear its row and column by division with remainder, and if it does not divide every other entry, add a row to bring a remainder into the corner and repeat. The norm strictly decreases, so the process ends. For general PIDs the same works with gcd instead of Euclidean division.",
        "**Uniqueness.** The invariant factors are determined by the module: the determinantal divisors $\\Delta_i=\\gcd$ of all $i\\times i$ minors satisfy $d_i=\\Delta_i/\\Delta_{i-1}$ and are unchanged by invertible operations.",
        "**Jordan form from the theorem.** $k[x]$ is a PID. A finite-dimensional $V$ is a finitely generated torsion $k[x]$-module (since $T$ satisfies its characteristic polynomial). Over an algebraically closed field the primes are $x-\\lambda$, so the decomposition into $k[x]/(x-\\lambda)^e$ is exactly the Jordan decomposition; $d_k$ is the minimal polynomial and $\\prod d_i$ is the characteristic polynomial.",
        "**Failure beyond PIDs.** Over $\\mathbb Z[x]$ or $k[x,y]$ (not PIDs) modules need not decompose into cyclic pieces; the ideal $(2,x)$ is a finitely generated $\\mathbb Z[x]$-module that is not cyclic and not free. Classification of modules over general rings is hopelessly complicated.",
      ],
      proofs: [
        "**Smith normal form of the example.** Start with $A=\\begin{pmatrix}2&4&4\\\\-6&6&12\\\\10&-4&-16\\end{pmatrix}$. The gcd of entries is $2$, so $d_1=2$. The gcd of $2\\times2$ minors is $12$, so $d_1d_2=12$ and $d_2=6$. $\\det A=2(-96+48)-4(96-120)+4(24-60)=-96+96-144=-144$, so $d_1d_2d_3=144$ and $d_3=12$. Divisibility $2\\mid6\\mid12$ ✓. Hence $\\mathbb Z^3/\\operatorname{im}A\\cong\\mathbb Z/2\\oplus\\mathbb Z/6\\oplus\\mathbb Z/12$.",
        "**A small one.** $\\begin{pmatrix}2&4\\\\6&8\\end{pmatrix}$ has $d_1=\\gcd(2,4,6,8)=2$ and $\\det=16-24=-8$, so $d_2=4$: the quotient is $\\mathbb Z/2\\oplus\\mathbb Z/4$ of order $8$. And $\\operatorname{diag}(2,3)$ has Smith form $\\operatorname{diag}(1,6)$ (since $2\\nmid3$), giving $\\mathbb Z/6\\cong\\mathbb Z/2\\oplus\\mathbb Z/3$.",
        "**Counting abelian groups of order $72$.** $72=2^3\\cdot3^2$. Groups of order $2^3$: partitions of $3$: $(3),(2,1),(1,1,1)$ giving $\\mathbb Z/8$, $\\mathbb Z/4\\oplus\\mathbb Z/2$, $(\\mathbb Z/2)^3$. Groups of order $3^2$: $\\mathbb Z/9$, $(\\mathbb Z/3)^2$. Total $3\\cdot2=6$.",
        "**Jordan block versus scalar.** For $T=\\begin{pmatrix}2&1\\\\0&2\\end{pmatrix}$, the minimal polynomial is $(x-2)^2$, so $V\\cong k[x]/(x-2)^2$ (cyclic). For $T=2I$ the minimal polynomial is $x-2$ and $V\\cong k[x]/(x-2)\\oplus k[x]/(x-2)$. Both have characteristic polynomial $(x-2)^2$; the modules differ.",
        "**$\\operatorname{Hom}(\\mathbb Z/m,\\mathbb Z/n)\\cong\\mathbb Z/\\gcd(m,n)$.** A homomorphism is determined by the image $a$ of $1$, which must satisfy $ma=0$ in $\\mathbb Z/n$, i.e. $a\\in\\frac n{\\gcd(m,n)}\\mathbb Z/n$, a cyclic group of order $\\gcd(m,n)$. For $\\operatorname{Hom}(\\mathbb Z/4,\\mathbb Z/6)$ the image of $1$ is in $\\{0,3\\}$: $\\mathbb Z/2$.",
        "**CRT for $\\mathbb Z/12$.** $(4)+(3)=\\mathbb Z$ and $(4)\\cap(3)=(12)$, so $\\mathbb Z/12\\cong\\mathbb Z/4\\times\\mathbb Z/3$ via $a\\mapsto(a\\bmod4,a\\bmod3)$; e.g. $7\\mapsto(3,1)$.",
      ],
      example: [
        "**Classification of finite abelian groups.** The structure theorem for $\\mathbb Z$-modules lists every abelian group of a given order, for example the six of order $72$.",
        "**Linear algebra.** Rational canonical and Jordan forms of a matrix are the structure theorem for $k[x]$-modules; the invariant factors give the minimal and characteristic polynomials at a glance.",
        "**Topology and homology.** Homology groups of a space are computed as the Smith normal form of boundary matrices: the diagonal entries bigger than $1$ are torsion, and the zeros give free rank (Betti numbers).",
      ],
      mistakes: [
        "Expecting every module to have a basis. $\\mathbb Z/n$ is a $\\mathbb Z$-module with torsion and no basis.",
        "Forgetting divisibility in Smith normal form: $\\operatorname{diag}(2,3)$ is not in normal form; it is $\\operatorname{diag}(1,6)$.",
        "Using the structure theorem over a ring that is not a PID, such as $\\mathbb Z[x]$ or $k[x,y]$.",
        "Confusing invariant factors with elementary divisors. They carry the same information in different forms.",
        "Thinking two matrices with the same characteristic polynomial are similar; they are similar if and only if they have the same invariant factors.",
      ],
      formulas: [
        "$R/(I\\cap J)\\cong R/I\\times R/J$ if $I+J=R$",
        "$M\\cong R^r\\oplus R/(d_1)\\oplus\\cdots\\oplus R/(d_k)$, $d_1\\mid\\cdots\\mid d_k$",
        "Smith form: $d_i=\\Delta_i/\\Delta_{i-1}$ (gcds of $i\\times i$ minors)",
        "$\\operatorname{Hom}_{\\mathbb Z}(\\mathbb Z/m,\\mathbb Z/n)\\cong\\mathbb Z/\\gcd(m,n)$",
        "$V$ as $k[x]$-module: $f\\cdot v=f(T)v$; $\\prod d_i=\\chi_T$, $d_k=\\mu_T$",
      ],
      deep: {
        intro: [
          "**Projective, injective and flat modules.** A module is **projective** if it is a direct summand of a free module and **injective** if it can be extended along inclusions. Over $\\mathbb Z$, $\\mathbb Q$ and $\\mathbb Q/\\mathbb Z$ are injective, and $\\mathbb Z/n$ is neither projective nor flat. These measure the failure of exactness.",
          "**Exact sequences.** A sequence $0\\to A\\to B\\to C\\to0$ is short exact if the first map is injective, the last surjective and the image of each equals the kernel of the next. It splits ($B\\cong A\\oplus C$) when $C$ is projective, but $0\\to\\mathbb Z\\to\\mathbb Z\\to\\mathbb Z/n\\to0$ does not split.",
          "**Localization.** Inverting a multiplicative set $S$ gives $S^{-1}R$ and $S^{-1}M$. Localizing at a prime ideal is the algebraic version of zooming in on a point, and many questions reduce to local rings.",
        ],
        key: [
          "**Projective, injective, flat** measure exactness of $\\operatorname{Hom}$ and $\\otimes$.",
          "**Short exact sequences** need not split.",
          "**Localization** zooms in at a prime.",
        ],
        example: [
          "**Free implies projective.** Every free module is projective; over a PID every submodule of a free module is free.",
          "**Nonsplit sequence.** $0\\to\\mathbb Z\\xrightarrow{2}\\mathbb Z\\to\\mathbb Z/2\\to0$ has $\\mathbb Z\\not\\cong\\mathbb Z\\oplus\\mathbb Z/2$.",
          "**Localization.** $\\mathbb Z_{(p)}$ consists of fractions with denominator prime to $p$ and has the unique maximal ideal $(p)$.",
        ],
        mistakes: [
          "Assuming every sequence $0\\to A\\to B\\to C\\to0$ splits.",
          "Believing $\\mathbb Z/n$ is projective over $\\mathbb Z$.",
          "Forgetting that localization turns elements of $S$ into units.",
        ],
        formulas: [
          "short exact: $0\\to A\\to B\\to C\\to0$, $\\operatorname{im}=\\ker$ at each step",
          "projective $\\iff$ summand of a free module",
          "$S^{-1}R=\\{r/s\\}$; $R_{\\mathfrak p}$ local",
        ],
      },
      quiz: [
        mc("Basics", "A $\\mathbb Z$-module is the same thing as", "an abelian group", ["a ring", "a vector space over $\\mathbb Q$", "a field"], "Integer multiples are repeated addition."),
        mc("Basics", "An ideal $I$ is maximal when $R/I$ is", "a field", ["an integral domain only", "a vector space", "zero"], "Maximal $\\iff$ field quotient."),
        mc("Key ideas", "The structure theorem over a PID writes a finitely generated module as", "a free part plus cyclic torsion modules $R/(d_i)$ with $d_1\\mid d_2\\mid\\cdots$", ["a free module only", "a direct sum of fields", "a vector space"], "Invariant factor form."),
        mc("Key ideas", "A matrix $T$ makes $k^n$ into a $k[x]$-module by", "$f(x)\\cdot v=f(T)v$", ["$f\\cdot v=f(0)v$", "$f\\cdot v=T^{-1}v$", "$f\\cdot v=\\det(T)v$"], "Polynomials act through the operator."),
        mc("Worked examples", "The number of abelian groups of order $72$ is", "$6$", ["$3$", "$2$", "$12$"], "$3\\cdot2$ for $2^3$ and $3^2$."),
        mc("Worked examples", "The Smith normal form of $\\operatorname{diag}(2,3)$ over $\\mathbb Z$ is", "$\\operatorname{diag}(1,6)$", ["$\\operatorname{diag}(2,3)$", "$\\operatorname{diag}(3,2)$", "$\\operatorname{diag}(6,1)$"], "Divisibility requires $d_1\\mid d_2$."),
        mc("Worked examples", "$\\operatorname{Hom}_{\\mathbb Z}(\\mathbb Z/4,\\mathbb Z/6)$ is isomorphic to", "$\\mathbb Z/2$", ["$\\mathbb Z/4$", "$0$", "$\\mathbb Z/12$"], "$\\mathbb Z/\\gcd(4,6)$."),
        mc("Theory and proofs", "Smith normal form is found using", "row and column operations by invertible matrices", ["only row operations", "eigenvalues", "determinants only"], "They change generators and relations, not the module."),
        mc("Theory and proofs", "The product of the invariant factors of $T$ equals", "the characteristic polynomial", ["the minimal polynomial", "the trace", "the determinant only"], "The largest factor is the minimal polynomial.", true),
        mc("Theory and proofs", "The Jordan form comes from the structure theorem because", "$k[x]$ is a PID", ["$k$ is finite", "matrices commute", "$T$ is symmetric"], "The primes are $x-\\lambda$ over an algebraically closed field.", true),
        mc("Common mistakes", "$\\mathbb Z/n$ as a $\\mathbb Z$-module", "has no basis (it is not free)", ["is free of rank $n$", "is free of rank $1$", "is a field"], "Every element is torsion."),
        mc("Common mistakes", "The structure theorem fails for", "modules over $\\mathbb Z[x]$ (not a PID)", ["modules over $\\mathbb Z$", "vector spaces", "modules over $\\mathbb Q[x]$"], "$(2,x)$ is not cyclic.", true),
        mc("Common mistakes", "Two matrices with the same characteristic polynomial are", "not necessarily similar", ["always similar", "never similar", "always equal"], "$2I$ and a Jordan block."),
        mc("Quick reference", "For $I+J=R$, the Chinese remainder theorem gives $R/(I\\cap J)\\cong$", "$R/I\\times R/J$", ["$R/(I+J)$", "$R/IJ\\oplus R$", "$R/I\\otimes R/J$"], "For $\\mathbb Z$: $\\mathbb Z/12\\cong\\mathbb Z/4\\times\\mathbb Z/3$."),
        mc("Quick reference", "In $\\mathbb Z[x]$, the ideal $(2,x)$ is", "maximal with quotient $\\mathbb F_2$", ["principal", "prime but not maximal", "zero"], "$\\mathbb Z[x]/(2,x)\\cong\\mathbb Z/2$."),
      ],
    },
  );

  // ---- Solvable and simple groups: the derived series of S4; the conjugacy classes of A5. ----
  const derivedSeries = (() => {
    const levels = [["S4", 24, "S4 / A4 = Z/2"], ["A4", 12, "A4 / V4 = Z/3"], ["V4", 4, "V4 / 1: abelian"], ["1", 1, ""]];
    let inner = text(240, 14, "derived series of S4: 24, 12, 4, 1", label("fg-ta", "middle", 12));
    levels.forEach(([n, o, f], i) => {
      const y = 36 + i * 36;
      inner += rect(70, y - 14, 90, 26, i === 3 ? "fg-fill-c" : i % 2 ? "fg-fill-b" : "fg-fill-a", 4) + text(115, y + 4, `${n} (order ${o})`, label("fg-t", "middle", 11));
      if (i < 3) inner += arrow(115, y + 12, 115, y + 22, "fg-a");
      if (f) inner += text(185, y + 28, f, label("fg-tm", "start", 10));
    });
    inner += text(360, 70, "every quotient is abelian", label("fg-tb", "middle", 11)) + text(360, 90, "so S4 is solvable", label("fg-tb", "middle", 11)) + text(360, 118, "derived length 3", label("fg-t", "middle", 10));
    inner += text(360, 146, "A5 is perfect: its series", label("fg-tc", "middle", 10)) + text(360, 160, "is stuck at A5 forever", label("fg-tc", "middle", 10));
    return FG.svg(inner, "A chain of subgroups S4 of order 24, A4 of order 12, V4 of order 4 and the trivial group, each normal in the previous with abelian quotient, the derived series of S4, showing that S4 is solvable of derived length 3", { w: 480, h: 176 });
  })();
  const a5Classes = (() => {
    const sizes = [["e", 1], ["3-cycles", 20], ["(ab)(cd)", 15], ["5-cycles", 12], ["5-cycles'", 12]];
    const ox = 60; const oy = 128; const sy = 4.4;
    let inner = text(240, 14, "classes of A5: sizes 1, 20, 15, 12, 12 (total 60)", label("fg-ta", "middle", 12));
    inner += line(ox - 6, oy, ox + 5 * 56, oy, "fg-axis");
    sizes.forEach(([n, v], i) => { inner += rect(ox + i * 56 + 8, oy - v * sy, 40, v * sy, i === 0 ? "fg-fill-c" : "fg-fill-a", 2) + text(ox + i * 56 + 28, oy - v * sy - 5, String(v), label("fg-ta", "middle", 11)) + text(ox + i * 56 + 28, oy + 14, n, label("fg-tm", "middle", 9)); });
    inner += text(400, 54, "normal subgroup =", label("fg-t", "middle", 10)) + text(400, 68, "1 + sum of some classes", label("fg-t", "middle", 10)) + text(400, 92, "possible: 13, 16, 21, 25,", label("fg-tb", "middle", 10)) + text(400, 106, "28, 33, 36, 40, 45, 48, 60", label("fg-tb", "middle", 10)) + text(400, 130, "only 1 and 60 divide 60", label("fg-tc", "middle", 10)) + text(400, 146, "so A5 is simple", label("fg-tc", "middle", 10));
    return FG.svg(inner, "A bar chart of the conjugacy class sizes of A5: the identity 1, the 3-cycles 20, the double transpositions 15 and two classes of 5-cycles of size 12 each; a normal subgroup has order 1 plus a sum of some of these, and only 1 and 60 divide 60, so A5 is simple", { w: 480, h: 176 });
  })();
  FIGURES["solvable-and-simple-groups-derived-series-composition-series-jordan-holder-simplicity-of-a5"] = [
    { section: "Key ideas", caption: "Each step of the derived series has an abelian quotient, so S4 is solvable.", svg: derivedSeries },
    { section: "Worked examples", caption: "A normal subgroup of A5 must be a union of these classes, and no proper union has an order dividing 60.", svg: a5Classes },
  ];

  // ---- Modules: the submodule lattice of Z/12; the Smith normal form. ----
  const lattice12 = (() => {
    const pos = { 1: [240, 34], 2: [170, 74], 3: [310, 74], 4: [110, 114], 6: [240, 114], 12: [240, 150] };
    let inner = text(240, 14, "submodules of Z/12 = divisors of 12", label("fg-ta", "middle", 12));
    const edges = [[1, 2], [1, 3], [2, 4], [2, 6], [3, 6], [4, 12], [6, 12]];
    edges.forEach(([a, b]) => { inner += line(pos[a][0], pos[a][1] + 11, pos[b][0], pos[b][1] - 11, "fg-axis"); });
    const names = { 1: "Z/12", 2: "2Z/12", 3: "3Z/12", 4: "4Z/12", 6: "6Z/12", 12: "0" };
    Object.entries(pos).forEach(([k, [x, y]]) => { inner += rect(x - 30, y - 11, 60, 22, k === "12" ? "fg-fill-c" : "fg-fill-a", 4) + text(x, y + 4, names[k], label("fg-t", "middle", 11)); });
    inner += text(410, 60, "sizes: 12, 6, 4,", label("fg-t", "middle", 10)) + text(410, 74, "3, 2, 1", label("fg-t", "middle", 10)) + text(410, 104, "CRT: Z/12", label("fg-tb", "middle", 10)) + text(410, 118, "= Z/4 + Z/3", label("fg-tb", "middle", 10));
    return FG.svg(inner, "A diagram of the submodules of Z/12 as a lattice labelled by the ideals generated by 1, 2, 3, 4, 6 and 12 with sizes 12, 6, 4, 3, 2 and 1, one for each divisor of 12, with the Chinese remainder splitting Z/12 into Z/4 and Z/3", { w: 480, h: 176 });
  })();
  const smithFigure = (() => {
    let inner = text(240, 14, "Smith normal form over Z", label("fg-ta", "middle", 12));
    const A = [["2", "4", "4"], ["-6", "6", "12"], ["10", "-4", "-16"]];
    const D = [["2", "0", "0"], ["0", "6", "0"], ["0", "0", "12"]];
    const grid = (ox, oy, M, cls) => { let s = ""; M.forEach((r, i) => r.forEach((v, j) => { s += text(ox + j * 34, oy + i * 24, v, label(cls, "middle", 13)); })); return s; };
    inner += path("M44,44 L40,44 L40,108 L44,108", "fg-axis") + path("M146,44 L150,44 L150,108 L146,108", "fg-axis");
    inner += grid(62, 62, A, "fg-ta");
    inner += arrow(166, 76, 214, 76, "fg-a") + text(190, 66, "row/column", label("fg-tm", "middle", 9)) + text(190, 94, "operations", label("fg-tm", "middle", 9));
    inner += path("M228,44 L224,44 L224,108 L228,108", "fg-axis") + path("M330,44 L334,44 L334,108 L330,108", "fg-axis");
    inner += grid(246, 62, D, "fg-tb");
    inner += text(240, 136, "Z^3 / image = Z/2 + Z/6 + Z/12", label("fg-t", "middle", 12)) + text(240, 156, "order 144 = |det|; 2 | 6 | 12", label("fg-tc", "middle", 11));
    return FG.svg(inner, "A 3 by 3 integer matrix with rows 2, 4, 4 and minus 6, 6, 12 and 10, minus 4, minus 16 transformed by row and column operations into the diagonal matrix with entries 2, 6, 12, so the quotient group Z cubed modulo the image is Z/2 plus Z/6 plus Z/12 of order 144", { w: 480, h: 176 });
  })();
  FIGURES["rings-ideals-and-modules-submodules-quotients-structure-theorem-smith-normal-form-rational-canonical-form"] = [
    { section: "Key ideas", caption: "Submodules of Z/12 correspond to divisors of 12, and the Chinese remainder theorem splits it.", svg: lattice12 },
    { section: "Worked examples", caption: "Smith normal form turns a presentation matrix into diagonal invariant factors, each dividing the next.", svg: smithFigure },
  ];
})();
