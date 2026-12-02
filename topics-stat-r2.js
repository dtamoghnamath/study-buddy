// Built-in topics (Statistics, research level, batch 2: flexible and structured models): nonparametric
// Bayes, causal discovery, spatial statistics, network statistics.
(() => {
  const { chart, text, line, arrow, circle, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const RESEARCH_NOTE = "Research-level guide. It covers the standard definitions and the best-known results only, and the field is much larger than one guide. Check anything you rely on against a textbook or survey.";

  // Solves A x = b for a small dense system by Gaussian elimination with partial pivoting.
  const solveLinear = (A, b) => {
    const n = b.length;
    const M = A.map((row, i) => [...row, b[i]]);
    for (let col = 0; col < n; col++) {
      let pivot = col;
      for (let r = col + 1; r < n; r++) if (Math.abs(M[r][col]) > Math.abs(M[pivot][col])) pivot = r;
      [M[col], M[pivot]] = [M[pivot], M[col]];
      for (let r = col + 1; r < n; r++) {
        const f = M[r][col] / M[col][col];
        for (let k = col; k <= n; k++) M[r][k] -= f * M[col][k];
      }
    }
    const x = new Array(n).fill(0);
    for (let i = n - 1; i >= 0; i--) {
      let s = M[i][n];
      for (let k = i + 1; k < n; k++) s -= M[i][k] * x[k];
      x[i] = s / M[i][i];
    }
    return x;
  };

  TOPICS.push(
    {
      id: "nonparametric-bayes-dirichlet-process-chinese-restaurant",
      subject: "Statistics",
      stage: "Research",
      title: "Nonparametric Bayes: The Dirichlet Process and the Chinese Restaurant",
      review: RESEARCH_NOTE,
      keywords: ["dirichlet process prior on a distribution", "chinese restaurant process seating probabilities", "stick breaking construction of random weights", "blackwell macqueen urn predictive distribution", "dirichlet process mixture model with unknown number of clusters", "concentration parameter alpha and expected number of tables", "posterior of the dirichlet process is again a dirichlet process", "bayesian nonparametrics infinite dimensional prior", "random discrete distribution with exchangeable draws", "ewens partition probability"],
      intro: [
        "A **parametric** Bayesian model puts a prior on a few numbers (a mean, a variance). A **nonparametric Bayesian** model puts a prior on an **infinite-dimensional object**, such as an entire unknown distribution $P$ or function, so that the model can grow in complexity as data accumulate instead of being fixed in advance.",
        "The basic prior over distributions is the **Dirichlet process** $\\text{DP}(\\alpha,G_0)$, with **base measure** $G_0$ (the prior guess for the distribution) and **concentration parameter** $\\alpha>0$ (how strongly we believe it). If $P\\sim\\text{DP}(\\alpha,G_0)$ and $X_1,X_2,\\dots\\mid P$ are drawn from $P$, the data have a beautifully simple description: the **Chinese restaurant process**.",
        "Its most common use is the **Dirichlet process mixture model**, a clustering model with an unknown, growing **number of clusters**, which the data determine instead of the analyst choosing it beforehand.",
      ],
      key: [
        "**Definition:** $P\\sim\\text{DP}(\\alpha,G_0)$ if for every finite partition $A_1,\\dots,A_k$, $(P(A_1),\\dots,P(A_k))\\sim\\text{Dirichlet}(\\alpha G_0(A_1),\\dots,\\alpha G_0(A_k))$.",
        "**Posterior:** given $X_1,\\dots,X_n$, $P\\mid X_{1:n}\\sim\\text{DP}\\left(\\alpha+n,\\ \\frac{\\alpha G_0+\\sum_i\\delta_{X_i}}{\\alpha+n}\\right)$.",
        "**Predictive (Blackwell-MacQueen urn):** $X_{n+1}\\mid X_{1:n}\\sim\\frac{\\alpha}{\\alpha+n}G_0+\\frac{1}{\\alpha+n}\\sum_{i\\leq n}\\delta_{X_i}$.",
        "**Chinese restaurant process:** customer $n+1$ joins existing table $k$ (size $n_k$) with probability $\\frac{n_k}{\\alpha+n}$, or starts a new table with probability $\\frac{\\alpha}{\\alpha+n}$.",
        "**Stick-breaking:** $P=\\sum_{k\\geq1}w_k\\delta_{\\theta_k}$ with $\\theta_k\\sim G_0$, $w_k=\\beta_k\\prod_{j<k}(1-\\beta_j)$, $\\beta_k\\sim\\text{Beta}(1,\\alpha)$.",
      ],
      theory: [
        "**Discrete random distributions.** A draw $P$ from a Dirichlet process is **almost surely discrete**, even when $G_0$ is continuous: it is a countable sum of point masses. Hence data drawn from $P$ contain **ties**, which is what makes clustering possible, and why the DP is used for mixing distributions rather than as a direct model for continuous data.",
        "**The role of $\\alpha$.** Small $\\alpha$ puts most weight on a few atoms (few clusters); large $\\alpha$ spreads weight over many atoms, and $P$ is close to $G_0$. The expected number of clusters among $n$ observations grows like $\\alpha\\ln\\left(1+\\frac n\\alpha\\right)$: **logarithmically** in $n$.",
        "**Exchangeability.** The sequence $X_1,X_2,\\dots$ is exchangeable (the probability of a pattern of ties does not depend on the order), as de Finetti's theorem requires for a Bayesian model with $P$ as the unknown. The probability of a partition depends only on the block sizes (the Ewens sampling formula).",
        "**In practice.** Posterior computation uses Gibbs sampling over cluster assignments (via the Chinese restaurant process) or truncated stick-breaking with variational inference. Caveats: the posterior on the **number** of clusters can be inconsistent if the data truly come from a finite mixture, and results can depend on the choice of $\\alpha$ and $G_0$.",
      ],
      proofs: [
        "**Conjugacy gives the posterior.** For a partition $A_1,\\dots,A_k$, the vector $(P(A_j))\\sim\\text{Dirichlet}(\\alpha G_0(A_j))$. Given observations $X_1,\\dots,X_n$ drawn from $P$, the counts $n_j=\\#\\{i:X_i\\in A_j\\}$ are multinomial with probabilities $P(A_j)$. By Dirichlet-multinomial conjugacy the posterior of $(P(A_j))$ is $\\text{Dirichlet}(\\alpha G_0(A_j)+n_j)$. This holds for every partition, and $\\alpha G_0(A)+\\sum_i\\mathbf 1\\{X_i\\in A\\}=(\\alpha+n)\\bar G(A)$ for $\\bar G=\\frac{\\alpha G_0+\\sum\\delta_{X_i}}{\\alpha+n}$, which is the definition of $\\text{DP}(\\alpha+n,\\bar G)$.",
        "**The predictive rule.** The mean of a Dirichlet vector is its parameter divided by the total, so $P(X_{n+1}\\in A\\mid X_{1:n})=E[P(A)\\mid X_{1:n}]=\\frac{\\alpha G_0(A)+\\sum_i\\mathbf 1\\{X_i\\in A\\}}{\\alpha+n}$. That is the law of a mixture: with probability $\\frac{\\alpha}{\\alpha+n}$ a fresh draw from $G_0$, and with probability $\\frac{1}{\\alpha+n}$ each a copy of a previous $X_i$. If $G_0$ is continuous, new draws never tie with old ones, so the ties are exactly the repeats.",
        "**Seating probabilities.** The previous rule says: customer $n+1$ repeats the value of table $k$ (which has $n_k$ customers) with probability $\\frac{n_k}{\\alpha+n}$, and starts a new table with probability $\\frac{\\alpha}{\\alpha+n}$. These add to $\\frac{\\sum_kn_k+\\alpha}{\\alpha+n}=1$.",
        "**The Ewens partition probability.** Multiplying the seating probabilities along a sequence, the probability of a particular partition of $n$ customers into $K$ tables of sizes $n_1,\\dots,n_K$ is $\\frac{\\alpha^K\\prod_k(n_k-1)!}{\\alpha(\\alpha+1)\\cdots(\\alpha+n-1)}$. It depends only on the block sizes, so the clustering is exchangeable. Check for $n=3$, $\\alpha=1$ (denominator $6$): $\\{123\\}$ has probability $\\frac{1\\cdot2!}{6}=\\frac13$; each of $\\{12\\}\\{3\\}$, $\\{13\\}\\{2\\}$, $\\{23\\}\\{1\\}$ has $\\frac{1^2\\cdot1!\\cdot0!}{6}=\\frac16$; $\\{1\\}\\{2\\}\\{3\\}$ has $\\frac{1}{6}$. The total is $\\frac13+\\frac36+\\frac16=1$.",
        "**Expected number of tables.** Let $I_i=1$ if customer $i$ starts a new table. By the seating rule $P(I_i=1)=\\frac{\\alpha}{\\alpha+i-1}$ (customer $i$ sees $i-1$ others). So $E[K_n]=\\sum_{i=1}^n\\frac{\\alpha}{\\alpha+i-1}\\approx\\alpha\\ln\\left(1+\\frac n\\alpha\\right)$. For $\\alpha=1$ this is the harmonic number $H_n\\approx\\ln n+.577$.",
        "**Stick-breaking weights sum to one.** The remaining stick after $k$ breaks is $\\prod_{j\\leq k}(1-\\beta_j)$, with expectation $\\left(\\frac{\\alpha}{1+\\alpha}\\right)^k\\to0$ since $E[1-\\beta]=\\frac{\\alpha}{1+\\alpha}<1$. A nonnegative variable whose expectation tends to $0$ tends to $0$ in probability (and, being monotone, almost surely), so $\\sum_kw_k=1$. Also $E[w_k]=\\frac{1}{1+\\alpha}\\left(\\frac\\alpha{1+\\alpha}\\right)^{k-1}$: the weights decrease geometrically on average, and $P$ is discrete.",
      ],
      example: [
        "**Seating probabilities.** After $6$ customers seated at three tables of sizes $3,2,1$, with $\\alpha=1$: the next customer joins them with probabilities $\\frac37=.43$, $\\frac27=.29$, $\\frac17=.14$, or starts a new table with probability $\\frac17=.14$. Rich tables get richer.",
        "**Predictive probability.** With $\\alpha=2$ and $n=8$ observations, the next observation is a fresh draw from $G_0$ with probability $\\frac{2}{10}=.2$, and a repeat of one of the eight with probability $.8$ (each with weight $\\frac1{10}$).",
        "**Number of clusters.** With $\\alpha=1$ and $n=100$ points the expected number of tables is $H_{100}=5.19$; for $n=1000$ it is $7.49$. For $\\alpha=5$ and $n=100$ it is $15.7$; for $\\alpha=.5$, $3.3$. A tenfold increase in data adds only about $2.3$ clusters when $\\alpha=1$.",
        "**Stick-breaking.** With $\\alpha=1$, $E[w_1]=.5$, $E[w_2]=.25$, and the first $5$ sticks carry $1-\\left(\\frac12\\right)^5=96.9\\%$ of the mass on average. To carry $95\\%$ one needs $\\lceil\\frac{\\ln.05}{\\ln(1/2)}\\rceil=5$ sticks for $\\alpha=1$, but $\\lceil\\frac{\\ln.05}{\\ln(5/6)}\\rceil=17$ for $\\alpha=5$.",
        "**Mixture model.** In a DP mixture of normals, each cluster $k$ has its own mean $\\theta_k\\sim G_0$, and each observation first picks a cluster by the Chinese restaurant rule, then draws $y_i\\sim N(\\theta_{z_i},\\sigma^2)$. With $\\alpha=1$ and $n=100$ the prior expects about $5$ clusters, and the data can move the count up or down.",
      ],
      mistakes: [
        "Treating the **Dirichlet process as a model for a density**: its draws are discrete, so it is used for mixing distributions.",
        "Reading the **posterior number of clusters** as the true number of groups (it can overestimate when the data are not from a DP mixture).",
        "Setting **$\\alpha$ arbitrarily** without a prior or sensitivity check: it controls the clustering a priori.",
        "Forgetting that the **CRP is not a mechanism** in the data: it is a computational description of an exchangeable prior.",
        "Assuming **cluster labels are meaningful**: labels are exchangeable and only the partition matters.",
      ],
      formulas: [
        "predictive: $\\frac{\\alpha}{\\alpha+n}G_0+\\frac{1}{\\alpha+n}\\sum_i\\delta_{X_i}$; posterior $\\text{DP}(\\alpha+n,\\ \\bar G)$",
        "CRP: new table $\\frac{\\alpha}{\\alpha+n}$; table $k$: $\\frac{n_k}{\\alpha+n}$",
        "Ewens: $P(\\text{partition})=\\frac{\\alpha^K\\prod(n_k-1)!}{\\alpha(\\alpha+1)\\cdots(\\alpha+n-1)}$; $E[K_n]=\\sum_{i=1}^n\\frac{\\alpha}{\\alpha+i-1}$",
        "stick-breaking: $w_k=\\beta_k\\prod_{j<k}(1-\\beta_j)$, $\\beta_k\\sim\\text{Beta}(1,\\alpha)$; $E[w_k]=\\frac1{1+\\alpha}\\left(\\frac{\\alpha}{1+\\alpha}\\right)^{k-1}$",
      ],
      deep: {
        intro: [
          "**Pitman-Yor process.** A two-parameter generalization with discount $d\\in[0,1)$: a new table has probability $\\frac{\\alpha+dK}{\\alpha+n}$ and an existing table $\\frac{n_k-d}{\\alpha+n}$. It produces **power-law** cluster sizes (many tiny clusters), which fit word frequencies and many natural data sets better than the DP's geometric weights.",
          "**Hierarchical and dependent processes.** The **hierarchical Dirichlet process** shares clusters across groups of data (topics across documents); dependent DPs let the distribution change with a covariate, for example in regression.",
          "**Other nonparametric priors.** Gaussian processes (priors on functions), Pólya trees, the Indian buffet process (latent features) and completely random measures. Theory asks about **posterior consistency** (does the posterior concentrate near the truth?) and **contraction rates**.",
        ],
        key: [
          "**Pitman-Yor:** discount parameter gives power-law cluster sizes.",
          "**HDP:** clusters shared across groups.",
          "**Posterior consistency:** the posterior concentrates at the truth as $n\\to\\infty$.",
        ],
        example: [
          "**Pitman-Yor.** With $d=.5$, $\\alpha=1$, $K=4$ tables and $n=20$ customers, a new table has probability $\\frac{1+.5(4)}{21}=.143$.",
          "**Topics.** Each document draws topic proportions from a shared set of topics, and the number of topics is not fixed in advance.",
          "**Mixture caveat.** If the data truly come from $3$ normal components, the DP posterior on the number of clusters keeps putting mass on larger values as $n$ grows.",
        ],
        mistakes: [
          "Using the DP when cluster sizes are clearly power-law distributed.",
          "Assuming consistency for the number of components in finite mixtures.",
          "Ignoring computational cost: exact posterior computation does not scale.",
        ],
        formulas: [
          "Pitman-Yor: new table $\\frac{\\alpha+dK}{\\alpha+n}$; table $k$: $\\frac{n_k-d}{\\alpha+n}$",
          "number of clusters: $K_n\\sim n^d$ for $d>0$",
          "HDP: group distributions $P_j\\sim\\text{DP}(\\alpha,P_0)$ with $P_0\\sim\\text{DP}(\\gamma,H)$",
        ],
      },
      quiz: [
        mc("Basics", "A Dirichlet process is a prior on", "an unknown probability distribution", ["a single number", "a regression line", "a sample size"], "Infinite-dimensional."),
        mc("Basics", "A draw from a Dirichlet process is almost surely", "discrete", ["continuous", "normal", "uniform"], "A countable sum of point masses."),
        mc("Key ideas", "In the Chinese restaurant process a new table has probability", "$\\alpha/(\\alpha+n)$", ["$1/n$", "$n/\\alpha$", "$1/2$"], "After $n$ customers."),
        mc("Key ideas", "A larger concentration parameter $\\alpha$ gives", "more clusters a priori", ["fewer clusters", "no clusters", "the same clusters"], "Weight spreads over more atoms."),
        mc("Worked examples", "With tables of size $3,2,1$ and $\\alpha=1$, the chance of a new table is", "$1/7$", ["$1/6$", "$1/2$", "$3/7$"], "$\\alpha/(\\alpha+n)=1/7$."),
        mc("Worked examples", "$E[K_n]$ for $\\alpha=1$, $n=100$ is about", "$5.19$", ["$1$", "$50$", "$100$"], "The harmonic number $H_{100}$."),
        mc("Worked examples", "With $\\alpha=1$ the expected weight $E[w_2]$ is", "$.25$", ["$.5$", "$.125$", "$1$"], "$\\frac12\\cdot\\frac12$.", true),
        mc("Theory and proofs", "The posterior of a DP given $n$ observations is", "a DP with concentration $\\alpha+n$", ["a normal distribution", "a uniform", "the prior unchanged"], "Dirichlet-multinomial conjugacy."),
        mc("Theory and proofs", "Customer $i$ starts a new table with probability", "$\\alpha/(\\alpha+i-1)$", ["$1/i$", "$\\alpha/i$", "$1/\\alpha$"], "Summing gives $E[K_n]$."),
        mc("Theory and proofs", "The stick-breaking weights sum to $1$ because", "the remaining stick has expectation $(\\alpha/(1+\\alpha))^k\\to0$", ["$\\alpha=1$", "$G_0$ is normal", "$n$ is large"], "So the leftover mass vanishes.", true),
        mc("Common mistakes", "Using a DP directly as a density model is wrong because", "its draws are discrete", ["it is too smooth", "it has no parameters", "it needs $\\alpha=0$"], "Use it as a mixing distribution."),
        mc("Common mistakes", "The posterior number of clusters", "need not equal the true number of groups", ["always equals it", "is always $1$", "is always $n$"], "It can be inconsistent for finite mixtures."),
        mc("Common mistakes", "Cluster labels in a DP mixture are", "arbitrary: only the partition matters", ["meaningful", "unique", "ordered by size"], "The prior is exchangeable.", true),
        mc("Quick reference", "The number of clusters grows with $n$ like", "$\\alpha\\ln(1+n/\\alpha)$", ["$n$", "$\\sqrt n$", "$\\alpha^n$"], "Logarithmically."),
        mc("Quick reference", "The Pitman-Yor process adds", "a discount parameter giving power-law cluster sizes", ["a second normal", "a covariate", "a finite sample"], "$d\\in[0,1)$."),
      ],
    },
    {
      id: "causal-discovery-dags-d-separation-pc-algorithm",
      subject: "Statistics",
      stage: "Research",
      title: "Causal Discovery: DAGs, d-Separation and the PC Algorithm",
      review: RESEARCH_NOTE,
      keywords: ["causal discovery from observational data", "d separation in a directed acyclic graph", "pc algorithm skeleton and orientation", "markov equivalence class and cpdag", "colliders v structures and explaining away", "faithfulness assumption for causal graphs", "partial correlation and conditional independence tests", "conditional independence implies a missing edge", "linear non gaussian acyclic model identifiability", "number of directed acyclic graphs on n nodes"],
      intro: [
        "**Causal discovery** tries to learn **which variables cause which** from data, instead of assuming a causal diagram and estimating effects. The idea is that a causal structure, drawn as a **directed acyclic graph** (DAG), leaves a pattern of **conditional independences** in the joint distribution, and we can try to work backwards from the pattern to the graph.",
        "The key tool is **d-separation**, a graphical rule that reads conditional independences off a DAG. The **PC algorithm** (Peter Spirtes and Clark Glymour) tests conditional independences and reconstructs the graph: first its **skeleton** (which pairs are adjacent), then the directions of the edges that can be determined.",
        "Observational data cannot always identify all directions: only the **Markov equivalence class** is recoverable without further assumptions, and strong assumptions (faithfulness, no hidden confounders) are required. Extra structure (non-Gaussian noise, interventions) identifies more.",
      ],
      key: [
        "**Markov condition:** each variable is independent of its non-descendants given its parents, so $p(x)=\\prod_ip(x_i\\mid\\text{pa}_i)$.",
        "**d-separation:** a path is blocked by a set $Z$ if it contains a chain $\\to M\\to$ or fork $\\leftarrow M\\to$ with $M\\in Z$, or a **collider** $\\to M\\leftarrow$ with $M$ and all its descendants outside $Z$. Then $X\\perp\\!\\!\\!\\perp Y\\mid Z$.",
        "**Faithfulness:** the only conditional independences in the distribution are those implied by d-separation.",
        "**Markov equivalence:** DAGs with the same skeleton and the same **v-structures** ($X\\to Z\\leftarrow Y$ with $X,Y$ nonadjacent) cannot be distinguished by independence tests.",
        "**PC algorithm:** (1) start with the complete undirected graph and remove edge $X-Y$ whenever $X\\perp\\!\\!\\!\\perp Y\\mid S$ for some set $S$; (2) orient $X\\to Z\\leftarrow Y$ if $Z\\notin S_{XY}$; (3) propagate orientations by avoiding new v-structures and cycles.",
      ],
      theory: [
        "**Three building blocks.** A **chain** $X\\to Z\\to Y$ and a **fork** $X\\leftarrow Z\\to Y$ both make $X$ and $Y$ dependent but independent given $Z$. A **collider** $X\\to Z\\leftarrow Y$ does the opposite: $X$ and $Y$ are independent, but become dependent after conditioning on $Z$ or its descendants ('explaining away'). This asymmetry is what makes directions recoverable.",
        "**What can and cannot be learned.** Chains and forks on the same three variables give the same independences, so their directions cannot be told apart from observational data; colliders can be identified. The output of the PC algorithm is a **CPDAG**: a graph with directed edges where all equivalent DAGs agree, and undirected edges where they disagree.",
        "**Assumptions are strong.** Faithfulness fails in cases of exact cancellation (two paths with opposite effects summing to zero); **causal sufficiency** (no unmeasured common causes) is often false, which is why variants such as FCI allow hidden variables; and finite-sample independence tests make errors, which can propagate through the orientation steps.",
        "**More identifiability.** For linear models with **non-Gaussian** noise (LiNGAM) the full DAG is identifiable, because the residual of regressing in the wrong direction is not independent of the regressor (Darmois-Skitovich theorem). Interventions (experiments) and certain nonlinear additive-noise models also break the equivalence.",
      ],
      proofs: [
        "**A chain blocks given its middle.** For $X\\to Z\\to Y$ the factorization is $p(x,z,y)=p(x)p(z\\mid x)p(y\\mid z)$. Hence $p(x,y\\mid z)=\\frac{p(x)p(z\\mid x)p(y\\mid z)}{p(z)}=p(x\\mid z)\\,p(y\\mid z)$, since $\\frac{p(x)p(z\\mid x)}{p(z)}=p(x\\mid z)$. So $X\\perp\\!\\!\\!\\perp Y\\mid Z$. The same algebra works for the fork $X\\leftarrow Z\\to Y$.",
        "**A collider blocks when not conditioned on.** For $X\\to Z\\leftarrow Y$, $p(x,y,z)=p(x)p(y)p(z\\mid x,y)$, and summing over $z$ gives $p(x,y)=p(x)p(y)$, so $X\\perp\\!\\!\\!\\perp Y$. But $p(x,y\\mid z)=\\frac{p(x)p(y)p(z\\mid x,y)}{p(z)}$ generally does not factor: conditioning opens the path. **Explaining away example:** $X,Y$ independent fair coins and $Z=\\max(X,Y)$. Then $P(X=1\\mid Z=1)=\\frac{.5}{.75}=.67$, but $P(X=1\\mid Z=1,Y=0)=1$ and $P(X=1\\mid Z=1,Y=1)=.5$: learning $Y$ changes the belief about $X$.",
        "**Partial correlations in Gaussian models.** For Gaussian variables conditional independence is zero partial correlation $\\rho_{XY\\cdot Z}=\\frac{\\rho_{XY}-\\rho_{XZ}\\rho_{YZ}}{\\sqrt{(1-\\rho_{XZ}^2)(1-\\rho_{YZ}^2)}}$. For a chain, $\\rho_{XY}=\\rho_{XZ}\\rho_{ZY}$, so the numerator is $0$. For a collider with $\\rho_{XZ}=\\rho_{YZ}=.6$ and $\\rho_{XY}=0$: $\\rho_{XY\\cdot Z}=\\frac{0-.36}{1-.36}=-.5625$, nonzero.",
        "**Nonadjacent variables are separated by a parent set.** Suppose $X$ and $Y$ are nonadjacent in a DAG. Because the graph is acyclic, one is not a descendant of the other; say $Y$ is not a descendant of $X$. The local Markov property says $X$ is independent of its non-descendants given its parents, so $X\\perp\\!\\!\\!\\perp Y\\mid\\text{pa}(X)$. So for every nonadjacent pair some subset of the other variables (a set of parents) separates them, which is why the PC algorithm's search over conditioning sets finds a separating set exactly for the nonadjacent pairs.",
        "**The v-structure rule.** Let $X-Z-Y$ be adjacent pairs with $X,Y$ nonadjacent, and let $S$ be the set found to separate $X$ and $Y$. If $Z\\in S$ were needed and the path through $Z$ is a chain or fork, conditioning on $Z$ blocks it, consistent with the data; if $Z\\notin S$ and yet $X\\perp\\!\\!\\!\\perp Y\\mid S$, the path $X-Z-Y$ must be blocked without conditioning on $Z$, which is possible only if $Z$ is a collider. So $X\\to Z\\leftarrow Y$.",
        "**Counting DAGs.** The number of labeled DAGs satisfies $a_n=\\sum_{k=1}^n(-1)^{k+1}\\binom nk2^{k(n-k)}a_{n-k}$ with $a_0=1$ (inclusion-exclusion over the set of source nodes), giving $1,\\ 3,\\ 25,\\ 543,\\ 29{,}281$ for $n=1,\\dots,5$. Exhaustive search is impossible beyond a handful of variables, which is why constraint-based and score-based searches are used.",
      ],
      example: [
        "**Independences of the three shapes.** For three variables, the chain and fork give $X\\perp\\!\\!\\!\\perp Y\\mid Z$ only, and the collider gives $X\\perp\\!\\!\\!\\perp Y$ only. There are $25$ DAGs on three labeled nodes, but fewer distinct independence patterns (the Markov equivalence classes).",
        "**Partial correlations.** If $\\rho_{XZ}=.6$ and $\\rho_{ZY}=.5$ in a chain, then $\\rho_{XY}=.3$ and $\\rho_{XY\\cdot Z}=\\frac{.3-.3}{\\ldots}=0$. In the collider case $\\rho_{XY}=0$ but $\\rho_{XY\\cdot Z}=-.5625$.",
        "**PC algorithm, step by step.** The true graph is $X\\to Z\\leftarrow Y$, $Z\\to W$. Start with all $6$ edges among $X,Y,Z,W$. At level $0$ (no conditioning) $X\\perp\\!\\!\\!\\perp Y$, so remove $X-Y$ with separating set $\\emptyset$. At level $1$, $X\\perp\\!\\!\\!\\perp W\\mid Z$ and $Y\\perp\\!\\!\\!\\perp W\\mid Z$, so remove $X-W$ and $Y-W$ (separating set $\\{Z\\}$). The skeleton is $X-Z$, $Y-Z$, $Z-W$.",
        "**Orientation.** $X-Z-Y$ with $X,Y$ nonadjacent and $Z\\notin S_{XY}=\\emptyset$ gives the v-structure $X\\to Z\\leftarrow Y$. Then for $Z-W$: since $X\\to Z$ and $X,W$ are nonadjacent, orienting $W\\to Z$ would create a new v-structure that was not found, so $Z\\to W$ (Meek's rule). The whole graph is recovered.",
        "**What is not identified.** If the only data were $X$, $Z$, $W$ from the chain $X\\to Z\\to W$, the algorithm would return the undirected path $X-Z-W$: the three DAGs $X\\to Z\\to W$, $X\\leftarrow Z\\leftarrow W$ and $X\\leftarrow Z\\to W$ all fit the data equally well.",
      ],
      mistakes: [
        "Reading **every edge of the output as a causal effect**: undirected edges are unresolved, and hidden confounders can create edges.",
        "Using the algorithm with **few observations**: errors in individual independence tests accumulate.",
        "Forgetting that **conditioning on a collider** (or selecting on it) creates dependence.",
        "Assuming **faithfulness** when relationships may cancel exactly (for example, two paths of opposite sign).",
        "Treating a learned graph as **proof of causation** rather than as a hypothesis to test with interventions.",
      ],
      formulas: [
        "$p(x)=\\prod_ip(x_i\\mid\\text{pa}_i)$; chain/fork: $X\\perp\\!\\!\\!\\perp Y\\mid Z$; collider: $X\\perp\\!\\!\\!\\perp Y$ but not given $Z$",
        "$\\rho_{XY\\cdot Z}=\\frac{\\rho_{XY}-\\rho_{XZ}\\rho_{YZ}}{\\sqrt{(1-\\rho_{XZ}^2)(1-\\rho_{YZ}^2)}}$",
        "v-structure: $X-Z-Y$, $X,Y$ nonadjacent, $Z\\notin S_{XY}\\Rightarrow X\\to Z\\leftarrow Y$",
        "DAGs on $n$ nodes: $1,3,25,543,29281,\\dots$",
      ],
      deep: {
        intro: [
          "**Latent variables.** If some common causes are unmeasured, the right object is a **maximal ancestral graph** (MAG) and the algorithm is **FCI**, whose output has edge marks $\\circ$ for undetermined endpoints and bidirected edges $\\leftrightarrow$ for hidden confounding.",
          "**Score-based search.** Instead of independence tests, search for the graph maximizing a penalized likelihood such as BIC, for example by **greedy equivalence search** (GES), which moves over equivalence classes and is consistent under faithfulness.",
          "**Continuous optimization (NOTEARS).** Encode acyclicity as a smooth constraint $\\text{tr}(e^{W\\circ W})-d=0$ on the weighted adjacency matrix $W$ and optimize by gradient methods. Identifiability still needs assumptions such as equal noise variances or non-Gaussianity.",
        ],
        key: [
          "**FCI:** allows hidden common causes.",
          "**GES:** greedy search over equivalence classes with a penalized score.",
          "**NOTEARS:** smooth acyclicity constraint $\\text{tr}(e^{W\\circ W})=d$.",
        ],
        example: [
          "**Hidden confounder.** If $X\\leftarrow U\\to Y$ with $U$ unmeasured, the data show $X$ and $Y$ dependent, and the algorithm could wrongly add $X-Y$; FCI reports $X\\leftrightarrow Y$.",
          "**LiNGAM.** If $Y=2X+\\varepsilon$ with uniform $X$ and $\\varepsilon$, regressing $X$ on $Y$ leaves a residual that is dependent on $Y$ (even though uncorrelated), revealing the direction.",
          "**Acyclicity constraint.** For a $2\\times2$ weight matrix with a cycle $W_{12}W_{21}\\neq0$ the trace term $\\text{tr}(e^{W\\circ W})-2$ is positive; it is $0$ for a DAG.",
        ],
        mistakes: [
          "Using PC when unmeasured confounders are plausible.",
          "Assuming non-Gaussianity without checking the residual distributions.",
          "Using a fixed significance level without thinking about its effect across thousands of tests.",
        ],
        formulas: [
          "NOTEARS: $\\text{tr}\\left(e^{W\\circ W}\\right)-d=0$ iff $W$ is acyclic",
          "BIC score: $\\ln L-\\frac{k}{2}\\ln n$",
          "LiNGAM: $x=Bx+e$ with independent non-Gaussian $e$",
        ],
      },
      quiz: [
        mc("Basics", "Causal discovery aims to learn", "the causal graph from data", ["the sample mean", "the best $p$-value", "the regression line"], "Using patterns of conditional independence."),
        mc("Basics", "A collider is a node with", "two arrows pointing into it", ["two arrows out", "one arrow in and one out", "no arrows"], "$X\\to Z\\leftarrow Y$."),
        mc("Key ideas", "In a chain $X\\to Z\\to Y$, $X$ and $Y$ are independent given", "$Z$", ["nothing", "$W$ only", "they are never independent"], "Conditioning on the middle blocks the path."),
        mc("Key ideas", "Conditioning on a collider makes its parents", "dependent", ["independent", "equal", "zero"], "Explaining away."),
        mc("Worked examples", "For a collider with $\\rho_{XZ}=\\rho_{YZ}=.6$ the partial correlation $\\rho_{XY\\cdot Z}$ is", "$-.5625$", ["$0$", "$.6$", "$.36$"], "$(0-.36)/(1-.36)$."),
        mc("Worked examples", "The number of labeled DAGs on $3$ nodes is", "$25$", ["$3$", "$8$", "$543$"], "$1,3,25,543,\\dots$"),
        mc("Worked examples", "In the PC example, edge $X-Y$ is removed at level", "$0$, by marginal independence", ["$1$, given $Z$", "$2$", "it is not removed"], "$X\\perp\\!\\!\\!\\perp Y$ with $S=\\emptyset$.", true),
        mc("Theory and proofs", "For $X\\to Z\\leftarrow Y$, $p(x,y)=$", "$p(x)p(y)$", ["$p(x\\mid y)$", "$p(z)$", "$p(x,y\\mid z)$"], "Sum out $z$."),
        mc("Theory and proofs", "If $X,Y$ are nonadjacent and $Z\\notin S_{XY}$, then", "$X\\to Z\\leftarrow Y$", ["$X\\to Z\\to Y$", "$X\\leftarrow Z\\to Y$", "$Z$ is a root"], "Only a collider is blocked without conditioning."),
        mc("Theory and proofs", "Nonadjacent nodes in a DAG are separated by", "the parents of one of them", ["all other nodes always", "no set", "their children"], "From the local Markov property.", true),
        mc("Common mistakes", "A chain and a fork on the same variables", "cannot be told apart from observational data", ["are always distinguishable", "have different independences", "are colliders"], "They are Markov equivalent."),
        mc("Common mistakes", "Faithfulness can fail when", "two causal paths exactly cancel", ["the sample is large", "the graph is a DAG", "there are no edges"], "An independence not implied by the graph."),
        mc("Common mistakes", "An undirected edge in a CPDAG means", "the direction is not identifiable from the data", ["no relationship", "a confounder", "a cycle"], "Equivalent DAGs disagree.", true),
        mc("Quick reference", "Which model class makes the full DAG identifiable?", "linear with non-Gaussian noise (LiNGAM)", ["linear Gaussian", "any model", "no model"], "Darmois-Skitovich."),
        mc("Quick reference", "FCI differs from PC by allowing", "unmeasured common causes", ["more samples", "cycles", "non-numeric data"], "Output includes $\\leftrightarrow$ edges."),
      ],
    },
    {
      id: "spatial-statistics-variograms-kriging-gaussian-processes",
      subject: "Statistics",
      stage: "Research",
      title: "Spatial Statistics: Variograms, Kriging and Spatial Point Patterns",
      review: RESEARCH_NOTE,
      keywords: ["spatial statistics with a covariance function of distance", "variogram nugget sill and range", "kriging as the best linear unbiased spatial predictor", "gaussian random field conditional mean and variance", "moran's i spatial autocorrelation statistic", "spatial point pattern complete spatial randomness", "positive definite covariance function requirement", "matern and exponential covariance models", "kriging variance depends only on locations", "nearest neighbor distance in a poisson point process"],
      intro: [
        "**Spatial statistics** models data whose values depend on location: soil contamination, temperature, disease rates, tree positions. Nearby observations are usually more alike than distant ones, which violates the independence assumption of classical methods, but also gives a way to **predict** values at unobserved places.",
        "For measurements over a region, the standard model is a **random field** $Z(s)$ with a **covariance function** $C(h)$ that depends on the separation $h$ between two locations. The **variogram** describes the same dependence through the variance of differences. **Kriging** uses it to give the best linear prediction (and its uncertainty) at a new location; it is the same as the conditional mean of a **Gaussian process**.",
        "For data that are the **locations themselves** (positions of trees, crimes, cells) the model is a **point process**, with the **Poisson process** (complete spatial randomness) as the reference against which clustering or regularity is measured.",
      ],
      key: [
        "**Covariance and variogram:** $\\gamma(h)=\\frac12\\text{Var}(Z(s+h)-Z(s))=C(0)-C(h)$. Its parameters: **nugget** (jump at $0$), **sill** (limit), **range** (distance at which the sill is reached).",
        "**Exponential model:** $C(h)=\\sigma^2e^{-h/\\phi}$, with practical range $\\approx3\\phi$ (where $C$ falls to $5\\%$ of $\\sigma^2$).",
        "**Simple kriging** with known mean $\\mu$: $\\hat Z(s_0)=\\mu+c_0^\\top\\Sigma^{-1}(z-\\mu)$ with variance $\\sigma^2-c_0^\\top\\Sigma^{-1}c_0$, where $\\Sigma_{ij}=C(s_i-s_j)$ and $(c_0)_i=C(s_i-s_0)$.",
        "**Moran's I:** $I=\\frac{n}{W}\\frac{\\sum_{i,j}w_{ij}(z_i-\\bar z)(z_j-\\bar z)}{\\sum_i(z_i-\\bar z)^2}$, with $E[I]=-\\frac1{n-1}$ under no spatial autocorrelation.",
        "**Poisson process** with intensity $\\lambda$: counts in disjoint regions are independent $\\text{Poisson}(\\lambda|A|)$, and the nearest-neighbor distance $R$ has $P(R>r)=e^{-\\lambda\\pi r^2}$.",
      ],
      theory: [
        "**Valid covariance functions.** Not every decreasing function can be a covariance: for any locations and any weights, $\\sum_{i,j}a_ia_jC(s_i-s_j)=\\text{Var}(\\sum a_iZ(s_i))\\geq0$, so $C$ must be **positive definite**. In practice one fits a known valid family (exponential, spherical, Matérn) to the empirical variogram rather than an arbitrary curve.",
        "**Kriging as optimal prediction.** Among all linear predictors it has the smallest mean squared error and, for Gaussian fields, it is the conditional expectation. Because it interpolates exactly through the data when there is no nugget, it behaves as a smoother when there is one. Its **prediction variance** depends on the locations and the covariance, not on the observed values.",
        "**Stationarity and anisotropy.** The basic model assumes the dependence depends only on the separation vector (**stationarity**) and often only its length (**isotropy**). Real fields have trends, directions in which correlation decays faster (anisotropy), and nonstationary variance, and each requires a more elaborate model.",
        "**Areal data and point patterns.** For values on regions (counties) use neighborhood weights $w_{ij}$ and autoregressive models (CAR, SAR) with Moran's $I$ as a diagnostic. For point patterns, compare the observed counts or nearest-neighbor distances with those expected under complete spatial randomness to detect clustering or inhibition.",
      ],
      proofs: [
        "**Variogram and covariance.** For a stationary field with mean $\\mu$ and covariance $C$, $\\text{Var}(Z(s+h)-Z(s))=C(0)+C(0)-2C(h)$, so $\\gamma(h)=C(0)-C(h)$. The variogram can exist when only differences are stationary (the intrinsic case), even if $C$ itself does not.",
        "**Positive definiteness is needed.** The function that equals $1$ at $h=0$, $.9$ for $0<|h|\\leq1$ and $0$ beyond looks like a plausible decreasing covariance, but for points $0,1,2$ it gives the matrix $\\begin{pmatrix}1&.9&0\\\\.9&1&.9\\\\0&.9&1\\end{pmatrix}$ whose eigenvalues are $1$, $1\\pm.9\\sqrt2=2.27,\\ -.27$. A negative eigenvalue would give a **negative variance** for some combination of the three values, so this function is not a valid covariance.",
        "**Simple kriging derivation.** For the predictor $\\lambda^\\top(z-\\mu)$ of $Z(s_0)-\\mu$, the mean squared error is $\\sigma^2-2\\lambda^\\top c_0+\\lambda^\\top\\Sigma\\lambda$. Setting the gradient $-2c_0+2\\Sigma\\lambda$ to $0$ gives $\\lambda=\\Sigma^{-1}c_0$, and substituting, the minimum is $\\sigma^2-c_0^\\top\\Sigma^{-1}c_0$. Under a Gaussian model this is exactly the conditional mean and variance of $Z(s_0)$ given the data (by the normal conditioning formula).",
        "**Kriging interpolates.** If $s_0=s_i$ is a data location (no nugget), then $c_0$ is the $i$-th column of $\\Sigma$, so $\\Sigma^{-1}c_0=e_i$, the $i$-th unit vector. The prediction is $\\mu+(z_i-\\mu)=z_i$ with variance $\\sigma^2-c_0^\\top e_i=\\sigma^2-\\sigma^2=0$.",
        "**Moran's $I$ under no autocorrelation.** Let $z_i$ be the deviations from the mean, so $\\sum z_i=0$. If the values are randomly permuted over locations, $E[z_iz_j]=\\frac{1}{n(n-1)}\\sum_{a\\neq b}z_az_b=\\frac{(\\sum z)^2-\\sum z^2}{n(n-1)}=-\\frac{\\sum z^2}{n(n-1)}$ for $i\\neq j$. With $W=\\sum_{i\\neq j}w_{ij}$, $E[\\sum w_{ij}z_iz_j]=-W\\frac{\\sum z^2}{n(n-1)}$ and so $E[I]=\\frac nW\\cdot\\frac{-W}{n(n-1)}=-\\frac{1}{n-1}$, slightly negative, not $0$.",
        "**Nearest neighbors in a Poisson process.** The event $\\{R>r\\}$ says that the disc of area $\\pi r^2$ around a typical point contains no other point, which has probability $e^{-\\lambda\\pi r^2}$ (a Poisson count of $0$). So $R$ has density $2\\pi\\lambda re^{-\\lambda\\pi r^2}$ and mean $E[R]=\\int_0^\\infty e^{-\\lambda\\pi r^2}dr=\\frac{1}{2\\sqrt\\lambda}$. Clustered patterns have smaller average nearest-neighbor distances than this, and regular ones larger.",
      ],
      example: [
        "**Exponential covariance.** With $\\sigma^2=4$ and $\\phi=2$: $C(1)=4e^{-.5}=2.43$, $C(2)=4e^{-1}=1.47$, and the practical range is $3\\phi=6$, where $C$ is about $5\\%$ of the variance. The variogram is $\\gamma(h)=4(1-e^{-h/2})$.",
        "**With a nugget.** A nugget of $.5$ (measurement error or microscale variation), partial sill $3.5$ and $\\phi=2$ give $\\gamma(h)=.5+3.5(1-e^{-h/2})$ for $h>0$, rising from $.5$ to the sill $4$. At $h=6$ it is $3.83$, about $95\\%$ of the way from the nugget to the sill.",
        "**Kriging at the midpoint.** Take $\\mu=0$, $\\sigma^2=1$, $C(h)=e^{-h}$, observations $z=2$ at $s=0$ and $z=-1$ at $s=2$, and predict at $s_0=1$. Then $c_0=(e^{-1},e^{-1})=(.368,.368)$, $\\Sigma=\\begin{pmatrix}1&.135\\\\.135&1\\end{pmatrix}$ and $\\lambda=\\frac{.368}{1.135}(1,1)=(.324,.324)$. The prediction is $.324(2-1)=.32$ and the kriging variance is $1-2(.368)(.324)=.76$: the data barely constrain a point $1$ unit from each observation.",
        "**Kriging at a data point.** Predicting at $s_0=0$ returns exactly $2$ with variance $0$.",
        "**Point pattern.** With intensity $\\lambda=100$ per unit area, the expected nearest-neighbor distance under complete spatial randomness is $\\frac{1}{2\\sqrt{100}}=.05$. An observed mean of $.03$ suggests clustering. For Moran's $I$ on $n=26$ regions, the null mean is $-\\frac1{25}=-.04$.",
      ],
      mistakes: [
        "Using **ordinary regression and its standard errors** on spatially correlated data (standard errors are too small).",
        "Fitting an **arbitrary curve** to the variogram that is not positive definite.",
        "Reading the **kriging variance** as accounting for uncertainty in the estimated covariance parameters.",
        "Treating **Moran's $I$ near $0$** as exactly zero correlation (its null mean is $-\\frac1{n-1}$) or forgetting that it depends on the choice of weights.",
        "**Extrapolating** far from the data, where kriging reverts to the mean with the full variance.",
      ],
      formulas: [
        "$\\gamma(h)=C(0)-C(h)$; exponential $C(h)=\\sigma^2e^{-h/\\phi}$, practical range $3\\phi$",
        "kriging: $\\hat Z=\\mu+c_0^\\top\\Sigma^{-1}(z-\\mu)$; variance $\\sigma^2-c_0^\\top\\Sigma^{-1}c_0$",
        "Moran: $E[I]=-\\frac{1}{n-1}$",
        "Poisson process: $P(R>r)=e^{-\\lambda\\pi r^2}$; $E[R]=\\frac1{2\\sqrt\\lambda}$",
      ],
      deep: {
        intro: [
          "**The Matérn family.** $C(h)=\\sigma^2\\frac{2^{1-\\nu}}{\\Gamma(\\nu)}\\left(\\frac{\\sqrt{2\\nu}h}{\\phi}\\right)^\\nu K_\\nu\\left(\\frac{\\sqrt{2\\nu}h}{\\phi}\\right)$. The smoothness parameter $\\nu$ controls how differentiable the field is: $\\nu=\\frac12$ gives the exponential (rough) and $\\nu\\to\\infty$ the squared-exponential (infinitely smooth).",
          "**Large data sets.** Exact kriging costs $O(n^3)$. Remedies include covariance tapering, low-rank approximations, nearest-neighbor Gaussian processes, and the **SPDE approach** (a Matérn field is the solution of a stochastic PDE, which gives sparse precision matrices).",
          "**Hierarchical spatial models.** Put the random field inside a hierarchical Bayesian model (for counts, binary data or disease risk) with a latent Gaussian process, and fit by MCMC or integrated nested Laplace approximations (INLA).",
        ],
        key: [
          "**Matérn:** $\\nu$ controls smoothness.",
          "**Scaling:** low-rank, tapering, nearest-neighbor and SPDE methods.",
          "**Latent Gaussian models:** a spatial random effect in a hierarchical model.",
        ],
        example: [
          "**Smoothness.** For $\\nu=\\frac12$, $C(h)=\\sigma^2e^{-h/\\phi}$ (paths are continuous but not differentiable); for $\\nu=\\frac32$, $C(h)=\\sigma^2(1+\\frac{\\sqrt3h}{\\phi})e^{-\\sqrt3h/\\phi}$ (once differentiable).",
          "**Cost.** With $n=10{,}000$ locations, exact kriging needs a $10^4\\times10^4$ matrix inversion ($10^{12}$ operations); a nearest-neighbor approximation using $m=20$ neighbors needs on the order of $nm^3=8\\times10^7$.",
          "**Disease mapping.** County counts $y_i\\sim\\text{Poisson}(E_ie^{\\beta+u_i})$ where $u$ is a spatial random effect smoothing across neighboring counties.",
        ],
        mistakes: [
          "Choosing $\\nu$ by convenience when the data are informative about smoothness.",
          "Using an exact covariance matrix for very large $n$ without approximation.",
          "Ignoring that the spatial random effect can confound the covariate effects it is meant to adjust for.",
        ],
        formulas: [
          "Matérn $\\nu=\\frac32$: $\\sigma^2\\left(1+\\frac{\\sqrt3h}{\\phi}\\right)e^{-\\sqrt3h/\\phi}$",
          "nearest-neighbor GP cost: $O(nm^3)$ versus $O(n^3)$",
          "disease mapping: $\\ln\\mu_i=\\ln E_i+\\beta+u_i$",
        ],
      },
      quiz: [
        mc("Basics", "Spatial statistics models data in which", "nearby values are more alike than distant ones", ["all values are independent", "the mean is zero", "locations are random labels"], "Spatial dependence."),
        mc("Basics", "Kriging gives", "a prediction at a new location with its variance", ["a regression slope", "a $p$-value", "a cluster label"], "The best linear unbiased predictor."),
        mc("Key ideas", "The variogram $\\gamma(h)$ equals", "$C(0)-C(h)$", ["$C(h)$", "$C(0)+C(h)$", "$1/C(h)$"], "For a stationary field."),
        mc("Key ideas", "The nugget represents", "variation at distance zero (measurement error or microscale variation)", ["the sill", "the range", "the mean"], "The variogram's jump at $0$."),
        mc("Worked examples", "With $\\sigma^2=4$, $\\phi=2$ the covariance at $h=2$ is", "$4e^{-1}=1.47$", ["$4$", "$2$", "$4e^{-2}$"], "$C(h)=\\sigma^2e^{-h/\\phi}$."),
        mc("Worked examples", "In the midpoint kriging example the prediction is", "$.32$", ["$.5$", "$2$", "$-1$"], "$.324\\times(2-1)$."),
        mc("Worked examples", "Under complete spatial randomness with $\\lambda=100$, the mean nearest-neighbor distance is", "$.05$", ["$.5$", "$.01$", "$1$"], "$\\frac{1}{2\\sqrt{100}}$.", true),
        mc("Theory and proofs", "A valid covariance function must be", "positive definite", ["increasing", "linear", "integer valued"], "Variances of combinations cannot be negative."),
        mc("Theory and proofs", "Kriging at a data location returns", "the observed value with variance $0$", ["the mean", "twice the value", "the nugget"], "$\\Sigma^{-1}c_0=e_i$."),
        mc("Theory and proofs", "Under no spatial autocorrelation $E[I]$ is", "$-1/(n-1)$", ["$0$ exactly", "$1$", "$n$"], "From the permutation argument.", true),
        mc("Common mistakes", "Ordinary regression on spatially correlated data gives", "standard errors that are too small", ["exact standard errors", "negative variances", "no estimates"], "The effective sample size is smaller."),
        mc("Common mistakes", "The kriging variance depends on", "the locations and covariance, not the observed values", ["the observed values only", "nothing", "the nugget only"], "$\\sigma^2-c_0^\\top\\Sigma^{-1}c_0$."),
        mc("Common mistakes", "Predicting far from all data gives", "the mean with the full variance", ["perfect predictions", "zero variance", "negative predictions"], "The covariance has decayed to $0$.", true),
        mc("Quick reference", "The practical range of the exponential model is about", "$3\\phi$", ["$\\phi/3$", "$\\sigma^2$", "$e\\phi$"], "$e^{-3}\\approx.05$."),
        mc("Quick reference", "Nearest-neighbor distances smaller than $\\frac{1}{2\\sqrt\\lambda}$ suggest", "clustering", ["regularity", "independence", "a nugget"], "Points are closer than under randomness."),
      ],
    },
    {
      id: "network-statistics-random-graphs-erdos-renyi-sbm",
      subject: "Statistics",
      stage: "Research",
      title: "Network Statistics: Random Graphs, Giant Components and Stochastic Block Models",
      review: RESEARCH_NOTE,
      keywords: ["erdos renyi random graph degree distribution", "giant component threshold at mean degree one", "branching process approximation of a random graph", "stochastic block model community detection", "spectral clustering of the adjacency matrix", "detectability threshold for two communities", "connectivity threshold of random graphs", "clustering coefficient of random graphs", "exponential random graph models for networks", "expected adjacency matrix of a block model"],
      intro: [
        "A **network** (graph) has nodes and edges: people and friendships, proteins and interactions, web pages and links. **Network statistics** builds probability models for graphs, studies their typical structure, and develops methods to infer hidden structure, such as communities, from the observed edges.",
        "The simplest model is the **Erdős-Rényi random graph** $G(n,p)$, where each of the $\\binom n2$ possible edges is present independently with probability $p$. Despite its simplicity it shows **phase transitions**: for example, a **giant connected component** appears abruptly when the mean degree $c=np$ passes $1$.",
        "Real networks have clustering and communities, which $G(n,p)$ lacks. The **stochastic block model** (SBM) adds communities: the edge probability depends on the groups of its two ends. It is the standard model for **community detection**, and has its own sharp thresholds for when communities can be found at all.",
      ],
      key: [
        "**$G(n,p)$:** each node's degree is $\\text{Binomial}(n-1,p)$; with $p=\\frac cn$ it is approximately $\\text{Poisson}(c)$.",
        "**Giant component:** present when $c>1$; its fraction $S$ solves $S=1-e^{-cS}$. For $c\\leq1$ all components are small.",
        "**Connectivity threshold:** the graph becomes connected around $p=\\frac{\\ln n}{n}$ (mean degree $\\ln n$).",
        "**SBM:** nodes belong to blocks; $P(A_{ij}=1)=B_{z_iz_j}$. For two equal blocks with $p_{in}=\\frac an$ and $p_{out}=\\frac bn$, the expected adjacency matrix has eigenvalues $\\frac{a+b}{2}$ and $\\frac{a-b}{2}$.",
        "**Detectability (two blocks):** communities can be recovered better than chance if and only if $(a-b)^2>2(a+b)$.",
      ],
      theory: [
        "**Local tree-like structure.** In a sparse random graph the neighborhood of a node looks like a **branching process** with Poisson$(c)$ offspring, because cycles are rare. This is why simple branching-process arguments give exact thresholds and component sizes.",
        "**What $G(n,p)$ misses.** Real networks typically have many triangles (clustering well above $p$), heavy-tailed degree distributions (hubs), and communities. Extensions: **configuration models** with a prescribed degree sequence, **degree-corrected** SBMs, and **exponential random graph models** (ERGMs), which weight graphs by counts of edges, triangles and other subgraphs.",
        "**Spectral clustering.** The leading eigenvectors of the adjacency matrix (or a normalized version) carry the community labels, since the expected adjacency matrix is low rank. Clustering the entries of the second eigenvector recovers two blocks. In sparse graphs the high-degree nodes disturb the spectrum, so regularized or non-backtracking versions are used near the threshold.",
        "**Inference caveats.** Network data are dependent: nodes are not independent samples. Standard errors, sampling (observing only a part of the network) and tests need models that respect the dependence. Fitting an ERGM can be unstable (degeneracy), and goodness-of-fit is checked by simulating networks from the fit.",
      ],
      proofs: [
        "**The degree is binomial, then Poisson.** Each node has $n-1$ potential neighbors, each present independently with probability $p$, so $P(\\deg=k)=\\binom{n-1}{k}p^k(1-p)^{n-1-k}$. With $p=\\frac cn$ and fixed $k$, $\\binom{n-1}{k}p^k\\to\\frac{c^k}{k!}$ and $(1-\\frac cn)^{n-1-k}\\to e^{-c}$, so the limit is the Poisson probability $\\frac{e^{-c}c^k}{k!}$.",
        "**Edges, triangles and clustering.** $E[\\text{edges}]=\\binom n2p$, so the mean degree is $(n-1)p\\approx c$. $E[\\text{triangles}]=\\binom n3p^3\\to\\frac{c^3}{6}$ for $p=\\frac cn$: a **constant** number of triangles however large $n$ is. Given two edges at a node, the third edge is present with probability $p$, so the clustering coefficient of $G(n,p)$ is $p=\\frac cn\\to0$ in sparse graphs, unlike real networks.",
        "**The giant component via a branching process.** Explore from a node: each node has a Poisson$(c)$ number of new neighbors. The probability $q$ that the exploration dies out is the smallest root of $q=G(q)$ with $G(s)=e^{c(s-1)}$, the generating function of the offspring distribution. $G$ is convex with $G(1)=1$ and $G'(1)=c$. If $c\\leq1$ the graph of $G$ stays above the line $y=s$ until $s=1$, so $q=1$ (certain extinction, no giant component). If $c>1$ there is a root $q<1$, and the fraction in the giant component is $S=1-q$, which satisfies $S=1-e^{-cS}$.",
        "**Connectivity threshold.** The expected number of isolated nodes is $n(1-p)^{n-1}\\approx ne^{-np}$. At $p=\\frac{\\ln n+t}{n}$ this tends to $e^{-t}$, so isolated nodes disappear exactly when $np-\\ln n\\to\\infty$, and for $np-\\ln n\\to\\infty$ the graph is connected with high probability (isolated nodes are the last obstruction). For $n=1000$ one needs a mean degree above $\\ln1000=6.9$.",
        "**The expected adjacency matrix of a two-block SBM.** Order the nodes by block. Then $E[A]=\\begin{pmatrix}p_{in}J&p_{out}J\\\\p_{out}J&p_{in}J\\end{pmatrix}$ with $J$ the $\\frac n2\\times\\frac n2$ all-ones matrix (ignoring the diagonal). The vector $(\\mathbf 1,\\mathbf 1)$ is an eigenvector with eigenvalue $\\frac n2(p_{in}+p_{out})=\\frac{a+b}{2}$, and $(\\mathbf1,-\\mathbf1)$ is an eigenvector with eigenvalue $\\frac n2(p_{in}-p_{out})=\\frac{a-b}{2}$; all others are $0$. The sign pattern of the second eigenvector is the community labeling, which spectral clustering estimates from the noisy $A$.",
        "**Mean degree in the SBM.** A node has $\\frac n2$ potential neighbors in its own block (each present with probability $\\frac an$) and $\\frac n2$ in the other (probability $\\frac bn$), so its expected degree is $\\frac a2+\\frac b2=\\frac{a+b}{2}$. The detectability condition $(a-b)^2>2(a+b)$, i.e. $\\left(\\frac{a-b}2\\right)^2>\\frac{a+b}{2}$, says the second eigenvalue squared must exceed the mean degree: the signal must beat the noise level of a sparse graph (a result of Decelle et al., Mossel-Neeman-Sly and Massoulié).",
      ],
      example: [
        "**Degrees.** In $G(1000,p)$ with mean degree $c=2$: $P(\\deg=0)=e^{-2}=.135$, $P(1)=.271$, $P(2)=.271$, $P(3)=.180$. So about $135$ of the $1000$ nodes are isolated.",
        "**Giant component.** For $c=2$, $S=1-e^{-2S}$ gives $S=.797$: about $797$ of $1000$ nodes are in one component. For $c=1.5$, $S=.583$; for $c=3$, $S=.940$; for $c=.8$ there is none.",
        "**Triangles.** At $c=2$ the expected total number of triangles is $\\frac{c^3}{6}=1.33$, whatever $n$ is, and the clustering coefficient is $p=.002$ for $n=1000$. A social network with thousands of triangles and clustering near $.3$ is very far from $G(n,p)$.",
        "**Connectivity.** At $n=1000$, $p=\\frac{\\ln1000}{1000}=.0069$, the expected number of isolated nodes is $1000e^{-6.9}=1.0$; at $p=.01$ it is $1000e^{-10}=.05$.",
        "**Detectability.** For $a=10$, $b=2$: $(a-b)^2=64>2(a+b)=24$, so the two communities can be recovered (mean degree $6$; second eigenvalue $\\frac{a-b}{2}=4$ against $\\frac{a+b}{2}=6$). For $a=6$, $b=4$: $(a-b)^2=4<2(10)=20$: below the threshold, no algorithm can do better than chance, even though the average degree $5$ is large.",
      ],
      mistakes: [
        "Assuming a **real network behaves like $G(n,p)$**: clustering, hubs and communities are all absent from it.",
        "Treating **edges as independent observations** when computing standard errors for network data.",
        "Applying **spectral clustering to a very sparse graph** near the detectability threshold without regularization.",
        "Choosing the **number of communities** by eye: use likelihood-based criteria or cross-validation of edges.",
        "Reading **community labels as ground truth**: the model finds structure in the edges, not necessarily the groups people care about.",
      ],
      formulas: [
        "$P(\\deg=k)\\to\\frac{e^{-c}c^k}{k!}$ for $p=\\frac cn$; $E[\\text{triangles}]\\to\\frac{c^3}6$",
        "giant component: $S=1-e^{-cS}$, exists iff $c>1$; connectivity: $np-\\ln n\\to\\infty$",
        "two-block SBM: eigenvalues of $E[A]$: $\\frac{a+b}{2},\\frac{a-b}{2}$; detectable iff $(a-b)^2>2(a+b)$",
        "ERGM: $P(G)\\propto\\exp(\\theta^\\top s(G))$",
      ],
      deep: {
        intro: [
          "**Graphons.** The limit object of a sequence of dense graphs is a symmetric function $W:[0,1]^2\\to[0,1]$ (a **graphon**), so that $P(A_{ij}=1)=W(u_i,u_j)$ with latent positions $u_i$. The SBM is the case where $W$ is piecewise constant.",
          "**Exact recovery and the information-theoretic limit.** In the dense regime with $p_{in}=\\frac{a\\ln n}{n}$ and $p_{out}=\\frac{b\\ln n}{n}$, exact recovery of two communities is possible iff $(\\sqrt a-\\sqrt b)^2>2$ (Abbe, Bandeira, Hall).",
          "**Latent space and mixed membership models.** Latent space models put nodes in a Euclidean space with edge probability decreasing in distance; mixed-membership SBMs let a node belong to several communities in proportions.",
        ],
        key: [
          "**Graphon:** $W(u,v)$ is the limit of dense graphs.",
          "**Exact recovery:** $(\\sqrt a-\\sqrt b)^2>2$ at the $\\ln n$ scale.",
          "**Latent space and mixed membership:** richer alternatives to blocks.",
        ],
        example: [
          "**Graphon.** For $W(u,v)=\\frac{1}{1+e^{-(u+v)}}$ the edge probability increases with both positions, which produces hubs.",
          "**Exact recovery.** For $a=6$ and $b=1$: $(\\sqrt6-1)^2=2.10>2$, just above the limit, so exact recovery is possible for large $n$.",
          "**Mixed membership.** A node that is $70\\%$ in community A and $30\\%$ in community B connects to each in proportion.",
        ],
        mistakes: [
          "Using dense-graph limits (graphons) for sparse networks, where they converge to zero.",
          "Applying the sparse-regime threshold $(a-b)^2>2(a+b)$ to a dense graph.",
          "Fitting a hard-membership model to data with overlapping groups.",
        ],
        formulas: [
          "graphon model: $P(A_{ij}=1)=W(u_i,u_j)$",
          "exact recovery: $(\\sqrt a-\\sqrt b)^2>2$",
          "mixed membership: $P(A_{ij}=1)=\\pi_i^\\top B\\pi_j$",
        ],
      },
      quiz: [
        mc("Basics", "In an Erdős-Rényi graph $G(n,p)$ each possible edge is present", "independently with probability $p$", ["with probability $1/2$", "only between neighbors", "depending on degree"], "The simplest random graph."),
        mc("Basics", "A stochastic block model adds", "communities that affect edge probabilities", ["weights", "time", "directions"], "$P(A_{ij}=1)=B_{z_iz_j}$."),
        mc("Key ideas", "A giant component appears when the mean degree $c$ exceeds", "$1$", ["$0$", "$\\ln n$", "$n$"], "A phase transition."),
        mc("Key ideas", "For $p=c/n$ the degree distribution is approximately", "Poisson$(c)$", ["normal", "uniform", "geometric"], "From the binomial."),
        mc("Worked examples", "For $c=2$ the fraction of isolated nodes is about", "$e^{-2}=.135$", ["$.5$", "$.01$", "$.8$"], "Poisson probability of $0$."),
        mc("Worked examples", "For $a=10$, $b=2$ the communities are", "detectable, since $64>24$", ["undetectable", "identical", "disconnected"], "$(a-b)^2>2(a+b)$."),
        mc("Worked examples", "For $c=2$ the giant component holds about", "$80\\%$ of the nodes", ["$20\\%$", "$50\\%$", "$100\\%$"], "$S=1-e^{-2S}=.797$.", true),
        mc("Theory and proofs", "The extinction probability of the branching process is", "the smallest root of $q=e^{c(q-1)}$", ["$1/c$", "$c$", "$e^{-c}$ always"], "Fixed point of the generating function."),
        mc("Theory and proofs", "The expected adjacency matrix of a two-block SBM has eigenvalues", "$\\frac{a+b}{2}$ and $\\frac{a-b}{2}$", ["$a$ and $b$", "$a+b$ and $0$", "$1$ and $-1$"], "Eigenvectors $(1,1)$ and $(1,-1)$."),
        mc("Theory and proofs", "Isolated nodes vanish in $G(n,p)$ when", "$np-\\ln n\\to\\infty$", ["$np\\to1$", "$p\\to0$", "$p=1/n$"], "$ne^{-np}\\to0$.", true),
        mc("Common mistakes", "Real networks typically have", "far more triangles than $G(n,p)$ predicts", ["fewer triangles", "no hubs", "independent edges"], "High clustering."),
        mc("Common mistakes", "Edges of one network are", "dependent, so standard errors need care", ["independent samples", "normal", "unrelated to nodes"], "Nodes share many edges."),
        mc("Common mistakes", "Below the detectability threshold, community recovery is", "impossible better than chance by any method", ["easy", "possible with more computing", "exact"], "An information-theoretic limit.", true),
        mc("Quick reference", "Spectral clustering uses", "leading eigenvectors of the adjacency matrix", ["the median degree", "the largest degree", "a random split"], "The second eigenvector's signs."),
        mc("Quick reference", "A graphon is", "a limit object $W(u,v)$ for dense graph sequences", ["a type of node", "an algorithm", "a degree sequence"], "The SBM is piecewise constant."),
      ],
    },
  );

  // ----- Figures -----

  const crpNext = (() => {
    const c = chart({ x: [0, 5], y: [0, 0.5], pad: { l: 52, r: 16, t: 28, b: 52 } });
    const bars = [[1, 3 / 7, "table 1 (3)"], [2, 2 / 7, "table 2 (2)"], [3, 1 / 7, "table 3 (1)"], [4, 1 / 7, "new table"]];
    let inner = c.axes({ xlabel: "", ylabel: "probability for the next customer", origin: false, xticks: [], yticks: [[0.1], [0.2], [0.3], [0.4]] });
    bars.forEach(([x, v, name], i) => {
      inner += c.rect(x - 0.33, 0, x + 0.33, v, i === 3 ? "fg-fill-b" : "fg-fill-a") + c.text(x, v + 0.02, v.toFixed(2), label("fg-t", "middle", 11)) + FG.text(c.X(x), c.Y(0) + 16, name, label("fg-tm", "middle", 10));
    });
    inner += c.text(4.95, 0.46, "α = 1; six customers seated", label("fg-tm", "end", 10));
    return c.wrap(inner, "Bar chart of the probabilities for the next customer in a Chinese restaurant process with alpha equal to one after six customers at tables of sizes three, two and one: three sevenths, two sevenths and one seventh for the existing tables, and one seventh for a new table");
  })();
  const expectedTables = (() => {
    const c = chart({ x: [1, 100], y: [0, 17], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const k = (a) => (n) => { let s = 0; for (let i = 1; i <= Math.round(n); i++) s += a / (a + i - 1); return s; };
    return c.wrap(c.axes({ xlabel: "number of customers n", ylabel: "expected number of tables", origin: false, xticks: [[1], [20], [40], [60], [80], [100]], yticks: [[5], [10], [15]] }) +
      c.curve(k(0.5), "fg-c", { from: 1, to: 100 }) + c.curve(k(1), "fg-a", { from: 1, to: 100 }) + c.curve(k(5), "fg-b", { from: 1, to: 100 }) +
      c.text(98, 16.2, "α = 5: 15.7 at n = 100", label("fg-tb", "end", 11)) + c.text(98, 6.6, "α = 1: 5.19", label("fg-ta", "end", 11)) + c.text(98, 2.2, "α = 0.5: 3.28", label("fg-tc", "end", 11)),
      "Expected number of tables in a Chinese restaurant process against the number of customers for alpha equal to point five, one and five: logarithmic growth reaching 3.3, 5.2 and 15.7 tables at one hundred customers");
  })();
  FIGURES["nonparametric-bayes-dirichlet-process-chinese-restaurant"] = [
    { section: "Key ideas", caption: "Rich tables get richer: each existing table attracts customers in proportion to its size.", svg: crpNext },
    { section: "Worked examples", caption: "The number of clusters grows only logarithmically with the amount of data.", svg: expectedTables },
  ];

  const threeShapes = (() => {
    const node = (x, y, name) => circle(x, y, 18, "fg-box") + text(x, y + 5, name, label("fg-t", "middle", 14));
    const panel = (dx, title, a, b, note) => {
      const xs = [dx + 36, dx + 105, dx + 174];
      return text(dx + 105, 24, title, label("fg-ta", "middle", 13)) + node(xs[0], 90, "X") + node(xs[1], 90, "Z") + node(xs[2], 90, "Y") +
        (a === "r" ? arrow(xs[0] + 20, 90, xs[1] - 20, 90, "fg-a") : arrow(xs[1] - 20, 90, xs[0] + 20, 90, "fg-a")) +
        (b === "r" ? arrow(xs[1] + 20, 90, xs[2] - 20, 90, "fg-a") : arrow(xs[2] - 20, 90, xs[1] + 20, 90, "fg-a")) +
        text(dx + 105, 140, note[0], label("fg-t", "middle", 11)) + text(dx + 105, 158, note[1], label("fg-tm", "middle", 10));
    };
    const inner = panel(0, "chain", "r", "r", ["X ⫫ Y given Z", "dependent marginally"]) + panel(215, "fork", "l", "r", ["X ⫫ Y given Z", "dependent marginally"]) + panel(430, "collider", "r", "l", ["X ⫫ Y marginally", "dependent given Z"]);
    return FG.svg(inner, "Three three-node graphs: a chain X to Z to Y and a fork X from Z to Y, in which X and Y are independent given Z, and a collider X to Z from Y, in which X and Y are independent marginally but dependent given Z", { w: 640, h: 180 });
  })();
  const pcSteps = (() => {
    const pos = { X: [50, 50], Y: [50, 150], Z: [140, 100], W: [230, 100] };
    const node = (dx, k) => circle(pos[k][0] + dx, pos[k][1], 17, "fg-box") + text(pos[k][0] + dx, pos[k][1] + 5, k, label("fg-t", "middle", 14));
    const seg = (dx, a, b, directed, cls) => {
      const [x1, y1] = pos[a], [x2, y2] = pos[b];
      const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
      const s = [x1 + dx + ux * 19, y1 + uy * 19], t = [x2 + dx - ux * 19, y2 - uy * 19];
      return directed ? arrow(s[0], s[1], t[0], t[1], cls) : line(s[0], s[1], t[0], t[1], cls);
    };
    let inner = text(140, 20, "1. skeleton from independence tests", label("fg-ta", "middle", 12)) + text(440, 20, "2. orient colliders, then propagate", label("fg-ta", "middle", 12));
    ["X", "Y", "Z", "W"].forEach((k) => { inner += node(0, k) + node(300, k); });
    inner += seg(0, "X", "Z", false, "fg-ink") + seg(0, "Y", "Z", false, "fg-ink") + seg(0, "Z", "W", false, "fg-ink");
    inner += seg(300, "X", "Z", true, "fg-a") + seg(300, "Y", "Z", true, "fg-a") + seg(300, "Z", "W", true, "fg-b");
    inner += text(140, 196, "X–Y, X–W, Y–W removed (independent given S)", label("fg-tm", "middle", 10)) + text(440, 196, "Z ∉ S(X,Y) → collider; then Z → W (Meek rule)", label("fg-tm", "middle", 10));
    return FG.svg(inner, "Two small graphs on X, Y, Z and W: first the undirected skeleton with edges X to Z, Y to Z and Z to W after removing the independent pairs, then the oriented graph with X pointing to Z, Y pointing to Z, and Z pointing to W", { w: 600, h: 210 });
  })();
  FIGURES["causal-discovery-dags-d-separation-pc-algorithm"] = [
    { section: "Key ideas", caption: "Chains and forks look alike in the data; only the collider has a different independence pattern.", svg: threeShapes },
    { section: "Worked examples", caption: "The PC algorithm: remove edges by independence tests, then orient colliders and propagate.", svg: pcSteps },
  ];

  const variogram = (() => {
    const c = chart({ x: [0, 10], y: [0, 4.6], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const g = (h) => (h <= 0 ? 0 : 0.5 + 3.5 * (1 - Math.exp(-h / 2)));
    return c.wrap(c.axes({ xlabel: "distance h", ylabel: "semivariance γ(h)", origin: false, xticks: [[0], [2], [4], [6], [8], [10]], yticks: [[1], [2], [3], [4]] }) +
      c.curve(g, "fg-a", { from: 0.02, to: 10 }) + c.line(0, 4, 10, 4, "fg-b", true) + c.line(6, 0, 6, 4, "fg-grid", true) + c.point(0, 0.5, "fg-dot", 5) +
      c.text(0.3, 0.2, "nugget 0.5", label("fg-t", "start", 11)) + c.text(9.9, 4.2, "sill 4", label("fg-tb", "end", 11)) + c.text(6.1, 1.2, "practical range 6", label("fg-tm", "start", 11)),
      "A variogram rising from a nugget of point five at distance zero toward a sill of four, reaching about ninety five percent of the way at the practical range of six, for an exponential model with phi equal to two");
  })();
  const krigingBand = (() => {
    const s = [1, 3, 4.5, 7], z = [1.2, -0.4, 0.3, -1.1], phi = 1.5;
    const cov = (h) => Math.exp(-Math.abs(h) / phi);
    const S = s.map((a) => s.map((b) => cov(a - b)));
    const w = solveLinear(S, z);
    const at = (x) => {
      const c0 = s.map((a) => cov(a - x));
      const l = solveLinear(S, c0);
      return [c0.reduce((acc, v, i) => acc + v * w[i], 0), Math.sqrt(Math.max(0, 1 - c0.reduce((acc, v, i) => acc + v * l[i], 0)))];
    };
    const c = chart({ x: [0, 8], y: [-3, 3], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const grid = []; for (let x = 0; x <= 8.001; x += 0.1) grid.push(x);
    const fit = grid.map((x) => [x, ...at(x)]);
    const upper = fit.map(([x, m, sd]) => [x, m + 2 * sd]), lower = fit.map(([x, m, sd]) => [x, m - 2 * sd]).reverse();
    const d = [...upper, ...lower].map(([x, y], i) => (i ? "L" : "M") + FG.n(c.X(x)) + " " + FG.n(c.Y(y))).join(" ") + " Z";
    return c.wrap(c.axes({ xlabel: "location s", ylabel: "value", origin: false, xticks: [[0], [2], [4], [6], [8]], yticks: [[-2], [0], [2]] }) +
      path(d, "fg-fill-a") + c.curve((x) => at(x)[0], "fg-a", { from: 0, to: 8 }) + s.map((x, i) => c.point(x, z[i], "fg-dot", 5)).join("") +
      c.text(0.2, 2.6, "line: kriging prediction; band: ±2 standard errors", label("fg-tm", "start", 10)) + c.text(7.9, -2.6, "uncertainty is 0 at the data and grows between them", label("fg-tm", "end", 10)),
      "A kriging prediction curve passing exactly through four data points with a band of two standard errors that is zero at each data point, widens between points and approaches the full prior spread far from the data");
  })();
  FIGURES["spatial-statistics-variograms-kriging-gaussian-processes"] = [
    { section: "Key ideas", caption: "The variogram: nugget at distance zero, sill at large distance, practical range between.", svg: variogram },
    { section: "Worked examples", caption: "Kriging interpolates the data exactly, and its uncertainty swells away from the observations.", svg: krigingBand },
  ];

  const giantComponent = (() => {
    const c = chart({ x: [0, 4], y: [0, 1.05], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const S = (cc) => { if (cc <= 1) return 0; let s = 0.5; for (let i = 0; i < 400; i++) s = 1 - Math.exp(-cc * s); return s; };
    return c.wrap(c.axes({ xlabel: "mean degree c = np", ylabel: "fraction in the giant component", origin: false, xticks: [[0], [1], [2], [3], [4]], yticks: [[0.5], [1]] }) +
      c.curve(S, "fg-a", { from: 0, to: 4 }) + c.line(1, 0, 1, 1, "fg-grid", true) + c.point(2, S(2), "fg-dot", 5) +
      c.text(1.05, 0.2, "threshold c = 1", label("fg-tm", "start", 11)) + c.text(2.1, 0.74, "c = 2: 0.80", label("fg-t", "start", 11)) + c.text(0.95, 0.06, "no giant component", label("fg-tb", "end", 10)),
      "The fraction of nodes in the giant component of a random graph as a function of the mean degree c: zero up to c equal to one, then rising to about point eight at c equal to two and point nine four at c equal to three");
  })();
  const sbmPhase = (() => {
    const c = chart({ x: [0, 16], y: [0, 16], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const bnd = (a) => a + 1 - Math.sqrt(1 + 4 * a);
    return c.wrap(c.axes({ xlabel: "within-block expected degree a", ylabel: "between-block expected degree b", origin: false, xticks: [[0], [4], [8], [12], [16]], yticks: [[4], [8], [12], [16]] }) +
      c.curve(bnd, "fg-b", { from: 2, to: 16 }) + c.line(0, 0, 16, 16, "fg-grid", true) +
      c.point(10, 2, "fg-dot", 5) + c.point(6, 4, "fg-dot", 5) +
      c.text(10.3, 1.2, "a = 10, b = 2: detectable", label("fg-t", "start", 10)) + c.text(6.3, 4.9, "a = 6, b = 4: not detectable", label("fg-t", "start", 10)) +
      c.text(15.8, 10.6, "(a − b)² = 2(a + b)", label("fg-tb", "end", 11)) + c.text(15.8, 3.8, "detectable region", label("fg-ta", "end", 11)) + c.text(2, 10, "b close to a: not detectable", label("fg-tm", "start", 10)),
      "A phase diagram of the within block degree a against the between block degree b for a two block model: the curve where a minus b squared equals two times a plus b separates the detectable region where a is much larger than b from the region where b is close to a; the points a equal to ten, b equal to two is detectable and a equal to six, b equal to four is not");
  })();
  FIGURES["network-statistics-random-graphs-erdos-renyi-sbm"] = [
    { section: "Key ideas", caption: "A giant component appears suddenly when the mean degree passes 1.", svg: giantComponent },
    { section: "Worked examples", caption: "Communities in a two-block model can be recovered only above the detectability curve.", svg: sbmPhase },
  ];
})();
