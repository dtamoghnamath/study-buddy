// Built-in topics (Psychology, undergraduate, batch 3: personality and individual differences): the Big Five,
// psychodynamic theories, the trait versus situation debate, intelligence and testing.
(() => {
  const { chart, text, line, arrow, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "big-five-personality-traits",
      subject: "Psychology",
      stage: "Undergraduate",
      title: "The Big Five: Structure, Stability and Prediction",
      keywords: ["big five personality traits", "five factor model", "openness conscientiousness extraversion agreeableness neuroticism", "ocean personality", "lexical hypothesis", "neo pi r", "costa and mccrae", "rank order stability", "maturity principle", "hexaco model", "personality and life outcomes"],
      theoryHeading: "Theory and evidence",
      intro: [
        "A **trait** is a relatively stable pattern of thinking, feeling and behaving that differs from person to person. The **Big Five** (or five-factor model) is the most widely used scheme for describing the main dimensions along which personality traits vary.",
        "The five dimensions are **openness to experience**, **conscientiousness**, **extraversion**, **agreeableness** and **neuroticism** (emotional instability), remembered by the acronym OCEAN. Each is a continuous scale, not a type: most people score somewhere in the middle.",
        "The model was not invented from a theory. It emerged from analyzing how people describe each other, and it has been tested for stability, heritability and the ability to predict real-life outcomes.",
      ],
      key: [
        "**Openness:** curiosity, imagination, willingness to try new ideas. **Conscientiousness:** organization, self-discipline, dependability.",
        "**Extraversion:** sociability, energy, positive emotion. **Agreeableness:** trust, cooperation, kindness. **Neuroticism:** a tendency toward anxiety, anger and low mood.",
        "**Lexical hypothesis:** the most important personality differences are encoded in language, so factor-analyzing trait words should reveal the main dimensions.",
        "**Rank-order stability:** whether people keep their position relative to others over time. It is fairly high in adulthood. **Mean-level change** is the average shift of the whole group with age.",
        "**Facets:** each broad factor is made of narrower traits. For example, extraversion includes warmth, assertiveness and activity level.",
      ],
      theory: [
        "**Factor analysis.** Traits are found by asking many people to rate themselves (or others) on many descriptions, then finding which ratings go together. Ratings that correlate strongly form a factor. Five factors repeatedly give a good summary, though the exact number depends on the method and on how many items are included.",
        "**Five-factor theory (Costa and McCrae).** The traits are **basic tendencies** rooted largely in biology, while behavior and attitudes are **characteristic adaptations** that develop as the person interacts with the environment.",
        "**Stability and change.** Traits are fairly stable, yet they are not fixed. Rank-order stability rises from childhood to middle age. On average, people become somewhat more conscientious, agreeable and emotionally stable from young adulthood into middle age, which is called the **maturity principle**.",
        "**Limits of the model.** It describes traits but does not by itself explain where they come from. Alternative models, such as **HEXACO**, add a sixth factor, honesty-humility. Most data come from self-report questionnaires, which can be affected by faking and by differing interpretations of the items.",
      ],
      proofs: [
        "**The lexical approach (1936 to 1981).** Allport and Odbert went through an English dictionary in 1936 and found about $4{,}500$ words describing stable personal traits. Cattell reduced them with early factor analysis, Tupes and Christal found five recurring factors in several samples in 1961, and Goldberg named them the \"Big Five\" in 1981. The finding that independent researchers using different samples converged is the main evidence for the model.",
        "**Questionnaires and agreement between raters (1980s and 1990s).** Costa and McCrae built the NEO Personality Inventory, first for neuroticism, extraversion and openness and later for all five factors. Scores based on self-report agree reasonably well with ratings by spouses and peers, which suggests the scales capture something visible to other people, not only self-image.",
        "**Cross-cultural replication (2005).** McCrae and Terracciano had observers rate a typical person from their culture in about $50$ cultures. The five-factor structure appeared in most of them. Not every culture fits: Gurven and colleagues (2013) found a weaker five-factor structure among the Tsimane, a forager-farmer population in Bolivia, which suggests that the structure partly depends on the kind of society and the way tests are given.",
        "**Rank-order stability across the lifespan (2000).** Roberts and DelVecchio combined results from many longitudinal studies. Correlations between trait scores measured years apart were about $.31$ in childhood, $.54$ in college years, $.64$ around age $30$ and a plateau of about $.74$ between ages $50$ and $70$. Traits become more stable with age, yet even in middle age the correlation is well below $1$.",
        "**Mean-level change (2006).** Roberts, Walton and Viechtbauer combined $92$ longitudinal studies. On average, conscientiousness, emotional stability and social dominance rose in young adulthood. This pattern is consistent with the maturity principle, in which taking on work and family roles encourages these traits.",
        "**Heritability (1990s onward).** Twin and adoption studies, such as those by Jang, Livesley and Vernon (1996), estimate that about $40\\%$ to $50\\%$ of the variation in each Big Five trait is associated with genetic differences. Shared family environment contributes little, while non-shared experiences and measurement error account for the rest. Heritability describes a population and does not mean a trait cannot change.",
        "**Prediction of outcomes (1991 to 2007).** Barrick and Mount's meta-analysis (1991) found that conscientiousness predicts job performance across many occupations. Roberts and colleagues (2007) reviewed studies showing that personality predicts mortality, divorce and occupational attainment, with effects comparable to those of socioeconomic status and cognitive ability. In the Terman study, children rated as more conscientious lived longer on average (Friedman and colleagues, 1993). All of these are correlations of modest size.",
      ],
      example: [
        "A person who plans each week in advance, rarely misses deadlines and keeps a tidy desk would score high on **conscientiousness**.",
        "Someone who worries a lot, feels nervous before ordinary events and takes a long time to recover from criticism would score high on **neuroticism**.",
        "A raw score of $30$ on a scale where the population mean is $24$ and the standard deviation is $6$ gives $z = (30 - 24)/6 = 1$, about the $84$th percentile.",
      ],
      mistakes: [
        "Treating the Big Five as **types**. They are continuous dimensions, and most people are in the middle on most of them.",
        "Treating **neuroticism** as a diagnosis or as a moral judgment. It is a normal trait dimension, and the name is historical.",
        "Assuming that **extraversion** means being talkative all the time or that introverts are shy. Shyness is about fear of social evaluation, while introversion is about lower preference for stimulation and social contact.",
        "Concluding that a trait is **fixed** because it is heritable or stable. Traits show systematic changes across adulthood and respond to life events.",
      ],
      formulas: [
        "OCEAN: Openness, Conscientiousness, Extraversion, Agreeableness, Neuroticism",
        "$z = \\dfrac{x - \\mu}{\\sigma}$ places a score relative to the population mean",
        "rank-order stability: correlation of scores over time, $r$ from about $.3$ (childhood) to $.7$ (late adulthood)",
        "maturity principle: conscientiousness, agreeableness and emotional stability rise with age",
      ],
      deep: {
        intro: [
          "**Measurement.** Self-report scales ask people to rate statements such as \"I am the life of the party\" on a scale from strongly disagree to strongly agree. Items belonging to a factor are summed or averaged. Each scale should be **reliable** (consistent) and **valid** (measure what it intends).",
          "**Applications.** Personality scores are used in research on health, careers and relationships. Their use in hiring is controversial because of faking and because the predictive effects are modest.",
          "**What they do and do not explain.** The Big Five summarize patterns in how people differ. They do not tell us why someone behaves a certain way on a particular day, which is the topic of the trait versus situation debate.",
        ],
        key: [
          "**Reliability** is consistency of a measurement. **Validity** is whether it measures what it claims to measure.",
          "**Social desirability** and **faking** are ways in which people present an ideal self on questionnaires.",
          "**Effect sizes** for personality and life outcomes are typically correlations of about $.1$ to $.3$, which matter for populations more than for predicting a single person.",
        ],
        example: [
          "**Reliability.** The same person retaking a questionnaire a few weeks later gets nearly the same score.",
          "**Faking.** An applicant answers that they never feel anxious because they believe the employer prefers calm candidates.",
          "**Effect size.** A correlation of $.2$ between conscientiousness and job performance explains only $4\\%$ of the variation ($r^2 = .04$), yet it is useful across thousands of workers.",
        ],
        mistakes: [
          "Using one questionnaire score to decide something important about one person.",
          "Assuming that a trait predicts behavior in every situation. Traits predict **average** behavior across situations best.",
          "Comparing mean scores of cultural groups without checking whether the items mean the same in each culture.",
        ],
        formulas: [
          "variance explained: $r^2$",
          "valid: measures what it claims; reliable: consistent",
          "personality $\\to$ outcomes: usually $r \\approx .1$ to $.3$",
        ],
      },
      quiz: [
        mc("Basics", "The Big Five trait that includes organization and self-discipline is", "conscientiousness", ["openness", "agreeableness", "extraversion"], "Dependable and goal-directed."),
        mc("Basics", "The acronym OCEAN stands for", "the five personality dimensions", ["five brain regions", "five stages of development", "five cultural values"], "Openness to neuroticism."),
        mc("Key ideas", "The lexical hypothesis says the most important personality differences", "are encoded in everyday language", ["are found only in brain scans", "appear only in childhood", "are unrelated to words"], "So trait words can be analyzed."),
        mc("Key ideas", "Rank-order stability refers to", "whether people keep their position relative to others over time", ["the average change of the whole group", "the number of traits", "the speed of testing"], "Mean-level change is different."),
        mc("Worked examples", "On a scale with mean $24$ and standard deviation $6$, a score of $30$ has a $z$-score of", "1", ["6", "0", "-1"], "$(30-24)/6$."),
        mc("Worked examples", "A person who is nervous before ordinary events and slow to recover from criticism is probably high in", "neuroticism", ["openness", "agreeableness", "conscientiousness"], "Emotional instability."),
        mc("Worked examples", "A correlation of $.2$ explains what percentage of the variation?", "4%", ["20%", "2%", "40%"], "$r^2 = .04$.", true),
        mc("Theory and evidence", "Roberts and DelVecchio found rank-order stability of traits", "rose with age and reached a plateau in middle age", ["fell steadily with age", "was perfect in childhood", "was zero in adulthood"], "From about .3 to .7."),
        mc("Theory and evidence", "The maturity principle says that from young adulthood into middle age people on average become more", "conscientious, agreeable and emotionally stable", ["neurotic and closed", "disagreeable", "impulsive"], "Roberts, Walton and Viechtbauer."),
        mc("Theory and evidence", "Twin studies suggest that the heritability of Big Five traits is roughly", "40% to 50%", ["0%", "10%", "100%"], "And it is a population estimate.", true),
        mc("Common mistakes", "The Big Five describe people as", "positions on continuous dimensions", ["five separate types", "fixed categories", "diagnoses"], "Most people are in the middle."),
        mc("Common mistakes", "A heritable and fairly stable trait", "can still change over a lifetime", ["cannot change", "must be learned", "is a disorder"], "Mean levels shift with age."),
        mc("Common mistakes", "Introversion is the same as shyness", "false: shyness involves fear of social evaluation", ["true", "true for adults only", "true for children only"], "They are different constructs.", true),
        mc("Quick reference", "The HEXACO model adds a sixth factor called", "honesty-humility", ["intelligence", "creativity", "power"], "A competing model."),
        mc("Quick reference", "In five-factor theory, behaviors and attitudes are called", "characteristic adaptations", ["basic tendencies", "types", "facets"], "They develop with experience."),
      ],
    },
    {
      id: "psychodynamic-theories-evidence",
      subject: "Psychology",
      stage: "Undergraduate",
      title: "Psychodynamic Theories: Freud, His Successors and the Evidence",
      keywords: ["psychodynamic theories", "freud personality theory", "id ego superego", "defense mechanisms", "psychosexual stages", "unconscious mind", "jung collective unconscious", "adler inferiority complex", "neo freudians", "rorschach inkblot test", "falsifiability of freud", "cognitive unconscious"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Psychodynamic theories** view behavior as shaped by powerful inner forces, many of them **unconscious**, and by conflicts between those forces. They began with Sigmund Freud's **psychoanalysis** at the end of the nineteenth century and were revised by later thinkers.",
        "Freud's ideas shaped twentieth-century culture and clinical practice more than any other personality theory. Their scientific standing is mixed: some ideas have been developed and supported in modern forms, while others are unsupported or hard to test.",
        "A balanced view asks which parts of the theory generate testable claims, which of those claims have been tested, and what has survived.",
      ],
      key: [
        "**Unconscious:** mental processes outside awareness that influence thoughts, feelings and behavior.",
        "**Structural model:** the **id** seeks immediate satisfaction (pleasure principle), the **ego** deals with reality (reality principle) and the **superego** is the internalized moral standard.",
        "**Defense mechanisms:** unconscious strategies, such as repression, denial, projection, displacement and rationalization, that reduce anxiety caused by conflict.",
        "**Psychosexual stages:** Freud proposed oral, anal, phallic, latency and genital stages. Conflict in a stage can lead to **fixation**.",
        "**Neo-Freudians:** Jung (collective unconscious, archetypes), Adler (inferiority and striving for superiority) and Horney (basic anxiety, culture) changed or rejected parts of Freud's theory.",
      ],
      theory: [
        "**Conflict.** Behavior results from compromises between the id's impulses, the superego's prohibitions and the demands of the external world, which the ego must balance. Anxiety is a signal that a conflict is not being handled.",
        "**Defense mechanisms.** Anna Freud systematized them. **Repression** pushes a thought out of awareness, **projection** attributes one's own unacceptable impulse to someone else, **displacement** redirects an impulse to a safer target, **reaction formation** replaces a feeling by its opposite, **rationalization** invents acceptable reasons and **sublimation** channels an impulse into an acceptable activity.",
        "**Development.** Early experience was seen as crucial, and the theory linked adult traits to childhood conflicts. Later **object relations theory** and **attachment theory** kept the emphasis on early relationships while dropping Freud's drive-based stages.",
        "**Method and its problems.** Freud's theory grew from case studies of patients who were mostly from one culture and social class. Many claims are flexible enough to explain any outcome, which makes them hard to **falsify**. Karl Popper cited this as an example of a doctrine that is not scientifically testable.",
      ],
      proofs: [
        "**Case studies (1895).** Breuer and Freud's *Studies on Hysteria* described patients whose symptoms seemed to ease when they recalled and talked about forgotten events (the case of \"Anna O.\" was the best known). These reports inspired the theory, but they were based on the therapist's interpretations and later accounts questioned how much the patients actually improved.",
        "**Thought suppression (1987).** Wegner asked participants not to think of a white bear while verbalizing their thoughts, and then to think of it freely. People who had tried to suppress the thought later thought about it more than people who had not tried. This supports the idea that pushing thoughts away has costs, but it is a conscious effort and not repression of the Freudian kind.",
        "**The cognitive unconscious (1977 onward).** Nisbett and Wilson reviewed studies suggesting that people often cannot report the true causes of their behavior. Research on implicit memory and priming supports unconscious processing. This differs from Freud's unconscious, which is full of motives and conflicts, because the modern view is mostly of fast, automatic processes.",
        "**Defense mechanisms in development.** Cramer's studies using stories told by children and adolescents suggested that younger children rely more on denial, while older children and adolescents use projection and identification more. This supports the idea that defenses exist and change with development, although it relies on interpretation of stories and does not prove the Freudian explanation of their causes.",
        "**Projective tests (2003).** In the Rorschach, people say what they see in inkblots, and the answers are scored. Wood, Nezworski, Lilienfeld and Garb reviewed the research and concluded that many Rorschach scores have poor validity for diagnosing personality or most disorders. Some scores, such as those for disordered thinking, appear more useful.",
        "**Recovered memories (1995).** Loftus and Pickrell told adults that they had been lost in a shopping mall as a child, an event that did not happen, using accounts from relatives. About a quarter of the participants came to \"remember\" it. This shows that memories can be created, which makes it hard to rely on a recovered memory in therapy as evidence of repressed trauma.",
        "**Overall assessment (1998).** Westen reviewed the evidence and argued that several ideas have empirical support, including unconscious processes, the role of childhood in adult personality and conflicting feelings, while many specific Freudian claims, such as the psychosexual stages and drive theory, do not. Meta-analyses of psychodynamic psychotherapy (for example Shedler, 2010) report benefits comparable to other therapies for several conditions, although critics point to differences in study quality.",
      ],
      example: [
        "A student angry at a teacher snaps at a younger sibling at home: **displacement**.",
        "A person who feels strong attraction to a colleague and behaves with exaggerated hostility toward them: **reaction formation**.",
        "A person who is dishonest at work says everybody does it: **rationalization**.",
      ],
      mistakes: [
        "Saying that psychodynamic theory is simply **wrong**, or that it is simply proven. Different parts have very different support.",
        "Treating the **cognitive unconscious** (automatic processing) as identical to Freud's unconscious (hidden wishes).",
        "Assuming the **Rorschach** is useless for everything or accurate for everything. Its validity depends on which score and what is being predicted.",
        "Believing that **case studies** can prove a causal theory. They suggest hypotheses that need controlled tests.",
      ],
      formulas: [
        "id: pleasure principle; ego: reality principle; superego: moral standards",
        "conflict $\\to$ anxiety $\\to$ defense mechanism",
        "falsifiable claim: can be shown wrong by some possible observation",
        "psychosexual: oral $\\to$ anal $\\to$ phallic $\\to$ latency $\\to$ genital",
      ],
      deep: {
        intro: [
          "**Jung, Adler and Horney.** Carl Jung proposed a **collective unconscious** containing universal images called archetypes. Alfred Adler emphasized feelings of **inferiority** and striving for competence and social connection. Karen Horney stressed **basic anxiety** from insecure childhood and emphasized social and cultural influences, disagreeing with Freud's view of women.",
          "**Contemporary descendants.** Modern psychodynamic work focuses on relationships and the self, and links to attachment research and to studies of emotion regulation and implicit processes.",
          "**Evaluation.** A useful test of a theory is whether it makes **risky predictions** that could fail. Parts of psychodynamic theory that do so have been tested, and parts that explain every outcome have not.",
        ],
        key: [
          "**Archetype (Jung):** a universal pattern or image, such as the hero or the mother, said to be inherited.",
          "**Inferiority and compensation (Adler):** feelings of inferiority motivate striving for improvement.",
          "**Object relations:** the idea that early relationships create mental images that shape later relationships.",
        ],
        example: [
          "**Compensation.** A child who feels physically weak works unusually hard at schoolwork.",
          "**Object relations.** An adult expects people to reject them because a caregiver was inconsistent.",
          "**Risky prediction.** A theory that predicts attachment styles from caregiver behavior can be tested against observed outcomes.",
        ],
        mistakes: [
          "Attributing Freud's own views to every psychodynamic thinker. Later theorists disagreed with him strongly.",
          "Judging a theory only by its least testable ideas, or only by its most testable ones.",
          "Believing that popular and influential means supported by evidence.",
        ],
        formulas: [
          "Jung: personal unconscious + collective unconscious",
          "Adler: inferiority $\\to$ compensation $\\to$ striving",
          "test of a theory: risky prediction that could fail",
        ],
      },
      quiz: [
        mc("Basics", "In Freud's structural model, the part that seeks immediate satisfaction is the", "id", ["ego", "superego", "persona"], "The pleasure principle."),
        mc("Basics", "Freud's theory emphasized the importance of", "unconscious processes", ["only conscious choices", "only genes", "only reinforcement"], "Hidden wishes and conflicts."),
        mc("Key ideas", "Attributing your own unacceptable impulse to another person is", "projection", ["displacement", "repression", "sublimation"], "A defense mechanism."),
        mc("Key ideas", "The ego operates by the", "reality principle", ["pleasure principle", "moral principle", "death principle"], "It balances the id and superego."),
        mc("Worked examples", "A student angry at a teacher snaps at a younger sibling. This is", "displacement", ["rationalization", "projection", "sublimation"], "The target changes."),
        mc("Worked examples", "Behaving with exaggerated hostility toward someone you are attracted to is", "reaction formation", ["denial", "displacement", "regression"], "A feeling replaced by its opposite."),
        mc("Worked examples", "Saying that cheating is fine because everybody does it is", "rationalization", ["sublimation", "repression", "projection"], "An acceptable reason invented.", true),
        mc("Theory and evidence", "In Wegner's white bear study, people who had tried to suppress the thought later", "thought about it more", ["thought about it less", "forgot it completely", "were unaffected"], "A rebound effect."),
        mc("Theory and evidence", "Loftus and Pickrell showed that", "some people can come to remember an event that never happened", ["all memories are accurate", "no memory can be false", "children cannot remember"], "About a quarter did."),
        mc("Theory and evidence", "Karl Popper's criticism of psychoanalysis was that its claims are", "hard to falsify", ["too specific", "too recent", "too simple"], "Flexible enough to fit any outcome.", true),
        mc("Common mistakes", "The cognitive unconscious of modern psychology is", "mostly automatic processing, not hidden wishes", ["identical to Freud's unconscious", "the id", "dreams only"], "A different concept."),
        mc("Common mistakes", "Case studies can", "suggest hypotheses that need controlled tests", ["prove causal theories", "replace experiments", "measure reliability"], "They lack controls."),
        mc("Common mistakes", "Psychodynamic theory is best described as", "partly supported and partly untested or unsupported", ["entirely proven", "entirely disproved", "irrelevant to modern psychology"], "Different ideas fare differently.", true),
        mc("Quick reference", "Jung's universal inherited images are called", "archetypes", ["facets", "schemas", "defenses"], "In the collective unconscious."),
        mc("Quick reference", "Adler emphasized feelings of", "inferiority and the drive to compensate", ["the pleasure principle", "oral fixation", "collective unconscious"], "A neo-Freudian view."),
      ],
    },
    {
      id: "trait-versus-situation-debate",
      subject: "Psychology",
      stage: "Undergraduate",
      title: "Trait Versus Situation: The Person-Situation Debate",
      keywords: ["person situation debate", "trait versus situation", "personality coefficient", "mischel personality and assessment", "cross situational consistency", "aggregation principle", "if then situation behavior signatures", "cognitive affective personality system", "strong and weak situations", "whole trait theory", "hartshorne and may honesty"],
      theoryHeading: "Theory and evidence",
      intro: [
        "Do people have stable personalities that predict what they will do, or does behavior depend mainly on the situation? This question, called the **person-situation debate**, was prominent in personality psychology from the late $1960$s to the $1990$s.",
        "The debate began when Walter Mischel reviewed the evidence in $1968$ and concluded that correlations between trait scores and behavior in a particular situation rarely exceeded about $.30$. Critics of traits used this number to argue that situations matter more.",
        "The debate was largely resolved by agreeing that **both matter**, and that the interesting question is how they combine.",
      ],
      key: [
        "**Cross-situational consistency:** whether a person acts the same way in different situations.",
        "**Personality coefficient:** the name Mischel gave to the typical correlation of about $.30$ between a trait measure and a single behavior.",
        "**Aggregation:** averaging behavior over many occasions or situations produces much more reliable and predictive scores than a single observation.",
        "**Person-by-situation interaction:** the effect of a situation depends on who the person is, and people choose and change their situations.",
        "**If-then signatures:** stable patterns in how a person's behavior varies across situations, such as being friendly with peers but defensive with authority.",
      ],
      theory: [
        "**The situationist challenge.** Mischel argued that behavior varies across situations more than trait theories predict, so traits are weak predictors of what someone will do in a given case. Classic studies of obedience and conformity seemed to show that ordinary situations can overpower individual differences.",
        "**Aggregation and reliability.** One behavior is a noisy sample of a trait. Averaging over many occasions cancels the noise, which raises the correlation with a trait measure. The Spearman-Brown formula describes this: for $k$ occasions with single-occasion reliability $r$, the reliability of the average is $\\dfrac{kr}{1 + (k-1)r}$.",
        "**Effect sizes.** Funder and Ozer showed that the effects of situational variables in famous experiments were also around $r = .3$ to $.4$, similar to the personality coefficient. So neither person nor situation is stronger in general: both explain a modest share of the variation in a single behavior.",
        "**Interactionism and the cognitive-affective personality system (Mischel and Shoda).** Personality is expressed in stable **if-then** patterns: the same person responds differently to different situations, in a consistent way. This reconciles variability with stability, because the variability itself characterizes the person.",
      ],
      proofs: [
        "**Honesty in children (1928).** Hartshorne and May tested thousands of schoolchildren in tasks that allowed lying, cheating and stealing. Correlations between different honesty tests were low, often around $.2$. This became a main piece of evidence that behavior is not consistent across situations.",
        "**Mischel's review (1968).** In *Personality and Assessment*, Mischel summarized studies relating trait scores to behavior and found typical correlations below about $.30$. The book argued that traits are weak predictors, which started the debate.",
        "**Aggregation (1979).** Epstein had participants record their behavior and feelings every day for weeks. Correlations between single days were low, but correlations between averages across many days were high. This showed that stable individual differences exist but are visible only when averaged over many occasions.",
        "**Situational effects are also modest (1983).** Funder and Ozer converted the results of well-known social psychology experiments, including studies of obedience and bystander intervention, to correlations and found values of about $.3$ to $.4$. This undercuts the argument that situations are far more powerful than traits.",
        "**If-then signatures (1994).** Shoda, Mischel and Wright observed children at a summer camp for several weeks, recording behavior in different kinds of situations (for example when teased by a peer or warned by an adult). Children differed in their average level of aggression and also in a stable pattern of when they were aggressive. One child could be more aggressive when warned by an adult but not when teased by a peer, and another the reverse.",
        "**Traits as density distributions (2001).** Fleeson had participants rate their own behavior several times a day over about two weeks. Within one person, extraversion varied widely from moment to moment, yet each person's average was stable and differed from other people's averages. Traits describe the center of a person's distribution of behavior, not a constant level.",
        "**Strong situations.** Mischel also noted that in **strong situations**, such as a funeral or a fire drill, almost everyone behaves similarly, so personality differences show up little. In **weak situations** such as an unstructured party, individual differences show more.",
      ],
      example: [
        "A student's honesty is measured once, by whether they cheat on a single test. The prediction from a trait score is weak, as in the single-occasion case.",
        "If one occasion has reliability $r = .30$, the average of $k = 10$ occasions has reliability $\\dfrac{10(.30)}{1 + 9(.30)} = \\dfrac{3}{3.7} \\approx .81$.",
        "A child who is aggressive when teased by peers but not when warned by adults shows an **if-then signature**.",
      ],
      mistakes: [
        "Concluding that traits do not exist because behavior varies across situations. Averages across situations are stable.",
        "Concluding that situations are always **stronger** than traits. Their typical effect sizes are similar in size.",
        "Treating a trait score as a prediction for one specific behavior. It predicts **average** behavior better than a single act.",
        "Forgetting that people **choose and shape** their situations, so the two cannot be cleanly separated.",
      ],
      formulas: [
        "personality coefficient: $r \\approx .30$",
        "variance explained by $r = .30$: $r^2 = .09$ (about $9\\%$)",
        "Spearman-Brown: $\\dfrac{kr}{1 + (k-1)r}$",
        "behavior = person $\\times$ situation (interaction)",
      ],
      deep: {
        intro: [
          "**Whole trait theory (Fleeson and Jayawickreme).** Traits have both a **descriptive** side (the distribution of a person's states) and an **explanatory** side (social-cognitive mechanisms that produce the states). It combines the trait and process views.",
          "**Choosing situations.** People select, evoke and shape their situations: an extravert tends to go to parties, which in turn raises their sociability.",
          "**Practical lesson.** For a decision about one person, look at a **pattern** of behavior across occasions and situations, not a single sample.",
        ],
        key: [
          "**Situation selection:** people choose environments that fit their traits.",
          "**Evocation:** people's traits cause others to respond to them in certain ways.",
          "**Behavioral signature:** the characteristic profile of a person's behavior across situations.",
        ],
        example: [
          "**Selection.** A curious person chooses a job with new challenges.",
          "**Evocation.** A friendly person gets friendly responses, which makes them more friendly.",
          "**Signature.** A manager who is warm with colleagues but harsh with customers has a stable pattern.",
        ],
        mistakes: [
          "Treating person and situation as separate causes when they influence each other.",
          "Judging a person's character from one observation.",
          "Assuming a different behavior in a new situation means the person has no stable traits.",
        ],
        formulas: [
          "average over occasions: reduces noise, raises $r$",
          "if situation A then behavior X; if situation B then behavior Y",
          "selection and evocation: person shapes the situation",
        ],
      },
      quiz: [
        mc("Basics", "The person-situation debate asks whether behavior is mainly determined by", "stable traits or by the situation", ["age or gender", "brain size", "IQ only"], "And the answer is both."),
        mc("Basics", "Mischel's personality coefficient is about", ".30", ["1.0", ".90", "0"], "A typical trait-behavior correlation."),
        mc("Key ideas", "Averaging behavior over many occasions makes the measure", "more reliable and more predictive", ["less reliable", "invalid", "unrelated to traits"], "Noise cancels out."),
        mc("Key ideas", "An if-then signature is a", "stable pattern of how behavior varies across situations", ["single behavior", "personality disorder", "IQ score"], "Mischel and Shoda."),
        mc("Worked examples", "If single-occasion reliability is $.30$, the average of $10$ occasions has reliability about", ".81", [".30", ".50", "1.5"], "$10(.30)/(1+9(.30))$."),
        mc("Worked examples", "A correlation of $.30$ explains about what share of the variation?", "9%", ["30%", "3%", "90%"], "$r^2 = .09$."),
        mc("Worked examples", "A child aggressive when teased by peers but not when warned by adults shows", "an if-then signature", ["a lack of traits", "random behavior", "a strong situation"], "Stable variation.", true),
        mc("Theory and evidence", "Hartshorne and May found correlations between different honesty tests that were", "low", ["perfect", "negative", "above .9"], "Behavior varied across situations."),
        mc("Theory and evidence", "Funder and Ozer found the effects of famous situational experiments were about", "the same size as the personality coefficient", ["ten times larger", "zero", "negative"], "Around .3 to .4."),
        mc("Theory and evidence", "In Fleeson's study, each person's average level of a trait across days was", "stable and differed between people", ["identical for everyone", "random", "zero"], "Despite large moment-to-moment variation.", true),
        mc("Common mistakes", "Behavior varying across situations means traits", "can still be stable when averaged", ["do not exist", "are genetic only", "are learned only"], "The variation can itself be stable."),
        mc("Common mistakes", "A trait score is best used to predict", "average behavior across occasions", ["one specific act", "future salary exactly", "all situations equally"], "Aggregation helps."),
        mc("Common mistakes", "Situations are always stronger than traits", "false: their typical effect sizes are similar", ["true", "true for adults", "true for children"], "Funder and Ozer.", true),
        mc("Quick reference", "In a strong situation, such as a fire drill, people", "behave similarly whatever their traits", ["differ most", "show the most personality", "ignore instructions"], "Differences show up little."),
        mc("Quick reference", "Choosing environments that fit your traits is called", "situation selection", ["aggregation", "attribution", "reactance"], "People shape their situations."),
      ],
    },
    {
      id: "intelligence-testing-iq",
      subject: "Psychology",
      stage: "Undergraduate",
      title: "Intelligence and Testing: g, IQ and What Tests Predict",
      keywords: ["intelligence testing", "g factor general intelligence", "spearman g", "cattell horn carroll theory", "iq score", "mental age", "deviation iq", "wechsler scales", "flynn effect", "heritability of intelligence", "multiple intelligences gardner", "triarchic theory sternberg", "intelligence test scores and group differences"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Intelligence** is the ability to learn from experience, reason, solve problems and adapt to new situations. Psychologists measure it with **intelligence tests**, which give a score that shows how a person compares with others of the same age.",
        "Intelligence tests are among the most thoroughly studied tools in psychology and also among the most controversial because of how they have been used. A good understanding needs both the evidence about what they measure and predict and the evidence about their limits.",
        "Three questions organize this topic: what is the structure of intelligence, how are tests built and scored, and what do the scores predict and how are they affected by genes and environment?",
      ],
      key: [
        "**General intelligence (g):** Spearman's name for the shared factor behind performance on all kinds of mental tests, because scores on different tests correlate positively.",
        "**Hierarchical models:** the Cattell-Horn-Carroll model has **g** at the top, broad abilities such as fluid reasoning, crystallized knowledge, memory and processing speed below it, and narrow skills at the bottom.",
        "**IQ:** originally mental age divided by chronological age times $100$. Modern tests use a **deviation IQ**, which gives the mean $100$ and the standard deviation $15$.",
        "**Reliability and validity:** a good test gives consistent scores and predicts what it should, such as school and job performance.",
        "**Flynn effect:** average scores rose by about $3$ points per decade in many countries during the twentieth century.",
      ],
      theory: [
        "**Structure.** Spearman found that people who do well on one test tend to do well on others, which he explained by a general factor **g** plus factors specific to each task. Other theorists proposed several separate abilities. Today's hierarchical view combines them: g at the top, broad abilities below.",
        "**Alternative theories.** Gardner proposed multiple intelligences (for example musical, bodily and interpersonal) and Sternberg proposed analytical, creative and practical intelligence. These are popular, but tests of them show that the measured abilities are not independent of g, and the evidence for separate intelligences is limited.",
        "**Test construction.** A test must be **standardized** (given under the same conditions to a large representative sample, which creates norms), **reliable** and **valid**. A score is interpreted by comparison with the norm group, and a deviation IQ expresses it in standard deviations from the mean.",
        "**Genes and environment.** The heritability of IQ in twin and adoption studies rises with age, from about $40\\%$ in childhood to $60\\%$ or more in adulthood, but environments matter and the Flynn effect shows that average scores can change within a few generations.",
      ],
      proofs: [
        "**Spearman's g (1904).** Spearman found that school marks and sensory discrimination tasks correlated positively, which he called the positive manifold, and used it to argue for a general factor. The positive manifold has been replicated many times.",
        "**Binet and Simon (1905).** Binet and Simon developed a set of tasks to find schoolchildren who needed extra help, and expressed results as a **mental age**. Stern suggested dividing mental age by chronological age, and Terman's Stanford-Binet (1916) popularized IQ in the United States. The army tests of $1917$ were given to about $1.7$ million recruits and showed that tests could be given to groups, but they also led to misuse, including claims used to support eugenics policies.",
        "**Hierarchy (1993).** Carroll reanalyzed more than $400$ data sets of mental test scores and proposed a three-stratum model: narrow abilities, broad abilities and general intelligence. Together with the work of Cattell and Horn, it forms the Cattell-Horn-Carroll model that underlies many modern tests.",
        "**Predicting school (2007).** Deary and colleagues followed more than $70{,}000$ English children. Intelligence test scores at age $11$ correlated about $.8$ with national exam results at $16$ once measurement error was taken into account. Intelligence is among the best single predictors of educational achievement, though it does not explain most of the differences in effort, interest and opportunity.",
        "**Predicting work and health (1998 and later).** Schmidt and Hunter summarized research showing that general mental ability predicts job performance with a correlation of about $.5$, higher for complex jobs. In the Scottish Mental Survey, higher intelligence at age $11$ was associated with a greater chance of survival to old age (Whalley and Deary, 2001). These are correlations, and many third factors, such as education and health behavior, may contribute.",
        "**The Flynn effect (1984, 1987).** Flynn compared test norms across decades and found rises of about $3$ points per decade in many countries. The rise is too fast to be genetic, so it points to environmental causes such as schooling, nutrition and familiarity with abstract thinking. More recently, a study of Norwegian men (Bratsberg and Rogeberg, 2018) found that scores fell for cohorts born after the mid-1970s, and that the decline appeared within families, which also points to environmental causes.",
        "**Heritability rises with age (2010).** Haworth and colleagues combined twin studies from several countries and estimated heritability of about $41\\%$ at age $9$, $55\\%$ at $12$ and $66\\%$ at $17$. One interpretation is that people increasingly select and create environments matching their genetic tendencies. A heritability estimate applies to a population in a particular environment, and a high heritability within a group says nothing on its own about the causes of differences between groups.",
        "**Stereotype threat (1995).** Steele and Aronson reported that Black students performed worse on a difficult verbal test when it was presented as diagnostic of ability, compared with when it was not. Later studies have had mixed results and some failed to replicate the effect, so its size and generality are still debated.",
      ],
      example: [
        "A child with a mental age of $10$ and a chronological age of $8$ has a ratio IQ of $\\dfrac{10}{8} \\times 100 = 125$.",
        "On a test with mean $100$ and standard deviation $15$, a score of $115$ has $z = 1$, which is about the $84$th percentile.",
        "A rise of $3$ points per decade means that a person scoring $100$ on today's norms would score about $109$ on norms from $30$ years ago.",
      ],
      mistakes: [
        "Believing that an IQ score measures **all** of intelligence, or all of what matters for success. Tests predict school and many jobs moderately well, but much else matters.",
        "Treating a score as a **fixed** number. Scores have measurement error (typically several points) and can change.",
        "Reading a **heritability** of $50\\%$ as meaning that $50\\%$ of one person's intelligence comes from genes. It describes variation in a population.",
        "Assuming that **group differences** in average scores are explained by heritability within groups. Environment can differ between groups and has been shown to change scores, as the Flynn effect demonstrates.",
      ],
      formulas: [
        "ratio IQ $= \\dfrac{\\text{mental age}}{\\text{chronological age}} \\times 100$",
        "deviation IQ: mean $100$, standard deviation $15$",
        "$z = \\dfrac{\\text{IQ} - 100}{15}$",
        "Flynn effect: about $+3$ points per decade",
      ],
      deep: {
        intro: [
          "**Fluid and crystallized abilities.** Fluid reasoning is solving new problems without relying on learned knowledge. Crystallized knowledge is the stock of facts and skills gained through experience. Fluid abilities tend to decline earlier in adulthood while crystallized knowledge can keep growing.",
          "**Test bias and fairness.** A test is biased if it predicts differently for different groups or if the items work differently. Language and cultural familiarity can matter. No test is entirely free of culture, even those based on shapes and patterns.",
          "**Ethics.** Test scores affect education, employment and, in some countries, legal decisions. They should be used with other information and with attention to their measurement error.",
        ],
        key: [
          "**Standard error of measurement:** the typical size of the error in one score, usually a few points.",
          "**Predictive validity:** how well a score predicts a later outcome.",
          "**Culture-fair tests:** attempts to reduce cultural content, such as pattern-matching tasks, which do not eliminate group differences in scores.",
        ],
        example: [
          "**Measurement error.** A reported IQ of $105$ with an error of about $\\pm 5$ could reasonably be between $100$ and $110$.",
          "**Predictive validity.** A test given in childhood predicts exam results years later.",
          "**Bias.** A vocabulary item that refers to a sport played only in one country is unfair to people elsewhere.",
        ],
        mistakes: [
          "Comparing two scores that differ by a few points as if the difference were meaningful.",
          "Using a test given in a language the person does not speak well as a measure of ability.",
          "Making a high-stakes decision on a single test score.",
        ],
        formulas: [
          "observed score $=$ true score $+$ error",
          "reliable: small error; valid: predicts the outcome it claims to",
          "fluid: new problems; crystallized: accumulated knowledge",
        ],
      },
      quiz: [
        mc("Basics", "Spearman's g refers to", "a general factor underlying performance on many mental tests", ["a specific skill", "a type of memory", "a personality trait"], "From the positive manifold."),
        mc("Basics", "Modern IQ tests are scored with a mean of", "100", ["0", "50", "15"], "And a standard deviation of 15."),
        mc("Key ideas", "In the Cattell-Horn-Carroll model, g is", "at the top of a hierarchy of abilities", ["the narrowest skill", "unrelated to other abilities", "a personality trait"], "Broad abilities below it."),
        mc("Key ideas", "The Flynn effect is the rise in average IQ scores of about", "3 points per decade", ["30 points per decade", "0.3 points per decade", "3 points per year"], "In the twentieth century."),
        mc("Worked examples", "A child with mental age $10$ and chronological age $8$ has a ratio IQ of", "125", ["80", "100", "180"], "$(10/8) \\times 100$."),
        mc("Worked examples", "A deviation IQ of $115$ (mean $100$, standard deviation $15$) is a $z$-score of", "1", ["15", "0", "2"], "$(115-100)/15$."),
        mc("Worked examples", "A reported IQ of $105$ with measurement error of about $\\pm 5$ could be between", "100 and 110", ["105 and 115", "95 and 100", "exactly 105"], "Scores are estimates.", true),
        mc("Theory and evidence", "Deary and colleagues found IQ at age $11$ and exam results at $16$ were correlated about", ".8", [".1", "0", "-.5"], "After correcting for measurement error."),
        mc("Theory and evidence", "The Flynn effect is too fast to be explained by", "genetic change", ["better nutrition", "schooling", "more abstract thinking"], "So environment is involved."),
        mc("Theory and evidence", "Twin studies suggest that heritability of IQ", "rises from childhood to adulthood", ["falls with age", "is zero", "is 100%"], "About 41% to 66% from age 9 to 17.", true),
        mc("Common mistakes", "A heritability of 50% means", "50% of the variation in a population is associated with genes", ["50% of one person's intelligence is genetic", "intelligence cannot change", "environment does not matter"], "It is a population statistic."),
        mc("Common mistakes", "A person's IQ score is", "an estimate with measurement error", ["a fixed number", "a measure of all ability", "unaffected by the test"], "Scores vary a little."),
        mc("Common mistakes", "High heritability within a group", "does not by itself explain differences between groups", ["explains group differences", "proves genetic causes", "means environment is irrelevant"], "Different environments can matter.", true),
        mc("Quick reference", "Gardner proposed", "multiple intelligences", ["g", "the Flynn effect", "mental age"], "Evidence for separate intelligences is limited."),
        mc("Quick reference", "A test given under the same conditions to a large representative sample to make norms is", "standardized", ["projective", "heritable", "subjective"], "Needed for comparisons."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const bigFive = (() => {
    const rows = [["Openness", "curious, imaginative", "conventional, practical", "fg-fill-a"], ["Conscientiousness", "organized, disciplined", "spontaneous, careless", "fg-fill-b"], ["Extraversion", "sociable, energetic", "reserved, quiet", "fg-fill-c"], ["Agreeableness", "trusting, cooperative", "skeptical, competitive", "fg-fill-d"], ["Neuroticism", "anxious, moody", "calm, even-tempered", "fg-fill-b"]];
    let inner = text(280, 16, "The Big Five (OCEAN): each is a scale, not a type", label("fg-ta", "middle", 14)) + text(225, 40, "high scorers", label("fg-tm", "middle", 11)) + text(425, 40, "low scorers", label("fg-tm", "middle", 11));
    rows.forEach(([name, hi, lo, cls], i) => {
      const y = 50 + i * 38;
      inner += rect(10, y, 120, 30, cls, 8) + text(70, y + 20, name, label("fg-t", "middle", 11)) + text(225, y + 20, hi, label("fg-t", "middle", 11)) + text(425, y + 20, lo, label("fg-t", "middle", 11));
    });
    return FG.svg(inner, "A table of the five personality dimensions, openness, conscientiousness, extraversion, agreeableness and neuroticism, with typical descriptions of high and low scorers", { w: 560, h: 250 });
  })();
  const stability = (() => {
    const c = chart({ x: [0, 4], y: [0, 100], pad: { l: 52, r: 16, t: 28, b: 56 } });
    return c.wrap(c.axes({ ylabel: "stability (correlation × 100)", origin: false, yticks: [[25], [50], [75], [100]] }) + c.rect(0.2, 0, 0.9, 31, "fg-fill-a") + c.rect(1.1, 0, 1.8, 54, "fg-fill-b") + c.rect(2.0, 0, 2.7, 64, "fg-fill-c") + c.rect(2.9, 0, 3.6, 74, "fg-fill-d") +
      c.text(0.55, 36, ".31", label("fg-t", "middle", 12)) + c.text(1.45, 59, ".54", label("fg-t", "middle", 12)) + c.text(2.35, 69, ".64", label("fg-t", "middle", 12)) + c.text(3.25, 79, ".74", label("fg-t", "middle", 12)) +
      c.text(0.55, -9, "childhood", label("fg-tm", "middle", 10)) + c.text(1.45, -9, "college", label("fg-tm", "middle", 10)) + c.text(2.35, -9, "age 30", label("fg-tm", "middle", 10)) + c.text(3.25, -9, "age 50-70", label("fg-tm", "middle", 10)),
      "A bar chart of rank-order stability of personality traits by age: about point three one in childhood, point five four in college, point six four at thirty and point seven four between fifty and seventy");
  })();
  FIGURES["big-five-personality-traits"] = [
    { section: "Key ideas", caption: "The five dimensions and what high and low scorers are like.", svg: bigFive },
    { section: "Worked examples", caption: "Traits become more stable with age (Roberts and DelVecchio, 2000; approximate).", svg: stability },
  ];

  const structural = (() => {
    const box = (x, y, w, h, t, d, cls) => rect(x, y, w, h, cls, 10) + text(x + w / 2, y + 24, t, label("fg-t", "middle", 13)) + text(x + w / 2, y + 44, d, label("fg-tm", "middle", 10));
    return FG.svg(
      text(260, 16, "Freud's structural model", label("fg-ta", "middle", 14)) +
      box(180, 30, 160, 56, "Superego", "moral standards, guilt", "fg-fill-d") +
      box(20, 120, 160, 56, "Id", "wants now (pleasure principle)", "fg-fill-b") +
      box(340, 120, 160, 56, "Reality", "demands of the world", "fg-fill-c") +
      box(180, 120, 160, 56, "Ego", "mediates (reality principle)", "fg-fill-a") +
      arrow(260, 88, 260, 118, "fg-ink") +
      text(260, 202, "Conflict produces anxiety; the ego uses defense mechanisms to reduce it.", label("fg-t", "middle", 11)),
      "A diagram of the id, ego and superego: the ego sits between the id, the superego and the demands of reality", { w: 520, h: 214 });
  })();
  const defenses = (() => {
    const rows = [["Repression", "pushing a thought out of awareness"], ["Projection", "seeing your own impulse in someone else"], ["Displacement", "redirecting an impulse to a safer target"], ["Reaction formation", "acting the opposite of the real feeling"], ["Rationalization", "inventing acceptable reasons"], ["Sublimation", "channeling an impulse into a valued activity"]];
    let inner = text(280, 16, "Common defense mechanisms", label("fg-ta", "middle", 14));
    rows.forEach(([a, b], i) => { const y = 30 + i * 34; inner += rect(10, y, 140, 28, i % 2 ? "fg-fill-b" : "fg-fill-a", 8) + text(80, y + 19, a, label("fg-t", "middle", 11)) + text(162, y + 19, b, label("fg-t", "start", 11)); });
    return FG.svg(inner, "A list of six defense mechanisms, repression, projection, displacement, reaction formation, rationalization and sublimation, each with a short description", { w: 560, h: 240 });
  })();
  FIGURES["psychodynamic-theories-evidence"] = [
    { section: "Key ideas", caption: "The ego balances the id, the superego and reality.", svg: structural },
    { section: "Worked examples", caption: "Six defense mechanisms and what each does.", svg: defenses },
  ];

  const aggregation = (() => {
    const c = chart({ x: [0, 20], y: [0, 1.15], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const rel = (k) => (k * 0.3) / (1 + (k - 1) * 0.3);
    return c.wrap(c.axes({ xlabel: "number of occasions averaged (k)", ylabel: "reliability of the average", origin: false, xticks: [[5], [10], [15], [20]], yticks: [[0.25], [0.5], [0.75], [1]] }) + c.curve((k) => rel(Math.max(k, 1)), "fg-a", { from: 1, to: 20 }) +
      c.text(2.2, 0.2, "one occasion: .30", label("fg-tb", "start", 11)) + c.text(10.5, 0.72, "10 occasions: .81", label("fg-tb", "start", 11)),
      "A curve showing that the reliability of an average of many occasions rises from point three for one occasion to about point eight one for ten occasions and about point nine for twenty");
  })();
  const signatures = (() => {
    const c = chart({ x: [0, 4], y: [0, 10.5], pad: { l: 52, r: 16, t: 28, b: 56 } });
    return c.wrap(c.axes({ ylabel: "aggression (illustrative)", origin: false, yticks: [[5], [10]] }) +
      c.rect(0.2, 0, 0.6, 8, "fg-fill-a") + c.rect(0.65, 0, 1.05, 2, "fg-fill-b") +
      c.rect(1.4, 0, 1.8, 2, "fg-fill-a") + c.rect(1.85, 0, 2.25, 8, "fg-fill-b") +
      c.text(0.62, -1, "teased by peer", label("fg-tm", "middle", 10)) + c.text(1.82, -1, "warned by adult", label("fg-tm", "middle", 10)) +
      c.text(3.6, 9, "Child A", label("fg-ta", "start", 11)) + c.text(3.6, 7.6, "Child B", label("fg-tb", "start", 11)),
      "A grouped bar chart for two children: Child A is highly aggressive when teased by a peer but not when warned by an adult, and Child B shows the opposite, so both have the same average");
  })();
  FIGURES["trait-versus-situation-debate"] = [
    { section: "Key ideas", caption: "Averaging many occasions raises reliability (Spearman-Brown, one occasion has reliability .30).", svg: aggregation },
    { section: "Worked examples", caption: "Two children with the same average but opposite if-then signatures (illustrative).", svg: signatures },
  ];

  const normal = (() => {
    const c = chart({ x: [55, 145], y: [0, 0.03], pad: { l: 20, r: 16, t: 28, b: 44 } });
    const pdf = (x) => Math.exp(-0.5 * ((x - 100) / 15) ** 2) / (15 * Math.sqrt(2 * Math.PI));
    return c.wrap(c.axes({ xlabel: "IQ score", origin: false, xticks: [[70], [85], [100], [115], [130]], yticks: [] }) + c.curve(pdf, "fg-a", { from: 55, to: 145 }) +
      c.line(85, 0, 85, pdf(85), "fg-grid", true) + c.line(115, 0, 115, pdf(115), "fg-grid", true) + c.line(70, 0, 70, pdf(70), "fg-grid", true) + c.line(130, 0, 130, pdf(130), "fg-grid", true) +
      c.text(100, 0.006, "about 68% between 85 and 115", label("fg-tb", "middle", 11)) + c.text(57, 0.0255, "about 95% between 70 and 130", label("fg-ta", "start", 11)),
      "A bell curve of IQ scores centered at one hundred, with about sixty eight percent of people between eighty five and one hundred fifteen and about ninety five percent between seventy and one hundred thirty");
  })();
  const chc = (() => {
    const abilities = [["Fluid", "reasoning"], ["Crystallized", "knowledge"], ["Visual", "processing"], ["Memory", "and learning"], ["Speed", "processing"]];
    let inner = text(260, 16, "Cattell-Horn-Carroll hierarchy (simplified)", label("fg-ta", "middle", 14)) + rect(190, 28, 140, 36, "fg-fill-d", 10) + text(260, 51, "g (general)", label("fg-t", "middle", 13));
    abilities.forEach(([a, b], i) => { const x = 10 + i * 102; inner += line(260, 64, x + 46, 96, "fg-ink") + rect(x, 96, 92, 46, i % 2 ? "fg-fill-b" : "fg-fill-a", 8) + text(x + 46, 116, a, label("fg-t", "middle", 11)) + text(x + 46, 132, b, label("fg-tm", "middle", 10)); });
    inner += text(260, 168, "Broad abilities", label("fg-tb", "middle", 11)) + text(260, 188, "Below each: many narrow skills (such as vocabulary or spatial scanning).", label("fg-tm", "middle", 10));
    return FG.svg(inner, "A hierarchy with general intelligence g at the top, five broad abilities below it, fluid reasoning, crystallized knowledge, visual processing, memory and learning and processing speed, and narrow skills below them", { w: 520, h: 200 });
  })();
  FIGURES["intelligence-testing-iq"] = [
    { section: "Key ideas", caption: "A simplified view of the Cattell-Horn-Carroll hierarchy.", svg: chc },
    { section: "Worked examples", caption: "Deviation IQ: the mean is 100 and the standard deviation is 15.", svg: normal },
  ];
})();
