// Built-in topics (Psychology, graduate, batch 2: psychometrics): reliability and validity, factor analysis,
// item response theory, test fairness.
(() => {
  const { chart, text, line, arrow, circle, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "psychometric-reliability-validity-theory",
      subject: "Psychology",
      stage: "Graduate",
      title: "Reliability and Validity: Classical Test Theory and Modern Validation",
      keywords: ["classical test theory", "standard error of measurement", "cronbach alpha and omega", "split half and spearman brown", "correction for attenuation", "test retest and inter rater reliability", "nomological network", "multitrait multimethod matrix", "argument based validation", "consequences of testing validity", "questionable measurement practices", "reliability limits validity"],
      theoryHeading: "Theory and evidence",
      intro: [
        "Psychology cannot weigh or measure a mental attribute directly. It infers attributes such as anxiety or ability from responses to items, so every conclusion rests on the quality of the **measure**. **Psychometrics** is the field that models measurement and tests how good it is.",
        "Two ideas dominate. **Reliability** is the consistency of scores: would the same person get a similar score again? **Validity** is whether scores mean what they are claimed to mean and can be used for the intended purpose. A score can be perfectly reliable and still invalid, but a score cannot be valid if it is very unreliable.",
        "The graduate view is that both concepts are **properties of inferences from scores in a given use**, not fixed properties of a test. Evidence for them accumulates through many kinds of studies, and weak measurement is one of the most common but least noticed threats to research.",
      ],
      key: [
        "**Classical test theory:** an observed score is the sum of a **true score** and random **error**, $X = T + E$, with error uncorrelated with the true score. Reliability is the share of observed variance that is true variance, $\\rho_{XX} = \\dfrac{\\sigma^2_T}{\\sigma^2_X}$.",
        "**Kinds of reliability:** **test-retest** (stability over time), **parallel forms**, **internal consistency** (do items agree; Cronbach's $\\alpha$ and McDonald's $\\omega$) and **inter-rater** agreement.",
        "**Standard error of measurement:** $SEM = SD\\sqrt{1 - r_{XX}}$, the typical size of error in an individual score, used to build a confidence band around it.",
        "**Validity evidence:** **content** (do items cover the domain?), **criterion** (relation to outcomes, predictive or concurrent), **construct** (does the pattern of relations fit theory?) and **consequences** (the effects of using the score).",
        "**Construct validation:** a measure is supported when it correlates with related constructs (**convergent**) and not with unrelated ones (**discriminant**), as in Campbell and Fiske's multitrait-multimethod matrix.",
      ],
      theory: [
        "**Why reliability caps validity.** Random error in a measure weakens its correlation with anything else. The observed correlation between two measures cannot exceed $\\sqrt{r_{XX}\\, r_{YY}}$, and the **correction for attenuation** estimates the correlation between the true scores as $\\dfrac{r_{XY}}{\\sqrt{r_{XX}\\, r_{YY}}}$.",
        "**Internal consistency and its misuse.** Cronbach's $\\alpha = \\dfrac{k}{k-1}\\left(1 - \\dfrac{\\sum \\sigma_i^2}{\\sigma_X^2}\\right)$ rises with the number of items and with the average inter-item correlation. It is a lower bound of reliability only when the items are equally related to the construct (essentially tau-equivalent), and a high $\\alpha$ does **not** show that a scale measures one thing. Omega, which allows unequal loadings, is generally preferred.",
        "**Reliability is population-specific.** It depends on the variance of true scores in the sample. A measure may be reliable in a general population but much less so in a narrow group with little variation, such as a sample of high scorers.",
        "**From types of validity to a unified view.** Cronbach and Meehl (1955) introduced construct validity and the **nomological network**: a construct is defined by its lawful relations with other constructs and observables. Messick (1995) argued that validity is a single, unified judgment of how well evidence and theory support the interpretation and use of scores, including social consequences. Kane's argument-based approach has the developer state the intended interpretation and test the weakest links in the chain of inferences.",
        "**Measurement quality in practice.** Researchers often use a scale without checking its structure or reliability in their sample, or modify items or create ad hoc scales without validation. These questionable measurement practices can create or hide effects, and they are rarely reported.",
      ],
      proofs: [
        "**Attenuation and prophecy (1904, 1910).** Spearman showed that measurement error attenuates correlations and gave the correction, which he used to argue that correlations among mental tests were close to perfect once error is removed. Spearman and Brown independently derived the formula for how reliability changes with test length, $\\rho_{kk} = \\dfrac{k\\,\\rho_{11}}{1 + (k-1)\\rho_{11}}$. These results are the core of classical test theory.",
        "**Coefficient alpha (1951).** Cronbach generalized earlier formulas for dichotomous items (Kuder and Richardson, 1937) into coefficient alpha, which became one of the most cited tools in psychology. Its popularity led to uses that Cronbach did not intend, such as treating $\\alpha > .70$ as a stamp of approval. Sijtsma (2009) and McNeish (2018) have explained why $\\alpha$ is a poor index of unidimensionality and why omega is often more appropriate.",
        "**Construct validity (1955, 1959).** Cronbach and Meehl proposed the nomological network as the basis for validating tests of attributes that have no single criterion. Campbell and Fiske (1959) introduced the multitrait-multimethod matrix: correlations between different methods of measuring the same trait should be high (convergent validity) and higher than correlations between different traits measured by the same method (discriminant validity). Many trait measures show strong method effects.",
        "**Validity as use and consequence (1995, 2013).** Messick's unified view and the *Standards for Educational and Psychological Testing* (2014) treat the evidence for score use as including its consequences. Kane's argument-based validation specifies the scoring, generalization, extrapolation and decision inferences to be checked, so validation becomes a structured research program.",
        "**Reliability of popular measures.** Some widely used measures have much lower reliability than assumed. Implicit association measures have shown test-retest correlations often below $.60$, which limits their use for predicting individual behavior. Hedge, Powell and Sumner (2018) found that robust experimental tasks such as the Stroop and flanker tasks can have low to moderate reliability for individual differences, because tasks designed to produce a stable group effect tend to have small differences among people.",
        "**Measurement practices in published research (2017 to 2020).** Flake, Pek and Hehman (2017) reviewed scales used in a set of articles in personality and social psychology and found that many had little or no validity evidence reported, and that scales were often adapted without comment. Flake and Fried (2020) argued that undisclosed flexibility in measurement, such as dropping items or changing scoring, is a form of questionable research practice comparable to flexibility in analysis. Hussey and Hughes (2020) tested the structure of several commonly used scales and found that some had weak evidence of the factor structure assumed by their users.",
      ],
      example: [
        "**Standard error of measurement.** An IQ-type scale has $SD = 15$ and reliability $.91$, so $SEM = 15\\sqrt{1 - .91} = 15 \\times 0.3 = 4.5$. A $95\\%$ band around an observed score is about $\\pm 1.96 \\times 4.5 \\approx \\pm 8.8$ points.",
        "**Spearman-Brown.** A split-half correlation of $.60$ between two halves gives full-test reliability $\\dfrac{2(.60)}{1 + .60} = .75$.",
        "**Alpha.** A scale has $k = 8$ items with an average inter-item correlation of $.25$, so $\\alpha = \\dfrac{8(.25)}{1 + 7(.25)} = \\dfrac{2}{2.75} \\approx .73$. To reach $.80$ the test must be about $\\dfrac{.80(1 - .73)}{.73(1 - .80)} \\approx 1.5$ times longer, about $12$ items.",
        "**Attenuation.** The observed correlation between two scales is $.30$ and their reliabilities are $.60$ and $.70$. The correlation corrected for attenuation is $\\dfrac{.30}{\\sqrt{.60 \\times .70}} = \\dfrac{.30}{.648} \\approx .46$.",
      ],
      mistakes: [
        "Treating reliability as a **fixed property of a test** instead of a property of scores in a sample and use.",
        "Treating a high **alpha** as proof of unidimensionality or validity.",
        "Concluding that a measure is **valid** because it is reliable. Consistent scores can be consistently wrong.",
        "Interpreting an **observed score as exact**, instead of with its standard error.",
        "Correcting for attenuation without noting that it can overshoot and can give impossible values above $1$ when reliability is underestimated.",
      ],
      formulas: [
        "$X = T + E$; $\\rho_{XX} = \\dfrac{\\sigma^2_T}{\\sigma^2_X}$",
        "$SEM = SD\\sqrt{1 - r_{XX}}$",
        "Spearman-Brown: $\\rho_{kk} = \\dfrac{k\\rho_{11}}{1 + (k-1)\\rho_{11}}$; standardized $\\alpha = \\dfrac{k\\bar r}{1 + (k-1)\\bar r}$",
        "disattenuated $r = \\dfrac{r_{XY}}{\\sqrt{r_{XX}\\, r_{YY}}}$",
      ],
      deep: {
        intro: [
          "**Generalizability theory.** Cronbach and colleagues extended classical test theory to partition error into several sources, such as occasions, raters and items, and to estimate how reliability would change if more of each were sampled.",
          "**Difference scores.** The reliability of the difference between two measures is lower than the reliability of either measure when they are highly correlated, so change scores and contrast scores are often unreliable.",
          "**Reporting.** Reliability should be estimated in the study's own sample, with a confidence interval and with a coefficient suited to the measure's structure, together with evidence of validity for the specific use.",
        ],
        key: [
          "**Generalizability theory:** partitions error variance into sources such as items, raters and occasions.",
          "**Difference score reliability:** $\\dfrac{\\bar r_{xx} - r_{xy}}{1 - r_{xy}}$ for equal variances, which falls as the correlation between the measures rises.",
          "**Confidence interval for reliability:** shows the uncertainty of the estimate.",
        ],
        example: [
          "**Generalizability.** Essay scores vary because of writers, raters and prompts; the model shows which source contributes most error.",
          "**Difference score.** Two scales each with reliability $.80$ that correlate $.60$ give a difference score reliability of $\\dfrac{.80 - .60}{1 - .60} = .50$.",
          "**Reporting.** Reliability $.78$ with a $95\\%$ interval of $.72$ to $.83$.",
        ],
        mistakes: [
          "Citing the reliability reported in a manual without checking it in the present sample.",
          "Analyzing change scores without considering their low reliability.",
          "Treating different reliability coefficients as interchangeable.",
        ],
        formulas: [
          "difference score reliability $= \\dfrac{\\bar r_{xx} - r_{xy}}{1 - r_{xy}}$ (equal variances)",
          "generalizability: total error $=$ item $+$ rater $+$ occasion $+$ interactions",
          "report estimate and interval from the study's own data",
        ],
      },
      quiz: [
        mc("Basics", "In classical test theory, an observed score equals", "true score plus error", ["true score times error", "error minus true score", "the average of items"], "$X = T + E$."),
        mc("Basics", "Reliability is the proportion of observed variance that is", "true-score variance", ["error variance", "item variance", "group variance"], "$\\sigma_T^2 / \\sigma_X^2$."),
        mc("Key ideas", "The standard error of measurement for $SD = 15$ and reliability $.91$ is", "4.5", ["15", "1.4", "0.9"], "$15\\sqrt{.09}$."),
        mc("Key ideas", "Convergent and discriminant validity are assessed in the", "multitrait-multimethod matrix", ["Spearman-Brown formula", "SEM band", "scree plot"], "Campbell and Fiske."),
        mc("Worked examples", "A split-half correlation of $.60$ corrected by Spearman-Brown gives", ".75", [".60", ".30", ".90"], "$2(.6)/(1.6)$."),
        mc("Worked examples", "Observed $r = .30$ with reliabilities $.60$ and $.70$ gives a disattenuated $r$ of about", ".46", [".30", ".18", ".90"], "$.30/\\sqrt{.42}$."),
        mc("Worked examples", "For $k = 8$ items with mean inter-item $r = .25$, alpha is about", ".73", [".25", ".50", ".95"], "$8(.25)/(1+7(.25))$.", true),
        mc("Theory and evidence", "Spearman showed that measurement error", "attenuates observed correlations", ["raises correlations", "has no effect", "removes validity"], "1904."),
        mc("Theory and evidence", "Messick's view of validity is", "a unified judgment including consequences of use", ["only criterion correlations", "only content coverage", "only reliability"], "1995."),
        mc("Theory and evidence", "Flake and colleagues found that many scales in published studies", "had little reported validity evidence", ["were all validated", "were never used", "had perfect reliability"], "Measurement practice is weak.", true),
        mc("Common mistakes", "A high Cronbach alpha shows that", "items are inter-correlated, not necessarily unidimensional or valid", ["the scale is valid", "the scale is unidimensional", "error is zero"], "Alpha depends on length and mean correlation."),
        mc("Common mistakes", "A reliable measure is", "not necessarily valid", ["always valid", "always unbiased", "always short"], "Consistent but possibly wrong."),
        mc("Common mistakes", "Reliability computed in a narrow high-scoring sample will usually be", "lower than in a general sample", ["higher", "identical", "undefined"], "Less true-score variance.", true),
        mc("Quick reference", "McDonald's omega differs from alpha in allowing", "unequal item loadings", ["fewer items", "no error", "negative reliability"], "Not tau-equivalent."),
        mc("Quick reference", "Agreement between raters is reliability of the", "inter-rater type", ["test-retest type", "parallel forms type", "split-half type"], "Kappa or ICC."),
      ],
    },
    {
      id: "factor-analysis-measurement-models",
      subject: "Psychology",
      stage: "Graduate",
      title: "Factor Analysis: Exploratory and Confirmatory Measurement Models",
      keywords: ["exploratory factor analysis", "confirmatory factor analysis", "factor loadings and communality", "parallel analysis for number of factors", "scree test", "varimax and oblique rotation", "simple structure of thurstone", "cfi rmsea fit indices", "measurement invariance across groups", "principal components versus common factors", "rotational indeterminacy", "primary mental abilities thurstone"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Factor analysis** is a family of statistical models that explain the correlations among many observed variables, such as test items, by a smaller number of unobserved **latent factors**. It is the main tool for studying the dimensional structure of tests and the origin of constructs such as general intelligence and the Big Five.",
        "In **exploratory** factor analysis (EFA) the number of factors and their relation to the items are discovered from the data. In **confirmatory** factor analysis (CFA) the researcher specifies a model in advance and tests how well it fits.",
        "The central difficulty is that the same correlations can be explained by different models, so factor analysis is a way of testing whether a proposed structure is consistent with the data and not a way to find out what the factors truly are.",
      ],
      key: [
        "**Common factor model:** $x_j = \\lambda_j f + \\varepsilon_j$ for standardized item $j$. The **loading** $\\lambda_j$ is the correlation of the item with the factor.",
        "**Communality** $h_j^2 = \\lambda_j^2$ (with one factor) is the share of an item's variance explained by the common factors, and the **uniqueness** $1 - h_j^2$ is the remainder, which includes error.",
        "**Number of factors:** the Kaiser rule (eigenvalues above $1$), the scree test and **parallel analysis** (compare with eigenvalues from random data) are common methods. Parallel analysis is generally the most accurate of the three.",
        "**Rotation:** the initial solution is not unique, so factors are rotated to a **simple structure** in which each item loads mainly on one factor. **Orthogonal** (varimax) rotations force the factors to be uncorrelated, and **oblique** rotations (promax, oblimin) allow correlation.",
        "**CFA fit:** models are judged with the chi-square test and indices such as CFI, TLI, RMSEA and SRMR, commonly with benchmarks like CFI $\\geq .95$ and RMSEA $\\leq .06$ (Hu and Bentler, 1999).",
      ],
      theory: [
        "**The model implies a correlation pattern.** If items $i$ and $j$ load on the same single factor, their model-implied correlation is $\\lambda_i\\lambda_j$. The model is tested by comparing the implied correlations with the observed ones. With several factors, the implied correlation includes the contributions of each factor and the correlations between factors.",
        "**Factor analysis versus principal components.** Components are weighted sums that summarize all the variance, including error, while common factors explain only the shared variance. The two often give similar results, but components inflate loadings and are not models of a latent cause. Using components as if they were factors is a common error.",
        "**Rotational indeterminacy.** An infinite number of rotated solutions fit the data equally well. Thurstone's **simple structure** criterion supplies a rule for choosing one, but the choice is a convention and depends on the chosen rotation. Factor scores are also indeterminate: many sets of scores are consistent with the same model.",
        "**Higher-order and bifactor models.** Intelligence data can be represented either by a hierarchy (a general factor above correlated group factors) or by a **bifactor** model (a general factor and independent group factors). They often fit similarly well, so the choice depends on theory and use, and the results for the meaning of $g$ differ.",
        "**Measurement invariance.** Comparing groups or times assumes that the instrument measures the same construct in the same way. Invariance is tested in steps: **configural** (same structure), **metric** (equal loadings), **scalar** (equal intercepts). Mean comparisons need at least partial scalar invariance.",
      ],
      proofs: [
        "**Spearman's two-factor theory (1904).** Spearman observed that school marks in different subjects correlated positively and found that the correlations were close to a pattern implied by one general factor $g$ and a specific factor for each test (the \"tetrad\" criterion). This was the first factor model. Critics noted that the same correlations could come from a number of other structures.",
        "**Multiple factors (1938, 1947).** Thurstone gave batteries of $56$ tests to students and found several correlated group factors, the **primary mental abilities** (such as verbal comprehension, number and spatial), and developed the centroid method and the criterion of simple structure. The dispute between a general factor and several group factors was later resolved by hierarchical models, such as the one Carroll (1993) found when he reanalyzed more than $400$ data sets.",
        "**The Big Five from language (1960s to 1980s).** Factor analyses of trait-descriptive adjectives and of questionnaires, by Tupes and Christal, Goldberg and Costa and McCrae, repeatedly yielded about five oblique factors. The finding depends on the number of factors extracted and on the rotation, and facets within each factor complicate the structure. Evidence that five factors replicate across languages is strong for some populations and weaker for others.",
        "**Common mistakes in practice (2005, 2006).** Costello and Osborne reviewed the practice of EFA in published articles and found that the default options in software (principal components, the Kaiser rule, orthogonal varimax rotation) were used in most, even though better alternatives exist. Fabrigar and colleagues (1999) and Henson and Roberts (2006) reached similar conclusions, and recommended common factor extraction, parallel analysis and oblique rotation as defaults.",
        "**Number of factors (1965, 1966, 2000s).** Horn proposed parallel analysis in 1965, which compares each observed eigenvalue with the eigenvalue obtained from random data of the same size. Cattell's scree test (1966) inspects the plot of eigenvalues for an elbow. Simulation studies (Zwick and Velicer, 1986; Ruscio and Roche, 2012) find that the Kaiser rule often over-extracts and that parallel analysis performs best on average.",
        "**Fit indices and cutoffs (1999).** Hu and Bentler used simulations to propose cutoffs for fit indices, such as CFI above $.95$ and RMSEA below $.06$. Later work (for example Marsh, Hau and Wen, 2004) showed that universal cutoffs do not work for all models, because the indices depend on model size, loadings and the type of misspecification, so they should be used as guides and not as pass-fail rules.",
        "**Sample size (1999).** MacCallum and colleagues showed by simulation that the sample size needed for EFA depends more on the **communalities** and on how many items load on each factor than on fixed rules like \"ten participants per item\". With high communalities and well-determined factors, samples of about $100$ can suffice, while with low communalities samples of several hundred may not.",
        "**Invariance and the Flynn effect (2004).** Wicherts and colleagues tested whether the gains in IQ test scores across generations reflected gains in the same latent ability. Using multigroup factor analysis they found that cohorts did not show measurement invariance, so the gains could not be taken as gains in the common factor, and some of the increase was attributable to specific abilities or to changes in the way items function.",
      ],
      example: [
        "**Loadings.** Three standardized items load $.7$, $.6$ and $.5$ on one factor. Communalities are $.49$, $.36$ and $.25$, and uniquenesses $.51$, $.64$ and $.75$. The factor explains $\\dfrac{.49 + .36 + .25}{3} = \\dfrac{1.10}{3} \\approx 37\\%$ of the items' variance.",
        "**Implied correlations.** The model-implied correlation between item $1$ and item $2$ is $.7 \\times .6 = .42$, and between item $2$ and item $3$ is $.6 \\times .5 = .30$.",
        "**Number of factors.** Six items have eigenvalues $2.9, 1.15, 1.05, .5, .3, .1$ (sum $6$). The Kaiser rule retains $3$ (those above $1$). Parallel analysis with random-data eigenvalues $1.35, 1.20, 1.08, .92, .80, .65$ retains only the first, since $1.15 < 1.20$.",
      ],
      mistakes: [
        "Using **principal components** with software defaults and calling the result a factor analysis.",
        "Retaining factors by the **Kaiser rule** alone.",
        "Forcing an **orthogonal** rotation when the constructs are likely to correlate.",
        "Treating factors as **real entities** (reification) because they emerge in an analysis.",
        "Comparing group means without testing **measurement invariance**.",
      ],
      formulas: [
        "$x_j = \\lambda_j f + \\varepsilon_j$; $h_j^2 = \\lambda_j^2$; uniqueness $= 1 - h_j^2$",
        "implied correlation (one factor): $r_{ij} = \\lambda_i\\lambda_j$",
        "variance explained by a factor $= \\sum_j \\lambda_j^2$ (sum over items)",
        "invariance: configural $\\to$ metric (loadings) $\\to$ scalar (intercepts)",
      ],
      deep: {
        intro: [
          "**Ordinal items.** Likert-type items are ordinal, and correlations computed as if they were continuous can distort loadings, especially for few response options or skewed distributions. Polychoric correlations and estimators for ordinal data are better.",
          "**Model modification.** Adding correlated errors or dropping items to improve fit after looking at the data capitalizes on chance and may not replicate. Revised models should be tested on new data.",
          "**Exploratory structural equation modeling.** ESEM combines the freedom of EFA with the testing tools of CFA and is useful when items load on more than one factor.",
        ],
        key: [
          "**Polychoric correlation:** an estimate of the correlation between underlying continuous variables from ordinal responses.",
          "**Cross-loading:** an item that loads on more than one factor.",
          "**Cross-validation of a model:** testing a model on a new sample.",
        ],
        example: [
          "**Polychoric.** Five-point agreement ratings analyzed with polychoric correlations.",
          "**Cross-loading.** An item about restlessness loading on both anxiety and hyperactivity.",
          "**Cross-validation.** A structure found in one sample is tested in a second sample.",
        ],
        mistakes: [
          "Deleting cross-loading items without theory and then reporting good fit.",
          "Forcing a simple CFA structure on items with real cross-loadings.",
          "Reporting fit from a model modified on the same data as if it were a clean test.",
        ],
        formulas: [
          "ordinal items: use polychoric correlations and ordinal estimators",
          "post hoc modification $\\Rightarrow$ cross-validate in new data",
          "ESEM: exploratory loadings within a confirmatory framework",
        ],
      },
      quiz: [
        mc("Basics", "In a one-factor model, an item's communality equals its", "squared loading", ["loading", "uniqueness", "mean"], "$\\lambda^2$."),
        mc("Basics", "Factor analysis explains correlations among variables using", "fewer latent factors", ["more variables", "a single item", "random numbers"], "Common factors."),
        mc("Key ideas", "Parallel analysis retains factors whose eigenvalues exceed those from", "random data of the same size", ["the previous factor", "zero", "the number of items"], "Horn, 1965."),
        mc("Key ideas", "An oblique rotation allows the factors to be", "correlated", ["uncorrelated only", "identical", "negative only"], "Varimax is orthogonal."),
        mc("Worked examples", "Loadings $.7$ and $.6$ on one factor imply an inter-item correlation of", ".42", [".13", ".65", ".84"], "$.7 \\times .6$."),
        mc("Worked examples", "With eigenvalues $2.9, 1.15, 1.05, .5, .3, .1$, the Kaiser rule retains", "3 factors", ["1 factor", "2 factors", "6 factors"], "Those above 1."),
        mc("Worked examples", "An item with loading $.5$ has uniqueness", ".75", [".25", ".50", "1.0"], "$1 - .25$.", true),
        mc("Theory and evidence", "Costello and Osborne found that most published EFAs used", "software defaults such as components and varimax", ["parallel analysis only", "oblique rotation only", "no rotation"], "Not the recommended practice."),
        mc("Theory and evidence", "MacCallum and colleagues showed that required sample size depends more on", "communalities than on a fixed ratio per item", ["the journal", "the software", "the number of authors"], "Simulation evidence."),
        mc("Theory and evidence", "Wicherts and colleagues found that Flynn effect gains", "did not show measurement invariance", ["were pure gains in g", "were zero", "were invariant"], "Cohorts differed in item functioning.", true),
        mc("Common mistakes", "Principal components analysis is", "not a model of latent causes and inflates loadings", ["identical to factor analysis", "a rotation", "a fit index"], "It analyzes total variance."),
        mc("Common mistakes", "Comparing group means on a scale without invariance testing", "may compare different things", ["is always valid", "is required", "proves a difference"], "Scalar invariance needed."),
        mc("Common mistakes", "The emergence of a factor in an analysis", "does not show that it is a real entity", ["proves it exists", "proves it is genetic", "shows it is unique"], "Reification risk.", true),
        mc("Quick reference", "Thurstone's criterion that each item loads mainly on one factor is", "simple structure", ["scalar invariance", "tau-equivalence", "local independence"], "A rotation criterion."),
        mc("Quick reference", "CFA fit benchmarks like CFI above .95 should be treated as", "guides, not pass-fail rules", ["laws", "irrelevant", "exact thresholds"], "Marsh and colleagues."),
      ],
    },
    {
      id: "item-response-theory-models-adaptive-testing",
      subject: "Psychology",
      stage: "Graduate",
      title: "Item Response Theory: Item Curves, Information and Adaptive Testing",
      keywords: ["item response theory", "item characteristic curve", "rasch model", "two parameter logistic model", "item information function", "computerized adaptive testing", "local independence assumption", "graded response model", "person ability and item difficulty scale", "guessing parameter three parameter model", "invariance of item parameters"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Item response theory** (IRT) models the probability that a person gives a particular response to an item as a function of the person's **latent trait level** $\\theta$ (for example ability or depression severity) and of the item's properties. It replaces the single reliability of classical test theory with a precision that depends on the trait level.",
        "Its main advantages are that item and person parameters are placed on a **common scale**, that the precision of a score can be calculated for any $\\theta$, and that tests can be **adapted** to each person by choosing the most informative items, which shortens tests without losing precision.",
        "IRT also supports the study of **item bias** through differential item functioning, the link between this guide and the test fairness one.",
      ],
      key: [
        "**Item characteristic curve (ICC):** the S-shaped curve of the probability of a correct (or endorsed) response against $\\theta$.",
        "**Parameters:** **difficulty** $b$ (the trait level at which the chance is $.5$ in the 1PL and 2PL), **discrimination** $a$ (steepness of the curve) and **guessing** $c$ (the lower asymptote, in the 3PL model).",
        "**Models:** the **Rasch / 1PL** model $P(\\theta) = \\dfrac{1}{1 + e^{-(\\theta - b)}}$, the **2PL** $P = \\dfrac{1}{1 + e^{-a(\\theta - b)}}$ and the **3PL** $P = c + \\dfrac{1 - c}{1 + e^{-a(\\theta - b)}}$. For rating scales there are polytomous models such as the graded response model.",
        "**Information:** an item gives most information near its difficulty. In the 2PL, $I(\\theta) = a^2 P(\\theta)\\,[1 - P(\\theta)]$, which is at most $\\dfrac{a^2}{4}$. The precision of an estimate is $SE(\\hat\\theta) = \\dfrac{1}{\\sqrt{I_{\\text{test}}(\\theta)}}$, where test information is the sum of item information.",
        "**Computerized adaptive testing (CAT):** after each response, the program updates the estimate of $\\theta$ and selects the next item that gives the most information at that estimate, stopping when the standard error is small enough.",
      ],
      theory: [
        "**Assumptions.** **Unidimensionality** (one trait drives responses, or at least a dominant one) and **local independence** (given $\\theta$, responses are unrelated). Violations, for instance from items with shared wording, distort estimates and overstate information.",
        "**Rasch versus 2PL.** The Rasch model constrains all items to have equal discrimination, which yields simple scoring (the raw score is sufficient for the person's ability) and is favored on principle by some for its measurement properties. The 2PL fits more data by letting discrimination vary, at the price of a more complex scale. Choosing between them is a matter of the purpose and of model fit.",
        "**Invariance.** If the model holds, item parameters do not depend on the sample of persons, and person estimates do not depend on which items were used, within sampling error. This is the basis of test linking, item banking and adaptive testing. In classical theory, item difficulty is the proportion correct in a sample and depends on that sample.",
        "**Conditional precision.** Information varies with $\\theta$, so a test made of items of middling difficulty measures people in the middle accurately and people at the extremes poorly. For screening for a disorder one wants the most information near the cutoff.",
        "**Adaptive testing in practice.** A CAT begins with an item of medium difficulty, raises difficulty after a correct response and lowers it after an incorrect one. Constraints on content balance and on item exposure keep tests representative and secure. A fixed length or an accuracy target ends the test.",
      ],
      proofs: [
        "**Rasch's probabilistic model (1960).** The Danish mathematician Georg Rasch proposed a model in which the odds of success depend on the difference between person ability and item difficulty, and showed that it provides sufficient statistics and comparison of persons independent of the items. This **specific objectivity** is the main argument for the model.",
        "**The logistic test models (1968).** Birnbaum, in the book by Lord and Novick, generalized the model with discrimination and guessing parameters and derived the information function, which made it possible to design tests to target precision. Lord's later book (1980) set out the applications.",
        "**Estimation (1981).** Bock and Aitkin introduced marginal maximum likelihood estimation with an EM algorithm, which made it practical to estimate item parameters for large tests without having to estimate every person's ability at the same time. This opened IRT to wide use in large-scale assessments.",
        "**Graded responses (1969).** Samejima developed the graded response model for items with ordered categories, such as Likert items. It allowed IRT to be applied to attitude, personality and symptom scales, in which the information of each category depends on thresholds along the trait.",
        "**Adaptive tests in use (1980s onward).** Weiss and others developed CAT from the 1970s. Large-scale applications include military aptitude tests, nursing licensure and graduate admissions tests. In health measurement, the PROMIS project of the U.S. National Institutes of Health built item banks calibrated with IRT, and adaptive administration typically reaches precision similar to long fixed forms with only a handful of items, often around $4$ to $8$.",
        "**IRT for symptoms (2009).** Reise and Waller reviewed the use of IRT with psychopathology scales and found that items on clinical scales often have their information concentrated at high trait levels, so scales measure severe cases precisely but discriminate poorly among people with few symptoms. This led to a view of such scales as best suited for detecting a high trait level, not for describing the full range.",
        "**Differential item functioning (1988).** Holland and Thayer introduced the Mantel-Haenszel method for identifying items that work differently for groups matched on ability. IRT offers further tools for comparing item curves, which is why it is a main method for studying bias.",
      ],
      example: [
        "**2PL probability.** An item has $a = 1.5$ and $b = 0$. For a person with $\\theta = 1$, $P = \\dfrac{1}{1 + e^{-1.5}} = \\dfrac{1}{1.223} \\approx .82$.",
        "**Rasch.** A person with $\\theta = 0.5$ meets an item with $b = -0.5$: $P = \\dfrac{1}{1 + e^{-1}} \\approx .73$.",
        "**3PL guessing.** With $a = 1$, $b = 0$ and $c = .20$, a person at $\\theta = 0$ has $P = .20 + .80 \\times .50 = .60$.",
        "**Information and precision.** At $\\theta = b$ with $a = 1.5$, $P = .5$ so $I = 1.5^2 \\times .25 = .5625$ and $SE = \\dfrac{1}{\\sqrt{.5625}} \\approx 1.33$ from one item. With $10$ such items, $I = 5.625$ and $SE \\approx 0.42$. To reach $SE = 0.30$ we need $I \\approx \\dfrac{1}{.09} \\approx 11.1$, or about $20$ items of this quality, all targeted at the person's level.",
      ],
      mistakes: [
        "Thinking that IRT **removes** the need for validity evidence. It improves scaling and precision, not meaning.",
        "Using a model without checking **unidimensionality** and local independence.",
        "Assuming that a total score is equally precise for everyone, ignoring **conditional** precision.",
        "Treating $\\theta$ as an **interval-scale truth**. Its scale is set by convention (mean $0$, SD $1$) and by the model.",
      ],
      formulas: [
        "2PL: $P(\\theta) = \\dfrac{1}{1 + e^{-a(\\theta - b)}}$; 3PL: $P = c + (1 - c)\\,P_{2PL}$",
        "item information (2PL): $I(\\theta) = a^2 P (1 - P) \\leq \\dfrac{a^2}{4}$",
        "test information $= \\sum_i I_i(\\theta)$; $SE(\\hat\\theta) = \\dfrac{1}{\\sqrt{I_{\\text{test}}(\\theta)}}$",
        "CAT: choose next the item with maximum information at the current $\\hat\\theta$",
      ],
      deep: {
        intro: [
          "**Linking and equating.** Separate tests or forms can be placed on the same scale if they share anchor items or persons, so scores from different forms are comparable. This underlies the reporting of scores on large exams across years.",
          "**Person fit.** Unusual response patterns, such as missing easy items but getting hard ones right, can indicate guessing, cheating or other problems, and person-fit statistics flag them.",
          "**Multidimensional models.** When a test measures several traits, multidimensional IRT models estimate several $\\theta$ values and their correlation, and they connect IRT with factor analysis.",
        ],
        key: [
          "**Anchor items:** common items that link two forms on one scale.",
          "**Person-fit statistic:** a measure of whether a response pattern is consistent with the model.",
          "**Multidimensional IRT:** an extension with several latent traits.",
        ],
        example: [
          "**Anchors.** Two exam forms share $20$ items, which are used to put scores on one scale.",
          "**Person fit.** A candidate answering $15$ hard items correctly and $5$ easy ones incorrectly gets flagged.",
          "**Multidimensional.** A math test with a reading-load dimension.",
        ],
        mistakes: [
          "Assuming scores from different forms are interchangeable without linking.",
          "Ignoring misfitting response patterns.",
          "Applying a one-trait model when two traits drive responses.",
        ],
        formulas: [
          "linking: anchor items $\\to$ common scale",
          "person misfit: response pattern improbable under the fitted model",
          "multidimensional: $\\boldsymbol{\\theta} = (\\theta_1, \\theta_2, \\ldots)$",
        ],
      },
      quiz: [
        mc("Basics", "In the Rasch model, a person whose trait level equals the item difficulty has a probability of success of", ".5", ["0", "1", ".25"], "$\\theta = b$."),
        mc("Basics", "An item's discrimination parameter $a$ governs", "the steepness of its curve", ["its difficulty", "its guessing", "its length"], "How sharply it separates levels."),
        mc("Key ideas", "The 3PL model adds a parameter for", "guessing", ["difficulty only", "reliability", "invariance"], "A lower asymptote $c$."),
        mc("Key ideas", "In computerized adaptive testing the next item is chosen to", "give the most information at the current estimate", ["be the hardest", "be random", "be the easiest"], "Max information."),
        mc("Worked examples", "For $a = 1.5$, $b = 0$ and $\\theta = 1$, the 2PL probability is about", ".82", [".50", ".95", ".18"], "$1/(1+e^{-1.5})$."),
        mc("Worked examples", "For $a = 1.5$ at $\\theta = b$, item information is", ".5625", ["1.5", ".25", "2.25"], "$a^2 \\times .25$."),
        mc("Worked examples", "To reach $SE = 0.30$ with items each giving $.5625$ information, you need about", "20 items", ["5 items", "10 items", "40 items"], "$11.1 / .5625$.", true),
        mc("Theory and evidence", "Rasch's argument for his model is based on", "specific objectivity", ["guessing", "factor rotation", "alpha"], "Comparisons independent of the items."),
        mc("Theory and evidence", "Reise and Waller found items on clinical symptom scales are often most informative", "at high trait levels", ["at low trait levels only", "equally everywhere", "nowhere"], "Good for severe cases."),
        mc("Theory and evidence", "The PROMIS adaptive tests typically reach good precision with", "a handful of items", ["hundreds of items", "one item", "no items"], "Often about 4 to 8.", true),
        mc("Common mistakes", "IRT removes the need for validity evidence", "false: it improves scaling and precision, not meaning", ["true", "true for adaptive tests", "true for Rasch only"], "Validity still needs separate evidence."),
        mc("Common mistakes", "A total score is equally precise for all test takers", "false: precision depends on trait level", ["true", "true for long tests", "true for adaptive tests"], "Conditional information."),
        mc("Common mistakes", "Violating local independence will usually", "overstate information and distort estimates", ["improve estimates", "have no effect", "reduce difficulty"], "Items share variance beyond $\\theta$.", true),
        mc("Quick reference", "Placing scores from different forms on one scale uses", "linking with anchor items", ["scree plots", "alpha", "rotation"], "Equating."),
        mc("Quick reference", "The graded response model is for items with", "ordered response categories", ["only right and wrong", "no response", "open text"], "Samejima."),
      ],
    },
    {
      id: "test-fairness-bias-dif-invariance",
      subject: "Psychology",
      stage: "Graduate",
      title: "Test Fairness: Bias, Differential Item Functioning and Invariance",
      keywords: ["test bias and test fairness", "cleary regression model of predictive bias", "differential item functioning", "mantel haenszel dif", "scalar invariance of tests", "adverse impact four fifths rule", "bias versus group differences", "algorithmic fairness and calibration", "threat and test performance meta analysis", "health risk algorithm bias", "universal design and test accommodations"],
      theoryHeading: "Theory and evidence",
      intro: [
        "Tests are used to make decisions about admission, hiring, diagnosis and placement, so the question of whether they are **fair** has scientific and ethical sides. Psychometrics distinguishes **test bias**, a technical property that can be studied, from **fairness**, a broader judgment about how scores are used.",
        "A key point is that a **difference between group averages is not itself evidence of bias**. Groups can differ in an attribute for many reasons, including unequal opportunities, and the test might measure the difference accurately. Bias means that scores have **different meaning** for different groups, for instance that the same score predicts different outcomes or that items work differently for people at the same level.",
        "The research focuses on three forms of evidence: **predictive bias** (does the score predict equally for each group?), **item bias** (differential item functioning) and **structural bias** (does the test measure the same construct in each group, i.e. measurement invariance?). Each can be tested, and fairness in use also depends on consequences.",
      ],
      key: [
        "**Predictive bias (Cleary model):** a test is unbiased if one regression line of the criterion on the test score predicts equally for all groups. Different **intercepts** or **slopes** across groups indicate bias.",
        "**Differential item functioning (DIF):** an item shows DIF if people of equal standing on the trait but from different groups have different probabilities of a given response. **Uniform** DIF shifts the item's difficulty and **non-uniform** DIF changes its discrimination.",
        "**Measurement invariance:** the same factor structure (configural), loadings (metric) and intercepts (scalar) hold across groups, so that scores can be compared.",
        "**Impact versus bias:** **adverse impact** is a difference in selection rates, commonly judged by the **four-fifths rule** (the selection rate for a group below $80\\%$ of the highest group's rate is a sign of adverse impact). It is not proof of bias, but it calls for evidence that the practice is job-related.",
        "**Fairness criteria for algorithms:** calibration (a score means the same risk in every group) and equal error rates cannot generally be satisfied together when base rates differ.",
      ],
      theory: [
        "**Sources of bias.** Item content that is more familiar to some groups, language and reading demands that are irrelevant to the construct, testing conditions, scoring and cultural differences in response style can add irrelevant variance for some groups (**construct-irrelevant variance**). Missing content that matters for some groups is another route (construct underrepresentation).",
        "**How DIF is detected.** Examinees are matched on total score (or on estimated $\\theta$), and the probability of a correct response is compared between a **reference** group and a **focal** group. Methods include **Mantel-Haenszel**, logistic regression and IRT-based comparisons of item curves. Flagged items are reviewed by content experts, because a statistical difference may reflect a valid difference in the construct and not bias.",
        "**Predictive bias and the Cleary model.** If a group's actual criterion scores are systematically above the common line, the test **underpredicts** them, and below it, the test **overpredicts**. For decisions like admission, underprediction harms the group, while overprediction advantages it relative to its actual performance. Differences in reliability and in omitted predictors can also produce apparent bias.",
        "**Validity of the criterion and of the label.** A test can be unbiased on its own terms and still produce unfair outcomes when the criterion is itself biased or when an algorithm's target is a poor proxy for the real need.",
        "**Accommodations and design.** Universal design, plain language, extra time for those with documented needs and translation procedures that include back-translation and invariance testing aim to reduce construct-irrelevant barriers without changing what is measured.",
      ],
      proofs: [
        "**The Cleary model (1968).** Cleary examined the prediction of college grades from admissions tests for Black and white students and defined bias as a systematic error of prediction for a group, given by the common regression line. This definition is still the one used in professional standards.",
        "**Findings on prediction (1979 to 2010).** Hunter, Schmidt and Hunter (1979) and many later reviews found that for cognitive ability tests, slope differences were rare and intercept differences were common, with the common line typically **overpredicting** the criterion performance of Black and Hispanic groups slightly. Aguinis, Culpepper and Pierce (2010) argued that the reviews had lacked statistical power to detect slope differences and that the interpretation needs care. The overall picture is that gross underprediction is not usually found, while group differences in scores still produce adverse impact.",
        "**DIF methods (1988 to 1999).** Holland and Thayer's Mantel-Haenszel procedure, adopted by the Educational Testing Service, expresses DIF as $\\Delta_{MH} = -2.35 \\ln \\alpha_{MH}$ on a delta scale. Items are classed as negligible (A), moderate (B) or large (C), with C items requiring review. Zumbo (1999) showed that logistic regression can detect both uniform and non-uniform DIF. A flagged item is not necessarily biased, because the difference could reflect a real difference in what the item measures.",
        "**Invariance of measurement (1993, 2016).** Meredith formalized the levels of measurement invariance. Putnick and Bornstein (2016) reviewed articles testing invariance and found that the practice varied a great deal, that full scalar invariance often failed and that many studies compared means anyway. Partial invariance and Bayesian approximate methods are active areas.",
        "**Gains that are not gains (2004).** Wicherts and colleagues tested invariance across generations of IQ test takers and found that the Flynn effect did not follow the pattern expected of gains in a common ability, which is an example of how a failure of invariance changes the interpretation of score differences across groups or over time.",
        "**Threat and test performance (1995, 2015).** Steele and Aronson found that Black students performed worse on a difficult verbal test when it was presented as diagnostic of ability, which suggested that situational threat could depress scores. Flore and Wicherts (2015) conducted a meta-analysis of studies of gender and math and found a small average effect that was reduced when adjusted for publication bias. Whether the effects operate outside the laboratory remains debated.",
        "**A biased label in a health algorithm (2019).** Obermeyer and colleagues examined a widely used algorithm that predicted which patients needed extra care by predicting their **costs**. At the same risk score, Black patients were considerably sicker than white patients, because less money had been spent on them at the same level of need. Replacing the target with a measure of health would have increased the share of Black patients selected for the program from about $18\\%$ to about $47\\%$. The case shows that a prediction can be accurate for its stated target and still be unfair because the target was a poor proxy for the construct.",
        "**Trade-offs in fair classification (2016, 2017).** Kleinberg, Mullainathan and Raghavan and Chouldechova showed mathematically that when the base rates of an outcome differ between groups, a risk score cannot at once be calibrated within groups and have equal false-positive and false-negative rates, unless prediction is perfect. This means that fairness criteria involve choices about values, not only technical ones.",
      ],
      example: [
        "**Four-fifths rule.** Group A has $60$ of $100$ applicants selected ($60\\%$) and group B has $36$ of $100$ ($36\\%$). The ratio is $\\dfrac{.36}{.60} = .60$, below $.80$, which suggests adverse impact and calls for evidence of job-relatedness. It does not show that the test is biased.",
        "**Mantel-Haenszel.** Matched on total score, an item has a common odds ratio $\\alpha_{MH} = 2$ favoring the reference group. Then $\\Delta_{MH} = -2.35 \\ln 2 = -2.35 \\times 0.693 \\approx -1.63$, which is in the range ($|\\Delta| \\geq 1.5$) for large (C-level) DIF if statistically significant.",
        "**Uniform DIF in IRT.** For a reference group an item has $a = 1.2$ and $b = 0$, and for the focal group $b = 0.6$. At $\\theta = 0$ the reference probability is $.50$ and the focal probability is $\\dfrac{1}{1 + e^{1.2 \\times 0.6}} = \\dfrac{1}{1 + 2.05} \\approx .33$: equally able people have different chances.",
        "**Cleary model.** Using the common line, a test score of $5$ predicts a criterion of $3.5$. If group A's actual average at that score is $4.0$, the test underpredicts group A by $0.5$.",
      ],
      mistakes: [
        "Treating a **group mean difference** as evidence of bias, or as evidence that there is none.",
        "Treating a **DIF flag** as proof that an item is unfair. Content review is needed.",
        "Assuming that a **statistically unbiased** test is automatically fair in use.",
        "Comparing group means without checking **measurement invariance**.",
        "Believing that all **fairness criteria** for algorithms can be satisfied at the same time.",
      ],
      formulas: [
        "Cleary: bias if group intercept or slope differs from the common line",
        "adverse impact ratio $= \\dfrac{\\text{selection rate (group)}}{\\text{selection rate (highest group)}}$; below $.80$ flags impact",
        "$\\Delta_{MH} = -2.35 \\ln \\alpha_{MH}$; large DIF (C) if $|\\Delta_{MH}| \\geq 1.5$ and significant",
        "invariance: configural $\\to$ metric $\\to$ scalar",
      ],
      deep: {
        intro: [
          "**Stages of fairness review.** Good practice includes expert review of item content, pilot testing with diverse groups, DIF analysis, studies of predictive bias and monitoring of outcomes after use.",
          "**Language and translation.** Tests used across languages require careful adaptation, not just translation, followed by tests of invariance and, where possible, equivalence studies with bilingual participants.",
          "**Consequences.** Whether a test is fair also depends on the alternatives. Removing a test may increase or decrease fairness depending on what replaces it, so comparisons should be against real alternatives.",
        ],
        key: [
          "**Construct-irrelevant variance:** score variance due to something other than the intended construct.",
          "**Test adaptation:** adjusting a test for another language and culture, with evidence of equivalence.",
          "**Differential prediction:** different predictions of the criterion for different groups.",
        ],
        example: [
          "**Irrelevant variance.** A math word problem with complex wording that adds a reading demand.",
          "**Adaptation.** A questionnaire translated, back-translated and checked for invariance.",
          "**Differential prediction.** The same score predicts a higher grade for one group than another.",
        ],
        mistakes: [
          "Translating items literally and assuming equivalence.",
          "Evaluating fairness without comparing to the alternatives to testing.",
          "Treating one DIF method as sufficient.",
        ],
        formulas: [
          "score $=$ construct $+$ irrelevant variance $+$ error",
          "equivalence evidence: invariance, bilingual studies, expert review",
          "fairness judgment $=$ technical evidence $+$ consequences $+$ values",
        ],
      },
      quiz: [
        mc("Basics", "A difference in group averages on a test is", "not by itself evidence of test bias", ["proof of bias", "proof of fairness", "impossible"], "Scores could reflect real differences."),
        mc("Basics", "Differential item functioning means equally able people from different groups have", "different probabilities of success on an item", ["identical scores", "no responses", "the same test"], "Matched on the trait."),
        mc("Key ideas", "In the Cleary model, predictive bias exists if", "group regression lines differ from the common line", ["groups differ in mean", "the test is long", "items are easy"], "Intercept or slope."),
        mc("Key ideas", "The four-fifths rule compares", "selection rates between groups", ["item difficulties", "reliabilities", "factor loadings"], "Below 80% flags impact."),
        mc("Worked examples", "Selection rates of $60\\%$ and $36\\%$ give a ratio of", ".60, below the .80 flag", [".96", "1.67", ".24"], "$.36/.60$."),
        mc("Worked examples", "A Mantel-Haenszel odds ratio of $2$ gives $\\Delta_{MH}$ of about", "-1.63", ["-0.69", "+2.35", "-4.7"], "$-2.35 \\ln 2$."),
        mc("Worked examples", "If the common line predicts $3.5$ but group A's actual average is $4.0$, the test", "underpredicts group A", ["overpredicts group A", "is unbiased", "is unreliable"], "Actual above predicted.", true),
        mc("Theory and evidence", "Reviews of cognitive tests have commonly found the common line", "slightly overpredicts for some minority groups", ["underpredicts severely", "is always exact", "is unrelated to performance"], "Intercept differences."),
        mc("Theory and evidence", "In Obermeyer and colleagues' study, the health algorithm was biased because its target was", "cost, a poor proxy for health need", ["age", "race", "location"], "Less spending at the same need."),
        mc("Theory and evidence", "Kleinberg and Chouldechova showed that when base rates differ, calibration and equal error rates", "cannot both hold in general", ["always both hold", "are identical", "are irrelevant"], "Fairness criteria conflict.", true),
        mc("Common mistakes", "A DIF flag proves an item is unfair", "false: expert review is needed", ["true", "true if C-level", "true for easy items"], "Differences could be construct-relevant."),
        mc("Common mistakes", "A test with no statistical bias is automatically fair in use", "false: criterion, labels and consequences matter", ["true", "true for adaptive tests", "true for short tests"], "Fairness is broader."),
        mc("Common mistakes", "Comparing group means without testing invariance", "risks comparing different constructs", ["is always fine", "is required by law", "proves equal ability"], "Scalar invariance.", true),
        mc("Quick reference", "Score variance due to something other than the intended construct is", "construct-irrelevant variance", ["reliability", "communality", "information"], "A source of bias."),
        mc("Quick reference", "The group whose item responses are compared against in DIF is the", "reference group", ["focal group only", "control group only", "random group"], "Versus the focal group."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const variance = (() => {
    const bar = (y, r, name) => rect(110, y, 400 * r, 34, "fg-fill-a", 4) + rect(110 + 400 * r, y, 400 * (1 - r), 34, "fg-fill-b", 4) + text(104, y + 22, name, label("fg-t", "end", 11)) + text(110 + 200 * r, y + 22, "true " + Math.round(r * 100) + "%", label("fg-t", "middle", 11)) + text(110 + 400 * r + 200 * (1 - r), y + 22, (r <= 0.8 ? "error " : "") + Math.round((1 - r) * 100) + "%", label("fg-t", "middle", 11));
    return FG.svg(
      text(280, 16, "Reliability is the true-score share of observed variance", label("fg-ta", "middle", 13)) +
      bar(34, 0.5, "r = .50") + bar(84, 0.75, "r = .75") + bar(134, 0.9, "r = .90") +
      text(310, 196, "observed variance = true variance + error variance", label("fg-tm", "middle", 11)),
      "Three stacked bars showing observed variance split into true score variance and error variance for reliabilities of point five, point seven five and point nine", { w: 560, h: 208 });
  })();
  const alphaCurve = (() => {
    const c = chart({ x: [0, 42], y: [0, 1.1], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const a = (k) => (k * 0.25) / (1 + (k - 1) * 0.25);
    return c.wrap(c.axes({ xlabel: "number of items (k)", ylabel: "alpha", origin: false, xticks: [[8], [12], [20], [30], [40]], yticks: [[0.25], [0.5], [0.75], [1]] }) +
      c.curve((k) => a(Math.max(k, 1)), "fg-a", { from: 1, to: 42 }) + c.line(0, 0.8, 42, 0.8, "fg-grid", true) + c.line(8, 0, 8, a(8), "fg-grid", true) + c.line(12, 0, 12, a(12), "fg-grid", true) +
      c.text(9, 0.62, "8 items: .73", label("fg-tb", "start", 11)) + c.text(13, 0.72, "12 items: .80", label("fg-ta", "start", 11)),
      "A curve of Cronbach alpha rising with the number of items when the average inter item correlation is point two five: about point seven three at eight items and point eight at twelve items");
  })();
  FIGURES["psychometric-reliability-validity-theory"] = [
    { section: "Key ideas", caption: "Higher reliability means a larger true-score share of the variance.", svg: variance },
    { section: "Worked examples", caption: "Alpha rises with test length (average inter-item r = .25): 8 items give .73 and 12 give .80.", svg: alphaCurve },
  ];

  const path = (() => {
    const loads = [".7", ".6", ".5"];
    let inner = text(280, 16, "A one-factor model with three items", label("fg-ta", "middle", 14)) + circle(80, 112, 38, "fg-fill-d") + text(80, 117, "Factor", label("fg-t", "middle", 13));
    loads.forEach((l, i) => {
      const y = 44 + i * 68;
      inner += rect(240, y, 100, 40, "fg-fill-a", 8) + text(290, y + 25, "Item " + (i + 1) + " (λ = " + l + ")", label("fg-t", "middle", 11)) + line(116, 104 + (i - 1) * 14, 238, y + 20, "fg-ink") +
        arrow(400, y + 20, 342, y + 20, "fg-ink") + circle(420, y + 20, 16, "fg-fill-b") + text(420, y + 24, "e", label("fg-t", "middle", 11)) + text(470, y + 24, "uniqueness " + (1 - Number(l) * Number(l)).toFixed(2), label("fg-tm", "start", 10));
    });
    return FG.svg(inner, "A path diagram with one latent factor pointing to three items with loadings point seven, point six and point five, and an error term pointing into each item", { w: 580, h: 234 });
  })();
  const scree = (() => {
    const c = chart({ x: [0, 7], y: [0, 3.3], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const obs = [2.9, 1.15, 1.05, 0.5, 0.3, 0.1], rnd = [1.35, 1.2, 1.08, 0.92, 0.8, 0.65];
    let segs = "";
    for (let i = 0; i < 5; i++) segs += c.line(i + 1, obs[i], i + 2, obs[i + 1], "fg-a") + c.line(i + 1, rnd[i], i + 2, rnd[i + 1], "fg-b", true);
    return c.wrap(c.axes({ xlabel: "factor number", ylabel: "eigenvalue", origin: false, xticks: [[1], [2], [3], [4], [5], [6]], yticks: [[1], [2], [3]] }) + segs +
      obs.map((v, i) => c.text(i + 1, v - 0.08, "●", label("fg-ta", "middle", 12))).join("") + rnd.map((v, i) => c.text(i + 1, v - 0.08, "○", label("fg-tb", "middle", 12))).join("") +
      c.line(0, 1, 7, 1, "fg-grid", true) +
      c.text(2.6, 2.6, "observed (solid)", label("fg-ta", "start", 11)) + c.text(2.6, 2.3, "random data (dashed)", label("fg-tb", "start", 11)) + c.text(6.9, 1.1, "Kaiser = 1", label("fg-tm", "end", 10)),
      "A scree plot of observed eigenvalues two point nine, one point one five, one point zero five, point five, point three and point one against a dashed parallel analysis line from random data, where only the first observed eigenvalue clearly exceeds the random value");
  })();
  FIGURES["factor-analysis-measurement-models"] = [
    { section: "Key ideas", caption: "Loadings, and the uniqueness (1 minus squared loading) for each item.", svg: path },
    { section: "Worked examples", caption: "Kaiser retains 3 factors; parallel analysis (random-data eigenvalues) retains only 1.", svg: scree },
  ];

  const icc = (() => {
    const c = chart({ x: [-3, 3], y: [0, 1.12], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const p = (a, b) => (t) => 1 / (1 + Math.exp(-a * (t - b)));
    return c.wrap(c.axes({ xlabel: "trait level (θ)", ylabel: "probability of success", origin: false, xticks: [[-2], [0], [2]], yticks: [[0.5], [1]] }) +
      c.line(-3, 0.5, 3, 0.5, "fg-grid", true) + c.curve(p(1, -1), "fg-a", { from: -3, to: 3 }) + c.curve(p(1, 0), "fg-c", { from: -3, to: 3 }) + c.curve(p(2, 1), "fg-b", { from: -3, to: 3 }) +
      c.text(-2.9, 0.66, "easy (b = -1)", label("fg-ta", "start", 11)) + c.text(0.1, 0.9, "medium (b = 0)", label("fg-tc", "end", 11)) + c.text(1.2, 0.3, "hard, steep (b = 1, a = 2)", label("fg-tb", "start", 11)),
      "Three item characteristic curves: an easy item centered at minus one, a medium item centered at zero and a hard, steeper item centered at one");
  })();
  const info = (() => {
    const c = chart({ x: [-3, 3], y: [0, 0.65], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const I = (a, b) => (t) => { const P = 1 / (1 + Math.exp(-a * (t - b))); return a * a * P * (1 - P); };
    return c.wrap(c.axes({ xlabel: "trait level (θ)", ylabel: "item information", origin: false, xticks: [[-2], [0], [2]], yticks: [[0.2], [0.4], [0.6]] }) +
      c.curve(I(1.5, 0), "fg-a", { from: -3, to: 3 }) + c.curve(I(0.8, 1), "fg-b", { from: -3, to: 3 }) +
      c.text(-0.2, 0.6, "a = 1.5, b = 0: peak .5625", label("fg-ta", "end", 11)) + c.text(2.9, 0.44, "a = 0.8, b = 1: peak .16", label("fg-tb", "end", 11)),
      "Two item information curves: a highly discriminating item peaking at about point five six at trait level zero, and a weakly discriminating harder item peaking at about point one six at trait level one");
  })();
  FIGURES["item-response-theory-models-adaptive-testing"] = [
    { section: "Key ideas", caption: "Item characteristic curves differ in difficulty (location) and discrimination (steepness).", svg: icc },
    { section: "Worked examples", caption: "Item information peaks at the difficulty and is larger for more discriminating items (a squared over 4).", svg: info },
  ];

  const cleary = (() => {
    const c = chart({ x: [0, 10], y: [0, 8], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "test score", ylabel: "criterion (such as grade)", origin: false, xticks: [[2], [4], [6], [8]], yticks: [[2], [4], [6]] }) +
      c.line(0, 1, 10, 6, "fg-grid") + c.line(0, 1.5, 10, 6.5, "fg-a") + c.line(0, 0.5, 10, 5.5, "fg-b") +
      c.line(5, 0, 5, 4, "fg-grid", true) +
      c.text(0.2, 7.3, "group A's own line (higher)", label("fg-ta", "start", 11)) + c.text(0.2, 6.7, "common line", label("fg-tm", "start", 11)) + c.text(6.2, 3.2, "group B's own line (lower)", label("fg-tb", "start", 11)),
      "A regression plot with a common line, a higher line for group A showing the test underpredicts group A, and a lower line for group B showing the test overpredicts group B");
  })();
  const dif = (() => {
    const c = chart({ x: [-3, 3], y: [0, 1.12], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const p = (a, b) => (t) => 1 / (1 + Math.exp(-a * (t - b)));
    return c.wrap(c.axes({ xlabel: "trait level (θ), equally able people at the same point", ylabel: "probability of success", origin: false, xticks: [[-2], [0], [2]], yticks: [[0.5], [1]] }) +
      c.curve(p(1.2, 0), "fg-a", { from: -3, to: 3 }) + c.curve(p(1.2, 0.6), "fg-b", { from: -3, to: 3 }) +
      c.line(0, 0, 0, 0.5, "fg-grid", true) + c.line(-3, 0.33, 0, 0.33, "fg-grid", true) + c.line(-3, 0.5, 0, 0.5, "fg-grid", true) +
      c.text(-2.9, 0.58, "reference: .50", label("fg-ta", "start", 11)) + c.text(-2.9, 0.4, "focal: .33", label("fg-tb", "start", 11)) +
      c.text(-2.9, 1.06, "reference group", label("fg-ta", "start", 11)) + c.text(-2.9, 0.9, "focal group", label("fg-tb", "start", 11)),
      "Two item characteristic curves for a reference group and a focal group, where the focal curve is shifted to the right so that equally able people at theta zero have a success probability of point five for the reference group and point three three for the focal group");
  })();
  FIGURES["test-fairness-bias-dif-invariance"] = [
    { section: "Key ideas", caption: "Predictive bias in the Cleary model: group lines differ from the common line (illustrative).", svg: cleary },
    { section: "Worked examples", caption: "Uniform DIF: at the same trait level the focal group has a lower chance (.33 versus .50).", svg: dif },
  ];
})();
