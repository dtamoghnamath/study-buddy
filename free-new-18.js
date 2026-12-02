// Free-response questions for guides added after the first library (batch 18: psychology, graduate, psychometrics).

Object.assign(FREE_RESPONSE, {
  "psychometric-reliability-validity-theory": [
    fr(
      "A scale with $k = 8$ items and an average inter-item correlation of $.25$ is used. Calculate its standardized alpha, say how many items would be needed to reach $.80$, and explain two reasons why a high alpha is not enough to show that the scale is good.",
      "Standardized alpha is $\\alpha = \\dfrac{k\\bar r}{1 + (k-1)\\bar r} = \\dfrac{8(.25)}{1 + 7(.25)} = \\dfrac{2}{2.75} \\approx .73$. By the Spearman-Brown prophecy formula, the length factor needed to reach a target $\\rho^*$ from $\\rho$ is $\\dfrac{\\rho^*(1 - \\rho)}{\\rho(1 - \\rho^*)} = \\dfrac{.80(.27)}{.73(.20)} \\approx 1.5$, so about $12$ items are needed, if the new items are similar to the old.",
      "First, alpha depends heavily on the **number of items**, so a long scale can have a high alpha even when the average inter-item correlation is low and the items are only weakly related. Second, alpha is not an index of **unidimensionality**: a scale with two or more distinct factors can still have a high alpha, so it does not show that the items measure a single construct. Alpha also assumes items with equal loadings (tau-equivalence), and omega is usually a better coefficient when loadings differ.",
      "Third, reliability is not **validity**. A scale can be internally consistent and still measure the wrong thing, or reflect a response style. Validity needs separate evidence such as relations with other constructs and criteria, which is why the standards ask for several kinds of evidence for the specific use.",
    ),
    fr(
      "The observed correlation between two scales is $.30$ and their reliabilities are $.60$ and $.70$. Compute the correlation corrected for attenuation, and discuss when this correction is useful and when it can mislead.",
      "The corrected correlation is $\\dfrac{r_{XY}}{\\sqrt{r_{XX}\\, r_{YY}}} = \\dfrac{.30}{\\sqrt{.60 \\times .70}} = \\dfrac{.30}{.648} \\approx .46$. It estimates the correlation between the **true scores**, that is, what the correlation would be if both measures were free of random error.",
      "The correction is useful for understanding the relationship between constructs when the measures are unreliable, because the observed correlation underestimates it, and for judging whether a weak correlation is due to poor measurement. It also shows that the highest possible observed correlation between these two scales is $\\sqrt{.60 \\times .70} \\approx .65$, even when the constructs are perfectly related.",
      "It can mislead if the reliabilities are poorly estimated (for example underestimated, which can push the corrected value above $1$), if the error is not random (for example shared method variance), or if it is used to claim a larger effect than the data support. The corrected value is a theoretical estimate with greater uncertainty, so it should be reported together with the observed value and its interval.",
    ),
  ],
  "factor-analysis-measurement-models": [
    fr(
      "Six items have eigenvalues $2.9, 1.15, 1.05, .5, .3, .1$ and the eigenvalues from random data are $1.35, 1.20, 1.08, .92, .80, .65$. How many factors do the Kaiser rule and parallel analysis suggest, and which is preferable?",
      "The Kaiser rule keeps factors with eigenvalues above $1$, which gives three factors ($2.9$, $1.15$, $1.05$). Parallel analysis keeps factors whose eigenvalue exceeds the corresponding eigenvalue from random data: $2.9 > 1.35$ is retained, but $1.15 < 1.20$ and $1.05 < 1.08$, so only one factor is retained.",
      "Parallel analysis is generally preferable. The Kaiser rule is arbitrary, because even random data with correlations produce some eigenvalues above $1$ in samples of finite size, so it tends to over-extract factors. Parallel analysis builds in the effect of sampling variation. Simulation studies find that it is on average the most accurate of the common methods.",
      "The result should still be checked against interpretability and theory, for example by examining solutions with one, two and three factors, and by testing the preferred structure in a new sample with confirmatory analysis.",
    ),
    fr(
      "Explain why the Wicherts and colleagues study of the Flynn effect is an example of the importance of measurement invariance, and what invariance levels are needed to compare group means.",
      "The Flynn effect is the rise in IQ test scores across generations. To interpret it as a rise in a common ability, the test must measure the same construct in the same way in each cohort. Wicherts and colleagues tested this with multigroup factor analysis and found that cohorts did not show measurement invariance: the relationships between the observed tests and the latent ability differed across cohorts. So the gains could not be interpreted as increases in the same underlying ability, and some of them reflected changes in how specific tests function.",
      "To compare **factor means** between groups or times, one needs at least **partial scalar invariance**. **Configural** invariance means the same pattern of loadings, **metric** invariance means equal loadings (so the units of the factor are the same) and **scalar** invariance means equal intercepts (so that a given factor level produces the same expected item score). Without scalar invariance, group differences in item scores may come from the way items work and not from differences in the trait.",
      "The practical lesson is to test invariance before comparing groups, report partial invariance when only some items fail, and not to treat a difference in total scores as a difference in the construct without such evidence.",
    ),
  ],
  "item-response-theory-models-adaptive-testing": [
    fr(
      "An item has discrimination $a = 1.5$ and difficulty $b = 0$ in a 2PL model. Calculate the probability of success for a person with $\\theta = 1$, the information of the item at $\\theta = 0$, and the number of such items needed for a standard error of $0.30$ at $\\theta = 0$.",
      "The probability is $P = \\dfrac{1}{1 + e^{-a(\\theta - b)}} = \\dfrac{1}{1 + e^{-1.5}} = \\dfrac{1}{1 + .223} \\approx .82$. The information is $I(\\theta) = a^2 P(1 - P)$, and at $\\theta = b = 0$ we have $P = .5$, so $I = 1.5^2 \\times .25 = .5625$.",
      "The standard error is $SE = 1/\\sqrt{I_{\\text{test}}}$. For $SE = 0.30$ we need $I_{\\text{test}} = 1/.09 \\approx 11.1$. Since test information is the sum of item information, we need about $11.1 / .5625 \\approx 20$ items of this quality, all with difficulty near $\\theta = 0$.",
      "This shows how IRT supports test design: items with high discrimination and difficulty close to the target level give the most information, so a test can reach a given precision with fewer items than a set of poorly targeted items. In computerized adaptive testing, this is done automatically by picking each next item near the current estimate.",
    ),
    fr(
      "Compare classical test theory and item response theory in how they treat reliability, item difficulty and sample dependence. When would IRT be especially valuable?",
      "In classical test theory, reliability is a single coefficient for a test in a population, and error is assumed to be the same for everybody. Item difficulty is the proportion correct in the sample, so it depends on who happened to take the test. Person scores are tied to the particular set of items, so scores from different forms are not directly comparable.",
      "In IRT, each item has parameters (difficulty, discrimination, guessing) on the same scale as the person's trait level $\\theta$. Precision is described by an **information function** that varies with $\\theta$, so a test can be accurate for some levels and not for others. If the model fits, item parameters do not depend on the sample, and person estimates do not depend on the items, so forms can be linked and tests tailored to each person.",
      "IRT is especially valuable for adaptive testing, for item banks where forms must be equated, for finding items that function differently across groups (DIF), and for scales that must measure precisely near a cutoff. Its costs are stronger assumptions (unidimensionality, local independence), larger samples for stable estimates and more complex software.",
    ),
  ],
  "test-fairness-bias-dif-invariance": [
    fr(
      "A company hires from two groups of $100$ applicants each. $60$ of group A and $36$ of group B are selected. Calculate the adverse impact ratio, say what it indicates, and explain why it does not by itself show that the test is biased.",
      "The selection rates are $60\\%$ and $36\\%$, so the adverse impact ratio is $\\dfrac{.36}{.60} = .60$. This is below the four-fifths ($.80$) guideline, which is a sign of **adverse impact**: the practice has a substantially different effect on the groups, and the employer must then show that the test is job-related and consistent with business necessity, and consider alternatives with less impact.",
      "Adverse impact is a difference in **outcomes**, not a finding of **bias**. The difference could arise because the groups truly differ in the job-relevant attribute (perhaps because of unequal opportunities earlier), in which case the test may measure the difference accurately. Bias is about the **meaning** of scores: whether the test predicts job performance differently for the groups (the Cleary model), whether items function differently for equally able people (DIF), or whether the test measures the same construct in each group (invariance).",
      "So the ratio is a screening statistic that triggers the need for evidence about validity and bias, and a full fairness judgment also considers the consequences of using the test compared with realistic alternatives.",
    ),
    fr(
      "In Obermeyer and colleagues' study, a health algorithm trained to predict costs under-selected Black patients for extra care. Explain this as a problem of construct validity and of fairness, and say what the fix was.",
      "The algorithm's aim was to find patients who need extra care, but it was trained to predict future **cost**, taking cost as a proxy for health need. Because less money is typically spent on Black patients at the same level of illness (because of unequal access and other barriers), the algorithm gave Black patients lower risk scores than equally sick white patients. At the same risk score, Black patients were considerably sicker.",
      "This is a **construct validity** problem: the label (cost) does not measure the construct (need) equally well in the two groups, so scores have a different meaning for each. It is also a fairness problem because the decisions based on the scores systematically disadvantaged one group, even though the algorithm did not use race and was well calibrated for its stated target of cost.",
      "The fix was to change the target to a more direct measure of health (such as the number of active chronic conditions) or to combine measures, which in the researchers' analysis would have raised the share of Black patients selected from about $18\\%$ to about $47\\%$. The lesson is that the choice of the criterion is a validity and fairness decision, and that checking the performance of a model by group at the same level of the true construct can reveal bias that overall accuracy hides.",
    ),
  ],
});
