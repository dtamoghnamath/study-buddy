// Built-in topics (Statistics, high school, batch 2: sampling and study design): bias in surveys, experiments
// versus observational studies, confounding.
(() => {
  const { chart, text, line, arrow, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "bias-in-surveys",
      subject: "Statistics",
      stage: "High school",
      title: "Bias in Surveys: Undercoverage, Nonresponse and Response Bias",
      keywords: ["sources of survey bias", "undercoverage and sampling frames", "voluntary response polls", "leading and loaded questions", "response bias and order effects", "margin of error does not cover bias", "sampling error versus bias", "randomized response technique", "non sampling errors", "self selected call in polls", "sensitive questions and honesty"],
      intro: [
        "A survey asks a **sample** in order to learn about a **population**. The estimate from a sample will almost never equal the true value exactly, and there are two kinds of error: **random error**, which changes from sample to sample, and **bias**, a **systematic** error that pushes the estimate the same way every time.",
        "Random error shrinks when the sample gets bigger. **Bias does not.** A large survey with a biased design can be precisely wrong.",
        "The margin of error reported in a poll covers only random sampling error. It does not include the biases that come from who is left out, who does not answer, who volunteers and how questions are asked.",
      ],
      key: [
        "**Undercoverage:** some members of the population cannot be reached by the sampling method (for example, a phone survey that uses only landlines).",
        "**Nonresponse:** chosen individuals do not respond, and they differ from those who do.",
        "**Voluntary response:** people choose themselves to take part (call-in and online polls). Those with strong opinions are more likely to respond.",
        "**Response bias:** answers are inaccurate because of the wording or order of questions, the interviewer, or the wish to give a socially acceptable answer.",
        "**Margin of error** for a proportion, at about $95\\%$ confidence, is roughly $\\frac{1}{\\sqrt n}$, so $n=1000$ gives about $\\pm3\\%$.",
      ],
      theory: [
        "**Bias is size times difference.** If a fraction $u$ of the population is missed (or does not respond) and its true mean is $\\mu_u$, while the part that is reached has mean $\\mu_c$, then the bias of the survey is $u(\\mu_c-\\mu_u)$. The bias is large only if the missing fraction is large **and** the missing group is different.",
        "**Why a bigger sample does not help.** Mean squared error equals variance plus bias squared. A larger $n$ makes the variance small but leaves the bias unchanged, so the error cannot fall below the bias.",
        "**Good wording.** Questions should be neutral, clear and about one thing. Loaded words, leading phrases (\"Don't you agree that...\"), double-barreled questions and different answer orders can all shift results.",
        "**Sensitive questions.** People may not answer truthfully about illegal or embarrassing behavior. Anonymous questionnaires and the **randomized response technique** reduce this bias by giving each person a way to answer without revealing their own answer.",
      ],
      proofs: [
        "**Where the margin of error comes from.** The sample proportion $\\hat p$ has standard deviation $\\sqrt{\\frac{p(1-p)}{n}}$. Since $p(1-p)\\leq\\frac14$, this is at most $\\frac{1}{2\\sqrt n}$, so a $95\\%$ margin of about $2$ standard deviations is at most $\\frac{1}{\\sqrt n}$.",
        "**Mean squared error splits.** For an estimator $T$ of $\\theta$, $E[(T-\\theta)^2]=\\text{Var}(T)+(E[T]-\\theta)^2$. The second term is the squared bias and does not depend on $n$ in a biased design.",
        "**Undercoverage bias.** Suppose a fraction $u$ of the population is missed. The true mean is $\\mu=(1-u)\\mu_c+u\\mu_u$. A survey of the reached part estimates $\\mu_c$, so the bias is $\\mu_c-\\mu=\\mu_c-(1-u)\\mu_c-u\\mu_u=u(\\mu_c-\\mu_u)$.",
        "**Nonresponse bias has the same form.** If the nonrespondents are a fraction $u$ with mean $\\mu_{nr}$ and the respondents have mean $\\mu_r$, the same algebra gives a bias of $u(\\mu_r-\\mu_{nr})$.",
        "**The randomized response estimator is unbiased.** With probability $p$ a person answers the sensitive question and with probability $1-p$ its opposite. If a fraction $\\pi$ have the trait, the probability of \"yes\" is $\\lambda=p\\pi+(1-p)(1-\\pi)$. Solving gives $\\pi=\\frac{\\lambda-(1-p)}{2p-1}$ for $p\\neq\\frac12$, so replacing $\\lambda$ by the observed proportion estimates $\\pi$ without bias.",
        "**A larger sample cannot remove a fixed bias.** If the bias is $b$ and the standard deviation is $\\frac{c}{\\sqrt n}$, the typical error is about $\\sqrt{b^2+\\frac{c^2}{n}}$, which tends to $|b|$ as $n$ grows, not to $0$.",
      ],
      example: [
        "A phone poll reaches only people with landlines. They are $80\\%$ of the population, and $55\\%$ of them support a proposal. The other $20\\%$ support it at $40\\%$. The true support is $0.8(55)+0.2(40)=52\\%$ and the poll estimates $55\\%$. The bias is $u(\\mu_c-\\mu_u)=0.2(55-40)=3$ points.",
        "A school mails a survey to $1000$ parents and $40\\%$ respond. Among respondents, $60\\%$ support a new schedule, and among nonrespondents $40\\%$ do. The true support is $0.4(60)+0.6(40)=48\\%$, but the survey reports $60\\%$, a bias of $12$ points. The margin of error for $400$ replies is only about $\\frac{1}{\\sqrt{400}}=5\\%$, so the true value lies **outside** the interval $60\\%\\pm5\\%$.",
        "Randomized response: with probability $p=0.7$ a person answers the question and with $0.3$ its opposite. If $40\\%$ say \"yes\", then $\\pi=\\frac{0.40-0.30}{2(0.7)-1}=\\frac{0.10}{0.40}=25\\%$ have the trait.",
      ],
      mistakes: [
        "Believing that a **large sample** removes bias. It only reduces random error.",
        "Treating the **margin of error** as covering all sources of error.",
        "Treating a **call-in or online poll** as a random sample of the public.",
        "Ignoring **nonresponse** when the response rate is low.",
        "Using **leading or loaded** wording and then trusting the results.",
      ],
      formulas: [
        "bias of a survey that misses a fraction $u$: $u(\\mu_{\\text{reached}}-\\mu_{\\text{missed}})$",
        "$\\text{MSE}=\\text{Var}+\\text{bias}^2$",
        "margin of error for a proportion $\\approx\\frac{1}{\\sqrt n}$ (at most)",
        "randomized response: $\\hat\\pi=\\frac{\\hat\\lambda-(1-p)}{2p-1}$",
      ],
      deep: {
        intro: [
          "**Weighting.** If some groups are under-represented, responses can be weighted so that the sample matches known population shares, such as age and sex. It can only correct for characteristics that are measured.",
          "**Follow-up.** Sending reminders and following up with nonrespondents raises the response rate, which reduces the bias from nonresponse.",
          "**Recall bias.** People may remember past events inaccurately, and people with a health problem may remember past exposures differently from healthy people.",
        ],
        key: [
          "**Weighting** gives each response a weight so that groups match population shares.",
          "**Response rate** is the fraction of chosen individuals who respond.",
          "**Pretesting** a questionnaire finds confusing or biased wording before the survey.",
        ],
        example: [
          "**Weighting.** If $60\\%$ of respondents are women but women are $50\\%$ of the population, each woman's response gets weight $\\frac{50}{60}\\approx0.83$ and each man's $\\frac{50}{40}=1.25$.",
          "**Response rate.** $480$ replies from $1200$ invitations is a rate of $40\\%$.",
          "**Order effect.** Asking about a specific recent scandal before asking about trust in government can lower the reported trust.",
        ],
        mistakes: [
          "Weighting by characteristics that were not measured.",
          "Reporting a high number of responses without the response rate.",
          "Skipping pretesting of questions.",
        ],
        formulas: [
          "weight $=\\frac{\\text{population share}}{\\text{sample share}}$",
          "response rate $=\\frac{\\text{responses}}{\\text{invitations}}$",
          "more follow-up $\\Rightarrow$ smaller nonresponse bias",
        ],
      },
      quiz: [
        mc("Basics", "Bias in a survey is", "a systematic error that pushes the result the same way", ["a random error", "a very small sample", "an honest mistake only"], "It does not average out."),
        mc("Basics", "Does a larger sample reduce bias?", "no", ["yes, always", "only for phone surveys", "only for large populations"], "It reduces random error only."),
        mc("Key ideas", "A call-in poll is an example of", "voluntary response", ["a random sample", "stratified sampling", "a census"], "People choose themselves."),
        mc("Key ideas", "A phone survey that only reaches landlines has", "undercoverage", ["no problems", "a margin of error of zero", "random assignment"], "Some people cannot be reached."),
        mc("Worked examples", "Landline users are $80\\%$ with support $55\\%$; others are $20\\%$ with support $40\\%$. The true support is", "$52\\%$", ["$55\\%$", "$47.5\\%$", "$40\\%$"], "$0.8(55)+0.2(40)$."),
        mc("Worked examples", "In that survey, the bias is", "$3$ points", ["$0$ points", "$15$ points", "$8$ points"], "$0.2(55-40)$."),
        mc("Worked examples", "With $p=0.7$ and $40\\%$ saying yes, the randomized response estimate of the trait is", "$25\\%$", ["$40\\%$", "$10\\%$", "$70\\%$"], "$\\frac{0.40-0.30}{0.40}$.", true),
        mc("Theory and proofs", "The margin of error for $n=400$ is at most about", "$5\\%$", ["$50\\%$", "$0.5\\%$", "$20\\%$"], "$\\frac{1}{\\sqrt{400}}$."),
        mc("Theory and proofs", "Mean squared error equals", "variance plus bias squared", ["variance minus bias", "bias only", "variance only"], "The bias term does not shrink with $n$."),
        mc("Theory and proofs", "For a fixed bias $b$, as $n$ grows the typical error tends to", "$|b|$", ["$0$", "$\\infty$", "$b^2$"], "Only the random part shrinks.", true),
        mc("Common mistakes", "The margin of error in a poll covers", "random sampling error only", ["all errors", "bias from wording", "nonresponse"], "Not the biases."),
        mc("Common mistakes", "A survey with $40\\%$ response rate but respondents who differ from nonrespondents is", "biased", ["unbiased", "exact", "a census"], "Nonresponse bias."),
        mc("Common mistakes", "The question \"Don't you agree the mayor is doing a terrible job?\" is", "leading and likely to bias answers", ["neutral", "double-barreled only", "an unbiased wording"], "It suggests the answer.", true),
        mc("Quick reference", "Margin of error for a proportion is about", "$\\frac{1}{\\sqrt n}$", ["$\\frac{1}{n}$", "$\\sqrt n$", "$n^2$"], "At most, at $95\\%$ confidence."),
        mc("Quick reference", "MSE $=$", "$\\text{Var}+\\text{bias}^2$", ["$\\text{Var}-\\text{bias}$", "$\\text{bias}$", "$\\text{Var}\\cdot\\text{bias}$"], "Variance plus squared bias."),
      ],
    },
    {
      id: "experiments-versus-observational-studies",
      subject: "Statistics",
      stage: "High school",
      title: "Experiments Versus Observational Studies: Randomization, Blocking and Causal Claims",
      keywords: ["random assignment and causal conclusions", "limits of observational studies", "treatment and control groups in experiments", "blocking and paired designs", "completely randomized design", "factors levels and treatments", "natural experiments", "retrospective and prospective studies", "random assignment versus random sampling", "hormone therapy observational versus randomized", "john snow cholera water companies"],
      intro: [
        "To find out whether one thing **causes** another we have to compare outcomes between groups that differ only in the thing we care about. There are two ways to get groups: **experiments** and **observational studies**.",
        "In an **experiment**, the researcher **assigns** the treatment, using chance. In an **observational study**, the researcher only **observes** people as they are, with the treatment chosen by the people themselves or by circumstances.",
        "Only a well-designed experiment with **random assignment** can support the conclusion that a treatment causes a difference. Observational studies can show association and suggest hypotheses.",
      ],
      key: [
        "**Experimental units** (or subjects) receive **treatments**. A **factor** is a variable that is manipulated, and its **levels** are its values. A treatment is a combination of levels, so $2$ factors with $3$ and $2$ levels give $3\\times2=6$ treatments.",
        "**Random assignment** uses chance to decide who gets which treatment, so that the groups are alike on average, even on variables the researcher did not think of.",
        "**Control:** a comparison group (receiving no treatment, a placebo or the standard treatment) so that any change can be compared.",
        "**Replication:** enough units in each group that chance differences are small.",
        "**Blocking:** group similar units into **blocks** and randomize within each block. A **matched pairs** design uses pairs (or the same person twice) and randomizes which gets the treatment.",
      ],
      theory: [
        "**Why random assignment works.** Because the assignment ignores every characteristic of the units, any lurking variable has the same distribution in the groups apart from chance. The expected difference between the groups is zero for every such variable.",
        "**Random assignment is not random sampling.** **Random sampling** chooses the units from the population, so results can be generalized to that population. **Random assignment** divides the chosen units among treatments, so differences can be attributed to the treatment. A study may have either one, both or neither.",
        "**Observational studies.** They can be **retrospective** (looking back at past records) or **prospective** (following people forward). Because people choose their own exposures, the groups usually differ in other ways, so differences in outcomes may be caused by those other differences.",
        "**Natural experiments.** Sometimes circumstances assign people to groups in a way that resembles randomness (for example a lottery or an arbitrary rule). These can give stronger evidence than ordinary observational comparisons, though they are not as strong as a designed experiment.",
        "**Limits of experiments.** Some treatments cannot be assigned for ethical or practical reasons (such as smoking), and volunteers or laboratory settings may not represent everyone, so the results may not apply widely.",
      ],
      proofs: [
        "**Random assignment balances in expectation.** Randomly assign $n_T$ of $n$ units to the treatment group. Each unit is in the treatment group with probability $\\frac{n_T}{n}$, so the expected mean of any variable $Z$ in the treatment group is the mean of $Z$ over all units, and the same holds for the control group. Hence $E[\\bar Z_T-\\bar Z_C]=0$.",
        "**The imbalance gets smaller with more units.** The difference $\\bar Z_T-\\bar Z_C$ has variance about $\\sigma_Z^2\\left(\\frac{1}{n_T}+\\frac{1}{n_C}\\right)$, which falls as the group sizes grow, so large randomized groups are very similar on any lurking variable.",
        "**The number of ways to assign.** Choosing which $10$ of $20$ units get the treatment can be done in $\\binom{20}{10}=184{,}756$ equally likely ways, so each unit's chance of treatment is $\\frac{10}{20}=\\frac12$.",
        "**Why pairing helps.** For paired measurements $X$ and $Y$ with common variance $\\sigma^2$ and correlation $\\rho$, $\\text{Var}(X-Y)=\\sigma^2+\\sigma^2-2\\rho\\sigma^2=2\\sigma^2(1-\\rho)$. When the pairs are similar ($\\rho>0$), the variance of the difference is smaller than the $2\\sigma^2$ of independent groups.",
        "**Counting treatments.** If factor $A$ has $a$ levels and factor $B$ has $b$ levels, each of the $a$ levels of $A$ can be combined with each of the $b$ levels of $B$, so there are $ab$ treatments.",
        "**An association need not be causal.** If a lurking variable $Z$ raises both the chance of the exposure and the outcome, the groups differ in $Z$, so the outcome difference includes the effect of $Z$ as well as of the exposure. Randomization removes this by making $Z$ balanced, which is why the comparison then reflects the treatment alone.",
      ],
      example: [
        "A study of $20$ plants randomly assigns $10$ to a fertilizer and $10$ to none. There are $\\binom{20}{10}=184{,}756$ possible assignments, and each is equally likely, so no plant characteristic is favored.",
        "In $1854$ John Snow compared cholera deaths in London houses supplied by two water companies, one that drew water from a polluted part of the Thames and one from a cleaner part. The rates were about $315$ and $37$ deaths per $10{,}000$ houses, a ratio of about $8.5$. Houses were served by the companies in a way that was nearly unrelated to the residents' characteristics, so it was a **natural experiment**.",
        "Paired design: weights before and after a program for $5$ people give differences $2,-1,3,0,4$, with mean $\\frac{8}{5}=1.6$. Comparing each person with themselves removes differences between people.",
        "Hormone therapy: observational studies found that women who took it had about half the rate of heart disease, but a randomized trial (the Women's Health Initiative) found a **higher** rate, a hazard ratio of about $1.29$. Women who chose the therapy were healthier and wealthier to begin with.",
      ],
      mistakes: [
        "Concluding **causation** from an observational study.",
        "Confusing **random assignment** with **random sampling**.",
        "Thinking that a **control group** is enough without random assignment.",
        "Using **volunteers** for the treatment group and non-volunteers for the control group.",
        "Forgetting that **ethical limits** prevent some experiments, and that experiments may not generalize.",
      ],
      formulas: [
        "number of treatments $=$ (levels of $A$) $\\times$ (levels of $B$)",
        "$\\text{Var}(X-Y)=2\\sigma^2(1-\\rho)$ for paired measurements",
        "ways to choose $k$ of $n$ units: $\\binom{n}{k}=\\frac{n!}{k!(n-k)!}$",
        "random assignment: $E[\\bar Z_T-\\bar Z_C]=0$ for every variable $Z$",
      ],
      deep: {
        intro: [
          "**Randomized block designs.** If units differ in a variable that affects the outcome (such as age or soil type), divide them into blocks and randomize within each. Comparisons are then made within blocks, which reduces variation.",
          "**Blinding.** In a **double-blind** experiment neither the subjects nor those measuring the outcome know who got which treatment, so expectations cannot affect the results.",
          "**Statistical significance.** If the difference between the groups is larger than would plausibly occur by chance in the random assignment, it is called statistically significant, and it can be attributed to the treatment.",
        ],
        key: [
          "**Block:** a group of similar units, within which treatments are randomized.",
          "**Double-blind:** neither subjects nor evaluators know the treatment.",
          "**Statistically significant:** unlikely to be due to chance alone.",
        ],
        example: [
          "**Block.** Plots on a hill and plots in a valley are separate blocks, and each block gets both fertilizers.",
          "**Double-blind.** A pharmacist labels pills with codes, and neither doctor nor patient knows which is which.",
          "**Significance.** A difference of $2$ points between groups when chance would typically produce $\\pm0.5$ is unlikely to be chance.",
        ],
        mistakes: [
          "Ignoring blocks that make the groups more alike.",
          "Letting evaluators know the treatment.",
          "Calling a result significant without comparing it to chance variation.",
        ],
        formulas: [
          "blocked design: compare treatments within blocks",
          "double-blind: subjects and evaluators both unaware",
          "significant: difference larger than chance variation",
        ],
      },
      quiz: [
        mc("Basics", "In an experiment, the researcher", "assigns the treatments", ["only observes", "chooses the sample only", "removes control groups"], "That is what makes it an experiment."),
        mc("Basics", "Only which kind of study can support a claim of cause and effect?", "a well-designed randomized experiment", ["any survey", "a case study", "an observational study"], "Random assignment balances lurking variables."),
        mc("Key ideas", "$2$ factors with $3$ levels and $2$ levels give how many treatments?", "$6$", ["$5$", "$3$", "$2$"], "$3\\times2$."),
        mc("Key ideas", "Random assignment is used to", "make the groups alike on average", ["choose the population", "avoid a control group", "remove all variation"], "It balances lurking variables."),
        mc("Worked examples", "In how many ways can $10$ of $20$ plants be chosen for a fertilizer?", "$184{,}756$", ["$100$", "$200$", "$20!$"], "$\\binom{20}{10}$."),
        mc("Worked examples", "Snow's water company rates of $315$ and $37$ per $10{,}000$ houses have a ratio of about", "$8.5$", ["$278$", "$0.12$", "$2$"], "$\\frac{315}{37}\\approx8.5$."),
        mc("Worked examples", "Paired differences $2,-1,3,0,4$ have a mean of", "$1.6$", ["$0$", "$8$", "$2$"], "$\\frac{8}{5}$.", true),
        mc("Theory and proofs", "Random assignment ensures that the expected difference between groups in a lurking variable is", "zero", ["one", "large", "unknown"], "Each unit is equally likely to go to either group."),
        mc("Theory and proofs", "For paired measurements with correlation $\\rho$, $\\text{Var}(X-Y)=$", "$2\\sigma^2(1-\\rho)$", ["$2\\sigma^2(1+\\rho)$", "$\\sigma^2$", "$2\\rho\\sigma^2$"], "Smaller when $\\rho>0$."),
        mc("Theory and proofs", "Random sampling allows results to be generalized to the population, while random assignment allows", "differences to be attributed to the treatment", ["generalization only", "no conclusions", "choosing the sample"], "Two different purposes.", true),
        mc("Common mistakes", "A study finds that women who take a supplement have fewer heart problems. Can we conclude that it works?", "no, because the women chose to take it", ["yes, always", "yes, if the sample is large", "only if the women are young"], "Observational study."),
        mc("Common mistakes", "Giving the treatment to volunteers and using non-volunteers as controls", "does not give comparable groups", ["is a good design", "is random assignment", "removes bias"], "Volunteers differ."),
        mc("Common mistakes", "A well-designed experiment's results always apply to everyone", "false: they may not generalize beyond the units studied", ["true", "true for all treatments", "true if blinded"], "Generalization depends on the sample.", true),
        mc("Quick reference", "A block in a randomized block design is", "a group of similar units, randomized within", ["a random sample", "a type of control", "a placebo"], "Reduces variation."),
        mc("Quick reference", "A double-blind study means", "neither subjects nor evaluators know the treatment", ["only subjects do not know", "nobody is assigned", "there is no control"], "Avoids expectation effects."),
      ],
    },
    {
      id: "confounding-and-simpsons-paradox",
      subject: "Statistics",
      stage: "High school",
      title: "Confounding: Lurking Variables, Simpson's Paradox and Adjustment",
      keywords: ["lurking variables and confounders", "simpson's paradox", "kidney stone treatment example", "healthy user bias", "confounding by indication", "stratifying to control a confounder", "omitted variable bias", "confounder versus mediator", "ice cream sales and drownings", "standardized rates", "how randomization removes confounders"],
      intro: [
        "A **confounder** (or **lurking variable**) is a third variable that is related to both the **explanatory** variable (the treatment or exposure) and the **response**, so that its effect gets mixed up with the effect we want to measure.",
        "When a study is confounded, we **cannot** tell how much of an observed difference is due to the explanatory variable and how much is due to the confounder.",
        "Confounding can even **reverse** a conclusion, as in **Simpson's paradox**, where a treatment that looks worse overall is better in every subgroup.",
      ],
      key: [
        "**Confounder:** a variable $Z$ that influences the explanatory variable $X$ and the response $Y$. Its effect on $Y$ is mixed with that of $X$.",
        "**Example:** ice cream sales and drownings are both higher in summer. Temperature is the confounder, so ice cream sales do not cause drownings.",
        "**Simpson's paradox:** a trend that appears in several groups disappears or reverses when the groups are combined.",
        "**Ways to deal with confounding:** randomized assignment, **stratifying** (comparing within groups of the confounder), matching and statistical adjustment. Only **measured** confounders can be adjusted for.",
        "A **mediator** lies **on** the causal path from $X$ to $Y$. It should not be adjusted away, because that would remove part of the effect we want.",
      ],
      theory: [
        "**What makes a confounder.** To bias a comparison, $Z$ must be associated with $X$ **and** with $Y$ (and not just be a result of $X$). If $Z$ is unrelated to $X$, it cannot create a false difference between exposure groups.",
        "**Overall rates are weighted averages.** The overall success rate of a treatment is $\\sum_k w_k r_k$, where $r_k$ is its rate in group $k$ and $w_k$ is the fraction of its patients in that group. If the treatments have different mixes of groups, the overall rates are not comparable.",
        "**Standardizing.** To compare fairly, apply the **same** weights (for example the total population's group shares) to both treatments' subgroup rates.",
        "**Confounding by indication.** Sicker patients are more likely to get a strong treatment, so the treatment can look harmful because its patients were sicker to begin with.",
        "**Healthy user bias.** People who choose a healthy behavior (a supplement, an exercise program) tend to be healthier in other ways, which makes the behavior look more beneficial than it is.",
      ],
      proofs: [
        "**Overall rate is a weighted average.** If treatment $A$ has $n_k$ patients in group $k$ with $s_k$ successes, the overall rate is $\\frac{\\sum s_k}{\\sum n_k}=\\sum\\frac{n_k}{\\sum n_j}\\cdot\\frac{s_k}{n_k}=\\sum w_kr_k$.",
        "**Why the paradox can happen.** If $A$ does better in every group ($r_k^A>r_k^B$) but gives most of its patients the hard group (low rates) while $B$ gives most of its patients the easy group (high rates), then the weights favor $B$ and the weighted overall rate of $B$ can exceed that of $A$.",
        "**Omitted variable bias.** Suppose $Y=\\beta X+\\gamma Z+e$. The slope of $Y$ on $X$ alone is $\\frac{\\text{Cov}(X,Y)}{\\text{Var}(X)}=\\beta+\\gamma\\frac{\\text{Cov}(X,Z)}{\\text{Var}(X)}$, so the bias is $\\gamma\\frac{\\text{Cov}(X,Z)}{\\text{Var}(X)}$.",
        "**A variable must relate to both to confound.** In the formula the bias is $0$ if $\\gamma=0$ (no effect on $Y$) or if $\\text{Cov}(X,Z)=0$ (unrelated to $X$).",
        "**Randomization removes confounding.** If $X$ is assigned at random, then $\\text{Cov}(X,Z)=0$ in expectation for every $Z$, so the bias term above is $0$ on average.",
        "**Standardized comparison.** Using a common set of weights $w_k$ for both treatments, the standardized rates are $\\sum w_kr_k^A$ and $\\sum w_kr_k^B$. If $r_k^A>r_k^B$ for all $k$, then $\\sum w_kr_k^A>\\sum w_kr_k^B$, so the standardized comparison agrees with the subgroup comparisons.",
      ],
      example: [
        "Kidney stone treatments. **Treatment A:** small stones $81$ of $87$ successful ($93\\%$), large stones $192$ of $263$ ($73\\%$). **Treatment B:** small stones $234$ of $270$ ($87\\%$), large stones $55$ of $80$ ($69\\%$). A is better for both sizes.",
        "Overall, A has $\\frac{273}{350}=78\\%$ and B has $\\frac{289}{350}\\approx83\\%$, so B looks better. The confounder is **stone size**: A was used mostly for the harder large stones ($263$ of $350$) and B mostly for small ones ($270$ of $350$).",
        "Standardize with the total stone mix ($357$ small and $343$ large, so $51\\%$ and $49\\%$). A: $0.51(93.1)+0.49(73.0)\\approx83.3\\%$. B: $0.51(86.7)+0.49(68.8)\\approx77.9\\%$. Now A is better, in agreement with the subgroups.",
        "Omitted variable bias: if the true effect is $\\beta=2$, $\\gamma=3$ and $\\frac{\\text{Cov}(X,Z)}{\\text{Var}(X)}=0.5$, then a regression on $X$ alone gives a slope of $2+3(0.5)=3.5$, overstating the effect by $1.5$.",
      ],
      mistakes: [
        "Assuming that an **association** between two variables means one causes the other.",
        "Comparing **overall rates** of groups with different mixes of subgroups.",
        "**Adjusting for a mediator**, which removes part of the effect being studied.",
        "Believing that **adjustment** can fix **unmeasured** confounders.",
        "Believing that a **larger sample** removes confounding. It does not.",
      ],
      formulas: [
        "overall rate $=\\sum_k w_kr_k$ (weights are group shares)",
        "omitted variable bias $=\\gamma\\,\\frac{\\text{Cov}(X,Z)}{\\text{Var}(X)}$",
        "standardized rate $=\\sum_k w_k^{\\text{common}}\\,r_k$",
        "confounder: related to both $X$ and $Y$, and not on the path from $X$ to $Y$",
      ],
      deep: {
        intro: [
          "**Berkeley admissions (1973).** Overall, about $44\\%$ of male applicants and $35\\%$ of female applicants were admitted, which looked like bias against women. Within most departments, women's admission rates were as high as men's or higher. Women had applied more to the departments that were harder to get into, so department was the confounder.",
          "**Colliders.** If $X$ and $Y$ both cause $Z$, then selecting on $Z$ can create an association between $X$ and $Y$ even if none exists (for example, among hospital patients, two unrelated illnesses can appear negatively related).",
          "**Causal diagrams.** Drawing arrows for assumed causes helps to decide which variables to adjust for: confounders yes, mediators and colliders no.",
        ],
        key: [
          "**Collider:** a variable caused by both $X$ and $Y$.",
          "**Causal diagram:** arrows from causes to effects.",
          "**Selection bias:** bias from studying only a subset chosen in a way related to $X$ and $Y$.",
        ],
        example: [
          "**Berkeley.** Men: $8442$ applicants and $3738$ admitted ($44\\%$). Women: $4321$ applicants and $1494$ admitted ($35\\%$).",
          "**Collider.** Among admitted students, those with high test scores and those with high grades both got in, so within the admitted group the two can look negatively related.",
          "**Diagram.** Temperature $\\to$ ice cream sales, temperature $\\to$ drownings, with no arrow between sales and drownings.",
        ],
        mistakes: [
          "Adjusting for a collider and creating a false association.",
          "Ignoring that the sample was selected in a way that relates to the variables.",
          "Drawing a causal diagram without checking the assumptions.",
        ],
        formulas: [
          "collider: $X\\to Z\\leftarrow Y$ (do not condition on $Z$)",
          "confounder: $X\\leftarrow Z\\to Y$ (adjust for $Z$)",
          "mediator: $X\\to M\\to Y$ (do not adjust away)",
        ],
      },
      quiz: [
        mc("Basics", "A confounder is a variable that is related to", "both the explanatory and the response variable", ["only the response", "neither variable", "only the sample size"], "It mixes up the effects."),
        mc("Basics", "Ice cream sales and drownings are both higher in summer. The confounder is", "temperature", ["ice cream", "swimming pools", "the sample size"], "It affects both."),
        mc("Key ideas", "Simpson's paradox occurs when", "a trend in subgroups reverses when the groups are combined", ["data are missing", "a sample is too small", "two variables are equal"], "Because of different group mixes."),
        mc("Key ideas", "A mediator is a variable that", "lies on the path from the explanatory to the response variable", ["is unrelated to both", "is always a confounder", "should always be adjusted away"], "Adjusting for it removes part of the effect."),
        mc("Worked examples", "In the kidney stone data, treatment A's overall success rate is", "$78\\%$", ["$93\\%$", "$83\\%$", "$73\\%$"], "$\\frac{273}{350}$."),
        mc("Worked examples", "In that data, which treatment is better in each stone size?", "treatment A", ["treatment B", "neither", "it depends on the sample size"], "$93>87$ and $73>69$."),
        mc("Worked examples", "Why does B look better overall in the kidney stone data?", "B was used mostly for the easier, small stones", ["B is a better treatment", "A had no patients", "the data are wrong"], "Stone size is the confounder.", true),
        mc("Theory and proofs", "The overall success rate of a treatment is", "a weighted average of its subgroup rates", ["the sum of its subgroup rates", "the largest subgroup rate", "unrelated to subgroups"], "The weights are the group shares."),
        mc("Theory and proofs", "In $Y=\\beta X+\\gamma Z+e$, omitting $Z$ biases the slope of $X$ by", "$\\gamma\\frac{\\text{Cov}(X,Z)}{\\text{Var}(X)}$", ["$\\beta$", "$\\gamma+\\beta$", "$0$ always"], "It vanishes if $\\gamma=0$ or $\\text{Cov}(X,Z)=0$."),
        mc("Theory and proofs", "With $\\beta=2$, $\\gamma=3$ and $\\frac{\\text{Cov}(X,Z)}{\\text{Var}(X)}=0.5$, the slope on $X$ alone is", "$3.5$", ["$2$", "$5$", "$1.5$"], "$2+3(0.5)$.", true),
        mc("Common mistakes", "Which is true?", "adjustment can only remove measured confounders", ["a big sample removes all confounding", "adjustment removes unmeasured confounders", "confounding never matters"], "Unmeasured ones remain."),
        mc("Common mistakes", "Comparing overall rates for groups with different subgroup mixes can be", "misleading", ["always fair", "required", "the best method"], "Simpson's paradox."),
        mc("Common mistakes", "Sicker patients getting a stronger drug can make the drug look harmful. This is", "confounding by indication", ["random error", "a blinded effect", "a placebo effect"], "Sickness is related to treatment and outcome.", true),
        mc("Quick reference", "A way that removes confounding by design is", "random assignment", ["a larger sample", "a longer survey", "a bigger table"], "It balances lurking variables."),
        mc("Quick reference", "A confounder must be related to", "both $X$ and $Y$", ["only $X$", "only $Y$", "neither"], "Otherwise it cannot bias the comparison."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const biasVar = (() => {
    const c = chart({ x: [-4, 8], y: [0, 0.9], pad: { l: 20, r: 16, t: 28, b: 44 } });
    const pdf = (m, s) => (x) => Math.exp(-0.5 * ((x - m) / s) ** 2) / (s * Math.sqrt(2 * Math.PI));
    return c.wrap(c.axes({ xlabel: "possible survey results (true value at 0)", origin: false, xticks: [[0]], yticks: [] }) +
      c.curve(pdf(0, 1.6), "fg-a", { from: -4, to: 8 }) + c.curve(pdf(3, 0.45), "fg-b", { from: -4, to: 8 }) + c.line(0, 0, 0, 0.9, "fg-ink", true) +
      c.text(-3.9, 0.36, "unbiased but wide", label("fg-ta", "start", 10)) + c.text(-3.9, 0.31, "(small n)", label("fg-ta", "start", 10)) + c.text(3.5, 0.87, "biased, but precise (big n)", label("fg-tb", "start", 10)) + c.text(0.1, 0.84, "true value", label("fg-tm", "start", 10)),
      "Two bell curves of possible survey results: a wide curve centered on the true value and a narrow curve centered away from it, showing that a large sample shrinks the spread but not the bias");
  })();
  const nonresp = (() => {
    const c = chart({ x: [0, 4], y: [0, 80], pad: { l: 52, r: 16, t: 28, b: 56 } });
    return c.wrap(c.axes({ ylabel: "percent supporting the new schedule", origin: false, yticks: [[20], [40], [60], [80]] }) +
      c.rect(0.4, 0, 1.2, 48, "fg-fill-a") + c.rect(1.8, 0, 2.6, 60, "fg-fill-b") +
      c.line(2.2, 55, 2.2, 65, "fg-ink") + c.line(2.1, 55, 2.3, 55, "fg-ink") + c.line(2.1, 65, 2.3, 65, "fg-ink") +
      c.text(0.8, 53, "48%", label("fg-t", "middle", 13)) + c.text(2.2, 70, "60% ± 5%", label("fg-t", "middle", 12)) +
      c.text(0.8, -7, "true support", label("fg-tm", "middle", 10)) + c.text(2.2, -7, "survey (40% responded)", label("fg-tm", "middle", 10)) +
      c.text(3.95, 30, "the true value lies outside", label("fg-tb", "end", 10)) + c.text(3.95, 24, "the margin of error", label("fg-tb", "end", 10)),
      "A bar chart comparing true support of forty eight percent with a survey estimate of sixty percent plus or minus five from a forty percent response rate, so the true value lies outside the reported margin of error");
  })();
  FIGURES["bias-in-surveys"] = [
    { section: "Key ideas", caption: "A bigger sample shrinks the spread (random error) but not the bias.", svg: biasVar },
    { section: "Worked examples", caption: "Nonresponse: the margin of error does not cover the bias of 12 points.", svg: nonresp },
  ];

  const design = (() => {
    const box = (x, y, w, h, t, d, cls) => rect(x, y, w, h, cls, 10) + text(x + w / 2, y + 22, t, label("fg-t", "middle", 12)) + text(x + w / 2, y + 38, d, label("fg-tm", "middle", 10));
    return FG.svg(
      text(280, 16, "A randomized experiment", label("fg-ta", "middle", 14)) +
      box(8, 74, 100, 52, "Units", "20 plants", "fg-fill-a") + box(150, 74, 110, 52, "Random", "assignment", "fg-fill-d") +
      box(310, 28, 120, 52, "Treatment", "fertilizer", "fg-fill-c") + box(310, 120, 120, 52, "Control", "no fertilizer", "fg-fill-b") +
      box(450, 74, 104, 52, "Compare", "growth", "fg-fill-a") +
      arrow(110, 100, 148, 100, "fg-ink") + arrow(262, 90, 308, 58, "fg-ink") + arrow(262, 110, 308, 142, "fg-ink") + arrow(432, 58, 448, 90, "fg-ink") + arrow(432, 142, 448, 112, "fg-ink") +
      text(280, 196, "Chance decides who gets which treatment, so lurking variables balance out.", label("fg-tb", "middle", 11)),
      "A flow from units to random assignment to a treatment group and a control group, and then to a comparison of outcomes", { w: 560, h: 208 });
  })();
  const hrt = (() => {
    const c = chart({ x: [0, 4], y: [0, 1.6], pad: { l: 52, r: 16, t: 28, b: 56 } });
    return c.wrap(c.axes({ ylabel: "relative risk of heart disease", origin: false, yticks: [[0.5], [1], [1.5]] }) + c.line(0, 1, 4, 1, "fg-ink", true) +
      c.rect(0.4, 0, 1.4, 0.5, "fg-fill-a") + c.rect(2.2, 0, 3.2, 1.29, "fg-fill-b") +
      c.text(0.9, 0.56, "about 0.5", label("fg-t", "middle", 12)) + c.text(2.7, 1.35, "1.29", label("fg-t", "middle", 13)) +
      c.text(0.9, -0.12, "observational studies", label("fg-tm", "middle", 10)) + c.text(2.7, -0.12, "randomized trial", label("fg-tm", "middle", 10)) + c.text(3.95, 1.06, "no effect (1.0)", label("fg-tm", "end", 10)),
      "A bar chart of relative risk of heart disease with hormone therapy: about point five in observational studies, suggesting protection, and about one point two nine in a randomized trial, suggesting slightly higher risk, with a dashed line at no effect");
  })();
  FIGURES["experiments-versus-observational-studies"] = [
    { section: "Key ideas", caption: "Random assignment is what lets a difference be attributed to the treatment.", svg: design },
    { section: "Worked examples", caption: "Hormone therapy and heart disease: observational and randomized studies disagreed (approximate values).", svg: hrt },
  ];

  const triangle = (() => {
    return FG.svg(
      text(280, 16, "A confounder affects both variables", label("fg-ta", "middle", 14)) +
      rect(200, 34, 160, 46, "fg-fill-d", 10) + text(280, 62, "Temperature (confounder)", label("fg-t", "middle", 12)) +
      rect(40, 140, 150, 46, "fg-fill-a", 10) + text(115, 168, "Ice cream sales", label("fg-t", "middle", 12)) +
      rect(370, 140, 150, 46, "fg-fill-b", 10) + text(445, 168, "Drownings", label("fg-t", "middle", 12)) +
      arrow(240, 82, 140, 138, "fg-ink") + arrow(320, 82, 420, 138, "fg-ink") + line(192, 163, 368, 163, "fg-grid", true) +
      text(280, 156, "association, but no cause", label("fg-tb", "middle", 11)) +
      text(280, 206, "Hotter days raise both. Selling more ice cream does not cause drownings.", label("fg-tm", "middle", 11)),
      "A diagram with temperature pointing to ice cream sales and to drownings, and a dashed line between ice cream sales and drownings labeled association but no cause", { w: 560, h: 218 });
  })();
  const simpson = (() => {
    const c = chart({ x: [0, 7.4], y: [0, 110], pad: { l: 52, r: 16, t: 28, b: 56 } });
    const groups = [[0.3, "small stones", 93, 87], [2.7, "large stones", 73, 69], [5.1, "overall", 78, 83]];
    return c.wrap(c.axes({ ylabel: "success rate (%)", origin: false, yticks: [[25], [50], [75], [100]] }) +
      groups.map(([x, name, a, b]) => c.rect(x, 0, x + 0.9, a, "fg-fill-a") + c.rect(x + 0.95, 0, x + 1.85, b, "fg-fill-b") + c.text(x + 0.45, a + 5, String(a), label("fg-t", "middle", 11)) + c.text(x + 1.4, b + 5, String(b), label("fg-t", "middle", 11)) + c.text(x + 0.95, -8, name, label("fg-tm", "middle", 10))).join("") +
      c.text(7.3, 105, "blue: treatment A    orange: treatment B", label("fg-tm", "end", 10)),
      "Grouped bars of success rates for treatments A and B: A is higher for small stones and for large stones, but B is higher overall, illustrating Simpson's paradox");
  })();
  FIGURES["confounding-and-simpsons-paradox"] = [
    { section: "Key ideas", caption: "Temperature is a confounder: it drives both ice cream sales and drownings.", svg: triangle },
    { section: "Worked examples", caption: "Simpson's paradox in the kidney stone data: A wins in each group, B wins overall.", svg: simpson },
  ];
})();
