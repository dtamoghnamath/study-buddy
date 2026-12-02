// Built-in topics (Mathematics, graduate, Optimization and applied mathematics, part 1): convex analysis.
(() => {
  const { text, line, arrow, circle, rect, path, ellipse } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "convex-analysis-subgradients-conjugate-functions-lagrangian-duality-kkt-conditions-and-first-order-methods",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Convex Analysis: Subgradients, Conjugate Functions, Lagrangian Duality, KKT Conditions and First-Order Methods",
      keywords: ["convex analysis and convex functions", "subgradient and subdifferential", "fenchel conjugate and legendre transform", "lagrangian duality and strong duality", "kkt conditions for constrained optimization", "separating hyperplane theorem and farkas lemma", "gradient descent convergence rate and condition number", "proximal gradient and soft thresholding", "slater condition", "nesterov accelerated gradient method", "fenchel young inequality", "interior point methods and barrier functions", "linear programming duality", "convex optimization problems"],
      intro: [
        "A function $f:\\mathbb R^n\\to\\mathbb R\\cup\\{+\\infty\\}$ is **convex** if $f(\\theta x+(1-\\theta)y)\\le\\theta f(x)+(1-\\theta)f(y)$ for $\\theta\\in[0,1]$, equivalently if its **epigraph** $\\{(x,t):t\\ge f(x)\\}$ is a convex set. Convexity is the dividing line between tractable and intractable optimization: for a convex problem every local minimum is global, optimality conditions are necessary and sufficient, a dual problem gives certified lower bounds, and efficient algorithms with proven rates exist. Linear and quadratic programming, least squares, regularized regression, support vector machines, and many problems in control and signal processing are convex.",
        "The tools of convex analysis are geometric. The **separating hyperplane theorem** says disjoint convex sets can be separated by an affine function; from it follow **Farkas' lemma**, **subgradients** (supporting hyperplanes of the epigraph, which replace gradients at kinks such as $|x|$ at $0$), the **Fenchel conjugate** $f^*(y)=\\sup_x(\\langle x,y\\rangle-f(x))$ (the Legendre transform), and **Lagrangian duality**, which turns a constrained problem into a dual problem whose value bounds the primal from below and equals it under **Slater's condition**. The **KKT conditions** are the resulting optimality system.",
        "This guide proves the basic facts with explicit computations (conjugates of $\\frac12x^2$ and $|x|$, subgradients of $|x|$, the KKT solution of $\\min x^2+y^2$ subject to $x+y\\ge2$ and its dual), derives the rates of gradient descent in terms of the condition number, and explains proximal methods and interior-point methods.",
      ],
      key: [
        "**Convex functions and tests.** $f$ is convex iff $f(y)\\ge f(x)+\\langle\\nabla f(x),y-x\\rangle$ for all $x,y$ (differentiable case), iff $\\nabla^2f(x)\\succeq0$ (twice differentiable). Examples: $x^2$, $e^x$, $|x|$, every norm, $\\ln\\sum e^{x_i}$ (log-sum-exp), $-\\ln\\det X$, the maximum of convex functions. Operations preserving convexity: nonnegative sums, composition with affine maps, pointwise supremum, partial minimization.",
        "**Subgradients.** $g$ is a **subgradient** of $f$ at $x$ if $f(y)\\ge f(x)+\\langle g,y-x\\rangle$ for all $y$; the set of all of them is the **subdifferential** $\\partial f(x)$. For $f(x)=|x|$: $\\partial f(x)=\\{\\operatorname{sign}x\\}$ for $x\\ne0$ and $\\partial f(0)=[-1,1]$. **Optimality:** $x^*$ minimizes $f$ iff $0\\in\\partial f(x^*)$; for $|x|$ at $0$ the slope $0\\in[-1,1]$ ✓.",
        "**Conjugate functions.** $f^*(y)=\\sup_x(xy-f(x))$ is always convex. $f(x)=\\frac12x^2$ gives $f^*(y)=\\frac12y^2$; $f(x)=|x|$ gives $f^*(y)=0$ for $|y|\\le1$ and $+\\infty$ otherwise (the indicator of $[-1,1]$); $f(x)=e^x$ gives $f^*(y)=y\\ln y-y$ for $y>0$. **Fenchel-Young:** $f(x)+f^*(y)\\ge xy$ with equality iff $y\\in\\partial f(x)$; for closed convex $f$, $f^{\\ast\\ast}=f$ (Fenchel-Moreau).",
        "**Separation and Farkas.** If $C,D$ are disjoint convex sets there are $a\\ne0$ and $b$ with $\\langle a,x\\rangle\\le b\\le\\langle a,y\\rangle$ for $x\\in C$, $y\\in D$. **Farkas' lemma:** exactly one of the following holds: $Ax=b,\\ x\\ge0$ has a solution, or there is $y$ with $A^{\\mathsf T}y\\ge0$ and $\\langle b,y\\rangle<0$. It is the engine of linear programming duality.",
        "**Lagrangian duality.** For $\\min f(x)$ s.t. $g_i(x)\\le0$, the Lagrangian is $L(x,\\lambda)=f(x)+\\sum\\lambda_ig_i(x)$, the dual function $d(\\lambda)=\\inf_xL(x,\\lambda)$ is concave and gives a lower bound for $\\lambda\\ge0$ (**weak duality**). Under **Slater's condition** (a strictly feasible point) for a convex problem, **strong duality** holds: $\\max_{\\lambda\\ge0}d(\\lambda)=\\min f$. Example: $\\min x^2+y^2$ s.t. $2-x-y\\le0$ has $d(\\lambda)=2\\lambda-\\frac{\\lambda^2}2$, maximized at $\\lambda=2$ with value $2$ = the primal optimum at $(1,1)$.",
        "**KKT conditions.** For convex differentiable problems with Slater: $x^*$ and $\\lambda^*$ are optimal iff (stationarity) $\\nabla f(x^*)+\\sum\\lambda_i^*\\nabla g_i(x^*)=0$, (primal and dual feasibility) $g_i(x^*)\\le0$, $\\lambda_i^*\\ge0$, and (complementary slackness) $\\lambda_i^*g_i(x^*)=0$. In the example: $\\nabla f=(2x,2y)=(2,2)$, $\\nabla g=(-1,-1)$, so $\\lambda=2$ and the constraint is active ✓. Dual variables are **shadow prices**: the optimum changes at rate $\\lambda^*=2$ per unit tightening of the constraint.",
        "**Gradient descent rates.** For $L$-smooth convex $f$ with step $\\frac1L$: $f(x_k)-f^*\\le\\frac{L\\lVert x_0-x^*\\rVert^2}{2k}$, rate $O(1/k)$. If also $\\mu$-strongly convex: $\\lVert x_k-x^*\\rVert\\le(1-\\frac\\mu L)^{k/2}\\lVert x_0-x^*\\rVert$, **linear** convergence governed by the condition number $\\kappa=\\frac L\\mu$. For $f=\\frac12(x^2+10y^2)$, $\\kappa=10$ and step $\\frac1L=0.1$ contracts the $x$-coordinate by $0.9$ per step; the best fixed step $\\frac2{L+\\mu}$ gives rate $\\frac{\\kappa-1}{\\kappa+1}=0.818$ with zigzagging.",
        "**Acceleration and proximal methods.** **Nesterov's accelerated gradient** reaches $O(1/k^2)$ (optimal for smooth convex first-order methods) and $O((1-\\sqrt{\\mu/L})^k)$ for strongly convex $f$. For composite problems $\\min f(x)+h(x)$ with smooth $f$ and simple $h$ the **proximal gradient** step is $x^+=\\operatorname{prox}_{th}(x-t\\nabla f(x))$ where $\\operatorname{prox}_{th}(v)=\\arg\\min_u\\{h(u)+\\frac1{2t}\\lVert u-v\\rVert^2\\}$. For $h=\\lambda|\\cdot|$ the prox is **soft thresholding** $\\operatorname{sign}(v)\\max(|v|-t\\lambda,0)$: with $t\\lambda=0.5$, $v=1.3\\mapsto0.8$ and $v=0.4\\mapsto0$ (the engine of Lasso and compressed sensing).",
        "**Newton and interior-point methods.** Newton's method $x^+=x-\\nabla^2f(x)^{-1}\\nabla f(x)$ converges quadratically near a minimizer of a strongly convex function with Lipschitz Hessian. **Interior-point methods** solve $\\min f(x)$ s.t. $g_i(x)\\le0$ by minimizing $tf(x)-\\sum\\ln(-g_i(x))$ with increasing $t$, following the central path; for LP and conic programs they reach accuracy $\\varepsilon$ in $O(\\sqrt m\\ln\\frac1\\varepsilon)$ Newton steps (Nesterov-Nemirovski self-concordance).",
      ],
      theory: [
        "**Convex sets and separation.** Let $C$ be a nonempty closed convex set and $x\\notin C$. The Euclidean projection $p=\\Pi_C(x)$ exists and is unique, and $\\langle x-p,\\,y-p\\rangle\\le0$ for all $y\\in C$. Hence $a=x-p$ separates strictly: $\\langle a,y\\rangle\\le\\langle a,p\\rangle<\\langle a,x\\rangle$. The general theorem (disjoint convex sets, one open or compact) follows by applying this to $C-D$ and $0$; supporting hyperplanes at boundary points follow by a limiting argument.",
        "**Subdifferential calculus.** $\\partial(f_1+f_2)(x)=\\partial f_1(x)+\\partial f_2(x)$ under a qualification condition (Moreau-Rockafellar); $\\partial(\\max_if_i)(x)=\\operatorname{conv}\\{\\nabla f_i(x):f_i(x)=\\max\\}$ for smooth $f_i$ (Danskin); $\\partial\\lVert x\\rVert_1=\\{g:g_i=\\operatorname{sign}x_i\\text{ if }x_i\\ne0,\\ g_i\\in[-1,1]\\text{ otherwise}\\}$. The subdifferential of the indicator of a convex set is its **normal cone**, so constrained optimality $0\\in\\partial f(x)+N_C(x)$ is the abstract KKT condition.",
        "**Conjugacy and duality.** $f^*$ is the supremum of the affine functions $y\\mapsto xy-f(x)$, hence convex and lower semicontinuous; $f^{\\ast\\ast}$ is the largest closed convex minorant of $f$. Fenchel duality: $\\inf_x\\{f(x)+h(x)\\}=\\sup_y\\{-f^*(y)-h^*(-y)\\}$ under a qualification condition; it explains the duality between $\\ell_1$ regularization and $\\ell_\\infty$ constraints (the conjugate of a norm is the indicator of the dual norm ball) and between smoothness ($L$-smooth) and strong convexity ($\\frac1L$-strongly convex conjugate).",
        "**Strong duality and Slater.** For convex $f,g_i$ and a strictly feasible $\\bar x$ ($g_i(\\bar x)<0$), the set $\\{(u,t):\\exists x\\ g(x)\\le u,\\ f(x)\\le t\\}$ is convex and does not meet the open set $\\{(u,t):u<0,\\ t<p^*\\}$, so a separating hyperplane gives multipliers; Slater guarantees the hyperplane is non-vertical, hence $\\lambda_0>0$ and the dual optimum is attained with no gap. For LP strong duality holds without Slater (finite optimum implies attainment on both sides).",
        "**Complexity lower bounds.** For first-order methods on smooth convex problems, no method using only gradients can do better than $\\Omega(L\\lVert x_0-x^*\\rVert^2/k^2)$ in the worst case (Nemirovski-Yudin, via quadratics with a tridiagonal Hessian), so Nesterov's acceleration is optimal; for nonsmooth convex problems subgradient methods achieve $O(1/\\sqrt k)$, which is also optimal. These bounds explain why second-order methods (Newton, interior point) are preferred when the Hessian can be formed and why large-scale machine learning relies on first-order methods.",
        "**Proximal operators and Moreau envelope.** $\\operatorname{prox}_{th}$ is firmly nonexpansive and $x=\\operatorname{prox}_{th}(v)$ iff $\\frac{v-x}t\\in\\partial h(x)$; the Moreau envelope $h_t(v)=\\min_u\\{h(u)+\\frac1{2t}\\lVert u-v\\rVert^2\\}$ is a $\\frac1t$-smooth convex function with the same minimizers (the Huber function is the envelope of $|x|$). Proximal point iteration $x^+=\\operatorname{prox}_{th}(x)$ is gradient descent on the envelope, and ADMM, Douglas-Rachford and primal-dual splitting are built from proximal steps.",
      ],
      proofs: [
        "**First-order condition for convexity.** If $f$ is convex and differentiable, $f(x+\\theta(y-x))\\le(1-\\theta)f(x)+\\theta f(y)$ gives $\\frac{f(x+\\theta(y-x))-f(x)}\\theta\\le f(y)-f(x)$; letting $\\theta\\to0^+$ yields $\\langle\\nabla f(x),y-x\\rangle\\le f(y)-f(x)$ ✓. Conversely, applying the inequality at $z=\\theta x+(1-\\theta)y$ with both $x$ and $y$ and combining with weights $\\theta,1-\\theta$ gives Jensen. Consequence: $\\nabla f(x^*)=0$ implies $f(y)\\ge f(x^*)$ for all $y$, so stationary points of convex functions are global minimizers ✓.",
        "**Two conjugates.** For $f(x)=\\frac12x^2$: $xy-\\frac12x^2$ is maximized at $x=y$, giving $f^*(y)=\\frac12y^2$ ✓ (self-conjugate). For $f(x)=|x|$: if $|y|\\le1$ then $xy-|x|\\le0$ with equality at $x=0$, so $f^*(y)=0$; if $|y|>1$ take $x=t\\operatorname{sign}y$, $t\\to\\infty$, giving $t(|y|-1)\\to\\infty$, so $f^*(y)=+\\infty$. Hence $f^*=\\iota_{[-1,1]}$ and $f^{\\ast\\ast}(x)=\\sup_{|y|\\le1}xy=|x|=f$ ✓. For $f(x)=e^x$: $xy-e^x$ is maximized at $x=\\ln y$ ($y>0$), value $y\\ln y-y$ ✓.",
        "**KKT and duality for $\\min x^2+y^2$ s.t. $x+y\\ge2$.** Write $g=2-x-y\\le0$. Lagrangian $L=x^2+y^2+\\lambda(2-x-y)$; minimizing over $(x,y)$ gives $x=y=\\frac\\lambda2$ and $d(\\lambda)=\\frac{\\lambda^2}2+2\\lambda-\\lambda^2=2\\lambda-\\frac{\\lambda^2}2$. Maximizing over $\\lambda\\ge0$: $d'=2-\\lambda=0$, $\\lambda^*=2$, $d(2)=4-2=2$. Primal: the closest point to the origin on $x+y\\ge2$ is $(1,1)$ with value $2$ ✓, equal to the dual value (zero gap, Slater holds at $(2,2)$). Complementary slackness $\\lambda g=2\\cdot0=0$ ✓. Sensitivity: replacing $2$ by $2+\\varepsilon$ gives optimum $\\frac{(2+\\varepsilon)^2}2\\approx2+2\\varepsilon$, slope $\\lambda^*=2$ ✓.",
        "**Gradient descent on a quadratic.** Let $f=\\frac12(x^2+10y^2)$, $\\nabla f=(x,10y)$, $L=10$, $\\mu=1$. With step $\\alpha$: $x_{k+1}=(1-\\alpha)x_k$, $y_{k+1}=(1-10\\alpha)y_k$. For $\\alpha=\\frac1L=0.1$: $x\\mapsto0.9x$, $y\\mapsto0$ in one step, so convergence is dominated by the $x$ factor $0.9$ (about $22$ iterations per factor $10$: $0.9^{22}=0.098$). For $\\alpha=\\frac2{L+\\mu}=\\frac2{11}$: factors $1-\\frac2{11}=0.818$ and $1-\\frac{20}{11}=-0.818$, so both coordinates contract at $0.818$ and $y$ changes sign every step (zigzag): the best possible worst-case rate $\\frac{\\kappa-1}{\\kappa+1}$ ✓. Starting from $(10,1)$ the iterates are $(8.18,-0.82),(6.69,0.67),(5.47,-0.55),\\dots$.",
        "**Soft thresholding.** Minimize $\\frac12(u-v)^2+\\tau|u|$ over $u$. The optimality condition $u-v+\\tau s=0$ with $s\\in\\partial|u|$: if $u>0$ then $u=v-\\tau$ (needs $v>\\tau$); if $u<0$ then $u=v+\\tau$ (needs $v<-\\tau$); if $u=0$ then $v\\in\\tau[-1,1]$. So $u=\\operatorname{sign}(v)\\max(|v|-\\tau,0)$ ✓. With $\\tau=0.5$: $1.3\\mapsto0.8$, $-2\\mapsto-1.5$, $0.4\\mapsto0$. This is why the Lasso penalty produces exact zeros: small coefficients are set to zero and large ones are shrunk by $\\tau$ ✓.",
        "**Weak duality and the duality gap.** For feasible $x$ and $\\lambda\\ge0$: $d(\\lambda)=\\inf_zL(z,\\lambda)\\le L(x,\\lambda)=f(x)+\\sum\\lambda_ig_i(x)\\le f(x)$ because $g_i(x)\\le0$ and $\\lambda_i\\ge0$ ✓. So every dual feasible point certifies a lower bound; in the example $\\lambda=1$ gives $d(1)=1.5\\le2$, $\\lambda=2$ gives $2$ (tight). The gap $f(x)-d(\\lambda)$ is a stopping criterion for primal-dual algorithms: when it is below $\\varepsilon$ the iterate is $\\varepsilon$-optimal, with no knowledge of the true optimum ✓.",
      ],
      example: [
        "**Regression, Lasso and machine learning.** Least squares with $\\ell_1$ penalty $\\min\\frac12\\lVert Ax-b\\rVert^2+\\lambda\\lVert x\\rVert_1$ is solved by proximal gradient (ISTA) with soft thresholding and its accelerated version (FISTA); support vector machines are quadratic programs whose duals give the kernel formulation; logistic regression is a smooth convex problem solved by L-BFGS or Newton; the convexity guarantees the training problem has no spurious local minima.",
        "**Resource allocation and finance.** The dual variable of a budget constraint is a price: in portfolio optimization $\\min x^{\\mathsf T}\\Sigma x$ s.t. $\\mu^{\\mathsf T}x\\ge r$, $\\mathbf 1^{\\mathsf T}x=1$ the multiplier measures the cost of risk per unit of required return; network flow and economic equilibrium (Walras) are convex programs whose Lagrange multipliers are market-clearing prices, a mathematical form of Adam Smith's invisible hand.",
        "**Engineering and control.** Linear matrix inequalities (semidefinite programs) certify stability of controllers; optimal control with quadratic cost and linear dynamics (LQR) is a convex problem; model predictive control solves a small convex program (usually a QP) every few milliseconds, and compressed sensing recovers sparse signals from few measurements by $\\ell_1$ minimization (a convex relaxation).",
      ],
      mistakes: [
        "Assuming a convex function is differentiable: $|x|$, $\\max(x,0)$ and norms have kinks; at those points one uses subgradients, and plain gradient descent with a fixed step can fail to converge (use diminishing steps or proximal methods).",
        "Believing a convex problem has a unique minimizer: convexity gives that local minima are global and the minimizers form a convex set; uniqueness needs strict convexity (e.g. $x\\mapsto\\max(|x|-1,0)$ is convex with the whole interval $[-1,1]$ of minimizers).",
        "Forgetting constraint qualifications: without Slater (or linearity of the constraints) strong duality can fail and KKT multipliers need not exist (e.g. $\\min x$ s.t. $x^2\\le0$ has optimum $0$ at $x=0$ but no multiplier, since $\\nabla g(0)=0$).",
        "Reading the condition number as a property of the algorithm: $\\kappa=\\frac L\\mu$ belongs to the problem; preconditioning or changing variables changes it, and the same gradient method can need $10$ or $10^6$ iterations depending on $\\kappa$.",
        "Using KKT conditions as sufficient for nonconvex problems: they are necessary (under regularity) but only sufficient for convex problems; a KKT point of a nonconvex problem may be a saddle point or a local maximum.",
      ],
      formulas: [
        "convex: $f(y)\\ge f(x)+\\langle\\nabla f(x),y-x\\rangle$; $\\partial|x|(0)=[-1,1]$; optimal iff $0\\in\\partial f(x^*)$; $f^*(y)=\\sup_x(xy-f(x))$; $(\\tfrac12x^2)^*=\\tfrac12y^2$; $|x|^*=\\iota_{[-1,1]}$",
        "$L(x,\\lambda)=f+\\sum\\lambda_ig_i$; $d(\\lambda)=\\inf_xL$; weak duality $d\\le p^*$; Slater $\\Rightarrow$ equality; KKT: stationarity, feasibility, $\\lambda_ig_i=0$; example $d(\\lambda)=2\\lambda-\\frac{\\lambda^2}2$, $p^*=2$",
        "gradient descent: $O(1/k)$ ($L$-smooth), $(1-\\frac\\mu L)^k$ (strongly convex), best step $\\frac2{L+\\mu}$ rate $\\frac{\\kappa-1}{\\kappa+1}$; Nesterov $O(1/k^2)$",
        "soft threshold: $\\operatorname{prox}_{\\tau|\\cdot|}(v)=\\operatorname{sign}(v)\\max(|v|-\\tau,0)$; Newton quadratic; interior point $O(\\sqrt m\\ln\\frac1\\varepsilon)$ steps",
      ],
      deep: {
        intro: [
          "**Conic programming, semidefinite programming and relaxations.** Linear programming generalizes to **conic programming**: minimize a linear function over the intersection of an affine space with a convex cone $K$ (nonnegative orthant, second-order cone, positive semidefinite cone). Semidefinite programs (SDP) optimize over matrices $X\\succeq0$ and give convex relaxations of hard combinatorial problems: the Goemans-Williamson relaxation of MAX-CUT achieves an approximation ratio $0.878$, and under the unique games conjecture no polynomial algorithm does better (Khot-Kindler-Mossel-O'Donnell). Duality theory extends to cones with strong duality under Slater, and interior-point methods solve SDPs to accuracy $\\varepsilon$ in polynomial time.",
          "**Online convex optimization, mirror descent and regret.** In **online convex optimization** a learner picks $x_t$, then a convex loss $f_t$ is revealed; the goal is small **regret** $\\sum f_t(x_t)-\\min_x\\sum f_t(x)$. Online gradient descent with steps $\\frac1{\\sqrt t}$ achieves $O(\\sqrt T)$ regret and $O(\\ln T)$ for strongly convex losses (Zinkevich, Hazan). **Mirror descent** replaces the Euclidean distance with a Bregman divergence $D_\\psi$, adapting to geometry (the entropic mirror map on the simplex gives multiplicative weights with regret $O(\\sqrt{T\\ln n})$), and links convex optimization with game theory and boosting.",
        ],
        key: [
          "**SDP relaxations.** Convex relaxations of combinatorial problems, e.g. Goemans-Williamson MAX-CUT with ratio $0.878$.",
          "**Online convex optimization.** Regret $O(\\sqrt T)$ in general and $O(\\ln T)$ for strongly convex losses.",
          "**Mirror descent.** Bregman geometry gives multiplicative weights with regret $O(\\sqrt{T\\ln n})$.",
        ],
        example: [
          "**MAX-CUT value.** For the $5$-cycle $C_5$ the maximum cut has $4$ edges, while the SDP relaxation has value $\\frac{25+5\\sqrt5}{8}=4.523$, a ratio $\\frac4{4.523}=0.884$ (just above the worst-case $0.878$), showing the rounding guarantee is nearly tight on this graph.",
          "**Experts problem.** With $n=16$ experts and $T=10^4$ rounds, the multiplicative weights algorithm with step $\\sqrt{\\frac{8\\ln n}T}$ has regret at most $\\sqrt{\\frac{T\\ln n}2}\\approx118$ against the best expert, a $1.2\\%$ average loss per round above the best, with no assumptions on how losses are generated.",
          "**Nonsmooth rates.** The subgradient method for a convex $G$-Lipschitz function with $\\lVert x_0-x^*\\rVert\\le R$ and steps $\\frac R{G\\sqrt k}$ has error $\\frac{RG}{\\sqrt k}$: to reach accuracy $0.01$ with $RG=1$ needs $k=10^4$ steps, compared with $O(1/\\varepsilon)=100$ for smooth gradient descent and $O(1/\\sqrt\\varepsilon)=10$ for accelerated.",
        ],
        mistakes: [
          "Assuming SDP relaxations solve the original problem: they give bounds and rounding gives approximate solutions; exact only when the relaxation has a rank-one optimal matrix.",
          "Believing regret bounds need the losses to be random: online convex optimization bounds hold for adversarial sequences, and the guarantee is relative to the best fixed decision in hindsight.",
          "Using Euclidean gradient descent on the simplex without projection or a mirror map: the geometry matters, and entropic mirror descent has dimension-free rates $\\sqrt{\\ln n}$ where the Euclidean version has $\\sqrt n$.",
        ],
        formulas: [
          "conic program: $\\min\\langle c,x\\rangle$ s.t. $Ax=b$, $x\\in K$; SDP over $X\\succeq0$; Goemans-Williamson ratio $\\alpha_{GW}\\approx0.878$",
          "regret $\\sum f_t(x_t)-\\min_x\\sum f_t(x)=O(\\sqrt T)$ (convex), $O(\\ln T)$ (strongly convex); multiplicative weights $O(\\sqrt{T\\ln n})$",
          "subgradient method error $\\frac{RG}{\\sqrt k}$; Bregman divergence $D_\\psi(x,y)=\\psi(x)-\\psi(y)-\\langle\\nabla\\psi(y),x-y\\rangle$",
        ],
      },
      quiz: [
        mc("Basics", "A function is convex if its epigraph is", "a convex set", ["a closed curve", "bounded", "a line"], "Equivalent to the chord inequality."),
        mc("Basics", "The subdifferential of $|x|$ at $0$ is", "$[-1,1]$", ["$\\{0\\}$", "$\\{1\\}$", "empty"], "All slopes of supporting lines."),
        mc("Key ideas", "The conjugate of $f(x)=\\frac12x^2$ is", "$\\frac12y^2$", ["$y^2$", "$e^y$", "$|y|$"], "It is self-conjugate."),
        mc("Key ideas", "Strong duality holds for convex problems under", "Slater's condition", ["nonconvexity", "linearity only", "no condition ever"], "A strictly feasible point."),
        mc("Worked examples", "For $\\min x^2+y^2$ s.t. $x+y\\ge2$ the multiplier is", "$\\lambda^*=2$", ["$0$", "$1$", "$4$"], "$\\nabla f=(2,2)$."),
        mc("Worked examples", "Soft thresholding with $\\tau=0.5$ maps $1.3$ to", "$0.8$", ["$1.3$", "$0$", "$1.8$"], "$\\operatorname{sign}(v)\\max(|v|-\\tau,0)$."),
        mc("Worked examples", "Gradient descent with step $\\frac2{L+\\mu}$ and $\\kappa=10$ contracts by", "$\\frac9{11}\\approx0.818$ per step", ["$0.1$", "$0.5$", "$1$"], "$\\frac{\\kappa-1}{\\kappa+1}$."),
        mc("Theory and proofs", "Weak duality says", "$d(\\lambda)\\le p^*$ for $\\lambda\\ge0$", ["$d(\\lambda)\\ge p^*$", "$d=p^*$ always", "$\\lambda<0$"], "Dual values are lower bounds."),
        mc("Theory and proofs", "The KKT conditions include complementary slackness", "$\\lambda_ig_i(x^*)=0$", ["$\\lambda_i=g_i$", "$\\lambda_i=1$", "$g_i=1$"], "Inactive constraints have zero multiplier."),
        mc("Theory and proofs", "Nesterov's accelerated method achieves", "$O(1/k^2)$", ["$O(1/k)$ only", "$O(1/\\sqrt k)$ only", "linear for all $f$"], "Optimal for smooth convex first-order methods."),
        mc("Common mistakes", "A convex problem always has a unique minimizer", "false: it needs strict convexity", ["true", "true for smooth $f$", "true for $f\\ge0$"], "Minimizers form a convex set.", true),
        mc("Common mistakes", "KKT conditions are sufficient for nonconvex problems", "false: only necessary (under regularity)", ["true", "true for linear constraints", "true for $\\kappa=1$"], "Saddle points satisfy them too."),
        mc("Common mistakes", "A convex function must be differentiable", "false: $|x|$ and norms are convex with kinks", ["true", "true on $\\mathbb R$", "true if bounded"], "Use subgradients."),
        mc("Quick reference", "Interior-point methods follow", "the central path of a barrier problem", ["random walks", "the gradient flow", "a tree"], "Minimize $tf-\\sum\\ln(-g_i)$."),
        mc("Quick reference", "Fenchel-Young inequality is", "$f(x)+f^*(y)\\ge xy$", ["$f(x)=f^*(x)$", "$f^*\\le f$", "$f(x)\\le xy$"], "Equality iff $y\\in\\partial f(x)$."),
      ],
    },
  );

  // ---- Figures: subgradients of |x| at the kink; gradient descent zigzag on an ill-conditioned quadratic. ----
  const subgrad = (() => {
    let inner = text(240, 14, "f(x) = |x|: at the kink every slope in [-1, 1] is a subgradient", label("fg-ta", "middle", 11));
    const ox = 140; const oy = 120; const s = 70;
    inner += line(ox - 110, oy, ox + 110, oy, "fg-axis") + line(ox, oy + 10, ox, oy - 90, "fg-axis");
    inner += path("M" + (ox - 90) + " " + (oy - 90 * 0.8) + " L" + ox + " " + oy + " L" + (ox + 90) + " " + (oy - 90 * 0.8), "fg-a");
    [-1, -0.5, 0, 0.5, 1].forEach((m) => { inner += line(ox - 80, oy + m * 80 * 0.8, ox + 80, oy - m * 80 * 0.8, "fg-c"); });
    inner += circle(ox, oy, 4, "fg-fill-b");
    inner += text(ox + 90, oy - 66, "|x|", label("fg-ta", "start", 11));
    inner += text(300, 50, "green lines: supporting lines", label("fg-tc", "start", 11)) + text(300, 66, "f(y) ≥ f(0) + g·y for g in [-1, 1]", label("fg-tc", "start", 10));
    inner += text(300, 96, "0 ∈ ∂f(0) = [-1, 1]", label("fg-tb", "start", 11)) + text(300, 112, "so x = 0 is the minimizer", label("fg-tm", "start", 10));
    inner += text(300, 140, "conjugate: |x|* = 0 on [-1, 1],", label("fg-tm", "start", 10)) + text(300, 154, "+∞ outside", label("fg-tm", "start", 10));
    return FG.svg(inner, "A V shaped graph of the absolute value with five green lines of slopes between minus one and one all passing through the kink at the origin and lying below the graph", { w: 480, h: 176 });
  })();
  const zigzag = (() => {
    let inner = text(240, 14, "Gradient descent on f = (x² + 10y²)/2, step 2/11: zigzag, rate 0.818", label("fg-ta", "middle", 11));
    const ox = 60; const oy = 92; const sx = 12;
    inner += line(ox - 40, oy, ox + 160, oy, "fg-axis") + line(ox, oy + 62, ox, oy - 62, "fg-axis");
    const ys = 20;
    [2, 4, 6, 8, 10].forEach((r) => { inner += ellipse(ox, oy, r * sx, (r / Math.sqrt(10)) * ys, "fg-axis"); });
    let x = 10; let y = 1; let d = "M" + (ox + x * sx) + " " + (oy - y * ys);
    for (let k = 0; k < 9; k += 1) { x *= 1 - 2 / 11; y *= 1 - 20 / 11; d += " L" + (ox + x * sx).toFixed(1) + " " + (oy - y * ys).toFixed(1); }
    inner += path(d, "fg-b") + circle(ox + 10 * sx, oy - ys, 3.5, "fg-fill-b") + circle(ox, oy, 3.5, "fg-fill-c");
    inner += text(ox + 10 * sx + 6, oy - ys - 4, "start (10, 1)", label("fg-tb", "start", 10));
    inner += text(300, 56, "κ = L/μ = 10", label("fg-ta", "start", 11)) + text(300, 76, "step 1/L = 0.1: x shrinks by 0.9", label("fg-tm", "start", 10));
    inner += text(300, 94, "step 2/(L+μ): both by 0.818,", label("fg-tc", "start", 10)) + text(300, 108, "y flips sign each step (zigzag)", label("fg-tc", "start", 10));
    inner += text(300, 132, "iterates: (8.18, -0.82), (6.69, 0.67),", label("fg-tm", "start", 10)) + text(300, 146, "(5.47, -0.55), ...", label("fg-tm", "start", 10));
    return FG.svg(inner, "Concentric elliptical level curves elongated along the x axis with an orange zigzag path of gradient descent steps alternating above and below the x axis and converging toward the minimum at the origin", { w: 480, h: 176 });
  })();
  FIGURES["convex-analysis-subgradients-conjugate-functions-lagrangian-duality-kkt-conditions-and-first-order-methods"] = [
    { section: "Key ideas", caption: "Every slope between -1 and 1 is a subgradient of |x| at the kink.", svg: subgrad },
    { section: "Worked examples", caption: "On an ill-conditioned quadratic, gradient descent zigzags and converges at rate (κ-1)/(κ+1).", svg: zigzag },
  ];
})();
