// Built-in topics (Mathematics, graduate, Mathematical statistics, part 1): statistical decision theory.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "statistical-decision-theory-loss-bayes-rules-randomization-minimax-theorem-complete-classes-and-sequential-tests",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Statistical Decision Theory: Loss, Bayes Rules, Randomization, the Minimax Theorem, Complete Classes and Sequential Tests",
      keywords: ["statistical decision theory", "loss function and risk function of a decision rule", "bayes rule minimizes posterior expected loss", "posterior mean median and mode as bayes rules", "bayes test and likelihood ratio threshold", "randomized decision rule and risk set", "least favorable prior and minimax theorem", "complete class theorem and admissible rules", "sequential probability ratio test and wald", "decision problem as a game against nature", "value of information and bayes risk", "admissible and inadmissible decision rules"],
      intro: [
        "**Decision theory** treats every statistical procedure as a **decision rule** $\\delta$ that maps data $x$ to an action $a$ (an estimate, accept or reject, a treatment, a stopping decision). Nature picks a state $\\theta$; the **loss** $L(\\theta,a)$ says how bad action $a$ is when $\\theta$ is true; the **risk** $R(\\theta,\\delta)=E_\\theta[L(\\theta,\\delta(X))]$ is the expected loss, a function of $\\theta$. Estimation, testing and confidence sets are all special cases with different loss functions.",
        "A single risk number is not available because $R$ depends on the unknown $\\theta$. Two standard ways to rank rules are the **Bayes risk** $r(\\pi,\\delta)=\\int R(\\theta,\\delta)\\,d\\pi(\\theta)$ (average over a prior) and the **maximum risk** $\\sup_\\theta R(\\theta,\\delta)$ (the worst case, minimax). The **minimax theorem** of game theory connects them: the minimax rule is Bayes against a **least favorable prior**, and randomization makes the risk set convex. Complete class theorems show that good rules are essentially Bayes rules.",
        "This guide derives Bayes rules for the standard losses, proves the Bayes test is a likelihood ratio threshold, solves a small randomized minimax game exactly, explains admissibility and complete classes, and shows how Wald's sequential test saves about half the sample size compared with a fixed sample.",
      ],
      key: [
        "**Ingredients.** Parameter space $\\Theta$, action space $\\mathcal A$, loss $L(\\theta,a)\\ge0$, decision rule $\\delta:\\mathcal X\\to\\mathcal A$, risk $R(\\theta,\\delta)=E_\\theta L(\\theta,\\delta(X))$. Squared error: $R=\\operatorname{Var}_\\theta\\delta+\\text{bias}^2$; $0$-$1$ loss for testing: $R$ is the error probability.",
        "**Bayes rule.** For a prior $\\pi$, the rule minimizing $r(\\pi,\\delta)$ minimizes the **posterior expected loss** $\\int L(\\theta,a)\\,\\pi(d\\theta\\mid x)$ separately for each $x$. Squared error gives the posterior **mean**, absolute error the posterior **median**, $0$-$1$ loss the posterior **mode**. For a $\\mathrm{Beta}(3,2)$ posterior: mean $0.600$, median $0.614$, mode $0.667$.",
        "**Bayes test.** For $H_0:\\theta_0$ versus $H_1:\\theta_1$ with prior $\\pi_0,\\pi_1$ and $0$-$1$ loss, reject iff $\\frac{f_1(x)}{f_0(x)}>\\frac{\\pi_0}{\\pi_1}$. For $N(\\theta,1)$ with $\\theta_0=0$, $\\theta_1=2$, $\\pi=(0.7,0.3)$: reject iff $x>1+\\frac12\\ln\\frac73=1.424$, with Bayes risk $0.139$.",
        "**Minimax rule.** $\\delta^*$ is minimax if it minimizes $\\sup_\\theta R(\\theta,\\delta)$. If $\\delta_\\pi$ is Bayes against $\\pi$ and $R(\\theta,\\delta_\\pi)\\le r(\\pi,\\delta_\\pi)$ for all $\\theta$ (e.g. constant risk), then $\\delta_\\pi$ is minimax and $\\pi$ is **least favorable**. In the Gaussian test example the minimax cutoff is $x>1$ (equal errors), with maximum risk $\\Phi(-1)=0.159$, versus $0.282$ for the prior-$(0.7,0.3)$ Bayes test.",
        "**Randomization and the risk set.** A randomized rule picks among rules at random; its risk vector is the mixture of the risk vectors, so the **risk set** $\\{(R(\\theta_1,\\delta),R(\\theta_2,\\delta))\\}$ is convex. With two pure rules of risk vectors $(1,5)$ and $(4,2)$ the best pure maximum risk is $4$, but mixing them with probabilities $(\\frac13,\\frac23)$ gives $(3,3)$: minimax risk $3$.",
        "**Minimax theorem.** For finite $\\Theta$, $\\min_{\\delta\\text{ randomized}}\\max_\\theta R(\\theta,\\delta)=\\max_\\pi\\min_\\delta r(\\pi,\\delta)$: the value of the game. In the example the least favorable prior is $(\\frac12,\\frac12)$ and every rule in the mixture has Bayes risk $3$ against it.",
        "**Admissibility and complete classes.** $\\delta$ is **inadmissible** if another rule has risk $\\le$ everywhere and $<$ somewhere. Bayes rules for priors with full support (and unique Bayes rules) are admissible; under regularity, every admissible rule is a limit of Bayes rules, and the Bayes rules form a **complete class** (Wald). Example: the sample mean of $N_d(\\theta,I)$ is inadmissible for $d\\ge3$ (James-Stein: risk $2$ at $\\theta=0$ for $d=10$ against $10$).",
        "**Sequential tests.** Wald's **SPRT** keeps sampling until the log likelihood ratio leaves $(-\\ln\\frac{1-\\alpha}{\\beta},\\ln\\frac{1-\\beta}\\alpha)$; for $\\alpha=\\beta=0.05$ the thresholds are $\\pm\\ln19=\\pm2.944$. For $N(0,1)$ versus $N(1,1)$ the expected sample size is about $5.3$ under either hypothesis, against $11$ for the fixed-sample test with the same errors. It is optimal among all tests with these error probabilities (Wald-Wolfowitz).",
        "**Value of information.** The Bayes risk without data is $\\min_a\\int L(\\theta,a)d\\pi$; observing $X$ lowers it by $\\ge0$ (Blackwell): more informative experiments never hurt a Bayesian. A statistic that is sufficient loses no information, which is why Rao-Blackwell improvements work for convex loss.",
      ],
      theory: [
        "**Why risk functions are incomparable.** For a loss with the constant rule $\\delta\\equiv a_0$, the risk is $0$ at $\\theta=a_0$, so no single rule dominates everywhere. Decision theory restricts attention to rules that are not dominated (admissible) and then picks one by a criterion: Bayes (average), minimax (worst case), or unbiasedness and invariance (restricting the class).",
        "**Posterior expected loss.** Since $r(\\pi,\\delta)=\\int\\!\\Big[\\int L(\\theta,\\delta(x))\\pi(d\\theta\\mid x)\\Big]m(dx)$ with marginal $m$, minimizing inside the bracket for every $x$ minimizes the whole integral. This reduces a function-space optimization to a pointwise problem: given the posterior, choose the action with the smallest expected loss.",
        "**Minimax theorem.** The risk set $S\\subset\\mathbb R^k$ (finite $\\Theta$) of randomized rules is convex. A supporting hyperplane with normal $\\pi\\ge0$ at the minimax point gives a prior against which the minimax rule is Bayes. When $\\Theta$ is infinite the theorem holds with $\\pi$ replaced by a sequence of priors (least favorable sequence) under compactness or continuity conditions.",
        "**Complete classes.** In the finite $\\Theta$ case the **minimal complete class** consists of the admissible rules, which are exactly the rules on the lower boundary of the risk set, i.e. the Bayes rules for priors with positive weights. Wald's complete class theorem extends this: under compactness, the Bayes rules and their limits are complete. For testing two simple hypotheses this is the Neyman-Pearson lemma: the admissible tests are the likelihood ratio tests.",
        "**Admissibility proofs.** A unique Bayes rule is admissible; a rule with an exact Bayes risk equal to its limit of Bayes risks along a sequence of priors (Blyth's method: $\\frac{r(\\pi_n,\\delta)-r(\\pi_n,\\delta_{\\pi_n})}{\\pi_n(B)}\\to0$ for every open ball $B$) is admissible; this proves admissibility of the sample mean in $\\mathbb R^1$ and $\\mathbb R^2$ and its failure for $d\\ge3$.",
        "**Sequential decision problems.** In a sequential problem a rule has a stopping time $N$ and a terminal decision. With cost $c$ per observation the Bayes rule solves an **optimal stopping** problem by backward induction on the posterior: stop when the posterior expected loss of deciding now is below the expected loss of one more observation plus its cost. Wald's SPRT is the solution for two simple hypotheses, using the Wald identity $E[\\Lambda_N]=E[N]\\cdot KL$.",
      ],
      proofs: [
        "**Posterior mean, median and mode.** For squared error, $E[(\\theta-a)^2\\mid x]=\\operatorname{Var}(\\theta\\mid x)+(E[\\theta\\mid x]-a)^2$ is minimized by $a=E[\\theta\\mid x]$. For absolute error, the derivative of $E|\\theta-a|$ is $P(\\theta<a)-P(\\theta>a)$, which vanishes at the median. For $0$-$1$ loss ($L=\\mathbf 1\\{a\\ne\\theta\\}$) the expected loss is $1-P(\\theta=a)$, minimized by the mode. For the $\\mathrm{Beta}(3,2)$ density $12\\theta^2(1-\\theta)$: mean $\\frac35=0.600$, mode $\\frac23=0.667$ and the median solves $12(\\frac{m^3}3-\\frac{m^4}4)=\\frac12$, giving $m=0.614$ ✓.",
        "**The Bayes test is a likelihood ratio test.** With $0$-$1$ loss the posterior expected loss of accepting is $P(\\theta_1\\mid x)$ and of rejecting is $P(\\theta_0\\mid x)$; reject iff $P(\\theta_1\\mid x)>P(\\theta_0\\mid x)$, i.e. $\\pi_1f_1(x)>\\pi_0f_0(x)$. For $N(0,1)$ against $N(2,1)$, $\\frac{f_1}{f_0}=e^{2x-2}>\\frac{0.7}{0.3}$ gives $x>1+\\frac12\\ln\\frac73=1.424$ ✓. Errors: $P_0(X>1.424)=0.0773$, $P_1(X<1.424)=\\Phi(-0.576)=0.2822$; Bayes risk $0.7\\cdot0.0773+0.3\\cdot0.2822=0.139$ ✓; the cutoff $1$ has Bayes risk $0.159$ under the same prior, so it is worse on average.",
        "**The minimax randomized game.** Rule $\\delta_1$ has risk vector $(1,5)$ and $\\delta_2$ has $(4,2)$. Pure rules: maximum risks $5$ and $4$, so the best pure minimax risk is $4$. Mix $\\delta_1$ with probability $p$: risks $(4-3p,\\,2+3p)$, equal at $p=\\frac13$ with common risk $3$ ✓. Check with the least favorable prior $(\\pi_1,\\pi_2)$: Bayes risks $\\pi_1+5\\pi_2$ and $4\\pi_1+2\\pi_2$ coincide when $\\pi_1=\\pi_2=\\frac12$, where both equal $3$ ✓. So the minimax value is $3<4$: randomization strictly helps.",
        "**Constant-risk Bayes implies minimax.** If $\\delta_\\pi$ is Bayes against $\\pi$ with $R(\\theta,\\delta_\\pi)\\equiv r$, then for any rule $\\delta'$: $\\sup_\\theta R(\\theta,\\delta')\\ge\\int R(\\theta,\\delta')d\\pi\\ge r(\\pi,\\delta_\\pi)=r=\\sup_\\theta R(\\theta,\\delta_\\pi)$. In the Gaussian test, the equal-error cutoff $x=1$ is Bayes for the equal prior $(\\frac12,\\frac12)$ with constant risk $\\Phi(-1)=0.1587$ ✓ (errors $P_0(X>1)=P_1(X<1)$), hence minimax.",
        "**James-Stein risk at the origin.** For $X\\sim N_d(0,I)$, $\\lVert X\\rVert^2\\sim\\chi^2_d$ and $E[\\frac1{\\chi^2_d}]=\\frac1{d-2}$. Stein's identity gives $R(\\theta,\\delta_{JS})=d-(d-2)^2E[\\frac1{\\lVert X\\rVert^2}]$; at $\\theta=0$: $d-(d-2)^2\\cdot\\frac1{d-2}=2$. For $d=10$: risk $2$ versus $10$ for $X$ ✓; the improvement shrinks as $\\lVert\\theta\\rVert$ grows (risk $\\to d$), but is strictly positive everywhere, so $X$ is inadmissible.",
        "**Wald's SPRT sample size.** Let $\\Lambda_n=\\sum\\ln\\frac{f_1(X_i)}{f_0(X_i)}$ and stop when $\\Lambda_n\\ge A=\\ln\\frac{1-\\beta}\\alpha$ or $\\le-B=-\\ln\\frac{1-\\alpha}\\beta$. Wald's identity: $E_1[\\Lambda_N]=E_1[N]\\cdot KL(f_1\\|f_0)$ and, ignoring overshoot, $E_1[\\Lambda_N]\\approx(1-\\beta)A-\\beta B=0.9\\cdot2.944=2.65$. For $N(0,1)$ vs $N(1,1)$, $KL=\\frac12$, so $E_1[N]\\approx5.3$ ✓. The fixed-sample test with $\\alpha=\\beta=0.05$ needs $n=\\big(\\frac{2\\cdot1.645}{1}\\big)^2=10.8\\to11$ observations: the SPRT saves about $52\\%$.",
      ],
      example: [
        "**Medicine and clinical trials.** Group-sequential and SPRT-style designs stop a trial early for efficacy or harm (fewer patients exposed to the inferior treatment); the loss function weighs missed benefit against side effects; the value of information decides whether another trial arm is worth its cost.",
        "**Engineering and quality control.** Acceptance sampling and process monitoring (CUSUM) are sequential tests; control charts minimize expected time to detect a shift subject to false-alarm rates; radar detection uses Bayes likelihood-ratio tests with loss asymmetric between a missed target and a false alarm.",
        "**Economics and machine learning.** Bayesian decision making under uncertainty is expected utility maximization; bandit problems are sequential decision problems with Bayes-optimal (Gittins index) and minimax-regret solutions; asymmetric losses (quantile loss) give posterior quantiles as optimal predictions.",
      ],
      mistakes: [
        "Reporting the posterior mean as \"the Bayes estimate\" regardless of loss: it is Bayes only for squared error; absolute loss gives the median and $0$-$1$ loss the mode (for a skewed posterior these differ visibly: $0.600$, $0.614$, $0.667$).",
        "Assuming the minimax rule is best: it protects against a worst case that may be implausible, and may have larger Bayes risk than the Bayes rule for a sensible prior (here $0.159$ versus $0.139$).",
        "Forgetting randomization: with a discrete problem (or discrete data) the minimax value can only be reached by randomized rules (risk $3$ versus $4$ above).",
        "Calling a rule admissible because it is Bayes for a prior that puts zero mass on part of $\\Theta$: such rules can be dominated; admissibility needs a full-support prior or uniqueness.",
        "Treating the sample mean as always admissible: it is admissible for $d=1,2$ under squared error but inadmissible for $d\\ge3$ (James-Stein).",
      ],
      formulas: [
        "$R(\\theta,\\delta)=E_\\theta L(\\theta,\\delta(X))$; $r(\\pi,\\delta)=\\int R\\,d\\pi$; Bayes rule: $\\min_a E[L(\\theta,a)\\mid x]$; mean / median / mode for squared / absolute / $0$-$1$ loss",
        "Bayes test: reject iff $\\frac{f_1}{f_0}>\\frac{\\pi_0}{\\pi_1}$; constant-risk Bayes $\\Rightarrow$ minimax; $\\min_\\delta\\max_\\theta R=\\max_\\pi\\min_\\delta r$ (randomized)",
        "James-Stein: $\\big(1-\\frac{d-2}{\\lVert X\\rVert^2}\\big)X$, risk $2$ at $\\theta=0$; SPRT thresholds $\\ln\\frac{1-\\beta}\\alpha$, $-\\ln\\frac{1-\\alpha}\\beta$; $E_1[N]\\approx\\frac{(1-\\beta)A-\\beta B}{KL}$",
        "Blyth: $\\frac{r(\\pi_n,\\delta)-r(\\pi_n,\\delta_{\\pi_n})}{\\pi_n(B)}\\to0\\Rightarrow\\delta$ admissible; value of information $\\ge0$ (Blackwell)",
      ],
      deep: {
        intro: [
          "**Bayesian decision theory, robustness and general loss.** The decision-theoretic framework underlies utility theory (Savage's axioms imply there are a prior and a utility so that rational choice maximizes expected utility) and Bayesian robustness (how much do conclusions change over a class of priors). Proper scoring rules (log score, Brier score) are losses for probabilistic forecasts that are minimized in expectation exactly by reporting honest probabilities, linking decision theory to forecasting and calibration.",
          "**Minimax rates, Le Cam theory and statistical experiments.** Le Cam's framework compares **experiments** (statistical models) by their risk functions for all decision problems, so that one experiment is more informative than another iff every risk function achievable in the second is achievable in the first (Blackwell-Le Cam). Lower bounds for minimax risk follow from two-point (Le Cam), many-point (Assouad) and Fano arguments, which reduce estimation to testing and give the rates for nonparametric estimation (e.g. $n^{-2s/(2s+1)}$ for smoothness $s$).",
        ],
        key: [
          "**Proper scoring rules.** Honest reporting minimizes expected loss (Brier, log score).",
          "**Le Cam lower bound.** $\\inf_\\delta\\max_{\\theta_0,\\theta_1}R\\ge\\frac{\\ell}{2}(1-TV(P_{\\theta_0}^n,P_{\\theta_1}^n))$.",
          "**Blackwell-Le Cam.** More informative experiments have smaller Bayes risk for every decision problem.",
        ],
        example: [
          "**Brier score.** A forecaster who reports probability $q$ when the true probability is $p$ has expected Brier loss $p(1-q)^2+(1-p)q^2$, minimized at $q=p$: with $p=0.3$, $q=0.3$ gives $0.21$ and $q=0.5$ gives $0.25$.",
          "**Two-point lower bound.** For $N(\\theta,1)$ with $n$ observations, $P_{0}^n$ and $P_{\\delta}^n$ with $\\delta=\\frac1{\\sqrt n}$ have total variation $2\\Phi(\\frac12)-1=0.383$, so no estimator beats risk of order $\\frac1n$ in the worst case: the parametric rate.",
          "**Asymmetric losses.** If a missed effect costs $10$ and a false alarm costs $1$, the Bayes test rejects iff $\\pi_1f_1\\cdot10>\\pi_0f_0\\cdot1$, i.e. $\\frac{f_1}{f_0}>\\frac{\\pi_0}{10\\pi_1}$: the threshold drops tenfold and the test becomes much more willing to reject.",
        ],
        mistakes: [
          "Using an improper scoring rule (e.g. accuracy of a thresholded forecast), which rewards exaggerated confidence.",
          "Applying Le Cam's two-point method with hypotheses that are too far apart (total variation near $1$ gives no lower bound) or too close.",
          "Comparing experiments by Fisher information alone: Blackwell-Le Cam comparison is over all decision problems, not just local ones.",
        ],
        formulas: [
          "Brier: $E[(Y-q)^2]=p(1-q)^2+(1-p)q^2$ minimized at $q=p$; log score $-\\ln q_Y$ also proper",
          "Le Cam: $\\inf_\\delta\\max_iR(\\theta_i,\\delta)\\ge\\frac\\ell2\\big(1-TV(P_0,P_1)\\big)$ when $L(\\theta_0,a)+L(\\theta_1,a)\\ge\\ell$",
          "nonparametric minimax rate $n^{-2s/(2s+1)}$ for smoothness $s$",
        ],
      },
      quiz: [
        mc("Basics", "The risk function of a decision rule is", "the expected loss $E_\\theta L(\\theta,\\delta(X))$ as a function of $\\theta$", ["the loss on one data set", "the posterior mean", "the prior variance"], "Averaged over data only."),
        mc("Basics", "Under absolute error loss the Bayes rule is the posterior", "median", ["mean", "mode", "variance"], "Derivative $P(\\theta<a)-P(\\theta>a)$."),
        mc("Key ideas", "A Beta$(3,2)$ posterior has mean, median and mode (in order)", "$0.600$, $0.614$, $0.667$", ["$0.667$, $0.614$, $0.600$", "all equal $0.6$", "$0.5$, $0.6$, $0.7$"], "Skewed posterior."),
        mc("Key ideas", "The Bayes test with $0$-$1$ loss rejects when", "the likelihood ratio exceeds $\\pi_0/\\pi_1$", ["the $p$-value is below $0.05$", "$x$ is positive", "the posterior variance is small"], "Compare posterior probabilities."),
        mc("Worked examples", "Mixing rules with risk vectors $(1,5)$ and $(4,2)$ gives minimax risk", "$3$", ["$4$", "$5$", "$1$"], "Probabilities $(\\frac13,\\frac23)$."),
        mc("Worked examples", "For $d=10$ the James-Stein estimator has risk at $\\theta=0$ equal to", "$2$ (versus $10$ for $X$)", ["$10$", "$8$", "$0$"], "$d-(d-2)=2$."),
        mc("Worked examples", "For $N(0,1)$ vs $N(1,1)$ with $\\alpha=\\beta=0.05$ the SPRT needs about", "$5.3$ observations on average versus $11$ fixed", ["$11$ on average", "$100$", "$1$"], "About half."),
        mc("Theory and proofs", "A constant-risk Bayes rule is", "minimax", ["inadmissible", "unbiased", "randomized"], "Max risk $\\ge$ Bayes risk $=$ constant."),
        mc("Theory and proofs", "The minimax theorem equates $\\min_\\delta\\max_\\theta R$ with", "$\\max_\\pi\\min_\\delta r(\\pi,\\delta)$ (least favorable prior), allowing randomized rules", ["$\\min_\\theta\\max_\\delta R$ always", "the mean risk", "zero"], "Value of the game."),
        mc("Theory and proofs", "Complete class theorems say that good rules are", "Bayes rules or limits of Bayes rules", ["always unbiased", "always randomized", "never admissible"], "Wald."),
        mc("Common mistakes", "The posterior mean is the Bayes estimate", "only for squared error loss", ["for every loss", "only for $0$-$1$ loss", "never"], "Other losses give median or mode."),
        mc("Common mistakes", "The sample mean of $N_d(\\theta,I)$ is inadmissible for", "$d\\ge3$", ["$d=1$", "$d=2$", "no $d$"], "James-Stein dominates it."),
        mc("Common mistakes", "Randomized rules matter because", "they convexify the risk set and can lower the maximum risk", ["they reduce data", "they are always worse", "they equal the mean"], "Risk $3$ versus $4$.", true),
        mc("Quick reference", "Wald's SPRT stops when the log likelihood ratio", "leaves the interval $(-B,A)$ with $A=\\ln\\frac{1-\\beta}\\alpha$", ["reaches $0$", "equals $n$", "is positive"], "Thresholds $\\pm2.944$ for $5\\%$."),
        mc("Quick reference", "A proper scoring rule is minimized in expectation by", "reporting the true probability", ["reporting $0.5$", "reporting $1$", "reporting $0$"], "Brier and log score."),
      ],
    },
  );

  // ---- Figures: the convex risk set with the minimax point; SPRT boundaries and a random walk. ----
  const riskSet = (() => {
    let inner = text(240, 14, "Risk set of randomized rules: minimax point (3, 3)", label("fg-ta", "middle", 11));
    const ox = 60; const oy = 145; const s = 21;
    inner += line(ox, oy, ox + 6 * s * 2, oy, "fg-axis") + line(ox, oy, ox, 30, "fg-axis");
    const P = (r1, r2) => [ox + r1 * s * 1.6, oy - r2 * s * 0.9];
    const [x1, y1] = P(1, 5); const [x2, y2] = P(4, 2); const [xm, ym] = P(3, 3);
    inner += line(x1, y1, x2, y2, "fg-a") + line(ox, oy - 3 * s * 0.9, ox + 6 * s * 1.6, oy - 3 * s * 0.9, "fg-c") + line(ox + 3 * s * 1.6, oy, ox + 3 * s * 1.6, 30, "fg-c");
    inner += circle(x1, y1, 4, "fg-fill-a") + circle(x2, y2, 4, "fg-fill-a") + circle(xm, ym, 5, "fg-fill-c");
    inner += text(x1 + 8, y1 - 4, "delta1 (1, 5)", label("fg-ta", "start", 10)) + text(x2 + 8, y2 - 2, "delta2 (4, 2)", label("fg-ta", "start", 10)) + text(xm + 8, ym - 8, "mix 1/3, 2/3: (3, 3)", label("fg-tc", "start", 10));
    inner += text(ox + 6 * s * 1.6, oy + 14, "risk at theta 1", label("fg-tm", "end", 10)) + text(ox + 6, 40, "risk at theta 2", label("fg-tm", "start", 10));
    inner += text(330, 60, "pure rules: max risk 5 and 4", label("fg-t", "start", 10)) + text(330, 76, "mixture: max risk 3", label("fg-tc", "start", 10)) + text(330, 92, "least favorable prior (1/2, 1/2)", label("fg-tm", "start", 10)) + text(330, 106, "= normal to the segment", label("fg-tm", "start", 10));
    return FG.svg(inner, "A convex risk set drawn as the line segment between the risk vectors one five and four two with the point three three on it where the segment meets the diagonal, marking the minimax randomized rule with risk three compared with the best pure maximum risk of four", { w: 480, h: 176 });
  })();
  const sprt = (() => {
    let inner = text(240, 14, "SPRT: sample until the log likelihood ratio leaves the band", label("fg-ta", "middle", 11));
    const ox = 50; const oy = 90; const sx = 32; const sy = 12;
    inner += line(ox, oy - 2.944 * sy, ox + 9 * sx, oy - 2.944 * sy, "fg-b") + line(ox, oy + 2.944 * sy, ox + 9 * sx, oy + 2.944 * sy, "fg-c") + line(ox, oy, ox + 9 * sx, oy, "fg-axis");
    const steps = [0, 0.9, 0.3, 1.6, 2.4, 1.9, 3.2];
    let d = ""; steps.forEach((v, i) => { d += `${i === 0 ? "M" : "L"}${FG.n(ox + i * sx)},${FG.n(oy - v * sy)} `; });
    inner += path(d, "fg-a") + circle(ox + 6 * sx, oy - 3.2 * sy, 4, "fg-fill-a");
    inner += text(ox + 9 * sx + 6, oy - 2.944 * sy + 4, "+2.944: accept H1", label("fg-tb", "start", 10)) + text(ox + 9 * sx + 6, oy + 2.944 * sy + 4, "-2.944: accept H0", label("fg-tc", "start", 10));
    inner += text(ox, 150, "alpha = beta = 0.05; thresholds +/- ln 19; E[N] about 5.3 for N(0,1) vs N(1,1)", label("fg-tm", "start", 10)) + text(ox, 166, "a fixed-sample test with the same errors needs 11 observations", label("fg-tm", "start", 10));
    inner += text(ox + 3 * sx, oy + 14, "sampling continues in the band", label("fg-tm", "middle", 9));
    return FG.svg(inner, "A random walk of the log likelihood ratio drifting upward across a band between two horizontal thresholds at plus and minus two point nine four four and stopping when it crosses the upper threshold, with a note that the expected sample size is about five point three compared with eleven for a fixed sample test", { w: 480, h: 176 });
  })();
  FIGURES["statistical-decision-theory-loss-bayes-rules-randomization-minimax-theorem-complete-classes-and-sequential-tests"] = [
    { section: "Key ideas", caption: "Randomizing between two rules gives the minimax point of the convex risk set.", svg: riskSet },
    { section: "Worked examples", caption: "The SPRT stops as soon as the evidence crosses a threshold.", svg: sprt },
  ];
})();
