// Free-response questions for guides added after the first library (batch 103: mathematics, graduate, Differential geometry and manifolds).

(() => {
  Object.assign(FREE_RESPONSE, {
    "smooth-manifolds-charts-atlases-regular-value-theorem-submanifolds-sard-and-whitney-embedding": [
      fr(
        "(a) State the regular value theorem. (b) Use it to show $S^2$ is a manifold and compute $\\dim SO(3)$. (c) Why is the cone $x^2+y^2=z^2$ not a manifold at the origin?",
        "**(a)** If $c$ is a regular value of a smooth $f:M^m\\to N^k$ (that is, $df_p$ is onto at every $p\\in f^{-1}(c)$), then $f^{-1}(c)$ is an embedded submanifold of dimension $m-k$.",
        "**(b)** $f=x^2+y^2+z^2$ has $df=(2x,2y,2z)\\ne0$ away from the origin, so $S^2=f^{-1}(1)$ is a $2$-manifold. $SO(3)\\subset O(3)=F^{-1}(I)$ with $F(A)=A^TA$ into the $6$-dimensional symmetric matrices, so $\\dim=9-6=3$.",
        "**(c)** At the origin $df=0$, so $0$ is a critical value and the theorem does not apply; indeed removing the vertex disconnects a small neighbourhood into two pieces, unlike an interval or disc.",
      ),
      fr(
        "(a) Describe two stereographic charts on $S^1$ and their transition map. (b) State Sard's theorem and Whitney's embedding theorem. (c) Compute $\\dim G(2,5)$.",
        "**(a)** $\\varphi_N=\\frac x{1-y}$, $\\varphi_S=\\frac x{1+y}$; since $x^2=1-y^2$, $\\varphi_N\\varphi_S=1$, so the transition map is $t\\mapsto1/t$, smooth on $\\mathbb R\\setminus0$.",
        "**(b)** Sard: critical values of a smooth map have measure zero. Whitney: every smooth $n$-manifold embeds in $\\mathbb R^{2n}$ (and immerses in $\\mathbb R^{2n-1}$).",
        "**(c)** $k(n-k)=2\\cdot3=6$; charts are the row spaces of $[I_2\\,|\\,B]$ with $B\\in M_{2\\times3}$.",
      ),
    ],
    "tangent-bundles-and-vector-fields-derivations-flows-lie-bracket-frobenius-theorem-and-the-hairy-ball-theorem": [
      fr(
        "(a) Compute $[\\partial_x,x\\partial_y]$ and $[x\\partial_x,y\\partial_y]$. (b) Find the flow of $x\\partial_y-y\\partial_x$. (c) What does $[X,Y]=0$ mean for flows?",
        "**(a)** $[\\partial_x,x\\partial_y]=\\partial_y$ (the coefficient $x$ is differentiated); $[x\\partial_x,y\\partial_y]=0$ since the fields involve different variables.",
        "**(b)** $x'=-y$, $y'=x$ gives $(x_0\\cos t-y_0\\sin t,\;x_0\\sin t+y_0\\cos t)$, rotation by $t$.",
        "**(c)** The flows commute: $\\phi^X_s\\phi^Y_t=\\phi^Y_t\\phi^X_s$, and there are local coordinates in which $X=\\partial_1$, $Y=\\partial_2$.",
      ),
      fr(
        "(a) State the Poincare-Hopf theorem and use it to prove the hairy ball theorem. (b) State Frobenius's theorem and test $\\operatorname{span}\\{\\partial_x,\\partial_y+x\\partial_z\\}$. (c) For which $n$ is $S^n$ parallelizable?",
        "**(a)** For a vector field with isolated zeros on a compact manifold, the sum of indices is $\\chi(M)$. Since $\\chi(S^2)=2\\ne0$, any vector field on $S^2$ has a zero.",
        "**(b)** A distribution is integrable iff it is involutive. Here $[\\partial_x,\\partial_y+x\\partial_z]=\\partial_z$ is not in the span, so the plane field is not integrable (a contact structure).",
        "**(c)** Only $n=1,3,7$, from the unit complex numbers, quaternions and octonions.",
      ),
    ],
    "differential-forms-wedge-product-exterior-derivative-pullback-generalized-stokes-theorem-and-the-poincare-lemma": [
      fr(
        "(a) Compute $d(x^2y)$ and $d(d(x^2y))$. (b) Show $\\omega=x\\,dy$ satisfies Stokes on the unit disc. (c) Express $dx\\wedge dy$ in polar coordinates.",
        "**(a)** $d(x^2y)=2xy\\,dx+x^2dy$ and $d$ of that is $2x\\,dy\\wedge dx+2x\\,dx\\wedge dy=0$.",
        "**(b)** $d\\omega=dx\\wedge dy$ integrates to the area $\\pi$; on the circle $\\oint x\\,dy=\\int_0^{2\\pi}\\cos^2t\\,dt=\\pi$ ✓.",
        "**(c)** $dx\\wedge dy=r\\,dr\\wedge d\\theta$.",
      ),
      fr(
        "(a) Show $d\\theta=\\frac{x\\,dy-y\\,dx}{x^2+y^2}$ is closed but not exact on $\\mathbb R^2\\setminus0$. (b) State the Poincare lemma and Cartan's formula. (c) What are the Betti numbers of $T^2$ and $S^2$?",
        "**(a)** The mixed partials of the coefficients agree ($\\frac{y^2-x^2}{r^4}$ both ways), so $d\\omega=0$; but $\\oint\\omega=2\\pi\\ne0$, which is impossible for an exact form.",
        "**(b)** On a star-shaped domain closed forms of positive degree are exact. $\\mathcal L_X\\omega=d\\iota_X\\omega+\\iota_Xd\\omega$.",
        "**(c)** $T^2$: $1,2,1$; $S^2$: $1,0,1$.",
      ),
    ],
    "riemannian-metrics-and-curvature-geodesics-christoffel-symbols-sectional-ricci-and-scalar-curvature-hopf-rinow-and-bonnet-myers": [
      fr(
        "(a) Compute the Christoffel symbols of $d\\theta^2+\\sin^2\\theta\\,d\\varphi^2$ and show the equator is a geodesic. (b) Find the Ricci and scalar curvature of the unit $S^3$. (c) State the Gauss-Bonnet theorem for a closed surface.",
        "**(a)** $\\Gamma^\\theta_{\\varphi\\varphi}=-\\sin\\theta\\cos\\theta$, $\\Gamma^\\varphi_{\\theta\\varphi}=\\cot\\theta$. On the equator $\\theta''=\\sin\\theta\\cos\\theta\\,\\varphi'^2=0$ since $\\cos\\frac\\pi2=0$.",
        "**(b)** Constant curvature $1$ in dimension $3$: $\\operatorname{Ric}=(n-1)g=2g$, $s=n(n-1)=6$.",
        "**(c)** $\\int_MK\\,dA=2\\pi\\chi(M)=2\\pi(2-2g)$.",
      ),
      fr(
        "(a) Compare the circumference of a geodesic circle of radius $1$ in the sphere, plane and hyperbolic plane. (b) State Hopf-Rinow and Bonnet-Myers.",
        "**(a)** $2\\pi\\sin1=5.287$, $2\\pi=6.283$, $2\\pi\\sinh1=7.384$: positive curvature shrinks circles, negative curvature enlarges them.",
        "**(b)** Hopf-Rinow: a connected Riemannian manifold is metrically complete iff geodesics extend for all time, and then any two points are joined by a minimizing geodesic. Bonnet-Myers: complete with $\\operatorname{Ric}\\ge(n-1)\\kappa g$, $\\kappa>0$, implies compact with diameter at most $\\pi/\\sqrt\\kappa$.",
      ),
    ],
    "connections-and-parallel-transport-covariant-derivative-levi-civita-connection-holonomy-and-gauge-theory": [
      fr(
        "(a) State the Levi-Civita theorem. (b) Find the holonomy of parallel transport around the latitude at colatitude $\\pi/3$ on the unit sphere. (c) Why is it equal to the enclosed area?",
        "**(a)** A Riemannian manifold has a unique connection that is torsion free and metric compatible, given by the Koszul formula for $\\Gamma^k_{ij}$.",
        "**(b)** $2\\pi(1-\\cos\\frac\\pi3)=\\pi$.",
        "**(c)** The cap has area $2\\pi(1-\\cos\\theta_0)$ and $K=1$; in general holonomy angle $=\\int K\\,dA$ (Ambrose-Singer: curvature produces holonomy).",
      ),
      fr(
        "(a) Why does the Foucault pendulum turn $2\\pi\\sin\\phi$ per day? (b) Why are nonzero Christoffel symbols in polar coordinates on the plane not a sign of curvature?",
        "**(a)** The pendulum plane is parallel transported around the circle of latitude as the Earth turns; the holonomy is $2\\pi(1-\\sin\\phi)$, leaving $2\\pi\\sin\\phi$ of rotation relative to the Earth ($271^\\circ$ at Paris, $360^\\circ$ at the pole).",
        "**(b)** Christoffel symbols depend on coordinates (they are not tensors); in polar coordinates $\\Gamma^r_{\\theta\\theta}=-r$ and $\\Gamma^\\theta_{r\\theta}=\\frac1r$ but the curvature tensor is $0$.",
      ),
    ],
    "lie-groups-left-invariant-fields-exponential-map-adjoint-action-homogeneous-spaces-and-the-classical-groups": [
      fr(
        "(a) Compute $\\exp$ of the generator of rotations in the plane and $\\det\\exp X$. (b) Compute $\\dim SO(4)$ and $\\dim\\mathbb{CP}^2$ as $SU(3)/U(2)$. (c) Is $\\exp:\\mathfrak{sl}_2(\\mathbb R)\\to SL_2(\\mathbb R)$ onto?",
        "**(a)** $\\exp\\begin{pmatrix}0&-\\theta\\\\\\theta&0\\end{pmatrix}$ is the rotation matrix by $\\theta$; $\\det\\exp X=e^{\\operatorname{tr}X}$.",
        "**(b)** $\\dim SO(4)=6$; $\\dim\\mathbb{CP}^2=8-4=4$.",
        "**(c)** No: for traceless $X$ the trace of $\\exp X$ is $2\\cos\\sqrt{\\det X}$, $2$ or $2\\cosh\\sqrt{-\\det X}$, never below $-2$ except at $-I$, so $\\operatorname{diag}(-2,-\\frac12)$ is missed.",
      ),
      fr(
        "(a) Show $SU(2)$ is $S^3$ and describe the covering to $SO(3)$. (b) State Lie's correspondence.",
        "**(a)** $\\begin{pmatrix}a&-\\bar b\\\\b&\\bar a\\end{pmatrix}$ with $|a|^2+|b|^2=1$; conjugation on traceless Hermitian matrices gives $SU(2)\\to SO(3)$ with kernel $\\{\\pm I\\}$, so $SO(3)\\cong\\mathbb{RP}^3$ and $\\pi_1(SO(3))=\\mathbb Z/2$.",
        "**(b)** Simply connected Lie groups correspond to finite-dimensional Lie algebras; homomorphisms of algebras lift to groups when the source is simply connected, and connected subgroups correspond to subalgebras.",
      ),
    ],
  });
})();
