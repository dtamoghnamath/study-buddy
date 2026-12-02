// Built-in topics (Psychology, research level, batch 1: replication and open science): the replication crisis,
// preregistration and registered reports, questionable research practices.
(() => {
  const { chart, text, line, arrow, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "replication-crisis-evidence-interpretation",
      subject: "Psychology",
      stage: "Research",
      title: "The Replication Crisis: Evidence, Causes and Interpretation",
      keywords: ["reproducibility and replicability definitions", "positive predictive value of published findings", "winner's curse and effect size inflation", "type m error exaggeration", "many labs projects", "replication of social science experiments in nature and science", "prediction markets for replicability", "hidden moderators and contextual sensitivity", "credibility revolution", "reproducibility of preclinical cancer biology", "decline effect", "what counts as a successful replication"],
      theoryHeading: "Theory and evidence",
      intro: [
        "Since about 2011, psychology and several other sciences have been in a period of self-examination called the **replication crisis**, or, in a more positive framing, the **credibility revolution**. Large coordinated projects have found that many published findings do not hold up when repeated, and the methods that produced them have come under scrutiny.",
        "A first step is to be precise. **Reproducibility** means getting the same results from the same data and code. **Replicability** means obtaining consistent results in a new study with new data. A **direct** replication tries to repeat the original procedure as closely as possible, and a **conceptual** replication tests the same idea with a different procedure.",
        "At the research level the questions are not only how many findings fail, but how to define replication success, what causes failures (error, bias, real heterogeneity), and what the evidence says about whether the reforms are working.",
      ],
      key: [
        "**Replication rates:** the Open Science Collaboration (2015) replicated $100$ studies. About $97\\%$ of the originals were significant but only about $36\\%$ of the replications were, and the average replication effect size was about half of the original.",
        "**Positive predictive value (PPV):** the probability that a significant finding is true depends on the prior odds $R$ that a tested hypothesis is true, the power $1 - \\beta$ and the significance level $\\alpha$: $\\text{PPV} = \\dfrac{(1 - \\beta)R}{(1 - \\beta)R + \\alpha}$.",
        "**Winner's curse (Type M error):** when power is low, the estimates that reach significance are exaggerated, so published effect sizes are inflated.",
        "**Sources of failure:** low power, publication bias, flexible analysis, honest error, **hidden moderators** (real differences between the original and replication) and, rarely, fraud.",
        "**Criteria for success:** significance in the same direction, an original effect inside the replication's confidence interval, a meta-analytic combination or a Bayesian comparison. Different criteria give different success rates.",
      ],
      theory: [
        "**The arithmetic of low power.** When most tested hypotheses are false and studies are underpowered, a large share of significant results will be false positives, even without any misconduct. Increasing bias increases the problem. Ioannidis (2005) argued that under common conditions, most published findings could be false.",
        "**Why estimates are inflated.** Selection for significance means that published effects are those that happened to be large. With low power, only large estimates pass the threshold, so replications should be expected to find smaller effects even if the original effect is real (regression to the mean combined with selection).",
        "**Interpreting a failed replication.** A single failure does not show that the original effect is false. It may reflect sampling error, a power problem in the replication or real differences in population or context. A single success is also not conclusive. Replication is a probabilistic exercise, and the question is how much the combined evidence shifts belief.",
        "**Heterogeneity and hidden moderators.** Some argue that failures reflect contextual differences, since psychological effects depend on the time, place and population. Tests of this hypothesis have mostly found that variation between sites is small compared with the original-versus-replication difference.",
        "**Beyond psychology.** Similar problems have been found in preclinical biology, cancer research, economics and other fields, which suggests that the issues arise from shared incentives and methods and not from anything specific to psychology.",
      ],
      proofs: [
        "**The Reproducibility Project (2015).** The Open Science Collaboration replicated $100$ studies from three journals using high-powered, preregistered designs with materials from the original authors where possible. $97\\%$ of originals were significant, against $36\\%$ of replications. The mean effect size fell from about $r = .40$ to about $r = .20$, and about $47\\%$ of the original effect sizes fell inside the replication's $95\\%$ confidence interval. Gilbert, King, Pettigrew and Wilson (2016) argued that, after allowing for sampling error and differences in procedure, the data were consistent with a high replication rate, and the authors replied that this relied on assumptions that were not supported. The debate showed how much conclusions depend on the success criterion.",
        "**Many Labs projects (2014, 2018).** In the first Many Labs project (Klein and colleagues), $13$ classic effects were tested at $36$ sites, and $10$ replicated, with some, such as anchoring, very robustly and others, such as certain priming effects, not at all. In Many Labs 2, $28$ findings were tested with large samples across many sites, and about half replicated. Variation across sites was typically small relative to the overall effect, which argued against the idea that hidden moderators explain most failures.",
        "**Experiments in top journals (2018).** Camerer and colleagues replicated $21$ social science experiments published in *Nature* and *Science* with samples about five times larger than the originals. About $62\\%$ showed a significant effect in the same direction, and the average replication effect size was about half the original. The study shows that even high-profile findings had inflated effect sizes.",
        "**Predictability of replication (2015).** Dreber and colleagues ran prediction markets in which researchers bet on whether replications of $44$ studies would succeed. The markets predicted about $71\\%$ of the outcomes correctly. Studies with larger sample sizes and smaller $p$ values in the original replicated more often. This shows that much of the failure is predictable from information available at the time of publication, which points to statistical weakness and not to subtle hidden factors.",
        "**Revising protocols (2020).** Many Labs 5 re-ran studies that had failed to replicate in the Reproducibility Project, using protocols revised after review by the original authors. The revised protocols did not produce notably larger effects than the original replications, and most of the studies still did not replicate, which suggests that deviations from the protocol were not the main reason for the failures.",
        "**Other fields (2012, 2021).** Begley and Ellis, at the company Amgen, reported being able to confirm only $6$ of $53$ landmark preclinical cancer studies. The Reproducibility Project: Cancer Biology (Errington and colleagues, 2021) attempted to replicate experiments from $23$ high-impact papers and found that the median effect size was about $85\\%$ smaller than in the original studies. Camerer and colleagues (2016) replicated $18$ laboratory economics experiments and found a significant effect in the original direction for about $61\\%$. These figures indicate that the problem is general.",
        "**Selective reporting in the literature (2010, 2021).** Fanelli found that about $91\\%$ of papers in psychology and psychiatry reported support for the tested hypothesis, a rate far above what power calculations imply. Scheel, Schijen and Lakens (2021) found $96\\%$ positive results in a sample of standard psychology articles, but only about $44\\%$ in Registered Reports, in which publication does not depend on the result. The gap suggests that the standard literature is heavily filtered.",
      ],
      example: [
        "**PPV with low power.** Suppose $1$ in $11$ tested hypotheses is true ($R = 0.1$), $\\alpha = .05$ and power is $.80$. Then $\\text{PPV} = \\dfrac{.80 \\times 0.1}{.80 \\times 0.1 + .05} = \\dfrac{.08}{.13} \\approx .62$. With power $.20$, $\\text{PPV} = \\dfrac{.02}{.02 + .05} \\approx .29$, so most significant results are false.",
        "**Winner's curse.** The true effect is $d = 0.2$ and each group has $n = 20$, so $SE \\approx \\sqrt{2/20} \\approx 0.32$. With $38$ degrees of freedom, a significant result needs $|\\hat d| \\gtrsim 2.02 \\times 0.32 \\approx 0.64$, more than three times the true effect. Every published estimate from such a study is exaggerated by at least a factor of three.",
        "**Replication arithmetic.** An original study reports $d = 0.60$ and a high-powered replication finds $d = 0.25$. This is consistent with a true effect of about $0.25$ and an inflated original estimate, so a successful replication of the **direction** can still mean that the effect is much smaller than thought.",
      ],
      mistakes: [
        "Treating a **single failed replication** as proof that an effect does not exist.",
        "Treating a **significant** original result as an accurate estimate of the effect size.",
        "Attributing failures mainly to **fraud**. Low power, publication bias and flexible analysis account for most of the problem.",
        "Assuming that the crisis is **specific** to psychology.",
        "Using **hidden moderators** as an unfalsifiable excuse. A moderator claim has to be tested.",
      ],
      formulas: [
        "$\\text{PPV} = \\dfrac{(1 - \\beta)R}{(1 - \\beta)R + \\alpha}$ (without bias)",
        "significant estimate $\\geq t_{\\text{crit}} \\times SE$, so when the true effect $< t_{\\text{crit}} \\times SE$ the estimate is exaggerated",
        "replication success depends on criterion: significance, interval, meta-analysis, Bayes factor",
        "observed rate of positive results $\\gg$ power-implied rate $\\Rightarrow$ selective reporting",
      ],
      deep: {
        intro: [
          "**Replication as estimation.** Instead of asking whether a replication was significant, one can ask whether the replication estimate is compatible with the original or with a smaller effect, and what the pooled estimate is, with its uncertainty.",
          "**The role of theory.** Psychological theories are often vague, so that they predict only the direction of an effect, and failed replications do not clearly refute them. Weak theories make cumulative science difficult.",
          "**Incentives.** Hiring, promotion and funding systems that reward novel, positive results favor flexible methods, whatever the intentions of individuals, which makes the problem structural.",
        ],
        key: [
          "**Pooled estimate:** the combined effect from the original and the replication.",
          "**Verisimilitude:** how close a theory is to the truth, which vague theories cannot be tested for.",
          "**Structural incentives:** reward systems that shape the behavior of researchers.",
        ],
        example: [
          "**Pooled estimate.** Original $d = .60$, replication $d = .25$ with four times the sample, pooled near $.32$.",
          "**Vague theory.** \"Priming increases helping\" predicts direction only, not size, so almost any outcome can be explained.",
          "**Incentive.** A department rewards number of publications, discouraging slow, large studies.",
        ],
        mistakes: [
          "Judging replication only by a significance cutoff.",
          "Blaming individuals for what the reward system encourages.",
          "Treating theories that predict only a direction as well tested.",
        ],
        formulas: [
          "precision-weighted pooling: $\\bar d = \\dfrac{\\sum d_i/v_i}{\\sum 1/v_i}$",
          "more studies with larger $n$ $\\Rightarrow$ smaller $SE$ and less exaggeration",
          "incentives for novelty $\\to$ flexible methods $\\to$ inflated literature",
        ],
      },
      quiz: [
        mc("Basics", "Obtaining the same results from the same data and code is", "reproducibility", ["replicability", "generalizability", "validity"], "Versus new data."),
        mc("Basics", "In the Open Science Collaboration, the share of replications that were significant was about", "36%", ["97%", "3%", "75%"], "Compared with 97% of originals."),
        mc("Key ideas", "Positive predictive value is the probability that", "a significant finding is true", ["a test is significant", "a study is replicated", "power is high"], "Depends on prior odds, power and alpha."),
        mc("Key ideas", "The winner's curse means that significant estimates from low-power studies are", "exaggerated", ["too small", "exact", "negative"], "Selection for significance."),
        mc("Worked examples", "With $R = 0.1$, power $.80$ and $\\alpha = .05$, the PPV is about", ".62", [".80", ".05", ".95"], "$.08/.13$."),
        mc("Worked examples", "With the same $R$ and $\\alpha$ but power $.20$, the PPV falls to about", ".29", [".62", ".80", ".05"], "$.02/.07$."),
        mc("Worked examples", "With a true $d = 0.2$ and $n = 20$ per group, significant estimates are at least about", "0.64, over three times the truth", ["0.2", "0.1", "1.5"], "$2.02 \\times 0.32$.", true),
        mc("Theory and evidence", "Camerer and colleagues' replication of Nature and Science experiments found about", "62% replicated, with effects about half as large", ["0% replicated", "100% replicated", "effects twice as large"], "21 experiments."),
        mc("Theory and evidence", "Prediction markets in Dreber and colleagues' study predicted replication outcomes about", "71% correctly", ["5% correctly", "100% correctly", "no better than chance"], "Replicability is partly predictable."),
        mc("Theory and evidence", "In Scheel and colleagues' comparison, the share of positive results in Registered Reports was about", "44%, against 96% in standard articles", ["96%", "5%", "the same as standard articles"], "A heavily filtered literature.", true),
        mc("Common mistakes", "A single failed replication", "does not prove an effect is absent", ["proves it is absent", "proves fraud", "is meaningless"], "Probabilistic evidence."),
        mc("Common mistakes", "The crisis is specific to psychology", "false: similar problems appear in other fields", ["true", "true for biology only", "true for medicine only"], "Cancer biology, economics."),
        mc("Common mistakes", "Hidden moderators as the main explanation of failures", "have mostly not been supported by large multi-site data", ["are proven", "explain all failures", "are impossible"], "Many Labs found small variation.", true),
        mc("Quick reference", "A direct replication tries to", "repeat the original procedure as closely as possible", ["test a different idea", "reanalyze the data", "average studies"], "Versus conceptual replication."),
        mc("Quick reference", "Errington and colleagues found cancer biology replication effect sizes were about", "85% smaller on average", ["the same", "85% larger", "twice as large"], "Median effect size."),
      ],
    },
    {
      id: "preregistration-registered-reports-open-science-practice",
      subject: "Psychology",
      stage: "Research",
      title: "Preregistration and Registered Reports: Design, Limits and Evidence",
      keywords: ["registered reports stage 1 in principle acceptance", "exploratory versus confirmatory research", "deviations from preregistered plans", "open data badges and data sharing", "top guidelines transparency and openness", "sequential designs and alpha spending", "specificity of preregistration plans", "preregistration and theory", "registered report peer review quality", "analysis plan and stopping rule", "optional stopping error rate"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Preregistration** is the practice of specifying a study's hypotheses, design and analysis plan in a time-stamped, publicly accessible record **before** the data are collected or analyzed. **Registered Reports** go further: the journal reviews and accepts the study design before results exist, and commits to publishing it whatever it finds.",
        "The aim is to separate **confirmatory** research, which tests predictions with controlled error rates, from **exploratory** research, which generates hypotheses and where the usual $p$ values lose their meaning because the analysis was shaped by the data. Both are legitimate, but they should be labeled.",
        "Preregistration is a tool that addresses one problem, analytical flexibility. It does not by itself ensure that a study has adequate power, valid measures or a meaningful theory, and its benefits depend on how well plans are written and followed.",
      ],
      key: [
        "**Preregistration contents:** hypotheses, design, sample size and stopping rule, exclusion criteria, measures and the statistical analysis, in enough detail that the analysis is largely determined in advance.",
        "**Registered Report process:** **Stage 1** (introduction, methods and analysis plan are peer reviewed, and the journal grants in-principle acceptance) and **Stage 2** (the completed study is checked for adherence to the plan, and published regardless of the result).",
        "**Confirmatory versus exploratory:** only analyses planned in advance are confirmatory. Exploratory analyses are reported as such and treated as hypothesis-generating.",
        "**Transparent deviations:** departures from the plan are allowed but must be disclosed and justified.",
        "**Related open practices:** open data, open materials, open code and the TOP (Transparency and Openness Promotion) guidelines for journals.",
      ],
      theory: [
        "**What problem it solves.** When the analysis is chosen after seeing the data, the number of implicit comparisons is unknown, so the reported $p$ value does not have its nominal meaning. Preregistration fixes the number of comparisons and so restores the interpretation of error rates, as in clinical trial registration.",
        "**Sequential designs.** Researchers may want to stop early if the evidence is strong. Looking at the data repeatedly inflates the false-positive rate unless the plan accounts for it. Group sequential methods allocate the overall $\\alpha$ across planned looks (for example with a Pocock or O'Brien-Fleming boundary). Bayesian designs with a stopping rule based on evidence are another option.",
        "**Registered Reports and publication bias.** Because acceptance does not depend on the outcome, results that are null or negative are published at rates that are much higher than in the standard literature. Quality of the design is reviewed when it can still be improved, and not after the results are known.",
        "**Limits.** A preregistration can be vague, leaving room for flexibility; it can be departed from; and it says nothing about whether the hypothesis is derived from a good theory, whether the measure is valid or whether the sample is large enough. Critics argue that preregistration can become a ritual that gives a false sense of rigor, and that it is hard to apply to exploratory fields and secondary data analysis.",
        "**Cultural and incentive aspects.** For changes to last, journals, funders and hiring committees must reward transparent work, and not only novelty. Badges and policies are cheap signals that have effects, but their effects depend on the quality of what they signal.",
      ],
      proofs: [
        "**Registration changes outcomes (2015).** Kaplan and Irvin examined large trials of drugs and supplements for cardiovascular disease funded by a U.S. health institute. Before registration of outcomes became required in $2000$, $57\\%$ of the trials reported a significant benefit, and after, only $8\\%$. The change in medicine is the strongest existing evidence that fixing the plan in advance changes what is found, and it is the model for the psychological reforms.",
        "**Registered Reports and the literature (2021).** Scheel, Schijen and Lakens compared the standard psychology literature with Registered Reports and found about $96\\%$ positive results in the first and about $44\\%$ in the second. Allen and Mehler (2019) found a similar share of null results in Registered Reports across fields. The studies are not randomized, because authors choose the format, but the size of the gap suggests strong filtering in the standard route.",
        "**Registered Reports and quality (2021).** Soderberg and colleagues had reviewers who were unaware of the format rate matched Registered Reports and standard articles. The Registered Reports were rated higher on rigor of methods and analysis, and on the quality of the discussion of the results, and not lower on novelty or creativity. The finding addresses the worry that the format favors dull science.",
        "**Preregistrations in practice (2020, 2021).** Bakker and colleagues compared different preregistration formats and found that the more structured ones produced more specific plans. Claesen, Gomes, Tuerlinckx and Vanpaemel (2021) examined preregistered studies published in a psychology journal and found that nearly all had at least one deviation from the plan, and that many of the deviations were not disclosed in the paper. The results show that preregistration helps only if plans are specific and deviations are transparent.",
        "**Optional stopping (1969).** Armitage, McPherson and Rowe calculated that testing at $\\alpha = .05$ after each of several looks and stopping when significant raises the overall false-positive rate to about $.14$ with $5$ looks and about $.19$ with $10$ looks. Planning the looks and adjusting the thresholds restores the nominal rate. This is why a stopping rule is part of a good preregistration.",
        "**Open data badges (2016).** Kidwell and colleagues compared the journal *Psychological Science*, which introduced badges for open data and materials, with comparison journals. The share of articles reporting data in an open repository rose from about $3\\%$ to about $40\\%$ in the badge journal, while there was little change in the others. Later studies found that availability does not guarantee usability or computational reproducibility, since many shared datasets lack documentation or code.",
        "**Is preregistration worthwhile? (2020).** Szollosi and colleagues argued that preregistration does not address the main problem, which is weak theory, and that good science depends on the strength of the reasoning and not on a record of plans. Responses (for example from Nosek, Beck, Campbell and others) defended preregistration as a transparency tool while accepting that it is not sufficient. The disagreement is partly about what the main problem is.",
        "**Effect sizes and preregistration (2019).** Schäfer and Schwarz compared effect sizes in preregistered and non-preregistered studies in psychology and found that the effects in preregistered studies were about half as large. This is consistent with inflation in the standard literature, but the studies are not randomly assigned to be preregistered, and preregistered studies may test different hypotheses.",
      ],
      example: [
        "**Peeking.** A researcher tests at $\\alpha = .05$ after every $20$ participants, up to $5$ looks, stopping when $p < .05$. If there is no effect, the chance of a false positive is about $14\\%$ instead of $5\\%$.",
        "**Pocock correction.** With $3$ planned looks, using the same nominal level at each look (about $.022$ for the Pocock boundary) keeps the overall false-positive rate at about $.05$. The cost is that a result at a single look needs a smaller $p$ value.",
        "**Multiple preregistered hypotheses.** A plan tests $3$ hypotheses and corrects with Bonferroni, so each is tested at $\\alpha = .05/3 \\approx .0167$.",
      ],
      mistakes: [
        "Treating a **vague** preregistration as protection from flexibility.",
        "Deviating from the plan without **disclosing** it.",
        "Treating a preregistered study as automatically **high quality**. Power and validity still matter.",
        "Assuming that **exploratory** results are worthless. They are useful but must be labeled.",
        "Treating **open data** as meaningful when the data are undocumented or unusable.",
      ],
      formulas: [
        "overall false-positive rate with $k$ looks at $\\alpha$ each $>\\alpha$ (about $.14$ for $k = 5$)",
        "Bonferroni for $m$ hypotheses: $\\alpha_{\\text{each}} = \\alpha / m$",
        "group sequential: $\\alpha_{\\text{total}}$ spent across planned looks (Pocock, O'Brien-Fleming)",
        "confirmatory $=$ planned in advance; exploratory $=$ decided after seeing data",
      ],
      deep: {
        intro: [
          "**Secondary data.** For existing datasets, the analyst may already know the data. Preregistration then relies on a declared level of prior access and on restricting analyses to those not influenced by what was seen.",
          "**Multiverse and robustness.** Where many analytic choices are defensible, researchers can report the results of all reasonable analyses (a multiverse or specification curve) to show how robust a conclusion is, as a complement to preregistration.",
          "**Open materials and reproducibility.** Sharing code and data allows others to check computations. Computational reproducibility is a separate property from replicability and is often not met even when data are shared.",
        ],
        key: [
          "**Prior access declaration:** a statement of what the analyst knew about existing data before planning.",
          "**Multiverse analysis:** running all reasonable analytic choices and reporting the distribution of results.",
          "**Computational reproducibility:** the ability to get the same numbers from the same data and code.",
        ],
        example: [
          "**Prior access.** An analyst plans an analysis of a public survey having seen only the codebook.",
          "**Multiverse.** An effect is significant in $18$ of $24$ defensible analyses.",
          "**Reproducibility.** A shared script runs in a clean environment and reproduces the tables.",
        ],
        mistakes: [
          "Preregistering a secondary analysis after exploring the data.",
          "Reporting only one analysis from a multiverse of equally defensible ones.",
          "Sharing data without code, documentation or the environment.",
        ],
        formulas: [
          "multiverse: share of analyses that give a significant effect, and the range of estimates",
          "secondary data: declare prior knowledge, restrict analysis choices",
          "reproducible $\\neq$ replicable",
        ],
      },
      quiz: [
        mc("Basics", "Preregistration records a study's plan", "before data are collected or analyzed", ["after publication", "after the results", "only for medicine"], "Time-stamped."),
        mc("Basics", "In a Registered Report, the journal decides to publish the study at", "Stage 1, before results", ["Stage 2 after results", "after replication", "never"], "In-principle acceptance."),
        mc("Key ideas", "Exploratory analyses should be", "labeled as such and treated as hypothesis-generating", ["hidden", "reported as confirmatory", "avoided entirely"], "They are legitimate."),
        mc("Key ideas", "A preregistered stopping rule is important because", "repeated looks at the data inflate false positives", ["it increases power", "it hides results", "it removes error"], "Optional stopping."),
        mc("Worked examples", "Testing at $\\alpha = .05$ after each of $5$ looks and stopping when significant gives an overall false-positive rate of about", "14%", ["5%", "50%", "1%"], "Armitage and colleagues."),
        mc("Worked examples", "Three hypotheses tested with Bonferroni at an overall $\\alpha$ of $.05$ use each", ".0167", [".05", ".15", ".005"], "$.05/3$."),
        mc("Worked examples", "A Pocock boundary with $3$ looks uses roughly the following nominal level at each look:", ".022", [".05", ".5", ".001"], "Keeps total near .05.", true),
        mc("Theory and evidence", "Kaplan and Irvin found that after outcome registration, the share of significant trials fell from", "57% to 8%", ["8% to 57%", "100% to 0%", "20% to 20%"], "Heart trials."),
        mc("Theory and evidence", "Soderberg and colleagues found that Registered Reports were rated", "higher on rigor, not lower on novelty", ["lower on rigor", "much less novel", "identical in every way"], "Blind review ratings."),
        mc("Theory and evidence", "Claesen and colleagues found that preregistered studies", "nearly all deviated from the plan, often without disclosure", ["never deviated", "always disclosed deviations", "were all Registered Reports"], "Plans must be specific and transparent.", true),
        mc("Common mistakes", "A vague preregistration", "leaves room for flexibility", ["prevents all flexibility", "is ideal", "is required"], "Specificity matters."),
        mc("Common mistakes", "A preregistered study is automatically", "not necessarily high quality, since power and validity still matter", ["high quality", "valid", "replicated"], "It addresses flexibility only."),
        mc("Common mistakes", "Open data badges guarantee that data are", "not necessarily usable or reproducible", ["usable", "peer reviewed", "free of errors"], "Documentation and code needed.", true),
        mc("Quick reference", "The TOP guidelines concern", "transparency and openness standards for journals", ["theory and observation", "treatment outcomes", "test power"], "Nosek and colleagues."),
        mc("Quick reference", "Running all reasonable analytic choices and reporting the results is a", "multiverse analysis", ["preregistration", "replication", "power analysis"], "A robustness check."),
      ],
    },
    {
      id: "questionable-research-practices-detection-remedies",
      subject: "Psychology",
      stage: "Research",
      title: "Questionable Research Practices: Prevalence, Detection and Remedies",
      keywords: ["questionable research practices prevalence", "harking hypothesizing after results are known", "garden of forking paths", "multi analyst studies of the same data", "statcheck inconsistent p values", "grim test for means", "p curve evidential value", "specification curve and multiverse analysis", "natural selection of bad science", "research fraud and retractions", "selective reporting of outcomes", "bayesian truth serum survey of psychologists"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Questionable research practices (QRPs)** are choices in design, analysis and reporting that are not fraud but that increase the chance of publishable results at the cost of accuracy. They include selective reporting of outcomes, deciding whether to collect more data after looking at the results, excluding data flexibly and presenting a post hoc hypothesis as if it had been planned (**HARKing**).",
        "They are tempting because the research process contains many defensible choices, and the researcher usually knows which ones give the desired result. Gelman and Loken described this as a **garden of forking paths**: even without intending to search, an analyst who makes choices after seeing the data can find a path to significance.",
        "The study of QRPs has three parts: measuring how common they are, developing methods to detect their effects in the literature, and designing remedies that change the incentives and the methods that make them possible.",
      ],
      key: [
        "**Common QRPs:** not reporting all outcome measures, optional stopping, selectively reporting studies that worked, flexible exclusion of outliers or participants, rounding down $p$ values, controlling for covariates and transforming variables until the result is significant, and HARKing.",
        "**Researcher degrees of freedom:** the number of reasonable analytic choices. The more there are, the higher the false-positive rate when they are used flexibly.",
        "**Fabrication and falsification:** invention or alteration of data, which are misconduct and are much rarer than QRPs.",
        "**Detection tools:** **$p$-curve** (the shape of the distribution of significant $p$ values), **statcheck** (recomputing reported $p$ values from test statistics), **GRIM** (checking whether reported means are possible for integer data) and tests for excess significance.",
        "**Remedies:** preregistration, Registered Reports, multi-analyst and **multiverse** analyses, specification curves, open data and code, higher power and changes to incentives.",
      ],
      theory: [
        "**Why flexibility inflates false positives.** If a researcher has $k$ roughly independent chances to find $p < .05$ when there is no effect, the probability of at least one success is $1 - .95^{k}$. Analytic paths are correlated, so the actual inflation is smaller than that, but combinations of several flexibilities can raise the rate far above $5\\%$.",
        "**Intent is not required.** The practices can arise from honest, motivated reasoning: after seeing a result, each decision that favors the hypothesis seems reasonable, and each decision that does not seems to need justification. This makes QRPs hard to detect and hard to control by good intentions alone.",
        "**Selection for significance in the literature.** If journals and reviewers favor significant results, then studies and analyses that produce them are more likely to be published, even if each researcher acts honestly. Computational models show that such incentives lead to the spread of methods with high false-positive rates.",
        "**Detecting patterns, not individuals.** Statistical methods can show that a literature or a set of studies is unlikely to arise without selection, but they do not prove that a particular researcher acted improperly, since other explanations exist, such as honest error or heterogeneity.",
        "**What fraud is, and is not.** Outright fraud has been found in high-profile cases, but surveys and analyses suggest it is rare. The larger problem for the validity of the literature is the large number of small, common, and often unrecognized practices.",
      ],
      proofs: [
        "**Prevalence (2009, 2012).** Fanelli's meta-analysis of surveys found that about $2\\%$ of scientists admitted to fabricating or falsifying data, about $34\\%$ admitted to other questionable practices, and about $72\\%$ said they had seen colleagues commit them. John, Loewenstein and Prelec (2012) surveyed over $2{,}000$ psychologists. About $63\\%$ admitted to not reporting all dependent measures, about $56\\%$ to deciding to collect more data after looking at whether results were significant, about $46\\%$ to selectively reporting studies that worked, and under $1\\%$ to falsifying data. Using a technique that rewards truthful answers, they estimated that true rates were higher than the self-reports. Such surveys rely on self-report and on how the questions are interpreted.",
        "**Flexibility in practice (2018).** Silberzahn and colleagues gave the same dataset on soccer referees' red cards and players' skin tone to $29$ teams of analysts. The teams used different models, and the estimated odds ratios ranged from about $0.9$ to about $2.9$. About $20$ teams found a significant positive effect and $9$ did not. The study shows that reasonable analysts reach different conclusions from the same data, so a single analysis understates the uncertainty.",
        "**Flexibility in neuroimaging (2020).** Botvinik-Nezer and colleagues gave the same fMRI dataset to $70$ teams, who tested nine pre-specified hypotheses. The teams made different analytical choices, and the decisions about whether hypotheses were supported differed substantially across teams for most hypotheses. The finding extends the multi-analyst result to a field with complex pipelines.",
        "**Detecting evidential value (2014).** Simonsohn, Nelson and Simmons proposed $p$-curve analysis. If there is a true effect, significant $p$ values should pile up near zero (a right-skewed curve), and if there is no effect, they should be uniform. A curve with excess just below $.05$ is a sign of selective reporting. The method can reveal that a set of significant results contains no evidential value, but it has limits when effects are heterogeneous.",
        "**Checking reported statistics (2016, 2017).** Nuijten and colleagues used the program statcheck to recompute $p$ values from reported test statistics and degrees of freedom in about $16{,}700$ psychology articles (over $30{,}000$ reported $p$ values). About half contained at least one inconsistency, and about one in eight contained a gross inconsistency that changed the conclusion about significance, most often in favor of significance. Many are typos, but the pattern suggests some bias. Brown and Heathers (2017) introduced the GRIM test, which checks whether a mean of integer data is possible for the reported sample size, and found that a substantial share of examined articles reported impossible means.",
        "**Incentives (2016).** Smaldino and McElreath built a model in which labs compete for resources based on publications and results. Labs that used methods with low power and high false-positive rates produced more publishable results and were more likely to pass on their methods, so poor methods spread even though no one intended to cheat. Replication in the model did not stop the process unless it was frequent. The model is a simplification, but it shows that the problem can be structural.",
        "**Fraud (2012).** Diederik Stapel, a prominent social psychologist, was found to have fabricated data in dozens of papers, and over fifty papers were retracted. Investigating committees concluded that the culture of the field, including lax data checking and a preference for striking results, had allowed the fraud to go unnoticed. The case led to the adoption of stricter data practices in some places, though it also directed attention away from the more common QRPs.",
        "**Specification curves (2016, 2020).** Steegen and colleagues proposed multiverse analysis and Simonsohn, Simmons and Nelson (2020) specification curve analysis, which plot the estimates across all defensible analytic choices. They show whether a finding depends on one path through the forking garden, and they allow an inference about whether the whole set of results differs from chance.",
      ],
      example: [
        "**Several outcomes.** If $5$ roughly independent outcome measures are tested and only the significant one is reported, the chance of at least one $p < .05$ under the null is $1 - .95^5 \\approx .23$.",
        "**A garden of forking paths.** A study has $2$ outcome measures, $3$ exclusion rules, $2$ covariate sets and $2$ transformations: $2 \\times 3 \\times 2 \\times 2 = 24$ defensible analyses. Even if the analyses are correlated, finding one with $p < .05$ is far more likely than $5\\%$ when there is no effect.",
        "**GRIM.** A paper reports a mean of $5.19$ for $n = 28$ integer ratings. The possible means are $k/28$: $145/28 = 5.18$ and $146/28 = 5.21$. A mean of $5.19$ is impossible, so the value, the sample size or the data are wrong.",
        "**$p$-curve.** If there is no effect, significant $p$ values are uniform: $20\\%$ fall between $.04$ and $.05$. With a real effect and power $.80$, about $74\\%$ of the significant values fall below $.01$ and only about $3\\%$ between $.04$ and $.05$. A pile-up just below $.05$ is therefore suspicious.",
      ],
      mistakes: [
        "Equating **QRPs with fraud**. Most are common practices applied with good intentions.",
        "Assuming that **honesty** is sufficient protection against the garden of forking paths.",
        "Treating a **detection result** as proof that an individual researcher acted improperly.",
        "Reporting **one analysis** when many defensible analyses give different answers.",
        "Assuming that **rarity of fraud** means that the literature is accurate.",
      ],
      formulas: [
        "$P(\\text{at least one } p < .05) = 1 - (1 - \\alpha)^{k}$ for $k$ independent tests",
        "number of analyses $= \\prod$ (number of options per choice)",
        "GRIM: reported mean must equal $k/n$ for an integer $k$ (to the reported rounding)",
        "$p$-curve: no effect $\\to$ uniform; true effect $\\to$ right-skewed; p-hacking $\\to$ pile-up below $.05$",
      ],
      deep: {
        intro: [
          "**Blinded analysis.** In physics, analysts may blind themselves to the key result while developing the analysis, to avoid unconscious bias. Analogous procedures can be used in psychology, for instance by analyzing data with randomly shuffled labels until the plan is fixed.",
          "**Reporting guidelines.** Reporting standards, such as the APA's journal article reporting standards and the disclosure statement proposed by Simmons, Nelson and Simonsohn, ask authors to report all measures, conditions, exclusions and the rationale for the sample size (a \"21-word solution\").",
          "**Culture and training.** Practices change when training teaches the forking paths and when lab norms encourage transparency, including a culture in which discovering an error is rewarded and not punished.",
        ],
        key: [
          "**Blinded analysis:** developing the analysis without access to the key condition labels.",
          "**21-word solution:** a statement that the authors have disclosed all exclusions, conditions, measures and the sample-size rationale.",
          "**Error-friendly culture:** norms that reward correcting mistakes.",
        ],
        example: [
          "**Blinded analysis.** The analysts fix exclusions and models using shuffled condition labels, then unblind once.",
          "**21-word solution.** \"We report how we determined our sample size, all data exclusions, all manipulations, and all measures in the study.\"",
          "**Error-friendly culture.** A lab publicly corrects a coding error and thanks the person who found it.",
        ],
        mistakes: [
          "Adjusting the analysis after unblinding and not saying so.",
          "Disclosing measures and exclusions only when they are favorable.",
          "Punishing the discovery of errors, which hides them.",
        ],
        formulas: [
          "blind analyst: decisions made before seeing condition-specific outcomes",
          "full disclosure: sample-size rationale, exclusions, conditions, measures",
          "error reporting rewarded $\\Rightarrow$ more errors found and corrected",
        ],
      },
      quiz: [
        mc("Basics", "HARKing means", "presenting a post hoc hypothesis as if it were planned", ["a type of fraud", "a reporting standard", "a power analysis"], "Hypothesizing after results are known."),
        mc("Basics", "The garden of forking paths describes", "many defensible analytic choices made after seeing the data", ["a type of preregistration", "a replication", "a funnel plot"], "Gelman and Loken."),
        mc("Key ideas", "GRIM checks whether", "a reported mean is possible for integer data and the sample size", ["a p value is exact", "a sample is random", "a model fits"], "Brown and Heathers."),
        mc("Key ideas", "Under no true effect, significant $p$ values are", "uniformly distributed", ["right-skewed", "all near .05", "all near 0"], "The basis of p-curve."),
        mc("Worked examples", "Testing $5$ independent outcomes and reporting any with $p < .05$ gives a false-positive chance of about", "23%", ["5%", "50%", "1%"], "$1 - .95^5$."),
        mc("Worked examples", "$2 \\times 3 \\times 2 \\times 2$ analytic choices give how many analyses?", "24", ["9", "12", "48"], "Multiply the options."),
        mc("Worked examples", "A mean of $5.19$ from $28$ integer ratings is", "impossible: possible means are 5.18 and 5.21", ["possible", "exactly right", "unrounded"], "GRIM.", true),
        mc("Theory and evidence", "In Silberzahn and colleagues' study, $29$ teams analyzing the same data produced", "a wide range of results, with $20$ finding a significant effect", ["identical results", "all non-significant results", "no results"], "Odds ratios from 0.9 to 2.9."),
        mc("Theory and evidence", "In John, Loewenstein and Prelec's survey, the most commonly admitted practice was", "not reporting all dependent measures (about 63%)", ["falsifying data (60%)", "copying papers (50%)", "none"], "Under 1% admitted falsification."),
        mc("Theory and evidence", "Smaldino and McElreath's model showed that poor methods can spread when labs are rewarded for", "publishable results", ["careful replication", "null results", "large samples"], "Even without intent to cheat.", true),
        mc("Common mistakes", "QRPs are the same as fraud", "false: most are common practices applied without intent to deceive", ["true", "true for all of them", "true only for HARKing"], "Fraud is rare."),
        mc("Common mistakes", "A detection method showing excess significance proves that", "a literature is selectively reported, not that a person cheated", ["a person cheated", "a study is fraudulent", "nothing"], "Other explanations exist."),
        mc("Common mistakes", "Honest intentions alone protect against the garden of forking paths", "false: motivated reasoning is not intentional", ["true", "true for careful people", "true for large samples"], "Structural remedies are needed.", true),
        mc("Quick reference", "Plotting results across all reasonable analytic choices is a", "specification curve or multiverse analysis", ["power curve", "scree plot", "forest plot"], "Robustness."),
        mc("Quick reference", "Statcheck recomputes", "p values from reported test statistics", ["sample sizes", "means from raw data", "reliabilities"], "Nuijten and colleagues."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const ppv = (() => {
    const c = chart({ x: [0, 1], y: [0, 1.05], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const f = (power) => (r) => (power * r) / (power * r + 0.05);
    return c.wrap(c.axes({ xlabel: "share of tested hypotheses that are true (prior odds R/(1+R))", ylabel: "PPV of a significant result", origin: false, xticks: [[0.1], [0.3], [0.5], [0.7], [0.9]], yticks: [[0.25], [0.5], [0.75], [1]] }) +
      c.curve((p) => { const R = p / (1 - p); return f(0.8)(R); }, "fg-a", { from: 0.005, to: 0.995 }) + c.curve((p) => { const R = p / (1 - p); return f(0.2)(R); }, "fg-b", { from: 0.005, to: 0.995 }) +
      c.text(0.3, 1.02, "power .80", label("fg-ta", "start", 11)) + c.text(0.52, 0.55, "power .20", label("fg-tb", "start", 11)),
      "Two curves of the positive predictive value of a significant result against the share of true hypotheses, one for eighty percent power that rises quickly and one for twenty percent power that stays much lower");
  })();
  const winner = (() => {
    const c = chart({ x: [-1.2, 1.6], y: [0, 1.3], pad: { l: 20, r: 16, t: 28, b: 44 } });
    const sd = 0.316;
    const pdf = (x) => Math.exp(-0.5 * ((x - 0.2) / sd) ** 2) / (sd * Math.sqrt(2 * Math.PI));
    return c.wrap(c.axes({ xlabel: "observed effect d in a study with n = 20 per group (true d = 0.2)", origin: false, xticks: [[0], [0.2], [0.64], [1]], yticks: [] }) +
      c.curve(pdf, "fg-a", { from: -1.2, to: 1.6 }) + c.line(0.64, 0, 0.64, pdf(0.64) + 0.3, "fg-b", true) + c.line(-0.64, 0, -0.64, pdf(-0.64) + 0.3, "fg-b", true) +
      c.text(0.7, 1.05, "significant only if", label("fg-tb", "start", 11)) + c.text(0.7, 0.93, "|d| is above about 0.64", label("fg-tb", "start", 11)) + c.text(0.7, 0.81, "(over 3 times the true 0.2)", label("fg-tb", "start", 11)),
      "A bell curve of observed effect sizes centered on the true effect of point two with significance cutoffs at plus and minus point six four, showing that only exaggerated estimates reach significance");
  })();
  FIGURES["replication-crisis-evidence-interpretation"] = [
    { section: "Key ideas", caption: "Positive predictive value depends on power and on how many tested hypotheses are true.", svg: ppv },
    { section: "Worked examples", caption: "The winner's curse: with low power only exaggerated estimates are significant.", svg: winner },
  ];

  const regReport = (() => {
    const steps = [["Stage 1", "question, design,", "analysis plan"], ["Peer review", "of the plan"], ["In-principle", "acceptance"], ["Data collection", "and analysis"], ["Stage 2", "report: confirmatory", "and exploratory"], ["Publication", "whatever the result"]];
    let inner = text(280, 16, "How a Registered Report works", label("fg-ta", "middle", 14));
    steps.forEach((s, i) => {
      const x = 6 + i * 92;
      inner += rect(x, 40, 86, 70, i === 2 ? "fg-fill-c" : i === 5 ? "fg-fill-c" : "fg-fill-a", 10);
      s.forEach((t, j) => { inner += text(x + 43, 62 + j * 14 - (s.length === 2 ? 4 : 0), t, label(j === 0 ? "fg-t" : "fg-tm", "middle", j === 0 ? 11 : 9)); });
      if (i < 5) inner += arrow(x + 87, 75, x + 91, 75, "fg-ink");
    });
    inner += text(280, 140, "The decision to publish is made before the results are known.", label("fg-tb", "middle", 12));
    return FG.svg(inner, "Six boxes in sequence: Stage 1 plan, peer review of the plan, in-principle acceptance, data collection, Stage 2 report and publication whatever the result", { w: 560, h: 156 });
  })();
  const positive = (() => {
    const c = chart({ x: [0, 3], y: [0, 110], pad: { l: 52, r: 16, t: 28, b: 56 } });
    return c.wrap(c.axes({ ylabel: "articles reporting a positive result (%)", origin: false, yticks: [[25], [50], [75], [100]] }) + c.rect(0.4, 0, 1.2, 96, "fg-fill-b") + c.rect(1.6, 0, 2.4, 44, "fg-fill-a") +
      c.text(0.8, 102, "96%", label("fg-t", "middle", 13)) + c.text(2.0, 50, "44%", label("fg-t", "middle", 13)) +
      c.text(0.8, -9, "standard articles", label("fg-tm", "middle", 10)) + c.text(2.0, -9, "Registered Reports", label("fg-tm", "middle", 10)),
      "A bar chart from Scheel, Schijen and Lakens: about ninety six percent of standard psychology articles reported a positive result, against about forty four percent of Registered Reports");
  })();
  FIGURES["preregistration-registered-reports-open-science-practice"] = [
    { section: "Key ideas", caption: "In a Registered Report the plan is reviewed and accepted before the results exist.", svg: regReport },
    { section: "Worked examples", caption: "Positive results: standard articles versus Registered Reports (Scheel and colleagues, 2021; approximate).", svg: positive },
  ];

  const forking = (() => {
    const col = (x, title, opts) => rect(x, 36, 120, 108, "fg-fill-a", 10) + text(x + 60, 58, title, label("fg-t", "middle", 12)) + opts.map((o, i) => text(x + 60, 82 + i * 16, o, label("fg-tm", "middle", 10))).join("");
    return FG.svg(
      text(280, 16, "A garden of forking paths: defensible choices multiply", label("fg-ta", "middle", 13)) +
      col(8, "Outcome (2)", ["total score", "subscale"]) + col(144, "Exclusions (3)", ["none", "outliers", "failed checks"]) + col(280, "Covariates (2)", ["none", "age and sex"]) + col(416, "Transform (2)", ["raw", "log"]) +
      text(280, 176, "2 x 3 x 2 x 2 = 24 analyses, each defensible on its own", label("fg-tb", "middle", 12)) +
      text(280, 196, "Reporting only the one with p < .05 is selective reporting.", label("fg-tm", "middle", 11)),
      "Four columns of analytic choices, outcome measure with two options, exclusion rule with three, covariates with two and transformation with two, multiplying to twenty four defensible analyses", { w: 560, h: 210 });
  })();
  const pcurve = (() => {
    const c = chart({ x: [0, 6], y: [0, 80], pad: { l: 52, r: 16, t: 28, b: 56 } });
    const bins = ["0-.01", ".01-.02", ".02-.03", ".03-.04", ".04-.05"];
    const nul = [20, 20, 20, 20, 20], pw = [73.7, 11.7, 6.7, 4.6, 3.4];
    return c.wrap(c.axes({ ylabel: "share of significant p values (%)", origin: false, yticks: [[20], [40], [60]] }) +
      bins.map((b, i) => c.rect(0.3 + i * 1.1, 0, 0.3 + i * 1.1 + 0.45, nul[i], "fg-fill-b") + c.rect(0.78 + i * 1.1, 0, 0.78 + i * 1.1 + 0.45, pw[i], "fg-fill-a") + c.text(0.78 + i * 1.1, -7, b, label("fg-tm", "middle", 9))).join("") +
      c.text(3.2, 72, "orange: no effect (uniform)", label("fg-tb", "start", 10)) + c.text(3.2, 64, "blue: real effect, power .80", label("fg-ta", "start", 10)),
      "Two sets of bars showing the distribution of significant p values: flat at twenty percent per bin when there is no effect, and strongly right skewed with seventy four percent below point zero one when a real effect has eighty percent power");
  })();
  FIGURES["questionable-research-practices-detection-remedies"] = [
    { section: "Key ideas", caption: "Each defensible analytic choice multiplies the number of possible analyses.", svg: forking },
    { section: "Worked examples", caption: "p-curve: a pile-up of significant p values just below .05 is a warning sign of selective reporting.", svg: pcurve },
  ];
})();
