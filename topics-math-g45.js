// Built-in topics (Mathematics, graduate, Combinatorics (graduate), part 6): algebraic combinatorics.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "algebraic-combinatorics-partitions-young-tableaux-hook-length-formula-rsk-correspondence-and-schur-functions",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Algebraic Combinatorics: Partitions, Young Tableaux, the Hook Length Formula, the RSK Correspondence and Schur Functions",
      keywords: ["integer partitions and young diagrams", "standard young tableaux and the hook length formula", "rsk correspondence robinson schensted knuth", "schensted theorem longest increasing subsequence and shape", "schur functions and semistandard young tableaux", "symmetric functions elementary complete homogeneous power sum", "kostka numbers and pieri rule", "littlewood richardson rule", "cauchy identity for schur functions", "catalan numbers as standard tableaux of two row rectangular shape", "irreducible representations of the symmetric group indexed by partitions", "hook content formula dimension of gl n representation"],
      intro: [
        "**Algebraic combinatorics** studies combinatorial objects with hidden algebraic structure and uses algebra to count them. Its central characters are **partitions** (ways to write $n$ as a sum of positive integers, drawn as **Young diagrams**), **Young tableaux** (fillings of diagrams by numbers with monotonicity rules), and **symmetric functions** (polynomials in infinitely many variables invariant under permuting the variables), linked by remarkable bijections and formulas.",
        "Three results form the core. The **hook length formula** counts standard Young tableaux of a shape by a single product. The **Robinson-Schensted-Knuth (RSK) correspondence** is a bijection between permutations (or matrices) and pairs of tableaux, which explains the longest increasing subsequence of a permutation and proves the symmetric function identity $\\sum_\\lambda f^\\lambda{}^2=n!$. **Schur functions**, generating functions of semistandard tableaux, are the characters of the polynomial representations of $GL_n$ and, through the Frobenius map, of the symmetric group $S_n$.",
        "This guide counts partitions and tableaux, proves hook-length consequences, works RSK examples, defines Schur and other symmetric functions with the Pieri and Littlewood-Richardson rules, and connects everything to representation theory.",
      ],
      key: [
        "**Partitions and Young diagrams.** A partition $\\lambda=(\\lambda_1\\ge\\lambda_2\\ge\\cdots)$ of $n$ is drawn as rows of $\\lambda_i$ boxes; the conjugate $\\lambda'$ reflects the diagram. Counts $p(n)$ for $n=1,\\dots,9$: $1,2,3,5,7,11,15,22,30$. Euler: $\\sum p(n)q^n=\\prod_{k\\ge1}\\frac1{1-q^k}$; pentagonal number theorem $\\prod(1-q^k)=\\sum(-1)^jq^{j(3j\\pm1)/2}$.",
        "**Standard Young tableaux and hooks.** A standard Young tableau (SYT) of shape $\\lambda\\vdash n$ fills the boxes with $1,\\dots,n$ increasing along rows and down columns. The hook of a box is itself, the boxes to its right and below; **hook length formula:** $f^\\lambda=\\frac{n!}{\\prod_{\\square}h(\\square)}$. $(3,2)$: hooks $4,3,1;2,1$: $\\frac{120}{24}=5$; $(3,2,1)$: $16$; $(2,2)$: $2$; $(4,3,1)$: $\\frac{8!}{6\\cdot4\\cdot3\\cdot1\\cdot4\\cdot2\\cdot1\\cdot1}=70$.",
        "**Catalan numbers.** $f^{(n,n)}=C_n=\\frac1{n+1}\\binom{2n}n$: $1,2,5,14,42$ for $n=1,\\dots,5$ (SYT of a $2\\times n$ rectangle are ballot sequences, equivalent to Dyck paths, non-crossing matchings and triangulations).",
        "**Dimensions of $S_n$ representations.** The irreducible complex representations of $S_n$ (Specht modules) are indexed by partitions $\\lambda\\vdash n$ with $\\dim=f^\\lambda$ and $\\sum_\\lambda(f^\\lambda)^2=n!$. $S_4$: $\\lambda=(4),(3,1),(2,2),(2,1,1),(1^4)$ with dimensions $1,3,2,3,1$ and $1+9+4+9+1=24$ ✓; $S_5$: $120$; $S_6$: $720$.",
        "**RSK correspondence.** Row insertion (bump the smallest larger entry down) turns a permutation $w\\in S_n$ into a pair $(P,Q)$ of SYT of the same shape $\\lambda\\vdash n$, and this is a bijection $S_n\\leftrightarrow\\bigsqcup_\\lambda\\mathrm{SYT}(\\lambda)^2$, proving $n!=\\sum(f^\\lambda)^2$. Example: $w=3142$ gives $P=\\begin{smallmatrix}1&2\\\\3&4\\end{smallmatrix}$, $Q=\\begin{smallmatrix}1&3\\\\2&4\\end{smallmatrix}$, shape $(2,2)$.",
        "**Schensted's theorem.** For $w\\mapsto(P,Q)$ of shape $\\lambda$: $\\lambda_1$ is the length of the longest increasing subsequence of $w$ and $\\lambda_1'$ (the number of rows) the longest decreasing one. $w=2\\,7\\,4\\,3\\,8\\,1\\,6\\,5$ has shape $(3,2,2,1)$: longest increasing subsequence $3$ (e.g. $2,4,8$ or $2,3,6$), longest decreasing $4$ ($7,4,3,1$). This implies Erdos-Szekeres: a permutation of length $>(r-1)(s-1)$ cannot have shape inside an $(s-1)\\times(r-1)$ box.",
        "**Symmetric functions and Schur functions.** The ring $\\Lambda$ has bases $m_\\lambda$ (monomial), $e_\\lambda$, $h_\\lambda$, $p_\\lambda$ (elementary, complete, power sum). The **Schur function** $s_\\lambda(x)=\\sum_Tx^T$ over semistandard Young tableaux (rows weakly increasing, columns strictly increasing): $s_{(2,1)}(x_1,x_2)=x_1^2x_2+x_1x_2^2$. Specializations: $s_{(n)}=h_n$, $s_{(1^n)}=e_n$. Number of SSYT with entries $\\le3$: $(2,1)$: $8$; $(2,2)$: $6$; $(3)$: $10$; $(3,1)$: $15$; $(2,1,1)$: $3$.",
        "**Hook content formula and $GL_n$.** $s_\\lambda(1^n)=\\prod_\\square\\frac{n+c(\\square)}{h(\\square)}$ with $c=$ column minus row: $s_{(2,1)}(1^3)=\\frac{3\\cdot4\\cdot2}{3\\cdot1\\cdot1}=8$, the dimension of the adjoint representation of $SL_3$. The Schur functions $s_\\lambda(x_1,\\dots,x_n)$ are the characters of the irreducible polynomial representations of $GL_n$, and $s_\\lambda(1^n)$ their dimensions.",
        "**Pieri, Kostka, Littlewood-Richardson, Cauchy.** $h_\\mu=\\sum_\\lambda K_{\\lambda\\mu}s_\\lambda$ with Kostka numbers $K_{\\lambda\\mu}$ (number of SSYT of shape $\\lambda$ and content $\\mu$): $h_2h_1=s_3+s_{21}$ (dimensions at $n=3$: $18=10+8$ ✓). **LR rule:** $s_\\mu s_\\nu=\\sum c^\\lambda_{\\mu\\nu}s_\\lambda$ with $c^\\lambda_{\\mu\\nu}\\ge0$ counting skew tableaux; $s_{21}s_1=s_{31}+s_{22}+s_{211}$ ($24=15+6+3$ ✓). **Cauchy identity:** $\\sum_\\lambda s_\\lambda(x)s_\\lambda(y)=\\prod_{i,j}\\frac1{1-x_iy_j}$, which is the generating-function form of RSK.",
      ],
      theory: [
        "**Proof of the hook length formula (Greene-Nijenhuis-Wilf idea).** Pick a box of $\\lambda$ uniformly at random and keep jumping to a uniformly random box in the hook of the current box until a corner is reached. The probability of ending at corner $c$ equals $f^{\\lambda-c}/f^\\lambda$ when the formula holds for $\\lambda-c$; these probabilities sum to $1$ and give the recursion $f^\\lambda=\\sum_cf^{\\lambda-c}$, so induction on $n$ proves $f^\\lambda=n!/\\prod h$. Other proofs use the Frobenius determinantal formula or the Hillman-Grassl bijections.",
        "**Why RSK is a bijection.** Row insertion has an inverse (reverse bumping) once the recording tableau $Q$ tells which corner to remove at each step. The pair $(P,Q)$ is a pair of SYT of equal shape; conversely any such pair reverse-bumps to a unique permutation. Symmetry: $w^{-1}\\mapsto(Q,P)$ (Schutzenberger), so involutions correspond to single tableaux and the number of involutions in $S_n$ is $\\sum_\\lambda f^\\lambda$.",
        "**Greene's theorem and shape.** The shape $\\lambda$ of $w$ records all increasing and decreasing subsequence statistics: $\\lambda_1+\\dots+\\lambda_k$ is the maximum size of a union of $k$ increasing subsequences. Longest increasing subsequences of random permutations: $\\lambda_1\\approx2\\sqrt n$ (Baik-Deift-Johansson: the fluctuations follow the Tracy-Widom law), a link to random matrices.",
        "**Symmetric functions and bases.** $\\Lambda$ is generated by $e_1,e_2,\\dots$ (fundamental theorem) and has the Hall inner product making $\\{s_\\lambda\\}$ orthonormal; $h_\\mu=\\sum K_{\\lambda\\mu}s_\\lambda$ shows $s_\\lambda$ is unitriangular over the monomial basis; the Jacobi-Trudi determinant $s_\\lambda=\\det(h_{\\lambda_i-i+j})$ and dual form with $e$ give $s_\\lambda$ in terms of the complete and elementary functions.",
        "**Frobenius characteristic.** The map $\\operatorname{ch}$ sends a class function $\\chi$ on $S_n$ to $\\sum_{\\mu}z_\\mu^{-1}\\chi(\\mu)p_\\mu\\in\\Lambda^n$, taking the irreducible character $\\chi^\\lambda$ to $s_\\lambda$; induction from Young subgroups corresponds to multiplication of $h$'s and restriction to skewing. This explains Pieri's rule as branching ($S_n\\downarrow S_{n-1}$ removes a box) and the LR coefficients as tensor-product multiplicities for $GL_n$ and induction multiplicities for $S_n$.",
        "**Cauchy identity from RSK.** The generating function of nonnegative integer matrices weighted by $x^{\\text{row sums}}y^{\\text{column sums}}$ is $\\prod\\frac1{1-x_iy_j}$; RSK for matrices (Knuth) maps such a matrix bijectively to a pair of SSYT of the same shape, with the content recorded by row and column sums, giving $\\sum_\\lambda s_\\lambda(x)s_\\lambda(y)$.",
      ],
      proofs: [
        "**Hook lengths of $(3,2)$ and $(3,2,1)$.** $(3,2)$: row 1 hooks $4,3,1$; row 2: $2,1$; $f=\\frac{5!}{4\\cdot3\\cdot1\\cdot2\\cdot1}=\\frac{120}{24}=5$ ✓ (the five SYT: $\\begin{smallmatrix}1&2&3\\\\4&5\\end{smallmatrix}$, $\\begin{smallmatrix}1&2&4\\\\3&5\\end{smallmatrix}$, $\\begin{smallmatrix}1&2&5\\\\3&4\\end{smallmatrix}$, $\\begin{smallmatrix}1&3&4\\\\2&5\\end{smallmatrix}$, $\\begin{smallmatrix}1&3&5\\\\2&4\\end{smallmatrix}$). $(3,2,1)$: hooks $5,3,1;3,1;1$: $f=\\frac{720}{45}=16$ ✓.",
        "**RSK of $3142$.** Insert $3$: $[3]$. Insert $1$: bumps $3$ to row 2: $P=[1],[3]$. Insert $4$: row 1 becomes $[1,4]$. Insert $2$: bumps $4$ into row 2: row 1 $[1,2]$; row 2: $4$ goes to the end of $[3]$: $[3,4]$. So $P=\\begin{smallmatrix}1&2\\\\3&4\\end{smallmatrix}$ with recording $Q$ recording where new boxes appeared at steps $1,2,3,4$: $Q=\\begin{smallmatrix}1&3\\\\2&4\\end{smallmatrix}$, shape $(2,2)$ ✓: longest increasing subsequence $2$ ($3,4$ or $1,4$), longest decreasing $2$ ($3,1$ or $4,2$).",
        "**Counting $\\sum f^2=n!$.** $S_4$: shapes $(4),(3,1),(2,2),(2,1,1),(1^4)$ have $f=1,3,2,3,1$: sum of squares $24$ ✓; $S_5$: $f=1,4,5,6,5,4,1$: $1+16+25+36+25+16+1=120$ ✓. The number of involutions in $S_4$ is $\\sum f^\\lambda=10$ ✓ ($1$ identity, $6$ transpositions, $3$ double transpositions).",
        "**Schur function check.** $s_{(2,1)}(x_1,x_2)$: SSYT of shape $(2,1)$ with entries in $\\{1,2\\}$: $\\begin{smallmatrix}1&1\\\\2\\end{smallmatrix}$ and $\\begin{smallmatrix}1&2\\\\2\\end{smallmatrix}$, giving $x_1^2x_2+x_1x_2^2$ (two terms; $s_{(2,1)}(1,1)=2$ ✓ by hook content: contents $0,1,-1$, $\\frac{2\\cdot3\\cdot1}{3\\cdot1\\cdot1}=2$). With three variables: $8$ tableaux ✓.",
        "**Pieri and Littlewood-Richardson.** $s_1s_1=s_2+s_{11}$ ($h_1^2=h_2+e_2$; dimensions $9=6+3$ at $n=3$ ✓). $s_{21}s_1=s_{31}+s_{22}+s_{211}$ (add one box in every legal way): at $n=3$: $8\\cdot3=24=15+6+3$ ✓.",
      ],
      example: [
        "**Physics and representation theory.** Characters of $GL_n$ and $U(n)$ (quarks and flavour symmetry: $s_{21}(1^3)=8$ is the SU(3) octet), spin chains and the Heisenberg model via the Bethe ansatz, and crystal bases; tensor product decompositions of $SU(N)$ multiplets are LR coefficients.",
        "**Probability and random matrices.** The longest increasing subsequence of a random permutation of $n$ is $\\approx2\\sqrt n$ (Vershik-Kerov, Logan-Shepp), with Tracy-Widom fluctuations (Baik-Deift-Johansson); the Plancherel measure $\\frac{(f^\\lambda)^2}{n!}$ on partitions governs the shape of random Young diagrams and connects to random matrix theory.",
        "**Algebraic geometry and computing.** Schubert calculus on Grassmannians uses Schur functions (the cohomology ring of $G(k,n)$ is a quotient of $\\Lambda$ with LR structure constants); SageMath and symmetric function software compute Kostka and LR coefficients; enumeration of lattice paths, plane partitions and tilings reduce to tableaux counts.",
      ],
      mistakes: [
        "Confusing standard and semistandard tableaux: standard tableaux use $1,\\dots,n$ once each (counted by $f^\\lambda$); semistandard allow repeats with rows weakly and columns strictly increasing (counted by $s_\\lambda(1^n)$).",
        "Computing hook lengths without counting the box itself: hook length = arm + leg + $1$.",
        "Thinking RSK sends a permutation to a single tableau: it produces a **pair** $(P,Q)$ of the same shape; $P$ alone is not invertible.",
        "Mixing rows and columns in Schensted's theorem: the first row length is the longest **increasing** subsequence, the number of rows is the longest **decreasing** one.",
        "Assuming $s_\\lambda(x_1,\\dots,x_n)$ is nonzero for every $\\lambda$: it vanishes when $\\lambda$ has more than $n$ rows (no strictly increasing column of that length exists).",
      ],
      formulas: [
        "$f^\\lambda=\\frac{n!}{\\prod h(\\square)}$; $\\sum_{\\lambda\\vdash n}(f^\\lambda)^2=n!$; $f^{(n,n)}=C_n=\\frac1{n+1}\\binom{2n}n$; $p(n)$: $1,2,3,5,7,11,15,22,30$",
        "RSK: $S_n\\leftrightarrow\\bigsqcup_\\lambda\\mathrm{SYT}(\\lambda)^2$; $\\lambda_1=$ LIS, $\\lambda_1'=$ LDS; $\\sum_\\lambda f^\\lambda=\\#\\{w:w^2=1\\}$",
        "$s_\\lambda=\\sum_{T\\in\\mathrm{SSYT}}x^T$; $s_\\lambda(1^n)=\\prod\\frac{n+c(\\square)}{h(\\square)}$; $s_{(2,1)}(1^3)=8$; $h_\\mu=\\sum K_{\\lambda\\mu}s_\\lambda$",
        "$s_\\mu s_\\nu=\\sum c^\\lambda_{\\mu\\nu}s_\\lambda$; $\\sum_\\lambda s_\\lambda(x)s_\\lambda(y)=\\prod\\frac1{1-x_iy_j}$; Jacobi-Trudi: $s_\\lambda=\\det(h_{\\lambda_i-i+j})$",
      ],
      deep: {
        intro: [
          "**Macdonald polynomials and positivity.** The Hall-Littlewood and Macdonald polynomials $P_\\lambda(x;q,t)$ interpolate between Schur, monomial and other bases; Haiman proved the $n!$ conjecture (positivity of the $q,t$-Kostka coefficients) using the Hilbert scheme of points in the plane, a deep link between symmetric functions, geometry and the diagonal coinvariants of $S_n$ ($\\dim=(n+1)^{n-1}$).",
          "**Kazhdan-Lusztig theory and Schubert calculus.** Kazhdan-Lusztig polynomials, positivity of LR coefficients (saturation: Knutson-Tao), and the geometric interpretation as intersection numbers on Grassmannians and flag varieties (Schubert polynomials of Lascoux-Schutzenberger) form the algebraic-geometric side of the subject; cluster algebras (Fomin-Zelevinsky) give another source of positivity.",
        ],
        key: [
          "**Haiman:** the $n!$ conjecture and diagonal coinvariants of dimension $(n+1)^{n-1}$.",
          "**Knutson-Tao saturation:** $c^{N\\lambda}_{N\\mu,N\\nu}\\ne0\\Rightarrow c^\\lambda_{\\mu\\nu}\\ne0$ (Horn problem).",
          "**Schubert polynomials** represent Schubert classes in flag varieties.",
        ],
        example: [
          "**Parking functions.** Diagonal coinvariants of $S_3$ have dimension $(3+1)^{3-1}=16$ (equal to the number of parking functions of length $3$).",
          "**Horn's problem.** Which eigenvalue triples $\\alpha,\\beta,\\gamma$ occur for Hermitian $A+B=C$ is decided by whether $c^{\\gamma}_{\\alpha\\beta}\\ne0$ (Klyachko, Knutson-Tao).",
          "**Schubert calculus.** In $G(2,4)$, the class $\\sigma_1^2=\\sigma_2+\\sigma_{11}$ (Pieri), and $\\sigma_1^4=2\\sigma_{22}$ counts the $2$ lines meeting $4$ general lines in $\\mathbb P^3$.",
        ],
        mistakes: [
          "Treating the saturation theorem as stating positivity of all coefficients: it concerns when a coefficient is nonzero.",
          "Assuming Macdonald positivity is elementary: it required the geometry of the Hilbert scheme.",
          "Confusing Schur polynomials (finitely many variables) with Schubert polynomials (indexed by permutations).",
        ],
        formulas: [
          "$\\dim DH_n=(n+1)^{n-1}$ (parking functions); $\\sigma_1^2=\\sigma_2+\\sigma_{11}$ in $G(2,4)$",
          "$c^{N\\lambda}_{N\\mu,N\\nu}\\ne0\\Rightarrow c^\\lambda_{\\mu\\nu}\\ne0$ (Knutson-Tao)",
          "$\\sigma_1^4=2\\sigma_{22}$: two lines meet four general lines",
        ],
      },
      quiz: [
        mc("Basics", "The number of partitions of $5$ is", "$7$", ["$5$", "$11$", "$8$"], "$p(5)=7$."),
        mc("Basics", "A standard Young tableau of shape $\\lambda\\vdash n$ uses", "each of $1,\\dots,n$ once, increasing along rows and columns", ["entries with repeats allowed", "only the number $1$", "any real numbers"], "Counted by $f^\\lambda$."),
        mc("Key ideas", "The hook length formula is $f^\\lambda=$", "$n!/\\prod h(\\square)$", ["$n/\\prod h$", "$\\prod h/n!$", "$n!\\prod h$"], "Product over all boxes."),
        mc("Key ideas", "RSK sends a permutation to", "a pair of standard tableaux of the same shape", ["a single tableau", "a partition only", "a matrix"], "$(P,Q)$."),
        mc("Worked examples", "The number of SYT of shape $(3,2)$ is", "$5$", ["$6$", "$10$", "$3$"], "$\\frac{120}{4\\cdot3\\cdot1\\cdot2\\cdot1}$."),
        mc("Worked examples", "The dimensions of the irreducible representations of $S_4$ are", "$1,3,2,3,1$", ["$1,1,1,1,1$", "$1,2,3,4$", "$1,4,6,4,1$"], "$1+9+4+9+1=24$."),
        mc("Worked examples", "$s_{(2,1)}(x_1,x_2)$ equals", "$x_1^2x_2+x_1x_2^2$", ["$x_1^2+x_2^2$", "$x_1x_2$", "$x_1^2x_2^2$"], "Two semistandard tableaux."),
        mc("Theory and proofs", "By Schensted's theorem the first row length of the RSK shape equals", "the longest increasing subsequence", ["the longest decreasing subsequence", "$n$", "the number of cycles"], "The number of rows is the longest decreasing one."),
        mc("Theory and proofs", "The Cauchy identity is $\\sum_\\lambda s_\\lambda(x)s_\\lambda(y)=$", "$\\prod_{i,j}\\frac1{1-x_iy_j}$", ["$\\prod(1+x_iy_j)$", "$\\sum x_iy_j$", "$1$"], "Generating-function form of RSK for matrices."),
        mc("Theory and proofs", "The Schur functions $s_\\lambda(x_1,\\dots,x_n)$ are the characters of", "irreducible polynomial representations of $GL_n$", ["permutation representations of $S_n$ only", "the regular representation", "no representation"], "$s_\\lambda(1^n)$ gives the dimension."),
        mc("Common mistakes", "Hook length of a box equals", "arm plus leg plus $1$", ["arm plus leg", "arm times leg", "the row length"], "The box itself counts."),
        mc("Common mistakes", "Semistandard tableaux have rows and columns that are", "weakly increasing along rows, strictly down columns", ["strictly along rows", "constant", "decreasing"], "Counted by Schur functions."),
        mc("Common mistakes", "In finitely many variables $s_\\lambda(x_1,\\dots,x_n)$ vanishes when", "$\\lambda$ has more than $n$ rows", ["$\\lambda$ has more than $n$ columns", "$|\\lambda|>n$", "never"], "No SSYT with strictly increasing columns of length $>n$.", true),
        mc("Quick reference", "$\\sum_{\\lambda\\vdash n}(f^\\lambda)^2=$", "$n!$", ["$2^n$", "$p(n)$", "$n$"], "RSK bijection."),
        mc("Quick reference", "$s_{21}\\cdot s_1=$", "$s_{31}+s_{22}+s_{211}$", ["$s_{31}+s_{22}$", "$s_{3}+s_{111}$", "$s_{21}$"], "Pieri: add one box."),
      ],
    },
  );

  // ---- Figures: the hook lengths of (4,3,1); RSK of 3142. ----
  const hooks = (() => {
    let inner = text(240, 14, "Hook lengths of the shape (4,3,1): f = 8!/(6*4*3*1*4*2*1*1) = 70", label("fg-ta", "middle", 11));
    const shape = [4, 3, 1]; const conj = [3, 2, 2, 1]; const s = 34; const ox = 60; const oy = 36;
    shape.forEach((r, i) => { for (let j = 0; j < r; j += 1) { const h = (r - j - 1) + (conj[j] - i - 1) + 1; inner += rect(ox + j * s, oy + i * s, s, s, h === 1 ? "fg-fill-c" : h > 3 ? "fg-fill-a" : "fg-fill-b", 2) + text(ox + j * s + s / 2, oy + i * s + s / 2 + 5, String(h), label("fg-t", "middle", 14)); } });
    inner += text(260, 60, "hook = the box, the boxes to its right", label("fg-t", "start", 10)) + text(260, 76, "and the boxes below it", label("fg-t", "start", 10)) + text(260, 100, "hook product = 576", label("fg-tb", "start", 10)) + text(260, 118, "8! = 40320; 40320 / 576 = 70", label("fg-ta", "start", 10)) + text(260, 142, "70 standard Young tableaux", label("fg-tc", "start", 11));
    return FG.svg(inner, "The Young diagram of shape 4, 3, 1 with each box labelled by its hook length: the first row 6, 4, 3, 1, the second row 4, 2, 1 and the third row 1, with the product 576 and the count 40320 divided by 576 equal to 70 standard Young tableaux", { w: 480, h: 176 });
  })();
  const rsk = (() => {
    let inner = text(240, 14, "RSK of the permutation 3 1 4 2: shape (2,2), P and Q tableaux", label("fg-ta", "middle", 12));
    const steps = [["insert 3", [[3]]], ["insert 1", [[1], [3]]], ["insert 4", [[1, 4], [3]]], ["insert 2", [[1, 2], [3, 4]]]];
    steps.forEach(([nm, rows], k) => { const x0 = 40 + k * 110; inner += text(x0 + 24, 40, nm, label("fg-tb", "middle", 10)); rows.forEach((row, i) => row.forEach((v, j) => { inner += rect(x0 + j * 26, 52 + i * 26, 26, 26, "fg-fill-a", 2) + text(x0 + j * 26 + 13, 52 + i * 26 + 18, String(v), label("fg-t", "middle", 13)); })); });
    inner += text(120, 130, "P = [1 2 / 3 4]", label("fg-ta", "middle", 12)) + text(300, 130, "Q = [1 3 / 2 4]", label("fg-tc", "middle", 12));
    inner += text(240, 156, "longest increasing = 2 = first row; longest decreasing = 2 = number of rows", label("fg-tm", "middle", 10));
    return FG.svg(inner, "Four stages of row insertion of the permutation 3, 1, 4, 2: inserting 3 gives a single box, inserting 1 bumps 3 into the second row, inserting 4 appends to the first row and inserting 2 bumps 4 into the second row, ending with insertion tableau 1 2 over 3 4 and recording tableau 1 3 over 2 4 of shape 2, 2", { w: 480, h: 176 });
  })();
  FIGURES["algebraic-combinatorics-partitions-young-tableaux-hook-length-formula-rsk-correspondence-and-schur-functions"] = [
    { section: "Key ideas", caption: "Hook lengths of the shape (4,3,1) give 70 standard tableaux.", svg: hooks },
    { section: "Worked examples", caption: "Row insertion turns the permutation 3142 into a pair of 2x2 tableaux.", svg: rsk },
  ];
})();
