// Free-response questions for guides added after the first library (batch 96: mathematics, graduate, Point-set and general topology).

(() => {
  Object.assign(FREE_RESPONSE, {
    "compactness-open-covers-tychonoff-theorem-sequential-and-limit-point-compactness-locally-compact-spaces-and-one-point-compactification": [
      fr(
        "(a) Show that $(0,1]$ is not compact. (b) Show that a continuous bijection from a compact space onto a Hausdorff space is a homeomorphism. (c) Why is $[0,2\\pi)\\to S^1$ a counterexample when compactness is dropped?",
        "**(a)** The sets $(\\frac1n,1]$ cover $(0,1]$, but a finite subfamily has union $(\\frac1N,1]$ for the largest $N$, which misses $\\frac1{N+1}$.",
        "**(b)** A closed subset of a compact space is compact; its continuous image is compact; a compact subset of a Hausdorff space is closed. So the map sends closed sets to closed sets and its inverse is continuous.",
        "**(c)** $t\\mapsto(\\cos t,\\sin t)$ is a continuous bijection from the non-compact $[0,2\\pi)$. The set $[0,\\pi)$ is open in the domain but its image is not open in $S^1$ (it contains $(1,0)$ but not the nearby points just before $2\\pi$), so the inverse is not continuous.",
      ),
      fr(
        "(a) Give a space that is compact but not sequentially compact and one that is sequentially compact but not compact. (b) Describe the one-point compactification and identify $(\\mathbb R^n)^+$. (c) Why is the closed unit ball of $\\ell^2$ not compact?",
        "**(a)** $[0,1]^{[0,1]}$ is compact by Tychonoff but the sequence of binary-digit functions has no pointwise-convergent subsequence. The ordinal space $[0,\\omega_1)$ is sequentially compact but not compact (the cover by $[0,\\alpha)$ has no finite subcover).",
        "**(b)** Add a point $\\infty$ whose neighborhoods are $\\{\\infty\\}\\cup(X\\setminus K)$ with $K$ compact; for locally compact Hausdorff $X$ the result is compact Hausdorff. By stereographic projection $(\\mathbb R^n)^+\\cong S^n$.",
        "**(c)** The orthonormal vectors satisfy $\\|e_n-e_m\\|=\\sqrt2$, so no subsequence is Cauchy. The ball is closed and bounded but not compact, so Heine-Borel fails in infinite dimensions.",
      ),
    ],
    "connectedness-path-connectedness-components-locally-connected-spaces-and-the-topologists-sine-curve": [
      fr(
        "(a) Prove that $\\mathbb R$ is not homeomorphic to $\\mathbb R^2$. (b) Prove the intermediate value theorem from connectedness. (c) How many components does $GL_n(\\mathbb R)$ have?",
        "**(a)** A homeomorphism $\\mathbb R\\to\\mathbb R^2$ would restrict to a homeomorphism $\\mathbb R\\setminus\\{0\\}\\to\\mathbb R^2\\setminus\\{h(0)\\}$. The left side has two components while the right side is path-connected, hence connected. Contradiction.",
        "**(b)** $[a,b]$ is connected, the continuous image $f([a,b])$ is connected, and connected subsets of $\\mathbb R$ are intervals, so $f$ takes every value between $f(a)$ and $f(b)$.",
        "**(c)** Two. The determinant maps $GL_n(\\mathbb R)$ continuously onto $\\mathbb R\\setminus\\{0\\}$ (two components), and each half ($\\det>0$ and $\\det<0$) is path-connected.",
      ),
      fr(
        "(a) Define the topologist's sine curve and show it is connected. (b) Show it is not path-connected. (c) Are components always open?",
        "**(a)** $S=\\{(x,\\sin\\frac1x):0<x\\le1\\}\\cup(\\{0\\}\\times[-1,1])$. The graph is the continuous image of the connected set $(0,1]$, so it is connected, and $S$ is its closure, hence connected.",
        "**(b)** Suppose a path $\\gamma$ goes from the vertical segment to the graph; let $t_0$ be the last time it is on the segment. Just after $t_0$ the $x$-coordinate is positive and tends to $0$ as $t\\to t_0^+$, so $y=\\sin\\frac1x$ oscillates between $\\pm1$ and cannot be continuous at $t_0$. So no such path exists.",
        "**(c)** No. Components are always closed, but open only in locally connected spaces. In $\\mathbb Q$ each component is a single point, which is not open.",
      ),
    ],
    "separation-axioms-t0-to-t4-hausdorff-regular-and-normal-spaces-urysohn-lemma-and-tietze-extension": [
      fr(
        "(a) State the hierarchy $T_0$ to $T_4$ and give a space that is $T_1$ but not Hausdorff. (b) Why are metric spaces normal? (c) State Urysohn's lemma.",
        "**(a)** $T_4\\Rightarrow T_3\\Rightarrow T_2\\Rightarrow T_1\\Rightarrow T_0$. The cofinite topology on an infinite set is $T_1$ (points are closed) but not Hausdorff, since any two nonempty open sets intersect.",
        "**(b)** For disjoint closed $A,B$ the function $f(x)=\\frac{d(x,A)}{d(x,A)+d(x,B)}$ is continuous with $f=0$ on $A$ and $f=1$ on $B$; the sets $f^{-1}[0,\\frac12)$ and $f^{-1}(\\frac12,1]$ are disjoint open neighborhoods.",
        "**(c)** If $X$ is normal and $A,B$ are disjoint closed sets, there is a continuous $f:X\\to[0,1]$ with $f|_A=0$ and $f|_B=1$.",
      ),
      fr(
        "(a) Outline the proof of Urysohn's lemma. (b) State the Tietze extension theorem and give an example. (c) Does the product of two normal spaces have to be normal?",
        "**(a)** Using normality repeatedly, build open sets $U_r$ for dyadic rationals $r\\in[0,1]$ with $A\\subseteq U_0$, $U_1=X\\setminus B$ and $\\overline{U_r}\\subseteq U_s$ for $r<s$. Set $f(x)=\\inf\\{r:x\\in U_r\\}$; the preimages of $[0,a)$ and $(a,1]$ are open unions, so $f$ is continuous.",
        "**(b)** If $X$ is normal and $C$ is closed, every continuous bounded real function on $C$ extends continuously to $X$. For instance $g(n)=(-1)^n$ on $\\mathbb N\\subset\\mathbb R$ extends to $\\cos(\\pi x)$.",
        "**(c)** No. The Sorgenfrey line is normal but the Sorgenfrey plane is not (the antidiagonal is a closed discrete set of size continuum, which Jones's lemma forbids in a separable normal space).",
      ),
    ],
    "product-and-quotient-topologies-universal-properties-box-topology-gluing-mobius-band-torus-and-klein-bottle": [
      fr(
        "(a) State the universal property of the product topology. (b) Show that $f(t)=(t,t,\\dots)$ is not continuous into $\\mathbb R^{\\mathbb N}$ with the box topology. (c) Is the projection $\\mathbb R^2\\to\\mathbb R$ a closed map?",
        "**(a)** A map $f:Z\\to\\prod X_i$ is continuous iff each $\\pi_i\\circ f$ is continuous.",
        "**(b)** Each coordinate is the identity, but $f^{-1}\\left(\\prod(-\\frac1n,\\frac1n)\\right)=\\{0\\}$ is not open in $\\mathbb R$, and that box is open in the box topology. In the product topology that set is not open, so $f$ is continuous there.",
        "**(c)** No. It is open, but the closed set $\\{xy=1\\}$ projects onto $\\mathbb R\\setminus\\{0\\}$, which is not closed.",
      ),
      fr(
        "(a) Describe how gluing a square gives the torus, the Klein bottle and the projective plane. (b) Compute $V-E+F$ for each. (c) Why is $D^2/S^1\\cong S^2$?",
        "**(a)** Torus $aba^{-1}b^{-1}$ (both pairs of opposite edges glued in the same direction), Klein bottle $abab^{-1}$ (one pair glued with a flip), projective plane $abab$ (both pairs glued with a flip).",
        "**(b)** Torus: $1-2+1=0$. Klein bottle: $1-2+1=0$. Projective plane: the corners form $2$ vertices, so $2-2+1=1$. (The sphere $aa^{-1}$ gives $2-1+1=2$.)",
        "**(c)** The map $re^{i\\theta}\\mapsto$ (height $\\cos\\pi r$, longitude $\\theta$) sends the boundary circle to the south pole, is continuous, surjective and injective off the boundary, so it induces a continuous bijection from the compact quotient to the Hausdorff $S^2$, a homeomorphism.",
      ),
    ],
    "metrization-theorems-urysohn-metrization-nagata-smirnov-paracompactness-hilbert-cube-and-partitions-of-unity": [
      fr(
        "(a) State Urysohn's metrization theorem and sketch the proof. (b) Give the metric on the Hilbert cube and its diameter. (c) Give the Cantor metric and the distance between sequences first differing at index $3$.",
        "**(a)** Every second-countable regular space is metrizable. It is normal, so countably many Urysohn functions $f_k$ separate points from closed sets; the map $x\\mapsto(f_k(x))$ embeds $X$ in the Hilbert cube, which is metrizable.",
        "**(b)** $d(x,y)=\\sum_{n\\ge1}2^{-n}|x_n-y_n|$, with diameter $\\sum2^{-n}=1$.",
        "**(c)** $d(x,y)=2^{-n}$ where $n$ is the first index where $x,y$ differ; for $n=3$ it is $\\frac18$. It is an ultrametric.",
      ),
      fr(
        "(a) Why is the box topology on $\\mathbb R^{\\mathbb N}$ not metrizable? (b) Why is the Sorgenfrey line not metrizable? (c) What is a partition of unity, and when does one exist?",
        "**(a)** It is not first countable: for any sequence $x^{(k)}$ in $\\{x_n>0\\ \\forall n\\}$ the box neighborhood $\\prod(-\\frac{x^{(k)}_k}2,\\frac{x^{(k)}_k}2)$ of $0$ misses every $x^{(k)}$, yet $0$ is in the closure.",
        "**(b)** It is separable and first countable but not second countable, while a separable metrizable space is second countable; also its square is not normal, but products of metric spaces are metric and hence normal.",
        "**(c)** A family of continuous functions $\\varphi_\\alpha\\ge0$ with supports in the members of an open cover, locally finite, with $\\sum\\varphi_\\alpha=1$. It exists for every open cover of a paracompact Hausdorff space (e.g. any metrizable space or manifold).",
      ),
    ],
  });
})();
