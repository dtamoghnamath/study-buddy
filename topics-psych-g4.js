// Built-in topics (Psychology, graduate, batch 4: methods and statistics): mixed-effects models, meta-analysis,
// Bayesian methods, structural equation modeling.
(() => {
  const { chart, text, line, arrow, circle, rect, poly } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "mixed-effects-models-clustering-shrinkage",
      subject: "Psychology",
      stage: "Graduate",
      title: "Mixed-Effects Models: Random Effects, Clustering and Shrinkage",
      keywords: ["linear mixed effects models", "random intercepts and random slopes", "intraclass correlation and design effect", "partial pooling and shrinkage", "language as fixed effect fallacy", "crossed random effects for subjects and items", "keep it maximal random effects", "within and between cluster centering", "restricted maximum likelihood", "multilevel models for repeated measures", "stein paradox batting averages"],
      theoryHeading: "Theory and evidence",
      intro: [
        "Most psychological data are **clustered**: students within classrooms, patients within therapists, repeated trials within participants, participants responding to the same stimuli. Observations in the same cluster are more alike than observations in different clusters, so they are not independent, which standard regression and ANOVA assume.",
        "**Mixed-effects** (also called multilevel or hierarchical) models handle this by combining **fixed effects**, the average relationships of interest, with **random effects**, which describe how clusters or participants deviate from the average. They estimate how much variation there is at each level and use that information to improve estimates for each cluster.",
        "They have become the standard tool for repeated-measures experiments, longitudinal studies and any design where participants and stimuli are both sampled from larger populations.",
      ],
      key: [
        "**Random intercepts:** each cluster has its own baseline, $y_{ij} = \\beta_0 + u_{0j} + \\beta_1 x_{ij} + e_{ij}$, with $u_{0j} \\sim N(0, \\tau^2)$ and $e_{ij} \\sim N(0, \\sigma^2)$.",
        "**Random slopes:** the effect of a predictor also varies across clusters, $y_{ij} = (\\beta_0 + u_{0j}) + (\\beta_1 + u_{1j})x_{ij} + e_{ij}$.",
        "**Intraclass correlation (ICC):** $\\rho = \\dfrac{\\tau^2}{\\tau^2 + \\sigma^2}$, the share of variance that lies between clusters.",
        "**Partial pooling (shrinkage):** a cluster's estimate is a compromise between its own mean and the grand mean, weighted by how reliable its own data are.",
        "**Crossed random effects:** participants and stimuli (items) are random samples, so both are modeled as random factors.",
      ],
      theory: [
        "**Why independence matters.** If observations are clustered and the clustering is ignored, standard errors are too small and false positives rise. The **design effect** $1 + (m - 1)\\rho$, for clusters of size $m$, shows how much the effective sample size shrinks: with $\\rho = .20$ and $m = 21$ the design effect is $5$, so $N$ observations carry information of $N/5$ independent ones.",
        "**Complete, no and partial pooling.** Treating every cluster as the same (complete pooling) ignores differences. Estimating each cluster separately (no pooling) is noisy for small clusters. Partial pooling shrinks each estimate toward the overall mean by a factor that depends on the cluster size and the between-cluster variance, and on average gives better predictions than either extreme.",
        "**Random effects structure.** Barr and colleagues recommended a **maximal** structure justified by the design: random intercepts and slopes for every factor that varies within the grouping unit. Maximal models may not converge or may be overparameterized, so Bates and colleagues and Matuschek and colleagues recommend **parsimonious** models that avoid singular fits, trading some risk of false positives against power.",
        "**Centering.** A predictor that varies both within and between clusters has two different effects. Separating them by centering within clusters and including the cluster mean avoids mixing them, as in Simpson's paradox, where a relationship across clusters can have the opposite sign to the relationship within clusters.",
        "**Estimation and inference.** Variance components are estimated by maximum likelihood or by **restricted maximum likelihood (REML)**, which is less biased for variances. Inference on fixed effects needs degrees-of-freedom approximations (Satterthwaite, Kenward-Roger), and with few clusters estimates of variances and standard errors can be unreliable.",
      ],
      proofs: [
        "**The language-as-fixed-effect fallacy (1973).** Clark pointed out that psycholinguistic experiments sampled both participants and words but analyzed only participants as random, which treats the particular words as if they were the whole population of words. This inflates false positives, because an effect might be due to peculiarities of the chosen stimuli. He proposed an approach using a minimum quasi-F statistic, a precursor of treating items as a random factor.",
        "**Treating stimuli as random (2012).** Judd, Westfall and Kenny showed with simulations and re-analysis that when stimuli are sampled and ignored as a random factor, false-positive rates can be far above $5\\%$, and the problem grows with the number of participants, since a large sample of people does nothing to correct for the stimuli. This applies not only to words but to faces, vignettes and any materials.",
        "**Keep it maximal (2013).** Barr, Levy, Scheepers and Tily simulated data with random slopes and showed that models with random intercepts only had inflated Type I error rates, sometimes much more than $5\\%$ when slope variance was present. They recommended the maximal random effects structure justified by the design. Matuschek and colleagues (2017) found in turn that maximal models can lose power, which led to the parsimonious alternative.",
        "**Shrinkage in practice (1977).** Efron and Morris used batting averages of $18$ baseball players after their first $45$ at-bats to predict their averages for the rest of the season. Shrinking each player's early average toward the group mean predicted the later averages better than each player's own early average, with total squared error roughly a third as large. It showed that borrowing strength from other units improves estimates, even for unrelated individuals.",
        "**Sample size at each level (2005).** Maas and Hox used simulations to study multilevel models with different numbers of groups. Fixed effects were estimated well in most conditions, but standard errors of the variance components were biased with fewer than about $50$ groups, and a design with $30$ groups of $30$ was suggested as a rule of thumb. Power depends on the number of clusters, not just the total number of observations.",
        "**Within- and between-cluster effects (2007).** Enders and Tofighi described how failing to separate the within-cluster and between-cluster components of a predictor gives a coefficient that is a blend of the two and is hard to interpret. Their review of centering options recommended centering within clusters for questions about within-cluster effects. Simpson's paradox is an extreme case.",
        "**Missing data in longitudinal studies.** Mixed-effects models use all available observations from each participant under the assumption that data are missing at random given the model, so they handle unbalanced data and dropouts better than repeated-measures ANOVA, which drops participants with any missing data. The assumption can fail if dropout depends on unobserved outcomes, so sensitivity analyses are advisable.",
      ],
      example: [
        "**ICC and design effect.** Between-class variance is $\\tau^2 = 4$ and within-class variance is $\\sigma^2 = 16$. Then $\\rho = \\dfrac{4}{4 + 16} = .20$. With classes of $21$ students the design effect is $1 + 20(.20) = 5$, so $2{,}100$ students carry the information of about $420$ independent ones.",
        "**Shrinkage.** A class of $n = 10$ has a mean of $80$ while the grand mean is $70$, with $\\tau^2 = 25$ and $\\sigma^2 = 100$. The reliability of the class mean is $\\lambda = \\dfrac{25}{25 + 100/10} = \\dfrac{25}{35} \\approx .71$, so the shrunken estimate is $70 + .71 \\times (80 - 70) \\approx 77.1$. If the class had $n = 40$, then $\\lambda = \\dfrac{25}{25 + 2.5} \\approx .91$ and the estimate is about $79.1$, closer to the raw mean.",
        "**Crossed random effects.** A reaction-time experiment has $40$ participants and $60$ words. A model with random intercepts for participants and for words (and random slopes for the condition by participant and by word) treats both as samples.",
      ],
      mistakes: [
        "Treating repeated measures or clustered observations as **independent**.",
        "Treating **stimuli** as fixed while generalizing to new stimuli.",
        "Including **many random slopes** without checking for singular fits and convergence.",
        "Mixing **within- and between-cluster** effects of one predictor.",
        "Trusting standard errors with **very few clusters** without a correction.",
      ],
      formulas: [
        "$y_{ij} = \\beta_0 + u_{0j} + (\\beta_1 + u_{1j})x_{ij} + e_{ij}$",
        "$\\rho = \\dfrac{\\tau^2}{\\tau^2 + \\sigma^2}$; design effect $= 1 + (m - 1)\\rho$",
        "shrunken mean $= \\bar y_{\\text{grand}} + \\lambda(\\bar y_j - \\bar y_{\\text{grand}})$, with $\\lambda = \\dfrac{\\tau^2}{\\tau^2 + \\sigma^2/n_j}$",
        "centering: $x_{ij} = (x_{ij} - \\bar x_j) + \\bar x_j$ (within $+$ between)",
      ],
      deep: {
        intro: [
          "**Generalized mixed models.** For binary or count outcomes, generalized linear mixed models use a logit or log link with random effects. They give subject-specific effects, which differ from the population-average effects estimated by other methods.",
          "**Growth curve models.** Repeated measures over time are modeled with random intercepts and slopes for time, which describe each person's trajectory and the variation among them.",
          "**Power by simulation.** Because power depends on the numbers of participants, items and trials and on the variance components, researchers often compute it by simulating data from the planned model.",
        ],
        key: [
          "**GLMM:** a mixed model with a non-normal outcome and a link function.",
          "**Growth model:** a mixed model for trajectories over time.",
          "**Simulation-based power:** repeatedly simulating data from an assumed model to estimate power.",
        ],
        example: [
          "**GLMM.** The probability of a correct answer on each trial, with participants and items as random effects.",
          "**Growth model.** Each child has an individual intercept and rate of improvement in reading.",
          "**Simulation power.** Simulate $1{,}000$ datasets with $30$ participants and $40$ items and count how often the effect is significant.",
        ],
        mistakes: [
          "Interpreting subject-specific logit coefficients as population-average effects.",
          "Computing power from the number of observations only, ignoring clustering.",
          "Assuming that linear trajectories hold over long periods.",
        ],
        formulas: [
          "GLMM: $\\text{logit}(P_{ij}) = \\beta_0 + u_{0j} + \\beta_1 x_{ij}$",
          "growth: $y_{ti} = (\\beta_0 + u_{0i}) + (\\beta_1 + u_{1i})\\,t + e_{ti}$",
          "power $\\approx$ share of simulated datasets with a significant effect",
        ],
      },
      quiz: [
        mc("Basics", "Observations in the same cluster are usually", "more alike than observations in different clusters", ["independent", "identical", "unrelated"], "So independence fails."),
        mc("Basics", "A random intercept lets each cluster have its own", "baseline level", ["slope only", "sample size", "variance of error"], "$u_{0j}$."),
        mc("Key ideas", "The intraclass correlation is the share of variance that is", "between clusters", ["within persons only", "error", "fixed"], "$\\tau^2/(\\tau^2+\\sigma^2)$."),
        mc("Key ideas", "Partial pooling shrinks a cluster's estimate toward", "the grand mean", ["zero", "its own mean", "the largest cluster"], "More for unreliable means."),
        mc("Worked examples", "With $\\tau^2 = 4$ and $\\sigma^2 = 16$, the ICC is", ".20", [".80", ".25", ".04"], "$4/20$."),
        mc("Worked examples", "The design effect for $\\rho = .20$ and clusters of $21$ is", "5", ["1.2", "21", "0.2"], "$1 + 20(.2)$."),
        mc("Worked examples", "A class mean of $80$ ($n = 10$), grand mean $70$, $\\tau^2 = 25$, $\\sigma^2 = 100$ shrinks to about", "77.1", ["70", "80", "75"], "$\\lambda = .71$.", true),
        mc("Theory and evidence", "Clark's language-as-fixed-effect fallacy refers to", "treating sampled stimuli as if they were the whole population", ["using too many participants", "ignoring random assignment", "using ANOVA"], "1973."),
        mc("Theory and evidence", "Efron and Morris's batting average example showed that shrinkage", "improved predictions of later performance", ["worsened predictions", "had no effect", "removed variability"], "Borrowing strength."),
        mc("Theory and evidence", "Maas and Hox found variance component standard errors biased with fewer than about", "50 groups", ["500 groups", "5 groups", "5,000 observations"], "Number of clusters matters.", true),
        mc("Common mistakes", "Ignoring clustering usually makes standard errors", "too small", ["too large", "exact", "negative"], "More false positives."),
        mc("Common mistakes", "A large number of participants fixes the problem of treating stimuli as fixed", "false: stimuli must be modeled as random", ["true", "true for words only", "true for large effects"], "Judd, Westfall and Kenny."),
        mc("Common mistakes", "A singular fit in a mixed model often means the random effects structure is", "too complex for the data", ["perfect", "too simple", "unneeded"], "Consider simplifying.", true),
        mc("Quick reference", "REML is preferred over ML for estimating", "variance components", ["fixed means only", "sample size", "p values"], "Less biased."),
        mc("Quick reference", "Centering a predictor within clusters separates", "within-cluster from between-cluster effects", ["fixed from random", "mean from median", "x from y"], "Avoids Simpson's paradox."),
      ],
    },
    {
      id: "meta-analysis-heterogeneity-publication-bias",
      subject: "Psychology",
      stage: "Graduate",
      title: "Meta-Analysis: Pooling Studies, Heterogeneity and Publication Bias",
      keywords: ["meta analysis of effect sizes", "inverse variance weighting", "random effects meta analysis", "heterogeneity tau squared and i squared", "funnel plot and egger test", "trim and fill and selection models", "p curve and z curve", "validity generalization", "hedges g small sample correction", "ego depletion meta analysis", "many labs versus meta analysis", "three level meta analysis"],
      theoryHeading: "Theory and evidence",
      intro: [
        "A single study is a noisy estimate. **Meta-analysis** combines the results of many studies of the same question to estimate an average effect, to examine how much effects vary and to find out what explains the variation. It is the main tool for summarizing evidence in psychology and medicine.",
        "The method does not remove the weaknesses of the studies it combines. If the studies are biased, or if the set of studies is incomplete because negative results are unpublished, the pooled estimate can be precise and wrong.",
        "Modern practice therefore stresses three things beyond calculating the average: the **heterogeneity** of effects, **bias** in the evidence base and the **transparency** of the search and coding.",
      ],
      key: [
        "**Effect size metrics:** standardized mean difference ($d$ or Hedges' $g$), correlation ($r$, usually analyzed as Fisher's $z$) and odds ratio. Each has a known sampling variance $v_i$.",
        "**Inverse-variance weighting:** each study gets weight $w_i = 1/v_i$, so precise studies count for more, and the pooled effect is $\\bar\\theta = \\dfrac{\\sum w_i\\,\\theta_i}{\\sum w_i}$.",
        "**Fixed (common) versus random effects:** the fixed-effect model assumes one true effect, and the random-effects model assumes that true effects vary across studies with variance $\\tau^2$, so weights are $1/(v_i + \\tau^2)$.",
        "**Heterogeneity:** $Q = \\sum w_i(\\theta_i - \\bar\\theta)^2$ tests whether the observed variation exceeds chance. $I^2 = \\dfrac{Q - df}{Q}$ is the share of variation that is real heterogeneity.",
        "**Publication bias:** the tendency of significant results to be published more. A **funnel plot** of effect against precision should be symmetric when there is no bias.",
      ],
      theory: [
        "**Fixed or random.** Psychological effects usually depend on populations, procedures and measures, so random-effects models are the default. They give wider intervals and give relatively more weight to small studies. The **prediction interval**, the range of true effects expected in a new study, is often much wider than the confidence interval for the mean and is a more honest description of what to expect.",
        "**Explaining heterogeneity.** Moderator analysis or **meta-regression** relates effect sizes to study features, such as population or method. Such analyses are observational, because studies are not randomized to features, and have low power with few studies.",
        "**Dependence among effects.** Studies often report several outcomes or several comparisons from the same sample. Treating them as independent overstates precision. Three-level models or robust variance estimation account for this.",
        "**Detecting and adjusting for bias.** Methods include funnel plot asymmetry tests (Egger's regression), **trim and fill**, **PET-PEESE** regression on the standard error, **selection models** that estimate the chance that a result is published as a function of its $p$ value, and **$p$-curve** and **$z$-curve** analyses of the distribution of significant results. These methods rely on assumptions and can disagree, so they are best used as sensitivity analyses.",
        "**Comparing meta-analysis with replication.** Large preregistered multi-laboratory studies offer an estimate that does not depend on publication bias. Differences between them and meta-analyses of the same effect show how much bias may have affected the earlier literature.",
      ],
      proofs: [
        "**The origin of the method (1976, 1977).** Glass coined the term meta-analysis, and Smith and Glass (1977) combined $375$ studies of psychotherapy and found an average effect size of about $0.68$. Eysenck criticized it as combining \"apples and oranges\" and including poor studies (\"garbage in, garbage out\"). The criticism led to the practice of coding study quality, examining heterogeneity and moderators, and reporting inclusion criteria.",
        "**Validity generalization (1977).** Schmidt and Hunter used meta-analysis to argue that the apparent variation in the correlation between employment tests and job performance across settings was mostly due to sampling error and measurement differences, so that the validity of cognitive tests generalizes. This was an influential use of meta-analysis to settle a long dispute, and later work found that moderators matter more than first thought for some predictors.",
        "**The file drawer problem (1979).** Rosenthal noted that journals may publish the $5\\%$ of studies that show an effect by chance while the other studies sit in file drawers, and proposed the fail-safe $N$, the number of unpublished null studies needed to cancel an effect. The fail-safe $N$ is now regarded as unreliable, because it assumes the unpublished studies are exactly null and ignores the size of the bias.",
        "**Ego depletion (2014, 2016).** An influential meta-analysis suggested that exerting self-control makes later self-control worse (ego depletion), with a medium effect. Carter and McCullough (2014) found evidence of small-study effects, and after correcting for publication bias the estimated effect was not distinguishable from zero. A preregistered multi-laboratory replication with $23$ laboratories (Hagger and colleagues, 2016) found an effect near zero (about $d = 0.04$). The case showed that a large literature can reflect bias.",
        "**Meta-analysis versus replication (2020).** Kvarven, Strømland and Johannesson compared $15$ meta-analyses with large preregistered replication projects on the same questions. The meta-analytic estimates were substantially larger on average than the replication estimates, and bias-adjustment methods did not fully close the gap, though they sometimes helped. The results suggest that bias-corrected meta-analysis is an imperfect remedy.",
        "**Redundant and low-quality meta-analyses (2016).** Ioannidis described a surge of meta-analyses that overlap, are done with flexible methods or are produced by people with a stake in the result, so that the existence of a meta-analysis is no guarantee of the answer. He recommended prospective registration of protocols and independent verification.",
        "**Replication and heterogeneity in multi-lab studies (2014, 2018).** In the Many Labs projects, the same experiments were run across many sites. Most effects varied little between sites, and the variation was smaller than the variation across different studies in typical meta-analyses, suggesting that much of the heterogeneity in meta-analyses may reflect differences in procedures and biases and not true differences between populations. Some effects, however, did vary across settings.",
      ],
      example: [
        "**Fixed-effect pooling.** Three studies have $d = .5, .3, .1$ with variances $.04, .02, .01$. The weights are $25, 50, 100$, summing to $175$. The pooled $d$ is $\\dfrac{25(.5) + 50(.3) + 100(.1)}{175} = \\dfrac{37.5}{175} \\approx .214$, with $SE = \\dfrac{1}{\\sqrt{175}} \\approx .076$ and a $95\\%$ interval of about $(.07, .36)$.",
        "**Heterogeneity.** $Q = 25(.286)^2 + 50(.086)^2 + 100(-.114)^2 \\approx 3.72$ with $df = 2$, so $I^2 = \\dfrac{3.72 - 2}{3.72} \\approx 46\\%$. The DerSimonian-Laird estimate is $\\tau^2 = \\dfrac{Q - df}{\\sum w - \\sum w^2/\\sum w} = \\dfrac{1.72}{100} \\approx .017$.",
        "**Random effects.** Weights become $\\dfrac{1}{v_i + .017}$: about $17.5$, $26.9$ and $36.8$ (sum $81.3$). The pooled $d$ is about $.25$ with $SE \\approx \\dfrac{1}{\\sqrt{81.3}} \\approx .11$, a larger estimate with a wider interval, since the small studies count for relatively more.",
        "**Hedges' $g$.** For $d = .50$ with $n = 20$ per group ($df = 38$), the correction is $J = 1 - \\dfrac{3}{4(38) - 1} \\approx .98$, so $g \\approx .49$.",
      ],
      mistakes: [
        "Treating the **pooled estimate** as the truth when the underlying studies are biased.",
        "Combining very **different** studies and reporting only the average, without examining heterogeneity.",
        "Treating **several effects from one sample** as independent.",
        "Relying on the **fail-safe $N$** to show that publication bias is unimportant.",
        "Reading a **funnel plot asymmetry** as proof of publication bias. Other causes include true heterogeneity.",
      ],
      formulas: [
        "$w_i = 1/v_i$ (fixed); $w_i^* = 1/(v_i + \\tau^2)$ (random); $\\bar\\theta = \\dfrac{\\sum w_i \\theta_i}{\\sum w_i}$, $SE = \\dfrac{1}{\\sqrt{\\sum w_i}}$",
        "$Q = \\sum w_i(\\theta_i - \\bar\\theta)^2$; $I^2 = \\dfrac{Q - df}{Q}$",
        "$\\hat\\tau^2_{DL} = \\dfrac{Q - df}{\\sum w - \\sum w^2 / \\sum w}$",
        "Hedges' $g = J \\cdot d$, with $J \\approx 1 - \\dfrac{3}{4\\,df - 1}$",
      ],
      deep: {
        intro: [
          "**Individual participant data.** Pooling the raw data from each study instead of the summary statistics allows consistent analysis, examination of moderators at the person level and better handling of missing data.",
          "**Living and cumulative meta-analysis.** Updating the analysis as new studies appear shows how the estimate changes over time, and can reveal early large effects that shrink as more studies are added.",
          "**Reporting standards.** The PRISMA statement asks for a registered protocol, a documented search, a flow diagram of selection and coding details, so that others can reproduce the meta-analysis.",
        ],
        key: [
          "**IPD meta-analysis:** pooling the individual-level data from studies.",
          "**Cumulative meta-analysis:** adding studies in order of time and tracking the pooled estimate.",
          "**PRISMA:** a reporting guideline for systematic reviews and meta-analyses.",
        ],
        example: [
          "**IPD.** Raw data from $12$ trials are re-analyzed with one model.",
          "**Cumulative.** The pooled effect shrinks from $.60$ to $.25$ as later, larger studies arrive.",
          "**PRISMA.** The report includes a diagram of $2{,}000$ records screened and $40$ included.",
        ],
        mistakes: [
          "Searching only one database and few languages.",
          "Selecting studies after seeing which results they show.",
          "Failing to report how effect sizes were extracted or converted.",
        ],
        formulas: [
          "cumulative: $\\bar\\theta_k$ using studies $1$ to $k$ in order of time",
          "PRISMA: records identified $\\to$ screened $\\to$ eligible $\\to$ included",
          "IPD: fit one model to pooled participant data with study as a cluster",
        ],
      },
      quiz: [
        mc("Basics", "In a fixed-effect meta-analysis, each study is weighted by", "the inverse of its variance", ["its sample mean", "its p value", "its year"], "$w = 1/v$."),
        mc("Basics", "The random-effects model assumes that true effects", "vary across studies", ["are identical", "are zero", "are negative"], "With variance $\\tau^2$."),
        mc("Key ideas", "$I^2$ is the share of variation due to", "real heterogeneity rather than chance", ["publication bias", "sampling error", "dropout"], "$(Q - df)/Q$."),
        mc("Key ideas", "A funnel plot with no publication bias should be", "roughly symmetric", ["empty", "skewed to the right", "a straight line"], "Small studies scatter both ways."),
        mc("Worked examples", "With weights $25, 50, 100$ and effects $.5, .3, .1$, the pooled fixed-effect $d$ is about", ".21", [".30", ".10", ".50"], "$37.5/175$."),
        mc("Worked examples", "A $Q$ of $3.72$ with $df = 2$ gives $I^2$ of about", "46%", ["0%", "100%", "186%"], "$(3.72-2)/3.72$."),
        mc("Worked examples", "Compared with the fixed-effect result, the random-effects estimate in that example is", "larger, with a wider interval", ["smaller and narrower", "identical", "negative"], "Small studies count more.", true),
        mc("Theory and evidence", "Hagger and colleagues' multi-laboratory test of ego depletion found an effect", "near zero", ["large", "negative and large", "unreplicated because it was never run"], "About d = 0.04."),
        mc("Theory and evidence", "Kvarven and colleagues found that meta-analytic estimates, compared with large replications, were", "substantially larger on average", ["smaller", "identical", "unrelated"], "Bias adjustments only partly helped."),
        mc("Theory and evidence", "Schmidt and Hunter's validity generalization argued that variation in test validities was mostly due to", "sampling error and measurement differences", ["true differences between jobs", "fraud", "age"], "1977.", true),
        mc("Common mistakes", "A pooled estimate from biased studies is", "precise but possibly wrong", ["automatically correct", "automatically zero", "unbiased"], "Garbage in, garbage out."),
        mc("Common mistakes", "The fail-safe N is", "now considered unreliable for judging bias", ["the best method", "a funnel plot", "a prediction interval"], "It assumes null file-drawer studies."),
        mc("Common mistakes", "Treating several effects from the same sample as independent", "overstates precision", ["understates precision", "is correct", "removes heterogeneity"], "Use three-level models.", true),
        mc("Quick reference", "Hedges' $g$ differs from $d$ by", "a small-sample correction", ["a different scale", "its sign", "the sample mean"], "$J < 1$."),
        mc("Quick reference", "The range of true effects expected in a new study is the", "prediction interval", ["confidence interval", "funnel", "Q statistic"], "Often much wider."),
      ],
    },
    {
      id: "bayesian-methods-psychology-bayes-factors",
      subject: "Psychology",
      stage: "Graduate",
      title: "Bayesian Methods in Psychology: Priors, Posteriors and Bayes Factors",
      keywords: ["bayes factor", "bayesian estimation in psychology", "region of practical equivalence", "beta binomial updating", "default priors for t tests", "evidence for the null hypothesis", "prior sensitivity analysis", "optional stopping and bayes factors", "lindley paradox", "mcmc and convergence diagnostics", "bayesian reanalysis of precognition", "weakly informative priors"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Bayesian statistics** treats probability as a degree of belief and updates beliefs about parameters or hypotheses with data. Starting from a **prior**, it combines it with the **likelihood** of the data to give a **posterior** distribution that describes what is known after the study.",
        "Interest in Bayesian methods in psychology grew from dissatisfaction with $p$ values: they cannot show evidence for a null hypothesis, are misinterpreted as the probability that a hypothesis is true, and depend on the sampling plan. Bayesian analysis answers questions closer to what researchers ask, but requires specifying priors and has its own pitfalls.",
        "Two uses stand out: **estimation**, which reports a posterior distribution for an effect, and **hypothesis testing** with the **Bayes factor**, which measures the relative support the data give to two hypotheses.",
      ],
      key: [
        "**Bayes' rule for parameters:** posterior $\\propto$ prior $\\times$ likelihood, $p(\\theta \\mid D) \\propto p(D \\mid \\theta)\\,p(\\theta)$.",
        "**Beta-binomial updating:** with a $\\text{Beta}(a, b)$ prior on a proportion and $k$ successes in $n$ trials, the posterior is $\\text{Beta}(a + k,\\ b + n - k)$ with mean $\\dfrac{a + k}{a + b + n}$.",
        "**Credible interval:** an interval containing the parameter with a stated posterior probability, such as $95\\%$. Unlike a confidence interval, it can be read directly as a probability about the parameter, given the model and prior.",
        "**Bayes factor:** $BF_{10} = \\dfrac{p(D \\mid H_1)}{p(D \\mid H_0)}$, the ratio of how well each hypothesis predicted the data. Posterior odds $=$ $BF \\times$ prior odds.",
        "**Region of practical equivalence (ROPE):** a range of effect sizes considered negligible, used to judge whether the posterior supports an effect, a null or neither.",
      ],
      theory: [
        "**Priors.** A prior can be **informative** (from earlier studies or theory), **weakly informative** (rules out absurd values but lets the data speak) or **default** (chosen for convenience, such as the Cauchy prior on effect size in the JZS Bayes factor). Because priors affect results, a **sensitivity analysis** across reasonable priors should be reported.",
        "**Bayes factors versus $p$ values.** A Bayes factor compares two hypotheses, can quantify evidence for the null ($BF_{01} = 1/BF_{10}$) and is interpreted using the same scale however the data were collected. Conventional labels call $BF$ between $1$ and $3$ anecdotal, $3$ to $10$ moderate and $10$ to $30$ strong evidence. A $p$ value near $.05$ often corresponds to only anecdotal or moderate evidence.",
        "**Dependence on the prior under $H_1$.** The Bayes factor is sensitive to the prior placed on the alternative. A very diffuse prior on the effect size makes $H_1$ predict many values that the data do not support, and so favors $H_0$, which is the Lindley paradox. The prior under $H_1$ should therefore be justified and tested.",
        "**Computation.** Few models have closed-form posteriors, so most analyses use **Markov chain Monte Carlo** (MCMC) sampling, with software such as Stan or JAGS. Results are trustworthy only if chains converge (for instance $\\hat R$ close to $1$) and have enough effective samples.",
        "**Stopping rules.** The Bayes factor can be monitored as data accumulate and the experiment stopped when evidence is strong enough, without the corrections that sequential $p$ values need, although the long-run error rates of such procedures should be examined by simulation (design analysis).",
      ],
      proofs: [
        "**Pervasive problems with $p$ (2007).** Wagenmakers argued that $p$ values are biased against the null, depend on stopping intentions and are often misinterpreted, and proposed Bayesian alternatives. The argument has been criticized by frequentists who defend the properties of error-controlling tests and who note that the Bayes factor depends on the prior.",
        "**Default Bayes factors (2009).** Rouder, Speckman, Sun, Morey and Iverson developed a default Bayes factor for the $t$ test with a Cauchy prior on the standardized effect size, which makes Bayesian testing available without choosing a prior for each study. The default scale, such as $r = 0.707$, is a convention and results vary with it.",
        "**What $p = .04$ means (2011).** Wetzels and colleagues reanalyzed $855$ $t$ tests from $252$ articles with Bayes factors. For results with $.01 < p < .05$, about $70\\%$ had Bayes factors that gave only anecdotal evidence (below $3$) for an effect. The comparison showed that a $p$ value just below $.05$ is weak evidence on the Bayesian scale.",
        "**Precognition (2011).** Bem reported nine experiments suggesting that people's responses could be influenced by future events, using standard significance tests. Wagenmakers and colleagues (2011) reanalyzed them with Bayes factors using a skeptical prior and found that most of the experiments gave evidence for the null or only anecdotal evidence for the effect. The episode contributed to the debate on research practices and illustrated that evidence depends on the prior plausibility of the claim.",
        "**Bayesian estimation (2013).** Kruschke proposed Bayesian estimation as an alternative to the $t$ test, which provides full posterior distributions for means and standard deviations that are robust to outliers, and the ROPE decision rule. It focuses on the size and uncertainty of effects and is less tied to a binary decision.",
        "**Optional stopping (2014).** Rouder showed that Bayes factors remain interpretable under optional stopping, because they depend only on the data observed and not on the intentions of the researcher. Schönbrodt and Wagenmakers (2018) described Bayes factor design analysis, which estimates by simulation the sample size at which a planned sequential design will reach a given evidence threshold and how often it will mislead.",
        "**Guidelines (2021).** Van Doorn and colleagues published guidelines for conducting and reporting a Bayesian analysis, recommending that the prior be justified, that its influence be assessed, that the model and software be reported, and that conclusions be phrased in terms of evidence and not of a significance threshold.",
      ],
      example: [
        "**Beta-binomial updating.** A flat prior $\\text{Beta}(1, 1)$ and $k = 15$ successes in $n = 20$ trials give the posterior $\\text{Beta}(16, 6)$ with mean $\\dfrac{16}{22} \\approx .73$ and a $95\\%$ credible interval of roughly $.52$ to $.88$.",
        "**Bayes factor against a point null.** For the same data, compare $H_0: \\theta = .5$ with $H_1: \\theta \\sim \\text{Uniform}(0, 1)$. $BF_{10} = \\dfrac{1/\\left[(n+1)\\binom{n}{k}\\right]}{.5^n} = \\dfrac{2^{20}}{21\\binom{20}{15}} = \\dfrac{1{,}048{,}576}{21 \\times 15{,}504} \\approx 3.2$. The two-sided exact $p$ is $.041$, which is significant, but the Bayes factor is only about $3$, between anecdotal and moderate evidence.",
        "**Updating odds.** If prior odds for $H_1$ were $1$ to $1$, posterior odds are $3.2$, a probability of $\\dfrac{3.2}{4.2} \\approx .76$. If the prior odds had been $1$ to $4$, the posterior odds would be $0.8$ and the probability about $.44$.",
      ],
      mistakes: [
        "Treating a **Bayes factor** as the probability that a hypothesis is true. It must be combined with prior odds.",
        "Using **default priors** without checking sensitivity.",
        "Using an overly **diffuse prior** and concluding that there is evidence for the null (Lindley's paradox).",
        "Skipping **convergence checks** for MCMC results.",
        "Reading a **credible interval** from a very informative prior as if it came only from the data.",
      ],
      formulas: [
        "$p(\\theta \\mid D) \\propto p(D \\mid \\theta)\\,p(\\theta)$; posterior odds $=$ $BF_{10} \\times$ prior odds",
        "$\\text{Beta}(a, b)$ prior with $k$ of $n$ successes $\\to$ $\\text{Beta}(a + k, b + n - k)$",
        "$BF_{10} = \\dfrac{p(D \\mid H_1)}{p(D \\mid H_0)}$; for a flat prior on $\\theta$ the marginal likelihood of a specific sequence is $\\dfrac{k!\\,(n-k)!}{(n+1)!}$",
        "$BF_{01} = 1/BF_{10}$",
      ],
      deep: {
        intro: [
          "**Hierarchical Bayesian models.** Hierarchical models place priors on the variation among participants or studies and estimate it from the data, which gives partial pooling similar to mixed-effects models, with full uncertainty in the variance parameters.",
          "**Posterior predictive checks.** A fitted model is checked by simulating data from the posterior and comparing it with the observed data, which shows whether the model captures important features.",
          "**Regularization.** Weakly informative priors shrink estimates and reduce the exaggeration of effects that arises when only significant results from small studies are noticed.",
        ],
        key: [
          "**Posterior predictive check:** comparing data simulated from the fitted model with the observed data.",
          "**Hierarchical prior:** a prior on the distribution of parameters across units, estimated from the data.",
          "**Shrinkage prior:** a prior that pulls estimates toward a central value.",
        ],
        example: [
          "**Predictive check.** The model predicts few extreme reaction times but the data have many, signaling misfit.",
          "**Hierarchical prior.** Participant effects drawn from a normal distribution with estimated mean and spread.",
          "**Shrinkage.** A weakly informative normal prior on a regression coefficient reduces overfitting.",
        ],
        mistakes: [
          "Treating a fitted model as correct without a posterior predictive check.",
          "Using a flat prior on every parameter in complex models, which can produce implausible results.",
          "Ignoring that the posterior depends on the model as well as the prior.",
        ],
        formulas: [
          "hierarchical: $\\theta_j \\sim N(\\mu, \\sigma^2)$ with priors on $\\mu$ and $\\sigma$",
          "posterior predictive: $p(\\tilde y \\mid D) = \\int p(\\tilde y \\mid \\theta)\\,p(\\theta \\mid D)\\,d\\theta$",
          "stronger prior $\\Rightarrow$ more shrinkage toward the prior mean",
        ],
      },
      quiz: [
        mc("Basics", "In Bayesian updating, the posterior is proportional to", "prior times likelihood", ["prior plus likelihood", "likelihood only", "p value"], "Bayes' rule."),
        mc("Basics", "A Beta$(1,1)$ prior with $15$ of $20$ successes gives a posterior of", "Beta(16, 6)", ["Beta(15, 5)", "Beta(1, 20)", "Beta(20, 15)"], "$a+k$, $b+n-k$."),
        mc("Key ideas", "The Bayes factor compares", "how well two hypotheses predicted the data", ["two sample sizes", "two p values", "two priors only"], "$BF_{10}$."),
        mc("Key ideas", "A Bayes factor of $BF_{10} = 3.2$ is conventionally", "anecdotal to moderate evidence for $H_1$", ["strong evidence for $H_0$", "very strong evidence", "no evidence at all"], "Between 3 and 10 is moderate."),
        mc("Worked examples", "The posterior mean for Beta(16, 6) is about", ".73", [".50", ".94", ".27"], "$16/22$."),
        mc("Worked examples", "$15$ of $20$ gives a two-sided exact $p$ of $.041$ but a Bayes factor of about", "3.2", ["41", "0.041", "320"], "Weak evidence despite significance."),
        mc("Worked examples", "With prior odds of $1$ to $4$ and $BF = 3.2$, the posterior odds are", "0.8", ["3.2", "12.8", "4"], "$3.2 \\times .25$.", true),
        mc("Theory and evidence", "Wetzels and colleagues found that for $.01 < p < .05$ most Bayes factors gave", "only anecdotal evidence", ["decisive evidence", "evidence for the null", "no evidence either way in every case"], "About 70%."),
        mc("Theory and evidence", "Wagenmakers and colleagues' reanalysis of Bem's precognition experiments gave", "mostly evidence for the null or anecdotal evidence", ["decisive evidence for precognition", "no analysis", "negative Bayes factors"], "With a skeptical prior."),
        mc("Theory and evidence", "Rouder argued that Bayes factors under optional stopping are", "still interpretable", ["invalid", "undefined", "always significant"], "They depend only on the data."),
        mc("Common mistakes", "A Bayes factor is the probability that the hypothesis is true", "false: it must be combined with prior odds", ["true", "true if above 10", "true for the null only"], "Posterior odds."),
        mc("Common mistakes", "A very diffuse prior on the effect under $H_1$ tends to", "favor the null (Lindley's paradox)", ["favor the alternative", "have no effect", "make BF exactly 1"], "Spreads predictions."),
        mc("Common mistakes", "MCMC results without convergence checks are", "not trustworthy", ["fine", "exact", "unbiased"], "Check $\\hat R$ and effective samples.", true),
        mc("Quick reference", "A range of effect sizes treated as negligible is the", "region of practical equivalence", ["credible interval", "Bayes factor", "prior"], "ROPE."),
        mc("Quick reference", "The default Cauchy prior on effect size is used in the", "JZS Bayes factor", ["Egger test", "kappa", "scree test"], "Rouder and colleagues."),
      ],
    },
    {
      id: "structural-equation-modeling-latent-variables",
      subject: "Psychology",
      stage: "Graduate",
      title: "Structural Equation Modeling: Latent Variables, Paths and Fit",
      keywords: ["structural equation modeling", "path analysis and mediation", "latent variable models", "model identification and degrees of freedom", "chi square test of model fit", "rmsea cfi srmr", "equivalent models problem", "indirect effect bootstrap", "cross lagged panel models", "latent growth curve models", "cross sectional mediation bias", "specification searches and modification indices"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Structural equation modeling (SEM)** is a framework for testing models in which variables are linked by a system of regressions, some of which involve **latent variables** that are measured indirectly by observed indicators. It combines factor analysis (the **measurement model**) with path analysis among latent variables (the **structural model**).",
        "Researchers use SEM to model mediation, to estimate relationships among constructs while accounting for measurement error and to compare theoretical models. Its logic is that a model implies a pattern of variances and covariances, and the model is supported if the implied pattern is close to the observed one.",
        "A recurring theme is that a model that **fits** is not thereby **true**: fit shows consistency with the data, and many different models may fit equally well. Causal conclusions depend on assumptions, design and theory as much as on the statistics.",
      ],
      key: [
        "**Path diagram:** squares are observed variables, circles are latent variables, single-headed arrows are regression paths and double-headed arrows are covariances.",
        "**Model-implied covariance matrix:** the parameters $\\theta$ imply $\\Sigma(\\theta)$, which is compared with the sample covariance matrix $S$. Estimation (usually maximum likelihood) chooses $\\theta$ to minimize the discrepancy.",
        "**Degrees of freedom:** $df = \\dfrac{p(p+1)}{2} - q$, where $p$ is the number of observed variables and $q$ the number of free parameters. A model must be **identified** ($df \\geq 0$ and the scale of each latent variable fixed).",
        "**Fit:** the chi-square test (is the model exactly right?) and approximate indices: $\\text{RMSEA} = \\sqrt{\\dfrac{\\max(\\chi^2 - df, 0)}{df\\,(N - 1)}}$, **CFI**, **TLI** and **SRMR**.",
        "**Mediation:** the **indirect effect** of $X$ on $Y$ through $M$ is the product $a \\times b$, and the total effect is $c' + ab$.",
      ],
      theory: [
        "**Measurement and structure.** Specifying latent variables with several indicators lets the model separate true relationships among constructs from measurement error. Without the measurement model, error in predictors biases regression coefficients toward zero.",
        "**Evaluating fit.** A significant chi-square means the model's implied covariances differ from the observed ones by more than chance, but with large samples even trivial misfit is significant. Approximate indices were developed for this, and they are often judged against cutoffs such as CFI $\\geq .95$, RMSEA $\\leq .06$ and SRMR $\\leq .08$. These cutoffs are guidelines that depend on model size and loading magnitude.",
        "**Comparing models.** **Nested** models can be compared with a chi-square difference test. **Non-nested** models can be compared with information criteria such as AIC and BIC. Better fit of a more complex model does not by itself justify its added parameters.",
        "**Equivalent models.** For almost any SEM, there exist alternative models with different causal structures that imply exactly the same covariance matrix and therefore fit identically. Good fit therefore cannot decide among them. Only design (for example, time order or randomization) and theory can.",
        "**Longitudinal models.** **Cross-lagged panel models** relate variables over time and test whether one predicts the other at a later wave. **Latent growth curve models** model individual trajectories. Each has assumptions that, if violated, produce misleading conclusions, for instance when stable differences between persons are not separated from changes within persons.",
      ],
      proofs: [
        "**Path analysis (1921).** The geneticist Sewall Wright developed path analysis to study how the coat color patterns of guinea pigs result from hereditary and developmental influences, representing causal systems with diagrams and equations. Its extension with latent variables, in the work of Jöreskog and others from the late 1960s and 1970s, led to the SEM software that made it widely available, such as LISREL.",
        "**Equivalent models (1993).** MacCallum, Wegener, Uchino and Fabrigar examined published SEM studies and found that most models had a large number of equivalent models, often many dozens or more, but that these were seldom acknowledged. The finding is a warning that the claim \"our model fits\" does not imply \"our causal story is supported\".",
        "**Capitalizing on chance (1992).** MacCallum, Roznowski and Necowitz showed that specification searches, in which a model is modified based on modification indices from the same data, tend to capitalize on chance and often fail to find the true model, especially in small samples. Models changed after looking at the data should be cross-validated.",
        "**Fit cutoffs (1999, 2004, 2015).** Hu and Bentler proposed cutoff values based on simulations. Marsh, Hau and Wen (2004) showed that no set of cutoffs works across all models, because the sensitivity of indices to misspecification depends on the model and the loadings. Kenny, Kaniskan and McCoach (2015) found that RMSEA can be misleadingly poor for models with few degrees of freedom, even when the model is approximately correct.",
        "**Cross-sectional mediation (2007).** Maxwell and Cole showed that estimating mediation from data collected at one time point can give indirect effects that are badly biased, and sometimes of the wrong sign, relative to the true longitudinal effect, since mediation is a process that unfolds over time. They recommended longitudinal designs with appropriate lags.",
        "**Power for mediation (2007).** Fritz and MacKinnon calculated the sample sizes needed to detect indirect effects. With small effects for both paths ($a = b = .14$), about $460$ participants were needed with a bias-corrected bootstrap test, while about $50$ sufficed for medium effects on both paths. Many published mediation studies were smaller than this suggests.",
        "**Separating persons from changes (2015).** Hamaker, Kuiper and Grasman criticized the standard cross-lagged panel model because it mixes stable between-person differences with within-person change, which can produce cross-lagged paths that do not reflect within-person effects. They proposed the random-intercept cross-lagged panel model, which separates the two. Applications show that conclusions about which variable influences the other can change.",
      ],
      example: [
        "**Degrees of freedom.** A one-factor model with $p = 6$ indicators has $\\dfrac{6 \\times 7}{2} = 21$ unique variances and covariances. Free parameters: $6$ loadings and $6$ residual variances, with the factor variance fixed at $1$, so $q = 12$ and $df = 21 - 12 = 9$.",
        "**Mediation.** If $a = .40$, $b = .30$ and the direct effect $c' = .10$, then the indirect effect is $.40 \\times .30 = .12$, the total effect is $.12 + .10 = .22$ and about $.12/.22 \\approx 55\\%$ is mediated.",
        "**RMSEA.** With $\\chi^2 = 30$, $df = 10$ and $N = 200$: $\\sqrt{\\dfrac{30 - 10}{10 \\times 199}} \\approx .10$, a poor fit. With $\\chi^2 = 15$: $\\sqrt{\\dfrac{5}{1990}} \\approx .05$, an acceptable fit.",
        "**CFI.** With the model $\\chi^2 = 15$, $df = 10$ and the baseline (independence) model $\\chi^2 = 400$, $df = 15$: $\\text{CFI} = 1 - \\dfrac{15 - 10}{400 - 15} \\approx .987$.",
      ],
      mistakes: [
        "Assuming that **good fit proves** the causal model. Equivalent models fit equally.",
        "Interpreting **cross-sectional mediation** as evidence of a causal process.",
        "Modifying a model by **modification indices** and presenting it as confirmatory.",
        "Applying **universal cutoffs** for fit indices.",
        "Running SEM with **too small a sample** and many parameters.",
      ],
      formulas: [
        "$df = \\dfrac{p(p+1)}{2} - q$",
        "$\\text{RMSEA} = \\sqrt{\\dfrac{\\max(\\chi^2 - df,\\ 0)}{df\\,(N - 1)}}$",
        "$\\text{CFI} = 1 - \\dfrac{\\max(\\chi^2_M - df_M,\\ 0)}{\\max(\\chi^2_B - df_B,\\ 0)}$",
        "indirect effect $= a \\times b$; total effect $= c' + ab$",
      ],
      deep: {
        intro: [
          "**Estimation choices.** Maximum likelihood assumes multivariate normality. Robust estimators correct standard errors and test statistics for non-normal data, and estimators for ordinal indicators (such as WLSMV) are better for Likert items. Full information maximum likelihood uses all available data when values are missing at random.",
          "**Bootstrapping indirect effects.** The product $ab$ is not normally distributed, so confidence intervals from a bootstrap of the data are preferred to the Sobel test, which assumes normality.",
          "**Causal inference.** Combining SEM with causal graphs makes the assumptions explicit, for example about confounders, and shows which effects are identified. Randomization of the predictor strengthens the claim about the first path of a mediation model, but the second path (mediator to outcome) typically remains observational.",
        ],
        key: [
          "**Robust estimator:** an estimator that adjusts standard errors and tests for non-normality.",
          "**Bootstrap confidence interval:** an interval from the distribution of the estimate over resampled datasets.",
          "**Sequential ignorability:** the assumption that there are no unmeasured confounders of the mediator-outcome relationship.",
        ],
        example: [
          "**Robust estimator.** Skewed reaction-time indicators analyzed with a correction to the test statistic.",
          "**Bootstrap.** $5{,}000$ resamples give a $95\\%$ interval for $ab$ from $.04$ to $.22$, excluding zero.",
          "**Ignorability.** A mediator-outcome link could be confounded by prior motivation that is unmeasured.",
        ],
        mistakes: [
          "Using the Sobel test with small samples.",
          "Treating ordinal items as continuous with few categories and skewed responses.",
          "Interpreting the mediator-outcome path as causal when it was not randomized or well controlled.",
        ],
        formulas: [
          "bootstrap: resample cases, recompute $ab$, take the percentile interval",
          "Sobel: $z = \\dfrac{ab}{\\sqrt{b^2 s_a^2 + a^2 s_b^2}}$ (assumes normality of $ab$)",
          "mediation causal claim needs: no unmeasured confounding of $X \\to M$, $M \\to Y$, $X \\to Y$",
        ],
      },
      quiz: [
        mc("Basics", "In a path diagram, circles represent", "latent variables", ["observed variables", "errors only", "covariances"], "Squares are observed."),
        mc("Basics", "The indirect effect of $X$ on $Y$ through $M$ is", "the product of the two paths", ["their sum", "their difference", "the direct path"], "$a \\times b$."),
        mc("Key ideas", "A model with $df < 0$ is", "not identified", ["perfect", "saturated and fine", "robust"], "Too many parameters."),
        mc("Key ideas", "RMSEA values of about $.05$ or lower are generally taken to indicate", "close approximate fit", ["terrible fit", "no fit", "overfitting"], "Guideline only."),
        mc("Worked examples", "A model with $6$ indicators has how many unique variances and covariances?", "21", ["36", "12", "6"], "$6 \\times 7/2$."),
        mc("Worked examples", "$a = .40$, $b = .30$, $c' = .10$ give a total effect of", ".22", [".12", ".40", ".70"], "$.12 + .10$."),
        mc("Worked examples", "$\\chi^2 = 30$, $df = 10$, $N = 200$ gives RMSEA of about", ".10", [".05", ".30", ".01"], "$\\sqrt{20/1990}$.", true),
        mc("Theory and evidence", "MacCallum and colleagues found that published SEMs typically had", "many equivalent models that were not acknowledged", ["no equivalent models", "exactly one equivalent model", "only fit problems"], "1993."),
        mc("Theory and evidence", "Maxwell and Cole showed that cross-sectional mediation estimates can be", "badly biased relative to longitudinal effects", ["always exact", "always zero", "always larger"], "Mediation takes time."),
        mc("Theory and evidence", "Hamaker and colleagues' RI-CLPM separates", "stable between-person differences from within-person change", ["fixed from random effects", "x from y", "means from medians"], "A critique of the standard model.", true),
        mc("Common mistakes", "Good model fit shows that the causal model is true", "false: equivalent models fit equally well", ["true", "true if CFI above .95", "true for large samples"], "Fit is not truth."),
        mc("Common mistakes", "Modifying a model using modification indices from the same data", "capitalizes on chance and needs cross-validation", ["is a confirmatory test", "always improves truth", "is forbidden by software"], "MacCallum, Roznowski and Necowitz."),
        mc("Common mistakes", "Universal cutoffs for fit indices", "do not work for all models", ["are exact", "are required", "are always safe"], "Marsh and colleagues.", true),
        mc("Quick reference", "CFI compares the fit of the model with that of the", "independence (baseline) model", ["saturated model", "factor model", "null mean"], "Higher is better."),
        mc("Quick reference", "The preferred way to get confidence intervals for an indirect effect is", "bootstrapping", ["the Sobel test", "the scree plot", "the chi-square"], "$ab$ is not normal."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const clusters = (() => {
    const c = chart({ x: [0, 10], y: [0, 11], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "predictor", ylabel: "outcome", origin: false, xticks: [[2], [4], [6], [8]], yticks: [[2], [4], [6], [8], [10]] }) +
      c.line(0, 1, 10, 6, "fg-a") + c.line(0, 3, 10, 6, "fg-b") + c.line(0, 2, 10, 9, "fg-c") + c.line(0, 4.5, 10, 9.5, "fg-d") + c.line(0, 2.625, 10, 7.625, "fg-ink") +
      c.text(4.4, 1.5, "thin lines: each group's own intercept and slope", label("fg-tm", "start", 10)) + c.text(4.4, 0.7, "dark line: the average (fixed effect)", label("fg-t", "start", 10)),
      "A plot of four thin lines for different clusters with different intercepts and slopes, and one bolder line for the average relationship");
  })();
  const shrink = (() => {
    const x = (s) => 60 + (s - 50) * 11;
    const raw = [55, 62, 70, 78, 88];
    const shr = raw.map((v) => 70 + 0.714 * (v - 70));
    let inner = text(280, 16, "Shrinkage: group means are pulled toward the grand mean", label("fg-ta", "middle", 13)) +
      line(60, 50, 500, 50, "fg-ink") + line(60, 130, 500, 130, "fg-ink") + line(x(70), 40, x(70), 140, "fg-grid", true);
    raw.forEach((v, i) => { inner += line(x(v), 50, x(shr[i]), 130, "fg-grid") + circle(x(v), 50, 6, "fg-fill-b") + circle(x(shr[i]), 130, 6, "fg-fill-a") + text(x(v), 38, String(v), label("fg-tb", "middle", 10)) + text(x(shr[i]), 150, shr[i].toFixed(1), label("fg-ta", "middle", 10)); });
    inner += text(52, 54, "raw", label("fg-tb", "end", 11)) + text(52, 134, "shrunken", label("fg-ta", "end", 11)) + text(x(70), 176, "grand mean 70", label("fg-tm", "middle", 10)) + text(280, 196, "reliability 0.71 for each group of 10 (tau squared 25, sigma squared 100)", label("fg-tm", "middle", 10));
    return FG.svg(inner, "Two rows of five group means: raw means from fifty five to eighty eight on top and the shrunken means below, each pulled toward the grand mean of seventy", { w: 560, h: 208 });
  })();
  FIGURES["mixed-effects-models-clustering-shrinkage"] = [
    { section: "Key ideas", caption: "Random intercepts and slopes: each cluster has its own line around the average.", svg: clusters },
    { section: "Worked examples", caption: "Partial pooling pulls raw group means toward the grand mean (illustrative numbers).", svg: shrink },
  ];

  const forest = (() => {
    const x = (d) => 170 + (d + 0.2) * 300;
    const rows = [["Study A", 0.5, 0.108, 0.892, 10], ["Study B", 0.3, 0.023, 0.577, 13], ["Study C", 0.1, -0.096, 0.296, 18]];
    let inner = text(280, 16, "Forest plot of three studies (fixed-effect pooling)", label("fg-ta", "middle", 13)) + line(x(0), 34, x(0), 160, "fg-grid", true) + text(x(0), 176, "0", label("fg-tm", "middle", 10)) + text(x(0.5), 176, "0.5", label("fg-tm", "middle", 10)) + text(x(1), 176, "1.0", label("fg-tm", "middle", 10));
    rows.forEach(([n, d, lo, hi, s], i) => {
      const y = 50 + i * 28;
      inner += text(20, y + 4, n, label("fg-t", "start", 11)) + line(x(lo), y, x(hi), y, "fg-a") + rect(x(d) - s / 2, y - s / 2, s, s, "fg-fill-a", 1) + text(520, y + 4, d.toFixed(2), label("fg-tm", "start", 10));
    });
    const y = 138;
    inner += text(20, y + 4, "Pooled", label("fg-tb", "start", 11)) + poly([[x(0.066), y], [x(0.214), y - 9], [x(0.362), y], [x(0.214), y + 9]], "fg-fill-b") + text(520, y + 4, "0.21", label("fg-tb", "start", 10));
    return FG.svg(inner, "A forest plot with three studies shown as squares with confidence lines, effects point five, point three and point one, and a diamond for the pooled effect of about point two one", { w: 570, h: 190 });
  })();
  const funnel = (() => {
    const c = chart({ x: [-1, 1.4], y: [-0.55, 0.05], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const filled = [[0.28, 0.06], [0.22, 0.07], [0.31, 0.1], [0.2, 0.11], [0.45, 0.2], [0.5, 0.25], [0.55, 0.3], [0.62, 0.35], [0.7, 0.4]];
    const open = [[0.0, 0.25], [-0.05, 0.3], [-0.1, 0.38], [-0.2, 0.45]];
    return c.wrap(c.axes({ xlabel: "effect size", ylabel: "precision (small studies at the bottom)", origin: false, xticks: [[-0.5], [0], [0.5], [1]], yticks: [] }) +
      c.line(0.25, 0.05, 0.25, -0.5, "fg-grid", true) + c.line(0.25, 0, -0.73, -0.5, "fg-grid") + c.line(0.25, 0, 1.23, -0.5, "fg-grid") +
      filled.map(([d, se]) => c.text(d, -se - 0.015, "●", label("fg-ta", "middle", 13))).join("") + open.map(([d, se]) => c.text(d, -se - 0.015, "○", label("fg-tb", "middle", 13))).join("") +
      c.text(-0.95, -0.12, "● published", label("fg-ta", "start", 10)) + c.text(-0.95, -0.18, "○ missing (unpublished)", label("fg-tb", "start", 10)),
      "An illustrative funnel plot where published small studies lie only on the right with large effects, while open circles on the left show the missing small null studies, making the funnel asymmetric");
  })();
  FIGURES["meta-analysis-heterogeneity-publication-bias"] = [
    { section: "Key ideas", caption: "Forest plot: each study with its interval, and the pooled estimate (diamond).", svg: forest },
    { section: "Worked examples", caption: "Funnel plot asymmetry: small studies with null results are missing (illustrative).", svg: funnel },
  ];

  const prior = (() => {
    const c = chart({ x: [0, 1], y: [0, 6], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const beta = (a, b) => { const f = (t) => Math.pow(t, a - 1) * Math.pow(1 - t, b - 1); let s = 0; for (let i = 1; i < 1000; i++) s += f(i / 1000) / 1000; return (t) => f(Math.min(Math.max(t, 1e-6), 1 - 1e-6)) / s; };
    return c.wrap(c.axes({ xlabel: "proportion θ", ylabel: "density", origin: false, xticks: [[0.25], [0.5], [0.75]], yticks: [[2], [4], [6]] }) +
      c.curve(beta(5, 5), "fg-d", { from: 0.01, to: 0.99 }) + c.curve(beta(16, 6), "fg-b", { from: 0.01, to: 0.99 }) + c.curve(beta(20, 11), "fg-a", { from: 0.01, to: 0.99 }) +
      c.text(0.08, 2.9, "prior Beta(5, 5)", label("fg-tm", "start", 11)) + c.text(0.99, 5.7, "likelihood (15 of 20)", label("fg-tb", "end", 11)) + c.text(0.06, 5.0, "posterior Beta(20, 11)", label("fg-ta", "start", 11)),
      "Three curves for a proportion: a broad prior centered at point five, a likelihood peaking at point seven five for fifteen successes in twenty trials, and a posterior in between peaking at about point six four");
  })();
  const bf = (() => {
    const c = chart({ x: [0, 6], y: [0, 12], pad: { l: 52, r: 16, t: 28, b: 64 } });
    const rows = [[0.3, 12, 0.4, "p = .50"], [1.3, 13, 0.64, "p = .26"], [2.3, 14, 1.29, "p = .115"], [3.3, 15, 3.22, "p = .041"], [4.3, 16, 10.3, "p = .012"]];
    return c.wrap(c.axes({ ylabel: "Bayes factor BF10", origin: false, yticks: [[1], [3], [6], [10]] }) +
      c.line(0, 1, 6, 1, "fg-grid", true) + c.line(0, 3, 6, 3, "fg-grid", true) +
      rows.map(([x, k, v, p]) => c.rect(x, 0, x + 0.8, v, "fg-fill-a") + c.text(x + 0.4, v + 0.7, v.toFixed(1), label("fg-t", "middle", 12)) + c.text(x + 0.4, -0.9, String(k) + " of 20", label("fg-tm", "middle", 10)) + c.text(x + 0.4, -1.7, p, label("fg-tb", "middle", 10))).join("") +
      c.text(5.9, 3.6, "BF = 3", label("fg-tm", "end", 10)),
      "A bar chart of Bayes factors for twelve to sixteen successes out of twenty with their p values: fifteen of twenty has p equals point zero four one but a Bayes factor of only about three");
  })();
  FIGURES["bayesian-methods-psychology-bayes-factors"] = [
    { section: "Key ideas", caption: "Posterior = prior updated by the likelihood (a Beta(5, 5) prior and 15 successes in 20 trials).", svg: prior },
    { section: "Worked examples", caption: "A p value just below .05 corresponds to a Bayes factor of only about 3 (point null versus uniform alternative, n = 20).", svg: bf },
  ];

  const mediation = (() => {
    const box = (x, y, t) => rect(x, y, 100, 44, "fg-fill-a", 8) + text(x + 50, y + 27, t, label("fg-t", "middle", 13));
    return FG.svg(
      text(280, 16, "A mediation model", label("fg-ta", "middle", 14)) +
      box(30, 118, "X") + box(230, 28, "M (mediator)") + box(430, 118, "Y") +
      arrow(120, 118, 232, 70, "fg-ink") + arrow(330, 70, 442, 118, "fg-ink") + arrow(132, 144, 428, 144, "fg-ink") +
      text(150, 82, "a = .40", label("fg-tb", "middle", 12)) + text(412, 82, "b = .30", label("fg-tb", "middle", 12)) + text(280, 164, "direct effect c' = .10", label("fg-tc", "middle", 12)) +
      text(280, 196, "indirect = a x b = .12; total = .12 + .10 = .22", label("fg-t", "middle", 12)),
      "A path diagram with X pointing to M with a path of point four, M pointing to Y with a path of point three, and a direct path from X to Y of point one", { w: 560, h: 210 });
  })();
  const rmsea = (() => {
    const c = chart({ x: [8, 42], y: [0, 0.14], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "chi-square (df = 10, N = 200)", ylabel: "RMSEA", origin: false, xticks: [[10], [20], [30], [40]], yticks: [[0.05], [0.08], [0.1]] }) +
      c.curve((x) => Math.sqrt(Math.max(x - 10, 0) / (10 * 199)), "fg-a", { from: 8, to: 42 }) + c.line(8, 0.05, 42, 0.05, "fg-grid", true) + c.line(8, 0.08, 42, 0.08, "fg-grid", true) +
      c.text(41.5, 0.053, "close fit .05", label("fg-tm", "end", 10)) + c.text(41.5, 0.083, "acceptable .08", label("fg-tm", "end", 10)) + c.text(15.5, 0.02, "χ² = 15: RMSEA .05", label("fg-tb", "start", 11)) + c.text(30.5, 0.112, "χ² = 30: RMSEA .10", label("fg-tb", "start", 11)),
      "A curve of RMSEA rising with the chi square statistic for ten degrees of freedom and a sample of two hundred: point zero five at fifteen and point one at thirty");
  })();
  FIGURES["structural-equation-modeling-latent-variables"] = [
    { section: "Key ideas", caption: "Mediation: the indirect effect is the product of the two paths a and b.", svg: mediation },
    { section: "Worked examples", caption: "RMSEA grows as the chi-square exceeds its degrees of freedom.", svg: rmsea },
  ];
})();
