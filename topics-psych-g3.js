// Built-in topics (Psychology, graduate, batch 3: clinical science): evidence-based therapies, models of
// psychopathology, clinical trials in psychology.
(() => {
  const { chart, text, line, arrow, circle, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "evidence-based-therapies-protocols-mechanisms",
      subject: "Psychology",
      stage: "Graduate",
      title: "Evidence-Based Therapies: Protocols, Mechanisms and Therapist Effects",
      keywords: ["empirically supported treatments", "evidence based practice in psychology", "exposure and response prevention", "dialectical behavior therapy evidence", "behavioral activation component study", "contingency management", "family based treatment for anorexia", "mechanisms of change in psychotherapy", "transdiagnostic unified protocol", "therapist effects on outcome", "acceptance and commitment therapy evidence", "process based therapy"],
      theoryHeading: "Theory and evidence",
      intro: [
        "The **evidence-based practice** movement asks that psychological treatments be chosen according to the best available research, and not by tradition or the preferences of the clinician. At the graduate level, the questions become more precise: **which** treatments work for **which** problems, **how** they work, and how much of the effect depends on the therapist.",
        "The American Psychological Association's definition of evidence-based practice in psychology (2006) has three parts: the best available research, clinical expertise and the patient's characteristics, culture and preferences. Research evidence is necessary but not sufficient, because the question in a consulting room is about a particular patient.",
        "Evidence for a treatment has several layers: efficacy in controlled trials, effectiveness in routine care, a plausible and tested **mechanism of change** and evidence about who benefits. The strength of the evidence differs greatly across treatments and disorders.",
      ],
      key: [
        "**Empirically supported treatments:** lists of treatments with a defined level of evidence, such as the Division 12 criteria of the 1990s: at least two good group-design studies by different investigators showing superiority to a control or equivalence to an established treatment.",
        "**Protocols and components:** treatments are often manualized packages, and **component (dismantling) studies** test which parts are needed.",
        "**Exposure-based treatments:** prolonged exposure for PTSD and exposure with response prevention (ERP) for obsessive-compulsive disorder, with some of the strongest evidence in the field.",
        "**Mechanisms of change:** variables through which a treatment is hypothesized to work (for example changed beliefs, activation of rewarding behavior or the therapeutic alliance), tested by **mediation** analysis.",
        "**Therapist effects:** differences in outcomes among therapists, usually about $5\\%$ of outcome variance in clinical trials.",
      ],
      theory: [
        "**Treatments that are well supported for specific disorders.** Exposure and response prevention for OCD, exposure-based therapies for PTSD and phobias, cognitive behavioral therapy for panic and social anxiety, behavioral activation and cognitive therapy for depression, family-based treatment for adolescent anorexia, dialectical behavior therapy for suicidal and self-harm behavior in borderline personality disorder, and contingency management for stimulant use all have replicated trial evidence.",
        "**Common versus specific factors.** Many different treatments produce similar average benefits for common problems like depression, which has been interpreted as the effect of shared factors (alliance, expectations, a rationale and a ritual). Yet for some disorders, such as OCD and phobias, specific techniques outperform non-specific supportive therapy. A balanced view is that both matter, and the balance depends on the problem.",
        "**Mechanism evidence is weaker than outcome evidence.** A treatment can be shown to work without knowing why. Testing mechanisms requires that the proposed mediator changes **before** the outcome and that changing it, not just measuring it, affects the outcome. Few trials meet these requirements.",
        "**Transdiagnostic and process-based approaches.** Since many disorders share processes such as avoidance, rumination and emotion dysregulation, protocols like the Unified Protocol target the processes across diagnoses. **Process-based therapy** proposes to choose interventions by the processes that need to change in a given person.",
        "**Dissemination.** Treatments tested under research conditions are not always used in the community, and effects in routine settings are often smaller. Training, supervision, fidelity monitoring and the use of measurement-based care can narrow this gap.",
      ],
      proofs: [
        "**Dismantling cognitive therapy (1996).** Jacobson and colleagues randomized $152$ depressed adults to full cognitive therapy, to behavioral activation alone, or to behavioral activation plus work on automatic thoughts. All three were about equally effective at the end of treatment and at follow-up, which challenged the claim that cognitive change techniques are a necessary ingredient. Dimidjian and colleagues (2006) later found that behavioral activation was as effective as an antidepressant, and more effective than cognitive therapy in a sub-group with severe depression, in a trial of $241$ adults.",
        "**Dialectical behavior therapy (1991).** Linehan randomized $44$ women with borderline personality disorder and recent parasuicidal behavior to DBT or treatment as usual. The DBT group had fewer self-injurious acts and fewer hospital days. Later trials (for example Linehan and colleagues, 2006) found that DBT outperformed experienced community therapists, which controls for the effect of expert therapists. Replication in many settings has supported its effectiveness for self-harm, though effects on core personality traits are less clear.",
        "**Exposure for PTSD (2005, 2013).** Foa and colleagues randomized women with assault-related PTSD to prolonged exposure, exposure combined with cognitive restructuring, or a waiting list. Both active treatments were far better than the waiting list. Watts and colleagues (2013) reviewed the research and found that exposure, cognitive processing therapy and eye movement desensitization and reprocessing (EMDR) were broadly similar in their effects, and that the eye movements in EMDR appear unnecessary for its benefit.",
        "**Contingency management (1994).** Higgins and colleagues gave outpatients dependent on cocaine vouchers that could be exchanged for goods when they provided cocaine-free urine samples, together with counseling. They remained in treatment longer and had more cocaine-free samples than those given counseling alone. Later reviews find that contingency management is among the most effective treatments for stimulant use, although effects often fade when the rewards stop.",
        "**Family-based treatment for anorexia (2010).** Lock and colleagues randomized adolescents with anorexia nervosa to family-based treatment, in which parents take charge of re-feeding, or to individual adolescent-focused therapy. At $12$ months, about half of the family-based group were in full remission against about a quarter of the individual therapy group. It illustrates a treatment that is supported by specific evidence and that changes who delivers the key intervention.",
        "**Mechanisms in cognitive therapy (2007 to 2015).** Reviews by Kazdin (2007) and later authors found that, although cognitive change is often reported to correlate with symptom change, the evidence that it precedes and causes the symptom improvement is limited, because few studies measure the mediator repeatedly and separately from the outcome. Similar changes occur in treatments that do not target cognitions, such as drug treatment. This is why researchers call for designs that test mechanisms specifically.",
        "**Therapist effects (2013).** Baldwin and Imel reviewed studies and estimated that therapists account for about $5\\%$ of the variance in outcomes in clinical trials, and a larger share (roughly $5\\%$ to $9\\%$) in routine care, where therapist variation is not controlled by training and supervision. Ignoring this clustering of patients within therapists inflates the apparent precision of trial results.",
        "**Acceptance and commitment therapy (2015).** A-Tjak and colleagues' meta-analysis found that acceptance and commitment therapy was more effective than waiting list or placebo controls for a range of problems, but found no reliable advantage over established treatments such as CBT. It is a reminder that the label of a newer treatment must be judged by comparisons with the best existing ones.",
      ],
      example: [
        "**Therapist clustering.** A trial treats $145$ patients, with each therapist seeing $10$ patients, and the intraclass correlation is $.05$. The design effect is $1 + (10 - 1)(.05) = 1.45$, so the effective sample size is $145/1.45 = 100$. Ignoring the clustering overstates precision.",
        "**Component study.** If behavioral activation alone produces outcomes equal to a full cognitive package, then the cognitive components are not **necessary** for the benefit in that population.",
        "**Specific versus common.** A patient with OCD benefits more from exposure and response prevention than from supportive talk therapy, whereas for mild depression different therapies often give similar results.",
      ],
      mistakes: [
        "Treating a **list of empirically supported treatments** as fixed. It changes as evidence accumulates, and absence from the list may mean untested and not ineffective.",
        "Assuming that a **mechanism** is established because it correlates with improvement.",
        "Concluding from the **dodo bird verdict** that technique does not matter for any disorder.",
        "Ignoring **therapist effects** in analysis and in interpretation.",
        "Equating **evidence-based** with the use of manuals alone. Clinical judgment and the patient's preferences are part of the definition.",
      ],
      formulas: [
        "design effect $= 1 + (m - 1)\\,\\text{ICC}$, where $m$ is the cluster size; effective $N = N / \\text{DE}$",
        "evidence-based practice $=$ best research $+$ clinical expertise $+$ patient characteristics and preferences",
        "mediation: treatment $\\to$ mechanism $\\to$ outcome (mechanism must change first)",
        "component study: compare full package with versions that omit a component",
      ],
      deep: {
        intro: [
          "**Moderators and personalization.** Treatment effects differ across people, and researchers look for **moderators** such as severity, comorbidity or personality that predict who benefits from which treatment. Prediction models so far give modest improvements and need replication.",
          "**Measurement-based care.** Routine monitoring of symptoms and feedback to therapists reduces deterioration in patients who are not progressing in some studies, though the effects vary.",
          "**Culture and adaptation.** Treatments developed in one cultural setting may need adaptation. Meta-analyses suggest that culturally adapted treatments are more effective than unadapted ones, but trials are often small and differ in what is changed.",
        ],
        key: [
          "**Moderator:** a variable that changes the size of a treatment effect.",
          "**Measurement-based care:** using regular outcome measures to guide treatment.",
          "**Cultural adaptation:** modifying language, content or delivery of a treatment to fit a cultural group.",
        ],
        example: [
          "**Moderator.** A treatment works better for severe than for mild depression.",
          "**Measurement-based care.** A weekly questionnaire shows no progress after four sessions, prompting a change of plan.",
          "**Adaptation.** A program delivered in the community language with examples from local life.",
        ],
        mistakes: [
          "Claiming personalization from a prediction model that has not been tested in new data.",
          "Collecting outcome measures without using them in treatment.",
          "Assuming adaptation always helps without testing it.",
        ],
        formulas: [
          "treatment effect varies with moderator: effect $= \\beta_0 + \\beta_1 \\times \\text{moderator}$",
          "feedback on lack of progress $\\to$ adjust treatment",
          "adapted versus unadapted: compare directly",
        ],
      },
      quiz: [
        mc("Basics", "The APA definition of evidence-based practice in psychology combines research evidence, clinical expertise and", "patient characteristics and preferences", ["insurance rules", "therapist age", "textbook order"], "Three parts."),
        mc("Basics", "Exposure with response prevention is a leading treatment for", "obsessive-compulsive disorder", ["schizophrenia", "dementia", "autism"], "Strong evidence."),
        mc("Key ideas", "A dismantling (component) study tests", "which parts of a treatment package are necessary", ["who the therapist is", "the cost", "the diagnosis"], "Compares the full package and versions without a component."),
        mc("Key ideas", "A mechanism of change is tested by", "mediation analysis", ["reliability alone", "age", "random sampling"], "Treatment to mediator to outcome."),
        mc("Worked examples", "A trial has $145$ patients, $10$ per therapist and ICC $.05$. The effective sample size is about", "100", ["145", "50", "10"], "$145/1.45$."),
        mc("Worked examples", "The design effect for clusters of $10$ with ICC $.05$ is", "1.45", ["0.5", "5", "1.0"], "$1 + 9(.05)$."),
        mc("Worked examples", "If behavioral activation alone equals the full cognitive package, the cognitive components are", "not necessary for the benefit in that population", ["always necessary", "harmful", "untestable"], "Jacobson's dismantling study.", true),
        mc("Theory and evidence", "Jacobson and colleagues' dismantling study found behavioral activation alone", "about as effective as full cognitive therapy", ["much less effective", "harmful", "untested"], "1996."),
        mc("Theory and evidence", "In Lock and colleagues' trial, full remission at $12$ months was about", "49% for family-based treatment against 23% for individual therapy", ["5% versus 5%", "90% versus 10%", "equal"], "Parents lead re-feeding."),
        mc("Theory and evidence", "Baldwin and Imel estimated therapist effects at about", "5% of outcome variance in trials", ["50%", "0%", "90%"], "Not zero."),
        mc("Common mistakes", "Evidence that cognitive change correlates with improvement", "does not show it causes the improvement", ["proves the mechanism", "is irrelevant", "is conclusive"], "Timing and manipulation are needed."),
        mc("Common mistakes", "The dodo bird verdict means technique never matters", "false: some techniques are specifically better for some disorders", ["true", "true for OCD", "proven"], "E.g., exposure for OCD."),
        mc("Common mistakes", "Ignoring therapist clustering in a trial analysis", "overstates the precision of results", ["improves precision", "has no effect", "is required"], "Patients within therapists are correlated.", true),
        mc("Quick reference", "Rewarding drug-free urine samples with vouchers is", "contingency management", ["motivational interviewing", "exposure", "EMDR"], "Higgins."),
        mc("Quick reference", "DBT was developed mainly for", "borderline personality disorder with self-harm", ["phobias", "ADHD", "dementia"], "Linehan."),
      ],
    },
    {
      id: "models-of-psychopathology-frameworks",
      subject: "Psychology",
      stage: "Graduate",
      title: "Models of Psychopathology: Biopsychosocial, Network, HiTOP and RDoC",
      keywords: ["models of psychopathology", "engel and the biopsychosocial framework", "network theory of psychopathology", "research domain criteria rdoc", "harmful dysfunction analysis", "equifinality and multifinality", "differential susceptibility", "symptom heterogeneity in depression", "genetic overlap across psychiatric disorders", "developmental psychopathology", "latent disease model versus causal systems"],
      theoryHeading: "Theory and evidence",
      intro: [
        "A **model of psychopathology** is a theory of what mental disorders are and how they arise. The model determines what is measured, what counts as a symptom, what is treated and what research is funded, so debates about models are practical as well as philosophical.",
        "Older models mostly competed to name a single cause: biological, psychodynamic, behavioral or cognitive. Current work tends toward **integrative** and **dimensional** frameworks, in which many risk factors interact over development and in which disorders overlap and lie on continua.",
        "The newest proposals question the idea that a disorder is a **latent disease entity** that causes its symptoms and instead treat symptoms as parts of causal systems, or as points on broad dimensions that cross diagnoses.",
      ],
      key: [
        "**Biopsychosocial model (Engel, 1977):** disorders result from interacting biological, psychological and social factors, so no single level of explanation is sufficient.",
        "**Diathesis-stress and differential susceptibility:** vulnerability interacts with stress. Differential susceptibility adds that some individuals are more affected by environments for **better and worse**.",
        "**Developmental psychopathology:** emphasizes **equifinality** (different pathways lead to the same outcome) and **multifinality** (the same risk leads to different outcomes) over the lifespan.",
        "**Network model:** symptoms are not signs of a latent disease but are nodes that cause one another (for example insomnia $\\to$ fatigue $\\to$ poor concentration), and a disorder is a self-sustaining network state.",
        "**Dimensional frameworks:** **HiTOP** organizes symptoms into spectra, and the NIMH's **Research Domain Criteria (RDoC)** organize research by functional domains (such as negative valence systems and cognitive systems) studied across levels from genes to behavior.",
      ],
      theory: [
        "**The latent disease assumption.** In medicine, a disease such as a bacterial infection causes the symptoms, and treating the disease removes them. If disorders were like that, symptoms would be interchangeable indicators of one underlying cause. Psychiatric symptoms are often causally connected to one another and respond to the environment, so the latent disease picture may not fit.",
        "**Symptom heterogeneity.** Diagnostic criteria allow many different combinations of symptoms to count as the same disorder. Two people with the same diagnosis can share few symptoms, and treatment studies that average across them may hide differences.",
        "**Dimensions and transdiagnostic factors.** Large studies show that disorders correlate and that symptoms form broad spectra, such as internalizing and externalizing, and possibly a general factor of psychopathology. This supports treating risk and treatment targets as shared across diagnoses.",
        "**Defining disorder.** Wakefield's **harmful dysfunction** analysis says a condition is a disorder only when it both causes harm by social standards and results from the failure of a mental mechanism to perform its evolved function. The idea tries to separate disorder from normal distress, but identifying evolved functions is difficult.",
        "**Gene-environment processes.** Genetic risk is spread across thousands of variants of small effect, is shared across disorders and acts through environments. Early adversity is a non-specific risk factor that raises the risk of many different problems.",
      ],
      proofs: [
        "**Biopsychosocial model (1977).** Engel argued in *Science* that the biomedical model was inadequate for medicine and psychiatry because it left no room for the social and psychological aspects of illness. The model has been very influential as a framework, although critics say it is hard to test because it can accommodate any finding, and it does not say how the levels interact.",
        "**Heterogeneity of depression (2015).** Fried and Nesse examined the symptoms of $3{,}703$ outpatients with depression in the STAR*D study and found over a thousand different symptom profiles, with many profiles found in only a single patient. Considering the nine criteria, there are $227$ ways to meet the DSM threshold when the criteria are combined as described below. Two people can both have major depression and share only one symptom.",
        "**Network analysis (2010 to 2017).** Cramer and colleagues proposed that comorbidity arises because symptoms of different disorders are directly connected, and Borsboom and Cramer (2013) developed the network approach. Network analyses of symptom data identify symptoms that are highly connected, which might be targets for intervention. Forbes, Wright, Markon and Krueger (2017) found that network structures estimated in different samples of the same disorders were not very stable, and Borsboom and colleagues replied that the methods can be made more robust. The practical value of networks for treatment decisions is still unproven.",
        "**Dimensional structure (1999 to 2017).** Krueger (1999) found that common disorders in a national survey were explained by two correlated factors, internalizing and externalizing. Caspi and colleagues (2014) and Lahey and colleagues (2012) found a general factor in addition to the specific ones. The HiTOP consortium (Kotov and colleagues, 2017) assembled this evidence in a hierarchical model. Whether the general factor reflects a common cause, a measurement artifact or the way that symptoms overlap in the questions remains debated.",
        "**Shared genetic risk (2013).** The Cross-Disorder Group of the Psychiatric Genomics Consortium analyzed common genetic variants in several disorders and found substantial genetic correlations, for example about $.68$ between schizophrenia and bipolar disorder and about $.43$ between schizophrenia and major depression. The finding supports models in which genetic risk is partly shared across diagnoses and challenges the idea that each disorder has distinct genetics.",
        "**RDoC (2010 onward).** Insel and colleagues at the National Institute of Mental Health launched RDoC because diagnostic categories had not been matched to biology. It organizes research by dimensions of functioning, such as negative valence systems and cognitive systems, and by units of analysis from genes to behavior. Supporters value the freedom to study mechanisms across diagnoses, and critics say it has produced little clinical benefit so far and gives less weight to social and developmental context.",
        "**Differential susceptibility (2009).** Belsky and Pluess proposed that some people are more sensitive to both adverse and supportive environments, so that they do worse in bad environments and better than others in good ones, which is the pattern described by the \"orchid and dandelion\" metaphor. Evidence includes reanalyses of studies of child temperament and parenting, but statistical tests of the pattern are demanding and results vary, so it is a promising but unsettled hypothesis.",
        "**Developmental pathways (1990s onward).** Cicchetti and others in developmental psychopathology described equifinality and multifinality. For instance, childhood maltreatment is associated with elevated risk for many different disorders (multifinality), and depression can follow from different mixes of genetic risk, loss, and cognitive style (equifinality). Prospective studies show that early risk factors are non-specific, which is why prevention often targets general risk and resilience.",
      ],
      example: [
        "**Ways to meet the criteria.** Major depression needs at least $5$ of $9$ symptoms including low mood or anhedonia. The number of combinations of $5$ to $9$ symptoms is $\\binom{9}{5} + \\binom{9}{6} + \\binom{9}{7} + \\binom{9}{8} + \\binom{9}{9} = 126 + 84 + 36 + 9 + 1 = 256$. Those lacking both of the two required symptoms are $\\binom{7}{5} + \\binom{7}{6} + \\binom{7}{7} = 21 + 7 + 1 = 29$. So there are $256 - 29 = 227$ distinct combinations.",
        "**Little overlap.** One patient has symptoms $\\{1, 3, 4, 5, 6\\}$ and another $\\{1, 2, 7, 8, 9\\}$. Both qualify but share only symptom $1$.",
        "**Network centrality.** In a symptom network with links sleep-fatigue, fatigue-concentration, fatigue-low mood, low mood-worthlessness and concentration-worthlessness, fatigue has $3$ links and the others have $1$ or $2$, so fatigue is the most connected node.",
      ],
      mistakes: [
        "Assuming that a **diagnosis** is a single cause that produces a set of interchangeable symptoms.",
        "Treating **network centrality** as proof that treating a central symptom will help. That is a hypothesis.",
        "Treating the **general factor** of psychopathology as a proven common cause.",
        "Treating **RDoC** as a replacement for diagnosis in clinical practice. It is a research framework.",
        "Using **\"biopsychosocial\"** as a catch-all without specifying how the levels interact.",
      ],
      formulas: [
        "number of ways to choose $k$ of $n$ symptoms: $\\binom{n}{k} = \\dfrac{n!}{k!\\,(n-k)!}$",
        "combinations for MDD criteria: $\\sum_{k=5}^{9}\\binom{9}{k} - \\sum_{k=5}^{7}\\binom{7}{k} = 256 - 29 = 227$",
        "network: symptom $A \\leftrightarrow$ symptom $B$ (edge) rather than disease $\\to$ symptoms",
        "equifinality: many paths $\\to$ one outcome; multifinality: one risk $\\to$ many outcomes",
      ],
      deep: {
        intro: [
          "**Resilience.** Many people exposed to serious adversity do not develop a disorder. Resilience research studies the protective factors, such as supportive relationships, and the processes by which they work.",
          "**Epigenetics.** Experiences can change gene regulation, for instance through DNA methylation, and may link early stress to later risk. Most human findings are from small samples and tissues such as blood, so the evidence is preliminary.",
          "**Cultural variation.** The expression and the framing of distress vary across cultures, and culture shapes which experiences are regarded as disorders. This is one reason why no single model suits every setting.",
        ],
        key: [
          "**Resilience:** positive adaptation despite adversity.",
          "**Epigenetic change:** a change in gene expression without a change in the DNA sequence.",
          "**Cultural concepts of distress:** culturally specific ways of experiencing and explaining distress.",
        ],
        example: [
          "**Resilience.** A child in a chaotic household who has a stable relationship with a teacher does well.",
          "**Epigenetics.** Early stress is associated with differences in methylation of a stress-related gene, with unclear significance.",
          "**Culture.** A person describes distress through bodily complaints in line with local ways of talking about it.",
        ],
        mistakes: [
          "Treating epigenetic findings as proof that early stress causes a disorder.",
          "Ignoring protective factors when studying risk.",
          "Using a model developed in one culture as universal without testing.",
        ],
        formulas: [
          "outcome $=$ risk $+$ protection $+$ their interaction over time",
          "epigenetic markers $\\neq$ established causal mechanisms (so far)",
          "culture $\\to$ expression and interpretation of distress",
        ],
      },
      quiz: [
        mc("Basics", "Engel's biopsychosocial model says disorders involve", "biological, psychological and social factors", ["only biology", "only the mind", "only the environment"], "1977."),
        mc("Basics", "In the network model, symptoms are", "causally connected to each other", ["independent signs of one disease", "unrelated", "all identical"], "Nodes in a network."),
        mc("Key ideas", "Equifinality means", "different pathways can lead to the same outcome", ["one risk leads to many outcomes", "no pathways", "one pathway only"], "Versus multifinality."),
        mc("Key ideas", "RDoC organizes research by", "functional domains across levels from genes to behavior", ["DSM categories", "insurance codes", "age groups"], "NIMH framework."),
        mc("Worked examples", "The number of ways to meet the major depression criteria (5 of 9, including mood or anhedonia) is", "227", ["256", "126", "29"], "$256 - 29$."),
        mc("Worked examples", "How many combinations of $5$ to $9$ of $9$ symptoms are there?", "256", ["227", "126", "512"], "$126+84+36+9+1$."),
        mc("Worked examples", "Two patients with symptoms $\\{1,3,4,5,6\\}$ and $\\{1,2,7,8,9\\}$ share", "only one symptom", ["four symptoms", "all symptoms", "no symptoms"], "Both qualify.", true),
        mc("Theory and evidence", "Fried and Nesse found among STAR*D patients", "over a thousand different symptom profiles", ["one profile", "ten profiles", "no variation"], "Heterogeneity."),
        mc("Theory and evidence", "The Cross-Disorder Group found genetic correlation between schizophrenia and bipolar disorder of about", ".68", ["0", ".05", "1.0"], "Shared genetic risk."),
        mc("Theory and evidence", "Forbes and colleagues found that estimated symptom networks were", "not very stable across samples", ["perfectly stable", "identical", "unmeasurable"], "Contested by Borsboom and colleagues.", true),
        mc("Common mistakes", "A diagnosis is a single cause producing interchangeable symptoms", "is an assumption that often fits poorly", ["is proven", "is always true", "is the network model"], "Latent disease view."),
        mc("Common mistakes", "A highly central symptom in a network", "is a hypothesis for treatment, not a proven target", ["must be treated first", "is the cause", "is a gene"], "Needs testing."),
        mc("Common mistakes", "RDoC is", "a research framework, not a clinical diagnostic system", ["a replacement for diagnosis in practice", "a treatment", "an insurance code"], "NIMH.", true),
        mc("Quick reference", "Wakefield's analysis requires a disorder to involve harm and", "a failure of a mental mechanism to perform its function", ["a rare gene", "a high cost", "a medication"], "Harmful dysfunction."),
        mc("Quick reference", "Some people being more affected by both good and bad environments is called", "differential susceptibility", ["equifinality", "attrition", "mediation"], "Belsky and Pluess."),
      ],
    },
    {
      id: "clinical-trials-psychology-design-bias",
      subject: "Psychology",
      stage: "Graduate",
      title: "Clinical Trials in Psychology: Design, Analysis and Sources of Bias",
      keywords: ["clinical trials in psychotherapy research", "consort flow and intention to treat", "trial registration and outcome switching", "researcher allegiance effect", "reliable change index", "clinically significant change", "noninferiority trials", "sequential multiple assignment randomized trial", "pragmatic versus explanatory trials", "attrition and missing data in trials", "mediation and moderation in trials"],
      theoryHeading: "Theory and evidence",
      intro: [
        "A **clinical trial** tests a treatment on people under planned conditions. Psychological treatments raise difficulties that drug trials do not, because the therapist cannot be blinded, the treatment is delivered by humans of varying skill, and the outcomes are often self-reported symptoms.",
        "Graduate-level understanding of trials means knowing not only the basic logic of randomization but also how **design decisions**, the **analysis plan**, **missing data**, **reporting** and **researcher incentives** affect the conclusions that a trial can support.",
        "Over the past two decades the field has introduced registration, reporting standards and more rigorous analysis, and meta-research has shown how much results depended on practices that are now being corrected.",
      ],
      key: [
        "**Explanatory versus pragmatic trials:** explanatory trials test efficacy under ideal conditions with narrow samples, and pragmatic trials test effectiveness in routine settings with broad samples and flexible delivery.",
        "**Intention-to-treat (ITT) analysis:** analyze everyone as randomized, whether or not they completed treatment, so that randomization is preserved. **Per-protocol** analysis includes only completers and can bias the comparison.",
        "**Registration and outcome switching:** registering the primary outcome and analysis before the trial starts guards against changing outcomes after seeing the data.",
        "**Clinical significance:** a statistically significant effect may be small. Measures include **response** and **remission** rates, the **reliable change index** and cutoffs between clinical and normal ranges.",
        "**Designs for specific questions:** **noninferiority** trials ask whether a new treatment is not worse than a standard by more than a set margin, and **SMART** designs randomize patients at several decision points to study adaptive strategies.",
      ],
      theory: [
        "**Blinding in psychotherapy trials.** Patients and therapists know the treatment, so patient expectations and therapist enthusiasm can influence outcomes. Outcome assessors can be blinded, and active comparison conditions that are matched for credibility, time and attention help to separate specific from nonspecific effects.",
        "**Missing data.** Participants drop out for reasons often related to the outcome. Methods such as last observation carried forward are biased, while mixed-effects models and multiple imputation are valid under stated assumptions about why data are missing. Sensitivity analyses test the assumptions.",
        "**Sample size and power.** Trials are often underpowered, especially for comparisons with active treatments, where the expected differences are small. A power calculation should include expected dropout and the clustering of patients within therapists.",
        "**Choosing comparison conditions.** A waitlist control makes a treatment look best, an attention placebo helps to isolate specific effects and a comparison with another credible treatment tests relative merit. The conclusion depends on the comparison, so results from different comparators should not be pooled uncritically.",
        "**Mediators and moderators.** A **moderator** (who benefits) is measured before treatment and a **mediator** (how it works) changes during treatment. Testing mediators needs measurement at several time points and a design in which the mediator can precede the outcome.",
      ],
      proofs: [
        "**Registration and results (2015).** Kaplan and Irvin examined large trials funded by the U.S. National Heart, Lung, and Blood Institute that tested drugs or dietary supplements for cardiovascular disease. Before the year $2000$, when registration of trial outcomes became required, $17$ of $30$ trials ($57\\%$) reported a significant benefit, but after registration only $2$ of $25$ ($8\\%$) did. The change is attributed to the fact that researchers could no longer shift the main outcome after seeing the results. The study was in medicine, but it motivated registration in psychology as well.",
        "**Outcome switching (2004).** Chan and colleagues compared the protocols of trials approved by Danish ethics committees with the published reports. They found that in about $62\\%$ of trials at least one primary outcome had been changed, introduced or left out, and that statistically significant outcomes were more likely to be reported fully. This showed that the published report may not reflect the planned test.",
        "**Researcher allegiance (1999, 2013).** Luborsky and colleagues found that investigators' allegiance to a treatment predicted which treatment did better in comparative trials, and that this could account for much of the difference between treatments. Munder and colleagues (2013) found an association of moderate size, about $.35$, in a meta-analysis of meta-analyses. Allegiance can influence the design, the quality of delivery and the choice of outcomes, so independent replication and blinding are important.",
        "**Publication bias and effect size (2015).** Driessen and colleagues compared published trials of psychotherapy for depression funded by the U.S. National Institutes of Health with the trials that had not been published. About a quarter had not been published, and including them reduced the average effect size from about $0.5$ to about $0.4$. The treatments remained effective, but the apparent effect had been somewhat inflated.",
        "**Reliable and clinically significant change (1991).** Jacobson and Truax proposed that change in an individual should be judged using the reliable change index, which compares change with the measurement error of the instrument, and that clinically significant change means moving from the dysfunctional range to the functional range. This moves the focus from group averages to individual patients.",
        "**A large comparative trial (2004).** The Treatment for Adolescents with Depression Study randomized $439$ adolescents to fluoxetine, cognitive behavioral therapy, the two combined or placebo. After $12$ weeks the response rates were about $71\\%$ for the combination, $61\\%$ for fluoxetine, $43\\%$ for CBT and $35\\%$ for placebo. It was a large multi-site effectiveness trial with a placebo control, and it showed that the comparison between active treatments depends on the outcome and time frame, since CBT's relative performance improved later in the study.",
        "**Long-term results of a landmark trial (1999, 2007).** The Multimodal Treatment Study of ADHD found that carefully managed medication, alone or with behavioral treatment, was superior to behavioral treatment alone and to usual community care at $14$ months. At three years the differences between groups had largely faded (Jensen and colleagues, 2007), which shows that early differences may not persist and that long follow-up is important.",
      ],
      example: [
        "**ITT versus per-protocol.** In a trial, $100$ patients are randomized to treatment and $100$ to control. In the treatment arm, $20$ drop out, and $56$ of the $80$ completers ($70\\%$) improve. In the control arm, $40$ of $100$ ($40\\%$) improve. A per-protocol analysis compares $70\\%$ with $40\\%$, but ITT counting dropouts as non-improved compares $56\\%$ with $40\\%$. The difference is $.16$, so the number needed to treat is $\\dfrac{1}{.16} \\approx 6.25$, about $7$.",
        "**Reliable change.** A scale has $SD = 10$ and reliability $.80$, so $SEM = 10\\sqrt{1 - .80} \\approx 4.47$ and the standard error of a difference is $\\sqrt{2} \\times 4.47 \\approx 6.32$. A change must be at least $1.96 \\times 6.32 \\approx 12.4$ points to be reliable at the $95\\%$ level.",
        "**Sample size with dropout.** If $64$ completers per group are needed to detect $d = 0.5$ with power $.80$ and $20\\%$ are expected to drop out, one must recruit $\\dfrac{64}{.80} = 80$ per group.",
      ],
      mistakes: [
        "Analyzing **only completers** and presenting the result as the effect of treatment.",
        "Treating **last observation carried forward** as a neutral way to handle dropout.",
        "Concluding from a **significant** difference that the effect is clinically **meaningful**.",
        "Pooling trials with **different comparison conditions** without noting that effect sizes are not comparable.",
        "Forgetting to **register** the primary outcome and analysis plan.",
      ],
      formulas: [
        "$RCI = \\dfrac{x_2 - x_1}{S_{\\text{diff}}}$, with $S_{\\text{diff}} = \\sqrt{2}\\, SEM$ and $SEM = SD\\sqrt{1 - r_{xx}}$",
        "$\\text{NNT} = \\dfrac{1}{\\text{difference in response rates}}$",
        "recruited $n$ $=$ required completers $/$ $(1 - \\text{dropout rate})$",
        "noninferiority: new treatment is acceptable if the upper bound of the confidence interval of its disadvantage is below the margin $\\Delta$",
      ],
      deep: {
        intro: [
          "**Cluster and stepped-wedge designs.** When treatment is given to groups, such as schools or clinics, whole clusters are randomized, which needs larger samples because individuals within clusters are alike. In a stepped-wedge design all clusters eventually receive the treatment, in a random order.",
          "**CONSORT.** The Consolidated Standards of Reporting Trials ask authors to report a flow diagram of participants (enrolled, randomized, analyzed and lost) and the main design features, so that readers can judge the risk of bias.",
          "**Adaptive strategies.** SMART designs randomize patients at decision points, for example to switch or augment treatment for non-responders, to compare whole sequences of treatment, which matches how care actually proceeds.",
        ],
        key: [
          "**Stepped wedge:** clusters cross over from control to treatment at randomly assigned times.",
          "**CONSORT flow diagram:** shows participants at each stage from enrollment to analysis.",
          "**SMART:** a design that randomizes at several decision points to build adaptive treatment strategies.",
        ],
        example: [
          "**Stepped wedge.** Twelve clinics start the program in a random order over six months.",
          "**CONSORT.** A diagram shows $300$ assessed, $60$ excluded, $240$ randomized and $210$ analyzed.",
          "**SMART.** Non-responders after four weeks are randomized to a switch or to an added treatment.",
        ],
        mistakes: [
          "Analyzing cluster-randomized data as if individuals were independent.",
          "Reporting results without showing how many participants were lost.",
          "Evaluating an adaptive strategy by comparing single treatments only.",
        ],
        formulas: [
          "cluster trials: effective $N = N / (1 + (m-1)\\,\\text{ICC})$",
          "reported participants: assessed $\\to$ randomized $\\to$ allocated $\\to$ followed $\\to$ analyzed",
          "SMART: randomization at each decision point",
        ],
      },
      quiz: [
        mc("Basics", "In an intention-to-treat analysis, participants are analyzed", "as randomized, whether or not they completed treatment", ["only if they completed", "by their preference", "after exclusions"], "Preserves randomization."),
        mc("Basics", "A pragmatic trial emphasizes", "effectiveness in routine settings", ["ideal conditions only", "small samples", "a single outcome"], "Versus explanatory."),
        mc("Key ideas", "Registering the primary outcome before a trial begins helps prevent", "outcome switching", ["dropout", "blinding", "randomization"], "Chan and colleagues."),
        mc("Key ideas", "A noninferiority trial asks whether a new treatment is", "not worse than the standard by more than a set margin", ["better than placebo", "cheaper", "faster"], "A margin $\\Delta$."),
        mc("Worked examples", "$56$ of $100$ randomized improve in treatment against $40$ of $100$ in control, so the number needed to treat is about", "7", ["16", "2", "100"], "$1/.16 = 6.25$."),
        mc("Worked examples", "$64$ completers per group are needed and $20\\%$ drop out, so recruit", "80 per group", ["64 per group", "51 per group", "128 per group"], "$64/.80$."),
        mc("Worked examples", "A scale with $SD = 10$ and reliability $.80$ has an SEM of about", "4.5", ["10", "2", "8"], "$10\\sqrt{.2}$.", true),
        mc("Theory and evidence", "Kaplan and Irvin found that after trial registration the share of trials reporting significant benefit fell from", "57% to 8%", ["8% to 57%", "100% to 0%", "50% to 50%"], "In NHLBI trials."),
        mc("Theory and evidence", "In the TADS trial, response after $12$ weeks was highest for", "the combination of fluoxetine and CBT", ["placebo", "CBT alone", "fluoxetine alone"], "About 71%."),
        mc("Theory and evidence", "In the MTA study of ADHD, differences between treatment groups at three years were", "largely faded", ["larger", "reversed", "unchanged"], "Early advantages did not all persist.", true),
        mc("Common mistakes", "Analyzing only completers", "can bias the comparison", ["preserves randomization", "is the preferred analysis", "removes all bias"], "Dropout differs by group."),
        mc("Common mistakes", "A statistically significant effect is", "not necessarily clinically meaningful", ["always meaningful", "always large", "always replicated"], "Check effect size."),
        mc("Common mistakes", "Researcher allegiance to a treatment", "is associated with larger effects for that treatment", ["has no effect", "reduces effects", "is impossible"], "About .35 in a meta-analysis.", true),
        mc("Quick reference", "The reliable change index compares individual change with", "the standard error of a difference", ["the group mean", "the sample size", "the placebo response"], "Jacobson and Truax."),
        mc("Quick reference", "A design in which all clusters eventually get the treatment in random order is", "stepped wedge", ["SMART", "per-protocol", "waitlist only"], "Cluster design."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const ebpp = (() => {
    return FG.svg(
      text(280, 16, "Evidence-based practice in psychology", label("fg-ta", "middle", 14)) +
      circle(210, 106, 70, "fg-fill-a") + circle(350, 106, 70, "fg-fill-b") + circle(280, 166, 70, "fg-fill-c") +
      text(172, 84, "Best available", label("fg-t", "middle", 11)) + text(172, 98, "research", label("fg-t", "middle", 11)) +
      text(388, 84, "Clinical", label("fg-t", "middle", 11)) + text(388, 98, "expertise", label("fg-t", "middle", 11)) +
      text(280, 254, "Patient characteristics, culture and preferences", label("fg-t", "middle", 11)) +
      text(280, 134, "the decision", label("fg-tb", "middle", 12)),
      "Three overlapping circles labeled best available research, clinical expertise, and patient characteristics, culture and preferences, with the decision in the overlap", { w: 560, h: 266 });
  })();
  const tads = (() => {
    const c = chart({ x: [0, 5], y: [0, 85], pad: { l: 52, r: 16, t: 28, b: 56 } });
    const bars = [[0.2, 71, "combination", "fg-fill-c"], [1.2, 61, "fluoxetine", "fg-fill-a"], [2.2, 43, "CBT alone", "fg-fill-b"], [3.2, 35, "placebo", "fg-fill-d"]];
    return c.wrap(c.axes({ ylabel: "response after 12 weeks (%)", origin: false, yticks: [[20], [40], [60], [80]] }) +
      bars.map(([x, v, name, cls]) => c.rect(x, 0, x + 0.8, v, cls) + c.text(x + 0.4, v + 4, v + "%", label("fg-t", "middle", 12)) + c.text(x + 0.4, -6, name, label("fg-tm", "middle", 10))).join(""),
      "A bar chart of response rates in the Treatment for Adolescents with Depression Study: seventy one percent for combined treatment, sixty one for fluoxetine, forty three for cognitive behavioral therapy alone and thirty five for placebo");
  })();
  FIGURES["evidence-based-therapies-protocols-mechanisms"] = [
    { section: "Key ideas", caption: "Evidence-based practice combines research, expertise and the patient's characteristics and preferences.", svg: ebpp },
    { section: "Worked examples", caption: "TADS (2004): 12-week response rates for adolescents with depression (approximate).", svg: tads },
  ];

  const network = (() => {
    const nodes = { sleep: [90, 225], fatigue: [220, 165], conc: [350, 225], mood: [220, 65], worth: [350, 65] };
    const edges = [["sleep", "fatigue"], ["fatigue", "conc"], ["fatigue", "mood"], ["mood", "worth"], ["conc", "worth"]];
    const names = { sleep: "sleep problems", fatigue: "fatigue", conc: "poor concentration", mood: "low mood", worth: "worthlessness" };
    let inner = text(280, 16, "A symptom network: symptoms influence one another", label("fg-ta", "middle", 13));
    edges.forEach(([a, b]) => { inner += line(nodes[a][0], nodes[a][1] + 12, nodes[b][0], nodes[b][1] + 12, "fg-ink"); });
    Object.entries(nodes).forEach(([k, [x, y]]) => { inner += circle(x, y + 12, 36, k === "fatigue" ? "fg-fill-b" : "fg-fill-a") + text(x, y + 10, names[k].split(" ")[0], label("fg-t", "middle", 9)) + text(x, y + 22, names[k].split(" ").slice(1).join(" "), label("fg-t", "middle", 9)); });
    inner += text(430, 175, "fatigue has the most links", label("fg-tb", "start", 11)) + text(430, 193, "(3 of 5 edges)", label("fg-tm", "start", 10));
    return FG.svg(inner, "A network of five symptoms: sleep problems, fatigue, poor concentration, low mood and worthlessness, linked by five edges, with fatigue the most connected", { w: 600, h: 288 });
  })();
  const combos = (() => {
    const c = chart({ x: [0, 6], y: [0, 120], pad: { l: 52, r: 16, t: 28, b: 56 } });
    const bars = [[0.3, 105, "5 symptoms"], [1.3, 77, "6"], [2.3, 35, "7"], [3.3, 9, "8"], [4.3, 1, "9"]];
    return c.wrap(c.axes({ ylabel: "ways to meet the criteria", origin: false, yticks: [[25], [50], [75], [100]] }) +
      bars.map(([x, v, name]) => c.rect(x, 0, x + 0.8, v, "fg-fill-a") + c.text(x + 0.4, v + 6, String(v), label("fg-t", "middle", 12)) + c.text(x + 0.4, -8, name, label("fg-tm", "middle", 10))).join("") +
      c.text(5.9, 105, "total = 227", label("fg-tb", "end", 12)) + c.text(5.9, 92, "different combinations", label("fg-tm", "end", 10)),
      "A bar chart of the number of symptom combinations that meet major depression criteria by how many symptoms are present: one hundred five with five symptoms, seventy seven with six, thirty five with seven, nine with eight and one with nine, a total of two hundred twenty seven");
  })();
  FIGURES["models-of-psychopathology-frameworks"] = [
    { section: "Key ideas", caption: "In the network view, a disorder is a connected system of symptoms, not one hidden cause.", svg: network },
    { section: "Worked examples", caption: "Two hundred twenty-seven different symptom combinations can all receive the same diagnosis.", svg: combos },
  ];

  const consort = (() => {
    const box = (x, y, w, h, t, d, cls) => rect(x, y, w, h, cls, 8) + text(x + w / 2, y + 20, t, label("fg-t", "middle", 11)) + text(x + w / 2, y + 35, d, label("fg-tm", "middle", 10));
    return FG.svg(
      text(280, 16, "A CONSORT-style participant flow", label("fg-ta", "middle", 14)) +
      box(190, 28, 180, 44, "Assessed", "300 people", "fg-fill-d") + arrow(280, 72, 280, 90, "fg-ink") +
      box(190, 90, 180, 44, "Randomized", "240 (60 excluded)", "fg-fill-a") + arrow(250, 134, 150, 156, "fg-ink") + arrow(310, 134, 410, 156, "fg-ink") +
      box(60, 156, 180, 44, "Treatment arm", "120 randomized", "fg-fill-b") + box(320, 156, 180, 44, "Control arm", "120 randomized", "fg-fill-b") +
      arrow(150, 200, 150, 218, "fg-ink") + arrow(410, 200, 410, 218, "fg-ink") +
      box(60, 218, 180, 44, "Analyzed (ITT)", "all 120, dropouts handled", "fg-fill-c") + box(320, 218, 180, 44, "Analyzed (ITT)", "all 120", "fg-fill-c"),
      "A flow diagram of a trial: 300 assessed, 240 randomized after 60 are excluded, 120 allocated to each arm, and all 120 in each arm analyzed by intention to treat", { w: 560, h: 276 });
  })();
  const registration = (() => {
    const c = chart({ x: [0, 3], y: [0, 70], pad: { l: 52, r: 16, t: 28, b: 56 } });
    return c.wrap(c.axes({ ylabel: "trials reporting a significant benefit (%)", origin: false, yticks: [[20], [40], [60]] }) + c.rect(0.4, 0, 1.2, 57, "fg-fill-b") + c.rect(1.6, 0, 2.4, 8, "fg-fill-a") +
      c.text(0.8, 62, "57%", label("fg-t", "middle", 13)) + c.text(2.0, 13, "8%", label("fg-t", "middle", 13)) +
      c.text(0.8, -7, "before 2000", label("fg-tm", "middle", 10)) + c.text(2.0, -7, "after registration", label("fg-tm", "middle", 10)),
      "A bar chart from Kaplan and Irvin: fifty seven percent of large heart trials reported a significant benefit before the year two thousand, and eight percent after trial registration was required");
  })();
  FIGURES["clinical-trials-psychology-design-bias"] = [
    { section: "Key ideas", caption: "Participant flow: every randomized person is accounted for in the analysis.", svg: consort },
    { section: "Worked examples", caption: "After registration of outcomes, far fewer trials reported a significant benefit (Kaplan and Irvin, 2015).", svg: registration },
  ];
})();
