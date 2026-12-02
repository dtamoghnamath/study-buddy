// Built-in topics (Psychology, research level, batch 3: frontier questions): the science of consciousness,
// behavioral genetics, psychedelic research.
(() => {
  const { chart, text, line, arrow, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "science-of-consciousness-theories-evidence",
      subject: "Psychology",
      stage: "Research",
      title: "The Science of Consciousness: Theories, Evidence and Methods",
      keywords: ["science of consciousness", "hard problem of consciousness", "neural correlates of consciousness", "global neuronal workspace theory", "integrated information theory", "higher order theories of consciousness", "no report paradigms", "blindsight and unconscious vision", "covert awareness in disorders of consciousness", "perturbational complexity index", "adversarial collaboration on theories of consciousness", "readiness potential and conscious intention", "consciousness in artificial intelligence"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Consciousness** is the fact that there is something it is like to be a person: experiences of color, pain, thought and emotion. For a long time it was considered outside the reach of science, but since the 1990s researchers have studied it experimentally, by comparing what the brain does when a stimulus is consciously perceived with what it does when the same stimulus is not.",
        "The field distinguishes **easy problems**, such as explaining how the brain discriminates stimuli, integrates information and reports on its states, from the **hard problem** (Chalmers, 1995): why any of this processing is accompanied by subjective experience. Most empirical work addresses the easy problems, and theories differ on whether solving them will also dissolve the hard one.",
        "Several theories compete, and none is generally accepted. A recent development is **adversarial collaboration**, in which proponents of rival theories agree in advance on predictions that would favor or embarrass each theory and test them together.",
      ],
      key: [
        "**Phenomenal versus access consciousness:** experience itself (what it is like) versus the availability of information for report, reasoning and control (Block, 1995). Whether they can come apart is debated.",
        "**Neural correlates of consciousness (NCC):** the minimal neural events that are sufficient for a specific conscious experience. They are found by contrasting conscious and unconscious processing of the same stimulus, as in masking and binocular rivalry.",
        "**Global neuronal workspace theory (GNWT):** consciousness is the broadcasting of information across a frontoparietal network, an \"ignition\" that makes it available to many systems.",
        "**Integrated information theory (IIT):** consciousness is identical with the integrated, differentiated cause-effect structure of a physical system, measured by $\\Phi$. It points to a posterior cortical \"hot zone\" and not to the prefrontal cortex.",
        "**Higher-order and recurrent theories:** consciousness requires a higher-order representation of one's own mental state (higher-order theories) or recurrent feedback within sensory areas (recurrent processing theory).",
      ],
      theory: [
        "**The contrastive method.** To find the NCC, one compares trials in which the same stimulus is seen or unseen. In **masking**, a brief stimulus is followed by another that prevents awareness. In **binocular rivalry**, different images are shown to the two eyes and perception alternates, so that conscious content changes while the input does not. Differences in brain activity between the states are candidate correlates.",
        "**The report confound.** In most studies, participants report what they see, so activity linked to the report (decisions, attention, motor responses) can be mistaken for activity linked to experience. **No-report paradigms**, in which experience is inferred from eye movements or pupil responses, aim to remove it. They have suggested that some late frontal signals previously linked to consciousness may reflect report.",
        "**Unconscious processing.** Some visual processing happens without awareness. In **blindsight**, patients with damage to the primary visual cortex deny seeing in part of the visual field but can point to or discriminate stimuli there above chance. Such cases show that discrimination and experience can dissociate, but whether the residual vision is truly unconscious or weak and degraded experience is debated.",
        "**Clinical measures.** Disorders of consciousness, such as the vegetative state, minimally conscious state and anesthesia, call for markers of awareness that do not depend on behavior. Methods include asking patients to imagine activities and detecting the brain's response, and measuring how complex the brain's response to a magnetic pulse is.",
        "**Theories as research programs.** The theories differ on where consciousness lies in the brain, whether it is a matter of function or of physical structure, and which animals and machines could be conscious. Because they make different predictions, they can in principle be tested against each other, though the theories can often be modified to accommodate results.",
      ],
      proofs: [
        "**Blindsight (1974 onward).** Weiskrantz and colleagues studied patients with damage to the visual cortex who said they saw nothing in the blind part of the field but, when forced to guess, located and discriminated stimuli well above chance. De Gelder and colleagues (2008) showed that a cortically blind man could walk along a corridor filled with obstacles and avoid them without reporting seeing them. The findings show that some visual guidance of action does not need conscious vision, but the interpretation of the patients' reports remains a matter of debate.",
        "**Ignition in the workspace (2001 onward).** Dehaene and colleagues used masking to compare seen and unseen words. Both evoked early sensory activity, but only seen words evoked a late, widespread and sustained response (about $300$ ms or more after the stimulus) involving frontal and parietal regions, with a P3b component in EEG. This all-or-none pattern is the basis of the claim that consciousness involves global broadcasting. Critics argue that the late response reflects reporting or attention and not experience, and the no-report studies bear on this.",
        "**No-report paradigms (2015).** Tsuchiya and colleagues reviewed studies that infer perception without asking participants to report it, for example using optokinetic eye movements during binocular rivalry. Prefrontal activity that was strong when people reported their perception was reduced or absent when they did not need to report it, while activity in posterior regions persisted. The findings support a role of posterior cortex and weaken the case that the prefrontal cortex is necessary for experience, though measures of experience without report are themselves inferential.",
        "**Covert awareness (2006, 2010).** Owen and colleagues asked a patient in a vegetative state to imagine playing tennis or walking through her house, and found brain activation like that of healthy volunteers in the supplementary motor area and the parahippocampal region, respectively. Monti and colleagues (2010) found that $5$ of $54$ patients with disorders of consciousness could willfully modulate their brain activity in this way, and one used it to answer yes-or-no questions. The results suggest that some patients who appear unresponsive are aware, though the absence of such responses does not prove the absence of awareness.",
        "**Perturbational complexity (2013, 2016).** Casali, Massimini and colleagues stimulated the cortex with a magnetic pulse and recorded the EEG response. In conscious states (wakefulness, dreaming REM sleep, ketamine anesthesia with experiences) the response was complex and differentiated, and in unconscious states (dreamless sleep, most anesthesia) it was simple and local. A summary index (the perturbational complexity index) separated them with a threshold of about $.31$ in a large study of healthy people and patients (Casarotto and colleagues, 2016). The index is a promising marker, and it is derived from IIT-inspired ideas, although it does not by itself test the theory.",
        "**The readiness potential (1983, 2012).** Libet found that a slow negative EEG potential began hundreds of milliseconds before the time at which people reported the urge to move, and interpreted this as the brain \"deciding\" before conscious intention. Schurger, Sitt and Dehaene (2012) argued that the readiness potential may reflect random fluctuations in neural activity that are averaged by locking to the movement, and not a decision, and that the pattern can arise without a prior decision. The experiments are much weaker evidence against free will than often claimed.",
        "**An adversarial collaboration (2023, 2025).** The Cogitate consortium tested predictions of the global neuronal workspace and integrated information theories, which had been agreed in advance by their proponents, using fMRI, MEG and intracranial recordings while people viewed stimuli. The first results (reported in $2023$ and later published) did not cleanly confirm either theory: for example, sustained activity in the posterior cortex was consistent with IIT, but the predicted sustained synchrony was not found, and the prefrontal ignition predicted by the workspace theory was weaker than expected, especially at the stimulus offset. The study is a model of how to test theories, and its results show that current theories are incomplete.",
        "**Public dispute (2023).** A group of over a hundred researchers published an open letter calling IIT pseudoscience, arguing that it was promoted as established when it had not been adequately tested, and others defended it as a serious theory. The episode shows the lack of consensus in the field and the strong disagreements about what counts as evidence.",
        "**Consciousness in machines and animals (2012, 2023).** The 2012 Cambridge Declaration on Consciousness stated that many non-human animals possess the neurological substrates that generate consciousness. Butlin and colleagues (2023) derived indicators from leading theories and used them to assess artificial intelligence systems, concluding that no current system is a strong candidate for consciousness but that there are no obvious technical barriers to building systems that satisfy the indicators. The answers depend on which theory is correct, so such assessments are provisional.",
      ],
      example: [
        "**Blindsight forced choice.** A patient denies seeing a stimulus but guesses its location correctly in $90$ of $100$ trials. With chance at $50\\%$, the standard deviation is $\\sqrt{100 \\times .5 \\times .5} = 5$, so $z = \\dfrac{90 - 50}{5} = 8$, far beyond chance: discrimination without reported awareness.",
        "**Masking and sensitivity.** In a masking experiment, a participant's hit rate for detecting a masked word is $.84$ and the false-alarm rate is $.16$, so $d' = z(.84) - z(.16) \\approx 1.0 - (-1.0) = 2.0$. If the participant reports no awareness but $d'$ is $2$, the awareness measure is not tracking performance. A priming effect with $d' = 0$ would be better evidence of unconscious processing.",
        "**Perturbational complexity.** If the index is $.50$ in wakefulness, $.45$ in REM sleep and $.22$ in dreamless sleep, the threshold of about $.31$ classifies the first two as conscious and the third as unconscious.",
      ],
      mistakes: [
        "Equating **neural correlates** with an **explanation** of consciousness.",
        "Equating **unreported** with **unconscious**. Experience may exceed what is reported.",
        "Assuming that the **readiness potential** shows that free will is an illusion.",
        "Treating any one theory as **established**. They are competing research programs.",
        "Taking **intelligent behavior** as evidence of consciousness, in machines or in animals.",
      ],
      formulas: [
        "NCC: neural events sufficient for a specific experience (contrast seen versus unseen)",
        "$d' = z(\\text{hit rate}) - z(\\text{false-alarm rate})$",
        "blindsight test: $z = \\dfrac{\\text{correct} - n/2}{\\sqrt{n \\times .25}}$",
        "perturbational complexity index above about $.31$ $\\Rightarrow$ consistent with consciousness",
      ],
      deep: {
        intro: [
          "**Metacognition.** Confidence ratings measure how well people know when they are right. Dissociations between performance and confidence are used to study awareness, and models based on signal detection theory give measures of metacognitive sensitivity.",
          "**Anesthesia and sleep.** Dreaming occurs in sleep stages other than REM, and consciousness is not simply the same as responsiveness. Anesthetic drugs can leave some patients with covert awareness, which makes monitoring awareness important in surgery.",
          "**Ethical stakes.** If some patients with disorders of consciousness are aware, decisions about care and life support depend on assessment. If animals or machines are conscious, there are moral consequences, which makes the science of consciousness relevant to policy.",
        ],
        key: [
          "**Metacognitive sensitivity:** the correspondence of confidence to accuracy.",
          "**Covert awareness:** awareness in patients who cannot respond behaviorally.",
          "**Moral status:** the degree to which a being's interests matter, often linked to the capacity for experience.",
        ],
        example: [
          "**Metacognition.** A participant is correct $80\\%$ of the time and gives high confidence mostly when correct.",
          "**Covert awareness.** A patient imagines tennis on request and shows the expected brain response.",
          "**Moral status.** Debate over whether an AI system with certain properties should have protection.",
        ],
        mistakes: [
          "Assuming that lack of behavioral response means lack of awareness.",
          "Assuming that high confidence implies accuracy.",
          "Ignoring the risk of false positive and false negative judgments of awareness.",
        ],
        formulas: [
          "metacognitive sensitivity: area under the confidence-accuracy ROC curve",
          "behavioral non-response $\\not\\Rightarrow$ no awareness",
          "decision under uncertainty: weigh costs of false positives and false negatives",
        ],
      },
      quiz: [
        mc("Basics", "The hard problem of consciousness asks", "why processing is accompanied by subjective experience", ["how neurons fire", "how memory works", "how to treat coma"], "Chalmers, 1995."),
        mc("Basics", "Blindsight patients can", "discriminate stimuli in a blind field while denying seeing them", ["see normally", "see only color", "hear better"], "After visual cortex damage."),
        mc("Key ideas", "In global workspace theory, consciousness involves", "broadcasting information across a frontoparietal network", ["only the occipital lobe", "only the brainstem", "no brain activity"], "Ignition."),
        mc("Key ideas", "A no-report paradigm aims to avoid", "the confound of reporting with experience", ["all noise", "stimulation", "attention to the stimulus"], "Report-related activity."),
        mc("Worked examples", "A patient guesses correctly $90$ of $100$ times with chance $50\\%$; the $z$ score is", "8", ["0.8", "40", "2"], "$40/5$."),
        mc("Worked examples", "A hit rate of $.84$ and a false-alarm rate of $.16$ give $d'$ of about", "2.0", ["0", "1.0", ".68"], "$z(.84) - z(.16)$."),
        mc("Worked examples", "With a threshold of about $.31$, a perturbational complexity index of $.22$ suggests", "an unconscious state such as dreamless sleep", ["wakefulness", "REM dreaming", "no brain activity"], "Below threshold.", true),
        mc("Theory and evidence", "Owen's vegetative-state patient showed brain activity when asked to imagine", "playing tennis", ["eating", "sleeping", "reading"], "Covert awareness."),
        mc("Theory and evidence", "The Cogitate adversarial collaboration found that results", "did not cleanly confirm either IIT or the workspace theory", ["confirmed IIT completely", "confirmed GNWT completely", "were inconclusive for lack of data"], "Both theories were challenged."),
        mc("Theory and evidence", "Schurger and colleagues argued that the readiness potential may reflect", "random fluctuations averaged by locking to the movement", ["a decision already made", "free will", "conscious intention"], "Reinterpreting Libet.", true),
        mc("Common mistakes", "Finding the neural correlates of an experience", "does not by itself explain why it feels like something", ["solves the hard problem", "proves a theory", "is impossible"], "Correlation, not explanation."),
        mc("Common mistakes", "The readiness potential shows free will is an illusion is", "a much weaker inference than often claimed", ["well established", "proven", "the consensus"], "Alternative explanations."),
        mc("Common mistakes", "Intelligent behavior in an AI system shows consciousness", "is not supported: it depends on the theory", ["is true", "is proven", "is irrelevant to all theories"], "Butlin and colleagues.", true),
        mc("Quick reference", "IIT identifies consciousness with", "integrated information in a system's cause-effect structure", ["global broadcasting", "higher-order thought", "language"], "Measured by phi."),
        mc("Quick reference", "Awareness in patients who cannot respond behaviorally is called", "covert awareness", ["blindsight", "priming", "habituation"], "Detected by imagery tasks."),
      ],
    },
    {
      id: "behavioral-genetics-heritability-polygenic-environment",
      subject: "Psychology",
      stage: "Research",
      title: "Behavioral Genetics: Heritability, Polygenic Scores and Gene-Environment Processes",
      keywords: ["behavioral genetics", "twin and adoption study designs", "ace model of variance components", "three laws of behavioral genetics", "gwas and polygenic scores", "genetic nurture", "missing heritability", "gene environment correlation", "polygenic score portability across ancestries", "embryo selection with polygenic scores", "heritability misinterpretation", "epigenetics of early adversity"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Behavioral genetics** studies how genetic and environmental differences between people contribute to differences in behavior and psychological traits. It began with twin and adoption studies, and since the 2000s it has been transformed by molecular methods that measure DNA directly in hundreds of thousands of people.",
        "Its main statistic, **heritability**, is the proportion of the variation in a trait **within a population** that is associated with genetic differences. It is often misunderstood: it does not say how much of an individual's trait is genetic, does not mean that a trait cannot be changed and does not describe differences between groups.",
        "The field has produced robust findings, such as that nearly all psychological traits are moderately heritable, and also corrections of earlier overconfident claims, such as the failure of candidate-gene studies. Its history, including the use of genetics to justify eugenics, makes the careful interpretation of results an ethical matter as well as a scientific one.",
      ],
      key: [
        "**Twin design (ACE model):** identical (MZ) twins share about $100\\%$ of segregating genes and fraternal (DZ) twins about $50\\%$. With twin correlations $r_{MZ}$ and $r_{DZ}$: heritability $h^2 = 2(r_{MZ} - r_{DZ})$, shared environment $c^2 = 2r_{DZ} - r_{MZ}$, and non-shared environment (including error) $e^2 = 1 - r_{MZ}$.",
        "**Three laws (Turkheimer, 2000):** all human behavioral traits are heritable; the effect of being raised in the same family is smaller than the effect of genes; and a substantial portion of the variation is not accounted for by genes or families.",
        "**GWAS and polygenic scores:** genome-wide association studies test millions of variants for association with a trait. A **polygenic score (PGS)** sums the estimated effects of many variants to predict a person's trait.",
        "**Gene-environment correlation (rGE):** genes affect the environments people experience (**passive**, **evocative** and **active** correlation).",
        "**Gene-environment interaction (GxE):** the effect of a gene depends on the environment, or the reverse.",
      ],
      theory: [
        "**What heritability is, and is not.** Heritability is a population statistic, specific to a population and environment. If environments become more uniform, heritability rises, because the remaining variation is more genetic, without any change in the genes. A highly heritable trait, such as height, can change greatly across generations if the environment changes (for instance nutrition).",
        "**Polygenic architecture.** Psychological traits are influenced by thousands of variants, each with a tiny effect. This explains why the early search for single genes for traits such as intelligence or depression failed, and why large samples are needed.",
        "**Missing heritability.** Twin studies often estimate higher heritability than SNP-based methods that capture only common variants. The gap partly reflects rare variants not captured by genotyping arrays and partly the assumptions of twin models, such as the equal environments assumption and the absence of assortative mating.",
        "**Confounding in genetic associations.** Polygenic scores capture direct effects of a person's genes, and also indirect effects: parents' genes shape the environment they provide (**genetic nurture**), and population stratification (differences in ancestry correlated with environment) can inflate associations. Comparing siblings, who differ in genes but share family environment, removes much of this confounding.",
        "**Ethics and use.** Predictions from polygenic scores have limited accuracy for individuals, depend on ancestry and can be misused. Findings about heritability say nothing about the causes of differences between groups, and the social meaning of genetic findings requires careful communication.",
      ],
      proofs: [
        "**Fifty years of twin studies (2015).** Polderman and colleagues combined data from almost all twin studies published between $1958$ and $2012$, covering more than $17{,}000$ traits and about $14.5$ million twin pairs. The average heritability across traits was about $49\\%$, and the average effect of shared environment was about $17\\%$. Traits differed widely, and for the majority the pattern was consistent with additive genetic effects. The meta-analysis is a strong basis for the first two laws.",
        "**The failure of candidate genes (2003 to 2019).** Candidate-gene studies reported associations of single variants with depression (a serotonin transporter gene interacting with stress, Caspi and colleagues, 2003), intelligence and other traits. Large later analyses (Border and colleagues, 2019, with samples in the hundreds of thousands) found no support for the leading depression candidate genes. The episode is a lesson about small samples and flexible analysis, and it showed that effects of individual variants are very small.",
        "**GWAS and polygenic prediction (2018, 2022).** Lee and colleagues analyzed over $1.1$ million people and found more than a thousand variants associated with years of education. The resulting polygenic score predicted about $11\\%$ to $13\\%$ of the variance in educational attainment in independent samples, and Okbay and colleagues (2022), with about $3$ million people, reported higher values. The prediction is far from deterministic, and it combines direct genetic effects with effects of family environment and ancestry.",
        "**Genetic nurture (2018).** Kong and colleagues in Iceland compared the genetic variants that parents transmitted to their children with those they did not, and found that the non-transmitted alleles were associated with the child's educational attainment, with an effect about a third of that of the transmitted ones. Because the child did not inherit those alleles, the association must work through the environment that parents provide. The finding shows that polygenic scores include environmental effects, and within-family studies of siblings suggest that the direct effects of the scores are roughly half of the population estimates for educational attainment.",
        "**Missing heritability (2010, 2022).** Yang and colleagues estimated that common SNPs together account for about $45\\%$ of the variance in height, well below the twin estimate of about $80\\%$. Wainschtein and colleagues (2022), using whole-genome sequencing in a large sample, reported an estimate of about $79\\%$, close to the twin estimate, indicating that rare variants account for much of the gap. For psychiatric disorders and behavioral traits, the gap between twin and SNP-based estimates remains larger.",
        "**Portability across ancestries (2019).** Martin and colleagues showed that polygenic scores derived from GWAS in people of European ancestry predict much less well in other populations, with accuracy about two times lower in East Asian ancestry samples and about $4.5$ times lower in African ancestry samples, because linkage patterns and allele frequencies differ and because most GWAS participants are European. Use of such scores can therefore widen health inequalities, and the unequal representation in genetic research is a scientific and ethical problem.",
        "**Embryo selection (2019).** Karavani and colleagues modeled selection of embryos by polygenic scores and found that, with typical numbers of embryos, the expected gain from selecting the highest-scoring of $10$ embryos was only about $2.5$ IQ points or $2.5$ cm in height, with large uncertainty. The finding suggests that the practical benefits of such selection are limited, even before ethical and equity issues are considered.",
        "**Epigenetics and early adversity (2004, 2008).** Weaver and colleagues found that rat pups that received less licking and grooming from their mothers showed greater methylation of a glucocorticoid receptor gene in the hippocampus and altered stress responses, effects that could be reversed with a drug. Heijmans and colleagues (2008) found differences in methylation of a growth-related gene in people who had been prenatally exposed to the Dutch Hunger Winter, six decades earlier. Evidence in humans is limited by small samples, tissue differences and confounding, and the link to behavior is not established.",
      ],
      example: [
        "**ACE from twin correlations.** If $r_{MZ} = .70$ and $r_{DZ} = .45$, then $h^2 = 2(.70 - .45) = .50$, $c^2 = 2(.45) - .70 = .20$ and $e^2 = 1 - .70 = .30$. The three components sum to $1$.",
        "**Heritability depends on the environment.** If genetic variance is $50$ and environmental variance is $50$, $h^2 = \\dfrac{50}{100} = .50$. If the environment is made more uniform, so that environmental variance falls to $10$, then $h^2 = \\dfrac{50}{60} \\approx .83$ even though the genes have not changed.",
        "**Polygenic prediction.** A score that explains $12\\%$ of the variance corresponds to a correlation of $\\sqrt{.12} \\approx .35$ with the trait, so most of the variation in the outcome is not captured and individual predictions are uncertain.",
      ],
      mistakes: [
        "Reading a heritability of $50\\%$ as meaning that **half of one person's trait** is genetic.",
        "Assuming that a **heritable** trait cannot be changed by the environment.",
        "Using within-group heritability to explain **differences between groups**.",
        "Treating **polygenic scores** as direct measures of genetic effects without considering genetic nurture and ancestry.",
        "Expecting a single **gene for** a psychological trait.",
      ],
      formulas: [
        "$h^2 = 2(r_{MZ} - r_{DZ})$; $c^2 = 2r_{DZ} - r_{MZ}$; $e^2 = 1 - r_{MZ}$",
        "$h^2 = \\dfrac{V_G}{V_G + V_E}$ (depends on the environmental variance in the population)",
        "PGS $= \\sum_j \\hat\\beta_j \\, g_j$ (sum over variants of effect size times allele count)",
        "correlation with the trait $= \\sqrt{R^2}$; e.g. $\\sqrt{.12} \\approx .35$",
      ],
      deep: {
        intro: [
          "**Assortative mating.** People choose partners who are similar to them, which increases genetic similarity between partners and can inflate twin-based estimates of shared environment or distort variance components. Its influence is particularly relevant for traits such as education.",
          "**Developmental change.** The heritability of cognitive ability rises from childhood to adulthood, and genetic influences on a trait may differ across ages, so the same genes do not always matter at each time.",
          "**Genetics and policy.** Findings such as the genetic nurture effects argue against purely genetic or purely environmental explanations. Policy uses of polygenic scores, such as in education or insurance, raise questions of validity, fairness and discrimination.",
        ],
        key: [
          "**Assortative mating:** non-random choice of partners based on similarity.",
          "**Developmental change in heritability:** genetic influences strengthen or shift with age.",
          "**Genetic discrimination:** unfair treatment based on genetic information.",
        ],
        example: [
          "**Assortative mating.** Partners tend to have similar education, so their children's polygenic scores are correlated.",
          "**Development.** Heritability of IQ rises from about $40\\%$ in childhood to $60\\%$ or more in adulthood.",
          "**Discrimination.** An insurer is not allowed to use genetic test results to set premiums, under some laws.",
        ],
        mistakes: [
          "Ignoring assortative mating when interpreting twin results.",
          "Assuming that heritability is constant across the lifespan.",
          "Using polygenic scores for decisions about individuals without evidence of validity.",
        ],
        formulas: [
          "assortative mating increases genetic variance and the correlation of relatives",
          "heritability varies with age and population",
          "valid use of a score requires evidence of accuracy, fairness and benefit",
        ],
      },
      quiz: [
        mc("Basics", "In the twin design, identical twins share about what share of their segregating genes?", "100%", ["50%", "25%", "0%"], "Fraternal twins share about 50%."),
        mc("Basics", "Heritability is a statistic about", "variation within a population", ["one person's traits", "differences between groups", "a single gene"], "Population and environment specific."),
        mc("Key ideas", "A polygenic score is", "a sum of the effects of many genetic variants", ["a single gene", "an IQ test", "a diagnosis"], "From GWAS."),
        mc("Key ideas", "Genetic nurture refers to", "effects of parents' non-transmitted genes on the child through the environment", ["inheritance of genes", "mutations", "gene editing"], "Kong and colleagues."),
        mc("Worked examples", "$r_{MZ} = .70$ and $r_{DZ} = .45$ give a heritability of", ".50", [".25", ".70", ".20"], "$2(.25)$."),
        mc("Worked examples", "With $r_{MZ} = .70$ and $r_{DZ} = .45$, non-shared environment is", ".30", [".50", ".20", ".70"], "$1 - .70$."),
        mc("Worked examples", "If environmental variance falls from $50$ to $10$ with genetic variance $50$, heritability rises to about", ".83", [".50", ".17", "1.0"], "$50/60$.", true),
        mc("Theory and evidence", "Polderman and colleagues' meta-analysis found average heritability across traits of about", "49%", ["5%", "95%", "0%"], "Across 50 years of twin studies."),
        mc("Theory and evidence", "Border and colleagues' large analyses of candidate genes for depression found", "no support for the leading candidates", ["strong support", "support in men only", "proof"], "2019."),
        mc("Theory and evidence", "Martin and colleagues found polygenic scores from European GWAS predicted much less accurately in", "other ancestries, especially African ancestry", ["European ancestry only", "no one", "all ancestries equally"], "Portability."),
        mc("Common mistakes", "A heritability of 50% means that", "half of the variation in the population is associated with genetic differences", ["half of one person's trait is genetic", "the trait is fixed", "environment does not matter"], "A statistic about variation."),
        mc("Common mistakes", "A highly heritable trait", "can still be changed by the environment", ["cannot be changed", "is determined by one gene", "is not influenced by culture"], "Height is a case."),
        mc("Common mistakes", "Heritability within groups explains differences between groups", "false: it says nothing about the causes of group differences", ["true", "true if high", "true for traits like height"], "Different environments.", true),
        mc("Quick reference", "Karavani and colleagues estimated that selecting the best of $10$ embryos by polygenic score gains about", "2.5 IQ points", ["25 IQ points", "0.1 IQ points", "50 IQ points"], "Small and uncertain."),
        mc("Quick reference", "Candidate-gene studies mostly failed because effects of single variants are", "very small and samples were too small", ["large", "unmeasurable always", "environmental only"], "Polygenic architecture."),
      ],
    },
    {
      id: "psychedelic-research-mechanisms-trials-risks",
      subject: "Psychology",
      stage: "Research",
      title: "Psychedelic Research: Mechanisms, Clinical Trials and Open Questions",
      keywords: ["psychedelic research", "serotonin 2a receptor agonists", "psilocybin therapy trials", "mystical experience and meaning", "entropic brain and rebus", "functional unblinding in psychedelic trials", "microdosing placebo controlled study", "mdma assisted therapy for ptsd", "psychedelic safety and risks", "psychedelic neuroplasticity", "expectancy and set and setting", "psychedelic drug policy and regulation"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Classic psychedelics**, such as psilocybin (from certain mushrooms), LSD, mescaline and DMT, produce profound changes in perception, thought, emotion and sense of self. They were studied extensively in the $1950$s and $1960$s, then largely stopped after legal restrictions in the early $1970$s, and have returned to research since about $2000$.",
        "The renewed interest is driven by early trials suggesting that a small number of supervised sessions of psilocybin or related drugs, together with psychological support, might help with depression, anxiety in life-threatening illness and addiction, and by neuroscience studies of how the drugs alter brain function.",
        "It is also an area of high expectations and commercial investment, so researchers stress its methodological difficulties. The central question is not whether the drugs cause striking experiences, which is certain, but whether they provide clinical benefits beyond those of expectation and context, and at what risks.",
      ],
      key: [
        "**Mechanism:** classic psychedelics act as **agonists at the serotonin 2A receptor**, and blocking this receptor with the drug ketanserin greatly reduces their effects.",
        "**Subjective effects:** altered perception, changes in emotion and thought, and for some people **ego dissolution** and **mystical-type experiences**, measured by questionnaires such as the Mystical Experience Questionnaire.",
        "**Brain effects:** reduced integrity of large-scale networks such as the default mode network, increased communication between normally separate regions, greater variability (\"entropy\") of brain activity and effects on plasticity.",
        "**Therapeutic model:** one or a few high-dose sessions, with preparation and integration therapy, in contrast to the daily dosing of conventional antidepressants.",
        "**Key methodological problem:** **functional unblinding**: the drug effects are so noticeable that most participants know whether they received the drug, so expectancy can contribute to outcomes.",
      ],
      theory: [
        "**Acute pharmacology.** Psychedelics increase excitation in cortical neurons rich in 5-HT2A receptors, and the effects on brain dynamics include reduced alpha power, increased signal diversity and disintegration of the usual network organization. The **REBUS** model proposes that they relax the weighting of high-level beliefs (priors), so that bottom-up information is less constrained.",
        "**Plasticity.** In animal and cell studies, psychedelics promote growth of dendrites and spines and changes in gene expression related to plasticity, which has been proposed as a basis for lasting effects after a single dose. Whether such effects occur in people and underlie clinical benefits is not established.",
        "**Psychological mechanisms.** Proposed mediators of benefit include mystical-type experiences, increased psychological flexibility, emotional insight and a reduction of rumination. They may require the right **set** (mindset and expectations) and **setting** (the environment and the therapeutic relationship), which raises the question of how much of the effect comes from the drug itself and how much from the therapy and context.",
        "**Risks.** Acute effects include anxiety, fear and confusion (\"bad trips\"), raised heart rate and blood pressure, and, for people predisposed to psychosis or mania, the risk of triggering an episode, which is why trials exclude them. Rare cases of persistent perceptual changes have been reported. The risk of physical dependence is low. Risks outside supervised settings, in unregulated use, are less well studied.",
        "**Evidence quality.** Trials are small, short and often unblinded, participants are self-selected and enthusiastic, and many therapists and researchers are advocates. These conditions favor inflated effects, and larger, better-controlled trials are needed.",
      ],
      proofs: [
        "**Serotonin 2A receptor (1998).** Vollenweider and colleagues gave healthy volunteers psilocybin, after pretreatment with the 5-HT2A antagonist ketanserin or placebo. Ketanserin blocked the psychological effects of psilocybin almost completely. This is the standard evidence that the 5-HT2A receptor is necessary for the main effects of classic psychedelics in people.",
        "**Meaningful experiences (2006).** Griffiths and colleagues gave psilocybin or the active control methylphenidate to $36$ volunteers in a double-blind study. A majority rated the psilocybin experience as one of the most personally meaningful of their lives, and many had mystical-type experiences, and a follow-up showed that many continued to report positive changes in attitudes and behavior. The volunteers were interested in spirituality, so the results may not generalize.",
        "**Brain network effects (2012).** Carhart-Harris and colleagues measured brain blood flow in volunteers given psilocybin and found decreases in activity in hub regions, including the medial prefrontal cortex and posterior cingulate, in contrast to the expectation that the drug simply excites the brain. Later work found reduced integrity of the default mode network and more global communication. These findings led to the entropic brain and REBUS hypotheses, which are theoretical and have not been decisively tested.",
        "**Early clinical trials (2016, 2021).** Griffiths and colleagues (2016) gave $51$ patients with cancer-related anxiety and depression high or very low doses of psilocybin in a crossover design, and about $80\\%$ of patients in the high-dose-first group showed clinically significant reductions in depression and anxiety six months later. Davis and colleagues (2021) randomized $24$ adults with major depression to immediate or delayed psilocybin therapy and found large reductions in depression, with about $71\\%$ showing a response and about $54\\%$ remission at four weeks. These trials had small samples, no blinding in the delayed-treatment design and participants who knew that they received the drug.",
        "**Comparison with an antidepressant (2021).** Carhart-Harris and colleagues randomized $59$ adults with depression to two psilocybin sessions or six weeks of the antidepressant escitalopram. The primary outcome (a depression score at six weeks) did not differ significantly between groups, although several secondary outcomes favored psilocybin. The study shows promise and also the limits of small trials: it did not demonstrate superiority over an established treatment.",
        "**A larger dose-ranging trial (2022).** Goodwin and colleagues randomized $233$ patients with treatment-resistant depression to a single dose of $25$ mg, $10$ mg or $1$ mg of a psilocybin formulation with psychological support. At week $3$ the $25$ mg group improved by about $6.6$ points more than the $1$ mg group on the depression scale, which was statistically significant, while the $10$ mg group did not differ significantly. The largest effect was in the highest dose, and the durability of the benefit and the risk of suicidal behavior in some participants were concerns.",
        "**Blinding and expectancy (2021).** In a self-blinding citizen science study, Szigeti and colleagues asked people who microdose psychedelics to use placebo capsules at random and found that improvements in well-being were equal in the active and placebo conditions, which suggests that expectancy explained the benefits reported in observational studies. Muthukumaraswamy and colleagues (2021) argued that blinding in psychedelic trials is typically broken and that its effects are rarely assessed. Expectation is a strong predictor of the outcome in some trials, which makes the interpretation of the findings difficult.",
        "**MDMA for PTSD (2021, 2024).** A phase 3 trial (Mitchell and colleagues, 2021) found that about $67\\%$ of participants receiving MDMA-assisted therapy no longer met criteria for PTSD after treatment, compared with about $32\\%$ given a placebo with therapy. MDMA is not a classic psychedelic, but it is part of the same research field. In $2024$ the U.S. Food and Drug Administration declined to approve it, citing issues such as functional unblinding, possible bias in outcome assessment and incomplete safety data, and it asked for more research.",
      ],
      example: [
        "**Effect size comparison.** A reported effect of $d = 2.5$ for a psychedelic therapy in a small waitlist trial would mean that a random treated person has a probability of $\\Phi\\!\\left(\\dfrac{2.5}{\\sqrt{2}}\\right) = \\Phi(1.77) \\approx .96$ of doing better than a random control. For a typical antidepressant effect of $d = 0.3$ it is about $.58$. The comparison shows how large the difference is, and also why it needs to be treated cautiously: very large effects in small unblinded trials are often smaller in larger ones.",
        "**Dose-response.** In the dose-ranging trial the improvements in depression score at week $3$ were about $5.4$ points for $1$ mg, $7.9$ for $10$ mg and $12.0$ for $25$ mg, a difference of $6.6$ between the highest and the lowest dose.",
        "**Functional unblinding.** If $90\\%$ of participants who received the drug correctly guess that they did, and only $5\\%$ of those who received placebo think they got the drug, then blinding has failed, and the difference in outcomes mixes the drug's pharmacological effect with expectation.",
      ],
      mistakes: [
        "Treating **small, open-label trial** results as proof of efficacy.",
        "Ignoring **functional unblinding** and the role of expectancy.",
        "Assuming that **microdosing** has been shown to work. Placebo-controlled evidence is weak.",
        "Assuming that the drugs are **risk-free** because dependence is rare. Psychological risks are real, especially outside supervised settings.",
        "Attributing benefits to the **drug alone** without considering therapy and setting.",
      ],
      formulas: [
        "probability of superiority $= \\Phi\\!\\left(\\dfrac{d}{\\sqrt{2}}\\right)$",
        "blocking 5-HT2A with an antagonist $\\to$ psychedelic effects greatly reduced",
        "outcome $\\approx$ pharmacological effect $+$ expectancy $+$ therapy and setting",
        "dose-response: effect rises with dose (1 mg $<$ 10 mg $<$ 25 mg in one trial)",
      ],
      deep: {
        intro: [
          "**Who is excluded.** Trials generally exclude people with personal or family history of psychosis or bipolar disorder, who might be at risk, and many participants are well educated and positive about psychedelics, so results may not generalize to the clinical population.",
          "**Therapist effects.** In psychedelic-assisted therapy, the therapists' training, rapport and beliefs may influence outcomes. Reports of misconduct in some programs show the need for ethical safeguards in the vulnerable state produced by the drug.",
          "**Regulation.** Policies differ: some jurisdictions have decriminalized or created regulated services for psilocybin, and some countries now allow authorized prescription for certain conditions. Evidence standards for approval are still being defined.",
        ],
        key: [
          "**Exclusion criteria:** conditions that bar participation in trials, to protect people at risk.",
          "**Therapist effects:** variations in outcomes attributable to the therapist.",
          "**Regulated access:** legal frameworks permitting supervised use.",
        ],
        example: [
          "**Exclusion.** A person with a family history of schizophrenia is not enrolled.",
          "**Therapist effects.** Two therapists delivering the same protocol have different outcomes.",
          "**Regulated access.** Australia allowed authorized psychiatrists to prescribe psilocybin and MDMA for certain conditions from $2023$.",
        ],
        mistakes: [
          "Generalizing from screened, motivated volunteers to everyone.",
          "Ignoring the vulnerability of patients in the drug state.",
          "Assuming that legal access means that evidence is conclusive.",
        ],
        formulas: [
          "trial population $\\neq$ clinical population when exclusions and self-selection are strong",
          "vulnerable state $\\Rightarrow$ need for ethical safeguards",
          "approval standard: replicated, blinded evidence of benefit and safety",
        ],
      },
      quiz: [
        mc("Basics", "Classic psychedelics act mainly as agonists at the", "serotonin 2A receptor", ["dopamine D2 receptor", "opioid receptor", "GABA receptor"], "Blocked by ketanserin."),
        mc("Basics", "Functional unblinding means that", "participants can tell whether they received the drug", ["nobody knows the dose", "the trial is open to all", "the drug is inactive"], "Effects are noticeable."),
        mc("Key ideas", "The REBUS model proposes that psychedelics", "relax the weighting of high-level beliefs", ["strengthen all beliefs", "block perception", "stop brain activity"], "Carhart-Harris and Friston."),
        mc("Key ideas", "In the therapeutic model, psychedelics are given in", "one or a few supervised sessions with psychological support", ["daily doses", "unsupervised settings", "only as a placebo"], "Plus preparation and integration."),
        mc("Worked examples", "An effect size of $d = 2.5$ means a random treated person beats a random control with probability about", ".96", [".58", ".50", ".75"], "$\\Phi(1.77)$."),
        mc("Worked examples", "In the dose-ranging trial, $25$ mg improved depression scores about how many points more than $1$ mg at week $3$?", "6.6", ["0.6", "16", "66"], "Statistically significant."),
        mc("Worked examples", "If $90\\%$ of the drug group and only $5\\%$ of the placebo group guess they got the drug, then", "blinding has failed", ["blinding is perfect", "the drug is inactive", "outcomes are unbiased"], "Expectancy can contribute.", true),
        mc("Theory and evidence", "Vollenweider and colleagues found that ketanserin", "blocked the effects of psilocybin", ["increased them", "had no effect", "replaced them"], "5-HT2A necessity."),
        mc("Theory and evidence", "Carhart-Harris and colleagues' trial comparing psilocybin with escitalopram found the primary outcome", "did not differ significantly between the groups", ["strongly favored psilocybin", "strongly favored escitalopram", "was not measured"], "59 patients."),
        mc("Theory and evidence", "Szigeti and colleagues' self-blinding study of microdosing found improvements", "equal in the placebo and active conditions", ["only in the drug condition", "only in the placebo condition", "absent in both"], "Suggesting expectancy.", true),
        mc("Common mistakes", "Small open-label trials with large effects are", "not proof of efficacy", ["proof of efficacy", "the gold standard", "free of bias"], "Often shrink in larger studies."),
        mc("Common mistakes", "Microdosing has been shown to work", "is not supported by placebo-controlled evidence", ["is proven", "is proven in many large trials", "is certain"], "Weak evidence."),
        mc("Common mistakes", "Because dependence is rare, psychedelics are", "not risk-free: psychological risks exist", ["risk-free", "always safe", "harmless in psychosis"], "Anxiety, psychosis risk.", true),
        mc("Quick reference", "MDMA-assisted therapy for PTSD was", "not approved by the FDA in 2024 pending more research", ["approved in 2024", "banned in 2024", "never studied"], "Concerns included unblinding."),
        mc("Quick reference", "The questionnaire used to measure mystical-type experiences is the", "Mystical Experience Questionnaire", ["Beck Depression Inventory", "MMPI", "Big Five Inventory"], "Used in trials."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const theories = (() => {
    const rows = [["Global workspace", "broadcast across a frontoparietal network", "late, widespread ignition", "fg-fill-a"], ["Integrated information", "integrated cause-effect structure", "sustained posterior activity", "fg-fill-b"], ["Higher-order", "a representation of one's own mental state", "a prefrontal role in awareness", "fg-fill-c"], ["Recurrent processing", "feedback loops within sensory areas", "recurrence even without report", "fg-fill-d"]];
    let inner = text(280, 16, "Four leading theories of consciousness", label("fg-ta", "middle", 14)) + text(168, 38, "core claim", label("fg-tm", "start", 10)) + text(420, 38, "a key prediction", label("fg-tm", "start", 10));
    rows.forEach(([a, b, c, cls], i) => {
      const y = 46 + i * 46;
      inner += rect(8, y, 150, 38, cls, 8) + text(83, y + 24, a, label("fg-t", "middle", 11)) + text(168, y + 24, b, label("fg-t", "start", 10)) + text(420, y + 24, c, label("fg-tm", "start", 10));
    });
    return FG.svg(inner, "A table of four theories of consciousness, global workspace, integrated information, higher order and recurrent processing, each with its core claim and a key prediction", { w: 600, h: 238 });
  })();
  const pci = (() => {
    const c = chart({ x: [0, 6], y: [0, 0.75], pad: { l: 52, r: 16, t: 28, b: 56 } });
    const bars = [[0.2, 0.55, "awake", "fg-fill-c"], [1.2, 0.45, "REM dreams", "fg-fill-c"], [2.2, 0.5, "ketamine", "fg-fill-c"], [3.2, 0.22, "dreamless NREM", "fg-fill-b"], [4.2, 0.18, "anesthesia", "fg-fill-b"]];
    return c.wrap(c.axes({ ylabel: "perturbational complexity index", origin: false, yticks: [[0.2], [0.4], [0.6]] }) + c.line(0, 0.31, 6, 0.31, "fg-ink", true) +
      bars.map(([x, v, n, cls]) => c.rect(x, 0, x + 0.8, v, cls) + c.text(x + 0.4, v + 0.04, String(v), label("fg-t", "middle", 11)) + c.text(x + 0.4, -0.05, n, label("fg-tm", "middle", 9))).join("") +
      c.text(5.95, 0.34, "threshold about .31", label("fg-tm", "end", 10)),
      "A bar chart of the perturbational complexity index: higher than the threshold of about point three one in wakefulness, REM dreaming and ketamine anesthesia, and lower than the threshold in dreamless sleep and anesthesia");
  })();
  FIGURES["science-of-consciousness-theories-evidence"] = [
    { section: "Key ideas", caption: "Leading theories differ on what consciousness is and where it is found in the brain.", svg: theories },
    { section: "Worked examples", caption: "A complexity index separates conscious from unconscious states (illustrative values, after Casarotto and colleagues, 2016).", svg: pci },
  ];

  const ace = (() => {
    const c = chart({ x: [0, 6.2], y: [0, 0.85], pad: { l: 52, r: 16, t: 28, b: 56 } });
    const bars = [[0.2, 0.7, "r(MZ)", "fg-fill-a"], [1.1, 0.45, "r(DZ)", "fg-fill-b"], [2.4, 0.5, "A: genes", "fg-fill-c"], [3.3, 0.2, "C: shared", "fg-fill-d"], [4.2, 0.3, "E: unique", "fg-fill-b"]];
    return c.wrap(c.axes({ ylabel: "correlation or variance share", origin: false, yticks: [[0.2], [0.4], [0.6], [0.8]] }) +
      bars.map(([x, v, n, cls]) => c.rect(x, 0, x + 0.75, v, cls) + c.text(x + 0.375, v + 0.04, v.toFixed(2), label("fg-t", "middle", 11)) + c.text(x + 0.375, -0.05, n, label("fg-tm", "middle", 9))).join(""),
      "A bar chart of twin correlations, identical point seven and fraternal point four five, and the derived variance components: genes point five, shared environment point two and non shared environment point three");
  })();
  const heritVar = (() => {
    const c = chart({ x: [0, 4], y: [0, 105], pad: { l: 52, r: 16, t: 28, b: 56 } });
    return c.wrap(c.axes({ ylabel: "variance (arbitrary units)", origin: false, yticks: [[25], [50], [75], [100]] }) +
      c.rect(0.3, 0, 0.9, 50, "fg-fill-c") + c.rect(0.9, 50, 1.5, 100, "fg-fill-b") + c.rect(2.3, 0, 2.9, 50, "fg-fill-c") + c.rect(2.9, 50, 3.5, 60, "fg-fill-b") +
      c.text(0.6, 25, "genes 50", label("fg-t", "middle", 10)) + c.text(1.2, 75, "environment 50", label("fg-t", "middle", 10)) + c.text(2.6, 25, "genes 50", label("fg-t", "middle", 10)) + c.text(3.2, 70, "env. 10", label("fg-t", "middle", 10)) +
      c.text(0.9, -8, "h² = 50/100 = .50", label("fg-tm", "middle", 10)) + c.text(2.9, -8, "h² = 50/60 = .83", label("fg-tm", "middle", 10)) + c.text(0.9, -16, "varied environment", label("fg-tm", "middle", 9)) + c.text(2.9, -16, "uniform environment", label("fg-tm", "middle", 9)),
      "Two stacked bars: with genetic variance fifty and environmental variance fifty, heritability is point five; when the environment is made uniform and environmental variance falls to ten, heritability rises to point eight three with no change in genes");
  })();
  FIGURES["behavioral-genetics-heritability-polygenic-environment"] = [
    { section: "Key ideas", caption: "From twin correlations to genetic (A), shared (C) and non-shared (E) shares of variance.", svg: ace },
    { section: "Worked examples", caption: "Heritability depends on the environment: it rises when environmental variation falls, with the same genes.", svg: heritVar },
  ];

  const mech = (() => {
    const steps = [["Psychedelic", "5-HT2A agonist"], ["Brain changes", "networks, plasticity"], ["Experience", "altered self, insight"], ["Support", "preparation, integration"], ["Outcome?", "benefit to be shown"]];
    let inner = text(280, 16, "A proposed pathway (hypotheses, not established facts)", label("fg-ta", "middle", 13));
    steps.forEach(([a, b], i) => {
      const x = 6 + i * 110;
      inner += rect(x, 40, 102, 62, i === 4 ? "fg-fill-b" : "fg-fill-a", 10) + text(x + 51, 64, a, label("fg-t", "middle", 11)) + text(x + 51, 82, b, label("fg-tm", "middle", 9));
      if (i < 4) inner += arrow(x + 103, 71, x + 109, 71, "fg-ink");
    });
    inner += text(280, 134, "Expectancy and setting influence every step; blinding is often broken.", label("fg-tb", "middle", 12));
    return FG.svg(inner, "Five boxes in sequence: a psychedelic acting at the serotonin 2A receptor, brain changes, an altered experience, psychological support and an outcome still to be shown, with a note that expectancy and setting influence every step", { w: 570, h: 150 });
  })();
  const dose = (() => {
    const c = chart({ x: [0, 4], y: [0, 14], pad: { l: 52, r: 16, t: 28, b: 56 } });
    const bars = [[0.4, 5.4, "1 mg", "fg-fill-d"], [1.5, 7.9, "10 mg", "fg-fill-b"], [2.6, 12.0, "25 mg", "fg-fill-c"]];
    return c.wrap(c.axes({ ylabel: "improvement in depression score at week 3", origin: false, yticks: [[4], [8], [12]] }) +
      bars.map(([x, v, n, cls]) => c.rect(x, 0, x + 0.9, v, cls) + c.text(x + 0.45, v + 0.7, String(v), label("fg-t", "middle", 12)) + c.text(x + 0.45, -1.1, n, label("fg-tm", "middle", 11))).join("") +
      c.text(0.1, 13.3, "25 mg vs 1 mg: 6.6 points", label("fg-tb", "start", 11)),
      "A bar chart of improvement in depression score at week three by psilocybin dose in a trial of treatment resistant depression: about five point four for one milligram, seven point nine for ten milligrams and twelve for twenty five milligrams");
  })();
  FIGURES["psychedelic-research-mechanisms-trials-risks"] = [
    { section: "Key ideas", caption: "A proposed pathway from receptor to outcome; each step is still being tested.", svg: mech },
    { section: "Worked examples", caption: "Dose-response in a large trial (approximate values after Goodwin and colleagues, 2022).", svg: dose },
  ];
})();
