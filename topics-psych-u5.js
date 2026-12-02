// Built-in topics (Psychology, undergraduate, batch 5: abnormal and clinical psychology): diagnosing disorders,
// mood disorders, schizophrenia, evidence for treatments.
(() => {
  const { chart, text, line, rect, ellipse } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "diagnosing-disorders-reliability-validity",
      subject: "Psychology",
      stage: "Undergraduate",
      title: "Diagnosing Psychological Disorders: Classification, Reliability and Validity",
      keywords: ["psychiatric diagnosis", "dsm 5 classification", "diagnostic reliability kappa", "validity of diagnoses", "rosenhan pseudopatients", "comorbidity", "hitop dimensional model", "p factor of psychopathology", "what counts as a disorder", "cultural concepts of distress", "base rates and screening"],
      theoryHeading: "Theory and evidence",
      intro: [
        "Clinicians use a **classification system**, mainly the American *Diagnostic and Statistical Manual of Mental Disorders* (**DSM**) and the World Health Organization's *International Classification of Diseases* (**ICD**), to name patterns of symptoms, communicate about them and choose treatments.",
        "A good diagnostic system must be **reliable** (different clinicians agree) and **valid** (the categories correspond to something real that helps to explain causes, course or treatment). Psychology has studied both, and the results show where the system works well and where it is uncertain.",
        "This guide is for studying how diagnosis works. It is not a way to diagnose yourself or other people: a real diagnosis needs a trained professional who can assess the whole situation.",
      ],
      key: [
        "**Disorder (DSM definition):** a clinically significant disturbance in thinking, emotion or behavior that reflects dysfunction in psychological, biological or developmental processes and is linked with distress or impairment. Expected responses to common stressors, and behavior that is only socially deviant, do not count.",
        "**Categorical versus dimensional:** the DSM uses categories with thresholds, whereas many researchers think symptoms lie on **continua**, as in the **HiTOP** model.",
        "**Reliability:** agreement between clinicians, often measured with Cohen's **kappa** ($\\kappa$), which corrects for chance agreement.",
        "**Validity:** whether a diagnosis predicts course, causes and treatment response. Robins and Guze proposed that valid syndromes have a clear description, can be separated from other disorders and show a consistent course and family pattern.",
        "**Comorbidity:** having more than one diagnosis at once, which is common.",
      ],
      theory: [
        "**The history of the DSM.** DSM-I (1952) and DSM-II (1968) used vague descriptions and showed poor agreement between clinicians. DSM-III (1980) introduced explicit symptom checklists and rules, which made research and communication easier. DSM-5 was published in 2013 and revised as DSM-5-TR in 2022. ICD-11 is the international counterpart.",
        "**Why thresholds are hard.** Most symptoms, such as low mood or worry, are experienced by everyone to some degree. A cutoff, such as five of nine symptoms for two weeks, is a decision made to guide treatment and research, and it can place people with similar problems on opposite sides.",
        "**Dimensional alternatives.** HiTOP (the Hierarchical Taxonomy of Psychopathology) organizes symptoms by how they cluster, from narrow symptoms through broader spectra such as internalizing (anxiety and mood problems) and externalizing (substance use and antisocial behavior) up to a general factor.",
        "**Context and culture.** What is regarded as normal or distressing depends on culture. Some syndromes are described mainly in particular cultures, and the DSM-5 includes **cultural concepts of distress**, such as ataque de nervios, to remind clinicians that symptoms are interpreted within a context.",
      ],
      proofs: [
        "**The reliability problem (1974, 1980).** Spitzer and Fleiss reviewed studies and found that agreement between psychiatrists on diagnoses under the DSM-II system was poor. The DSM-III reduced the problem with explicit criteria. The change was driven by research needs and not by a discovery about the causes of disorders, so it improved reliability more clearly than validity.",
        "**Rosenhan's pseudopatients (1973).** Rosenhan reported that eight healthy people reported hearing voices saying words like \"thud\" to get admitted to psychiatric hospitals, and were then diagnosed, treated and released after several days to weeks while behaving normally. The study was influential in the debate about the effects of labels and the context of diagnosis. It has since been criticized, including by Spitzer (1975), for weak methods, and journalist Susannah Cahalan (2019) found evidence that some details in Rosenhan's account were inaccurate, so it should be treated as a provocation and not as strong evidence.",
        "**Field trial agreement (2013).** In the DSM-5 field trials, reported by Regier and colleagues, two clinicians independently diagnosed the same patients. Kappa values were fairly good for some diagnoses, such as autism spectrum disorder and posttraumatic stress disorder (about $.6$ to $.7$), but low for others, such as major depressive disorder (about $.3$) and generalized anxiety disorder (about $.2$). Agreement depends on the diagnosis and the way it is measured.",
        "**How common and how overlapping (2005).** Kessler and colleagues surveyed a representative U.S. sample and estimated that about $46\\%$ of people meet criteria for at least one disorder at some time in life, and that many people with one disorder meet criteria for another. These figures show that disorders are common and that diagnoses often overlap, which is part of the reason for dimensional models.",
        "**A general factor of psychopathology (2014).** Caspi and colleagues analyzed data from the Dunedin study, which followed people born in 1972 and 1973 in New Zealand. Symptoms from many diagnoses could be summarized by one general factor (the \"p factor\") together with narrower internalizing, externalizing and thought-disorder factors. People with higher p had more life impairment and worse family histories, which supports the idea that diagnoses share underlying features.",
        "**Dimensional models (2017).** Kotov and colleagues proposed HiTOP on the basis of many studies of how symptoms co-occur. Dimensional measures often predict outcomes such as impairment better than a yes-or-no diagnosis, though categories remain useful for clinical decisions and for insurance and services.",
        "**Culture (2013).** The DSM-5 added the Cultural Formulation Interview after reviews showed that people from different cultures describe distress in different ways, for example through bodily complaints or through social concerns. Clinicians who ignore these differences risk misdiagnosis, either over- or under-diagnosis.",
      ],
      example: [
        "Two clinicians each diagnose $100$ patients. Both say yes for $40$, both say no for $40$, and they disagree on $20$ ($10$ each way). Observed agreement is $.80$. Chance agreement is $.5 \\times .5 + .5 \\times .5 = .50$, so $\\kappa = \\dfrac{.80 - .50}{1 - .50} = .60$.",
        "A screening test has sensitivity $.90$ and specificity $.90$ for a disorder with a prevalence of $5\\%$. In $1{,}000$ people, $50$ have the disorder and $45$ test positive, while $950$ do not, and $95$ of them test positive. The chance that a positive person really has it is $\\dfrac{45}{140} \\approx 32\\%$.",
        "A person grieving the death of a parent for several weeks is sad, tearful and sleeps poorly. The DSM treats this as an expected response to a loss, not automatically as a disorder, though clinicians still consider severity and duration.",
      ],
      mistakes: [
        "Believing that a diagnosis is a **discovered disease** in the same way as a broken bone. Many are descriptions of patterns that are useful but not fully understood.",
        "Believing that agreement on a diagnosis shows it is **valid**. Clinicians can agree on a category that does not correspond to a real cause.",
        "Ignoring **base rates**. A positive screen for a rare problem is often a false alarm.",
        "Treating **normal distress** or unusual behavior as a disorder. Both distress and impairment matter, and so does context.",
      ],
      formulas: [
        "$\\kappa = \\dfrac{p_o - p_e}{1 - p_e}$ ($p_o$ observed agreement, $p_e$ chance agreement)",
        "positive predictive value $= \\dfrac{\\text{true positives}}{\\text{true positives} + \\text{false positives}}$",
        "sensitivity: share of people with the disorder who test positive; specificity: share without it who test negative",
        "reliable: agreement; valid: meaningful and useful",
      ],
      deep: {
        intro: [
          "**Interpreting kappa.** A common rule of thumb is that values below about $.4$ show poor to fair agreement, $.4$ to $.6$ moderate, $.6$ to $.8$ good and above $.8$ very good. Kappa depends on how common the diagnosis is, so comparisons need care.",
          "**Structured interviews.** Standard interviews with fixed questions raise agreement, but they are time-consuming and are used more in research than in routine practice.",
          "**Why labels matter.** A diagnosis can open access to treatment and services and can also bring stigma. Knowing the evidence for a diagnosis helps people use it well.",
        ],
        key: [
          "**Sensitivity and specificity:** how well a test finds true cases and rules out non-cases.",
          "**Positive predictive value:** the probability that someone who tests positive has the disorder, which depends on prevalence.",
          "**Clinical significance:** the requirement that symptoms cause distress or impairment, not only exist.",
        ],
        example: [
          "**Sensitivity.** A questionnaire detects $90$ of $100$ people with a disorder: sensitivity $.90$.",
          "**Prevalence matters.** The same test used on a population where the disorder is rarer produces more false positives per true positive.",
          "**Clinical significance.** Someone who sometimes hears their name called when falling asleep, with no distress or problems, does not have a disorder.",
        ],
        mistakes: [
          "Comparing kappas across diagnoses of different frequencies without noting this.",
          "Treating a screening result as a diagnosis.",
          "Assuming a diagnostic category in one culture exists in the same form in another.",
        ],
        formulas: [
          "$p_e = \\sum (\\text{marginal proportion for each category from rater A} \\times \\text{the same for rater B})$",
          "prevalence $\\downarrow \\Rightarrow$ positive predictive value $\\downarrow$ (for fixed sensitivity and specificity)",
          "disorder $=$ symptoms $+$ distress or impairment $+$ not an expected response",
        ],
      },
      quiz: [
        mc("Basics", "Diagnostic reliability means", "different clinicians reach the same diagnosis", ["a diagnosis is always correct", "a diagnosis is permanent", "patients agree with it"], "Agreement."),
        mc("Basics", "The DSM is published by the", "American Psychiatric Association", ["World Health Organization", "American Medical Association", "National Science Foundation"], "ICD is the WHO's."),
        mc("Key ideas", "Cohen's kappa measures agreement", "corrected for chance", ["only between patients", "in percent only", "without raters"], "Observed minus expected."),
        mc("Key ideas", "A dimensional model of disorders treats symptoms as", "lying on continua", ["all or nothing", "unrelated", "purely cultural"], "As in HiTOP."),
        mc("Worked examples", "Observed agreement $.80$ and chance agreement $.50$ give $\\kappa$ of", ".60", [".30", ".80", ".40"], "$(.80-.50)/(1-.50)$."),
        mc("Worked examples", "With prevalence $5\\%$ and sensitivity and specificity $.90$, the share of positives who truly have the disorder is about", "32%", ["90%", "50%", "5%"], "45 of 140."),
        mc("Worked examples", "Sadness lasting a few weeks after a parent's death is", "an expected response to loss, assessed for severity", ["always a disorder", "never worth attention", "a cultural concept of distress only"], "Context matters.", true),
        mc("Theory and evidence", "DSM-III improved agreement mainly by", "using explicit symptom criteria", ["using brain scans", "using blood tests", "removing diagnoses"], "Checklists."),
        mc("Theory and evidence", "In the DSM-5 field trials, kappa for major depressive disorder was", "low, about .3", ["above .9", "exactly 1", "unmeasured"], "Agreement varies by diagnosis."),
        mc("Theory and evidence", "Caspi's p factor suggests that many diagnoses share", "a general underlying dimension", ["no features", "a single gene", "the same treatment"], "In the Dunedin data.", true),
        mc("Common mistakes", "Agreement on a diagnosis proves it is valid", "false: reliable categories can still lack validity", ["true", "true for all disorders", "true for the DSM only"], "They are different."),
        mc("Common mistakes", "A positive screening test for a rare disorder", "often is a false alarm", ["is always correct", "is a diagnosis", "never occurs"], "Low base rate."),
        mc("Common mistakes", "Rosenhan's pseudopatient study is", "an influential but criticized study", ["flawless", "a large trial", "unrelated to diagnosis"], "Methods were weak.", true),
        mc("Quick reference", "Having two or more diagnoses at the same time is called", "comorbidity", ["reliability", "sensitivity", "prevalence"], "Common."),
        mc("Quick reference", "The proportion of people with a disorder who test positive is", "sensitivity", ["specificity", "kappa", "prevalence"], "True positive rate."),
      ],
    },
    {
      id: "mood-disorders-depression-bipolar",
      subject: "Psychology",
      stage: "Undergraduate",
      title: "Mood Disorders: Major Depression and Bipolar Disorder",
      keywords: ["mood disorders", "major depressive episode criteria", "bipolar disorder", "bipolar i and ii", "mania and hypomania", "learned helplessness depression", "beck cognitive triad", "rumination", "stress diathesis model", "5-htt gene by stress", "monoamine hypothesis", "heritability of mood disorders"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Mood disorders** are conditions in which disturbances of mood dominate the picture. In **major depressive disorder** a person has an episode of persistently low mood or loss of interest and several other symptoms. In **bipolar disorder** there are episodes of abnormally elevated mood (mania or hypomania), usually together with episodes of depression.",
        "These conditions are common, cause a great deal of impairment worldwide and are treatable. Psychologists study them using clinical descriptions, twin and family studies, longitudinal studies and experiments on cognition and stress.",
        "This is a study guide and not a diagnostic tool. If you or someone you know is struggling, a doctor or counselor can help; in the United States you can call or text $988$ to reach a crisis line, and elsewhere a local emergency number or health service can help.",
      ],
      key: [
        "**Major depressive episode:** at least **five of nine** symptoms for at least **two weeks**, including depressed mood or loss of interest or pleasure (**anhedonia**), and causing distress or impairment.",
        "**Manic episode:** abnormally elevated or irritable mood with increased energy lasting at least **one week**, with symptoms such as less need for sleep, racing thoughts and risky behavior. **Hypomania** is a milder form lasting at least four days.",
        "**Bipolar I:** at least one manic episode. **Bipolar II:** hypomania and at least one major depressive episode.",
        "**Cognitive model (Beck):** depression is maintained by negative thinking about the **self, the world and the future** (the cognitive triad).",
        "**Diathesis-stress model:** a vulnerability (genetic, early experience, personality) combines with stress to produce an episode.",
      ],
      theory: [
        "**Symptoms.** Besides low mood or anhedonia, symptoms include changes in sleep, appetite and energy, feelings of worthlessness, trouble concentrating, slowed or restless movement and thoughts of death. Symptoms can be expressed differently across cultures, for instance more as bodily complaints.",
        "**Learned helplessness and attributional style.** Seligman proposed that experiencing uncontrollable events leads to passivity. The reformulation by Abramson, Seligman and Teasdale suggested that people who explain negative events as internal, stable and global are more vulnerable.",
        "**Cognitive and behavioral processes.** Negative biases in attention, memory and interpretation, **rumination** (repetitive passive focus on distress) and withdrawal from rewarding activities can maintain a depressed mood.",
        "**Biology.** Twin studies show moderate heritability for depression and high heritability for bipolar disorder. The older **monoamine hypothesis** held that low serotonin or norepinephrine causes depression. It helped to produce drugs but is now seen as too simple, and the evidence for a simple chemical deficit is weak. Research now considers stress systems, inflammation, sleep and brain circuits.",
      ],
      proofs: [
        "**Prevalence (2003).** In the National Comorbidity Survey Replication, Kessler and colleagues estimated that about $16\\%$ of U.S. adults have had major depression at some time, and that women are about twice as likely as men to report it from adolescence onward. Bipolar disorder is less common, affecting roughly $1\\%$ to $2\\%$ of people. Surveys depend on self-report and on the diagnostic rules used.",
        "**Learned helplessness (1967).** Seligman and Maier exposed dogs to shocks they could or could not escape. Dogs given inescapable shocks later failed to escape shocks that were avoidable. The result inspired a theory of depression, though the findings with animals do not map directly onto human depression, and later work suggested that passivity may be the default and that the key learning is of control.",
        "**Cognitive theory (1960s to 1970s).** Beck described the negative thoughts of depressed patients and developed cognitive therapy. Experiments show that depressed people have biased attention and memory for negative material, but the cognitive biases may be partly effects as well as causes, so longitudinal evidence matters.",
        "**Rumination (1991).** Nolen-Hoeksema and Morrow measured students' ruminative responses soon after the Loma Prieta earthquake in 1989. Students who ruminated more had more depressive symptoms seven weeks later, even after accounting for their earlier symptoms. Rumination is more common in women, which may contribute to the sex difference in depression.",
        "**Genes and stress (2003, 2019).** Caspi and colleagues reported that people with a short version of a serotonin transporter gene were more likely to become depressed after stressful life events. This was a landmark in the study of gene-environment interaction. Later large analyses, such as Border and colleagues (2019), did not find the effect in large samples, so it is now considered a warning about studies of single genes with small samples. Depression appears to involve many genes of small effect.",
        "**Heritability (2000, 2003).** Sullivan, Neale and Kendler's meta-analysis of twin studies estimated that about $37\\%$ of the variation in risk for major depression is genetic. For bipolar disorder, twin studies such as McGuffin and colleagues (2003) found heritability near $85\\%$. By Falconer's formula, $h^2 = 2(r_{MZ} - r_{DZ})$.",
        "**Stress and episodes.** Stressful life events, especially loss and humiliation, increase the risk of a depressive episode in the following months. Many people who experience severe stress do not develop depression, which fits a diathesis-stress view and also shows that stress alone does not determine the result.",
      ],
      example: [
        "A student with low mood and no interest in anything for three weeks, with poor sleep, lost appetite, feeling worthless and trouble concentrating: this has more than five symptoms for more than two weeks.",
        "A person who for several days sleeps three hours a night, feels full of energy, talks rapidly and spends money recklessly, and who has previously had a depressive episode, fits **bipolar disorder**.",
        "If identical twins correlate $.45$ on depression and fraternal twins $.20$, Falconer's formula gives $h^2 = 2(.45 - .20) = .50$.",
      ],
      mistakes: [
        "Treating depression as **ordinary sadness** or as weakness. It is a syndrome with impairment and requires a duration and symptom count.",
        "Believing depression is **simply a chemical imbalance** (low serotonin). The evidence for this simple account is weak.",
        "Confusing **bipolar disorder** with ordinary mood swings. A manic episode lasts days and affects behavior, sleep and judgment.",
        "Thinking that a **gene** or a stressful event alone causes depression. Causes are multiple and interact.",
      ],
      formulas: [
        "major depressive episode: $\\geq 5$ of $9$ symptoms for $\\geq 2$ weeks, including low mood or anhedonia",
        "manic episode: $\\geq 1$ week; hypomania: $\\geq 4$ days",
        "Falconer: $h^2 = 2(r_{MZ} - r_{DZ})$",
        "diathesis $+$ stress $\\to$ episode",
      ],
      deep: {
        intro: [
          "**Course and recurrence.** Depression is often episodic: many people recover from an episode, but a large share have another. Bipolar disorder usually requires long-term management.",
          "**Suicide and safety.** Mood disorders raise the risk of suicide, so clinicians ask directly about suicidal thoughts and plan for safety. Asking about it does not plant the idea.",
          "**Links to other conditions.** Depression often occurs with anxiety, substance use and physical illness, and each affects the others.",
        ],
        key: [
          "**Recurrence:** a new episode after recovery.",
          "**Anhedonia:** a reduced ability to feel pleasure or interest.",
          "**Psychomotor change:** noticeable slowing or agitation of movement.",
        ],
        example: [
          "**Recurrence.** A person recovers for two years and then has another episode after a job loss.",
          "**Anhedonia.** Favorite music no longer feels enjoyable.",
          "**Psychomotor change.** Speech and movement become slow enough for others to notice.",
        ],
        mistakes: [
          "Assuming that people who seem to be coping are not struggling.",
          "Assuming that asking about suicide is dangerous.",
          "Thinking recovery means that an episode can never return.",
        ],
        formulas: [
          "episode $\\to$ recovery $\\to$ possible recurrence",
          "genetic risk $+$ life stress $\\to$ greater likelihood of an episode",
          "rumination $\\to$ longer and more severe low mood",
        ],
      },
      quiz: [
        mc("Basics", "A major depressive episode requires symptoms for at least", "two weeks", ["two days", "one year", "one week"], "With at least five of nine."),
        mc("Basics", "Bipolar I disorder requires at least one", "manic episode", ["panic attack", "psychotic episode", "hypomanic episode only"], "Lasting a week or more."),
        mc("Key ideas", "Beck's cognitive triad concerns negative views of the self, the world and the", "future", ["past", "family", "body"], "Self, world, future."),
        mc("Key ideas", "The diathesis-stress model says episodes arise from", "vulnerability combined with stress", ["stress alone", "genes alone", "chance alone"], "Both are needed."),
        mc("Worked examples", "Identical twin correlation $.45$ and fraternal $.20$ give $h^2$ of", ".50", [".25", ".65", ".90"], "$2(.45-.20)$."),
        mc("Worked examples", "Several days of little sleep, high energy, rapid speech and reckless spending suggest", "mania", ["major depression only", "grief", "a phobia"], "Elevated mood and energy."),
        mc("Worked examples", "Low mood and loss of interest for three weeks with five or more symptoms fits", "a major depressive episode", ["mania", "hypomania", "no disorder"], "Meets the count and the duration.", true),
        mc("Theory and evidence", "In Seligman and Maier's study, dogs given inescapable shocks later", "failed to escape avoidable shocks", ["escaped faster", "showed no change", "attacked"], "Learned helplessness."),
        mc("Theory and evidence", "Later large analyses of the serotonin transporter gene by stress effect found", "no clear effect in large samples", ["a very large effect", "a perfect prediction", "an effect only in men"], "Border and colleagues."),
        mc("Theory and evidence", "Twin studies estimate bipolar disorder heritability to be", "much higher than depression's", ["lower than depression's", "zero", "unmeasurable"], "About 85% versus 37%.", true),
        mc("Common mistakes", "Depression is simply low serotonin", "false: that account is too simple", ["true", "true for women only", "proven"], "Causes are many."),
        mc("Common mistakes", "Asking someone about suicidal thoughts", "does not plant the idea", ["makes it likely", "is forbidden", "is useless"], "Clinicians ask directly."),
        mc("Common mistakes", "Bipolar disorder is the same as ordinary mood swings", "false: manic episodes last days and affect behavior", ["true", "true for hypomania only", "true for children only"], "A distinct syndrome.", true),
        mc("Quick reference", "Repetitive passive focus on distress is called", "rumination", ["anhedonia", "mania", "attribution"], "Nolen-Hoeksema."),
        mc("Quick reference", "The reduced ability to feel pleasure is", "anhedonia", ["rumination", "mania", "avolition"], "A core symptom."),
      ],
    },
    {
      id: "schizophrenia-symptoms-causes-course",
      subject: "Psychology",
      stage: "Undergraduate",
      title: "Schizophrenia: Symptoms, Causes and Course",
      keywords: ["schizophrenia", "positive and negative symptoms", "hallucinations and delusions", "dopamine hypothesis", "genetic risk of schizophrenia", "gottesman family risk", "neurodevelopmental hypothesis", "expressed emotion", "cannabis and psychosis", "antipsychotic medication", "first episode psychosis", "22q11 deletion"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Schizophrenia** is a serious mental disorder in which a person's perception, thinking and behavior are disturbed so that they lose touch with shared reality for periods of time. It affects roughly one person in a hundred, and usually begins in late adolescence or early adulthood.",
        "Despite a common myth, it is **not** a \"split personality\" (a different and much rarer condition). Most people with schizophrenia are not violent. They are more likely to be victims of violence than perpetrators.",
        "Research suggests that it develops from a combination of genetic risk, disturbed brain development and environmental stressors. Treatment has improved, and many people live independent and satisfying lives.",
      ],
      key: [
        "**Positive symptoms:** things added to experience, such as **hallucinations** (often hearing voices), **delusions** (fixed false beliefs) and disorganized speech or behavior.",
        "**Negative symptoms:** things taken away, such as reduced emotional expression, **avolition** (lack of motivation), reduced speech (alogia) and social withdrawal.",
        "**Cognitive symptoms:** difficulties with attention, working memory and executive function, which often predict everyday functioning better than hallucinations.",
        "**DSM-5 pattern:** at least two of five symptom types (including delusions, hallucinations or disorganized speech) for at least one month, with signs of disturbance for at least six months.",
        "**Diathesis-stress and neurodevelopmental view:** genetic and early developmental vulnerability combine with later stressors.",
      ],
      theory: [
        "**Genetics.** Risk increases with genetic relatedness, but even identical twins are far from certain to share the disorder. Many genes of small effect contribute, and a few rare variants, such as a deletion on chromosome $22$ (22q11.2), raise risk sharply.",
        "**Dopamine and glutamate.** Drugs that reduce psychotic symptoms block dopamine D2 receptors, and stimulant drugs that increase dopamine can cause psychotic symptoms, which led to the **dopamine hypothesis**. The current view is that dopamine regulation is disturbed, especially in the striatum, and that other systems such as **glutamate** are also involved.",
        "**Brain development.** The **neurodevelopmental hypothesis** says the vulnerability begins early, as shown by pregnancy and birth complications, subtle early motor and cognitive differences, and structural brain differences such as enlarged ventricles on average, with symptoms appearing when the brain matures in adolescence.",
        "**Environment.** Risk factors include prenatal malnutrition and infection, growing up in cities, migration, childhood trauma and heavy cannabis use in adolescence. Each factor adds a small increase in risk on average.",
      ],
      proofs: [
        "**Family risk (1991).** Gottesman summarized decades of family and twin studies. The lifetime risk is about $1\\%$ in the general population, about $9\\%$ for a sibling of a person with schizophrenia, about $13\\%$ for a child of one affected parent, about $17\\%$ for a fraternal twin and about $48\\%$ for an identical twin. The risk is higher with more genetic overlap, yet the identical twin figure is below $100\\%$, so genes are not the whole story.",
        "**Adoption evidence (2004).** In the Finnish Adoptive Family Study, Tienari and colleagues followed adoptees whose biological mothers had schizophrenia and a comparison group. Adoptees with a high genetic risk were more likely to develop disorders when raised in families with disturbed communication, while those with a low genetic risk were not affected as much by the family environment. This pattern fits a gene-environment interaction.",
        "**Dopamine (1976 onward).** Seeman and Creese found that how well antipsychotic drugs bind to D2 receptors correlates with their clinical potency. Howes and Kapur (2009) revised the hypothesis, proposing that dopamine dysregulation in the striatum produces psychotic symptoms. Negative and cognitive symptoms are less affected by these drugs.",
        "**Prenatal famine (1992).** Susser and Lin studied people conceived during the Dutch Hunger Winter of $1944$ to $1945$. Those conceived at the peak of the famine had about twice the risk of schizophrenia in adulthood. The result suggests that prenatal conditions can affect later risk, though the mechanism is unknown.",
        "**Cannabis and psychosis (1987, 2002).** Andreasson and colleagues followed Swedish military conscripts and found that heavy cannabis users had a higher risk of later schizophrenia. Arseneault and colleagues (2002) found in the Dunedin study that using cannabis at age $15$ was associated with a higher risk of schizophrenia-like symptoms in adulthood. Heavier use and earlier use carried more risk. Some of the association may be explained by people already at risk using more cannabis, so the causal role is debated, but most reviews treat it as a contributing risk factor.",
        "**Expressed emotion (1976).** Vaughn and Leff found that patients living with relatives who were highly critical or emotionally over-involved (high expressed emotion) relapsed far more often within nine months (about $51\\%$) than those living with low-expressed-emotion relatives (about $13\\%$). Family intervention programs that reduce stress and improve communication reduce relapse. The direction of causation is mixed, because patients' behavior also affects relatives.",
        "**Outcomes and treatment.** Antipsychotic medication reduces positive symptoms and lowers relapse risk, though side effects can be serious and negative symptoms respond less well. Programs of coordinated specialty care for a first episode, which combine medication, therapy, family education and support with school and work, led to better outcomes than usual community care in the U.S. RAISE trial (Kane and colleagues, 2016). Long-term outcomes vary widely, and a substantial minority of people recover well.",
      ],
      example: [
        "A student hears a voice commenting on what they are doing and is convinced that neighbors are plotting against them: **hallucination** and **delusion** (positive symptoms).",
        "A person who speaks rarely, shows little emotion and has stopped washing or going out, with no sadness reported: **negative symptoms**.",
        "A child of one parent with schizophrenia has about a $13\\%$ risk, which is about $13$ times the general risk of $1\\%$, but it also means about $87\\%$ will **not** develop it.",
      ],
      mistakes: [
        "Confusing schizophrenia with **dissociative identity disorder** (\"split personality\").",
        "Believing that people with schizophrenia are **usually dangerous**. They are rarely violent.",
        "Believing that it is caused by **bad parenting**. Family environment can affect relapse but does not alone cause it.",
        "Believing that it is **purely genetic** or untreatable. Identical twins often differ, and treatment helps.",
      ],
      formulas: [
        "positive: hallucinations, delusions, disorganized speech or behavior",
        "negative: flat affect, avolition, alogia, social withdrawal",
        "risk ratio $= \\dfrac{\\text{risk in group}}{\\text{risk in general population}}$, e.g. $\\dfrac{13\\%}{1\\%} = 13$",
        "genes $+$ early development $+$ stressors $\\to$ risk",
      ],
      deep: {
        intro: [
          "**The prodrome and early help.** Before the first psychotic episode there is often a period of declining functioning and mild symptoms. Early intervention aims to shorten the time before treatment starts, which is linked to better outcomes.",
          "**Psychological and social treatment.** Cognitive behavioral therapy for psychosis helps people cope with distressing voices and beliefs, family education reduces relapse and supported employment helps people work.",
          "**Stigma.** Misunderstanding of the disorder adds to isolation. Accurate information and contact with people who have recovered reduce stigma.",
        ],
        key: [
          "**Prodrome:** the early phase of subtle symptoms before a first psychotic episode.",
          "**Duration of untreated psychosis:** the time between the start of symptoms and the beginning of treatment.",
          "**Supported employment:** helping people find and keep ordinary jobs with ongoing support.",
        ],
        example: [
          "**Prodrome.** A student's grades fall, they withdraw and become suspicious over several months.",
          "**Untreated psychosis.** A shorter wait for treatment is linked with better outcomes.",
          "**Supported employment.** A job coach helps a client to apply and stay at work.",
        ],
        mistakes: [
          "Waiting for a crisis before seeking help.",
          "Using only medication when psychosocial treatments also help.",
          "Treating recovery as impossible.",
        ],
        formulas: [
          "prodrome $\\to$ first episode $\\to$ treatment $\\to$ course (varied)",
          "shorter untreated psychosis $\\to$ typically better outcome",
          "relapse $\\downarrow$ with medication, family support and low stress",
        ],
      },
      quiz: [
        mc("Basics", "Hearing voices that others do not hear is a", "hallucination", ["delusion", "negative symptom", "compulsion"], "A positive symptom."),
        mc("Basics", "Schizophrenia is", "not the same as split personality", ["the same as split personality", "always violent", "caused by parents"], "A common myth."),
        mc("Key ideas", "Reduced motivation and reduced emotional expression are", "negative symptoms", ["positive symptoms", "delusions", "side effects only"], "Things taken away."),
        mc("Key ideas", "A fixed false belief held despite evidence is a", "delusion", ["hallucination", "avolition", "prodrome"], "A positive symptom."),
        mc("Worked examples", "A child of one affected parent has about $13\\%$ risk compared with $1\\%$ in the population, a risk ratio of", "13", ["1", "0.13", "130"], "$13/1$."),
        mc("Worked examples", "With a $13\\%$ risk, about what percentage of such children do not develop it?", "87%", ["13%", "50%", "99%"], "$100 - 13$."),
        mc("Worked examples", "Speaking rarely and showing little emotion with no reported sadness suggests", "negative symptoms", ["mania", "hallucinations", "delusions"], "Reduced expression.", true),
        mc("Theory and evidence", "In Gottesman's data, the lifetime risk for an identical twin is about", "48%", ["1%", "100%", "9%"], "Not 100%, so not only genes."),
        mc("Theory and evidence", "Vaughn and Leff found relapse was higher in families with", "high expressed emotion", ["low expressed emotion", "no relatives", "no medication"], "About 51% versus 13%."),
        mc("Theory and evidence", "In the Dutch Hunger Winter study, people conceived at the peak of famine had", "about twice the risk of schizophrenia", ["no change in risk", "half the risk", "no children"], "Prenatal conditions matter.", true),
        mc("Common mistakes", "People with schizophrenia are usually violent is", "false: they are rarely violent", ["true", "true for men only", "true during treatment"], "More often victims."),
        mc("Common mistakes", "Schizophrenia is purely genetic is", "false: identical twins often differ", ["true", "true for severe cases", "proven"], "Environment contributes."),
        mc("Common mistakes", "Recovery from schizophrenia is", "possible for many people", ["impossible", "only with surgery", "unstudied"], "Outcomes vary.", true),
        mc("Quick reference", "Drugs that reduce psychotic symptoms mainly block", "dopamine D2 receptors", ["serotonin reuptake", "insulin", "GABA only"], "The dopamine hypothesis."),
        mc("Quick reference", "The early phase of subtle symptoms before a first episode is the", "prodrome", ["relapse", "remission", "comorbidity"], "A target for early help."),
      ],
    },
    {
      id: "evidence-for-treatments-trials-effect-sizes",
      subject: "Psychology",
      stage: "Undergraduate",
      title: "Evidence for Treatments: Trials, Effect Sizes and Common Factors",
      keywords: ["psychotherapy outcome research", "randomized controlled trial of therapy", "cohen's d effect size", "number needed to treat", "dodo bird verdict", "common factors therapeutic alliance", "publication bias in antidepressant trials", "placebo response", "smith and glass meta analysis", "efficacy versus effectiveness", "waitlist control group"],
      theoryHeading: "Theory and evidence",
      intro: [
        "How do we know whether a treatment for a psychological problem works? There are good reasons to doubt a simple story: people often improve on their own, expect to feel better and report improvement to please the therapist. **Treatment research** is designed to separate the effect of a treatment from these other things.",
        "The main tools are the **randomized controlled trial** (RCT), measures of **effect size** and **meta-analysis**, which combines many studies. They have shown that psychotherapy and medication help many people, that effects are often moderate and that the evidence has weaknesses that careful readers should know.",
        "This guide is about reading evidence. It is not advice about treatment for a particular person, who should talk to a doctor or a licensed therapist.",
      ],
      key: [
        "**RCT:** people are randomly assigned to treatment or a comparison, so differences in outcome can be attributed to the treatment and not to who chose it.",
        "**Comparison groups:** **waitlist** (delayed treatment), **placebo** (an inactive pill), **treatment as usual** and **active comparison** (another treatment). Which one is used strongly affects the apparent effect.",
        "**Effect size (Cohen's d):** the difference between group means in standard deviation units. Conventional benchmarks are about $.2$ small, $.5$ medium and $.8$ large.",
        "**Number needed to treat (NNT):** how many people must be treated for one extra person to benefit, $\\dfrac{1}{\\text{difference in response rates}}$.",
        "**Common factors:** elements shared by therapies, such as the therapeutic **alliance**, expectation of improvement and support, that account for much of the benefit.",
      ],
      theory: [
        "**Why comparison matters.** A person treated for depression usually improves over weeks, whatever is done, because of natural recovery, regression to the mean (extreme scores tend to move toward the average) and the effect of expectation. Only a comparison group shows how much improvement is additional.",
        "**Efficacy and effectiveness.** **Efficacy** is how well a treatment works in a controlled trial with selected patients. **Effectiveness** is how well it works in ordinary practice, where patients have multiple problems and therapists vary.",
        "**Specific and common factors.** Some treatments are especially good for some problems: exposure-based methods for phobias, obsessive-compulsive disorder and posttraumatic stress are well supported. At the same time, many different therapies produce similar average benefits, which suggests that shared ingredients contribute much.",
        "**Reading the literature.** Studies that find an effect are more likely to be published, trials are sometimes small or not blinded, and meta-analyses can inherit the biases of the studies they combine.",
      ],
      proofs: [
        "**Does therapy work? (1977).** Smith and Glass combined $375$ studies and found an average effect size of about $0.68$: the average treated person was better off than about $75\\%$ of untreated people. This answered Eysenck's earlier claim (1952) that therapy was no better than spontaneous recovery, which had been based on a small number of poorly controlled comparisons.",
        "**Dose and response (1986).** Howard and colleagues analyzed data from over $2{,}400$ patients and found that improvement rose with the number of sessions but with diminishing returns: roughly half of patients had improved by about eight sessions and about three quarters by about $26$ sessions. The data were not from random assignment to different numbers of sessions, so patients who stayed longer might differ.",
        "**The alliance (2018).** Flückiger and colleagues' meta-analysis of hundreds of studies found a correlation of about $.28$ between the quality of the therapist-patient alliance and treatment outcome. This is a modest but reliable association across many types of therapy. It is correlational, because patients who are improving may also rate the alliance more highly.",
        "**Equivalence of therapies (1936 onward).** Reviews since Rosenzweig, called the \"dodo bird verdict\" from *Alice in Wonderland* (\"everybody has won\"), find small differences between bona fide therapies on average. Critics point out that for some disorders, such as anxiety and obsessive-compulsive disorder, behavioral and cognitive-behavioral methods do better, and that studies are not powerful enough to see small differences. The debate continues.",
        "**Antidepressants against placebo (2008, 2018).** Kirsch and colleagues analyzed trials submitted to the U.S. regulator and found that the average advantage of the drugs over placebo was about $0.32$ standard deviations, which is smaller than conventional thresholds for clinical importance, with larger differences in more severe depression. A larger network meta-analysis by Cipriani and colleagues (2018), with $522$ trials and $21$ drugs, found all drugs to be more effective than placebo on average, with modest effects. Both support the view that medications help but that much of the improvement on drug is also seen on placebo.",
        "**Publication bias (2008).** Turner and colleagues compared trials registered with the U.S. regulator with those published. Of the registered trials, about $51\\%$ were positive, while about $94\\%$ of the published literature was positive. Publication bias made the drugs look about a third more effective than the full data showed. Publication bias also affects psychotherapy trials (Cuijpers and colleagues, 2010), so pooled effects should be interpreted with caution.",
        "**Everyday practice (1995).** A *Consumer Reports* survey of readers reported high satisfaction with psychotherapy and that longer treatment was linked with more improvement. Seligman argued that surveys complement trials. Critics point out that only satisfied respondents may have answered and that there was no control group.",
      ],
      example: [
        "Symptom scores average $12$ in the treated group and $18$ in the control group, with a pooled standard deviation of $8$: $d = \\dfrac{18 - 12}{8} = 0.75$, a medium-to-large effect.",
        "$50\\%$ respond to treatment and $30\\%$ to placebo: the difference is $.20$, so the number needed to treat is $\\dfrac{1}{.20} = 5$.",
        "A treatment with $d = 0.5$ means the average treated person scores better than about $69\\%$ of control participants.",
      ],
      mistakes: [
        "Believing that **improvement after treatment** shows that the treatment worked. People also improve over time without it.",
        "Believing that one **trial** settles a question. Replication and meta-analysis matter.",
        "Treating **statistical significance** as importance. Effect size and clinical meaning matter.",
        "Believing that the **dodo bird verdict** means all treatments are equal for all problems.",
      ],
      formulas: [
        "$d = \\dfrac{M_{\\text{control}} - M_{\\text{treatment}}}{SD_{\\text{pooled}}}$ (when lower scores are better)",
        "$\\text{NNT} = \\dfrac{1}{\\text{response rate}_{\\text{treatment}} - \\text{response rate}_{\\text{control}}}$",
        "improvement $=$ natural recovery $+$ expectation $+$ common factors $+$ specific effect",
        "benchmarks for $d$: $.2$ small, $.5$ medium, $.8$ large",
      ],
      deep: {
        intro: [
          "**Blinding.** In drug trials neither patients nor staff know who receives the drug. In psychotherapy trials this is hard, because both know the treatment, so expectations can contribute.",
          "**Moderators.** Treatments work differently for different people. Research looks for which patient features, such as severity, predict who benefits from which treatment.",
          "**Ethics.** Using a waitlist or placebo means some people wait or get an inactive treatment, so trials need informed consent, monitoring and a plan to offer treatment afterward.",
        ],
        key: [
          "**Blinding:** keeping participants or evaluators unaware of who got the treatment.",
          "**Regression to the mean:** extreme scores tend to be less extreme when measured again.",
          "**Moderator:** a variable that changes how strongly a treatment works.",
        ],
        example: [
          "**Regression.** People enter a trial when they feel worst, so some improvement is likely whatever is done.",
          "**Blinding.** Raters who do not know group membership score symptoms.",
          "**Moderator.** A therapy works better for mild than for severe cases.",
        ],
        mistakes: [
          "Forgetting that blinding is difficult in psychotherapy trials.",
          "Averaging effects across very different groups and concluding that a treatment works for everyone.",
          "Comparing effect sizes from studies with different comparison groups as if they were equal.",
        ],
        formulas: [
          "extreme score $\\to$ expected move toward the mean on retest",
          "treatment effect $=$ outcome in treatment $-$ outcome in comparison",
          "waitlist comparison $\\Rightarrow$ larger apparent effect than active comparison",
        ],
      },
      quiz: [
        mc("Basics", "In a randomized controlled trial, participants are", "randomly assigned to groups", ["chosen by the therapist", "chosen by preference", "all treated"], "Random assignment."),
        mc("Basics", "A control group that gets an inactive pill is a", "placebo group", ["waitlist group", "natural group", "dose group"], "To separate expectation effects."),
        mc("Key ideas", "A Cohen's $d$ of $.5$ is conventionally", "medium", ["small", "large", "zero"], "Benchmarks .2, .5, .8."),
        mc("Key ideas", "The number needed to treat is", "the reciprocal of the difference in response rates", ["the number of sessions", "the difference in means", "the p value"], "$1/\\text{difference}$."),
        mc("Worked examples", "Means $12$ and $18$ with pooled standard deviation $8$ give $d$ of", "0.75", ["0.5", "6", "1.5"], "$(18-12)/8$."),
        mc("Worked examples", "Response rates $50\\%$ and $30\\%$ give a number needed to treat of", "5", ["20", "2", "0.2"], "$1/.20$."),
        mc("Worked examples", "$d = 0.5$ means the average treated person is better off than about what share of controls?", "69%", ["50%", "95%", "31%"], "From the normal curve.", true),
        mc("Theory and evidence", "Smith and Glass found an average effect size for therapy of about", "0.68", ["0", "3", "-0.5"], "About 75th percentile."),
        mc("Theory and evidence", "Turner and colleagues found that published antidepressant trials were", "much more often positive than all registered trials", ["less often positive", "identical", "unrelated to bias"], "94% versus 51%."),
        mc("Theory and evidence", "The alliance-outcome correlation in Flückiger's meta-analysis was about", ".28", [".01", ".90", "-.30"], "Modest but reliable.", true),
        mc("Common mistakes", "Improvement after treatment proves it worked is", "false: people improve on their own too", ["true", "true for drugs only", "true for therapy only"], "Needs a comparison."),
        mc("Common mistakes", "The dodo bird verdict means all therapies are equal for every problem", "false: some are better for some problems", ["true", "proven", "true for phobias"], "Debated."),
        mc("Common mistakes", "A statistically significant result is always", "not necessarily clinically important", ["important", "large", "replicated"], "Effect size matters.", true),
        mc("Quick reference", "Difference in group means divided by the standard deviation is", "Cohen's d", ["kappa", "NNT", "the alliance"], "An effect size."),
        mc("Quick reference", "How well a treatment works in ordinary practice is its", "effectiveness", ["efficacy", "reliability", "prevalence"], "Versus efficacy in trials."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const hitop = (() => {
    const mid = [["Internalizing", "anxiety, mood"], ["Externalizing", "substance use"], ["Thought disorder", "psychosis spectrum"], ["Detachment", "withdrawal"], ["Somatoform", "bodily symptoms"]];
    let inner = text(280, 16, "HiTOP: symptoms organized by how they cluster", label("fg-ta", "middle", 14)) + rect(215, 28, 130, 34, "fg-fill-d", 10) + text(280, 50, "general factor (p)", label("fg-t", "middle", 12));
    mid.forEach(([a, b], i) => {
      const x = 8 + i * 108;
      inner += line(280, 62, x + 48, 96, "fg-ink") + rect(x, 96, 96, 48, i % 2 ? "fg-fill-b" : "fg-fill-a", 8) + text(x + 48, 116, a, label("fg-t", "middle", 11)) + text(x + 48, 132, b, label("fg-tm", "middle", 9));
    });
    inner += text(280, 172, "spectra (broad)", label("fg-tb", "middle", 11)) + text(280, 192, "Below each: narrower symptom clusters, then single symptoms.", label("fg-tm", "middle", 10));
    return FG.svg(inner, "A hierarchy with a general factor p at the top and five spectra below it: internalizing, externalizing, thought disorder, detachment and somatoform, with narrower symptoms below those", { w: 560, h: 204 });
  })();
  const screening = (() => {
    const box = (x, y, w, h, t, d, cls) => rect(x, y, w, h, cls, 8) + text(x + w / 2, y + 20, t, label("fg-t", "middle", 12)) + text(x + w / 2, y + 36, d, label("fg-tm", "middle", 10));
    return FG.svg(
      text(280, 16, "Screening 1,000 people (prevalence 5%, sensitivity 90%, specificity 90%)", label("fg-ta", "middle", 13)) +
      box(190, 28, 180, 44, "1,000 people", "", "fg-fill-d") +
      line(250, 72, 120, 96, "fg-ink") + line(310, 72, 440, 96, "fg-ink") +
      box(30, 96, 180, 44, "50 have it", "", "fg-fill-b") + box(350, 96, 180, 44, "950 do not", "", "fg-fill-a") +
      line(120, 140, 70, 164, "fg-ink") + line(120, 140, 170, 164, "fg-ink") + line(440, 140, 390, 164, "fg-ink") + line(440, 140, 490, 164, "fg-ink") +
      box(10, 164, 120, 44, "45 test +", "true positives", "fg-fill-c") + box(150, 164, 120, 44, "5 test -", "missed", "fg-fill-b") + box(330, 164, 120, 44, "95 test +", "false alarms", "fg-fill-b") + box(470, 164, 80, 44, "855", "test -", "fg-fill-a") +
      text(280, 232, "Of 140 positive tests, only 45 are real: about 32%.", label("fg-tb", "middle", 12)),
      "A tree diagram of one thousand people screened: fifty have the disorder, of whom forty five test positive and five are missed, while nine hundred fifty do not, of whom ninety five test positive and eight hundred fifty five test negative, so about thirty two percent of positives are real", { w: 560, h: 244 });
  })();
  FIGURES["diagnosing-disorders-reliability-validity"] = [
    { section: "Key ideas", caption: "A dimensional model groups symptoms into broad spectra.", svg: hitop },
    { section: "Worked examples", caption: "Why base rates matter: a good test still produces many false alarms for a rare disorder.", svg: screening },
  ];

  const moodTimes = (() => {
    const c = chart({ x: [0, 12], y: [0, 100], pad: { l: 20, r: 130, t: 28, b: 36 } });
    const g = (t, m, w) => Math.exp(-(((t - m) / w) ** 2));
    return c.wrap(c.axes({ xlabel: "time", origin: false, xticks: [], yticks: [] }) +
      c.line(0, 82, 12, 82, "fg-grid", true) + c.line(0, 50, 12, 50, "fg-grid", true) + c.line(0, 18, 12, 18, "fg-grid", true) +
      c.curve((t) => 82 - 13 * (g(t, 3, 0.9) + g(t, 8.5, 1.1)), "fg-a", { from: 0, to: 12 }) +
      c.curve((t) => 50 + 7 * g(t, 2, 0.7) - 13 * g(t, 5, 0.9) + 7 * g(t, 8, 0.7) - 13 * g(t, 10.8, 0.7), "fg-c", { from: 0, to: 12 }) +
      c.curve((t) => 18 + 15 * g(t, 2, 0.7) - 12 * g(t, 5, 0.9) + 15 * g(t, 8, 0.7) - 12 * g(t, 10.8, 0.7), "fg-b", { from: 0, to: 12 }) +
      c.text(12.2, 85, "Major depression:", label("fg-ta", "start", 11)) + c.text(12.2, 78, "dips only", label("fg-ta", "start", 11)) +
      c.text(12.2, 53, "Bipolar II:", label("fg-tc", "start", 11)) + c.text(12.2, 46, "mild highs, deep lows", label("fg-tc", "start", 11)) +
      c.text(12.2, 21, "Bipolar I:", label("fg-tb", "start", 11)) + c.text(12.2, 14, "mania and lows", label("fg-tb", "start", 11)),
      "Three illustrative mood timelines: major depression with dips below a baseline, bipolar II with mild highs and deeper lows, and bipolar I with strong manic highs and lows");
  })();
  const triad = (() => {
    const box = (x, y, t, d, cls) => rect(x, y, 170, 50, cls, 10) + text(x + 85, y + 22, t, label("fg-t", "middle", 12)) + text(x + 85, y + 40, d, label("fg-tm", "middle", 10));
    return FG.svg(
      text(280, 16, "Beck's cognitive triad", label("fg-ta", "middle", 14)) +
      ellipse(280, 112, 72, 28, "fg-fill-d") + text(280, 110, "low mood,", label("fg-t", "middle", 11)) + text(280, 124, "withdrawal", label("fg-t", "middle", 11)) +
      line(210, 100, 150, 84, "fg-ink") + line(350, 100, 410, 84, "fg-ink") + line(280, 140, 280, 164, "fg-ink") +
      box(30, 34, "Self", "\"I am a failure\"", "fg-fill-b") + box(360, 34, "World", "\"nothing works out\"", "fg-fill-a") + box(195, 164, "Future", "\"it will never improve\"", "fg-fill-c"),
      "A diagram with low mood and withdrawal at the centre linked to three negative thoughts: about the self, the world and the future", { w: 560, h: 228 });
  })();
  FIGURES["mood-disorders-depression-bipolar"] = [
    { section: "Key ideas", caption: "Illustrative mood patterns over time in depression and in the two bipolar disorders.", svg: moodTimes },
    { section: "Worked examples", caption: "Negative thoughts about the self, the world and the future keep low mood going.", svg: triad },
  ];

  const clusters = (() => {
    const col = (x, title, sub, rows, cls) => rect(x, 28, 170, 142, cls, 12) + text(x + 85, 52, title, label("fg-t", "middle", 13)) + text(x + 85, 68, sub, label("fg-tm", "middle", 10)) + rows.map((r, i) => text(x + 85, 94 + i * 20, r, label("fg-t", "middle", 11))).join("");
    return FG.svg(
      text(280, 16, "Three groups of symptoms", label("fg-ta", "middle", 14)) +
      col(10, "Positive", "added to experience", ["hallucinations", "delusions", "disorganized speech", "disorganized behavior"], "fg-fill-b") +
      col(195, "Negative", "taken away", ["flat expression", "low motivation", "reduced speech", "social withdrawal"], "fg-fill-a") +
      col(380, "Cognitive", "thinking difficulties", ["attention", "working memory", "planning", "processing speed"], "fg-fill-c"),
      "Three columns listing positive symptoms, negative symptoms and cognitive symptoms of schizophrenia", { w: 560, h: 184 });
  })();
  const risk = (() => {
    const c = chart({ x: [0, 5.2], y: [0, 55], pad: { l: 52, r: 16, t: 28, b: 56 } });
    const vals = [[0.2, 1, "general"], [1.2, 9, "sibling"], [2.2, 13, "child (1 parent)"], [3.2, 17, "fraternal twin"], [4.2, 48, "identical twin"]];
    return c.wrap(c.axes({ ylabel: "lifetime risk (%)", origin: false, yticks: [[10], [20], [30], [40], [50]] }) +
      vals.map(([x, v], i) => c.rect(x, 0, x + 0.8, v, ["fg-fill-a", "fg-fill-b", "fg-fill-c", "fg-fill-d", "fg-fill-b"][i]) + c.text(x + 0.4, v + 3.5, v + "%", label("fg-t", "middle", 12)) + c.text(x + 0.4, -6, vals[i][2], label("fg-tm", "middle", 9))).join(""),
      "A bar chart of lifetime risk of schizophrenia: about one percent in the general population, nine percent for a sibling, thirteen percent for a child of one affected parent, seventeen percent for a fraternal twin and forty eight percent for an identical twin");
  })();
  FIGURES["schizophrenia-symptoms-causes-course"] = [
    { section: "Key ideas", caption: "Positive, negative and cognitive symptoms.", svg: clusters },
    { section: "Worked examples", caption: "Lifetime risk rises with genetic relatedness but is not 100% even for identical twins (Gottesman, 1991).", svg: risk },
  ];

  const overlap = (() => {
    const c = chart({ x: [-3.2, 4], y: [0, 0.5], pad: { l: 20, r: 16, t: 28, b: 44 } });
    const pdf = (m) => (x) => Math.exp(-0.5 * (x - m) ** 2) / Math.sqrt(2 * Math.PI);
    return c.wrap(c.axes({ xlabel: "symptom improvement (standard deviations)", origin: false, xticks: [[-2], [0], [2], [4]], yticks: [] }) +
      c.curve(pdf(0), "fg-b", { from: -3.2, to: 4 }) + c.curve(pdf(0.5), "fg-a", { from: -3.2, to: 4 }) +
      c.line(0, 0, 0, pdf(0)(0), "fg-grid", true) + c.line(0.5, 0, 0.5, pdf(0.5)(0.5), "fg-grid", true) +
      c.text(-0.9, 0.46, "control", label("fg-tb", "end", 11)) + c.text(1.6, 0.46, "treated (d = 0.5)", label("fg-ta", "start", 11)),
      "Two overlapping bell curves, a control group and a treated group shifted by half a standard deviation, showing that a medium effect size still leaves large overlap");
  })();
  const bias = (() => {
    const c = chart({ x: [0, 3], y: [0, 110], pad: { l: 52, r: 16, t: 28, b: 56 } });
    return c.wrap(c.axes({ ylabel: "trials with positive results (%)", origin: false, yticks: [[25], [50], [75], [100]] }) + c.rect(0.4, 0, 1.2, 51, "fg-fill-a") + c.rect(1.6, 0, 2.4, 94, "fg-fill-b") +
      c.text(0.8, 57, "51%", label("fg-t", "middle", 13)) + c.text(2.0, 100, "94%", label("fg-t", "middle", 13)) +
      c.text(0.8, -9, "all trials registered", label("fg-tm", "middle", 10)) + c.text(2.0, -9, "published literature", label("fg-tm", "middle", 10)),
      "A bar chart from Turner and colleagues: about fifty one percent of all registered antidepressant trials were positive, while about ninety four percent of the published literature was positive");
  })();
  FIGURES["evidence-for-treatments-trials-effect-sizes"] = [
    { section: "Key ideas", caption: "A medium effect size (d = 0.5): the groups overlap a great deal.", svg: overlap },
    { section: "Worked examples", caption: "Publication bias: published antidepressant trials looked more positive than all trials (Turner and colleagues, 2008).", svg: bias },
  ];
})();
