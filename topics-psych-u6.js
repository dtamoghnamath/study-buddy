// Built-in topics (Psychology, undergraduate, batch 6: research methods and statistics): experimental design,
// statistics for psychology, survey methods, threats to validity.
(() => {
  const { chart, text, line, arrow, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "experimental-design-factorial-counterbalancing",
      subject: "Psychology",
      stage: "Undergraduate",
      title: "Experimental Design: Between, Within and Factorial Designs",
      keywords: ["between subjects versus within subjects", "counterbalancing and latin square", "factorial design interaction", "main effect and interaction", "demand characteristics", "experimenter expectancy", "double blind procedure", "pygmalion effect", "quasi experiment", "matched pairs design", "manipulation check", "solomon four group design"],
      theoryHeading: "Theory and evidence",
      intro: [
        "An **experiment** tests a causal claim by deliberately changing one thing (the **independent variable**) and measuring its effect on another (the **dependent variable**) while holding everything else constant or balanced. Good experimental design is the set of choices that make the comparison fair.",
        "The central choices are how to assign people to conditions (**between-subjects** or **within-subjects**), how many independent variables to vary at once (**factorial** designs) and how to prevent the expectations of participants and researchers from affecting the results.",
        "The key idea is that a design should rule out **alternative explanations** in advance. Each design feature, such as random assignment, a control group, counterbalancing or blinding, exists to eliminate one specific alternative explanation.",
      ],
      key: [
        "**Between-subjects design:** each participant is in only one condition, and groups are compared. **Within-subjects design:** each participant experiences all conditions.",
        "**Random assignment:** every participant has the same chance of being in each condition, which makes the groups equal on average before the treatment, even on variables the researcher did not think about.",
        "**Counterbalancing:** varying the order of conditions across participants so that practice, fatigue and carryover are not confounded with the condition. A **Latin square** is an efficient way to do this.",
        "**Factorial design:** two or more independent variables are crossed. It tests the **main effect** of each variable and their **interaction**, in which the effect of one depends on the level of another.",
        "**Blinding:** keeping participants (single-blind) and also the experimenters who collect data (double-blind) unaware of the condition.",
      ],
      theory: [
        "**Between versus within.** Between-subjects designs avoid order effects but need more participants, since people differ. Within-subjects designs use each person as their own control and so need fewer participants and have more power, but they risk **order and carryover effects** and are not possible when a treatment cannot be undone (for example, a teaching method).",
        "**Random assignment is not random sampling.** Random **assignment** supports causal conclusions inside the study (internal validity). Random **sampling** supports generalizing to a population (external validity). A study can have either one without the other.",
        "**Factorial logic.** A $2 \\times 2$ design has four cells. A main effect is the difference between the marginal means of one factor, averaged over the other. An interaction means the lines in the plot of cell means are not parallel. Interactions often matter more than main effects because they show when and for whom an effect occurs.",
        "**Expectations.** Participants guess what the study is about and may behave accordingly (**demand characteristics**). Experimenters may unknowingly treat conditions differently or record data in line with their hypotheses (**experimenter expectancy**). Blinding, standard scripts and automated procedures reduce both.",
        "**When assignment cannot be random.** In a **quasi-experiment** the groups already exist, for example classes or hospitals. Causal conclusions are weaker, because the groups may differ in advance, so researchers add pretests, comparison groups and statistical controls.",
      ],
      proofs: [
        "**The lady tasting tea and Fisher's design (1920s to 1935).** Ronald Fisher, working on agricultural experiments, developed random assignment and factorial designs. He argued that varying several factors at once is more efficient than varying one at a time and shows interactions. His book *The Design of Experiments* (1935) opens with the example of a woman who claimed to tell whether milk or tea was poured first, and shows how randomizing the order of cups gives a fair test.",
        "**Demand characteristics (1962).** Orne gave participants a boring task of adding up long rows of numbers and then tearing the sheet into pieces and starting again. Many participants kept going for hours, because they inferred that the experiment must have a purpose. The result shows that people work out what the experimenter wants and cooperate, so a study must make sure that cooperation cannot produce the effect.",
        "**Experimenter expectancy (1963).** Rosenthal and Fode told student experimenters that their rats were bred to be either \"maze-bright\" or \"maze-dull\". The rats were in fact assigned at random. The \"bright\" rats nevertheless performed better, which suggests that the students' expectations influenced how they handled and recorded the animals. This is the main reason for double-blind procedures.",
        "**The Pygmalion study (1968).** Rosenthal and Jacobson told teachers that certain pupils, selected at random, would show a spurt in intellectual growth. At the end of the year some of these children, mainly in the first and second grades, showed larger gains in test scores. The study was influential and later criticized for the quality of the test and the analysis, so the size of such expectancy effects in classrooms is debated.",
        "**Random assignment in a field trial (1954).** In the Salk polio vaccine trials, some areas used a placebo-controlled design in which children were randomly assigned to vaccine or salt water injection, while others used an observed-control design in which second graders were vaccinated and first and third graders were not. The placebo-controlled results were clear, with polio rates of about $28$ per $100{,}000$ among the vaccinated children against about $71$ per $100{,}000$ among those who got the placebo. The observed-control design was harder to interpret, because the vaccinated group depended on parental consent, which was linked to other risk factors.",
        "**Pretest effects (1949).** Solomon proposed a four-group design to find out whether taking a pretest changes the effect of a treatment. Two groups get the treatment, one with and one without a pretest, and two groups do not get the treatment, again with and without a pretest. This allows the researcher to separate the effect of the treatment, the effect of the pretest and their interaction.",
      ],
      example: [
        "**Counterbalancing.** With $3$ conditions there are $3! = 6$ possible orders. A $3 \\times 3$ Latin square uses only $3$ orders so that each condition appears once in each position. With $4$ conditions, a full set needs $24$ orders and a Latin square only $4$.",
        "**A $2 \\times 2$ factorial.** Test scores (higher is better) for rested or sleep-deprived people, with or without caffeine: rested $80$ (no caffeine) and $82$ (caffeine), sleep-deprived $60$ (no caffeine) and $72$ (caffeine). The main effect of sleep is $\\dfrac{80 + 82}{2} - \\dfrac{60 + 72}{2} = 81 - 66 = 15$. The main effect of caffeine is $\\dfrac{82 + 72}{2} - \\dfrac{80 + 60}{2} = 77 - 70 = 7$. Caffeine helps by $2$ points when rested and by $12$ when sleep-deprived, so there is an **interaction**.",
        "**Double blind.** In a drug trial, neither the patients nor the doctors measuring symptoms know who received the drug, so neither expectation nor hope can bias the measurements.",
      ],
      mistakes: [
        "Confusing **random assignment** with **random sampling**. They solve different problems.",
        "Interpreting main effects when there is a clear **interaction**. If the effect of caffeine depends on sleep, a single overall caffeine effect hides the pattern.",
        "Using a within-subjects design without **counterbalancing**, so that condition is confounded with order.",
        "Assuming that **a control group** is enough. Without blinding, expectations can still differ between groups.",
      ],
      formulas: [
        "number of orders for $k$ conditions: $k!$ (all orders) versus $k$ (Latin square)",
        "main effect of A $=$ mean of A$_1$ cells $-$ mean of A$_2$ cells",
        "interaction: effect of A differs across levels of B (non-parallel lines)",
        "random assignment $\\to$ groups equal on average before treatment",
      ],
      deep: {
        intro: [
          "**Manipulation checks.** A researcher checks that the manipulation worked, for instance by asking people in the \"anxious\" condition how anxious they feel. Without such a check, a null result may only mean that the manipulation failed.",
          "**Blocking and matching.** If a nuisance variable, such as age, is strongly related to the outcome, participants can be grouped into blocks and randomly assigned within each block, which reduces noise and increases power.",
          "**Choosing a design.** A good choice depends on whether the treatment can be undone, how large individual differences are, how many participants are available and the risk of order effects.",
        ],
        key: [
          "**Manipulation check:** a measure that confirms the independent variable had its intended effect.",
          "**Blocking:** assigning at random within groups that are similar on a nuisance variable.",
          "**Carryover effect:** an earlier condition affects performance in a later one.",
        ],
        example: [
          "**Manipulation check.** Participants shown a sad film rate their sadness before the main task.",
          "**Blocking.** Participants are sorted into age bands and randomized within each band.",
          "**Carryover.** After learning a strategy in condition A, a person uses it in condition B.",
        ],
        mistakes: [
          "Treating a non-significant result as proof of no effect without checking that the manipulation worked.",
          "Ignoring individual differences in a between-subjects design with small samples.",
          "Using a within-subjects design when learning in one condition carries over.",
        ],
        formulas: [
          "within-subjects: each person compared with themselves, which removes between-person variance",
          "blocking: randomize within blocks of similar participants",
          "manipulation check: IV $\\to$ intended psychological state",
        ],
      },
      quiz: [
        mc("Basics", "In a between-subjects design, each participant", "is in only one condition", ["is in every condition", "chooses their condition", "is not measured"], "Groups are compared."),
        mc("Basics", "Random assignment makes the groups", "equal on average before the treatment", ["identical for sure", "chosen by participants", "larger"], "Even on unmeasured variables."),
        mc("Key ideas", "Counterbalancing is used to prevent", "order effects from being confounded with condition", ["demand characteristics", "random sampling", "attrition"], "Practice and fatigue."),
        mc("Key ideas", "An interaction means that", "the effect of one variable depends on another", ["the variables are identical", "there is no effect", "the study failed"], "Non-parallel lines."),
        mc("Worked examples", "With $4$ conditions, a Latin square needs how many orders?", "4", ["24", "16", "8"], "One per condition; full counterbalancing needs 24."),
        mc("Worked examples", "In the caffeine and sleep example, caffeine helps by $2$ points when rested and $12$ when deprived, showing", "an interaction", ["no effect", "only a main effect of sleep", "a failed manipulation"], "The effect depends on sleep."),
        mc("Worked examples", "In a double-blind drug trial, who does not know who received the drug?", "both patients and the people measuring outcomes", ["only the patients", "only the doctors", "nobody"], "Prevents expectation bias.", true),
        mc("Theory and evidence", "In Rosenthal and Fode's rat study, the \"maze-bright\" rats did better although they were", "assigned at random", ["actually brighter", "older", "fed more"], "Experimenter expectancy."),
        mc("Theory and evidence", "In Orne's study, many participants kept adding numbers and tearing up sheets because they", "assumed the task had a purpose", ["liked boredom", "were paid per sheet", "forgot to stop"], "Demand characteristics."),
        mc("Theory and evidence", "Rosenthal and Jacobson's Pygmalion findings have been", "influential but criticized", ["perfectly replicated", "ignored", "proven false in every case"], "Debated.", true),
        mc("Common mistakes", "Random assignment and random sampling are", "different: one supports causal claims, the other generalization", ["the same", "both about sample size", "both about blinding"], "Internal versus external validity."),
        mc("Common mistakes", "When there is a strong interaction, interpreting only main effects", "can hide the real pattern", ["is always best", "is required", "is the same thing"], "Describe the interaction."),
        mc("Common mistakes", "A control group by itself", "does not prevent expectation effects", ["removes all bias", "makes blinding unnecessary", "removes demand characteristics"], "Blinding is still needed.", true),
        mc("Quick reference", "A study in which existing groups are compared without random assignment is a", "quasi-experiment", ["true experiment", "survey", "case study"], "Weaker causal evidence."),
        mc("Quick reference", "Confirming that the independent variable had its intended effect is a", "manipulation check", ["control group", "debriefing", "pilot sample"], "For example, rating induced sadness."),
      ],
    },
    {
      id: "statistics-psychology-significance-power",
      subject: "Psychology",
      stage: "Undergraduate",
      title: "Statistics for Psychology: Significance, Effect Sizes, Intervals and Power",
      keywords: ["statistics for psychology", "null hypothesis significance testing", "type i and type ii errors", "statistical power analysis", "t test for two groups", "researcher degrees of freedom", "false positive psychology", "bonferroni correction", "cohen 1962 power survey", "meaning of a 95 percent interval", "multiple testing problem", "sample size planning"],
      theoryHeading: "Theory and evidence",
      intro: [
        "Psychological data are noisy: people differ, measures are imperfect and samples are small. **Inferential statistics** gives rules for deciding how much a pattern in a sample tells us about the population, and how much could be chance.",
        "The most common approach is **null hypothesis significance testing**. A researcher assumes there is no effect (the null hypothesis), computes how surprising the data would be under that assumption, and rejects the null if the data are surprising enough.",
        "A modern view stresses four connected ideas: the **p value**, the **effect size**, the **confidence interval** and **power**. Understanding what each one does, and does not, tell us is one of the most useful skills in reading psychology.",
      ],
      key: [
        "**$p$ value:** the probability of getting data at least as extreme as those observed **if the null hypothesis were true**. It is not the probability that the null is true.",
        "**Type I error:** rejecting a true null (false positive), with probability $\\alpha$, usually $.05$. **Type II error:** failing to reject a false null (miss), with probability $\\beta$.",
        "**Power ($1 - \\beta$):** the probability of detecting a real effect of a given size. A common target is $.80$.",
        "**Effect size:** the size of an effect in standardized units, such as Cohen's $d$ (difference in standard deviations) or $r$ (correlation). It is unaffected by sample size.",
        "**Confidence interval:** a range of plausible values for the population parameter, computed so that $95\\%$ of intervals constructed this way contain the true value.",
      ],
      theory: [
        "**Standard error.** The mean of a sample varies from sample to sample. The standard error, $SE = \\dfrac{s}{\\sqrt{n}}$, measures how much, and it shrinks with the square root of the sample size, so quadrupling $n$ halves it.",
        "**The $t$ test.** To compare two group means we divide the difference by its standard error, $t = \\dfrac{M_1 - M_2}{SE_{\\text{diff}}}$. Large $|t|$ values are unlikely under the null.",
        "**Significance is not importance.** With a very large sample a trivial effect can be significant, and with a small sample a large effect can be non-significant. The effect size and the interval tell us how big an effect is and how precisely we know it.",
        "**Researcher flexibility.** Choices such as which participants to exclude, which outcomes to report or when to stop collecting data can raise the false-positive rate well above $5\\%$. Running many tests also inflates the chance of at least one false positive, so corrections such as Bonferroni's divide $\\alpha$ by the number of tests.",
        "**Planning.** Before collecting data, a power analysis uses the expected effect size to decide the sample size needed. Underpowered studies give unreliable results even when they are significant.",
      ],
      proofs: [
        "**Misreading $p$ (2002).** Haller and Krauss gave statements about the meaning of a significant result to psychology students and instructors. Most of them, including many teachers of statistics, agreed with at least one false statement, such as that $p$ gives the probability that the null hypothesis is true. The finding suggests that misinterpretation is common even among trained people.",
        "**Low power (1962, 2013).** Cohen examined a year of articles in a major journal and found that the average power to detect a medium-sized effect was only about $.48$. Button and colleagues (2013) estimated that the median power of neuroscience studies was about $21\\%$. Low power means that many real effects are missed, and that significant results are more likely to be false positives or exaggerated estimates.",
        "**False-positive psychology (2011).** Simmons, Nelson and Simonsohn showed with real experiments that flexible analysis can produce absurd findings. By choosing how many participants to run, which covariates to include and which conditions to compare, they \"showed\" that listening to a song about being older made students younger by about one and a half years. In simulations, using several such flexibilities together gave a false-positive rate of over $60\\%$ with a nominal level of $5\\%$.",
        "**Multiple comparisons.** If $20$ independent tests are each run at $\\alpha = .05$ and all null hypotheses are true, the probability of at least one false positive is $1 - .95^{20} \\approx .64$. A Bonferroni correction uses $\\alpha = .05/20 = .0025$ for each test and keeps the overall rate near $.05$, at the cost of lower power.",
        "**Replication (2015).** The Open Science Collaboration tried to replicate $100$ studies from three psychology journals. About $97\\%$ of the original studies had significant results, but only about $36\\%$ of the replications did, and the average effect size in replications was about half that in the originals. Possible reasons include publication bias, flexibility in analysis, low power and differences between the original and replication.",
        "**Intervals and estimation.** Cumming and others have argued that reporting effect sizes with confidence intervals, and thinking in terms of estimation, gives a more informative and stable picture than a yes-or-no significance decision. Intervals from repeated samples of the same population vary a lot in whether they include zero, which shows how unreliable a single $p$ value can be.",
      ],
      example: [
        "A sample of $n = 25$ has standard deviation $s = 10$, so $SE = \\dfrac{10}{\\sqrt{25}} = 2$.",
        "Two groups of $25$ with means $52$ and $48$ and standard deviation $10$ each: $SE_{\\text{diff}} = \\sqrt{\\dfrac{100}{25} + \\dfrac{100}{25}} = \\sqrt{8} \\approx 2.83$. Then $t = \\dfrac{4}{2.83} \\approx 1.41$ with $48$ degrees of freedom, which gives $p \\approx .16$ (not significant). The effect size is $d = \\dfrac{4}{10} = 0.4$, and the $95\\%$ interval for the difference is about $4 \\pm 2.01 \\times 2.83$, that is from about $-1.7$ to $9.7$.",
        "To detect $d = 0.5$ with power $.80$ at $\\alpha = .05$ (two-tailed) one needs about $64$ participants per group. For $d = 0.4$ about $100$ per group, and for $d = 0.2$ about $394$ per group.",
      ],
      mistakes: [
        "Reading $p = .03$ as a $3\\%$ chance that the null is true, or a $97\\%$ chance that the effect is real.",
        "Concluding that a **non-significant** result means there is no effect. It may only mean the study had too little power.",
        "Confusing **statistical significance** with **practical importance**.",
        "Reading a $95\\%$ interval as having a $95\\%$ chance of containing the true value **for this one interval**. The $95\\%$ refers to the procedure over many samples.",
        "**Running many tests** and reporting only the significant ones.",
      ],
      formulas: [
        "$SE = \\dfrac{s}{\\sqrt{n}}$",
        "$t = \\dfrac{M_1 - M_2}{SE_{\\text{diff}}}$, with $SE_{\\text{diff}} = \\sqrt{\\dfrac{s_1^2}{n_1} + \\dfrac{s_2^2}{n_2}}$",
        "$d = \\dfrac{M_1 - M_2}{s_{\\text{pooled}}}$; power $= 1 - \\beta$",
        "P(at least one false positive in $k$ tests) $= 1 - (1 - \\alpha)^k$",
      ],
      deep: {
        intro: [
          "**Approximate power.** For two groups of size $n$ and a true effect $d$, power is roughly the probability that a standard normal value exceeds $1.96 - d\\sqrt{n/2}$. This approximation shows power rising with both $d$ and $n$.",
          "**Open science practices.** Preregistration (stating the hypotheses and analysis before seeing the data), sharing data and materials, and registered reports (where journals accept a study before results are known) address flexibility and publication bias.",
          "**Alternatives.** Some researchers prefer Bayesian methods, which estimate how much the data change the plausibility of hypotheses, or equivalence tests, which can show that an effect is small.",
        ],
        key: [
          "**Preregistration:** a time-stamped plan filed before data collection.",
          "**Registered report:** a publication format in which the study is accepted on the basis of its design, before results.",
          "**Equivalence test:** a test designed to show an effect is smaller than a chosen size.",
        ],
        example: [
          "**Preregistration.** A team states the exclusion rules and the single main analysis in advance.",
          "**Registered report.** A journal agrees to publish a replication whatever the outcome, if it follows its method.",
          "**Equivalence test.** Showing that a difference is within a range of plus or minus $0.2$ standard deviations.",
        ],
        mistakes: [
          "Setting the sample size after seeing whether the result is significant.",
          "Treating preregistration as a guarantee that a study is good.",
          "Taking a power analysis based on a published (and probably inflated) effect size as certain.",
        ],
        formulas: [
          "approximate power $\\approx \\Phi\\left(d\\sqrt{n/2} - 1.96\\right)$ for a two-tailed test at $\\alpha = .05$",
          "preregistered plan $\\to$ fewer researcher degrees of freedom",
          "equivalence: show $|d| < $ a chosen small bound",
        ],
      },
      quiz: [
        mc("Basics", "A Type I error is", "rejecting a true null hypothesis", ["missing a real effect", "choosing a sample", "using the wrong test"], "A false positive."),
        mc("Basics", "Statistical power is the probability of", "detecting a real effect", ["a false positive", "a correct null", "a large sample"], "One minus beta."),
        mc("Key ideas", "A $p$ value is the probability of data this extreme", "if the null hypothesis were true", ["that the null is true", "that the effect is real", "of a replication"], "A conditional probability."),
        mc("Key ideas", "Quadrupling the sample size makes the standard error", "half as large", ["four times smaller", "unchanged", "twice as large"], "Because of $\\sqrt{n}$."),
        mc("Worked examples", "A sample with $s = 10$ and $n = 25$ has a standard error of", "2", ["10", "0.4", "5"], "$10/\\sqrt{25}$."),
        mc("Worked examples", "Two groups with means $52$ and $48$, $s = 10$ each and $n = 25$ per group have Cohen's $d$ of", "0.4", ["4", "0.04", "1.4"], "$4/10$."),
        mc("Worked examples", "Chance of at least one false positive in $20$ independent tests at $.05$, with all nulls true, is about", "64%", ["5%", "20%", "95%"], "$1 - .95^{20}$.", true),
        mc("Theory and evidence", "Cohen found the average power to detect a medium effect in published studies was about", ".48", [".95", ".80", ".10"], "Under half."),
        mc("Theory and evidence", "In the Open Science Collaboration, replications were significant in about", "36% of studies", ["97% of studies", "100% of studies", "0% of studies"], "And effects were about half as large."),
        mc("Theory and evidence", "Simmons, Nelson and Simonsohn showed that flexible analysis can", "produce false positives far above 5%", ["lower false positives", "never matter", "improve power only"], "Over 60% in simulations.", true),
        mc("Common mistakes", "A non-significant result shows there is no effect", "false: the study may have had low power", ["true", "true for large samples only", "true if p > .5 only"], "Absence of evidence."),
        mc("Common mistakes", "A $95\\%$ confidence interval means", "the procedure captures the true value in 95% of samples", ["a 95% chance this interval holds the value", "95% of data lie inside", "p equals .95"], "A statement about the method."),
        mc("Common mistakes", "A very large sample and a tiny effect can give", "a significant but unimportant result", ["no result", "a non-significant result", "a large effect"], "Check effect size.", true),
        mc("Quick reference", "A Bonferroni correction for $k$ tests uses a per-test alpha of", "alpha divided by k", ["alpha times k", "alpha squared", "one minus alpha"], "Keeps the overall error near alpha."),
        mc("Quick reference", "A plan filed before collecting data is called", "preregistration", ["replication", "meta-analysis", "debriefing"], "Reduces researcher flexibility."),
      ],
    },
    {
      id: "survey-methods-sampling-measurement",
      subject: "Psychology",
      stage: "Undergraduate",
      title: "Survey Methods: Sampling, Question Wording and Measurement",
      keywords: ["survey methodology", "probability sampling methods", "stratified and cluster sampling", "margin of error of a poll", "total survey error", "coverage error and nonresponse", "question wording effects", "literary digest poll 1936", "likert scale", "social desirability responding", "loftus and palmer smashed", "response scale effects"],
      theoryHeading: "Theory and evidence",
      intro: [
        "A **survey** asks a sample of people questions in order to describe a larger population or to relate people's attitudes, experiences and behaviors. Surveys are used throughout psychology, from studies of well-being to political attitudes, and they are only as good as their sampling and their questions.",
        "Two broad questions need good answers: **who** was asked (sampling), and **what** and **how** they were asked (measurement). Mistakes in either can mislead more than any amount of data can correct, because a large sample of the wrong people is still the wrong people.",
        "Survey methodologists describe the sources of mistakes together as **total survey error**, which includes who is left out, who does not respond and how answers are shaped by the question and the setting.",
      ],
      key: [
        "**Population and sample:** the population is everyone the researcher wants to describe, and the sample is the part actually asked. The **sampling frame** is the list from which the sample is drawn.",
        "**Probability sampling:** every member of the frame has a known chance of selection, as in **simple random**, **stratified** (random samples within groups), **cluster** (random groups, such as schools) and **systematic** (every $k$th person) sampling.",
        "**Non-probability sampling:** convenience, volunteer, quota and snowball samples. They are cheap but cannot support reliable statements about a population.",
        "**Margin of error:** the sampling error of a poll, about $\\pm 1.96\\sqrt{\\dfrac{p(1-p)}{n}}$ for a proportion, which is largest at $p = .5$.",
        "**Question effects:** wording, order, response options, and the wish to look good (**social desirability**) all change answers.",
      ],
      theory: [
        "**Sources of error.** **Coverage error** occurs when the frame misses part of the population. **Sampling error** is the random difference between sample and population, which shrinks as the sample grows. **Nonresponse error** occurs when people who do not respond differ from those who do. **Measurement error** is the gap between the true answer and the recorded one.",
        "**Size versus quality.** The margin of error depends on sample size, and it does not account for bias. A biased sample of a million can give a worse estimate than a random sample of a thousand.",
        "**Weighting.** When some groups are under-represented, researchers can give their responses more weight so that the sample matches known population figures, such as age and education. Weighting can help, but it can only correct for differences that are measured.",
        "**Writing good questions.** Good questions are clear and simple, avoid leading or loaded words, ask about one thing at a time (not **double-barreled**), and offer balanced response options. Scales such as the **Likert** scale offer agreement ratings and are summed over several items to improve reliability.",
        "**Reliability and validity of measures.** A scale should give consistent scores (**test-retest** reliability or internal consistency, often measured with Cronbach's alpha) and measure the intended construct (validity).",
      ],
      proofs: [
        "**The Literary Digest poll (1936).** The magazine mailed ballots to millions of people drawn from telephone directories, car registrations and club lists, and about $2.4$ million replied. It predicted that Alf Landon would beat Franklin Roosevelt, with about $57\\%$ of the vote. Roosevelt won with about $61\\%$. The frame over-represented wealthier people during the Depression and the response rate was low (about a quarter), whereas Gallup predicted the result correctly with a much smaller quota sample. The failure is a standard example that a large sample cannot make up for a biased frame and nonresponse.",
        "**Wording changes memory reports (1974).** Loftus and Palmer showed students films of car accidents and asked how fast the cars were going when they \"smashed into\", \"collided with\", \"bumped\", \"hit\" or \"contacted\" each other. Average speed estimates were about $40.8$ mph for \"smashed\" and $31.8$ mph for \"contacted\". The result shows that the verb in a question can shift the answer, and that the wording is part of the measurement.",
        "**Response scales (1991).** Schwarz and colleagues asked people how successful they had been in life, using either a scale from $0$ to $10$ or a scale from $-5$ to $+5$ with the same verbal endpoints. About $34\\%$ chose values on the lower half with the $0$ to $10$ scale but only about $13\\%$ with the $-5$ to $+5$ scale. People take cues from the numbers about what the scale means, so the format changes the result.",
        "**Social desirability (1960).** Crowne and Marlowe developed a scale to measure the tendency to answer in socially approved ways, with items such as \"I never resent being asked to return a favor\". Scores on such scales are related to responses on sensitive topics, which is why anonymous or self-administered formats are often used for questions on drug use or sexual behavior.",
        "**Who is in the sample (2010).** Henrich, Heine and Norenzayan reviewed studies in leading journals and found that most participants came from Western, educated, industrialized, rich and democratic (WEIRD) societies, which make up a small fraction of the world population, and that a large proportion of American samples were undergraduates. In some tasks, WEIRD samples were found to be unusual compared with other groups, so findings from convenience samples may not generalize.",
        "**Polling accuracy (2016 and later).** Pollsters were fairly accurate in measuring the national popular vote in the 2016 U.S. election but state polls often missed, partly because samples included too few voters without college degrees and these voters were more likely to support one candidate. Reviews recommended weighting by education. This shows that weighting can fix a problem only when the relevant characteristic is known and measured.",
      ],
      example: [
        "For $n = 1{,}000$ and $p = .5$, the margin of error is $1.96\\sqrt{\\dfrac{.25}{1000}} \\approx .031$, about $\\pm 3.1$ percentage points. For $n = 400$ it is about $\\pm 4.9$ points.",
        "To halve the margin of error one needs about **four times** as many respondents, since error shrinks with $\\sqrt{n}$. To reach $\\pm 3\\%$ at $95\\%$ confidence needs about $1{,}067$ respondents.",
        "A school survey invites $1{,}200$ students and $480$ respond: a response rate of $40\\%$. If the students who did not respond are more likely to be disengaged, the results will overstate engagement.",
      ],
      mistakes: [
        "Believing that a **big sample** guarantees accuracy. A big biased sample is still biased.",
        "Treating the **margin of error** as covering all sources of error. It only covers random sampling error.",
        "Asking **leading** or **double-barreled** questions, such as \"Do you agree that the excellent teacher is clear and fair?\"",
        "Treating **volunteer and online opt-in samples** as if they were random samples of a population.",
      ],
      formulas: [
        "margin of error for a proportion $\\approx 1.96\\sqrt{\\dfrac{p(1-p)}{n}}$, largest at $p = .5$",
        "required $n$ for margin $m$ at $p = .5$: $n \\approx \\dfrac{.9604}{m^2}$",
        "response rate $= \\dfrac{\\text{completed responses}}{\\text{people invited}}$",
        "total survey error $=$ coverage $+$ sampling $+$ nonresponse $+$ measurement error",
      ],
      deep: {
        intro: [
          "**Modes.** Face-to-face, telephone, mail and online surveys differ in cost, response rates and the way people answer. People report more socially undesirable behavior when no interviewer is present.",
          "**Pretesting.** Researchers test questions with cognitive interviews, in which respondents think aloud, to find confusing words or unintended meanings, before the main survey.",
          "**Longitudinal surveys.** Panel surveys follow the same people over time, which allows study of change but faces attrition.",
        ],
        key: [
          "**Cognitive interview:** asking respondents to explain how they understand and answer a question.",
          "**Mode effect:** a difference in answers caused by how the survey is administered.",
          "**Panel survey:** the same respondents surveyed repeatedly.",
        ],
        example: [
          "**Cognitive interview.** A respondent explains that \"household\" made them think only of adults.",
          "**Mode effect.** More people admit alcohol use in an anonymous online form than to an interviewer.",
          "**Panel.** A study that interviews the same participants every two years.",
        ],
        mistakes: [
          "Skipping pretesting and discovering a problem after collecting data.",
          "Comparing results from different modes as if they were identical.",
          "Ignoring attrition in panel studies.",
        ],
        formulas: [
          "pretest $\\to$ revise wording $\\to$ field survey",
          "anonymity $\\uparrow$ $\\Rightarrow$ reports of sensitive behavior $\\uparrow$",
          "attrition $\\uparrow$ $\\Rightarrow$ risk of biased panel estimates $\\uparrow$",
        ],
      },
      quiz: [
        mc("Basics", "The list from which a survey sample is drawn is the", "sampling frame", ["margin of error", "population", "scale"], "Coverage error arises when it is incomplete."),
        mc("Basics", "In simple random sampling, every member of the frame", "has the same chance of selection", ["is surveyed", "chooses to take part", "is paid"], "Known and equal probability."),
        mc("Key ideas", "Stratified sampling means taking random samples", "within defined groups", ["from volunteers", "from friends of respondents", "without a frame"], "To ensure representation."),
        mc("Key ideas", "The margin of error mainly reflects", "random sampling error", ["all sources of bias", "wording", "nonresponse"], "Not other errors."),
        mc("Worked examples", "For $n = 1{,}000$ and $p = .5$, the margin of error is about", "±3.1 points", ["±10 points", "±0.3 points", "±31 points"], "$1.96\\sqrt{.25/1000}$."),
        mc("Worked examples", "To halve the margin of error you need about", "four times as many respondents", ["twice as many", "ten times as many", "the same number"], "Error shrinks with $\\sqrt{n}$."),
        mc("Worked examples", "$480$ replies from $1{,}200$ invitations is a response rate of", "40%", ["25%", "60%", "48%"], "$480/1200$.", true),
        mc("Theory and evidence", "The Literary Digest poll failed mainly because of", "a biased frame and low response rate", ["a small sample", "faulty arithmetic", "too few questions"], "2.4 million replies were not enough."),
        mc("Theory and evidence", "In Loftus and Palmer's study, speed estimates were highest after the verb", "smashed", ["contacted", "hit", "bumped"], "About 40.8 mph."),
        mc("Theory and evidence", "Schwarz's response scale study found that answers changed when", "the numeric scale was changed", ["the sample was larger", "people were paid", "the question was shorter"], "Numbers give cues.", true),
        mc("Common mistakes", "A very large sample guarantees an accurate estimate", "false: bias can remain", ["true", "true for polls only", "true if p = .5"], "Size does not fix a biased frame."),
        mc("Common mistakes", "\"Is the teacher clear and fair?\" is", "double-barreled", ["balanced", "open-ended", "reliable"], "Two questions in one."),
        mc("Common mistakes", "Online opt-in volunteers can be treated as a random sample of a population", "false: they are self-selected", ["true", "true with large samples", "true for students"], "Non-probability sample.", true),
        mc("Quick reference", "Agreement scales summed across items are called", "Likert scales", ["Gallup scales", "stratified scales", "frames"], "Likert, 1932."),
        mc("Quick reference", "Answering in socially approved ways is called", "social desirability", ["acquiescence", "nonresponse", "sampling error"], "Anonymity helps."),
      ],
    },
    {
      id: "threats-to-validity-internal-external-construct",
      subject: "Psychology",
      stage: "Undergraduate",
      title: "Threats to Validity: Internal, External, Construct and Statistical",
      keywords: ["threats to internal validity", "external validity generalization", "construct validity of measures and manipulations", "statistical conclusion validity", "regression to the mean", "maturation and history threats", "attrition bias in studies", "selection threat", "hawthorne effect", "many labs replication", "ecological validity", "connecticut speeding crackdown"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Validity** in research is the extent to which a conclusion is well supported. A study can be well run in many ways and still support the wrong conclusion, because something other than the intended cause produced the result, or because the result does not extend beyond the study.",
        "The classic framework, developed by Campbell, Cook and Shadish, groups the questions about a study into four kinds of validity. For each there is a list of **threats**: specific ways in which a conclusion could be wrong.",
        "Learning the threats is practical. When you read a claim, you can ask which threats apply and whether the design rules them out. When you design a study, each design feature is a response to a threat.",
      ],
      key: [
        "**Statistical conclusion validity:** are the statistical inferences about whether and how strongly variables are related sound? Threats include low power, unreliable measures and fishing for significance.",
        "**Internal validity:** did the independent variable cause the change in the dependent variable, and not something else? Threats include **history**, **maturation**, **testing**, **instrumentation**, **regression to the mean**, **selection** and **attrition**.",
        "**Construct validity:** do the measures and manipulations capture the theoretical concepts they claim to represent?",
        "**External validity:** do the findings generalize to other people, settings, times and ways of measuring?",
        "**Trade-offs:** tight control raises internal validity but may reduce realism and generalization.",
      ],
      theory: [
        "**Internal validity threats.** **History:** an outside event occurs between measurements. **Maturation:** people change naturally over time. **Testing:** taking a test changes later scores. **Instrumentation:** the measure changes. **Regression to the mean:** extreme scores tend to be less extreme on remeasurement. **Selection:** the groups differed from the start. **Attrition:** dropout differs between groups.",
        "**Random assignment and its limits.** Random assignment protects against selection and against many other threats, but not all. It does not stop differential attrition, demand characteristics or events that affect only one group.",
        "**Construct validity.** A study of \"stress\" that uses a hard puzzle may have manipulated frustration or difficulty. Using several operationalizations and measures (**triangulation**) and checking that a manipulation did what it was meant to improve construct validity.",
        "**External validity.** Findings may depend on the participants (WEIRD samples), the setting (laboratory versus everyday life), the time or the materials. The strongest evidence is replication with different samples and methods.",
      ],
      proofs: [
        "**Regression to the mean in a policy (1955 to 1956).** After a record number of traffic deaths in Connecticut in 1955 ($324$), the governor introduced a crackdown on speeding. Deaths fell to $284$ in 1956, and the crackdown was said to have worked. Campbell and Ross examined the long series of yearly figures and neighboring states and found that the 1955 figure was unusually high, so some decline would be expected anyway, and that the evidence for the effect of the policy was weak. This is a standard example of regression to the mean mistaken for a treatment effect.",
        "**Instructors and feedback (Kahneman).** Kahneman described flight instructors who noticed that after praising a very good landing the next landing was usually worse, and that after criticizing a poor landing the next one was usually better, and concluded that criticism works and praise does not. Because performance varies partly by chance, extreme landings tend to be followed by less extreme ones whatever the instructor says, so the pattern shows regression and not an effect of feedback.",
        "**The Hawthorne studies (1920s and 1930s).** In the Western Electric plant, output rose when lighting and other conditions were changed, which was interpreted as workers responding to being observed. Later re-analyses of the data (Levitt and List, 2011) found much weaker support for the effect than often claimed. The episode is used as a caution that the effect of being studied is a possible threat, but also that the evidence for the effect itself is limited.",
        "**WEIRD samples (2010).** Henrich, Heine and Norenzayan reviewed cross-cultural studies of tasks such as visual illusions, fairness games and moral reasoning. In several of them, people from Western, educated, industrialized, rich and democratic societies were at the extreme of the distribution, so a finding from a WEIRD sample may not describe humans in general. This is a threat to external validity.",
        "**Replication projects (2014, 2015).** The Many Labs project (Klein and colleagues, 2014) ran the same $13$ effects in $36$ samples across several countries. Ten of the effects replicated, including anchoring and some classic framing effects, while a few, such as some priming effects, did not. The Open Science Collaboration (2015) replicated only about $36\\%$ of $100$ studies. Replication is the main test of external and statistical conclusion validity.",
        "**Differential attrition.** In a weight-loss trial, participants who find the program hard may drop out, leaving only those who are succeeding. Analysis of the completers would then overstate the benefit. Intention-to-treat analysis, which analyzes people in the groups to which they were assigned whether or not they completed treatment, protects against this.",
      ],
      example: [
        "**Regression.** Students selected for scoring $2$ standard deviations above the mean on a test with reliability $r = .6$ are expected to score only about $r \\times 2 = 1.2$ standard deviations above the mean on a retest, even with no intervention.",
        "**Pre-post without a comparison group.** A therapy study finds that anxiety fell after $8$ weeks. Natural recovery (maturation), life events (history) and regression (patients enrolled when at their worst) could each explain the change without any effect of therapy.",
        "**Selection.** Students who volunteer for an extra tutoring program do better than those who do not. They may be more motivated to begin with.",
        "**External validity.** A study of $20$ undergraduates at one university may not generalize to older adults or to other cultures.",
      ],
      mistakes: [
        "Believing that a **significant result** shows that the causal claim is valid. The design determines what can be concluded.",
        "Believing that **random assignment** solves every internal validity threat. Attrition and expectations remain.",
        "Confusing **internal** validity (cause within the study) with **external** validity (generalization).",
        "Treating extreme performance followed by improvement as the **effect of an intervention** without a comparison.",
      ],
      formulas: [
        "expected retest score: $z_2 = r\\, z_1$ (equal variances)",
        "four validities: statistical conclusion, internal, construct, external",
        "internal threats: history, maturation, testing, instrumentation, regression, selection, attrition",
        "intention to treat: analyze participants as randomized",
      ],
      deep: {
        intro: [
          "**Ecological validity.** A study has ecological validity to the extent that its conditions resemble the real-life situations it aims to explain. A laboratory finding with low realism can still be useful if it tests a theory, but it needs checking in the field.",
          "**Quasi-experimental designs.** To reduce the threats when assignment is not random, researchers use comparison groups, multiple pretests, interrupted time series and statistical controls.",
          "**Reporting.** Describing the sample, the setting, the measures and the exclusions in detail lets readers judge threats to validity themselves.",
        ],
        key: [
          "**Triangulation:** using several methods or measures of the same concept.",
          "**Interrupted time series:** many observations before and after an intervention, to see if there is a change beyond the trend.",
          "**Intention-to-treat analysis:** analyzing people as assigned, regardless of whether they complete the treatment.",
        ],
        example: [
          "**Triangulation.** Anxiety is measured with a questionnaire, a physiological measure and observer ratings.",
          "**Interrupted series.** Monthly figures for ten years before and after a new law.",
          "**Intention to treat.** Dropouts from the treatment arm are still counted in that arm.",
        ],
        mistakes: [
          "Comparing a single before and after number to judge a policy.",
          "Dropping participants who did not complete treatment from the analysis without noting the risk of bias.",
          "Assuming that a more realistic study is always better.",
        ],
        formulas: [
          "many pre points $+$ many post points $\\to$ trend and change separated",
          "multiple measures of one construct $\\to$ stronger construct validity",
          "analysis by assignment $\\to$ keeps randomization benefit",
        ],
      },
      quiz: [
        mc("Basics", "Internal validity concerns whether", "the independent variable caused the change", ["the sample is large", "the results generalize", "the measure is popular"], "Cause within the study."),
        mc("Basics", "External validity concerns whether", "findings generalize beyond the study", ["a cause is real inside the study", "a measure is reliable", "p is below .05"], "People, settings, times."),
        mc("Key ideas", "Extreme scores tending to be less extreme on remeasurement is", "regression to the mean", ["maturation", "history", "attrition"], "Due to chance variation in scores."),
        mc("Key ideas", "An event outside the study between measurements is a threat called", "history", ["maturation", "testing", "selection"], "Outside events."),
        mc("Worked examples", "Students scoring $2$ SD above the mean on a test with $r = .6$ are expected to score about how many SD above the mean on retest?", "1.2", ["2", "0.6", "3.3"], "$r \\times z_1$."),
        mc("Worked examples", "A therapy study with no comparison group finds anxiety fell. Which threat could explain it?", "maturation or regression", ["random assignment", "blinding", "counterbalancing"], "Natural recovery."),
        mc("Worked examples", "Volunteers for tutoring do better than non-volunteers because they were more motivated. This is", "a selection threat", ["a history threat", "an instrumentation threat", "construct validity"], "The groups differed beforehand.", true),
        mc("Theory and evidence", "In the Connecticut crackdown example, deaths fell after an unusually high year partly because of", "regression to the mean", ["random sampling", "double blinding", "counterbalancing"], "Campbell's analysis."),
        mc("Theory and evidence", "Henrich, Heine and Norenzayan raised concerns about", "overreliance on WEIRD samples", ["too many large samples", "use of questionnaires", "random assignment"], "A threat to external validity."),
        mc("Theory and evidence", "In the Many Labs project, most of the $13$ effects", "replicated across samples", ["failed to replicate", "were never tested", "were reversed"], "Ten of thirteen.", true),
        mc("Common mistakes", "Random assignment protects against", "selection, but not all threats such as differential attrition", ["every threat", "only history", "no threats"], "Not a cure-all."),
        mc("Common mistakes", "A significant result means the causal claim is valid", "false: the design determines this", ["true", "true if p < .01", "true for large samples"], "Statistics cannot fix a confounded design."),
        mc("Common mistakes", "Improvement after an extreme score proves an intervention worked", "false: regression can explain it", ["true", "true for good scores", "true for drugs"], "A comparison group is needed.", true),
        mc("Quick reference", "Analyzing people in the groups they were assigned to, whether or not they completed treatment, is", "intention-to-treat analysis", ["triangulation", "counterbalancing", "weighting"], "Protects against differential attrition."),
        mc("Quick reference", "Using several methods to measure the same concept is", "triangulation", ["blocking", "attrition", "matching"], "Improves construct validity."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const latin = (() => {
    const order = ["ABCD", "BDAC", "CADB", "DCBA"];
    const fills = { A: "fg-fill-a", B: "fg-fill-b", C: "fg-fill-c", D: "fg-fill-d" };
    let inner = text(250, 16, "A 4 x 4 Latin square: every condition once in every position", label("fg-ta", "middle", 13));
    ["1st", "2nd", "3rd", "4th"].forEach((p, c) => { inner += text(150 + c * 60, 44, p, label("fg-tm", "middle", 11)); });
    order.forEach((row, r) => {
      inner += text(72, 78 + r * 38, "Group " + (r + 1), label("fg-tb", "end", 11));
      [...row].forEach((ch, c) => { inner += rect(122 + c * 60, 56 + r * 38, 56, 34, fills[ch], 6) + text(150 + c * 60, 79 + r * 38, ch, label("fg-t", "middle", 14)); });
    });
    inner += text(250, 224, "Each group gets a different order; the four orders balance practice and fatigue.", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A four by four grid of conditions A, B, C and D in four different orders, so that each condition appears once in each position across the four groups", { w: 500, h: 236 });
  })();
  const interaction = (() => {
    const c = chart({ x: [0, 2], y: [50, 90], pad: { l: 52, r: 100, t: 28, b: 52 } });
    return c.wrap(c.axes({ ylabel: "test score", origin: false, yticks: [[60], [70], [80]] }) +
      c.line(0.5, 80, 1.5, 60, "fg-b") + c.line(0.5, 82, 1.5, 72, "fg-a") +
      c.text(0.5, 80, "●", label("fg-tb", "middle", 12)) + c.text(1.5, 60, "●", label("fg-tb", "middle", 12)) + c.text(0.5, 82, "●", label("fg-ta", "middle", 12)) + c.text(1.5, 72, "●", label("fg-ta", "middle", 12)) +
      c.text(0.5, 45, "rested", label("fg-tm", "middle", 11)) + c.text(1.5, 45, "sleep-deprived", label("fg-tm", "middle", 11)) +
      c.text(1.58, 72, "with caffeine", label("fg-ta", "start", 11)) + c.text(1.58, 60, "no caffeine", label("fg-tb", "start", 11)),
      "An interaction plot: with caffeine scores fall from eighty two when rested to seventy two when sleep deprived, without caffeine from eighty to sixty, so the lines are not parallel");
  })();
  FIGURES["experimental-design-factorial-counterbalancing"] = [
    { section: "Key ideas", caption: "Latin square: four orders balance the four conditions across positions.", svg: latin },
    { section: "Worked examples", caption: "Non-parallel lines show an interaction: caffeine helps more when sleep-deprived.", svg: interaction },
  ];

  const errors = (() => {
    const c = chart({ x: [-3, 5.5], y: [0, 0.5], pad: { l: 20, r: 16, t: 28, b: 44 } });
    const pdf = (m) => (x) => Math.exp(-0.5 * (x - m) ** 2) / Math.sqrt(2 * Math.PI);
    return c.wrap(c.axes({ xlabel: "test statistic", origin: false, xticks: [[0], [2.8]], yticks: [] }) +
      c.curve(pdf(0), "fg-b", { from: -3, to: 5.5 }) + c.curve(pdf(2.8), "fg-a", { from: -3, to: 5.5 }) +
      c.line(1.96, 0, 1.96, 0.45, "fg-ink", true) +
      c.text(0, 0.43, "null is true", label("fg-tb", "middle", 11)) + c.text(2.8, 0.43, "real effect", label("fg-ta", "middle", 11)) +
      c.text(2.05, 0.48, "critical value", label("fg-tm", "start", 10)) +
      c.text(1.35, 0.03, "β", label("fg-ta", "middle", 13)) + c.text(2.35, 0.03, "α", label("fg-tb", "middle", 13)) + c.text(3.3, 0.07, "power", label("fg-ta", "middle", 11)),
      "Two bell curves for the test statistic, one for when the null hypothesis is true and one for a real effect, with a critical value line: the tail of the null beyond it is the Type I error rate, the part of the real-effect curve beyond it is power and the part below it is the Type II error rate");
  })();
  const power = (() => {
    const phi = (z) => { const t = 1 / (1 + 0.2316419 * Math.abs(z)); const d = 0.3989423 * Math.exp(-z * z / 2); const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - p : p; };
    const c = chart({ x: [0, 110], y: [0, 1.1], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "participants per group", ylabel: "power", origin: false, xticks: [[20], [40], [64], [80], [100]], yticks: [[0.25], [0.5], [0.8], [1]] }) +
      c.curve((n) => phi(0.5 * Math.sqrt(n / 2) - 1.96), "fg-a", { from: 2, to: 110 }) + c.line(0, 0.8, 110, 0.8, "fg-grid", true) + c.line(64, 0, 64, 0.8, "fg-grid", true) +
      c.text(66, 0.7, "n = 64 gives power .80", label("fg-tb", "start", 11)) + c.text(4, 0.25, "d = 0.5", label("fg-ta", "start", 11)),
      "A curve of statistical power rising with the number of participants per group for an effect of half a standard deviation, reaching point eight at sixty four per group");
  })();
  FIGURES["statistics-psychology-significance-power"] = [
    { section: "Key ideas", caption: "Left of the line, the real-effect curve is the Type II error rate (β); right of it, the real-effect curve is power and the null curve is the Type I error rate (α).", svg: errors },
    { section: "Worked examples", caption: "Power for a medium effect (d = 0.5) rises with sample size; about 64 per group gives .80.", svg: power },
  ];

  const pipeline = (() => {
    const steps = [["Target", "population"], ["Sampling", "frame"], ["Sample", "drawn"], ["Respondents", "who answer"], ["Recorded", "answers"]];
    const errs = ["coverage error", "sampling error", "nonresponse error", "measurement error"];
    let inner = text(280, 16, "Where survey errors enter", label("fg-ta", "middle", 14));
    steps.forEach(([a, b], i) => {
      const x = 8 + i * 110;
      inner += rect(x, 40, 94, 52, i % 2 ? "fg-fill-b" : "fg-fill-a", 10) + text(x + 47, 62, a, label("fg-t", "middle", 11)) + text(x + 47, 78, b, label("fg-tm", "middle", 10));
      if (i < 4) inner += arrow(x + 96, 66, x + 108, 66, "fg-ink") + text(x + 102, 112, errs[i], label("fg-tc", "middle", 10));
    });
    inner += text(280, 150, "Each step can add error, and a bigger sample only reduces sampling error.", label("fg-t", "middle", 11));
    return FG.svg(inner, "A five step chain from target population to sampling frame to sample to respondents to recorded answers, with coverage, sampling, nonresponse and measurement errors between the steps", { w: 560, h: 166 });
  })();
  const moe = (() => {
    const c = chart({ x: [0, 2200], y: [0, 11], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "sample size (n)", ylabel: "margin of error (± points)", origin: false, xticks: [[500], [1000], [1500], [2000]], yticks: [[2], [4], [6], [8], [10]] }) +
      c.curve((n) => 196 * Math.sqrt(0.25 / Math.max(n, 1)) * 1, "fg-a", { from: 100, to: 2200 }) +
      c.text(420, 7.2, "n = 400: ±4.9", label("fg-tb", "start", 11)) + c.text(1050, 4.6, "n = 1,000: ±3.1", label("fg-tb", "start", 11)),
      "A curve showing the margin of error of a poll falling as the sample size grows: about four point nine points at four hundred respondents and three point one at one thousand, with diminishing returns");
  })();
  FIGURES["survey-methods-sampling-measurement"] = [
    { section: "Key ideas", caption: "Errors can enter at every step from population to recorded answer.", svg: pipeline },
    { section: "Worked examples", caption: "The margin of error falls with the square root of the sample size (95% confidence, p = .5).", svg: moe },
  ];

  const fourValidities = (() => {
    const box = (x, y, t, q, cls) => rect(x, y, 250, 70, cls, 12) + text(x + 125, y + 26, t, label("fg-t", "middle", 13)) + text(x + 125, y + 48, q, label("fg-tm", "middle", 11));
    return FG.svg(
      text(280, 16, "The four kinds of validity", label("fg-ta", "middle", 14)) +
      box(10, 30, "Statistical conclusion", "Is the relationship real and how strong?", "fg-fill-a") + box(270, 30, "Internal", "Did X cause Y in this study?", "fg-fill-b") +
      box(10, 112, "Construct", "Do the measures capture the concept?", "fg-fill-c") + box(270, 112, "External", "Does it generalize to others?", "fg-fill-d"),
      "A two by two grid of the four validities: statistical conclusion validity asks whether the relationship is real, internal validity whether X caused Y, construct validity whether the measures capture the concept, and external validity whether it generalizes", { w: 560, h: 196 });
  })();
  const regression = (() => {
    const c = chart({ x: [-3, 3], y: [-3, 3], pad: { l: 52, r: 16, t: 28, b: 52 } });
    return c.wrap(c.axes({ xlabel: "score on first test (z)", ylabel: "expected score on retest (z)", origin: true, xticks: [[-2], [0], [2]], yticks: [[-2], [0], [2]] }) +
      c.line(-3, -3, 3, 3, "fg-grid", true) + c.line(-3, -1.8, 3, 1.8, "fg-a") +
      c.line(2, -3, 2, 1.2, "fg-grid", true) + c.line(-3, 1.2, 2, 1.2, "fg-grid", true) +
      c.text(2.2, 2.75, "no change (r = 1)", label("fg-tm", "end", 10)) + c.text(1.9, -0.5, "r = .6: expected", label("fg-ta", "end", 10)) + c.text(1.9, -1.0, "retest 1.2", label("fg-ta", "end", 10)),
      "A graph of expected retest score against first test score: with reliability point six the expected retest score for someone two standard deviations above the mean is only one point two, below the no change diagonal");
  })();
  FIGURES["threats-to-validity-internal-external-construct"] = [
    { section: "Key ideas", caption: "Four questions to ask of any study.", svg: fourValidities },
    { section: "Worked examples", caption: "Regression to the mean: extreme scores are expected to move toward the average with no intervention.", svg: regression },
  ];
})();
