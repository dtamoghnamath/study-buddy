// Free-response questions for guides added after the first library (batch 30: statistics, undergraduate, statistical inference).

Object.assign(FREE_RESPONSE, {
  "chi-square-tests-goodness-of-fit-independence": [
    fr(
      "A survey of $200$ students records whether each studies mainly alone or in a group, and whether they passed a test. The counts are: alone-pass $70$, alone-fail $30$, group-pass $60$, group-fail $40$. Test independence at the $5\\%$ level, giving the expected counts, the statistic, the degrees of freedom and a conclusion, and say what the test does not tell you.",
      "Row totals are $100$ and $100$; column totals are $130$ (pass) and $70$ (fail). Each expected count is $\\frac{100\\cdot130}{200}=65$ for the pass cells and $\\frac{100\\cdot70}{200}=35$ for the fail cells, all above $5$.",
      "$X^2=\\frac{(70-65)^2}{65}+\\frac{(30-35)^2}{35}+\\frac{(60-65)^2}{65}+\\frac{(40-35)^2}{35}=\\frac{25}{65}\\cdot2+\\frac{25}{35}\\cdot2\\approx0.769+1.429=2.20$. The degrees of freedom are $(2-1)(2-1)=1$, and the $5\\%$ critical value is $3.84$.",
      "Since $2.20<3.84$ ($p\\approx.14$), we do not reject independence: there is no significant evidence that passing is associated with how students study. This does **not** show that the two are unrelated (the sample may be too small to detect a modest association), and even a significant result would not show that studying in a group **causes** a different pass rate, since students choose how they study.",
    ),
    fr(
      "A geneticist expects offspring in the ratio $9:3:3:1$. Among $160$ offspring the counts are $95,28,29,8$. Carry out the goodness-of-fit test, then explain why the degrees of freedom would be smaller if a parameter had been estimated from the data, and why a statistic that is extremely small is also a reason for suspicion.",
      "The expected counts are $160\\cdot\\frac{9}{16}=90$, $160\\cdot\\frac3{16}=30$, $30$ and $160\\cdot\\frac1{16}=10$. Then $X^2=\\frac{5^2}{90}+\\frac{2^2}{30}+\\frac{1^2}{30}+\\frac{2^2}{10}=0.278+0.133+0.033+0.400\\approx0.84$ with $4-1=3$ degrees of freedom. The $5\\%$ critical value is $7.81$, so the data are consistent with the $9:3:3:1$ ratio.",
      "**Estimated parameters.** The $k-1$ rule assumes the expected counts are fully specified in advance. If we had to estimate $m$ parameters from the same data to compute the expected counts (for example an allele frequency in a Hardy-Weinberg test), the fitted expected counts are pulled toward the observed ones, so the statistic is smaller than it would otherwise be, and the degrees of freedom are reduced to $k-1-m$ to compensate.",
      "**A suspiciously small statistic.** Chance alone produces some deviation between observed and expected counts, so $X^2$ should typically be near its mean $\\text{df}$. A value far below this, over many experiments combined, means the counts agree more closely than chance allows. This is the basis of Fisher's famous criticism of Mendel's data, which suggested the counts had been adjusted, whether deliberately or through unconscious selection.",
    ),
  ],
  "one-way-anova-f-test": [
    fr(
      "Three teaching methods are compared with $5$ students each. The group means are $70,75,80$, the grand mean is $75$, and the within-group sum of squares is $\\text{SSW}=240$. Build the ANOVA table, compute $F$ and $\\eta^2$, and decide at $5\\%$ given that the critical value of $F(2,12)$ is $3.89$.",
      "$\\text{SSB}=5[(70-75)^2+(75-75)^2+(80-75)^2]=5(50)=250$. The degrees of freedom are $k-1=2$ between and $N-k=15-3=12$ within. So $\\text{MSB}=\\frac{250}{2}=125$ and $\\text{MSW}=\\frac{240}{12}=20$.",
      "$F=\\frac{125}{20}=6.25$. Since $6.25>3.89$, we reject $H_0$: the data show that at least one teaching method has a different mean. The total is $\\text{SST}=490$, so $\\eta^2=\\frac{250}{490}\\approx.51$: about half the variation in scores is associated with the method.",
      "The test does not say **which** methods differ. A post hoc procedure such as Tukey's HSD would compare all pairs while controlling the overall error rate. With $\\text{MSW}=20$ and $n=5$, the standard error is $\\sqrt{20/5}=2$, so differences of about $q\\cdot2$ (with $q\\approx3.77$ for $3$ groups and $12$ df, giving roughly $7.5$) are significant: only the $70$ versus $80$ comparison (difference $10$) qualifies.",
    ),
    fr(
      "Prove that $\\text{SST}=\\text{SSB}+\\text{SSW}$, and show that for two groups $F=t^2$. Then explain why running all pairwise $t$ tests instead of ANOVA is a problem when there are $6$ groups.",
      "**Partition.** Write $x_{ij}-\\bar x=(x_{ij}-\\bar x_i)+(\\bar x_i-\\bar x)$ and square: $(x_{ij}-\\bar x)^2=(x_{ij}-\\bar x_i)^2+2(x_{ij}-\\bar x_i)(\\bar x_i-\\bar x)+(\\bar x_i-\\bar x)^2$. Summing over $j$ within group $i$, the cross term is $2(\\bar x_i-\\bar x)\\sum_j(x_{ij}-\\bar x_i)=0$, because deviations from a group's own mean add to zero. Summing over groups gives $\\text{SST}=\\text{SSW}+\\sum_in_i(\\bar x_i-\\bar x)^2=\\text{SSW}+\\text{SSB}$.",
      "**Two groups.** Here $\\bar x=\\frac{n_1\\bar x_1+n_2\\bar x_2}{n_1+n_2}$, which gives $\\text{SSB}=\\frac{n_1n_2}{n_1+n_2}(\\bar x_1-\\bar x_2)^2$ with $k-1=1$ degree of freedom. Also $\\text{MSW}=s_p^2$, the pooled variance. So $F=\\frac{(\\bar x_1-\\bar x_2)^2}{s_p^2\\left(\\frac1{n_1}+\\frac1{n_2}\\right)}=t^2$, the square of the pooled two-sample $t$ statistic, and the two tests give the same $p$-value.",
      "**Six groups.** There are $\\binom62=15$ pairs. If each is tested at $\\alpha=.05$ and all the means are in fact equal, the chance of at least one false positive is about $1-.95^{15}\\approx.54$ (and a little less in reality, because the tests are not independent). ANOVA tests the single overall hypothesis at $\\alpha=.05$, and a post hoc procedure such as Tukey's then compares pairs while holding the overall error rate at $.05$.",
    ),
  ],
  "nonparametric-rank-tests": [
    fr(
      "Seven students take a test before and after a workshop. The score changes are $+4,+7,-2,+5,+1,+6,+3$. Carry out a sign test and a Wilcoxon signed-rank test (exact, two-sided, counting the sign patterns). Compare what each test uses and say which has more power here.",
      "**Sign test.** Six of the seven changes are positive. Under $H_0$, the number positive is Binomial$(7,\\frac12)$, so $P(X\\geq6)=\\frac{7+1}{128}=\\frac{8}{128}$, and the two-sided $p=\\frac{16}{128}=.125$. Not significant at $5\\%$.",
      "**Wilcoxon.** The absolute changes in order are $1,2,3,4,5,6,7$, with ranks $1,\\dots,7$. The only negative change is $-2$, which has rank $2$, so $W^-=2$ and $W^+=26$ (the total is $\\frac{7\\cdot8}{2}=28$). Of the $2^7=128$ equally likely sign patterns, those with $W^-\\leq2$ are the empty set, $\\{1\\}$ and $\\{2\\}$, so $P(W^-\\leq2)=\\frac3{128}$ and the two-sided $p=\\frac6{128}\\approx.047$. This **is** significant at $5\\%$, unlike the sign test.",
      "The sign test uses only the **direction** of each change, discarding how big it is, while the Wilcoxon test also uses the **size** through the ranks. The single decrease was small ($2$, below most of the gains), which the Wilcoxon test takes into account and the sign test cannot. Provided the differences are roughly symmetric, the Wilcoxon test generally has more power, and for normal data it is about $95\\%$ as efficient as the paired $t$ test.",
    ),
    fr(
      "Explain why a rank test is robust to outliers while a $t$ test is not, using the data $A=3,5,7$ and $B=6,8,9,10$ and then replacing $10$ by $1000$. Give $U_A$ in both cases, and say what the Mann-Whitney test is and is not a test of.",
      "**Original data.** In the combined sample $3,5,6,7,8,9,10$ the ranks of $A$ are $1,2,4$, so $R_A=7$ and $U_A=7-\\frac{3\\cdot4}{2}=1$ (and $U_B=12-1=11$).",
      "**With the outlier.** Replacing $10$ by $1000$ leaves the order of the observations unchanged (it was already the largest), so the ranks, $R_A$, $U_A$ and the $p$-value are exactly the same. In contrast the mean of $B$ jumps from $8.25$ to about $255.75$ and its variance explodes, so a $t$ test would find the difference swamped by the enormous standard deviation, and its result changes completely because of a single value.",
      "**What it tests.** The Mann-Whitney test asks whether one group tends to produce larger values than the other, that is, whether $P(X_A>X_B)$ differs from $\\frac12$. It is a test of **medians** only if the two distributions have the same shape and differ by a shift; if the spreads or skewness differ, a significant result can arise even with equal medians. Like all rank tests it still assumes independent observations.",
    ),
  ],
  "p-values-meaning-and-misuse": [
    fr(
      "A study of $10{,}000$ people finds that a supplement raises a test score by $0.4$ points ($p=.002$, standard deviation $12$). Explain what the $p$-value says and what it does not say, compute the standardized effect size, and decide whether the result is important.",
      "**What $p=.002$ says.** If the supplement truly had no effect, results at least this extreme would occur about $0.2\\%$ of the time. So the data are hard to reconcile with exactly zero effect. It does **not** say that the probability that the supplement is ineffective is $0.2\\%$, nor that the effect is large, nor that the result will replicate.",
      "**Effect size.** $d=\\frac{0.4}{12}\\approx0.033$, about a thirtieth of a standard deviation, which is tiny: the score distributions of the two groups overlap almost entirely. With a very large sample, the standard error is small, so even a negligible effect produces a very small $p$-value (the test statistic grows like $\\sqrt n$).",
      "**Importance.** Statistical significance only means the effect is distinguishable from zero. Whether $0.4$ points matters depends on the context (cost, side effects, what the scale means), and by almost any standard it is negligible. A confidence interval, here roughly $0.4\\pm0.26$, would show that the effect is small and well estimated, which is more informative than the $p$-value.",
    ),
    fr(
      "A lab tests $100$ hypotheses of which $90$ are false (the supplement does nothing) and $10$ are true effects, with $\\alpha=.05$ and power $.80$. Find the expected numbers of true and false positives and the share of significant results that are false. Then show why $p$ is uniform under the null and how Bonferroni's correction controls the chance of any false positive.",
      "**Counts.** Of the $90$ null hypotheses, $0.05\\cdot90=4.5$ are expected to be significant (false positives). Of the $10$ real effects, $0.80\\cdot10=8$ are significant (true positives). So $12.5$ results are significant and $\\frac{4.5}{12.5}=36\\%$ of them are false, far more than the $5\\%$ that people often assume $\\alpha$ guarantees. This is the same as $\\frac{\\alpha\\pi_0}{\\alpha\\pi_0+(1-\\beta)(1-\\pi_0)}=\\frac{.045}{.045+.08}$.",
      "**Uniformity.** Suppose the test statistic $T$ has a continuous distribution function $F$ under $H_0$ and $p=1-F(T)$. Then $P(p\\leq u)=P(F(T)\\geq1-u)=u$ because $F(T)$ is uniform on $[0,1]$. Hence $P(\\text{reject}\\mid H_0)=P(p\\leq\\alpha)=\\alpha$ exactly: the $5\\%$ error rate is a property of **one pre-specified test**.",
      "**Bonferroni.** With $m$ tests, each run at level $\\frac\\alpha m$, let $A_i$ be the event of a false positive on test $i$. By the union bound $P(\\bigcup A_i)\\leq\\sum_iP(A_i)=m\\cdot\\frac\\alpha m=\\alpha$, so the chance of **any** false positive stays below $\\alpha$ however the tests are related. The price is a smaller per-test level, so lower power; with $100$ tests, each is run at $.0005$.",
    ),
  ],
});
