// Free-response questions for guides added after the first library (batch 20: psychology, graduate, methods and statistics).

Object.assign(FREE_RESPONSE, {
  "mixed-effects-models-clustering-shrinkage": [
    fr(
      "Between-class variance is $\\tau^2 = 4$ and within-class variance is $\\sigma^2 = 16$. Calculate the intraclass correlation and the design effect for classes of $21$ students, and explain what happens if the clustering is ignored in a comparison of two teaching methods assigned to whole classes.",
      "The intraclass correlation is $\\rho = \\dfrac{\\tau^2}{\\tau^2 + \\sigma^2} = \\dfrac{4}{20} = .20$. The design effect is $1 + (m - 1)\\rho = 1 + 20(.20) = 5$, so each class of $21$ students carries information equivalent to a much smaller number of independent observations, and a sample of $2{,}100$ students is worth only about $420$.",
      "If the methods are assigned to whole classes and the analysis treats the $2{,}100$ students as independent, the standard error of the treatment effect is too small by a factor of about $\\sqrt{5} \\approx 2.2$, so a difference that is within chance can appear significant. The false-positive rate is much higher than $5\\%$. In such a design, the number of **classes** rather than the number of students is what limits the precision.",
      "A mixed-effects model with a random intercept for class (or an analysis of class means) gives the correct standard error. Increasing the number of classes improves precision much more than increasing the number of students per class.",
    ),
    fr(
      "A class of $10$ students has a mean of $80$, the grand mean is $70$, and the variance components are $\\tau^2 = 25$ and $\\sigma^2 = 100$. Calculate the shrunken estimate for the class, and explain why shrinkage improves predictions on average, citing the Efron and Morris batting averages example.",
      "The reliability of a class mean based on $n = 10$ students is $\\lambda = \\dfrac{\\tau^2}{\\tau^2 + \\sigma^2/n} = \\dfrac{25}{25 + 10} \\approx .71$. The shrunken estimate is $70 + .71(80 - 70) \\approx 77.1$, between the raw class mean and the grand mean. With larger classes the sampling error is smaller, $\\lambda$ is nearer $1$, and the estimate moves closer to the raw mean.",
      "A raw class mean contains both the class's true level and sampling error. Extreme raw means are more likely to include large error in the extreme direction, so they tend to be less extreme when remeasured (regression to the mean). Shrinking each mean by the share of its variance that is error takes this into account, so predictions have smaller total error than using the raw means.",
      "Efron and Morris used the batting averages of $18$ baseball players after $45$ at-bats to predict their averages for the rest of the season. Estimates shrunk toward the group mean predicted the later averages with total squared error roughly a third that of the raw averages. This shows that partial pooling borrows strength from the other units, and a mixed-effects model does this automatically.",
    ),
  ],
  "meta-analysis-heterogeneity-publication-bias": [
    fr(
      "Three studies have effect sizes $d = .5, .3, .1$ with sampling variances $.04, .02, .01$. Compute the fixed-effect pooled estimate, and the $Q$ and $I^2$ statistics. Explain what the random-effects model would change.",
      "The weights are $w = 1/v = 25, 50, 100$, summing to $175$. The pooled estimate is $\\dfrac{25(.5) + 50(.3) + 100(.1)}{175} = \\dfrac{37.5}{175} \\approx .214$, with a standard error of $1/\\sqrt{175} \\approx .076$. The heterogeneity statistic is $Q = 25(.286)^2 + 50(.086)^2 + 100(-.114)^2 \\approx 2.05 + 0.37 + 1.30 = 3.72$ with $df = 2$, so $I^2 = \\dfrac{3.72 - 2}{3.72} \\approx 46\\%$, a moderate amount of variation beyond chance.",
      "The random-effects model assumes that true effects vary and estimates their variance, $\\hat\\tau^2 = \\dfrac{Q - df}{\\sum w - \\sum w^2/\\sum w} = \\dfrac{1.72}{100} \\approx .017$. Each weight becomes $1/(v_i + .017)$, giving about $17.5$, $26.9$ and $36.8$. The pooled effect is about $.25$ with a standard error near $.11$.",
      "Compared with the fixed-effect model, the estimate is larger and the interval wider. Small studies (here the one with $d = .5$) count for relatively more, because the added between-study variance reduces the advantage of precise studies. Where heterogeneity is present, the random-effects model is more appropriate, and a prediction interval should be reported.",
    ),
    fr(
      "Carter and McCullough and the Hagger multi-laboratory project examined the ego depletion effect. Explain what each found, what it shows about publication bias in meta-analysis, and why bias-adjustment methods cannot fully solve the problem.",
      "An influential meta-analysis had found a medium-sized effect of prior self-control tasks on later self-control. Carter and McCullough (2014) found that the smallest studies tended to report the biggest effects, a sign of publication bias, and that after adjustment for it, the estimated effect could not be distinguished from zero. Hagger and colleagues (2016) then ran a preregistered replication in $23$ laboratories with a standard protocol, and found an effect near zero (about $d = 0.04$).",
      "This shows that a large literature of significant results can be an artifact of selective publication and flexible analysis, and that the pooled estimate from published studies can be precise but wrong. Preregistered multi-site replications provide an estimate that does not depend on what was published.",
      "Bias-adjustment methods such as trim and fill, PET-PEESE and selection models rely on assumptions about how bias arises, which are often wrong, and they can give different answers. Kvarven and colleagues compared meta-analyses with large replications and found the meta-analytic estimates larger on average, with adjustment only partly helping. The best remedies are preventing the bias with registration and registered reports.",
    ),
  ],
  "bayesian-methods-psychology-bayes-factors": [
    fr(
      "A researcher observes $15$ successes in $20$ trials and tests $H_0: \\theta = .5$ against $H_1: \\theta \\sim \\text{Uniform}(0, 1)$. The exact two-sided $p$ is $.041$. Compute the Bayes factor and interpret the result, then explain what it implies about interpreting $p$ values just below $.05$.",
      "Under $H_1$ the probability of a specific sequence with $15$ successes is $\\int_0^1 \\theta^{15}(1 - \\theta)^5 d\\theta = \\dfrac{15!\\,5!}{21!} = \\dfrac{1}{21\\binom{20}{15}}$. Under $H_0$ it is $.5^{20}$. So $BF_{10} = \\dfrac{2^{20}}{21 \\times 15{,}504} = \\dfrac{1{,}048{,}576}{325{,}584} \\approx 3.2$.",
      "A Bayes factor of about $3$ says the data are about three times as likely under $H_1$ as under $H_0$: between anecdotal and moderate evidence. With equal prior odds, the posterior probability of $H_1$ is about $\\dfrac{3.2}{4.2} \\approx .76$, which is far from conclusive, even though the $p$ value is below $.05$.",
      "This illustrates the finding of Wetzels and colleagues that most results with $.01 < p < .05$ give only anecdotal evidence on the Bayesian scale. A $p$ value near $.05$ is weaker evidence than it appears, partly because $p$ only considers the data under the null. The Bayes factor depends on the prior under $H_1$, so a sensitivity analysis over reasonable priors should accompany it.",
    ),
    fr(
      "Describe how a prior affects a Bayesian analysis, using the beta-binomial example, and discuss one argument for and one against the use of default priors in psychology.",
      "With a $\\text{Beta}(a, b)$ prior and $k$ successes in $n$ trials, the posterior is $\\text{Beta}(a + k, b + n - k)$. The prior acts like $a + b$ extra observations. A flat prior $\\text{Beta}(1, 1)$ with $15$ of $20$ gives $\\text{Beta}(16, 6)$ with mean $.73$. A skeptical prior centered on $.5$ such as $\\text{Beta}(5, 5)$ gives $\\text{Beta}(20, 11)$ with mean $.65$: the estimate is pulled toward the prior mean, and the stronger the prior, the stronger the pull. As the sample grows, the data dominate and different priors converge.",
      "For default priors: they make analyses comparable and avoid the appearance of tuning the prior to the desired result, and they allow researchers without strong prior knowledge to use Bayes factors (for example the Cauchy prior on effect sizes in the JZS $t$ test). Against: the Bayes factor can depend strongly on the prior's width, and a default may not reflect what is plausible in a given field. A very diffuse prior favors the null (Lindley's paradox).",
      "Good practice is to justify the prior using previous research or substantive reasoning, to report a sensitivity analysis showing how conclusions change over plausible priors and to state the prior clearly so that others can use their own.",
    ),
  ],
  "structural-equation-modeling-latent-variables": [
    fr(
      "A model has $\\chi^2 = 30$ with $df = 10$ and $N = 200$. Compute the RMSEA and interpret it. How would the result change if $\\chi^2 = 15$? What are the limitations of using fixed cutoffs for fit indices?",
      "$\\text{RMSEA} = \\sqrt{\\dfrac{\\max(\\chi^2 - df, 0)}{df\\,(N - 1)}} = \\sqrt{\\dfrac{20}{10 \\times 199}} \\approx .10$, which is generally regarded as poor fit (above about $.08$). If $\\chi^2 = 15$, then $\\text{RMSEA} = \\sqrt{\\dfrac{5}{1990}} \\approx .05$, which is usually taken as close fit.",
      "RMSEA measures the misfit per degree of freedom, corrected for sample size. It is an estimate of **approximate** fit: the model need not be exactly right (the chi-square test asks that), but should be close.",
      "Fixed cutoffs, such as those of Hu and Bentler, were derived from simulations of particular models. Marsh, Hau and Wen showed that the sensitivity of indices to misspecification depends on the model and the loadings, so no cutoff works for all. Kenny, Kaniskan and McCoach found that RMSEA is a poor guide for models with few degrees of freedom. The indices should be used as guides, combined with local fit (residuals), theory and comparison with alternatives.",
    ),
    fr(
      "Explain why a well-fitting mediation model estimated from cross-sectional data does not show that $M$ mediates the effect of $X$ on $Y$, and describe what a stronger design would involve.",
      "Fit shows only that the model's implied covariances are close to the observed ones, and an infinite set of alternative models, including ones in which $M$ causes $X$ or in which an unmeasured variable causes all three, implies exactly the same covariances (equivalent models). With all variables measured at once there is nothing in the data to distinguish them. MacCallum and colleagues found that published models usually had many equivalent models that authors did not mention.",
      "Mediation is also a process over time. Maxwell and Cole showed that cross-sectional estimates of the indirect effect can be badly biased, even in the wrong direction, relative to the true longitudinal effect, which depends on the time lags.",
      "A stronger design measures $X$, $M$ and $Y$ at several time points with plausible lags, allows for stable between-person differences (for instance with a random-intercept cross-lagged panel model) and, ideally, randomizes $X$ and manipulates $M$ in a separate experiment. The assumptions about confounding should be stated, and the sample should be large enough to detect small indirect effects, which may need several hundred participants.",
    ),
  ],
});
