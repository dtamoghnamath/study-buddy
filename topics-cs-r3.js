// Built-in topics (Computer Science, research, batch 3: learning theory and privacy): modern
// generalization theory, differential privacy in practice, online learning, fairness in machine learning.
(() => {
  const { chart, text, line, arrow, rect, circle, poly } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const RESEARCH_NOTE = "Research-level guide. It covers the standard definitions and the best-known results only, and the field is much larger than one guide. Check anything you rely on against a textbook or survey.";

  TOPICS.push(
    {
      id: "modern-generalization-theory-pac-bayes-stability-implicit-bias-double-descent",
      subject: "Computer Science",
      stage: "Research",
      review: RESEARCH_NOTE,
      title: "Modern Generalization Theory: PAC-Bayes, Stability, Implicit Bias and Double Descent",
      keywords: ["why deep networks generalize despite overparameterization", "double descent and the interpolation threshold", "benign overfitting and minimum norm interpolation", "pac bayes bounds for neural networks", "algorithmic stability and generalization of sgd", "implicit bias of gradient descent toward minimum norm and maximum margin", "information theoretic generalization bounds", "uniform convergence cannot explain deep learning", "neural tangent kernel regime and lazy training", "random label experiment and memorization", "how can a network fit random labels and still generalize", "pac bayes", "pac bayes bound"],
      intro: [
        "Classical learning theory (VC dimension, Rademacher complexity) explains generalization by **limiting the size of the hypothesis class**: a class that cannot fit random data cannot overfit. Deep networks break this picture. They have **far more parameters than training examples**, they can **fit random labels perfectly** (Zhang et al. 2017), yet when trained on real data by gradient descent they generalize well. Capacity-based bounds are **vacuous** for them (error bounds greater than $1$), so a different account is needed: generalization must depend on **which** interpolating solution the algorithm finds, not only on the class.",
        "Modern theory therefore studies the **algorithm** and the **data** together. **Implicit bias**: gradient descent does not return an arbitrary solution among those that fit; it picks a simple one (the minimum-norm interpolant in linear models, the maximum-margin classifier on separable logistic regression). **Algorithmic stability**: if changing one training example barely changes the output, the model cannot have overfit to it, and stochastic gradient descent with few effective steps is stable. **PAC-Bayes and information-theoretic bounds**: the amount of information the learned weights carry about the training set controls the generalization gap, and a prior chosen before training gives bounds that are **non-vacuous** even for large networks. And **double descent** shows that test error is **not** U-shaped in model size: it peaks at the interpolation threshold and then falls again.",
        "These ideas explain parts of practice (why bigger models and longer training can help, why early stopping and weight decay act as regularizers, why flat minima may generalize) but no single theory yet accounts for deep learning in full generality; it is an active research area connecting statistics, optimization and approximation theory.",
      ],
      key: [
        "**Random-label experiment:** modern networks reach zero training error on random labels, so uniform-convergence bounds that depend only on the model class cannot explain their success on real data.",
        "**Double descent:** as capacity grows past the **interpolation threshold** ($p\\approx n$ parameters, where the model can just fit the data) test error rises to a peak and then **decreases** again in the overparameterized regime; the peak is driven by noise being fitted with large-norm weights.",
        "**Benign overfitting:** a minimum-norm interpolant can fit noisy labels yet predict well when the features have a few strong directions plus many weak ones (high effective rank in the tail), so the fitted noise is spread thinly over many directions.",
        "**Implicit bias:** gradient descent on least squares from zero initialization converges to the **minimum-$\\ell_2$-norm** interpolant; on separable logistic regression it converges in direction to the **maximum-margin** classifier (Soudry et al.).",
        "**PAC-Bayes bound (McAllester):** with probability $\\geq1-\\delta$, for all posteriors $Q$: $L(Q)\\leq\\hat L(Q)+\\sqrt{\\frac{\\text{KL}(Q\\|P)+\\ln\\frac{2\\sqrt m}\\delta}{2m}}$ for a prior $P$ fixed before seeing the data.",
        "**Uniform stability:** an algorithm is $\\beta$-stable if replacing one example changes the loss on any point by at most $\\beta$; then the expected generalization gap is at most $\\beta$. For convex $L$-Lipschitz smooth losses, SGD with step sizes $\\eta_t$ is stable with $\\beta\\leq\\frac{2L^2}n\\sum_t\\eta_t$ (Hardt, Recht and Singer).",
        "**Information-theoretic bound:** for a loss in $[0,1]$, $|\\mathbb E[\\text{gen. gap}]|\\leq\\sqrt{\\frac{I(W;S)}{2m}}$: the gap is small if the learned weights $W$ reveal little about the sample $S$.",
      ],
      theory: [
        "**Why uniform convergence fails for deep nets.** Uniform convergence bounds the gap between train and test loss simultaneously for **every** hypothesis in a class by a complexity measure of the class. The class reachable by a large network trained on random labels contains hypotheses that fit noise, so any such bound must be large: the bound has to hold for those too. Even restricting to the hypotheses **actually found** by the algorithm on real data (a data-dependent class), Nagarajan and Kolter showed that uniform-convergence bounds can still be vacuous in examples where the test error is small and decreasing with more data, so the explanation needs to use the learning dynamics.",
        "**Double descent and what it says.** In the classical regime ($p<n$) variance rises as the model approaches the interpolation threshold; at $p=n$ the interpolating solution is unique and highly sensitive to noise (the design matrix is nearly singular), so test error peaks. For $p>n$ there are many interpolating solutions and the **minimum-norm** one spreads the fit of noise over many extra directions, with a smaller norm and lower variance as $p$ grows, so the error falls again. The peak can be moved or removed by regularization (ridge), and similar curves appear in sample-wise and epoch-wise form. The phenomenon is proved for linear and random-feature models (Belkin, Hsu, Ma, Mandal; Hastie, Montanari, Rosset, Tibshirani; Bartlett, Long, Lugosi, Tsigler).",
        "**Implicit regularization.** Gradient descent initialized at zero stays in the span of the data gradients; for least squares the iterates are in the row space of the data matrix and the limit is the interpolant of minimum norm. For separable data and exponential-type losses the weight norm diverges but the **direction** converges to the maximum-margin separator, whose margin-based generalization bounds do not depend on the number of parameters. For deep networks the implicit bias is more complex (low-rank, sparse or flat solutions, depending on parametrization and step size) and is an active research topic; **large learning rates and SGD noise** bias training toward flatter regions of the loss.",
        "**PAC-Bayes, compression and information.** PAC-Bayes bounds are among the few that give **non-vacuous** numbers for real networks: choose the prior $P$ (for example a Gaussian around a data-independent initialization, or a prior learned on a separate part of the data) and optimize the posterior $Q$ to have small KL divergence from $P$ while keeping low training loss (Dziugaite and Roy). Related views say that a model that can be **compressed** to few bits, or whose weights carry little information about the sample, generalizes: the generalization gap is at most about $\\sqrt{\\frac{\\text{description length}}{m}}$. Large language models exhibit non-vacuous compression-based bounds, since the weights are far smaller than the data they were trained on.",
      ],
      proofs: [
        "**Double descent in a simulation.** Linear regression with $n=20$ training examples, $60$ Gaussian features of which only the first $3$ carry signal ($y=x_1+x_2+x_3+\\text{noise}$, noise standard deviation $0.5$), fitting by least squares on the first $p$ features (minimum-norm solution when $p>n$). Test error (averaged over $40$ random draws) is $0.29$ for $p=3$, $0.36$ for $p=5$, $0.56$ for $p=10$, $1.09$ for $p=15$, $5.3$ for $p=18$, **hundreds** at the interpolation threshold $p=n=20$ (a few near-singular draws dominate the average), then $11.6$ for $p=22$, $1.9$ for $p=25$, $1.7$ for $p=30$, $2.1$ for $p=40$ and $2.5$ for $p=60$: the error peaks at $p=n$ and **falls again**, though in this sparse-signal setting it does not return below the classical optimum at $p=3$ (with many weak signal directions it can).",
        "**Minimum-norm implicit bias.** Underdetermined system $w_1+w_2=2$ with gradient descent from $w=0$: the gradient is always proportional to the data vector $(1,1)$, so the iterates stay on the line $w_1=w_2$ and converge to $(1,1)$, norm $\\sqrt2=1.41$, rather than the equally valid interpolants $(2,0)$ (norm $2$) or $(3,-1)$ (norm $3.16$). The minimum-norm solution is $w=X^\\top(XX^\\top)^{-1}y$, and the same argument works for any dimension: GD never leaves the row space of $X$, where the interpolant is unique and has the smallest norm.",
        "**A PAC-Bayes number.** A posterior at KL divergence $20$ nats from the prior, trained on $m=10^5$ examples with $\\delta=0.05$, has gap at most $\\sqrt{\\frac{20+\\ln(2\\sqrt{10^5}/0.05)}{2\\cdot10^5}}=\\sqrt{\\frac{20+9.4}{2\\times10^5}}=0.012$. If the KL is $2000$ nats (a posterior that moved far from the prior) the bound is $\\sqrt{\\frac{2009}{2\\times10^5}}=0.10$, and with $10^5$ nats it is $0.71$: close to vacuous, which is why finding a posterior with small KL (flat, near the prior) is the whole game.",
        "**Stability of SGD in numbers.** For a convex smooth loss with Lipschitz constant $L=1$, step size $\\eta=0.01$, $T=1000$ steps and $n=10^5$ examples, $\\sum_t\\eta_t=10$ and the stability bound is $\\beta\\leq\\frac{2\\cdot1\\cdot10}{10^5}=2\\times10^{-4}$: the expected generalization gap is at most $0.0002$. Training twice as long or with twice the step size doubles the bound, matching the intuition that early stopping and small learning rates regularize. For non-convex losses the bounds are weaker (they decay more slowly in $T$) but still show that few steps give stability.",
        "**An information-theoretic bound.** For a bounded loss in $[0,1]$ (sub-Gaussian with variance proxy $\\frac14$) the expected generalization gap is at most $\\sqrt{\\frac{2\\sigma^2I(W;S)}m}$. If the learned weights carry $I(W;S)=50$ nats of information about the training set of $m=10^5$ examples the gap is at most $\\sqrt{\\frac{2\\cdot0.25\\cdot50}{10^5}}=0.0158$. A model that memorizes the sample with $I=m\\ln2\\approx6.9\\times10^4$ nats has the vacuous bound $\\sqrt{0.25\\cdot0.69\\cdot2}=0.59$: the bound distinguishes a model that learns from one that stores.",
        "**Margin generalization.** On linearly separable data with margin $\\gamma$ and radius $R$ (all $\\|x_i\\|\\leq R$), the perceptron makes at most $(R/\\gamma)^2$ mistakes and margin-based bounds give test error $O\\left(\\frac{R^2}{\\gamma^2m}\\right)$ **independently of the dimension**. If the max-margin classifier has $R/\\gamma=10$ the bound is $\\frac{100}{m}$: for $m=10^4$ examples about $1\\%$, whatever the number of features: this is the sense in which an implicit bias toward large margin controls generalization in high dimensions.",
      ],
      example: [
        "**Scaling and overparameterization in practice.** Larger language and vision models trained on more data generalize better, not worse, with test loss following smooth power laws, consistent with the overparameterized regime and with benign overfitting rather than a classical U-curve.",
        "**Regularization by the optimizer.** Early stopping, small learning rates, large-batch versus small-batch effects, weight decay and data augmentation all change which interpolating solution is found and its test performance, even for the same architecture and training loss.",
        "**Grokking.** Small Transformers trained on modular arithmetic first memorize the training set (train accuracy $100\\%$, test accuracy near chance) and then, after many more steps with weight decay, suddenly generalize by learning a compact algorithmic circuit: generalization depends on training dynamics, not only on fitting.",
      ],
      mistakes: [
        "Using the classical bias-variance U-curve as a universal law: in overparameterized models test error can decrease with model size past the interpolation threshold.",
        "Reading a vacuous capacity bound (error $>1$) as a statement about how well a network will do.",
        "Assuming that fitting noise always harms: minimum-norm interpolation can be benign under the right data structure.",
        "Ignoring the role of the optimizer: two algorithms returning interpolants with different norms can generalize very differently.",
        "Believing a single theory (NTK, PAC-Bayes, stability) already explains all of deep learning.",
      ],
      formulas: [
        "PAC-Bayes: $L(Q)\\leq\\hat L(Q)+\\sqrt{\\frac{\\text{KL}(Q\\|P)+\\ln(2\\sqrt m/\\delta)}{2m}}$",
        "SGD stability (convex, smooth): $\\beta\\leq\\frac{2L^2}n\\sum_t\\eta_t$; gap $\\leq\\beta$",
        "information-theoretic: $|\\text{gap}|\\leq\\sqrt{\\frac{2\\sigma^2I(W;S)}m}$",
        "minimum-norm interpolant $w=X^\\top(XX^\\top)^{-1}y$ (GD from $0$)",
        "margin: perceptron mistakes $\\leq(R/\\gamma)^2$; test error $O(R^2/(\\gamma^2m))$",
      ],
      deep: {
        intro: [
          "**Benign overfitting conditions.** For linear regression with covariance eigenvalues $\\lambda_1\\geq\\lambda_2\\geq\\cdots$, Bartlett, Long, Lugosi and Tsigler show that minimum-norm interpolation is benign iff the **effective ranks** of the tail $\\sum_{i>k}\\lambda_i$ are large relative to $n$ (there are many small-variance directions to absorb the noise) and the head of the spectrum is small enough to learn the signal; the variance term is roughly $\\frac{k}{n}+\\frac{n}{R_k}$, with $R_k=\\frac{(\\sum_{i>k}\\lambda_i)^2}{\\sum_{i>k}\\lambda_i^2}$.",
          "**The neural tangent kernel and feature learning.** For infinitely wide networks with specific scaling, training with gradient flow is equivalent to kernel regression with the **NTK**, which converges to a global optimum and generalizes as a kernel method (a minimum-RKHS-norm interpolant). Real networks, however, learn features and outperform their NTK; the **mean-field**, **$\\mu$P** and **feature-learning** limits describe the richer regime, with active research on when it generalizes better than the kernel regime.",
          "**Edge of stability and sharpness.** With a fixed step size $\\eta$ training drives the largest Hessian eigenvalue ('sharpness') up to $2/\\eta$ and keeps it there (the **edge of stability**), while the loss decreases non-monotonically; sharpness-aware minimization and flat-minima results connect curvature to generalization, though sharpness alone is not a reliable predictor because it changes under reparameterization.",
        ],
        key: [
          "**Benign overfitting:** many small-variance tail directions absorb noise.",
          "**NTK vs feature learning:** kernel regime generalizes as a kernel; real nets do better.",
          "**Edge of stability:** sharpness settles near $2/\\eta$.",
        ],
        example: [
          "**Tail rank.** With $n=100$ samples and tail eigenvalues $\\lambda_i=\\frac1{1000}$ for $i=1,\\dots,10^5$ (flat tail), $R_k=\\frac{(100)^2}{10^5\\cdot10^{-6}}=10^5\\gg n=100$, so the variance term $\\frac n{R_k}=0.001$ is tiny: noise is absorbed benignly.",
          "**NTK scaling.** In the NTK limit the weights move only by $O(1/\\sqrt{\\text{width}})$ per unit, so no features are learned; training is as in a fixed kernel.",
          "**Sharpness.** With $\\eta=0.1$ the sharpness settles near $2/\\eta=20$; reducing $\\eta$ to $0.01$ lets it rise to about $200$ and the optimizer reaches sharper minima.",
        ],
        mistakes: [
          "Applying benign-overfitting conditions to features with a rapidly decaying spectrum (low effective rank in the tail), where interpolation is harmful.",
          "Using sharpness as a parametrization-invariant measure of generalization.",
          "Equating NTK behavior with the behavior of practical networks.",
        ],
        formulas: [
          "effective rank $R_k=\\frac{(\\sum_{i>k}\\lambda_i)^2}{\\sum_{i>k}\\lambda_i^2}$; benign if $R_k\\gg n$",
          "edge of stability: $\\lambda_{\\max}(H)\\approx2/\\eta$",
          "NTK: $K(x,x')=\\langle\\nabla_\\theta f(x),\\nabla_\\theta f(x')\\rangle$",
        ],
      },
      quiz: [
        mc("Basics", "Zhang et al. showed that large networks can", "fit random labels perfectly", ["not fit any data", "only fit real labels", "not be trained"], "So capacity bounds are vacuous."),
        mc("Basics", "Double descent refers to test error that", "rises to a peak at the interpolation threshold and then falls again", ["only rises", "only falls", "is constant"], "$p\\approx n$."),
        mc("Key ideas", "Gradient descent on underdetermined least squares from zero converges to", "the minimum-norm interpolant", ["any interpolant", "zero", "the maximum-norm solution"], "It stays in the row space of $X$."),
        mc("Key ideas", "A PAC-Bayes bound depends on", "the KL divergence between the posterior and a prior chosen before seeing the data", ["the number of parameters only", "the learning rate", "the test set"], "Small KL gives a small gap."),
        mc("Worked examples", "In the simulation the test error peaks at", "$p=n$ (the interpolation threshold)", ["$p=3$", "$p=60$", "$p=1$"], "Hundreds of units, then it falls."),
        mc("Worked examples", "GD from $0$ on $w_1+w_2=2$ converges to", "$(1,1)$", ["$(2,0)$", "$(0,2)$", "$(3,-1)$"], "Minimum norm $\\sqrt2$."),
        mc("Worked examples", "An SGD stability bound with $L=1$, $\\sum\\eta_t=10$, $n=10^5$ gives gap at most", "$2\\times10^{-4}$", ["$0.1$", "$10$", "$1$"], "$2L^2\\sum\\eta/n$."),
        mc("Theory and proofs", "Uniform convergence bounds fail for deep nets because the class contains", "hypotheses that fit noise, so the bound must be large", ["no hypotheses", "only linear functions", "only small functions"], "Hence algorithm-dependent theory."),
        mc("Theory and proofs", "Margin bounds are attractive because they", "do not depend on the number of features", ["depend on the dimension", "need no data", "ignore the labels"], "$R^2/(\\gamma^2m)$."),
        mc("Theory and proofs", "An information-theoretic bound is small when the learned weights", "reveal little information about the training sample", ["are large", "are random", "are zero"], "$\\sqrt{I(W;S)/(2m)}$.", true),
        mc("Common mistakes", "The classical U-shaped bias-variance curve", "does not describe overparameterized models in general", ["is a universal law", "applies to deep nets only", "is proved for all models"], "Past interpolation error can fall."),
        mc("Common mistakes", "A generalization bound greater than $1$ is", "vacuous (no information)", ["tight", "evidence of good generalization", "a theorem"], "Capacity bounds for deep nets often are."),
        mc("Common mistakes", "Fitting noisy labels exactly is always harmful", "false: minimum-norm interpolation can be benign", ["true", "true only for linear models", "proved"], "Under high tail effective rank.", true),
        mc("Quick reference", "The edge of stability is the observation that sharpness settles near", "$2/\\eta$", ["$\\eta^2$", "$0$", "$1$"], "For step size $\\eta$."),
        mc("Quick reference", "The NTK regime is the limit in which", "infinitely wide networks behave like a fixed kernel method", ["networks learn rich features", "weights move far", "no training happens"], "Lazy training."),
      ],
    },
    {
      id: "differential-privacy-in-practice-dp-sgd-accounting-reconstruction-attacks",
      subject: "Computer Science",
      stage: "Research",
      review: RESEARCH_NOTE,
      title: "Differential Privacy in Practice: DP-SGD, Privacy Accounting and Reconstruction Attacks",
      keywords: ["dp sgd per example clipping and gaussian noise", "privacy accounting with renyi differential privacy", "advanced composition theorem for differential privacy", "privacy amplification by subsampling", "reconstruction attacks and the fundamental law of information recovery", "membership inference attacks and privacy auditing", "differentially private machine learning and synthetic data", "pate private aggregation of teacher ensembles", "census disclosure avoidance with differential privacy", "how private is a model trained with dp sgd", "epsilon values used in real deployments"],
      intro: [
        "Releasing statistics, models or synthetic data computed from personal records can leak information about the individuals in them, even when names are removed. **Differential privacy** (DP) is the mathematical guarantee that limits this leakage: a randomized algorithm $\\mathcal M$ is **$(\\varepsilon,\\delta)$-differentially private** if for every two datasets $D,D'$ differing in one person's record and every set of outputs $S$, $\\Pr[\\mathcal M(D)\\in S]\\leq e^\\varepsilon\\Pr[\\mathcal M(D')\\in S]+\\delta$. Whatever an attacker knows and computes, the output is almost as likely whether or not any one individual took part. The earlier statistics guide covered the basic mechanisms (Laplace, Gaussian, exponential, randomized response); this guide covers what is needed to use DP at scale: **accounting** for the privacy cost of many queries, **private machine learning** (DP-SGD) and **attacks** that show why the guarantee matters.",
        "The need is demonstrated by **reconstruction attacks**. Dinur and Nissim (2003) proved that answering too many statistical queries too accurately lets an attacker rebuild the private database: if $n$ bits are protected, answering about $n$ random subset-sum queries with error $o(\\sqrt n)$ allows almost exact reconstruction. This **fundamental law of information recovery** applies to published census tables, to aggregate statistics, and to machine learning models that memorize training examples (extraction attacks on language models, membership inference on classifiers). Differential privacy is the countermeasure with a provable guarantee: noise of the order $\\sqrt n$ **must** be added when answering $n$ queries, and DP prescribes how much for a chosen $\\varepsilon$.",
        "In practice DP is used by the US Census Bureau (2020 disclosure avoidance), by Apple and Google (local DP telemetry, RAPPOR), by LinkedIn and Microsoft (analytics) and increasingly for training machine learning models with **DP-SGD**. The central practical questions are how to **account** for the cumulative loss $\\varepsilon$ across many steps (composition) and how to keep **utility** (accuracy) acceptable at the privacy level chosen.",
      ],
      key: [
        "**Composition:** running $k$ mechanisms each $\\varepsilon_0$-DP is $k\\varepsilon_0$-DP (basic); **advanced composition** gives $\\varepsilon'=\\varepsilon_0\\sqrt{2k\\ln(1/\\delta')}+k\\varepsilon_0(e^{\\varepsilon_0}-1)$ with an extra $\\delta'$, i.e. about $\\sqrt k$ growth instead of $k$.",
        "**Gaussian mechanism:** adding $\\mathcal N(0,\\sigma^2\\Delta^2)$ noise to a query of $\\ell_2$-sensitivity $\\Delta$ is $(\\varepsilon,\\delta)$-DP for $\\sigma\\geq\\frac{\\sqrt{2\\ln(1.25/\\delta)}}\\varepsilon$ (for $\\varepsilon<1$); for $\\varepsilon=1,\\delta=10^{-5}$, $\\sigma\\approx4.84\\,\\Delta$.",
        "**Rényi DP and the moments accountant:** track the Rényi divergence of order $\\alpha$ between output distributions; RDP **composes additively** ($\\varepsilon_\\alpha$ adds over steps) and converts to $(\\varepsilon,\\delta)$-DP by $\\varepsilon=\\varepsilon_\\alpha+\\frac{\\ln(1/\\delta)}{\\alpha-1}$, giving tight accounting for DP-SGD.",
        "**Privacy amplification by subsampling:** running an $\\varepsilon$-DP mechanism on a random subsample with sampling rate $q$ gives roughly $q\\varepsilon$-DP for small $\\varepsilon$; this is what makes DP-SGD's privacy cost grow slowly with the number of steps.",
        "**DP-SGD (Abadi et al. 2016):** per step: sample a minibatch with probability $q$ per example; compute **per-example gradients**; **clip** each to $\\ell_2$ norm $C$; sum, add $\\mathcal N(0,\\sigma^2C^2I)$, divide by the batch size; take a gradient step; track $(\\varepsilon,\\delta)$ with an accountant.",
        "**Reconstruction and membership inference:** a DP guarantee bounds an attacker's advantage: any membership test has accuracy at most $\\frac{e^\\varepsilon}{1+e^\\varepsilon}$ (for $\\delta=0$): $0.62$ at $\\varepsilon=0.5$, $0.73$ at $1$, $0.88$ at $2$, nearly $1$ at $8$.",
        "**Other methods:** **PATE** (train teacher models on disjoint data, release a noisy vote to train a student), DP **synthetic data**, **user-level DP** (protect all of a person's records), the **shuffle model** (anonymizing shufflers amplify local DP).",
      ],
      theory: [
        "**The reconstruction lower bound.** Each statistical query (a subset sum over the database) leaks a linear constraint on the secret bits. If every answer has error at most $E$ and $m\\gtrsim n$ random queries are asked, the set of databases consistent with all the answers is tiny when $E\\ll\\sqrt n$: all but about $O(E^2)$ entries are recovered (an argument via linear-programming decoding). Noise of order $\\sqrt n$ is the threshold, since random subset sums of independent bits have standard deviation $\\Theta(\\sqrt n)$, and answering with less noise than the natural fluctuation reveals individual bits. Differential privacy forces noise growing as $\\sqrt k/\\varepsilon$ for $k$ queries, so it sits on the safe side of the threshold. The same arithmetic explains why releasing exact tables for many overlapping geographic cells (as in older census products) was unsafe.",
        "**Why composition accounting is the heart of DP engineering.** Each output a system releases (each query, each gradient step) consumes privacy budget. Basic composition adds the $\\varepsilon$'s, which for thousands of steps would make any $\\varepsilon$ meaningless. Advanced composition improves this to $\\sqrt k$, and **RDP accounting with subsampling** is much tighter still, because per-step privacy loss is small when only a fraction $q$ of examples participates and the Gaussian noise is large relative to the clip norm. A good accountant can be the difference between $\\varepsilon\\approx3$ and $\\varepsilon\\approx10^4$ for the same training run.",
        "**The cost in utility: noise versus signal.** In DP-SGD the sum of clipped gradients has norm at most $BC$ for batch size $B$, while the noise has per-coordinate standard deviation $\\sigma C$ and total norm $\\sigma C\\sqrt d$ in $d$ dimensions. Dividing by $B$, the noise-to-signal ratio is about $\\frac{\\sigma\\sqrt d}B$: it improves with large batches and degrades with the model size $\\sqrt d$. This is why DP training favors large batches, small or well-pretrained models, **public pretraining then private fine-tuning**, and techniques that reduce the effective dimension (low-rank adapters, sparse updates). Per-example gradient computation also costs memory and time (the clipping needs each example's gradient norm).",
        "**What the guarantee does and does not say.** DP bounds the **change in the output distribution caused by one individual's data**, whatever the attacker's side information. It does not hide facts that are true of the population (a DP analysis of smoking and cancer can still reveal that smokers get cancer), does not by itself protect groups or correlated records (family members appear together unless the privacy unit is defined appropriately), and its numerical guarantee depends on the **privacy unit** (record, user, or household) and on the correctness of the implementation (floating-point attacks, side channels). Empirical **privacy auditing** (running membership inference against a trained model and converting the result to a lower bound on $\\varepsilon$) is used to catch implementation bugs and to check that analyses are not too loose.",
      ],
      proofs: [
        "**A reconstruction attack, simulated.** A secret database of $n=16$ bits is protected by answering $m=64$ random subset-sum queries (each sums a random half of the bits) with uniform noise of magnitude at most $E=1$. Enumerating all $2^{16}=65{,}536$ possible databases, **exactly one** is consistent with all $64$ noisy answers, the secret itself: complete reconstruction although every answer was perturbed. With noise of magnitude up to $E=4=\\sqrt n$ the answers are far less informative: $47$ databases remain consistent, differing from the secret in anywhere from $0$ to $10$ of the $16$ bits. Adding noise of order $\\sqrt n$ destroys the reconstruction; noise $\\ll\\sqrt n$ does not.",
        "**Advanced composition in numbers.** $k=100$ queries each $\\varepsilon_0=0.1$-DP. Basic composition: $\\varepsilon=100\\cdot0.1=10$. Advanced composition with $\\delta'=10^{-5}$: $0.1\\sqrt{2\\cdot100\\cdot\\ln10^5}+100\\cdot0.1\\cdot(e^{0.1}-1)=0.1\\cdot47.96+1.05=5.85$. So the total privacy loss is $5.85$ instead of $10$ at the price of an additional $\\delta'=10^{-5}$; the gap widens as $k$ grows, scaling like $\\sqrt k$ versus $k$.",
        "**Gaussian noise for a counting query.** A single counting query has sensitivity $\\Delta=1$. For $(\\varepsilon,\\delta)=(1,10^{-5})$, $\\sigma=\\sqrt{2\\ln(1.25/10^{-5})}/1=\\sqrt{2\\cdot11.74}=4.84$: the released count has noise of standard deviation $4.8$. For a count of $10{,}000$ the relative error is $0.05\\%$, harmless; for a count of $20$ it is $24\\%$, which is the true privacy-utility tension for small groups.",
        "**DP-SGD accounting.** Training on $60{,}000$ examples with batch $256$ ($q=256/60{,}000=0.00427$), clip norm $C=1$ and noise multiplier $\\sigma=1.1$. The Rényi accountant for the subsampled Gaussian mechanism (integer-order formula $\\varepsilon_\\alpha=\\frac1{\\alpha-1}\\ln\\sum_{k=0}^\\alpha\\binom\\alpha k(1-q)^{\\alpha-k}q^k e^{(k^2-k)/2\\sigma^2}$, composed over $T$ steps and converted with $\\delta=10^{-5}$) gives **$\\varepsilon=2.53$ for $T=10{,}000$ steps** (about $43$ epochs, best order $\\alpha=10$), $\\varepsilon=1.41$ for $T=2343$ steps ($10$ epochs), $\\varepsilon=1.13$ with $\\sigma=2.0$, and $\\varepsilon=4.85$ with $\\sigma=0.8$: more noise or fewer steps buy privacy, with accuracy as the price.",
        "**The power of amplification.** The same $10{,}000$ steps with $\\sigma=1.1$ analyzed **without** the subsampling amplification (composing full-batch Gaussian mechanisms with Rényi accounting) give $\\varepsilon\\approx8300$: meaningless. The factor of more than $3000$ between $8276$ and $2.5$ comes entirely from the fact that each step looks at only $0.43\\%$ of the data and that the amplified RDP grows roughly like $q^2$ per step rather than constant. This is why Poisson subsampling (each example included independently with probability $q$) must be implemented exactly as analyzed, not replaced by shuffled fixed-size batches without a matching analysis.",
        "**Membership inference bound.** Under $\\varepsilon$-DP any test deciding whether a given record was in the training set has accuracy at most $\\frac{e^\\varepsilon}{1+e^\\varepsilon}$ for balanced prior: $0.622$ for $\\varepsilon=0.5$, $0.731$ for $\\varepsilon=1$, $0.881$ for $\\varepsilon=2$ and $0.9997$ for $\\varepsilon=8$. Hence an $\\varepsilon$ of about $1$ means the attacker is barely better than a coin flip, while $\\varepsilon=8$ is a weak guarantee in terms of membership (but still limits extraction of specific records). Empirical audits find actual attack success well below these bounds for realistic $\\varepsilon$.",
      ],
      example: [
        "**US Census 2020.** The Bureau's TopDown algorithm adds calibrated noise to a hierarchy of tables under a total privacy-loss budget, with post-processing for consistency; it was motivated by an internal reconstruction experiment showing that published 2010 tables allowed reconstructing a large fraction of individual records.",
        "**Private model training.** DP-SGD has been used for image and text models; Gboard language models are trained with federated learning and DP (user-level guarantees); large language models are fine-tuned with DP on private data after public pretraining, trading some accuracy for a formal bound on memorization.",
        "**Telemetry.** Apple, Google (RAPPOR) and Microsoft collect usage statistics with local DP: each device randomizes its answer before sending, so the server never sees raw values, at the cost of needing many users for accurate aggregates.",
      ],
      mistakes: [
        "Reporting $\\varepsilon$ without the privacy unit (record versus user), the $\\delta$, the number of releases accounted for, or the neighboring relation.",
        "Treating a very large $\\varepsilon$ as meaningful: $\\varepsilon$ of $10$ or more gives almost no formal protection.",
        "Implementing DP-SGD with shuffled batches or without exact Poisson sampling while using an accountant that assumes it.",
        "Using the data to pick hyperparameters (clip norm, architecture) without charging the privacy budget for that selection.",
        "Assuming anonymization (removing names) or aggregation alone is private: reconstruction attacks defeat both.",
      ],
      formulas: [
        "$(\\varepsilon,\\delta)$-DP: $\\Pr[\\mathcal M(D)\\in S]\\leq e^\\varepsilon\\Pr[\\mathcal M(D')\\in S]+\\delta$",
        "advanced composition: $\\varepsilon'=\\varepsilon_0\\sqrt{2k\\ln(1/\\delta')}+k\\varepsilon_0(e^{\\varepsilon_0}-1)$",
        "Gaussian mechanism: $\\sigma\\geq\\frac{\\sqrt{2\\ln(1.25/\\delta)}\\,\\Delta_2}\\varepsilon$",
        "RDP to DP: $\\varepsilon=\\varepsilon_\\alpha+\\frac{\\ln(1/\\delta)}{\\alpha-1}$; RDP adds under composition",
        "membership inference accuracy $\\leq\\frac{e^\\varepsilon}{1+e^\\varepsilon}$",
      ],
      deep: {
        intro: [
          "**Lower bounds and optimal mechanisms.** Hardt and Talwar and later work give lower bounds on the error of answering $k$ linear queries privately (about $\\sqrt k/\\varepsilon$ per query, up to logarithms), matched by the matrix mechanism and by private multiplicative weights (MWEM) which can answer exponentially many queries with error depending on $\\sqrt{\\log|\\text{universe}|}$. Private **PAC learning** is possible iff the Littlestone dimension is finite (Alon, Bun, Livni, Malliaris, Moran): privacy is **more demanding** than learnability.",
          "**Private optimization and the dimension dependence.** For convex ERM, DP excess risk scales as $\\frac{\\sqrt d}{n\\varepsilon}$ (optimal rates by Bassily, Smith and Thakurta), so high dimension costs accuracy; public data, low-rank structure and pretrained features reduce the effective dimension. Adaptive clipping, **per-layer** clipping and **ghost clipping** make DP-SGD practical for large models.",
          "**Auditing, composition and the f-DP view.** **$f$-differential privacy** characterizes a mechanism by the trade-off curve between type I and type II errors of a hypothesis test that distinguishes $D$ from $D'$; Gaussian DP (GDP) composes by adding $\\mu^2$ and gives exact central-limit-style accounting. Auditing with strong membership inference or canaries yields empirical lower bounds on $\\varepsilon$ that approach the analytical upper bounds for well-designed attacks.",
        ],
        key: [
          "**Private learning needs finite Littlestone dimension.**",
          "**Convex ERM excess risk:** $\\sqrt d/(n\\varepsilon)$.",
          "**$f$-DP and Gaussian DP:** hypothesis-testing view; $\\mu^2$ adds.",
        ],
        example: [
          "**Excess risk.** With $d=10^4$, $n=10^6$ and $\\varepsilon=1$ the private excess risk is about $\\frac{100}{10^6}=10^{-4}$, small; with $n=10^4$ it is $10^{-2}$: private learning needs more data than non-private learning.",
          "**GDP composition.** $k$ Gaussian mechanisms each $\\mu_0$-GDP compose to $\\sqrt k\\mu_0$-GDP; $100$ steps at $\\mu_0=0.1$ give $\\mu=1$.",
          "**Canary audit.** Insert $1000$ random canary records, train with DP-SGD, and test membership with a loss-threshold attack: an attack accuracy of $0.55$ is consistent with a small $\\varepsilon$, while $0.9$ would indicate a bug.",
        ],
        mistakes: [
          "Assuming private learning is possible for every PAC-learnable class.",
          "Ignoring the dimension dependence of private optimization.",
          "Interpreting a weak empirical attack as proof that $\\varepsilon$ is small: audits give only lower bounds.",
        ],
        formulas: [
          "private ERM excess risk $\\tilde O(\\sqrt d/(n\\varepsilon))$",
          "Gaussian DP: $k$-fold composition of $\\mu_0$-GDP is $\\sqrt k\\mu_0$-GDP",
          "private PAC learnable $\\iff$ finite Littlestone dimension",
        ],
      },
      quiz: [
        mc("Basics", "Differential privacy guarantees that the output distribution", "changes by at most a factor $e^\\varepsilon$ (plus $\\delta$) when one person's record changes", ["is identical for all datasets", "reveals nothing about the population", "is exact"], "A bound on individual influence."),
        mc("Basics", "A reconstruction attack recovers private data by", "combining many accurate statistical answers", ["guessing passwords", "breaking encryption", "hacking servers"], "Dinur and Nissim."),
        mc("Key ideas", "In DP-SGD each per-example gradient is", "clipped to a maximum norm $C$ before noise is added", ["averaged first", "left unchanged", "removed"], "Bounds the sensitivity."),
        mc("Key ideas", "Privacy amplification by subsampling means that", "running on a random fraction $q$ of the data improves the privacy guarantee", ["sampling has no effect", "noise is not needed", "the data are encrypted"], "About $q\\varepsilon$ per step."),
        mc("Worked examples", "In the simulation with noise up to $E=1$ the number of databases consistent with all answers is", "$1$ (the secret itself)", ["$47$", "$65{,}536$", "$0$"], "Complete reconstruction."),
        mc("Worked examples", "Advanced composition of $100$ queries at $\\varepsilon_0=0.1$ gives about", "$5.85$ (versus $10$ for basic composition)", ["$100$", "$0.1$", "$1$"], "Growth like $\\sqrt k$."),
        mc("Worked examples", "DP-SGD with $q=256/60000$, $\\sigma=1.1$, $T=10{,}000$ has $\\varepsilon\\approx$", "$2.5$ (at $\\delta=10^{-5}$)", ["$8000$", "$0.01$", "$100$"], "Rényi accountant with subsampling.", true),
        mc("Theory and proofs", "The reconstruction threshold is noise of order", "$\\sqrt n$ for $n$ protected bits", ["$1$", "$n$", "$\\log n$"], "Natural fluctuation of subset sums."),
        mc("Theory and proofs", "Rényi DP is convenient because it", "composes additively and converts to $(\\varepsilon,\\delta)$-DP", ["needs no noise", "is exact for any data", "ignores $\\delta$"], "$\\varepsilon=\\varepsilon_\\alpha+\\frac{\\ln(1/\\delta)}{\\alpha-1}$."),
        mc("Theory and proofs", "Under $\\varepsilon=1$ DP the accuracy of any membership inference test is at most", "about $0.73$", ["$0.5$", "$1.0$", "$0.99$"], "$\\frac{e}{1+e}$.", true),
        mc("Common mistakes", "Removing names from a data set", "does not make it private against reconstruction or linkage", ["makes it private", "is differential privacy", "prevents all attacks"], "Auxiliary data re-identify."),
        mc("Common mistakes", "Reporting $\\varepsilon$ without the privacy unit and $\\delta$ is", "incomplete: the guarantee is not interpretable", ["standard practice", "sufficient", "required"], "Record-level versus user-level."),
        mc("Common mistakes", "Choosing DP-SGD hyperparameters by looking at the private data", "consumes privacy budget that must be accounted for", ["is free", "is required", "improves privacy"], "Hyperparameter selection leaks.", true),
        mc("Quick reference", "The noise-to-signal ratio in DP-SGD is about", "$\\sigma\\sqrt d/B$", ["$B/\\sigma$", "$d$", "$1/\\sqrt B$ only"], "Large batches help, large models hurt."),
        mc("Quick reference", "Local DP differs from central DP in that", "each user randomizes data before sending it", ["a server adds noise", "no noise is used", "it is not private"], "No trusted curator."),
      ],
    },
    {
      id: "online-learning-regret-hedge-online-gradient-descent-bandits",
      subject: "Computer Science",
      stage: "Research",
      review: RESEARCH_NOTE,
      title: "Online Learning: Regret, Hedge, Online Gradient Descent and Bandits",
      keywords: ["online learning and regret minimization", "hedge multiplicative weights algorithm", "follow the leader and why it fails", "online gradient descent and online convex optimization", "multi armed bandits exp3 adversarial regret", "weighted majority and mistake bounds", "online to batch conversion", "no regret dynamics and convergence to equilibrium", "learning from expert advice", "what is regret in online learning", "hedge algorithm", "hedge", "regret minimization"],
      intro: [
        "In the **batch** setting of statistical learning the data are drawn once from a fixed distribution and the learner trains and is tested. In **online learning** the learner faces a **sequence** of rounds. In each round $t$ it makes a prediction or chooses an action, then **observes the loss** and updates. There is no assumption that the data are random: the sequence may be chosen by an **adversary** who knows the learner's algorithm. Nothing can guarantee a low loss in absolute terms, so performance is measured against a comparison class, by the **regret**: the learner's total loss minus the total loss of the **best fixed strategy in hindsight**, $R_T=\\sum_{t=1}^TL_t-\\min_{u}\\sum_{t=1}^T\\ell_t(u)$.",
        "A learner has **no regret** if $R_T=o(T)$: its average loss approaches that of the best fixed action in hindsight, **whatever the sequence**. The central results show this is achievable with regret $O(\\sqrt T)$ for a broad family of problems: **prediction with expert advice** ($\\sqrt{T\\ln N}$ for $N$ experts, by the Hedge or multiplicative-weights algorithm), **online convex optimization** ($O(GD\\sqrt T)$ for gradient descent) and **bandit** problems ($O(\\sqrt{TK\\ln K})$ for $K$ actions when only the chosen action's loss is observed). These algorithms are simple, need no distributional assumptions and are the basis of many practical systems (online advertising, recommendation, routing, adaptive optimization).",
        "The theory is also a unifying tool. **Online-to-batch conversion** turns an online learner into a statistical learner with excess risk $\\frac{R_T}T$ when data are i.i.d.; **boosting** (AdaBoost) is multiplicative weights over the training examples; and in repeated **games** the average play of no-regret learners converges to a (coarse correlated or minimax) equilibrium, connecting learning to game theory, the topic of a later field of this level.",
      ],
      key: [
        "**Regret:** $R_T=\\sum_tL_t-\\min_{u\\in\\mathcal U}\\sum_t\\ell_t(u)$; **no regret** means $R_T/T\\to0$ against any (adaptive) adversary.",
        "**Follow the Leader (FTL):** play the action with the smallest cumulative loss so far. It can have **linear** regret: on a sequence whose leader flips each round the learner is always one step behind; **regularization** (Follow the Regularized Leader) or **randomization** fixes this.",
        "**Hedge / multiplicative weights:** keep weights $w_i\\propto e^{-\\eta L_i}$ over $N$ experts ($L_i$ = cumulative loss); play the normalized weights. With $\\eta=\\sqrt{\\frac{8\\ln N}T}$ and losses in $[0,1]$: $R_T\\leq\\sqrt{\\frac{T\\ln N}2}$. The $\\sqrt{T\\ln N}$ rate is optimal.",
        "**Weighted majority (mistake bound):** if the best of $N$ experts makes $m^*$ mistakes, halving the weight of every wrong expert gives at most $2.41(m^*+\\ln N)$ mistakes ($\\log_2N$ for the **halving algorithm** when a perfect expert exists).",
        "**Online convex optimization (OCO):** choose $x_t$ in a convex set of diameter $D$, then see a convex loss $f_t$ with gradient norm $\\leq G$; **online gradient descent** $x_{t+1}=\\Pi(x_t-\\eta g_t)$, $\\eta=\\frac D{G\\sqrt T}$ gives $R_T\\leq GD\\sqrt T$; for strongly convex losses the regret is $O(\\log T)$.",
        "**Bandit feedback:** only the loss of the chosen action is revealed. **EXP3** (Hedge with importance-weighted loss estimates $\\hat\\ell_{t,i}=\\ell_{t,i}/p_{t,i}$ for the chosen arm) has regret $O(\\sqrt{TK\\ln K})$ against an adversary; **UCB** and **Thompson sampling** achieve $O(\\sqrt{KT})$ or $O(K\\ln T)$ for stochastic rewards.",
        "**Online-to-batch:** if the losses are i.i.d. samples, the average (or a random) iterate $\\bar x=\\frac1T\\sum x_t$ has expected excess risk at most $\\frac{R_T}T$.",
      ],
      theory: [
        "**Why randomization or regularization is necessary.** A deterministic algorithm can be forced to lose every round: the adversary, knowing the algorithm, makes the chosen action's loss $1$ and all others $0$. The learner's cumulative loss is $T$ while the best expert loses at most $\\frac TN$, so **no** deterministic algorithm has sublinear regret in the full-information experts setting. Hedge **randomizes** (plays a distribution over experts), and an adversary that cannot see the realized random choice (an oblivious adversary, or one that sees only past rounds) cannot punish it. For convex problems Follow the Regularized Leader adds a strongly convex regularizer, which makes the iterates **stable** (they move slowly), the key property behind sublinear regret.",
        "**The potential-function proof for Hedge.** Let $W_t=\\sum_ie^{-\\eta L_{t,i}}$ be the total weight. Each round multiplies $W$ by $\\sum_ip_{t,i}e^{-\\eta\\ell_{t,i}}\\leq e^{-\\eta\\langle p_t,\\ell_t\\rangle+\\eta^2/8}$ (Hoeffding's lemma for losses in $[0,1]$). Telescoping: $\\ln\\frac{W_T}{W_0}\\leq-\\eta\\sum_t\\langle p_t,\\ell_t\\rangle+\\frac{\\eta^2T}8$. On the other hand $W_T\\geq e^{-\\eta L_T^*}$ for the best expert, and $W_0=N$, so $-\\eta L^*_T-\\ln N\\leq-\\eta L_T^{\\text{alg}}+\\frac{\\eta^2T}8$. Rearranging, $R_T\\leq\\frac{\\ln N}\\eta+\\frac{\\eta T}8$, minimized by $\\eta=\\sqrt{\\frac{8\\ln N}T}$ at $R_T\\leq\\sqrt{\\frac{T\\ln N}2}$.",
        "**Online gradient descent and the role of convexity.** For convex losses $f_t(x_t)-f_t(u)\\leq\\langle g_t,x_t-u\\rangle$, so the regret against a fixed $u$ is bounded by a **linear** regret, and the potential $\\frac12\\|x_t-u\\|^2$ decreases by $\\eta\\langle g_t,x_t-u\\rangle-\\frac{\\eta^2}2\\|g_t\\|^2$ per step. Summing: $R_T\\leq\\frac{\\|x_1-u\\|^2}{2\\eta}+\\frac{\\eta}2\\sum\\|g_t\\|^2\\leq\\frac{D^2}{2\\eta}+\\frac{\\eta TG^2}2$, which equals $GD\\sqrt T$ at $\\eta=\\frac D{G\\sqrt T}$. The same argument works for any convex loss, including non-smooth ones, which is why OCO is so general; it also shows why decaying step sizes $\\eta_t\\propto\\frac1{\\sqrt t}$ are standard for stochastic gradient methods.",
        "**Bandits: exploration costs.** With only partial feedback the learner must **explore** to learn about arms whose losses it does not see. EXP3 mixes uniform exploration into the Hedge distribution and divides observed losses by the probability of choosing the arm (making them **unbiased estimates** of the full loss vector, at the price of higher variance $\\frac1{p_{t,i}}$). The regret $O(\\sqrt{TK\\ln K})$ is optimal up to the $\\sqrt{\\ln K}$ factor (the lower bound is $\\Omega(\\sqrt{TK})$). In stochastic settings with a gap $\\Delta$ between the best and other arms, adaptive algorithms (UCB, Thompson sampling) achieve logarithmic regret $O(\\frac{K\\ln T}\\Delta)$.",
      ],
      proofs: [
        "**Hedge, simulated.** $N=10$ experts, $T=2000$ rounds; expert $4$ has a loss probability of $0.4$ per round, the other nine $0.5$ (Bernoulli losses). With $\\eta=\\sqrt{8\\ln10/2000}=0.096$ the theoretical bound is $\\sqrt{\\frac{2000\\ln10}{2}}=48.0$. Averaged over $10$ runs the regret was $28.3$: well within the bound, because the stochastic losses are easier than the worst case (the best expert is $200$ losses better than the others over $2000$ rounds, so Hedge concentrates on it after a few hundred rounds). For $N=100$, $T=10^4$ the bound is $\\sqrt{10^4\\ln100/2}=151.7$ with $\\eta=0.0607$: average regret per round $0.015$.",
        "**Follow the Leader fails.** Two experts, losses: round $1$: $(0.5,0)$; then alternating $(0,1),(1,0),(0,1),\\ldots$. After round $1$ expert $2$ leads, so FTL plays it in round $2$ and loses $1$; after that the leader switches every round and FTL always plays the expert that is about to lose $1$. Over $T=1000$ rounds FTL loses $999.5$ while each expert loses about $500$: regret $\\approx T/2=500$, **linear** in $T$. Hedge on the same sequence keeps its weights nearly equal and loses about $\\frac T2$ as well, matching the best expert up to $O(\\sqrt T)$.",
        "**Mistake bounds.** With $N=1000$ experts, if a perfect expert exists, the halving algorithm (predict the majority of the experts consistent so far) makes at most $\\log_2N=9.97$, i.e. $9$ mistakes: each mistake eliminates at least half of the remaining experts. If the best expert makes $m^*=10$ mistakes, weighted majority (halving weights of wrong experts) makes at most $2.41(m^*+\\ln N)=2.41(10+6.9)=40.8$ mistakes: a constant factor of $2.4$ in the best expert's mistakes plus a $\\ln N$ cost for not knowing which expert is best.",
        "**Online gradient descent bound.** Losses $f_t(x)=\\|x-z_t\\|$ on the unit ball (diameter $D=2$, gradient norm $G=1$), $T=10^4$: with $\\eta=\\frac D{G\\sqrt T}=0.02$ the regret is at most $GD\\sqrt T=200$, i.e. $0.02$ per round, shrinking like $\\frac1{\\sqrt T}$. Quadrupling the horizon halves the per-round regret. For $\\lambda$-strongly convex losses the bound drops to $\\frac{G^2}{2\\lambda}(1+\\ln T)$: about $\\frac{1}{2\\lambda}\\cdot10.2$ for $T=10^4$, far smaller than $200$ when $\\lambda$ is not tiny.",
        "**EXP3 numbers.** $K=10$ arms, $T=10^4$ rounds: the bound $2\\sqrt{TK\\ln K}=2\\sqrt{10^4\\cdot10\\cdot2.303}=960$, i.e. $0.096$ per round: about $9$ times the full-information expert bound for $N=10$ ($\\approx107$ for $N=10,T=10^4$) because only the played arm's loss is observed. The importance-weighted estimate $\\hat\\ell_i=\\ell_i/p_i$ is unbiased: $\\mathbb E[\\hat\\ell_i]=p_i\\cdot\\frac{\\ell_i}{p_i}=\\ell_i$, but for an arm with $p_i=0.01$ a loss of $1$ is recorded as $100$, so the variance is large and the exploration mixture keeps $p_i$ from falling too low.",
        "**Online-to-batch conversion.** A learner with regret $R_T=200$ over $T=10^4$ i.i.d. rounds yields, by averaging its iterates, a hypothesis with expected excess risk at most $\\frac{200}{10^4}=0.02$; Hedge with $R_T=151.7$ gives $0.015$ relative to the best expert. This is how SGD-type guarantees for stochastic problems follow from adversarial regret bounds: a no-regret learner is automatically a good statistical learner on i.i.d. data (the averaging argument uses Jensen and the martingale structure of the losses).",
      ],
      example: [
        "**Online advertising and recommendation.** Systems choose which ad or item to show, observe only a click or no click for the shown item (bandit feedback), and must balance exploration and exploitation; contextual bandits (LinUCB, Thompson sampling) personalize the choice.",
        "**Adaptive optimizers.** AdaGrad, RMSProp and Adam descend from online learning: AdaGrad's per-coordinate step sizes come from regret analysis of online gradient descent with data-dependent regularization.",
        "**Routing, portfolios and games.** Hedge-style algorithms allocate traffic or wealth across options with guarantees against adversarial changes; in games, players running no-regret algorithms have average play converging to equilibrium (minimax value in zero-sum games, coarse correlated equilibrium in general games) at rate $\\frac{R_T}T$.",
      ],
      mistakes: [
        "Using Follow-the-Leader on adversarial sequences (it can have linear regret) instead of a regularized or randomized algorithm.",
        "Choosing the learning rate without knowing $T$ and $G$: tune $\\eta$ or use anytime schedules $\\eta_t\\propto\\frac1{\\sqrt t}$ and adaptive methods.",
        "Reading low regret as low loss: regret is relative to the best fixed action, which may itself be poor.",
        "Applying full-information bounds to bandit problems, where regret is larger by a factor of about $\\sqrt{K/\\ln N}$.",
        "Assuming a stochastic-case algorithm (UCB) is robust to adversarial changes in the environment.",
      ],
      formulas: [
        "$R_T=\\sum_t\\ell_t(x_t)-\\min_u\\sum_t\\ell_t(u)$",
        "Hedge: $w_{t,i}\\propto e^{-\\eta L_{t-1,i}}$; $R_T\\leq\\frac{\\ln N}\\eta+\\frac{\\eta T}8\\leq\\sqrt{\\frac{T\\ln N}2}$",
        "OGD: $x_{t+1}=\\Pi(x_t-\\eta g_t)$; $R_T\\leq\\frac{D^2}{2\\eta}+\\frac{\\eta TG^2}2\\leq GD\\sqrt T$",
        "EXP3: $\\hat\\ell_{t,i}=\\ell_{t,i}\\mathbb 1[i_t=i]/p_{t,i}$; $R_T=O(\\sqrt{TK\\ln K})$",
        "weighted majority: mistakes $\\leq2.41(m^*+\\ln N)$; halving: $\\leq\\log_2N$",
      ],
      deep: {
        intro: [
          "**Mirror descent and FTRL.** Online mirror descent generalizes gradient descent to a geometry given by a convex regularizer $\\psi$ (Bregman divergence $B_\\psi$); with the negative entropy it is Hedge, with $\\frac12\\|x\\|_2^2$ it is online gradient descent. The regret bound is $\\frac{B_\\psi(u,x_1)}\\eta+\\frac{\\eta}{2}\\sum\\|g_t\\|_*^2$, so one can adapt the geometry to the problem (sparse losses favor the entropic one), and **AdaGrad** adapts it online from the observed gradients.",
          "**Lower bounds and the minimax view.** For experts, the minimax regret is $\\Theta(\\sqrt{T\\ln N})$ (random losses make all strategies equal and the best expert wins by $\\sqrt{T\\ln N}$ by chance); for OCO it is $\\Theta(GD\\sqrt T)$; for bandits $\\Theta(\\sqrt{TK})$. Tighter, **data-dependent** bounds depend on the cumulative loss of the best expert $L^*$ ($\\sqrt{L^*\\ln N}$) or the variance of the losses, and algorithms such as AdaHedge and Squint attain them without knowing the quantities.",
          "**Games, boosting and beyond.** Playing no-regret algorithms against each other solves zero-sum games (Freund and Schapire), yields minimax theorems and proves boosting (AdaBoost reweights examples multiplicatively); **swap regret** minimization gives correlated equilibria; **adversarial bandits with switching costs**, **delayed feedback**, **non-stationary environments** (dynamic or tracking regret) and **online learning with predictions** (optimism, as in optimistic mirror descent) show $O(1)$ or $O(\\log T)$ regret in benign cases.",
        ],
        key: [
          "**Mirror descent:** Hedge = entropy, OGD = Euclidean.",
          "**Minimax rates:** $\\sqrt{T\\ln N}$ (experts), $\\sqrt{TK}$ (bandits).",
          "**Optimism and games:** faster convergence in games.",
        ],
        example: [
          "**Entropic regularizer.** Over the simplex of $N=10^6$ experts Hedge's regret scales with $\\sqrt{T\\ln N}=\\sqrt{13.8T}$, whereas Euclidean OGD would scale with the diameter $\\sqrt2$ times $G$: the entropy geometry pays only a logarithm in the number of experts.",
          "**Zero-sum game.** Two players running Hedge for $T=10^4$ rounds on rock-paper-scissors have time-averaged strategies within $\\frac{R_T}T\\approx\\frac{107}{10^4}\\approx0.01$ of equilibrium (uniform play) in value.",
          "**Data-dependent bound.** If the best expert loses only $L^*=100$ of $T=10^4$ rounds, a first-order bound $\\sqrt{L^*\\ln N}=\\sqrt{100\\cdot4.6}\\approx21$ is much smaller than $\\sqrt{T\\ln N/2}=151$.",
        ],
        mistakes: [
          "Assuming a single regularizer is best for all problems: the geometry should match the losses.",
          "Treating last-iterate convergence in games as implied by no-regret: only the average play converges in general.",
          "Applying non-stationary regret bounds with an unbounded number of switches.",
        ],
        formulas: [
          "mirror descent regret $\\leq\\frac{B_\\psi(u,x_1)}\\eta+\\frac\\eta2\\sum\\|g_t\\|_*^2$",
          "first-order expert bound $O(\\sqrt{L^*\\ln N})$",
          "game value error $\\leq R_T/T$ for the average strategies",
        ],
      },
      quiz: [
        mc("Basics", "Regret measures", "the learner's loss minus the loss of the best fixed action in hindsight", ["the total loss only", "the training error", "the number of rounds"], "Relative performance."),
        mc("Basics", "A no-regret algorithm has regret that is", "sublinear in $T$ (average regret tends to zero)", ["linear in $T$", "exponential", "constant"], "$R_T=o(T)$."),
        mc("Key ideas", "Hedge weights each expert in proportion to", "$e^{-\\eta\\times\\text{cumulative loss}}$", ["its last loss only", "$1/N$", "its name"], "Multiplicative weights."),
        mc("Key ideas", "Follow the Leader can fail because", "the leader may switch every round, giving linear regret", ["it uses too much memory", "it is random", "it ignores losses"], "The adversary alternates."),
        mc("Worked examples", "For $N=10$, $T=2000$ the Hedge regret bound is about", "$48$", ["$2000$", "$0.5$", "$10$"], "$\\sqrt{T\\ln N/2}$."),
        mc("Worked examples", "In the FTL example the regret over $T=1000$ rounds is about", "$500$ (linear in $T$)", ["$5$", "$30$", "$0$"], "FTL loses $999.5$; each expert $500$."),
        mc("Worked examples", "Online gradient descent with $G=1$, $D=2$, $T=10^4$ has regret at most", "$200$", ["$20$", "$2\\times10^4$", "$2$"], "$GD\\sqrt T$.", true),
        mc("Theory and proofs", "The Hedge proof tracks the potential", "the total weight $W_t=\\sum_ie^{-\\eta L_{t,i}}$", ["the number of mistakes", "the step size only", "the loss variance"], "Telescoping the log-weight."),
        mc("Theory and proofs", "A deterministic algorithm cannot have sublinear regret in the experts setting because", "an adversary can make its chosen expert lose every round", ["it is too slow", "it needs random bits", "experts are random"], "Randomization is essential."),
        mc("Theory and proofs", "EXP3 divides observed losses by the probability of the chosen arm to", "make unbiased estimates of the loss vector", ["reduce the regret to zero", "speed up the algorithm", "remove exploration"], "At the price of variance.", true),
        mc("Common mistakes", "Low regret means", "performance close to the best fixed action, which may itself be poor", ["low absolute loss", "no mistakes", "optimal in all cases"], "Relative guarantee."),
        mc("Common mistakes", "Bandit regret compared with full-information regret is typically", "larger (about $\\sqrt{K}$ factor versus $\\sqrt{\\ln N}$)", ["smaller", "the same", "zero"], "Less information."),
        mc("Common mistakes", "Setting the learning rate requires", "knowing or adapting to $T$ and the loss scale", ["nothing", "only the data size", "no tuning"], "Use $\\eta_t\\propto1/\\sqrt t$ or adaptive methods.", true),
        mc("Quick reference", "Online-to-batch conversion gives excess risk at most", "$R_T/T$ for the averaged iterate (i.i.d. data)", ["$R_T$", "$T R_T$", "$1/R_T$"], "Regret per round."),
        mc("Quick reference", "No-regret learners in a zero-sum game have average play that", "converges to the minimax equilibrium", ["cycles forever with large error", "diverges", "equals the first move"], "At rate $R_T/T$."),
      ],
    },
    {
      id: "fairness-in-machine-learning-definitions-impossibility-mitigation",
      subject: "Computer Science",
      stage: "Research",
      review: RESEARCH_NOTE,
      title: "Fairness in Machine Learning: Definitions, Impossibility Results and Mitigation",
      keywords: ["fairness in machine learning definitions", "demographic parity equalized odds and equal opportunity", "calibration within groups and the fairness impossibility theorem", "chouldechova identity and kleinberg impossibility", "compas recidivism debate", "individual fairness and lipschitz condition", "bias mitigation preprocessing inprocessing postprocessing", "counterfactual fairness and causal fairness", "group specific thresholds to equalize error rates", "fairness accuracy tradeoff", "how do we measure whether an algorithm is fair", "algorithmic fairness", "bias in machine learning", "algorithmic bias"],
      intro: [
        "Machine learning systems now help decide who gets a loan, a job interview, bail, medical attention or a ranked search result. Trained on historical data, they can **reproduce or amplify** past discrimination: a hiring model trained on past decisions learns the biases of past recruiters; a face-recognition system trained mostly on light-skinned faces errs more on dark-skinned faces; a risk score may be accurate on average but wrong in different ways for different groups. **Fairness in machine learning** is the study of how to define, measure and enforce fairness requirements for algorithmic decisions.",
        "The central difficulty is that **fairness has many reasonable mathematical definitions, and they conflict**. Some compare outcomes across groups (**demographic parity**: equal positive rates), some compare error rates (**equalized odds**, **equal opportunity**), some require scores to mean the same thing for everyone (**calibration**), and some require similar individuals to be treated alike (**individual fairness**) or the decision to be unchanged in a counterfactual world with a different protected attribute (**causal fairness**). A landmark result (Chouldechova 2017; Kleinberg, Mullainathan and Raghavan 2016) shows that when base rates differ between groups, a **non-perfect** classifier cannot satisfy calibration and equal error rates at the same time: some fairness criteria **must** be sacrificed, and which is the right one depends on the context, not on mathematics.",
        "Fairness research therefore combines technical tools (metrics, constraints, algorithms that trade off accuracy and fairness), causal reasoning about where bias enters (data collection, labels, features, feedback loops) and an understanding of law and ethics (anti-discrimination law, disparate impact, due process). The aim is not a single \"fair\" algorithm but transparent, context-appropriate choices and audits.",
      ],
      key: [
        "**Protected attribute $A$** (such as race or sex), features $X$, label $Y$, prediction $\\hat Y$ or score $S$.",
        "**Demographic (statistical) parity:** $\\Pr[\\hat Y=1\\mid A=a]$ equal for all groups; the legal **four-fifths rule** flags disparate impact when the ratio of selection rates falls below $0.8$.",
        "**Equalized odds:** $\\Pr[\\hat Y=1\\mid Y=y,A=a]$ equal across groups for $y=0,1$ (equal **FPR** and **TPR**); **equal opportunity** requires only equal **TPR** (among the qualified).",
        "**Predictive parity / calibration within groups:** $\\Pr[Y=1\\mid\\hat Y=1,A=a]$ (the PPV) equal across groups; a score is **calibrated** if $\\Pr[Y=1\\mid S=s,A=a]=s$ for every group.",
        "**Individual fairness (Dwork et al.):** similar individuals receive similar outcomes: $|f(x)-f(x')|\\leq d(x,x')$ for a task-specific similarity metric $d$.",
        "**Counterfactual fairness:** the prediction would be the same in a causal model where the individual's protected attribute were different (with its causal descendants adjusted).",
        "**Impossibility:** if base rates $p_a=\\Pr[Y=1|A=a]$ differ and the classifier is imperfect, calibration (equal PPV) and equal FPR and FNR cannot all hold; the **Chouldechova identity** is $\\text{FPR}=\\frac p{1-p}\\cdot\\frac{1-\\text{PPV}}{\\text{PPV}}\\cdot(1-\\text{FNR})$.",
        "**Mitigation:** **pre-processing** (reweigh or transform data), **in-processing** (add fairness constraints or penalties to training), **post-processing** (group-specific thresholds or randomization on the scores).",
      ],
      theory: [
        "**Why there is no single fairness criterion.** The criteria correspond to different moral ideas. Demographic parity treats equal **outcomes** as the goal (appropriate when differences in the data are the result of past injustice and the decision should not reflect them); equalized odds asks that the classifier be equally **accurate** for qualified and unqualified people of every group; calibration says that a score of $0.7$ should **mean the same risk** for everyone, which matters when decision-makers interpret scores; individual fairness stresses treating like cases alike, but requires a similarity metric that is itself contested. Different stakeholders (decision-makers, subjects, the public) emphasize different ones, and legal doctrine (disparate treatment versus disparate impact) adds further distinctions.",
        "**The impossibility theorem.** Suppose two groups have different base rates $p_A\\neq p_B$. Calibration within groups says PPV is the same in both; equal opportunity says the FNR is the same. The identity $\\text{FPR}=\\frac p{1-p}\\frac{1-\\text{PPV}}{\\text{PPV}}(1-\\text{FNR})$ then forces **different FPRs** because the factor $\\frac p{1-p}$ differs between groups. Only a **perfect** classifier (PPV $=1$, FNR $=0$, so FPR $=0$) or **equal base rates** escape. Kleinberg et al. proved the analogous statement for continuous risk scores: calibration plus balance for the positive and negative classes holds only in those trivial cases. The theorem says nothing about which criterion to prefer; it says one **cannot have all**.",
        "**Where bias comes from, and why \"remove the protected attribute\" fails.** Bias enters through **historical bias** in the world, **sampling bias** (some groups are underrepresented in the data), **measurement and label bias** (the label is a proxy: arrests instead of crimes, past hiring decisions instead of job performance), **proxy variables** (zip code correlates with race, so a model without race can still discriminate: \"fairness through unawareness\" fails) and **feedback loops** (predictive policing sends officers to places that are then over-observed). Technical fixes act on one stage; understanding the data-generating process and the use of the system is essential, and in many cases the right response is not a different classifier but a different decision process.",
        "**Mitigation and its costs.** Post-processing with **group-specific thresholds** can equalize TPRs or FPRs exactly (Hardt, Price and Srebro) with the smallest loss in accuracy among equalized-odds classifiers derived from a given score, but treating groups differently raises legal and ethical objections (disparate treatment). In-processing methods add constraints or adversarial penalties so that the predictor carries little information about the protected attribute; pre-processing reweighs or repairs data. Enforcing a criterion typically costs some overall accuracy, and the **Pareto frontier** between accuracy and each criterion is itself informative. Beyond binary classification, fairness for **ranking** (exposure across groups), **recommendation** (two-sided markets), **generative models** (stereotypes in outputs) and **language models** (bias in embeddings and responses) require their own definitions and tests.",
      ],
      proofs: [
        "**Equal error rates with unequal base rates.** Let scores be $S\\sim\\mathcal N(1,1)$ for qualified individuals and $\\mathcal N(0,1)$ for unqualified ones, in **both** groups, and classify positive when $S>0.5$. Both groups then have the same TPR $=1-\\Phi(-0.5)=0.691$ and the same FPR $=1-\\Phi(0.5)=0.309$: **equalized odds holds**. But with base rates $p_A=0.3$ and $p_B=0.5$ the other quantities differ: $\\text{PPV}_A=\\frac{0.3\\cdot0.691}{0.3\\cdot0.691+0.7\\cdot0.309}=0.490$ and $\\text{PPV}_B=\\frac{0.5\\cdot0.691}{0.5\\cdot0.691+0.5\\cdot0.309}=0.691$; the selection rates are $0.423$ and $0.500$. So predictive parity and demographic parity fail even though the classifier treats qualified and unqualified people identically in both groups. The ratio of selection rates is $0.423/0.500=0.85\\geq0.8$, so the four-fifths rule would not flag it.",
        "**The Chouldechova identity in numbers.** Suppose a risk tool has the same PPV $=0.7$ and the same FNR $=0.2$ for two groups (predictive parity and equal opportunity both hold) with base rates $0.3$ and $0.5$. Then $\\text{FPR}_A=\\frac{0.3}{0.7}\\cdot\\frac{0.3}{0.7}\\cdot0.8=0.147$ and $\\text{FPR}_B=\\frac{0.5}{0.5}\\cdot\\frac{0.3}{0.7}\\cdot0.8=0.343$: unqualified members of group $B$ are flagged $2.3$ times as often. Equalizing the FPRs would then require unequal PPVs or FNRs. This is the structure of the COMPAS recidivism debate: the tool was roughly equally predictive (PPV) across racial groups, while its false positive rates differed substantially (reported near $45\\%$ for Black defendants and $23\\%$ for white defendants), and both sides were right about different criteria.",
        "**Post-processing by thresholds.** Suppose group $A$'s qualified scores are $\\mathcal N(1,1)$ and group $B$'s are $\\mathcal N(0.6,1)$ (the score is less informative for group $B$), unqualified $\\mathcal N(0,1)$ in both, base rate $0.5$ in $B$. With a common threshold $0.5$, $\\text{TPR}_A=0.691$ but $\\text{TPR}_B=1-\\Phi(-0.1)=0.540$: qualified members of $B$ are missed more often. Lowering $B$'s threshold to $0.1$ gives $\\text{TPR}_B=1-\\Phi(-0.5)=0.691$ (**equal opportunity**), at the cost of $\\text{FPR}_B=1-\\Phi(0.1)=0.460$ versus $\\text{FPR}_A=0.309$. The accuracy in group $B$ is $0.616$ at both thresholds (and at most $0.618$ at the best one, $0.3$): equalizing TPR cost almost no accuracy here but shifted errors to false positives.",
        "**The disparate impact calculation.** A hiring model selects $30\\%$ of group $B$ applicants and $50\\%$ of group $A$ applicants. The ratio of selection rates is $\\frac{0.30}{0.50}=0.6<0.8$: the four-fifths rule flags **adverse impact**, and the employer would need to show that the criteria are job-related and necessary. Note that the rule is a screening heuristic, not a definition of discrimination: a ratio above $0.8$ does not prove fairness (as in the first example, where an equalized-odds classifier still has $0.85$).",
        "**Individual fairness as a Lipschitz condition.** A score $f$ is individually fair if $|f(x)-f(x')|\\leq d(x,x')$. If two applicants differ only in zip code, and the metric says they are at distance $0.05$ (a small distance for equally qualified people), then their scores must differ by at most $0.05$: a model that gives $0.8$ and $0.5$ violates it ($0.3>0.05$). The approach needs a defensible metric (fairness depends on **who counts as similar**), and can be enforced by constrained optimization or by learning a fair representation in which the metric is trivial.",
        "**A feedback loop.** Suppose two neighborhoods have equal true crime rates but police are sent where past arrests were recorded: if neighborhood $1$ has $60\\%$ of recorded arrests, it gets $60\\%$ of the patrols and hence about $60\\%$ of new recorded arrests. The record keeps confirming the allocation and its initial bias is never corrected (more patrols mean more recorded crime, not more crime): the system's data become a function of its own decisions, so accuracy measured against the recorded labels does not detect the unfairness (Lum and Isaac; Ensign et al.).",
      ],
      example: [
        "**Credit and lending.** US regulators evaluate lending models for disparate impact; lenders use less discriminatory alternative models and search over models that meet the business need with smaller disparities.",
        "**Face recognition and medicine.** The Gender Shades audit found error rates up to $34\\%$ for dark-skinned women against under $1\\%$ for light-skinned men in commercial systems; a widely used healthcare risk algorithm underestimated Black patients' needs because it used cost as a proxy for need.",
        "**Language and recommendation.** Word embeddings associate occupations with gender stereotypes; ranking systems allocate exposure across creators or job seekers; generative models are audited with benchmark prompts for stereotypes and harms.",
      ],
      mistakes: [
        "Assuming that removing the protected attribute makes a model fair: proxies reconstruct it.",
        "Treating one fairness metric as the definition of fairness: the choice is value-laden and context-dependent.",
        "Auditing only overall accuracy, which can hide large differences between groups (and between intersections of attributes).",
        "Using biased labels (arrests, past decisions) as ground truth and then calling the model accurate.",
        "Ignoring the deployment: a fair classifier can have unfair effects when decision makers or feedback loops change how it is used.",
      ],
      formulas: [
        "demographic parity: $\\Pr[\\hat Y=1|A=a]=\\Pr[\\hat Y=1|A=b]$",
        "equalized odds: $\\Pr[\\hat Y=1|Y=y,A=a]$ equal for $y\\in\\{0,1\\}$",
        "Chouldechova: $\\text{FPR}=\\frac p{1-p}\\cdot\\frac{1-\\text{PPV}}{\\text{PPV}}\\cdot(1-\\text{FNR})$",
        "four-fifths rule: $\\frac{\\text{selection rate}_{\\min}}{\\text{selection rate}_{\\max}}\\geq0.8$",
        "individual fairness: $|f(x)-f(x')|\\leq d(x,x')$",
      ],
      deep: {
        intro: [
          "**Causal fairness.** In a structural causal model with the protected attribute $A$, mediators and outcome, **counterfactual fairness** asks that $\\hat Y$ be unchanged under intervention on $A$; **path-specific effects** separate legitimate pathways (qualifications) from illegitimate ones (discrimination), and **natural direct/indirect effects** quantify them. Causal approaches need a **causal graph**, which is rarely agreed upon, so conclusions depend on assumptions that must be stated and defended.",
          "**Dynamics, long-term effects and strategic behavior.** Static fairness constraints can **harm** the groups they intend to help over time (Liu et al.: delayed impact of fair lending thresholds); decisions change future data (performative prediction); individuals **game** classifiers (strategic classification) with costs differing between groups. Fair **bandits**, fair **allocation** and fair **ranking** study these settings; **multicalibration** and **multiaccuracy** ask that predictions be calibrated on every computationally identifiable subgroup, and **fairness gerrymandering** shows that fairness on a few marginal groups can hide discrimination against intersections.",
          "**Fairness, privacy, robustness and explanation.** There are formal tensions: differential privacy can hurt accuracy more for minority groups (disparate impact of noise), and **fairness auditing** needs the protected attributes that privacy norms discourage collecting; explanations (feature attributions, counterfactual explanations and **recourse**) interact with fairness because the effort required to change an outcome can differ across groups.",
        ],
        key: [
          "**Counterfactual and path-specific fairness:** depend on the causal graph.",
          "**Delayed impact and performativity:** static constraints can backfire.",
          "**Multicalibration and gerrymandering:** subgroup guarantees.",
        ],
        example: [
          "**Multicalibration.** A score calibrated overall can overpredict for one subgroup and underpredict for another so the errors cancel; requiring calibration on every subgroup in a rich family (say $10^4$ intersections) prevents it.",
          "**Delayed impact.** A lender lowers the threshold for group $B$ to equalize approval rates; borrowers near the threshold default more often, hurting their credit scores, so the intended help worsens group $B$'s long-term outcomes.",
          "**Recourse.** A rejected applicant is told to raise income by $5000$; if equivalent changes cost one group far more effort, the recourse itself is unfair.",
        ],
        mistakes: [
          "Treating a causal fairness claim as proven when the underlying graph is assumed.",
          "Evaluating fairness at one time step in a system that changes the population it affects.",
          "Applying group fairness on one attribute at a time when harms occur at intersections.",
        ],
        formulas: [
          "multicalibration: $\\mathbb E[Y-S\\mid S=s,g\\in\\mathcal G]=0$ for all $g$ in a class",
          "counterfactual fairness: $\\Pr[\\hat Y_{A\\leftarrow a}=y|X=x,A=a]=\\Pr[\\hat Y_{A\\leftarrow a'}=y|X=x,A=a]$",
          "path-specific effect: effect along a chosen subset of causal paths",
        ],
      },
      quiz: [
        mc("Basics", "Demographic parity requires that", "the positive prediction rate is the same for all groups", ["error rates are equal", "scores are calibrated", "the data are balanced"], "Equal outcome rates."),
        mc("Basics", "Equal opportunity requires equal", "true positive rates across groups", ["false positive rates only", "selection rates", "prices"], "Among the qualified."),
        mc("Key ideas", "The impossibility theorem says that with different base rates an imperfect classifier cannot", "satisfy calibration and equal error rates at once", ["be accurate", "be trained", "be calibrated at all"], "Chouldechova; Kleinberg et al."),
        mc("Key ideas", "Individual fairness asks that", "similar individuals receive similar outcomes", ["all groups receive the same outcome", "errors cancel", "no protected attribute exists"], "A Lipschitz condition."),
        mc("Worked examples", "In the first example (same score distributions, base rates $0.3$ and $0.5$) the TPR and FPR are", "equal across groups, but the PPV is not", ["different", "both zero", "both one"], "$0.49$ versus $0.69$."),
        mc("Worked examples", "With PPV $0.7$, FNR $0.2$ and base rates $0.3$ and $0.5$ the FPRs are about", "$0.147$ and $0.343$", ["equal", "$0.5$ and $0.5$", "$0$ and $1$"], "Chouldechova identity."),
        mc("Worked examples", "Lowering group $B$'s threshold from $0.5$ to $0.1$ in the example", "equalizes TPR at $0.691$ while raising $B$'s FPR to $0.460$", ["lowers all errors", "changes nothing", "makes the model perfect"], "Equal opportunity at a cost.", true),
        mc("Theory and proofs", "\"Fairness through unawareness\" fails because", "other features act as proxies for the protected attribute", ["models cannot use features", "attributes are always public", "it is illegal"], "Zip code and race."),
        mc("Theory and proofs", "Post-processing with group-specific thresholds raises concerns about", "disparate treatment", ["training speed", "memory", "overfitting"], "Different rules for groups."),
        mc("Theory and proofs", "In a predictive-policing feedback loop the recorded data", "depend on the system's own past decisions", ["are independent of decisions", "are always correct", "are random"], "Labels are not ground truth.", true),
        mc("Common mistakes", "Evaluating only overall accuracy can hide", "large differences in error rates between groups", ["nothing", "the model size", "training time"], "Disaggregate by group and intersection."),
        mc("Common mistakes", "A selection-rate ratio above $0.8$ in the four-fifths rule", "does not prove the system is fair", ["proves fairness", "proves discrimination", "is required by law always"], "It is a screening heuristic."),
        mc("Common mistakes", "Using arrest records as the label for crime", "bakes in the bias of enforcement", ["gives ground truth", "removes bias", "equalizes groups"], "Label bias.", true),
        mc("Quick reference", "The four-fifths rule flags adverse impact when the ratio of selection rates is below", "$0.8$", ["$0.5$", "$1.2$", "$0.1$"], "A legal screening rule."),
        mc("Quick reference", "Multicalibration requires calibration on", "every subgroup in a rich family, not only overall", ["the whole population only", "one attribute at a time only", "no subgroup"], "Prevents errors that cancel overall."),
      ],
    },
  );

  // ---- Generalization: double descent; PAC-Bayes bound against KL. ----
  const doubleDescent = (() => {
    const c = chart({ x: [0, 62], y: [-0.8, 2.9], pad: { l: 50, r: 16, t: 24, b: 44 } });
    const pts = [[3, 0.292], [5, 0.361], [10, 0.558], [15, 1.092], [18, 5.286], [20, 479.0], [22, 11.57], [25, 1.898], [30, 1.738], [40, 2.059], [60, 2.478]];
    const y = (v) => Math.log10(v);
    let inner = c.axes({ xlabel: "number of features p (n = 20 examples)", ylabel: "log10 of test error", origin: false, xticks: [[0], [20], [40], [60]], yticks: [[-0.5, "-0.5"], [0], [1], [2]] });
    for (let i = 0; i < pts.length - 1; i++) inner += c.line(pts[i][0], y(pts[i][1]), pts[i + 1][0], y(pts[i + 1][1]), "fg-a");
    pts.forEach(([p, v]) => { inner += c.point(p, y(v), "fg-dot", 3.5); });
    inner += c.line(20, -0.8, 20, 2.9, "fg-c", true) + c.text(21, 0.1, "p = n: interpolation threshold", label("fg-tc", "start", 10));
    inner += c.text(3, 2.5, "classical regime", label("fg-tm", "start", 11)) + c.text(35, 1.2, "overparameterized: error falls again", label("fg-tb", "start", 10));
    return c.wrap(inner, "Simulated test error of minimum-norm least squares against the number of features with 20 training examples: it rises to a huge peak at 20 features and then falls to about 2 for 25 to 60 features, a double descent curve");
  })();
  const pacBayes = (() => {
    const c = chart({ x: [0, 5], y: [0, 0.9], pad: { l: 46, r: 16, t: 24, b: 56 } });
    const bars = [["KL = 20", 0.012], ["KL = 2000", 0.100], ["KL = 100000", 0.707]];
    let inner = c.axes({ ylabel: "generalization gap bound", origin: false, yticks: [[0.25], [0.5], [0.75]] });
    bars.forEach(([name, v], i) => {
      inner += c.rect(i * 1.4 + 0.8, 0, i * 1.4 + 1.6, v, i === 2 ? "fg-fill-b" : "fg-fill-c") + c.text(i * 1.4 + 1.2, v + 0.05, String(v), label("fg-t", "middle", 12));
      inner += FG.text(c.X(i * 1.4 + 1.2), c.h - 34, name, { cls: "fg-tm", size: 11, anchor: "middle" });
    });
    inner += FG.text(c.X(2.5), c.h - 12, "PAC-Bayes, m = 10^5 examples, δ = 0.05: stay close to the prior", { cls: "fg-tc", size: 11, anchor: "middle" });
    return c.wrap(inner, "Bar chart of the PAC-Bayes generalization bound for 100000 examples: 0.012 when the posterior is 20 nats from the prior, 0.100 at 2000 nats and 0.707 at 100000 nats, which is nearly vacuous");
  })();
  FIGURES["modern-generalization-theory-pac-bayes-stability-implicit-bias-double-descent"] = [
    { section: "Key ideas", caption: "Double descent: test error peaks at the interpolation threshold, then falls.", svg: doubleDescent },
    { section: "Worked examples", caption: "PAC-Bayes: the bound is small only if the posterior stays near the prior.", svg: pacBayes },
  ];

  // ---- Differential privacy: the DP-SGD step; privacy accounting results. ----
  const dpsgd = (() => {
    const box = (x, y, w, str, cls) => rect(x, y, w, 40, cls, 6) + text(x + w / 2, y + 24, str, label("fg-t", "middle", 11));
    let inner = text(240, 16, "one step of DP-SGD", label("fg-ta", "middle", 13));
    inner += box(10, 34, 100, "sample batch", "fg-fill-a") + box(130, 34, 100, "per-example grads", "fg-fill-a") + box(250, 34, 100, "clip to norm C", "fg-fill-b") + box(370, 34, 100, "sum the clipped", "fg-fill-b");
    inner += arrow(110, 54, 128, 54, "fg-ink") + arrow(230, 54, 248, 54, "fg-ink") + arrow(350, 54, 368, 54, "fg-ink");
    inner += box(60, 110, 150, "add noise N(0, σ²C²)", "fg-fill-c") + box(230, 110, 130, "gradient step", "fg-fill-c") + box(380, 110, 90, "accountant", "fg-fill-d");
    inner += arrow(420, 76, 150, 108, "fg-ink") + arrow(212, 130, 228, 130, "fg-ink") + arrow(362, 130, 378, 130, "fg-ink");
    inner += text(240, 178, "sampling rate q = 256/60000, noise multiplier σ = 1.1", label("fg-t", "middle", 11));
    inner += text(240, 198, "10,000 steps (about 43 epochs): ε = 2.53 at δ = 1e-5", label("fg-tc", "middle", 12));
    inner += text(240, 218, "clipping bounds each person's influence; noise hides it", label("fg-tm", "middle", 11));
    return FG.svg(inner, "One step of differentially private stochastic gradient descent: sample a batch, compute per-example gradients, clip each to norm C, sum them, add Gaussian noise, take a step and update the privacy accountant; with the example settings the privacy cost after 10000 steps is epsilon 2.53", { w: 480, h: 230 });
  })();
  const accounting = (() => {
    const c = chart({ x: [0, 5], y: [0, 5.8], pad: { l: 46, r: 16, t: 24, b: 64 } });
    const bars = [["σ=0.8\n10k steps", 4.85], ["σ=1.1\n10k steps", 2.53], ["σ=1.1\n2.3k steps", 1.41], ["σ=2.0\n10k steps", 1.13]];
    let inner = c.axes({ ylabel: "ε at δ = 1e-5", origin: false, yticks: [[1], [2], [3], [4], [5]] });
    bars.forEach(([name, v], i) => {
      inner += c.rect(i + 0.65, 0, i + 1.35, v, "fg-fill-a") + c.text(i + 1, v + 0.3, String(v), label("fg-t", "middle", 12));
      const [a, b] = name.split("\n");
      inner += FG.text(c.X(i + 1), c.h - 40, a, { cls: "fg-tm", size: 11, anchor: "middle" }) + FG.text(c.X(i + 1), c.h - 26, b, { cls: "fg-tm", size: 10, anchor: "middle" });
    });
    inner += FG.text(c.X(2.5), c.h - 8, "Rényi accountant with subsampling; without it the same run gives ε ≈ 8300", { cls: "fg-tc", size: 10, anchor: "middle" });
    return c.wrap(inner, "Bar chart of the privacy cost epsilon of DP-SGD with sampling rate 256 over 60000: 4.85 for noise multiplier 0.8 and 10000 steps, 2.53 for 1.1 and 10000 steps, 1.41 for 1.1 and 2343 steps and 1.13 for 2.0 and 10000 steps");
  })();
  FIGURES["differential-privacy-in-practice-dp-sgd-accounting-reconstruction-attacks"] = [
    { section: "Key ideas", caption: "DP-SGD clips each example's gradient, adds noise and tracks the privacy cost.", svg: dpsgd },
    { section: "Worked examples", caption: "More noise or fewer steps buy privacy; subsampling makes the accounting tight.", svg: accounting },
  ];

  // ---- Online learning: regret growth; summary of bounds. ----
  const regret = (() => {
    const c = chart({ x: [0, 10000], y: [0, 5200], pad: { l: 54, r: 16, t: 24, b: 40 } });
    let inner = c.axes({ xlabel: "rounds T", ylabel: "regret", origin: false, xticks: [[0], [2500], [5000], [7500], [10000]], yticks: [[1000], [2000], [3000], [4000], [5000]] });
    inner += c.line(0, 0, 10000, 5000, "fg-b");
    for (let t = 0; t < 10000; t += 200) inner += c.line(t, 2 * Math.sqrt(t * 10 * Math.log(10)), t + 200, 2 * Math.sqrt((t + 200) * 10 * Math.log(10)), "fg-d") + c.line(t, Math.sqrt(t * Math.log(10) / 2), t + 200, Math.sqrt((t + 200) * Math.log(10) / 2), "fg-a");
    inner += c.text(6500, 4300, "FTL on an alternating sequence: T/2", label("fg-tb", "end", 11)) + c.text(9900, 1500, "EXP3, K = 10: 2√(TK ln K)", label("fg-td", "end", 11)) + c.text(9900, 400, "Hedge, N = 10: √(T ln N / 2)", label("fg-ta", "end", 11));
    return c.wrap(inner, "Chart of regret against the number of rounds: follow-the-leader has linear regret T over 2 on an adversarial sequence, EXP3 with 10 arms grows like the square root and reaches about 960 at 10000 rounds, and Hedge with 10 experts reaches about 107, both sublinear");
  })();
  const summary = (() => {
    const rows = [["algorithm", "setting", "regret / mistakes"], ["Hedge (N = 10, T = 2000)", "experts", "bound 48 (sim 28.3)"], ["Hedge (N = 100, T = 10^4)", "experts", "bound 151.7"], ["online gradient descent", "G = 1, D = 2, T = 10^4", "bound 200"], ["EXP3 (K = 10, T = 10^4)", "bandit feedback", "bound 960"], ["halving, 1000 experts", "perfect expert exists", "≤ 9 mistakes"], ["weighted majority", "best expert m* = 10", "≤ 40.8 mistakes"]];
    let inner = "";
    rows.forEach((r, i) => {
      const y = 8 + i * 30;
      inner += rect(10, y, 460, 26, i === 0 ? "fg-fill-d" : i % 2 ? "fg-fill-a" : "fg-box", 4);
      r.forEach((v, j) => { inner += text([18, 190, 330][j], y + 18, v, label(i === 0 ? "fg-ta" : "fg-t", "start", 10)); });
    });
    return FG.svg(inner, "A table of the worked online learning bounds: Hedge with ten experts has a bound of 48 and simulated regret 28.3, Hedge with 100 experts 151.7, online gradient descent 200, EXP3 960, halving at most 9 mistakes and weighted majority at most 40.8 mistakes", { w: 480, h: 222 });
  })();
  FIGURES["online-learning-regret-hedge-online-gradient-descent-bandits"] = [
    { section: "Key ideas", caption: "Follow-the-leader can have linear regret; Hedge and EXP3 grow like the square root.", svg: regret },
    { section: "Worked examples", caption: "The regret and mistake bounds computed in the examples.", svg: summary },
  ];

  // ---- Fairness: three criteria for the example groups; thresholds. ----
  const criteria = (() => {
    const rows = [["criterion", "group A (p = 0.3)", "group B (p = 0.5)", "holds?"], ["TPR", "0.691", "0.691", "yes"], ["FPR", "0.309", "0.309", "yes"], ["PPV (precision)", "0.490", "0.691", "no"], ["selection rate", "0.423", "0.500", "no"]];
    let inner = text(240, 16, "same scores, same threshold, different base rates", label("fg-ta", "middle", 13));
    rows.forEach((r, i) => {
      const y = 28 + i * 32;
      inner += rect(10, y, 460, 28, i === 0 ? "fg-fill-d" : r[3].startsWith("yes") ? "fg-fill-c" : i === 4 || i === 3 ? "fg-fill-b" : "fg-fill-a", 4);
      r.forEach((v, j) => { inner += text([20, 150, 290, 400][j], y + 19, v, label(i === 0 ? "fg-ta" : "fg-t", "start", 11)); });
    });
    inner += text(240, 204, "equal TPR and FPR (equalized odds) but unequal PPV and selection rates (ratio 0.85)", label("fg-tc", "middle", 11));
    return FG.svg(inner, "A table for two groups with the same score distributions and base rates 0.3 and 0.5: true and false positive rates are equal at 0.691 and 0.309, but precision is 0.490 versus 0.691 and selection rates 0.423 versus 0.500", { w: 480, h: 216 });
  })();
  const thresholds = (() => {
    const c = chart({ x: [0, 4], y: [0, 0.85], pad: { l: 46, r: 16, t: 24, b: 56 } });
    const groups = [["A, t = 0.5", 0.691, 0.309], ["B, t = 0.5", 0.540, 0.309], ["B, t = 0.1", 0.691, 0.460]];
    let inner = c.axes({ ylabel: "rate", origin: false, yticks: [[0.25], [0.5], [0.75]] });
    groups.forEach(([name, tpr, fpr], i) => {
      inner += c.rect(i + 0.55, 0, i + 0.98, tpr, "fg-fill-c") + c.rect(i + 1.0, 0, i + 1.43, fpr, "fg-fill-b");
      inner += c.text(i + 0.76, tpr + 0.04, String(tpr), label("fg-t", "middle", 10)) + c.text(i + 1.21, fpr + 0.04, String(fpr), label("fg-t", "middle", 10));
      inner += FG.text(c.X(i + 1), c.h - 34, name, { cls: "fg-tm", size: 11, anchor: "middle" });
    });
    inner += c.text(3.05, 0.8, "TPR", label("fg-tc", "start", 11)) + c.text(3.05, 0.72, "FPR", label("fg-tb", "start", 11));
    inner += FG.text(c.X(2), c.h - 12, "lowering B's threshold equalizes TPR but raises B's FPR", { cls: "fg-tc", size: 10, anchor: "middle" });
    return c.wrap(inner, "Grouped bar chart of true and false positive rates: group A at threshold 0.5 has 0.691 and 0.309, group B at threshold 0.5 has 0.540 and 0.309, and group B at threshold 0.1 has 0.691 and 0.460, so the lower threshold equalizes the true positive rate and raises the false positive rate");
  })();
  FIGURES["fairness-in-machine-learning-definitions-impossibility-mitigation"] = [
    { section: "Key ideas", caption: "Equal error rates do not imply equal precision or selection rates.", svg: criteria },
    { section: "Worked examples", caption: "Group-specific thresholds can equalize TPR, shifting errors to false positives.", svg: thresholds },
  ];
})();
