// Free-response questions for guides added after the first library (batch 14: psychology, undergraduate, clinical).

Object.assign(FREE_RESPONSE, {
  "diagnosing-disorders-reliability-validity": [
    fr(
      "Two clinicians independently diagnose $100$ patients. Both say yes for $40$ patients and both say no for $40$, and they disagree on the other $20$ (ten in each direction). Calculate Cohen's kappa and explain why kappa is a better measure of reliability than percent agreement.",
      "Observed agreement is $p_o = (40 + 40)/100 = .80$. Each clinician says yes to $50$ patients and no to $50$, so the agreement expected by chance is $p_e = .5 \\times .5 + .5 \\times .5 = .50$. Then $\\kappa = \\dfrac{p_o - p_e}{1 - p_e} = \\dfrac{.80 - .50}{.50} = .60$, which is usually described as good agreement.",
      "Percent agreement ($80\\%$) overstates reliability because clinicians would often agree by chance alone, especially when a diagnosis is very common or very rare. If both said \"no\" to nearly every patient, the percent agreement would be high even if they were guessing. Kappa subtracts the expected chance agreement and scales the remainder, so $0$ means chance-level agreement and $1$ means perfect agreement.",
      "Kappa still depends on how common the diagnosis is, so comparing kappas across diagnoses needs care. Also, high reliability shows that clinicians agree but not that the category is valid.",
    ),
    fr(
      "A screening test for a disorder has sensitivity $90\\%$ and specificity $90\\%$, and the disorder affects $5\\%$ of the population. If a person tests positive, what is the probability that they have the disorder? What does this show about using screening results?",
      "Imagine $1{,}000$ people. Fifty ($5\\%$) have the disorder and $45$ of them test positive (sensitivity $90\\%$). Of the $950$ without the disorder, $10\\%$ test positive, which is $95$ people. So there are $45 + 95 = 140$ positive tests, and only $45$ of them are real: $\\dfrac{45}{140} \\approx 32\\%$.",
      "Although the test is quite accurate in the usual sense, most positives are false alarms, because the disorder is rare and so the many healthy people produce more false positives than the few ill people produce true positives. This is the base rate problem.",
      "A positive screen is therefore a reason for a fuller assessment, not a diagnosis. The positive predictive value rises if the test is used in a group where the disorder is more common, for example among people already seeking help for symptoms.",
    ),
  ],
  "mood-disorders-depression-bipolar": [
    fr(
      "Describe how the diathesis-stress model explains why two people who experience the same stressful event may differ in whether they become depressed. Include one piece of evidence and one weakness in the evidence.",
      "The diathesis-stress model says that an episode results from a **vulnerability** (diathesis) interacting with **stress**. The vulnerability could be genetic risk, early adversity, a ruminative thinking style or a pessimistic attributional style. A person with high vulnerability may become depressed after a moderate stressor, while a person with low vulnerability may cope well even with a major one.",
      "Evidence: twin studies suggest that about $37\\%$ of the variation in risk for depression is genetic, and Nolen-Hoeksema and Morrow found that students who ruminated more after the Loma Prieta earthquake had more depressive symptoms seven weeks later. Stressful events, especially losses, increase the risk of an episode in the following months.",
      "Weakness: Caspi and colleagues (2003) reported that a serotonin transporter gene variant interacted with stress, but large later analyses (Border and colleagues, 2019) did not find the effect, which shows how single-gene findings in small samples can mislead. Also, vulnerability factors such as rumination are measured with self-report and may partly be consequences of depression, not only causes.",
    ),
    fr(
      "Why is the claim that depression is caused by a chemical imbalance (low serotonin) considered too simple? Give two reasons and say what a more complete account would include.",
      "First, the idea came largely from the observation that drugs affecting serotonin and norepinephrine relieve depression, which is an inference from treatment to cause. A drug working does not show that the problem was the opposite deficit, just as aspirin working does not show that a headache is caused by a lack of aspirin. Reviews have not found consistent evidence that people with depression have low serotonin.",
      "Second, antidepressants change neurotransmitter levels within hours, but improvement takes weeks, and the drugs have only modest advantages over placebo on average. This suggests that other processes, such as changes in stress systems, brain circuits or learning, are involved.",
      "A more complete account is a **diathesis-stress** model with many factors: many genes of small effect, early experiences, stressful life events, thinking patterns such as rumination and negative biases, social support and sleep, with brain systems changes as part of the pathway. Neurotransmitters may be part of this, but they are not the whole story.",
    ),
  ],
  "schizophrenia-symptoms-causes-course": [
    fr(
      "The lifetime risk of schizophrenia is about $48\\%$ for an identical twin of an affected person and about $17\\%$ for a fraternal twin. What do these two numbers show about the role of genes, and what do they show about the role of environment?",
      "Identical twins share essentially all their genes, while fraternal twins share about half. The risk is much higher for identical twins ($48\\%$ versus $17\\%$), and both are far above the $1\\%$ risk in the general population. This pattern shows that genes contribute substantially to the risk.",
      "If genes alone determined the disorder, the risk for an identical twin would be near $100\\%$. At about $48\\%$ it means that more than half of the identical twins of affected people do not have the disorder, so non-genetic factors, such as prenatal conditions, cannot be ruled out as contributors. Identical twins also share much of their environment, so twin data alone cannot separate genes and environment perfectly.",
      "Other evidence fits a gene-environment interaction: in the Finnish adoption study, adoptees at high genetic risk were more affected by a disturbed family environment, and risks such as prenatal famine, cannabis use and urban living add to the effect of genes.",
    ),
    fr(
      "Explain the difference between positive and negative symptoms of schizophrenia, and say why negative and cognitive symptoms are an important target of research even though antipsychotic drugs treat positive symptoms well.",
      "**Positive symptoms** are things added to normal experience: hallucinations (such as hearing voices), delusions (fixed false beliefs) and disorganized speech or behavior. **Negative symptoms** are things reduced or missing: flat emotional expression, low motivation (avolition), reduced speech and social withdrawal.",
      "Antipsychotic drugs block dopamine D2 receptors and reduce hallucinations and delusions, and they lower the risk of relapse. They are much less effective for negative symptoms and for cognitive symptoms such as difficulty with attention and working memory.",
      "Negative and cognitive symptoms matter because they strongly predict how well a person can manage everyday life, such as work, study and relationships. Research on psychological and social treatments, such as cognitive remediation, supported employment and family education, therefore focuses on them, along with medication.",
    ),
  ],
  "evidence-for-treatments-trials-effect-sizes": [
    fr(
      "A study reports that patients who received a new therapy improved by a large amount. List two reasons why this does not show that the therapy worked, and describe a study design that would address them.",
      "First, people often improve over time without any treatment (natural recovery), and people tend to seek help when they feel worst, so scores would move toward the average anyway (regression to the mean). Second, people improve because they expect to, and they may report improvement to please the therapist (expectation and demand effects).",
      "A **randomized controlled trial** addresses these problems. People are randomly assigned to the new therapy or to a comparison, such as a waitlist, a placebo, usual care or another established treatment, and outcomes are measured by raters who do not know who received which treatment. Random assignment makes the groups similar at the start, so that a difference in improvement can be attributed to the therapy.",
      "The choice of comparison matters: a waitlist control usually gives a larger apparent effect than a comparison with an active treatment, so effect sizes should be compared only with comparable controls. Replication and meta-analysis add confidence.",
    ),
    fr(
      "Turner and colleagues found that $94\\%$ of published antidepressant trials were positive but only $51\\%$ of all registered trials were. Explain how this happens and what it means for people who read a published literature or a meta-analysis.",
      "Studies with positive results are more likely to be written up, submitted and published than studies with negative or unclear results. Journals favor positive findings, and researchers or sponsors may not publish trials that fail. The published literature therefore gives a biased picture, and in this case made the drugs look about a third more effective than the full registry showed.",
      "A meta-analysis that combines only the published studies inherits this bias, however large it is. The remedy is to include unpublished data (for example from regulators), to use trial registries that record trials before results are known and to use statistical checks for missing studies, such as funnel plots, although those checks are imperfect.",
      "It does not show that antidepressants do not work: even with the full data, the drugs were found to have a modest average advantage over placebo. It shows that conclusions should rest on the complete evidence, and that effect sizes from a single published literature may be overestimates. Similar bias has been found for psychotherapy trials.",
    ),
  ],
});
