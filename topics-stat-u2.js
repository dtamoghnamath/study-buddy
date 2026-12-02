// Built-in topics (Statistics, undergraduate, batch 2: statistical inference): chi-square tests, ANOVA,
// nonparametric tests, p-values and their misuse.
(() => {
  const { chart, text, line, arrow, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const erf = (x) => { const s = x < 0 ? -1 : 1; x = Math.abs(x); const t = 1 / (1 + 0.3275911 * x); const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return s * y; };
  const Phi = (z) => 0.5 * (1 + erf(z / Math.SQRT2));

  TOPICS.push(
    {
      id: "chi-square-tests-goodness-of-fit-independence",
      subject: "Statistics",
      stage: "Undergraduate",
      title: "Chi-Square Tests: Goodness of Fit and Independence",
      keywords: ["chi square goodness of fit test", "chi square test of independence in contingency tables", "expected counts under the null hypothesis", "pearson chi square statistic", "degrees of freedom for a contingency table", "conditions for the chi square approximation", "cramers v effect size", "standardized residuals in a contingency table", "mendel pea data and fisher", "test of homogeneity of proportions", "two by two table shortcut formula"],
      intro: [
        "A **chi-square test** compares **observed counts** in categories with the counts **expected** if a null hypothesis were true. It is used for **categorical** data: counts of how many cases fall in each category.",
        "In a **goodness-of-fit test**, one categorical variable is compared with a specified distribution (for example, whether a die is fair). In a **test of independence**, two categorical variables are cross-tabulated in a **contingency table**, and we ask whether they are associated.",
        "The test statistic is Pearson's $X^2=\\sum\\frac{(O-E)^2}{E}$. When the null hypothesis is true and the counts are not too small, $X^2$ has approximately a **chi-square distribution**.",
      ],
      key: [
        "**Pearson statistic:** $X^2=\\sum_{\\text{cells}}\\frac{(O-E)^2}{E}$. It is $0$ when observed equals expected and grows as they differ.",
        "**Goodness of fit:** with $k$ categories and expected counts $E_i=np_i$, $\\text{df}=k-1$ (minus the number of parameters estimated from the data).",
        "**Independence:** for an $r\\times c$ table, $E_{ij}=\\frac{(\\text{row }i\\text{ total})(\\text{column }j\\text{ total})}{n}$ and $\\text{df}=(r-1)(c-1)$.",
        "**Chi-square distribution:** $\\chi^2_k$ is the distribution of a sum of $k$ squared independent standard normals. It has mean $k$ and variance $2k$.",
        "**Condition:** all expected counts should be at least about $5$. For small tables with small counts, use an exact test (Fisher's exact test for $2\\times2$ tables).",
      ],
      theory: [
        "**Why this statistic.** The squared difference $(O-E)^2$ is divided by $E$ because counts with larger expectation have larger natural variability. For a count with expectation $E$ and Poisson-like variance $E$, $\\frac{(O-E)^2}{E}$ is roughly a squared standard normal.",
        "**Independence.** If two variables are independent, $P(\\text{row }i,\\text{ column }j)=p_iq_j$. Replacing $p_i$ and $q_j$ by the sample proportions gives the expected counts $n\\hat p_i\\hat q_j=\\frac{\\text{row}_i\\,\\text{col}_j}{n}$.",
        "**Degrees of freedom.** The table has $rc$ cells with the total fixed, so $rc-1$ free counts. Estimating the row proportions uses $r-1$ parameters and the column proportions $c-1$, so $\\text{df}=rc-1-(r-1)-(c-1)=(r-1)(c-1)$.",
        "**After a significant result.** The test only says that the variables are associated. Look at the **standardized residuals** $\\frac{O-E}{\\sqrt E}$ to see which cells contribute most, and measure the strength of association with an effect size such as **Cramér's $V$**.",
      ],
      proofs: [
        "**Two categories reduce to a squared normal.** With $n$ trials and success probability $p$, let $O_1$ be the number of successes and $O_2=n-O_1$. Then $X^2=\\frac{(O_1-np)^2}{np}+\\frac{(O_2-nq)^2}{nq}$ with $q=1-p$. Since $O_2-nq=-(O_1-np)$, this equals $(O_1-np)^2\\left(\\frac{1}{np}+\\frac{1}{nq}\\right)=\\frac{(O_1-np)^2}{npq}=Z^2$, where $Z=\\frac{O_1-np}{\\sqrt{npq}}$ is approximately standard normal. So $X^2\\approx\\chi^2_1$.",
        "**Mean of the chi-square distribution.** If $Z_i$ are standard normal, $E(Z_i^2)=1$, so a sum of $k$ of them has mean $k$. Since $\\text{Var}(Z^2)=E(Z^4)-1=3-1=2$, the variance of the sum is $2k$.",
        "**Expected counts and degrees of freedom.** The expected count under independence is $n\\hat p_i\\hat q_j=\\frac{r_ic_j}{n}$. Counting parameters, the degrees of freedom are $(rc-1)-[(r-1)+(c-1)]=rc-r-c+1=(r-1)(c-1)$.",
        "**The $2\\times2$ shortcut.** For a table with cells $a,b,c,d$ and total $n$, $X^2=\\frac{n(ad-bc)^2}{(a+b)(c+d)(a+c)(b+d)}$. Each of the four terms $\\frac{(O-E)^2}{E}$ has the same numerator $\\frac{(ad-bc)^2}{n^2}$, since each cell differs from its expected count by $\\pm\\frac{ad-bc}{n}$, and summing the reciprocals of the four expected counts gives the formula.",
        "**Cramér's $V$ is between $0$ and $1$.** $V=\\sqrt{\\frac{X^2}{n\\,\\min(r-1,c-1)}}$. The largest possible $X^2$ for a table is $n\\min(r-1,c-1)$ (attained when the variables are perfectly associated), so $0\\leq V\\leq1$.",
        "**Fisher and Mendel's peas.** Mendel's experiments gave counts that agreed very closely with his theory. Fisher (1936) combined the chi-square statistics across experiments and found $X^2\\approx41.6$ with $84$ degrees of freedom, a value that small would occur by chance only about $7$ times in $100{,}000$. A fit **too good** is also suspicious, because chance alone should produce some deviation.",
      ],
      example: [
        "**Is a die fair?** Rolled $120$ times, the counts for $1,\\dots,6$ are $25,17,15,23,24,16$. The expected count for each is $20$. Then $X^2=\\frac{25+9+25+9+16+16}{20}=\\frac{100}{20}=5.0$ with $\\text{df}=5$. The $5\\%$ critical value is $11.07$, so we do **not** reject fairness.",
        "**Independence (2×2).** Of $50$ treated patients, $40$ improved and $10$ did not. Of $50$ controls, $25$ improved and $25$ did not. With $a=40,b=10,c=25,d=25$ and $n=100$: $X^2=\\frac{100(40\\cdot25-10\\cdot25)^2}{(50)(50)(65)(35)}=\\frac{100\\cdot750^2}{5{,}687{,}500}\\approx9.89$ with $\\text{df}=1$.",
        "Since $9.89>3.84$ (the $5\\%$ critical value for $1$ degree of freedom), we reject independence ($p\\approx.0017$). The expected count for \"treated and improved\" is $\\frac{50\\cdot65}{100}=32.5$ against $40$ observed.",
        "**Cramér's $V$.** For that table, $V=\\sqrt{\\frac{9.89}{100\\cdot1}}\\approx.31$, a moderate association.",
      ],
      mistakes: [
        "Using **percents or proportions** instead of **counts** in the statistic.",
        "Applying the test when **expected counts are small** (below about $5$).",
        "Forgetting to subtract the **estimated parameters** from the degrees of freedom in a goodness-of-fit test.",
        "Concluding **causation** from a significant test of independence.",
        "Treating a significant result as a **large effect**. With large $n$ even a trivial association is significant.",
      ],
      formulas: [
        "$X^2=\\sum\\frac{(O-E)^2}{E}$; $E_{ij}=\\frac{\\text{row}_i\\cdot\\text{col}_j}{n}$",
        "$\\text{df}=k-1$ (fit), $\\text{df}=(r-1)(c-1)$ (independence)",
        "$2\\times2$: $X^2=\\frac{n(ad-bc)^2}{(a+b)(c+d)(a+c)(b+d)}$",
        "$V=\\sqrt{\\frac{X^2}{n\\min(r-1,c-1)}}$; $\\chi^2_k$ has mean $k$ and variance $2k$",
      ],
      deep: {
        intro: [
          "**Homogeneity versus independence.** If rows are separate samples (for example treatment and control) and we ask whether the distribution of the outcome is the same, it is a test of **homogeneity**. The computation is the same as for independence.",
          "**Fisher's exact test.** For a $2\\times2$ table with fixed margins, the count $a$ follows a hypergeometric distribution under independence, which gives an exact $p$-value that does not depend on large-sample approximations.",
          "**Residuals.** Standardized (adjusted) residuals follow approximately a standard normal distribution under independence, so values beyond $\\pm2$ flag cells that differ notably from the expectation.",
        ],
        key: [
          "**Homogeneity:** are the distributions the same across several populations?",
          "**Hypergeometric:** the exact distribution of a cell count given the table margins.",
          "**Adjusted residual:** $\\frac{O-E}{\\sqrt{E(1-\\text{row}/n)(1-\\text{col}/n)}}$.",
        ],
        example: [
          "**Hypergeometric.** In the $2\\times2$ example, given margins $50,50,65,35$, the probability of exactly $a$ improved among the treated is hypergeometric.",
          "**Adjusted residual.** For the cell with $O=40$, $E=32.5$: $\\frac{7.5}{\\sqrt{32.5(1-.5)(1-.65)}}=\\frac{7.5}{\\sqrt{5.69}}\\approx3.1$.",
          "**Homogeneity.** Comparing the share of voters preferring each of three candidates across four cities.",
        ],
        mistakes: [
          "Using the $\\chi^2$ approximation with very small expected counts instead of an exact test.",
          "Ignoring which cells drive a significant result.",
          "Comparing a table's $X^2$ across studies with different sample sizes without an effect size.",
        ],
        formulas: [
          "hypergeometric: $P(a)=\\frac{\\binom{a+b}{a}\\binom{c+d}{c}}{\\binom{n}{a+c}}$",
          "adjusted residual $=\\frac{O-E}{\\sqrt{E\\,(1-r_i/n)(1-c_j/n)}}$",
          "$X^2$ grows in proportion to $n$ for a fixed association",
        ],
      },
      quiz: [
        mc("Basics", "A chi-square test is used for", "categorical (count) data", ["means of normal data", "continuous time series", "only paired data"], "Observed versus expected counts."),
        mc("Basics", "In $X^2=\\sum\\frac{(O-E)^2}{E}$, $E$ stands for", "the expected count", ["the error", "the effect size", "the estimate"], "Under the null hypothesis."),
        mc("Key ideas", "For an $r\\times c$ table, the degrees of freedom for a test of independence are", "$(r-1)(c-1)$", ["$rc-1$", "$r+c$", "$rc$"], "After estimating the margins."),
        mc("Key ideas", "The expected count in cell $(i,j)$ is", "$\\frac{\\text{row}_i\\,\\text{col}_j}{n}$", ["$\\frac{n}{rc}$", "$\\text{row}_i+\\text{col}_j$", "$O_{ij}$"], "Under independence."),
        mc("Worked examples", "For a die rolled $120$ times with counts $25,17,15,23,24,16$, $X^2=$", "$5.0$", ["$100$", "$20$", "$0.5$"], "$\\frac{100}{20}$."),
        mc("Worked examples", "That test has how many degrees of freedom?", "$5$", ["$6$", "$120$", "$1$"], "$k-1$."),
        mc("Worked examples", "For the treatment table ($40,10,25,25$) $X^2\\approx9.89$ with $1$ df, so at the $5\\%$ level we", "reject independence", ["do not reject", "cannot decide", "reject only if $n>200$"], "$9.89>3.84$.", true),
        mc("Theory and proofs", "A $\\chi^2_k$ variable has mean", "$k$", ["$2k$", "$k^2$", "$\\frac1k$"], "A sum of $k$ squared standard normals."),
        mc("Theory and proofs", "For two categories, $X^2$ equals", "$Z^2$, where $Z=\\frac{O_1-np}{\\sqrt{npq}}$", ["$Z$", "$\\frac1Z$", "$2Z$"], "So $X^2\\approx\\chi^2_1$."),
        mc("Theory and proofs", "Fisher's analysis of Mendel's data suggested the fit was", "too good to be due to chance alone", ["too poor", "exactly random", "perfect by design only"], "$X^2\\approx41.6$ for $84$ df.", true),
        mc("Common mistakes", "A chi-square test should be computed from", "counts, not percentages", ["percentages", "means", "medians"], "Percentages hide the sample size."),
        mc("Common mistakes", "When expected counts are below about $5$, you should", "use an exact test such as Fisher's", ["use the test anyway", "add data", "double the counts"], "The approximation is poor."),
        mc("Common mistakes", "A significant chi-square test of independence shows", "association, not causation or its strength", ["causation", "a large effect", "no association"], "Use Cramér's $V$ for strength.", true),
        mc("Quick reference", "Cramér's $V$ ranges from", "$0$ to $1$", ["$-1$ to $1$", "$0$ to $\\infty$", "$0$ to $n$"], "A standardized effect size."),
        mc("Quick reference", "The $5\\%$ critical value for $\\chi^2_1$ is about", "$3.84$", ["$1.96$", "$11.07$", "$5$"], "$1.96^2$."),
      ],
    },
    {
      id: "one-way-anova-f-test",
      subject: "Statistics",
      stage: "Undergraduate",
      title: "ANOVA: Comparing Several Means with the F Test",
      keywords: ["one way analysis of variance", "partitioning the total sum of squares", "f statistic as a ratio of mean squares", "why not many pairwise t tests", "anova assumptions", "tukey honest significant difference", "eta squared effect size", "relationship between f and t for two groups", "between group and within group variation", "anova table", "fisher agricultural experiments"],
      intro: [
        "To compare the means of **several** groups, we use **analysis of variance** (ANOVA). The null hypothesis is that all the group means are equal, $H_0:\\mu_1=\\mu_2=\\dots=\\mu_k$, and the alternative is that at least one differs.",
        "The idea is to compare two estimates of the same quantity, the common variance $\\sigma^2$. The **within-group** variation estimates $\\sigma^2$ whether or not the means differ. The **between-group** variation estimates $\\sigma^2$ only if the means are equal, and is inflated if they differ. Their ratio is the **$F$ statistic**.",
        "A large $F$ means the group means vary more than the variation within groups can explain. ANOVA was developed by Ronald Fisher for agricultural experiments.",
      ],
      key: [
        "**Sums of squares:** $\\text{SST}=\\sum(x_{ij}-\\bar x)^2$ splits into $\\text{SSB}=\\sum n_i(\\bar x_i-\\bar x)^2$ (between) and $\\text{SSW}=\\sum(x_{ij}-\\bar x_i)^2$ (within): $\\text{SST}=\\text{SSB}+\\text{SSW}$.",
        "**Mean squares:** $\\text{MSB}=\\frac{\\text{SSB}}{k-1}$ and $\\text{MSW}=\\frac{\\text{SSW}}{N-k}$, where $N$ is the total number of observations.",
        "**$F$ statistic:** $F=\\frac{\\text{MSB}}{\\text{MSW}}$, which under $H_0$ has an $F$ distribution with $(k-1,\\,N-k)$ degrees of freedom.",
        "**Assumptions:** independent observations, roughly normal data within each group and roughly equal variances across groups.",
        "**Effect size:** $\\eta^2=\\frac{\\text{SSB}}{\\text{SST}}$, the proportion of the total variation explained by group membership.",
      ],
      theory: [
        "**Why compare variances to compare means.** If the means differ, the group means $\\bar x_i$ spread out more than they would from sampling error alone, which inflates $\\text{MSB}$. The within-group variance $\\text{MSW}$ is not affected by the differences in means. So $F$ is near $1$ if $H_0$ is true and larger than $1$ otherwise.",
        "**Expected mean squares.** $E(\\text{MSW})=\\sigma^2$ always. $E(\\text{MSB})=\\sigma^2+\\frac{\\sum n_i(\\mu_i-\\mu)^2}{k-1}$, which equals $\\sigma^2$ exactly when all the means are equal.",
        "**Why not many $t$ tests.** Comparing $k$ groups pairwise needs $\\binom{k}{2}$ tests. With $5$ groups that is $10$ tests, and if each uses $\\alpha=.05$ the chance of at least one false positive is about $1-.95^{10}\\approx.40$. ANOVA tests the overall hypothesis with a single test at the level $\\alpha$.",
        "**After a significant $F$.** The test says that some means differ, not which. **Post hoc** procedures such as Tukey's honest significant difference compare all pairs while controlling the overall error rate.",
      ],
      proofs: [
        "**The partition of the sum of squares.** Write $x_{ij}-\\bar x=(x_{ij}-\\bar x_i)+(\\bar x_i-\\bar x)$. Squaring and summing, the cross term is $2\\sum_i(\\bar x_i-\\bar x)\\sum_j(x_{ij}-\\bar x_i)=0$ because the deviations within each group add to zero. So $\\text{SST}=\\text{SSW}+\\text{SSB}$.",
        "**$E(\\text{MSW})=\\sigma^2$.** Within group $i$, $\\sum_j(x_{ij}-\\bar x_i)^2$ has expectation $(n_i-1)\\sigma^2$. Summing over groups, $E(\\text{SSW})=(N-k)\\sigma^2$, so $E(\\text{MSW})=\\sigma^2$, whether or not the means are equal.",
        "**$F=t^2$ for two groups.** With $k=2$, $\\text{SSB}=\\frac{n_1n_2}{n_1+n_2}(\\bar x_1-\\bar x_2)^2$ and $\\text{MSW}=s_p^2$, the pooled variance. Then $F=\\frac{(\\bar x_1-\\bar x_2)^2}{s_p^2(1/n_1+1/n_2)}=t^2$, so ANOVA agrees with the pooled two-sample $t$ test.",
        "**Familywise error of repeated tests.** If $m$ independent tests each have false-positive rate $\\alpha$, the chance of at least one false positive is $1-(1-\\alpha)^m$. For $m=10$ and $\\alpha=.05$: $1-.95^{10}=.401$.",
        "**$\\eta^2$ is between $0$ and $1$.** Since $\\text{SSB}\\geq0$ and $\\text{SSB}\\leq\\text{SST}$ (because $\\text{SSW}\\geq0$), $\\eta^2=\\frac{\\text{SSB}}{\\text{SST}}\\in[0,1]$.",
        "**The $F(2,9)$ tail has a closed form.** The density of $F(2,9)$ simplifies to $f(x)=\\left(1+\\frac{2x}{9}\\right)^{-5.5}$, so $P(F>c)=\\left(1+\\frac{2c}{9}\\right)^{-4.5}$. For $c=4.26$ this gives $.0498\\approx.05$, so $4.26$ is the $5\\%$ critical value.",
      ],
      example: [
        "Three groups of $4$: $A=5,6,7,6$ (mean $6$), $B=7,8,9,8$ (mean $8$), $C=9,10,11,10$ (mean $10$). The grand mean is $8$.",
        "$\\text{SSB}=4[(6-8)^2+(8-8)^2+(10-8)^2]=4(8)=32$. Within each group the deviations are $\\pm1,0$, so $\\text{SSW}=2+2+2=6$. The total is $\\text{SST}=38$, and indeed $32+6=38$.",
        "$\\text{MSB}=\\frac{32}{2}=16$ and $\\text{MSW}=\\frac{6}{9}\\approx.667$, so $F=\\frac{16}{.667}=24.0$ with $(2,9)$ degrees of freedom. The $5\\%$ critical value is $4.26$, so we reject $H_0$, with $p=(1+\\frac{48}{9})^{-4.5}\\approx.00025$.",
        "$\\eta^2=\\frac{32}{38}\\approx.84$: group membership accounts for about $84\\%$ of the variation.",
      ],
      mistakes: [
        "Running **many pairwise $t$ tests** and not correcting for the number of tests.",
        "Concluding from a significant $F$ that **all** the means differ.",
        "Ignoring **unequal variances** or very non-normal data, especially with unequal group sizes.",
        "Treating **non-significant $F$** as proof that the means are equal.",
        "Reporting only the $p$-value and not the **effect size** $\\eta^2$ or the group means.",
      ],
      formulas: [
        "$\\text{SST}=\\text{SSB}+\\text{SSW}$",
        "$F=\\frac{\\text{SSB}/(k-1)}{\\text{SSW}/(N-k)}\\sim F(k-1,N-k)$ under $H_0$",
        "$\\eta^2=\\frac{\\text{SSB}}{\\text{SST}}$",
        "familywise error $=1-(1-\\alpha)^m$",
        "two groups: $F=t^2$",
      ],
      deep: {
        intro: [
          "**Tukey's HSD.** After ANOVA, Tukey's procedure declares two means different if $|\\bar x_i-\\bar x_j|>q\\sqrt{\\frac{\\text{MSW}}{n}}$, where $q$ comes from the studentized range distribution. It controls the error rate for all pairwise comparisons.",
          "**Planned contrasts.** If specific comparisons are decided in advance (such as a control group against the average of the treatments), they can be tested directly with more power than a general post hoc search.",
          "**Two-way ANOVA.** With two factors, the model splits the variation into the effect of each factor, their **interaction** and error. An interaction means the effect of one factor depends on the level of the other.",
        ],
        key: [
          "**Tukey HSD:** compares all pairs with a controlled overall error rate.",
          "**Contrast:** a pre-planned linear combination of means.",
          "**Interaction:** the effect of one factor depends on the other.",
        ],
        example: [
          "**Tukey.** In the three-group example, $\\text{MSW}=.667$ and $n=4$, so the standard error is $\\sqrt{.667/4}=.408$. With the critical $q\\approx3.95$, differences larger than $1.6$ are significant, so all three pairs ($2,4,2$) are.",
          "**Contrast.** Test $\\mu_C-\\frac{\\mu_A+\\mu_B}{2}=10-7=3$ against its standard error.",
          "**Interaction.** A drug helps young patients much more than old patients.",
        ],
        mistakes: [
          "Using a post hoc test without first having a reason to compare.",
          "Interpreting main effects when a strong interaction is present.",
          "Treating unequal group sizes as harmless when variances differ.",
        ],
        formulas: [
          "Tukey: $|\\bar x_i-\\bar x_j|>q_{\\alpha}\\sqrt{\\text{MSW}/n}$",
          "contrast: $L=\\sum c_i\\mu_i$ with $\\sum c_i=0$",
          "two-way: $\\text{SST}=\\text{SS}_A+\\text{SS}_B+\\text{SS}_{AB}+\\text{SSE}$",
        ],
      },
      quiz: [
        mc("Basics", "ANOVA tests whether", "several group means are all equal", ["two variances are equal", "a correlation is zero", "a proportion is $\\frac12$"], "$H_0:\\mu_1=\\dots=\\mu_k$."),
        mc("Basics", "The $F$ statistic is a ratio of", "mean squares (between over within)", ["means", "standard deviations", "sample sizes"], "$\\frac{\\text{MSB}}{\\text{MSW}}$."),
        mc("Key ideas", "$\\text{SST}=$", "$\\text{SSB}+\\text{SSW}$", ["$\\text{SSB}\\cdot\\text{SSW}$", "$\\text{SSB}-\\text{SSW}$", "$\\text{MSB}+\\text{MSW}$"], "The partition of variation."),
        mc("Key ideas", "The degrees of freedom of $F$ are", "$(k-1,\\,N-k)$", ["$(N,k)$", "$(k,N)$", "$(k-1,\\,k)$"], "Between and within."),
        mc("Worked examples", "In the three-group example, $\\text{SSB}=$", "$32$", ["$6$", "$38$", "$8$"], "$4(4+0+4)$."),
        mc("Worked examples", "There, $F=$", "$24$", ["$16$", "$2.4$", "$0.667$"], "$\\frac{16}{.667}$."),
        mc("Worked examples", "With the $5\\%$ critical value $4.26$, $F=24$ leads us to", "reject $H_0$", ["not reject $H_0$", "accept $H_0$", "collect no more data"], "$24>4.26$.", true),
        mc("Theory and proofs", "Why does $\\text{SST}=\\text{SSB}+\\text{SSW}$?", "the cross term vanishes since deviations within each group sum to zero", ["because squares are positive", "because $F>1$", "by the central limit theorem"], "The partition."),
        mc("Theory and proofs", "For two groups, $F$ equals", "$t^2$", ["$t$", "$\\sqrt t$", "$2t$"], "ANOVA agrees with the pooled $t$ test."),
        mc("Theory and proofs", "$E(\\text{MSW})$ is", "$\\sigma^2$, whether or not the means differ", ["$\\sigma^2$ only under $H_0$", "$0$", "$k\\sigma^2$"], "It measures only within-group noise.", true),
        mc("Common mistakes", "Ten pairwise tests at $\\alpha=.05$ give a chance of a false positive of about", "$40\\%$", ["$5\\%$", "$50\\%$", "$10\\%$"], "$1-.95^{10}$."),
        mc("Common mistakes", "A significant $F$ means", "at least one mean differs, not that all differ", ["all means differ", "no means differ", "the variances differ"], "Use post hoc tests to find which."),
        mc("Common mistakes", "A non-significant $F$ shows", "no evidence of a difference, not that the means are equal", ["the means are equal", "$F=0$", "the groups are identical"], "Low power is possible.", true),
        mc("Quick reference", "$\\eta^2=$", "$\\frac{\\text{SSB}}{\\text{SST}}$", ["$\\frac{\\text{SSW}}{\\text{SSB}}$", "$\\text{MSB}\\cdot\\text{MSW}$", "$F-1$"], "Proportion of variation explained."),
        mc("Quick reference", "A post hoc test that controls the error rate for all pairs is", "Tukey's HSD", ["the sign test", "the $z$ test", "Spearman's test"], "Honest significant difference."),
      ],
    },
    {
      id: "nonparametric-rank-tests",
      subject: "Statistics",
      stage: "Undergraduate",
      title: "Nonparametric Tests: Sign, Wilcoxon and Rank-Based Methods",
      keywords: ["distribution free tests", "sign test for a median", "wilcoxon signed rank test", "mann whitney u test", "kruskal wallis test", "ranks instead of raw values", "when to use nonparametric tests", "efficiency of the wilcoxon test relative to the t test", "ties in rank tests", "spearman rank correlation", "robustness of rank methods to outliers"],
      intro: [
        "Many standard tests, such as the $t$ test, assume that the data come from a normal distribution. **Nonparametric** (or **distribution-free**) tests make much weaker assumptions about the shape of the distribution. Most of them work with **ranks** (positions in the ordered data) instead of raw values.",
        "They are useful when the data are **skewed**, contain **outliers**, are **ordinal** (such as ratings) or when the sample is too small to check normality.",
        "The price is usually a small loss of power when the data really are normal, and a loss of the information that the actual values carry.",
      ],
      key: [
        "**Sign test:** for paired data, count how many differences are positive. Under $H_0$ (median difference $0$) the count is Binomial$(n,\\frac12)$.",
        "**Wilcoxon signed-rank test:** rank the absolute differences and add the ranks of the positive ones, $W^+$. It uses the size as well as the sign of the differences.",
        "**Mann-Whitney (Wilcoxon rank-sum) test:** for two independent samples, rank all observations together and compare the rank sums.",
        "**Kruskal-Wallis test:** the rank-based version of one-way ANOVA for several groups.",
        "**Spearman's correlation:** the Pearson correlation of the ranks, which measures any monotone association.",
      ],
      theory: [
        "**Why ranks help.** Ranks do not change under any increasing transformation of the data (for example taking logs) and they limit the influence of outliers: the largest value always has the highest rank, however extreme it is.",
        "**What is being tested.** The sign and Wilcoxon tests concern the **median** (or the symmetry about a center). The Mann-Whitney test asks whether one group tends to have larger values, whether $P(X>Y)\\neq\\frac12$, and is a comparison of medians only if the shapes are alike.",
        "**Exact and approximate $p$-values.** For small samples the distribution of the statistic is found by counting the possible rank arrangements. For larger samples a normal approximation with the mean and variance of the statistic is used.",
        "**Ties.** When values are tied they get the average of the ranks they occupy, and the variance formulas are adjusted.",
        "**Efficiency.** If the data are normal, the Wilcoxon test is about $95\\%$ as efficient as the $t$ test, so it loses little. For heavy-tailed distributions it can be more efficient than the $t$ test.",
      ],
      proofs: [
        "**The sign test statistic is binomial.** Under $H_0$ each difference is positive with probability $\\frac12$, independently, so the number of positive differences is Binomial$(n,\\frac12)$.",
        "**Mean and variance of $W^+$.** Under $H_0$, each absolute difference is equally likely to be positive or negative, so $W^+=\\sum_{k=1}^nkI_k$ with independent $I_k\\sim\\text{Bernoulli}(\\frac12)$. Then $E(W^+)=\\frac12\\sum k=\\frac{n(n+1)}{4}$ and $\\text{Var}(W^+)=\\frac14\\sum k^2=\\frac{n(n+1)(2n+1)}{24}$.",
        "**Ranks are invariant under monotone transformations.** If $g$ is increasing, $x_i<x_j$ if and only if $g(x_i)<g(x_j)$, so the ranks of $g(x_1),\\dots,g(x_n)$ equal the ranks of $x_1,\\dots,x_n$, and any rank statistic is unchanged.",
        "**Robustness to an outlier.** Replacing the largest value by a larger one leaves all the ranks unchanged, so rank statistics are unchanged, while the sample mean can change by an arbitrarily large amount.",
        "**The Mann-Whitney statistic.** If $R_A$ is the sum of the ranks of group $A$ in the combined sample, $U_A=R_A-\\frac{n_A(n_A+1)}{2}$ counts the pairs in which an $A$ value exceeds a $B$ value. So $U_A+U_B=n_An_B$ and, under $H_0$, $E(U_A)=\\frac{n_An_B}{2}$.",
        "**Spearman's correlation of a perfect monotone relationship is $1$.** If $y$ is an increasing function of $x$, the ranks of $y$ equal the ranks of $x$, so their Pearson correlation is $1$ even when the relationship is not linear.",
      ],
      example: [
        "**Sign test.** Ten paired differences, $8$ positive and $2$ negative. Under $H_0$ the number positive is Binomial$(10,\\frac12)$ and the two-sided $p=2\\,P(X\\geq8)=2\\cdot\\frac{45+10+1}{1024}=\\frac{112}{1024}\\approx.109$. Not significant at $.05$.",
        "**Wilcoxon signed-rank.** Differences $1.5,-0.5,2.0,3.0,0.8,1.2,-0.3,2.5$ ($n=8$). The absolute values in order are $0.3,0.5,0.8,1.2,1.5,2.0,2.5,3.0$ with ranks $1,\\dots,8$. The negative differences have ranks $1$ and $2$, so $W^-=3$ and $W^+=33$ (they add to $\\frac{8\\cdot9}{2}=36$).",
        "Under $H_0$, $E(W^+)=18$ and $\\text{Var}=\\frac{8\\cdot9\\cdot17}{24}=51$, so $z=\\frac{33-18}{\\sqrt{51}}\\approx2.10$, giving a two-sided $p\\approx.036$. The exact two-sided $p$ is about $.039$ (only $5$ of the $256$ sign patterns give $W^-\\leq3$, so $2\\times\\frac{5}{256}$).",
        "**Mann-Whitney.** Group $A=3,5,7$ and group $B=6,8,9,10$. The combined ranks of $A$ are $1,2,4$, so $R_A=7$ and $U_A=7-6=1$ (and $U_B=12-1=11$). The chance of $U\\leq1$ among the $\\binom73=35$ arrangements is $\\frac{2}{35}$, so the two-sided $p\\approx.114$.",
      ],
      mistakes: [
        "Thinking that nonparametric tests make **no assumptions**. They still need independence and, for some, symmetry or similar shapes.",
        "Interpreting the Mann-Whitney test as a test of **medians** when the group shapes differ.",
        "Using ranks **within** each group instead of **combined** ranks for the rank-sum test.",
        "Forgetting to give **tied** values the average rank.",
        "Using a nonparametric test only after the $t$ test **fails to be significant**, which inflates the error rate.",
      ],
      formulas: [
        "sign test: $X\\sim\\text{Binomial}(n,\\tfrac12)$ under $H_0$",
        "$E(W^+)=\\frac{n(n+1)}{4}$, $\\text{Var}(W^+)=\\frac{n(n+1)(2n+1)}{24}$",
        "$U_A=R_A-\\frac{n_A(n_A+1)}{2}$; $U_A+U_B=n_An_B$",
        "Spearman $=$ Pearson correlation of the ranks",
      ],
      deep: {
        intro: [
          "**Permutation tests.** Under $H_0$ the group labels are exchangeable. A permutation test recomputes the statistic for many relabelings of the data and finds how extreme the observed value is among them. Rank tests are permutation tests applied to ranks.",
          "**Kruskal-Wallis.** For $k$ groups, $H=\\frac{12}{N(N+1)}\\sum n_i\\bar R_i^2-3(N+1)$, which is approximately $\\chi^2_{k-1}$ under $H_0$.",
          "**Confidence intervals.** The Wilcoxon approach also gives a confidence interval for the median difference, based on the ordered pairwise averages (the Hodges-Lehmann estimator).",
        ],
        key: [
          "**Exchangeable:** the labels carry no information under $H_0$.",
          "**Kruskal-Wallis $H$:** compares mean ranks across groups.",
          "**Hodges-Lehmann estimator:** the median of all pairwise averages.",
        ],
        example: [
          "**Permutation.** With $3$ and $4$ observations there are $\\binom73=35$ ways to assign the labels, each equally likely under $H_0$.",
          "**Kruskal-Wallis.** Three groups of $4$ ($N=12$) with mean ranks $3.5,6.5,9.5$ (which average to the overall mean rank $6.5$): $H=\\frac{12}{12\\cdot13}\\cdot4\\cdot(12.25+42.25+90.25)-39\\approx5.54$, below the $5\\%$ critical value $5.99$ for $\\chi^2_2$, so not significant.",
          "**Hodges-Lehmann.** The median of the $8$ pairwise averages measures the typical shift.",
        ],
        mistakes: [
          "Using the asymptotic approximation with very small groups.",
          "Ignoring tie corrections when many values are tied.",
          "Reporting only the $p$-value and not the size of the shift.",
        ],
        formulas: [
          "permutation $p=\\frac{\\#\\{\\text{relabelings at least as extreme}\\}}{\\#\\{\\text{relabelings}\\}}$",
          "$H=\\frac{12}{N(N+1)}\\sum n_i\\bar R_i^2-3(N+1)\\approx\\chi^2_{k-1}$",
          "shift estimate: median of pairwise averages or differences",
        ],
      },
      quiz: [
        mc("Basics", "Nonparametric tests typically work with", "ranks of the data", ["means only", "variances only", "normal quantiles"], "Positions in the ordered data."),
        mc("Basics", "Under $H_0$ the number of positive differences in a sign test is", "Binomial$(n,\\frac12)$", ["normal", "Poisson", "uniform"], "Each sign is equally likely."),
        mc("Key ideas", "Which test is the rank-based alternative to the two-sample $t$ test?", "Mann-Whitney", ["chi-square", "$F$ test", "sign test"], "For independent samples."),
        mc("Key ideas", "Spearman's correlation is", "the Pearson correlation of the ranks", ["the sign test", "the $F$ ratio", "the median"], "It detects monotone association."),
        mc("Worked examples", "Ten differences with $8$ positive give a two-sided sign test $p$ of about", "$.109$", ["$.05$", "$.5$", "$.011$"], "$2\\cdot\\frac{56}{1024}$."),
        mc("Worked examples", "For $n=8$, $E(W^+)=$", "$18$", ["$36$", "$9$", "$8$"], "$\\frac{8\\cdot9}{4}$."),
        mc("Worked examples", "For $A=3,5,7$ and $B=6,8,9,10$, $U_A=$", "$1$", ["$7$", "$11$", "$6$"], "$7-6$.", true),
        mc("Theory and proofs", "$\\text{Var}(W^+)=$", "$\\frac{n(n+1)(2n+1)}{24}$", ["$\\frac{n(n+1)}{4}$", "$n^2$", "$\\frac{n}{2}$"], "$\\frac14\\sum k^2$."),
        mc("Theory and proofs", "Why are rank tests robust to outliers?", "making an extreme value more extreme does not change the ranks", ["they delete outliers", "they use the mean", "they assume normality"], "The ranks are unchanged."),
        mc("Theory and proofs", "A perfect increasing nonlinear relationship has Spearman correlation", "$1$", ["$0$", "$0.5$", "$-1$"], "The ranks agree exactly.", true),
        mc("Common mistakes", "Nonparametric tests make", "weaker assumptions, but still some", ["no assumptions", "the same assumptions as the $t$ test", "assumptions about normality"], "Independence at least."),
        mc("Common mistakes", "Tied values should be given", "the average of the ranks they occupy", ["the lowest rank", "rank $0$", "random ranks"], "The standard rule."),
        mc("Common mistakes", "Switching to a nonparametric test only after a $t$ test is not significant", "inflates the error rate", ["is the correct method", "increases power without cost", "is required"], "A form of test shopping.", true),
        mc("Quick reference", "The Wilcoxon test is about what share as efficient as the $t$ test for normal data?", "$95\\%$", ["$50\\%$", "$150\\%$", "$10\\%$"], "$\\frac3\\pi\\approx.955$."),
        mc("Quick reference", "The rank-based analogue of one-way ANOVA is", "the Kruskal-Wallis test", ["the sign test", "the chi-square test", "Tukey's test"], "For several groups."),
      ],
    },
    {
      id: "p-values-meaning-and-misuse",
      subject: "Statistics",
      stage: "Undergraduate",
      title: "p-Values and Their Misuse: What They Mean and What They Do Not",
      keywords: ["p value as a conditional probability", "p values and the probability that the null is true", "base rate fallacy in significance testing", "uniform distribution of p under the null", "statistical versus practical significance", "asa statement on p values", "p values and large samples", "minimum bayes factor for p equals point oh five", "false discovery proportion among significant results", "confidence intervals instead of p values", "common misinterpretations of significance tests"],
      intro: [
        "A **$p$-value** is the probability, **computed assuming the null hypothesis is true**, of obtaining a test statistic at least as extreme as the one observed. For a one-sided test with statistic $T$ and observed value $t$, $p=P(T\\geq t\\mid H_0)$.",
        "It measures how surprising the data would be **if** there were no effect. It is not the probability that the null hypothesis is true, not the probability that the result was due to chance, and not a measure of how large or important an effect is.",
        "The American Statistical Association issued a statement in $2016$ because $p$-values were being widely misused. This guide explains what they are, why the common interpretations are wrong and how to use them well.",
      ],
      key: [
        "**Definition:** $p=P(\\text{data as extreme or more}\\mid H_0)$. The conditioning is on $H_0$, not on the data.",
        "**Under $H_0$,** for a continuous test statistic, the $p$-value is **uniformly distributed** on $[0,1]$. So $P(p\\leq\\alpha)=\\alpha$.",
        "**Decision rule:** reject $H_0$ if $p\\leq\\alpha$. This controls the false-positive rate at $\\alpha$ **for a single, pre-specified test**.",
        "**Not an effect size:** with a large sample a trivial effect can give a tiny $p$, and with a small sample a large effect can give a large $p$.",
        "**Better reporting:** give the estimate, a confidence interval and the exact $p$-value, and describe the design and the number of analyses.",
      ],
      theory: [
        "**The inverse probability fallacy.** $P(\\text{data}\\mid H_0)$ is not $P(H_0\\mid\\text{data})$. By Bayes' theorem, the probability that $H_0$ is true depends also on the prior probability of $H_0$ and on the power of the test. Among significant results, the share that are false positives can be much larger than $\\alpha$.",
        "**Dependence on sample size.** For a fixed true effect $\\delta\\neq0$, the test statistic grows like $\\sqrt n$, so $p\\to0$ as $n\\to\\infty$. A very large study will find a significant result for any tiny effect, which is why significance is not importance.",
        "**Multiple testing and flexibility.** If $m$ tests are done and only the significant ones are reported, the reported $p$-values do not mean what they claim. The probability of at least one false positive in $m$ independent tests is $1-(1-\\alpha)^m$, and flexible analysis and optional stopping inflate it further.",
        "**Absence of evidence.** A large $p$-value does not show that there is no effect. It may mean that the study was too small. The confidence interval shows which effect sizes remain plausible.",
      ],
      proofs: [
        "**Uniformity under $H_0$.** Let $T$ have continuous cumulative distribution function $F$ under $H_0$, and let $p=1-F(T)$ (upper-tail test). Then $P(p\\leq u)=P(F(T)\\geq1-u)=1-(1-u)=u$, since $F(T)$ is uniform on $[0,1]$. So $p\\sim\\text{Uniform}(0,1)$.",
        "**The false-positive rate is $\\alpha$.** From uniformity, $P(\\text{reject }H_0\\mid H_0)=P(p\\leq\\alpha)=\\alpha$.",
        "**It is not $P(H_0\\mid\\text{data})$.** Let $\\pi_0$ be the prior probability of $H_0$, $\\alpha$ the significance level and $1-\\beta$ the power. By Bayes, $P(H_0\\mid\\text{significant})=\\frac{\\alpha\\pi_0}{\\alpha\\pi_0+(1-\\beta)(1-\\pi_0)}$. With $\\pi_0=.5$, $\\alpha=.05$ and power $.80$ this is $\\frac{.025}{.025+.40}\\approx.059$. With $\\pi_0=.9$ it is $\\frac{.045}{.045+.08}=.36$.",
        "**A calibration bound.** Sellke, Bayarri and Berger showed that for $p<\\frac1e$ the Bayes factor in favor of $H_0$ is at least $-ep\\ln p$. For $p=.05$ this is $.407$. With prior odds $1:1$, this means $P(H_0\\mid\\text{data})\\geq\\frac{.407}{1+.407}\\approx.29$. So a $p$-value of $.05$ is much weaker evidence than it seems.",
        "**Large samples make trivial effects significant.** In a two-sample $z$ test with true difference $0.02\\sigma$ and $n$ per group, $z\\approx0.02\\sqrt{n/2}$. For $n=50{,}000$ this is $0.02\\sqrt{25000}\\approx3.16$, giving $p\\approx.0016$ for an effect that is only $2\\%$ of a standard deviation.",
        "**Bonferroni controls the familywise error.** Let $A_i$ be the event of a false positive in test $i$ at level $\\frac{\\alpha}{m}$. By the union bound, $P\\left(\\bigcup A_i\\right)\\leq\\sum P(A_i)=m\\cdot\\frac\\alpha m=\\alpha$.",
      ],
      example: [
        "**Twenty tests.** If $20$ true nulls are each tested at $\\alpha=.05$, the chance that at least one is significant is $1-.95^{20}\\approx.64$. With the Bonferroni level $\\frac{.05}{20}=.0025$ per test, the overall chance is at most $.05$.",
        "**The base rate matters.** In a field where $90\\%$ of tested hypotheses are false, power $.80$ and $\\alpha=.05$, about $\\frac{.045}{.045+.08}=36\\%$ of significant findings are false positives, much higher than $5\\%$.",
        "**Significance is not importance.** A drug lowers blood pressure by $0.5$ mmHg ($p<.001$ in a trial of $20{,}000$). The effect is statistically significant and clinically trivial.",
        "**A large $p$ does not mean no effect.** A difference of $0.30$ with standard error $0.20$ has $z=1.5$ and $p\\approx.13$. The $95\\%$ interval is about $(-0.09,0.69)$, consistent with no effect and also with a sizeable effect.",
      ],
      mistakes: [
        "Reading $p=.03$ as a **$3\\%$ chance that the null is true**.",
        "Calling $p>.05$ **proof of no effect**.",
        "Treating **statistical significance** as **importance**.",
        "Running **many tests** and reporting only the significant ones.",
        "Treating $.049$ and $.051$ as completely **different** results.",
      ],
      formulas: [
        "$p=P(T\\geq t_{\\text{obs}}\\mid H_0)$; under $H_0$, $p\\sim\\text{Uniform}(0,1)$",
        "$P(H_0\\mid\\text{sig.})=\\frac{\\alpha\\pi_0}{\\alpha\\pi_0+(1-\\beta)(1-\\pi_0)}$",
        "$B\\geq-ep\\ln p$ for $p<\\frac1e$",
        "familywise error $=1-(1-\\alpha)^m$; Bonferroni level $=\\frac\\alpha m$",
      ],
      deep: {
        intro: [
          "**The ASA statement (2016).** It made six points: $p$-values can indicate incompatibility between data and a model; they do not measure the probability that a hypothesis is true; conclusions should not be based only on whether $p$ crosses a threshold; proper inference requires full reporting and transparency; a $p$-value does not measure effect size or importance; and by itself it is not a good measure of evidence.",
          "**Equivalence and intervals.** To show that an effect is negligible, use an equivalence test or check that the confidence interval lies within a range of trivial effects, instead of relying on a non-significant result.",
          "**Alternatives.** Bayes factors, likelihood ratios and posterior distributions answer questions about the plausibility of hypotheses directly, at the price of needing priors. Preregistration and replication address the problems of flexibility.",
        ],
        key: [
          "**Equivalence test:** tests whether an effect is within a negligible range.",
          "**Likelihood ratio:** how much better one hypothesis explains the data than another.",
          "**Preregistration:** fixing the analysis before seeing the data.",
        ],
        example: [
          "**Equivalence.** If effects smaller than $0.2$ standard deviations are negligible, show that the $90\\%$ interval for the difference lies inside $(-0.2,0.2)$.",
          "**Likelihood ratio.** A result $5$ times more probable under $H_1$ than under $H_0$ has a likelihood ratio of $5$.",
          "**Preregistration.** The analysis plan, including the single primary test, is filed before data collection.",
        ],
        mistakes: [
          "Using a non-significant result to claim equivalence.",
          "Presenting a $p$-value without any estimate of the effect.",
          "Treating a preregistered analysis as automatically correct.",
        ],
        formulas: [
          "equivalence: $\\text{CI}\\subset(-\\Delta,\\Delta)$",
          "likelihood ratio $=\\frac{L(H_1)}{L(H_0)}$",
          "posterior odds $=$ likelihood ratio $\\times$ prior odds",
        ],
      },
      quiz: [
        mc("Basics", "A $p$-value is a probability computed", "assuming the null hypothesis is true", ["assuming the alternative is true", "from the posterior", "without any assumption"], "It conditions on $H_0$."),
        mc("Basics", "Under a true null hypothesis, a continuous $p$-value is", "uniformly distributed on $[0,1]$", ["near $0$", "near $1$", "normal"], "So $P(p\\leq.05)=.05$."),
        mc("Key ideas", "A $p$-value of $.03$ means", "data this extreme would occur $3\\%$ of the time if $H_0$ were true", ["a $3\\%$ chance that $H_0$ is true", "a $97\\%$ chance the effect is real", "the effect is small"], "It is not the probability of $H_0$."),
        mc("Key ideas", "A very large sample and a trivial effect can give", "a tiny $p$-value", ["a large $p$-value", "no result", "a negative $p$"], "$z$ grows like $\\sqrt n$."),
        mc("Worked examples", "In $20$ tests of true nulls at $.05$, the chance of at least one significant result is about", "$64\\%$", ["$5\\%$", "$20\\%$", "$95\\%$"], "$1-.95^{20}$."),
        mc("Worked examples", "With prior $\\pi_0=.5$, $\\alpha=.05$ and power $.80$, the share of significant results that are false is about", "$6\\%$", ["$5\\%$ exactly", "$50\\%$", "$36\\%$"], "$\\frac{.025}{.425}$."),
        mc("Worked examples", "With $\\pi_0=.9$, that share rises to about", "$36\\%$", ["$6\\%$", "$5\\%$", "$90\\%$"], "$\\frac{.045}{.125}$.", true),
        mc("Theory and proofs", "Why is $p$ uniform under $H_0$?", "$F(T)$ is uniform for a continuous statistic", ["because $p>.5$", "because $n$ is large", "because of normality"], "Probability integral transform."),
        mc("Theory and proofs", "The bound $-ep\\ln p$ for $p=.05$ gives a minimum $P(H_0\\mid\\text{data})$ of about", "$.29$ (with equal prior odds)", ["$.05$", "$.01$", "$.95$"], "Weaker evidence than it seems."),
        mc("Theory and proofs", "Bonferroni's guarantee follows from", "the union bound", ["the central limit theorem", "Bayes' theorem", "the law of large numbers"], "$P(\\cup A_i)\\leq\\sum P(A_i)$.", true),
        mc("Common mistakes", "A $p$-value above $.05$ shows", "no evidence of an effect, not that there is none", ["that there is no effect", "that the null is true", "that the study is correct"], "Look at the interval."),
        mc("Common mistakes", "Reporting only the significant results out of many tests", "makes the $p$-values misleading", ["is good practice", "improves power", "is required"], "Selective reporting."),
        mc("Common mistakes", "$p=.049$ versus $p=.051$ are", "essentially the same strength of evidence", ["completely different", "proof versus no proof", "significant versus certain"], "The threshold is arbitrary.", true),
        mc("Quick reference", "Which should accompany a $p$-value?", "an effect estimate and confidence interval", ["nothing", "only the sample size", "a random number"], "To show the size and uncertainty."),
        mc("Quick reference", "The Bonferroni level for $m$ tests is", "$\\frac{\\alpha}{m}$", ["$\\alpha m$", "$\\alpha^m$", "$1-\\alpha$"], "Controls the familywise error."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const chisqCurves = (() => {
    const c = chart({ x: [0, 14], y: [0, 0.52], pad: { l: 20, r: 16, t: 28, b: 44 } });
    const chi = (k, G) => (x) => (x <= 0 ? 0 : Math.pow(x, k / 2 - 1) * Math.exp(-x / 2) / (Math.pow(2, k / 2) * G));
    return c.wrap(c.axes({ xlabel: "chi-square statistic", origin: false, xticks: [[2], [4], [6], [8], [10], [12]], yticks: [] }) +
      c.curve(chi(2, 1), "fg-a", { from: 0.05, to: 14 }) + c.curve(chi(3, 0.8862), "fg-b", { from: 0.05, to: 14 }) + c.curve(chi(5, 1.3293), "fg-c", { from: 0.05, to: 14 }) +
      c.text(4.0, 0.46, "df = 2", label("fg-ta", "start", 11)) + c.text(1.7, 0.32, "df = 3", label("fg-tb", "start", 11)) + c.text(6.2, 0.14, "df = 5", label("fg-tc", "start", 11)) +
      c.text(13.8, 0.4, "a larger df shifts the curve right", label("fg-tm", "end", 10)) + c.text(13.8, 0.35, "(mean = df)", label("fg-tm", "end", 10)),
      "Three chi square density curves with two, three and five degrees of freedom: all are skewed to the right and shift to the right as the degrees of freedom grow");
  })();
  const dieBars = (() => {
    const c = chart({ x: [0, 7.2], y: [0, 36], pad: { l: 52, r: 16, t: 36, b: 56 } });
    const obs = [25, 17, 15, 23, 24, 16];
    return c.wrap(c.axes({ ylabel: "count in 120 rolls", origin: false, yticks: [[10], [20], [30]] }) + c.line(0, 20, 7.2, 20, "fg-b", true) +
      obs.map((v, i) => c.rect(0.4 + i * 1.1, 0, 1.3 + i * 1.1, v, "fg-fill-a") + c.text(0.85 + i * 1.1, v + 1.5, String(v), label("fg-t", "middle", 12)) + c.text(0.85 + i * 1.1, -2.6, String(i + 1), label("fg-tm", "middle", 11))).join("") +
      c.text(7.1, 21.5, "expected 20", label("fg-tb", "end", 11)) + c.text(1.4, 33, "X² = 100/20 = 5.0 with 5 df, below the critical value 11.07", label("fg-t", "start", 10)),
      "A bar chart of observed counts from one hundred twenty die rolls: twenty five, seventeen, fifteen, twenty three, twenty four and sixteen, with a dashed line at the expected count of twenty");
  })();
  FIGURES["chi-square-tests-goodness-of-fit-independence"] = [
    { section: "Key ideas", caption: "Chi-square distributions: right-skewed, with mean equal to the degrees of freedom.", svg: chisqCurves },
    { section: "Worked examples", caption: "Observed counts against the expected count of 20: the deviations are consistent with a fair die.", svg: dieBars },
  ];

  const groups = (() => {
    const x = (v) => 60 + v * 40;
    const data = [["A", [5, 6, 7, 6], 6, "fg-fill-a"], ["B", [7, 8, 9, 8], 8, "fg-fill-b"], ["C", [9, 10, 11, 10], 10, "fg-fill-c"]];
    let inner = text(280, 16, "Variation between groups versus within groups", label("fg-ta", "middle", 14)) + line(x(4), 170, x(12), 170, "fg-ink");
    [4, 6, 8, 10, 12].forEach((v) => { inner += line(x(v), 166, x(v), 174, "fg-ink") + text(x(v), 188, String(v), label("fg-tm", "middle", 10)); });
    inner += line(x(8), 34, x(8), 170, "fg-ink", true) + text(x(8), 28, "grand mean 8", label("fg-t", "middle", 11));
    data.forEach(([name, vals, mean, cls], i) => {
      const y = 62 + i * 36;
      inner += text(22, y + 4, "Group " + name, label("fg-t", "start", 11));
      vals.forEach((v, j) => { const repeats = vals.slice(0, j).filter((w) => w === v).length; inner += rect(x(v) - 6, y - 6 + repeats * 9 - 4, 12, 12, cls, 6); });
      inner += line(x(mean), y - 14, x(mean), y + 14, "fg-b") + text(x(mean) + 8, y - 14, "mean " + mean, label("fg-tb", "start", 10));
    });
    inner += text(280, 208, "between-group spread (SSB = 32) is large compared with within-group spread (SSW = 6)", label("fg-t", "middle", 11));
    return FG.svg(inner, "Dot plots of three groups with means six, eight and ten around a grand mean of eight: the groups are far apart compared with the spread inside each group", { w: 560, h: 220 });
  })();
  const fcurve = (() => {
    const c = chart({ x: [0, 12], y: [0, 1.1], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const f = (x) => Math.pow(1 + (2 * x) / 9, -5.5);
    return c.wrap(c.axes({ xlabel: "F statistic (2 and 9 degrees of freedom)", ylabel: "density", origin: false, xticks: [[2], [4.26], [8], [12]], yticks: [[0.5], [1]] }) +
      c.curve(f, "fg-a", { from: 0, to: 12 }) + c.line(4.26, 0, 4.26, f(4.26), "fg-b", true) + c.line(12, 0, 12, 0.04, "fg-ink") +
      c.text(4.5, 0.55, "5% critical value 4.26", label("fg-tb", "start", 11)) + c.text(11.8, 0.3, "observed F = 24", label("fg-t", "end", 11)) + c.text(11.8, 0.22, "(off the scale, p = .00025)", label("fg-tm", "end", 10)),
      "The density of the F distribution with two and nine degrees of freedom, with a dashed line at the five percent critical value of four point two six; the observed F of twenty four lies far to the right, beyond the scale of the chart");
  })();
  FIGURES["one-way-anova-f-test"] = [
    { section: "Key ideas", caption: "ANOVA compares the spread between group means with the spread within groups.", svg: groups },
    { section: "Worked examples", caption: "The F distribution with (2, 9) degrees of freedom: the observed F = 24 is far beyond the critical value.", svg: fcurve },
  ];

  const table = (() => {
    const rows = [["One-sample or paired t test", "sign test; Wilcoxon signed-rank", "fg-fill-a"], ["Two-sample t test", "Mann-Whitney (rank-sum)", "fg-fill-b"], ["One-way ANOVA", "Kruskal-Wallis", "fg-fill-c"], ["Pearson correlation", "Spearman rank correlation", "fg-fill-d"]];
    let inner = text(280, 16, "Parametric tests and their rank-based counterparts", label("fg-ta", "middle", 13)) + text(160, 38, "assumes a distribution", label("fg-tm", "middle", 10)) + text(420, 38, "uses ranks", label("fg-tm", "middle", 10));
    rows.forEach(([a, b, cls], i) => {
      const y = 46 + i * 44;
      inner += rect(10, y, 300, 36, cls, 8) + text(160, y + 23, a, label("fg-t", "middle", 11)) + arrow(312, y + 18, 338, y + 18, "fg-ink") + rect(340, y, 210, 36, "fg-fill-a", 8) + text(445, y + 23, b, label("fg-t", "middle", 11));
    });
    return FG.svg(inner, "A table pairing the one sample and paired t tests with the sign and Wilcoxon signed rank tests, the two sample t test with Mann Whitney, one way ANOVA with Kruskal Wallis and the Pearson correlation with Spearman's correlation", { w: 560, h: 232 });
  })();
  const ranks = (() => {
    const c = chart({ x: [0, 9], y: [-1, 9.2], pad: { l: 52, r: 16, t: 28, b: 56 } });
    const d = [[1, -0.3], [2, -0.5], [3, 0.8], [4, 1.2], [5, 1.5], [6, 2.0], [7, 2.5], [8, 3.0]];
    return c.wrap(c.axes({ xlabel: "rank of the absolute difference", ylabel: "rank", origin: false, xticks: [[1], [2], [3], [4], [5], [6], [7], [8]], yticks: [[2], [4], [6], [8]] }) +
      d.map(([r, v]) => c.rect(r - 0.35, 0, r + 0.35, r, v > 0 ? "fg-fill-a" : "fg-fill-b") + c.text(r, r + 0.5, (v > 0 ? "+" : "") + v.toFixed(1), label("fg-t", "middle", 10))).join("") +
      c.text(0.3, 8.6, "blue: positive differences, W+ = 33", label("fg-ta", "start", 10)) + c.text(0.3, 7.7, "orange: negative differences, W- = 1 + 2 = 3", label("fg-tb", "start", 10)),
      "A bar chart of the ranks one to eight of the absolute paired differences, with the two smallest ranks coming from negative differences and the other six from positive differences, so the positive rank sum is thirty three");
  })();
  FIGURES["nonparametric-rank-tests"] = [
    { section: "Key ideas", caption: "Each common parametric test has a rank-based counterpart.", svg: table },
    { section: "Worked examples", caption: "Wilcoxon signed-rank: only ranks 1 and 2 come from negative differences, so W- = 3 and W+ = 33.", svg: ranks },
  ];

  const unif = (() => {
    const c = chart({ x: [0, 10], y: [0, 0.65], pad: { l: 52, r: 16, t: 28, b: 56 } });
    const delta = 1.96, zc = (u) => { let lo = 0, hi = 6; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (2 * (1 - Phi(m)) > u) lo = m; else hi = m; } return (lo + hi) / 2; };
    const prob = (i) => { const f = (u) => (u <= 0 ? 0 : (u >= 1 ? 1 : Phi(delta - zc(u)) + Phi(-delta - zc(u)))); return f((i + 1) / 10) - f(i / 10); };
    return c.wrap(c.axes({ xlabel: "p-value from 0 (left) to 1 (right), in bins of width 0.1", ylabel: "share of results", origin: false, xticks: [], yticks: [[0.1], [0.3], [0.5]] }) +
      Array.from({ length: 10 }, (_, i) => c.rect(i + 0.05, 0, i + 0.5, 0.1, "fg-fill-b") + c.rect(i + 0.5, 0, i + 0.95, prob(i), "fg-fill-a")).join("") +
      c.text(4.5, 0.6, "orange: no effect (flat)", label("fg-tb", "start", 10)) + c.text(4.5, 0.55, "blue: a real effect with about 50% power", label("fg-ta", "start", 10)),
      "Two sets of bars of the distribution of p values in bins of width point one: flat at ten percent per bin when there is no effect, and piled up near zero for a real effect with about fifty percent power");
  })();
  const fdr = (() => {
    const c = chart({ x: [0, 1], y: [0, 1.05], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const g = (pi) => (0.05 * pi) / (0.05 * pi + 0.8 * (1 - pi));
    return c.wrap(c.axes({ xlabel: "share of tested hypotheses that are false (prior probability of H0)", ylabel: "false positives among significant results", origin: false, xticks: [[0.25], [0.5], [0.75], [1]], yticks: [[0.25], [0.5], [0.75], [1]] }) +
      c.curve(g, "fg-a", { from: 0.001, to: 0.999 }) + c.line(0, 0.05, 1, 0.05, "fg-grid", true) +
      c.line(0.5, 0, 0.5, g(0.5), "fg-grid", true) + c.line(0.9, 0, 0.9, g(0.9), "fg-grid", true) +
      c.text(0.52, 0.11, "0.06 at 50%", label("fg-t", "start", 10)) + c.text(0.88, 0.42, "0.36 at 90%", label("fg-t", "end", 10)) + c.text(0.02, 0.08, "5% (what many assume)", label("fg-tm", "start", 10)),
      "A curve of the share of significant results that are false positives against the prior probability that the null is true, for five percent significance and eighty percent power: about six percent at fifty percent and thirty six percent at ninety percent");
  })();
  FIGURES["p-values-meaning-and-misuse"] = [
    { section: "Key ideas", caption: "Under a true null the p-values are flat; a real effect piles them up near zero.", svg: unif },
    { section: "Worked examples", caption: "The share of significant results that are false depends on the base rate, not just on α.", svg: fdr },
  ];
})();
