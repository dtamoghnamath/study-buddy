// Free-response questions for guides added after the first library (batch 35: statistics, graduate, theory of testing).

Object.assign(FREE_RESPONSE, {
  "neyman-pearson-lemma-most-powerful-tests": [
    fr(
      "A sample of $n=16$ observations is $N(\\mu,\\sigma^2)$ with $\\sigma=4$ known. Test $H_0:\\mu=10$ against $H_1:\\mu=12$ at $\\alpha=.05$. Derive the form of the most powerful test, give its critical value and its power, and find the sample size for power $.90$.",
      "Since $(x-10)^2-(x-12)^2=4x-44$, the log likelihood ratio is $\\ln\\Lambda=\\frac{1}{2\\sigma^2}\\sum(4x_i-44)=\\frac{4n(\\bar x-11)}{2\\sigma^2}=\\frac{n(\\bar x-11)}{8}$ for $\\sigma=4$, which is **increasing in $\\bar x$**. So by the Neyman-Pearson lemma the most powerful test rejects when $\\bar x>c$.",
      "The standard error is $\\frac{\\sigma}{\\sqrt n}=\\frac44=1$. For size $.05$, $c=10+1.645(1)=11.645$.",
      "**Power at $\\mu=12$:** $P(\\bar X>11.645\\mid\\mu=12)=P\\left(Z>\\frac{11.645-12}{1}\\right)=P(Z>-.355)=\\Phi(.355)=.639$.",
      "**Sample size for power $.90$.** We need $\\frac{\\delta\\sqrt n}{\\sigma}=z_\\alpha+z_\\beta=1.645+1.282=2.927$ with $\\delta=2$ and $\\sigma=4$, so $\\sqrt n=\\frac{2.927\\cdot4}{2}=5.853$ and $n=34.3$, so $35$ observations. Since the same test (reject for large $\\bar x$) is most powerful for **every** alternative $\\mu_1>10$, it is the uniformly most powerful test of $H_0:\\mu\\leq10$ against $H_1:\\mu>10$.",
    ),
    fr(
      "$X\\sim\\text{Bin}(8,p)$. Test $H_0:p=.5$ against $H_1:p=.75$ at exactly $\\alpha=.05$. Show that the likelihood ratio is increasing in $x$, construct the randomized most powerful test, and find its power.",
      "**Monotone ratio.** $\\Lambda(x)=\\frac{.75^x.25^{8-x}}{.5^8}=\\frac{.25^8}{.5^8}\\cdot3^x$, which is increasing in $x$ (each extra success multiplies it by $3$). So the NP test rejects for large $x$.",
      "**Size.** Under $H_0$: $P(X\\geq7)=\\frac{8+1}{256}=.0352$ and $P(X=6)=\\frac{28}{256}=.1094$. Rejecting for $X\\geq6$ would have size $.1445$, too large, and for $X\\geq7$ size $.0352$, smaller than $.05$. So reject if $X\\geq7$, and if $X=6$ reject with probability $\\gamma=\\frac{.05-.0352}{.1094}=.136$. Size: $.0352+.136(.1094)=.05$.",
      "**Power.** Under $p=.75$: $P(X\\geq7)=8(.75)^7(.25)+(.75)^8=.2670+.1001=.3671$ and $P(X=6)=28(.75)^6(.25)^2=.3115$. The power is $.3671+.136(.3115)=.409$.",
      "By the Neyman-Pearson lemma no test of size $.05$ has greater power against $p=.75$. The test rejects only $41\\%$ of the time even against this alternative because $n=8$ is small; randomization is just the device that spends the whole $5\\%$ error budget.",
    ),
  ],
  "likelihood-ratio-tests-and-wilks-theorem": [
    fr(
      "Counts are Poisson$(\\lambda)$: $n=20$ observations with $\\sum x_i=70$ ($\\bar x=3.5$). Test $H_0:\\lambda=3$ with the likelihood ratio test, using $-2\\ln\\Lambda=2\\left[\\sum x_i\\ln\\frac{\\bar x}{\\lambda_0}-n(\\bar x-\\lambda_0)\\right]$, and compare with the Wald and score statistics. Explain the degrees of freedom.",
      "**Derivation of the formula.** The log likelihood is $\\ell(\\lambda)=\\sum x_i\\ln\\lambda-n\\lambda+\\text{const}$, maximized at $\\hat\\lambda=\\bar x$. So $2[\\ell(\\bar x)-\\ell(\\lambda_0)]=2\\left[\\sum x_i\\ln\\frac{\\bar x}{\\lambda_0}-n(\\bar x-\\lambda_0)\\right]$.",
      "**LRT.** $2[70\\ln(3.5/3)-20(0.5)]=2[70(0.1542)-10]=2[10.79-10]=1.58$. The $\\chi^2_1$ critical value at $5\\%$ is $3.84$, so we do **not** reject $H_0$ ($p\\approx.21$).",
      "**Comparison.** The Wald statistic uses the variance at $\\hat\\lambda$: $\\frac{(3.5-3)^2}{3.5/20}=\\frac{.25}{.175}=1.43$. The score statistic uses the variance at $\\lambda_0$: $\\frac{.25}{3/20}=1.67$. The three statistics ($1.43$, $1.58$, $1.67$) are close and all far below $3.84$: they are asymptotically equivalent.",
      "**Degrees of freedom.** The full model has one free parameter ($\\lambda$) and the null model none ($\\lambda$ fixed at $3$), so there is $1$ restriction and the reference distribution is $\\chi^2_1$ (Wilks' theorem).",
    ),
    fr(
      "A one-sample $t$ test with $n=16$ gives $t=2.3$. Show that the likelihood ratio statistic is $-2\\ln\\Lambda=n\\ln\\left(1+\\frac{t^2}{n-1}\\right)$, evaluate it, and compare the decision from the chi-square cutoff $3.84$ with the exact $t$ test (critical value $2.131$ for $15$ degrees of freedom).",
      "**Derivation.** The unrestricted maximum likelihood estimate of the variance is $\\hat\\sigma^2=\\frac1n\\sum(x_i-\\bar x)^2$ and under $H_0$ it is $\\hat\\sigma_0^2=\\frac1n\\sum(x_i-\\mu_0)^2=\\hat\\sigma^2+(\\bar x-\\mu_0)^2$. At the maxima the likelihood is proportional to $\\hat\\sigma^{-n}$, so $\\Lambda=\\left(\\frac{\\hat\\sigma^2}{\\hat\\sigma_0^2}\\right)^{n/2}=\\left(1+\\frac{(\\bar x-\\mu_0)^2}{\\hat\\sigma^2}\\right)^{-n/2}$. Since $t^2=\\frac{(n-1)(\\bar x-\\mu_0)^2}{\\hat\\sigma^2}$, we get $-2\\ln\\Lambda=n\\ln\\left(1+\\frac{t^2}{n-1}\\right)$.",
      "**Evaluation.** $16\\ln\\left(1+\\frac{5.29}{15}\\right)=16\\ln1.3527=16(.3021)=4.83$.",
      "**Decision.** The chi-square test rejects at $5\\%$ because $4.83>3.84$ ($p\\approx.028$). The exact $t$ test also rejects, since $2.3>2.131$ ($p\\approx.036$). But the two have different cutoffs: $3.84$ corresponds to $|t|=\\sqrt{15(e^{.24}-1)}=2.02$, below the exact cutoff $2.131$. So the chi-square approximation rejects some data sets (those with $2.02<|t|<2.13$) that the exact test does not: it is **liberal** in small samples. As $n$ grows the two agree.",
      "The LRT is a monotone function of $|t|$, so it is the same test as the $t$ test; they differ only in how the critical value is chosen (an exact $t$ distribution versus the asymptotic chi-square).",
    ),
  ],
  "multiple-testing-fwer-fdr-benjamini-hochberg": [
    fr(
      "Eight $p$-values sorted are $.002,.010,.021,.035,.048,.30,.52,.80$. Apply Bonferroni, Holm and Benjamini-Hochberg at $\\alpha=q=.10$. Say which hypotheses each rejects and what error rate each controls.",
      "**Bonferroni.** The threshold is $\\frac{.10}{8}=.0125$. Only $.002$ and $.010$ pass: **$2$ rejections**. It controls the familywise error rate at $.10$.",
      "**Holm.** Thresholds $\\frac{.10}{8-i+1}$ are $.0125,.0143,.0167,.02,\\dots$. $.002\\leq.0125$ passes; $.010\\leq.0143$ passes; $.021>.0167$ fails, so we stop: **$2$ rejections**. Holm controls the FWER at $.10$ and is never less powerful than Bonferroni (here they tie).",
      "**Benjamini-Hochberg.** Thresholds $\\frac{i}{8}(.10)$ are $.0125,.025,.0375,.05,.0625,.075,\\dots$. Comparing, $.002\\leq.0125$, $.010\\leq.025$, $.021\\leq.0375$, $.035\\leq.05$ and $.048\\leq.0625$ all pass; $.30>.075$ fails. The largest passing index is $5$, so **BH rejects $5$** hypotheses, rejecting every $p$-value up to and including that one even if an earlier one had failed.",
      "**What is controlled.** BH controls the false discovery rate: with independent tests the expected proportion of false discoveries among the rejections is at most $q\\frac{m_0}{m}\\leq.10$. It does not control the chance of any false rejection, so it is the right tool for exploration, while Bonferroni or Holm would be used when a single false claim is costly. BH finds three more hypotheses here because it tolerates a small expected fraction of false ones.",
    ),
    fr(
      "A researcher tests $m=50$ hypotheses that are all truly null, each at $\\alpha=.05$. Find the familywise error rate and the expected number of false positives, then the Bonferroni and Sidak per-test levels. Prove that $\\text{FDR}\\leq\\text{FWER}$ and that they are equal when all hypotheses are null, and say what the FDR would be here without correction.",
      "**Unadjusted.** The chance of at least one false positive is $1-.95^{50}=1-.0769=.923$, and the expected number of false positives is $50(.05)=2.5$ (by linearity of expectation, with no independence needed).",
      "**Corrected levels.** Bonferroni: $\\frac{.05}{50}=.001$. Sidak (independent tests): $1-.95^{1/50}=1-e^{\\ln(.95)/50}=.001025$. Sidak's is slightly larger, so slightly more powerful, but it needs independence while Bonferroni holds for any dependence (it uses only the union bound: $P(\\text{any false rejection})\\leq50\\times.001=.05$).",
      "**FDR $\\leq$ FWER.** The false discovery proportion is $\\frac{V}{\\max(R,1)}$, where $V$ is the number of false rejections among $R$ rejections. Since $V\\leq R$, the ratio is at most $1$, and it is $0$ when $V=0$. So $\\frac{V}{\\max(R,1)}\\leq\\mathbb 1\\{V>0\\}$, and taking expectations gives $\\text{FDR}\\leq P(V>0)=\\text{FWER}$.",
      "**Equality under the global null.** If every hypothesis is true, every rejection is a false one, so $V=R$. Then the proportion is $\\frac{R}{\\max(R,1)}=1$ if $R>0$ and $0$ if $R=0$, which is exactly $\\mathbb 1\\{V>0\\}$, so $\\text{FDR}=P(V>0)=\\text{FWER}$. Without correction here, $\\text{FDR}=.923$: more than nine in ten times the researcher finds something, every discovery is false. This is why FDR control with BH is needed for large families: it is stricter than no correction, but weaker than FWER control when some effects are real.",
    ),
  ],
  "permutation-tests-exchangeability": [
    fr(
      "Group $A$ has the values $5,7,9$ and group $B$ the values $1,3,4,6$. Carry out a permutation test using the difference of group means: count the relabelings, find the observed statistic and the one-sided $p$-value (given that $2$ of the relabelings give a difference at least as large), and say what is being assumed. Then describe how a Monte Carlo version with $B=999$ gives $p=\\frac{1+37}{1000}$ and its accuracy.",
      "**Setup.** The group means are $7$ and $3.5$, so the observed difference is $3.5$. If the labels are exchangeable (the group means do not differ systematically), every choice of which $3$ of the $7$ values form group $A$ is equally likely, and there are $\\binom73=35$ choices.",
      "**$p$-value.** Recomputing the difference for each of the $35$ relabelings, $2$ give a difference of at least $3.5$ (the observed one and one more extreme), so the one-sided $p=\\frac{2}{35}=.057$. Counting $|\\text{difference}|\\geq3.5$ finds $4$ relabelings, so the two-sided $p=\\frac4{35}=.114$.",
      "**Assumptions.** Only exchangeability under the null: no normality or equal-variance assumptions. But the test is sensitive to any difference in the distributions (spread as well as location), and with only $35$ relabelings the smallest possible $p$-value is $\\frac1{35}=.029$.",
      "**Monte Carlo.** If $B=999$ random relabelings are drawn and $b=37$ give a statistic at least as large as the observed one, then $p=\\frac{1+b}{B+1}=\\frac{38}{1000}=.038$. The \"$+1$\" counts the observed value and guarantees validity ($P(p\\leq\\alpha)\\leq\\alpha$). The Monte Carlo standard error is about $\\sqrt{\\frac{.038(.962)}{999}}=.006$, so $p$ is accurate to about $\\pm.012$ at $95\\%$; use $B=10^5$ if more precision is needed.",
    ),
    fr(
      "Four paired differences are $2,-1,3,4$. Carry out a sign-flip test of $H_0$ (symmetry about $0$) using the sum, giving the one- and two-sided $p$-values. Then, for the $2\\times2$ table with $3$ of $4$ treated and $1$ of $4$ control units succeeding, compute Fisher's exact test, and explain why both are permutation tests.",
      "**Sign flips.** Under $H_0$ each difference is equally likely to be $+|d_i|$ or $-|d_i|$, so each of $2^4=16$ sign patterns is equally likely. The observed sum is $8$ (with absolute values summing to $10$). Flipping the signs of a subset $S$ gives the sum $10-2\\sum_{i\\in S}|d_i|$, which is $\\geq8$ iff $\\sum_{S}|d_i|\\leq1$: only $S=\\varnothing$ (the all-positive pattern, sum $10$) and $S=\\{1\\}$ (the observed pattern, sum $8$). So the one-sided $p=\\frac2{16}=.125$ and, by symmetry, the two-sided $p=\\frac4{16}=.25$. With $n=4$ no result can be significant at $5\\%$ one-sided, since the smallest $p$ is $\\frac1{16}=.0625$.",
      "**Fisher's exact test.** With row totals $4,4$ and $4$ successes in all among $N=8$ units, the number of treated successes $a$ is hypergeometric: $P(a)=\\frac{\\binom4a\\binom4{4-a}}{\\binom84}=\\frac{\\binom4a^2}{70}$. So $P(0)=\\frac1{70}$, $P(1)=\\frac{16}{70}$, $P(2)=\\frac{36}{70}$, $P(3)=\\frac{16}{70}$, $P(4)=\\frac1{70}$. The observed $a=3$ gives a one-sided $p=P(3)+P(4)=\\frac{17}{70}=.243$, and a two-sided $p$ (all tables with probability at most $\\frac{16}{70}$) of $\\frac{34}{70}=.486$.",
      "**Why permutation tests.** In both cases the null hypothesis makes the labels (signs, or treatment assignment) carry no information, so every relabeling is equally likely, and the $p$-value is the proportion of relabelings with a statistic at least as extreme. Fisher's test is exactly the permutation test for the success/failure outcomes when the treatment labels are shuffled, with the counts following the hypergeometric distribution. The conclusion here is that $3$ of $4$ against $1$ of $4$ is too little data to reject: with $8$ units even a perfect split would give only $p=\\frac1{70}=.014$.",
    ),
  ],
});
