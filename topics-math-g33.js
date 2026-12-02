// Built-in topics (Mathematics, graduate, Differential geometry and manifolds, part 6): Lie groups.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "lie-groups-left-invariant-fields-exponential-map-adjoint-action-homogeneous-spaces-and-the-classical-groups",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Lie Groups: Left-Invariant Fields, the Exponential Map, the Adjoint Action, Homogeneous Spaces and the Classical Groups",
      keywords: ["lie group as a smooth manifold with group structure", "left invariant vector fields and the lie algebra of a lie group", "exponential map of a lie group and the matrix exponential", "one parameter subgroups", "adjoint representation of a lie group ad and ad", "su(2) is the three sphere and so(3) is projective three space", "homogeneous space g/h such as the sphere so(n+1)/so(n)", "maurer cartan form", "bi invariant metric on a compact lie group", "killing form and semisimple lie algebras", "classical groups sl so su sp dimensions", "lie's theorems on subgroups and homomorphisms"],
      intro: [
        "A **Lie group** is a group that is also a smooth manifold, with multiplication and inversion smooth. Continuous symmetry is described this way: rotations $SO(3)$, unitary matrices $U(n)$, the Lorentz group, and gauge groups of particle physics. Because every point of $G$ looks like the identity (translate by a group element), the whole group is controlled by its behaviour near the identity, the **Lie algebra** $\\mathfrak g=T_eG$.",
        "$\\mathfrak g$ is a vector space with a bracket, obtained from the Lie bracket of **left-invariant vector fields**; for matrix groups it is the commutator $[A,B]=AB-BA$. The **exponential map** $\\exp:\\mathfrak g\\to G$ (for matrices, the power series $e^X$) turns Lie algebra elements into one-parameter subgroups and links the two worlds: much of the structure theory reduces to linear algebra.",
        "This guide defines Lie groups and Lie algebras, computes $\\exp$, the adjoint representation and the examples $SU(2)$, $SO(3)$ and the classical groups, introduces homogeneous spaces $G/H$ (which include spheres, projective spaces and Grassmannians), and states Lie's correspondence between groups and algebras.",
      ],
      key: [
        "**Examples and dimensions.** $GL_n(\\mathbb R)$: $n^2$; $SL_n$: $n^2-1$; $O(n)$, $SO(n)$: $\\frac{n(n-1)}2$; $U(n)$: $n^2$; $SU(n)$: $n^2-1$; $Sp(n)$: $n(2n+1)$. $SO(2)=U(1)=S^1$; $SU(2)\\cong S^3$ (unit quaternions, dimension $3$); $SO(3)\\cong\\mathbb{RP}^3=SU(2)/\\{\\pm1\\}$.",
        "**Left-invariant fields and the Lie algebra.** For $X\\in T_eG$ define $X_g=d(L_g)_eX$; this is a smooth left-invariant vector field, and $[X,Y]$ of two such fields is again left-invariant, giving $[\\,,]$ on $T_eG$. For matrix groups $[X,Y]=XY-YX$. The bracket is antisymmetric and satisfies the Jacobi identity.",
        "**Matrix Lie algebras.** $\\mathfrak{gl}_n$: all matrices; $\\mathfrak{sl}_n$: $\\operatorname{tr}X=0$; $\\mathfrak{so}(n)$: $X^T=-X$; $\\mathfrak u(n)$: $X^\\ast=-X$; $\\mathfrak{su}(n)$: both $X^\\ast=-X$ and $\\operatorname{tr}X=0$. In $\\mathfrak{so}(3)$ the standard basis $L_x,L_y,L_z$ satisfies $[L_x,L_y]=L_z$ (cyclically), the cross product, and $\\mathfrak{so}(3)\\cong\\mathfrak{su}(2)$.",
        "**Exponential map.** $\\exp(X)=\\sum_{k\\ge0}\\frac{X^k}{k!}$ for matrices; $t\\mapsto\\exp(tX)$ is the unique one-parameter subgroup with velocity $X$. Examples: $\\exp\\begin{pmatrix}0&-\\theta\\\\\\theta&0\\end{pmatrix}=\\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta\\end{pmatrix}$; $\\det\\exp X=e^{\\operatorname{tr}X}$, so $\\exp(\\mathfrak{sl}_n)\\subset SL_n$. $\\exp$ is a local diffeomorphism near $0$; for connected compact $G$ it is onto; for $SL_2(\\mathbb R)$ it is **not** onto (matrices with trace $<-2$, such as $\\operatorname{diag}(-2,-\\frac12)$, are not exponentials).",
        "**BCH formula.** $\\exp X\\exp Y=\\exp\\!\\big(X+Y+\\tfrac12[X,Y]+\\tfrac1{12}[X,[X,Y]]-\\tfrac1{12}[Y,[X,Y]]+\\cdots\\big)$: the group law is determined, near the identity, by the bracket. Commuting elements $[X,Y]=0$ give $\\exp X\\exp Y=\\exp(X+Y)$.",
        "**Adjoint representation.** $G$ acts on itself by conjugation, fixing $e$; its differential is $\\operatorname{Ad}:G\\to GL(\\mathfrak g)$, $\\operatorname{Ad}_gX=gXg^{-1}$ for matrices. Differentiating again gives $\\operatorname{ad}_XY=[X,Y]$ and the identity $\\operatorname{Ad}_{\\exp X}=e^{\\operatorname{ad}X}$. The Killing form $B(X,Y)=\\operatorname{tr}(\\operatorname{ad}_X\\operatorname{ad}_Y)$ is nondegenerate iff $\\mathfrak g$ is semisimple and negative definite iff $G$ is compact semisimple.",
        "**Homogeneous spaces.** If $H\\subset G$ is a closed subgroup, $G/H$ is a manifold of dimension $\\dim G-\\dim H$ on which $G$ acts transitively. $S^n=SO(n+1)/SO(n)$ ($\\frac{n(n+1)}2-\\frac{n(n-1)}2=n$ ✓); $\\mathbb{CP}^n=SU(n+1)/U(n)$ ($(n+1)^2-1-n^2=2n$ ✓); $G(k,n)=O(n)/(O(k)\\times O(n-k))$ ($G(2,5)$: $10-1-3=6$ ✓).",
        "**Lie's correspondence.** The map $G\\mapsto\\mathfrak g$ is an equivalence between simply connected Lie groups and finite-dimensional Lie algebras (over $\\mathbb R$). A Lie algebra homomorphism lifts to a group homomorphism when $G$ is simply connected; connected subgroups correspond to subalgebras. The double cover $SU(2)\\to SO(3)$ is the lift of $\\mathfrak{su}(2)\\cong\\mathfrak{so}(3)$.",
        "**Classification.** Compact simple Lie groups are classified (Killing, Cartan): families $A_n=SU(n+1)$ (dimension $n(n+2)$), $B_n=Spin(2n+1)$ and $C_n=Sp(n)$ (both $n(2n+1)$), $D_n=Spin(2n)$ ($n(2n-1)$), and exceptions $G_2,F_4,E_6,E_7,E_8$ of dimensions $14,52,78,133,248$.",
      ],
      theory: [
        "**Translation homogeneity.** Left multiplication $L_g$ is a diffeomorphism of $G$ carrying $e$ to $g$, so $TG\\cong G\\times\\mathfrak g$ is trivial: every Lie group is parallelizable. That is why $S^1$ and $S^3$ (unit complex numbers and unit quaternions) are parallelizable; $S^7$ is parallelizable too but is not a Lie group.",
        "**Why the bracket is on $T_eG$.** Left-invariant fields are determined by their value at $e$, and $L_g$ preserves the bracket: $[X,Y]$ of left-invariant fields is left-invariant. The bracket at $e$ is $\\frac{d^2}{ds\\,dt}\\big|_0\\,e^{sX}e^{tY}e^{-sX}\\cdots$ (the commutator), which for matrices is $XY-YX$.",
        "**Exponential is a local diffeomorphism.** $d\\exp_0=\\mathrm{id}$ since $\\frac d{dt}\\exp(tX)|_0=X$, so by the inverse function theorem $\\exp$ is a diffeomorphism from a neighbourhood of $0$ to a neighbourhood of $e$; its inverse $\\log$ gives canonical coordinates. $\\det\\exp X=e^{\\operatorname{tr}X}$ follows from triangularizing $X$ over $\\mathbb C$.",
        "**Maurer-Cartan form.** $\\theta=g^{-1}dg$ is the left-invariant $\\mathfrak g$-valued $1$-form with $d\\theta+\\theta\\wedge\\theta=0$ (flatness of the left-trivialization). It encodes the structure constants: if $e_i$ is a basis with $[e_i,e_j]=c^k_{ij}e_k$, the dual forms satisfy $d\\theta^k=-\\frac12c^k_{ij}\\theta^i\\wedge\\theta^j$.",
        "**Haar measure and bi-invariant metrics.** Compact (indeed unimodular) groups have a left- and right-invariant volume form, unique up to scale, so we can average: every representation of a compact group is unitary and decomposes into irreducibles. A compact group has a bi-invariant Riemannian metric, for which $\\exp$ agrees with the Riemannian exponential and $K(X,Y)=\\frac14|[X,Y]|^2\\ge0$.",
        "**Proof sketch of Lie's third theorem direction (simply connected case).** Given $\\mathfrak g$ one embeds it in $\\mathfrak{gl}_n$ (Ado), takes the subgroup generated by $\\exp\\mathfrak g$ and passes to its universal cover; uniqueness uses that a homomorphism is determined by its differential on a neighbourhood generating $G$ (a connected group is generated by any neighbourhood of $e$).",
      ],
      proofs: [
        "**$\\mathfrak{so}(3)$ and the cross product.** $L_x=\\begin{pmatrix}0&0&0\\\\0&0&-1\\\\0&1&0\\end{pmatrix}$, $L_y=\\begin{pmatrix}0&0&1\\\\0&0&0\\\\-1&0&0\\end{pmatrix}$; $L_xL_y-L_yL_x=L_z$ with $L_z=\\begin{pmatrix}0&-1&0\\\\1&0&0\\\\0&0&0\\end{pmatrix}$. $\\exp(\\theta L_z)$ is rotation about the $z$-axis by $\\theta$ (with $\\exp(2\\pi L_z)=I$); so a point of $\\mathfrak{so}(3)\\cong\\mathbb R^3$ is an axis-angle vector, a ball of radius $\\pi$ with antipodal boundary points identified gives $SO(3)\\cong\\mathbb{RP}^3$.",
        "**$SU(2)$ is $S^3$.** A matrix $\\begin{pmatrix}a&-\\bar b\\\\b&\\bar a\\end{pmatrix}$ with $|a|^2+|b|^2=1$ is in $SU(2)$, and $(a,b)\\in\\mathbb C^2=\\mathbb R^4$ runs over the unit $3$-sphere. The map $SU(2)\\to SO(3)$ (conjugation on traceless Hermitian matrices) has kernel $\\{\\pm I\\}$, so $\\pi_1(SO(3))=\\mathbb Z/2$ (the belt trick, the Dirac string trick).",
        "**$\\det\\exp X=e^{\\operatorname{tr}X}$ example.** $X=\\operatorname{diag}(1,-1)\\in\\mathfrak{sl}_2$: $\\exp X=\\operatorname{diag}(e,e^{-1})$ with determinant $1=e^0$ ✓. $X=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}$: $X^2=0$ so $\\exp X=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$, determinant $1$.",
        "**Exp is not onto for $SL_2(\\mathbb R)$.** For $X\\in\\mathfrak{sl}_2$, $X^2=-\\det X\\cdot I$. If $\\det X>0$ then $\\exp X$ is a rotation-type element of trace $2\\cos\\sqrt{\\det X}\\in[-2,2]$; if $\\det X<0$ the trace is $2\\cosh\\sqrt{-\\det X}\\ge2$; if $X$ is nilpotent trace $=2$. So any $g\\ne-I$ with $\\operatorname{tr}g<-2$, such as $\\operatorname{diag}(-2,-\\frac12)$ (trace $-2.5$), is not an exponential.",
        "**Dimension of $\\mathbb{CP}^2$.** $SU(3)/U(2)$: $8-4=4=\\dim_{\\mathbb R}\\mathbb{CP}^2$ ✓; $SO(5)/SO(4)=S^4$: $10-6=4$ ✓; $\\dim SU(3)=8$ (the gluon fields of QCD), $\\dim SU(2)\\times U(1)=4$ (electroweak).",
      ],
      example: [
        "**Physics.** Symmetry groups: rotations $SO(3)$ and spin $SU(2)$ in quantum mechanics, the Lorentz and Poincare groups in relativity, and $SU(3)\\times SU(2)\\times U(1)$ of the Standard Model; Noether's theorem turns continuous symmetries into conservation laws via the Lie algebra.",
        "**Robotics and vision.** Rigid motions form $SE(3)=SO(3)\\ltimes\\mathbb R^3$ (dimension $6$); the exponential map converts angular velocities into rotations, and Lie-group integrators and pose-graph optimization work in $\\mathfrak{se}(3)$.",
        "**Mathematics.** Lie groups act on geometric objects: homogeneous spaces and symmetric spaces (spheres, hyperbolic space, Grassmannians), automorphic forms on $SL_2(\\mathbb R)$ and the Langlands program, Fourier analysis on groups via representations.",
      ],
      mistakes: [
        "Assuming $\\exp$ is always surjective or injective: it fails to be onto for $SL_2(\\mathbb R)$ and is not injective on $\\mathfrak{so}(2)$ ($\\exp(2\\pi L)=I$).",
        "Assuming $\\exp(X+Y)=\\exp X\\exp Y$: true only if $[X,Y]=0$ (see the BCH correction terms).",
        "Treating $SO(3)$ as simply connected: its universal cover is $SU(2)\\cong S^3$ and $\\pi_1(SO(3))=\\mathbb Z/2$.",
        "Believing parallelizable implies a Lie group: $S^7$ is parallelizable but not a Lie group.",
        "Identifying isomorphic Lie algebras with isomorphic groups: $\\mathfrak{su}(2)\\cong\\mathfrak{so}(3)$ while $SU(2)\\not\\cong SO(3)$.",
      ],
      formulas: [
        "$\\exp X=\\sum X^k/k!$; $\\det\\exp X=e^{\\operatorname{tr}X}$; $\\exp X\\exp Y=\\exp(X+Y+\\frac12[X,Y]+\\cdots)$",
        "$\\operatorname{Ad}_gX=gXg^{-1}$; $\\operatorname{Ad}_{\\exp X}=e^{\\operatorname{ad}X}$; $[L_x,L_y]=L_z$",
        "$\\dim SO(n)=\\frac{n(n-1)}2$, $\\dim SU(n)=n^2-1$, $\\dim Sp(n)=n(2n+1)$; $\\dim G/H=\\dim G-\\dim H$",
        "Maurer-Cartan: $d\\theta+\\theta\\wedge\\theta=0$; bi-invariant metric: $K(X,Y)=\\frac14|[X,Y]|^2$",
      ],
      deep: {
        intro: [
          "**Structure theory and representations.** A compact connected Lie group has a maximal torus $T$, a Weyl group $W=N(T)/T$, and its irreducible representations are classified by dominant weights (Cartan-Weyl highest weight theory). The Weyl integration formula reduces integrals of class functions to $T$, and the Weyl character formula gives characters.",
          "**Symmetric spaces and holonomy.** Riemannian symmetric spaces $G/K$ (spheres, hyperbolic spaces, Grassmannians, $SU(n)/SO(n)$) are classified by Cartan; their curvature is covariantly constant and given by $R(X,Y)Z=-[[X,Y],Z]$ on $\\mathfrak p$. They are the main source of examples in the holonomy and rigidity theory seen earlier.",
        ],
        key: [
          "**Maximal tori and the Weyl group** organize compact groups and their representations.",
          "**Weyl integration formula** reduces class-function integrals to the torus.",
          "**Symmetric spaces** $G/K$ have curvature $R(X,Y)Z=-[[X,Y],Z]$.",
        ],
        example: [
          "**Maximal torus of $SU(2)$.** Diagonal matrices $\\operatorname{diag}(e^{i\\theta},e^{-i\\theta})$; $W=\\mathbb Z/2$ swaps $\\theta\\leftrightarrow-\\theta$; the Weyl character of the spin-$j$ representation is $\\frac{\\sin((2j+1)\\theta)}{\\sin\\theta}$.",
          "**Weyl integration.** For a class function $f$ on $SU(2)$: $\\int_{SU(2)}f=\\frac2\\pi\\int_0^\\pi f(\\theta)\\sin^2\\theta\\,d\\theta$ (check $f=1$: $\\frac2\\pi\\cdot\\frac\\pi2=1$).",
          "**Symmetric space dimension.** $SU(3)/SO(3)$ has dimension $8-3=5$ (Wigner-Dyson ensembles).",
        ],
        mistakes: [
          "Forgetting the Weyl group when computing characters (the torus alone overcounts by $|W|$).",
          "Treating every homogeneous space as symmetric (e.g. Berger spheres are homogeneous but not symmetric).",
          "Believing $\\exp$ restricted to the maximal torus covers the group for noncompact groups.",
        ],
        formulas: [
          "$\\chi_j(\\theta)=\\frac{\\sin((2j+1)\\theta)}{\\sin\\theta}$ on $SU(2)$",
          "$R(X,Y)Z=-[[X,Y],Z]$ on $\\mathfrak p$ for $G/K$ symmetric",
          "$|W(SU(n))|=n!$",
        ],
      },
      quiz: [
        mc("Basics", "A Lie group is a group that is also", "a smooth manifold with smooth operations", ["a vector space", "a finite set", "a ring"], "Multiplication and inversion are smooth."),
        mc("Basics", "The dimension of $SU(2)$ is", "$3$", ["$4$", "$2$", "$8$"], "$n^2-1$; it is $S^3$."),
        mc("Key ideas", "The Lie algebra of a matrix group has bracket", "$[X,Y]=XY-YX$", ["$XY$", "$X+Y$", "$XY+YX$"], "The commutator."),
        mc("Key ideas", "$\\exp\\begin{pmatrix}0&-\\theta\\\\\\theta&0\\end{pmatrix}$ is", "rotation by $\\theta$", ["the identity", "a scaling", "a shear"], "Cosine and sine entries."),
        mc("Worked examples", "$\\det\\exp X$ equals", "$e^{\\operatorname{tr}X}$", ["$\\operatorname{tr}X$", "$\\det X$", "$e^{\\det X}$"], "So $\\exp(\\mathfrak{sl}_n)\\subset SL_n$."),
        mc("Worked examples", "The dimension of $\\mathbb{CP}^2=SU(3)/U(2)$ is", "$4$", ["$2$", "$8$", "$6$"], "$8-4$."),
        mc("Worked examples", "$SO(3)$ is diffeomorphic to", "$\\mathbb{RP}^3$", ["$S^3$", "$S^2$", "$T^3$"], "$SU(2)/\\{\\pm1\\}$."),
        mc("Theory and proofs", "The exponential map is a local diffeomorphism at $0$ because", "$d\\exp_0$ is the identity", ["it is surjective", "$G$ is compact", "$G$ is abelian"], "Inverse function theorem."),
        mc("Theory and proofs", "A compact Lie group has a bi-invariant metric by", "averaging with Haar measure", ["Sard's theorem", "Frobenius", "Stokes"], "Left and right invariant measure exists."),
        mc("Theory and proofs", "Lie's correspondence is an equivalence between", "simply connected Lie groups and Lie algebras", ["all Lie groups and all Lie algebras", "compact groups only", "sets"], "Homomorphisms lift when the source is simply connected."),
        mc("Common mistakes", "$\\exp(X+Y)=\\exp X\\exp Y$ holds when", "$[X,Y]=0$", ["always", "never", "$X=Y^{-1}$ only"], "Otherwise BCH corrections appear."),
        mc("Common mistakes", "$\\exp:\\mathfrak{sl}_2(\\mathbb R)\\to SL_2(\\mathbb R)$ is", "not surjective", ["bijective", "surjective but not injective", "constant"], "Trace $<-2$ is missed."),
        mc("Common mistakes", "The spheres that are Lie groups are", "$S^0,S^1,S^3$", ["all spheres", "$S^2$ and $S^4$", "$S^7$ only"], "$S^7$ is parallelizable but not a group.", true),
        mc("Quick reference", "$\\dim Sp(n)=$", "$n(2n+1)$", ["$n^2$", "$2n$", "$n(n-1)/2$"], "$Sp(1)=SU(2)$ has dimension $3$."),
        mc("Quick reference", "The adjoint action satisfies", "$\\operatorname{Ad}_{\\exp X}=e^{\\operatorname{ad}X}$", ["$\\operatorname{Ad}_g=g$", "$\\operatorname{ad}_X=\\exp X$", "$\\operatorname{Ad}=\\det$"], "Differentiating conjugation."),
      ],
    },
  );

  // ---- Figures: one-parameter subgroup; dimensions table of classical groups. ----
  const expFig = (() => {
    let inner = text(240, 14, "exp turns the tangent space at e into the group: SO(2)", label("fg-ta", "middle", 12));
    inner += line(60, 130, 160, 130, "fg-axis") + text(110, 148, "Lie algebra so(2) = R", label("fg-tb", "middle", 10));
    inner += circle(110, 130, 3.5, "fg-fill-c") + text(110, 120, "0", label("fg-tc", "middle", 10));
    inner += circle(130, 130, 3.5, "fg-fill-a") + text(130, 120, "theta", label("fg-ta", "middle", 10));
    inner += arrow(170, 96, 230, 96, "fg-b") + text(200, 88, "exp", label("fg-tb", "middle", 11));
    inner += circle(330, 90, 50, "fg-fill-a") + circle(380, 90, 4, "fg-fill-c") + text(398, 94, "e = I", label("fg-tc", "start", 10));
    inner += circle(330 + 50 * Math.cos(1), 90 - 50 * Math.sin(1), 3.5, "fg-fill-b") + text(330 + 58 * Math.cos(1), 90 - 58 * Math.sin(1), "R(theta)", label("fg-tb", "start", 10));
    inner += text(330, 160, "[[cos t, -sin t], [sin t, cos t]]", label("fg-t", "middle", 10)) + text(330, 90, "SO(2)", label("fg-ta", "middle", 12));
    return FG.svg(inner, "A line segment representing the Lie algebra so(2) with the origin and a point theta, an arrow labelled exp, and a circle representing the group SO(2) with the identity matrix marked at the right and a second point marked R of theta, the rotation matrix with cosine and sine entries", { w: 480, h: 176 });
  })();
  const dimTable = (() => {
    let inner = text(240, 14, "Classical groups and the homogeneous spaces they give", label("fg-ta", "middle", 12));
    const rows = [["SO(n)", "n(n-1)/2", "S^n = SO(n+1)/SO(n): n"], ["SU(n)", "n^2 - 1", "CP^n = SU(n+1)/U(n): 2n"], ["Sp(n)", "n(2n+1)", "HP^n = Sp(n+1)/Sp(n)Sp(1): 4n"], ["O(n)", "n(n-1)/2", "G(k,n): k(n-k) (G(2,5): 6)"], ["SU(3), SO(5), Sp(2)", "8, 10, 10", "the rank-2 compact simple groups"]];
    inner += text(60, 38, "group", label("fg-tb", "middle", 10)) + text(170, 38, "dimension", label("fg-tb", "middle", 10)) + text(350, 38, "homogeneous space: dimension", label("fg-tb", "middle", 10)) + line(20, 44, 460, 44, "fg-axis");
    rows.forEach((r, i) => { const y = 64 + i * 22; inner += text(60, y, r[0], label("fg-ta", "middle", 11)) + text(170, y, r[1], label("fg-t", "middle", 11)) + text(350, y, r[2], label("fg-t", "middle", 10)); });
    inner += text(240, 172, "dim G/H = dim G - dim H", label("fg-tc", "middle", 11));
    return FG.svg(inner, "A table with columns for the group, its dimension, and a homogeneous space with its dimension: SO(n) of dimension n(n-1)/2 gives the sphere of dimension n, SU(n) of dimension n squared minus one gives complex projective space of dimension 2n, Sp(n) gives quaternionic projective space of dimension 4n, O(n) gives Grassmannians of dimension k times n minus k, and SL(n) is listed with SU(3), SO(5) and Sp(2) of dimensions 8, 10 and 10", { w: 480, h: 176 });
  })();
  FIGURES["lie-groups-left-invariant-fields-exponential-map-adjoint-action-homogeneous-spaces-and-the-classical-groups"] = [
    { section: "Key ideas", caption: "The exponential map carries the line of angles onto the circle of rotations.", svg: expFig },
    { section: "Worked examples", caption: "Dimension counts for classical groups and the spaces G/H they act on.", svg: dimTable },
  ];
})();
