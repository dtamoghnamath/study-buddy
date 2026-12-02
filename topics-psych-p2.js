// Built-in topics (Psychology, high school): adolescence, aging, stress and coping, therapy
// approaches, observational learning, study strategies.
(() => {
  const { chart, text, line, arrow, circle, ellipse, rect, poly, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "adolescence-development",
      subject: "Psychology",
      stage: "High school",
      title: "Adolescence: Brain, Identity and Peers",
      keywords: ["adolescence", "teenage brain", "puberty", "identity formation", "erikson", "marcia identity statuses", "kohlberg moral development", "peer influence", "risk taking teens", "prefrontal cortex development", "identity versus role confusion"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Adolescence** is the transition between childhood and adulthood, from about age $10$ to the early twenties. It involves rapid changes in the **body** (puberty), the **brain**, **thinking**, **identity** and **relationships**.",
        "**Puberty** is driven by hormones: the brain signals the glands to raise sex hormones, causing growth spurts and sexual maturation. It begins about $10$-$11$ in girls and $11$-$12$ in boys on average, but the timing varies widely.",
        "Two parts of the brain mature on different schedules. The **limbic system** (emotion and reward) becomes very active early in adolescence, while the **prefrontal cortex** (planning, impulse control) keeps maturing into the mid-twenties. This mismatch helps explain why teens can be emotional and risk-seeking while still being capable of reasoning.",
      ],
      key: [
        "**Brain remodeling:** gray matter is **pruned** (unused connections are cut) and **myelination** speeds up signals, making the brain more efficient.",
        "**Erikson's stage:** the central task is **identity versus role confusion**: working out who you are, what you value and where you belong.",
        "**Marcia's identity statuses** combine two questions, whether you have explored alternatives and whether you have committed: **diffusion** (neither), **foreclosure** (committed without exploring), **moratorium** (exploring, not yet committed) and **achievement** (explored, then committed).",
        "**Kohlberg's moral reasoning:** **preconventional** (avoid punishment, get rewards), **conventional** (follow rules and expectations) and **postconventional** (principles of justice and rights). Many adolescents move from the first toward the second level.",
        "**Peers:** friends become increasingly important for support and also for influence, especially on risk-taking.",
      ],
      theory: [
        "**Dual-systems model.** Reward-seeking rises sharply in early adolescence, while cognitive control grows gradually. Risk-taking peaks when reward sensitivity is high and self-regulation is still developing, particularly in emotional situations or around peers.",
        "**Identity as a process.** Identity is not decided at once. Exploring roles, friendships, interests and beliefs is normal and healthy, and it continues into the twenties.",
        "**Not a universal storm.** Early views (G. Stanley Hall) described adolescence as inevitable \"storm and stress\", but most teens get along reasonably well with their families, although conflicts about autonomy and mood swings are more common than in other ages.",
        "**Context matters.** Culture, family, school and economic conditions shape adolescence. In some societies young people take on adult roles much earlier.",
      ],
      proofs: [
        "**Brain development evidence.** Longitudinal MRI scans (Jay Giedd and colleagues) following the same children for years show that gray matter in the frontal lobes peaks in early adolescence and then declines as connections are pruned, while white matter (myelin) increases into the twenties. The prefrontal cortex is among the last regions to reach adult structure.",
        "**Peers and risk-taking.** In an experiment (Gardner and Steinberg, $2005$; Chein and colleagues, $2011$), adolescents, college students and adults played a driving video game with yellow lights and crash risks, either alone or with friends watching. Adolescents took substantially more risks when friends were present, while adults' behavior changed little. Brain scans in the later study showed greater reward-area activity when peers were watching.",
        "**Kohlberg's dilemma.** In the Heinz dilemma, a man considers stealing a drug he cannot afford to save his dying wife. A preconventional answer says \"he will go to jail\", a conventional answer says \"a good husband helps his wife\", and a postconventional answer says \"the right to life outweighs property\". Kohlberg classified people by their **reasoning**, not by the choice they made.",
        "**Marcia's interviews ($1966$).** James Marcia interviewed college students about careers, religion and politics. Those who had explored and committed (identity achievement) showed higher self-esteem and better coping with stress than those in diffusion, supporting the idea that exploring leads to a more secure identity.",
        "**Evidence on the \"storm\" view.** Surveys of teens and parents find that most adolescents say they get along well with their parents and hold similar basic values. Conflict is more frequent in early adolescence but typically about everyday matters, not basic beliefs.",
        "**Policy applied.** Because teens' crash risk is especially high with passengers, many places use **graduated driver licensing**, which limits teen passengers and night driving for new drivers. Studies of these laws find reductions in fatal crashes among the youngest drivers.",
      ],
      example: [
        "A teenager who tries out a theater club, a robotics team and a part-time job before choosing is in a **moratorium** status.",
        "A student who plans to become a doctor only because her parents always said so, without considering other options, shows **foreclosure**.",
        "Two friends who would never run a red light alone may drive recklessly when racing each other, illustrating peer influence on risk-taking.",
      ],
      mistakes: [
        "Treating teens as simply irrational. They can reason as well as adults on many tasks when calm, but their self-control is more easily overcome in emotional or social situations.",
        "Assuming that all adolescents go through severe turmoil. Most do not.",
        "Thinking identity is settled in the teens. It keeps developing into adulthood.",
      ],
      formulas: [
        "limbic system matures early; prefrontal cortex into mid-$20$s",
        "Erikson: identity vs role confusion",
        "Marcia: diffusion, foreclosure, moratorium, achievement",
        "Kohlberg: preconventional, conventional, postconventional",
        "peers $\\uparrow$ risk-taking (teens, not adults)",
      ],
      deep: {
        intro: [
          "**Sleep and mood.** Teens' body clocks shift later, and sleep loss adds to mood problems, a link between this guide and the one on sleep.",
          "**Mental health.** Many mental health conditions, such as anxiety and depression, first appear in adolescence, so awareness and early help matter.",
          "**Strengths.** The same brain features that increase risk-taking support rapid learning, creativity and social bonds.",
        ],
        key: [
          "**Egocentrism in adolescence:** teens may feel as if everyone is watching them (the imaginary audience) or that their experiences are unique (the personal fable).",
          "**Autonomy and attachment:** teens seek independence while still benefiting from supportive parents, who remain an important base.",
          "**Social media** gives new ways of connecting and comparing, and effects depend on how it is used.",
        ],
        example: [
          "**Imaginary audience.** A student avoids a party because she is sure everyone will notice a small stain on her shirt.",
          "**Personal fable.** \"Accidents happen to other people\", a belief that can lower perceived risk.",
          "**Autonomy.** A parent who sets clear limits but listens to the teen's views often has fewer conflicts.",
        ],
        mistakes: [
          "Believing that teens do not need adult support. They still benefit from it.",
          "Blaming all teen behavior on hormones alone. Brain, social and cultural factors also matter.",
          "Using one study of a single culture to describe all adolescents.",
        ],
        formulas: [
          "imaginary audience; personal fable",
          "autonomy $+$ supportive parents",
          "behavior: biology $+$ psychology $+$ social context",
        ],
      },
      quiz: [
        mc("Basics", "Puberty is mainly driven by", "hormones", ["peer pressure", "school", "sleep"], "Sex hormones rise."),
        mc("Basics", "Which brain region keeps maturing into the mid-twenties?", "the prefrontal cortex", ["the cerebellum", "the brainstem", "the occipital lobe"], "Planning and impulse control."),
        mc("Key ideas", "Erikson's task for adolescence is", "identity versus role confusion", ["trust versus mistrust", "integrity versus despair", "industry versus inferiority"], "Working out who you are."),
        mc("Key ideas", "In Marcia's scheme, exploring without yet committing is called", "moratorium", ["foreclosure", "achievement", "diffusion"], "A period of exploration."),
        mc("Worked examples", "A student following her parents' plan without exploring other options shows", "foreclosure", ["moratorium", "diffusion", "achievement"], "Committed without exploring."),
        mc("Worked examples", "In the driving-game experiment, adolescents took more risks", "when friends were watching", ["when alone", "when adults watched", "after sleeping"], "Adults' behavior changed little."),
        mc("Worked examples", "A postconventional answer to the Heinz dilemma appeals to", "principles such as the right to life", ["fear of jail", "what a good husband does", "the law only"], "Kohlberg classified the reasoning.", true),
        mc("Theory and evidence", "MRI studies show that during adolescence gray matter is", "pruned while myelination increases", ["added only", "unchanged", "lost entirely"], "The brain becomes more efficient."),
        mc("Theory and evidence", "The dual-systems model says risk-taking peaks when", "reward sensitivity is high and self-control is still developing", ["both are mature", "reward sensitivity is low", "there are no peers"], "A mismatch in timing."),
        mc("Theory and evidence", "Surveys on the \"storm and stress\" view find that most teens", "get along reasonably well with their parents", ["reject all family values", "are in constant conflict", "avoid friends"], "Conflict is usually about everyday matters.", true),
        mc("Common mistakes", "Teens are", "capable of good reasoning but more easily swayed in emotional or social situations", ["unable to reason", "always rational", "identical to children"], "Context matters."),
        mc("Common mistakes", "Identity is", "a process that continues into adulthood", ["fixed by age $13$", "fixed at birth", "unimportant"], "Exploration continues."),
        mc("Common mistakes", "All adolescents experience severe turmoil", "false", ["true", "true for boys only", "true for girls only"], "Most do not.", true),
        mc("Quick reference", "Graduated driver licensing limits", "teen passengers and night driving for new drivers", ["all driving", "adult passengers", "daytime driving"], "It reduces crashes."),
        mc("Quick reference", "The belief that everyone is watching you is called the", "imaginary audience", ["personal fable", "identity crisis", "foreclosure"], "A form of adolescent egocentrism."),
      ],
    },
    {
      id: "aging-development",
      subject: "Psychology",
      stage: "High school",
      title: "Aging: Cognitive and Social Changes",
      keywords: ["aging", "fluid intelligence", "crystallized intelligence", "older adults", "late adulthood", "socioemotional selectivity", "seattle longitudinal study", "cognitive decline", "dementia versus normal aging", "wisdom", "life satisfaction older adults"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Aging** brings changes in the body, thinking and social life. Some abilities decline, some stay stable, and some improve. Many popular beliefs about older adults are inaccurate.",
        "Raymond Cattell distinguished two kinds of intelligence. **Fluid intelligence** is the ability to reason about new problems and think quickly (puzzles, new rules). **Crystallized intelligence** is accumulated knowledge and skills (vocabulary, facts, expertise).",
        "On average, fluid intelligence and processing speed **decline gradually** from early adulthood, while crystallized intelligence **holds steady or rises** into the sixties or seventies.",
      ],
      key: [
        "**Processing speed** slows with age, so older adults may need more time on complex tasks.",
        "**Memory:** remembering new events and names (episodic memory) declines more than general knowledge (semantic memory) and skills (procedural memory).",
        "**Emotional well-being** is often **higher** in older adulthood than in midlife. Older adults report fewer negative emotions on average and stay positive about their lives.",
        "**Socioemotional selectivity theory** (Laura Carstensen): when time seems limited, people prioritize emotionally meaningful goals and relationships over seeking new information or large networks.",
        "**Normal aging is not dementia.** Alzheimer's disease and other dementias involve serious loss of memory and function, and are not an inevitable part of aging.",
      ],
      theory: [
        "**Use it or lose it?** Staying mentally, physically and socially active is associated with slower decline, though some of the link may be because healthier people stay active. Exercise has good evidence for benefits to brain health.",
        "**Compensation.** Older adults often use experience and strategies to offset slower processing: for example, an experienced typist looks further ahead in the text.",
        "**Erikson's final stage:** **integrity versus despair**: reflecting on one's life and finding a sense of meaning or regret.",
        "**Cohort effects.** Differences between age groups measured at one time may reflect different life experiences (education, health, technology), not just aging, which is why longitudinal studies matter.",
      ],
      proofs: [
        "**The Seattle Longitudinal Study.** Warner Schaie tested thousands of adults repeatedly from $1956$ onward. He found that most mental abilities (vocabulary, verbal memory, spatial skills) peaked in middle adulthood, around the forties to sixties, not in the twenties, and that sharp declines typically appeared only in the seventies or later, and not for everyone. This shows that cross-sectional comparisons exaggerate the decline.",
        "**Cross-sectional versus longitudinal data.** Comparing different people of different ages at one time, young adults outperform older adults on many tests. But the older people also had less education and different environments (a cohort effect). Following the same people over time shows a much smaller average decline before the late sixties.",
        "**Processing speed.** On reaction-time tasks, adults in their seventies take on average noticeably longer than adults in their twenties, with a gradual slowing across adulthood. Yet in everyday expert tasks, such as typing or chess, experienced older adults often match younger people by using knowledge and strategies.",
        "**Emotional well-being across ages.** Large surveys, such as those of Carstensen and colleagues using experience sampling, find that older adults report positive emotions more often and negative emotions less often than younger adults. The result supports the view that older adults regulate emotions effectively and focus on meaningful goals.",
        "**Time horizons.** In studies where young adults are asked to imagine that they will be moving far away or have limited time left, their preferences shift toward close friends and family, like older adults. This supports socioemotional selectivity: the effect depends on perceived time left, not age itself.",
        "**Exercise and the brain.** In randomized trials, older adults assigned to a walking program for a year showed a small increase in hippocampal volume and better memory performance than a stretching control group (Erickson and colleagues, $2011$), suggesting that exercise helps brain health.",
      ],
      example: [
        "A grandfather solves a crossword quickly using his large vocabulary (crystallized) but finds a new smartphone interface confusing (fluid).",
        "A retired teacher chooses to spend time with a few close friends and family rather than going to large parties: a socioemotional selectivity pattern.",
        "A $70$-year-old pilot with decades of experience may compensate for slower reaction by anticipating problems early.",
      ],
      mistakes: [
        "Believing that mental decline is rapid and universal in old age. Most abilities change slowly, and many older adults remain sharp.",
        "Confusing normal forgetfulness with dementia. Dementia involves severe loss that interferes with daily life.",
        "Interpreting age differences in a single-time study as proof of aging effects, ignoring cohort effects.",
      ],
      formulas: [
        "fluid: declines gradually; crystallized: stable or rises",
        "processing speed slows with age",
        "well-being often higher in late adulthood",
        "socioemotional selectivity: limited time $\\to$ meaningful goals",
        "Erikson: integrity vs despair",
      ],
      deep: {
        intro: [
          "**Ageism.** Negative stereotypes about aging can harm older adults, and studies show that people primed with negative stereotypes perform worse on memory tests.",
          "**A longer life.** Life expectancy has risen greatly, so psychologists now study development across the entire lifespan, not only childhood.",
          "**Diversity.** People age very differently, with health, income, social support and genes all playing a role.",
        ],
        key: [
          "**Wisdom:** the ability to use knowledge and experience to make sound judgments about life's problems, which some older adults show but which is not automatic with age.",
          "**Dementia:** a decline severe enough to interfere with everyday life. Alzheimer's disease is the most common type, with plaques and tangles in the brain.",
          "**Social ties:** strong social support is linked to better health and longer life.",
        ],
        example: [
          "**Priming.** Older adults who read positive words about aging before a memory test did better, on average, than those primed with negative words.",
          "**Risk signs.** Repeatedly asking the same question within minutes or getting lost in a familiar place are signs that call for a medical evaluation.",
          "**Social support.** Older adults with regular visits from friends tend to report lower loneliness and better health.",
        ],
        mistakes: [
          "Assuming every older person has the same abilities and needs.",
          "Dismissing memory problems as \"just old age\" without seeking an evaluation when they interfere with life.",
          "Treating wisdom as something that automatically comes with age.",
        ],
        formulas: [
          "dementia interferes with daily life; normal aging does not",
          "stereotype priming can change performance",
          "social support $\\to$ better health",
        ],
      },
      quiz: [
        mc("Basics", "Crystallized intelligence is", "accumulated knowledge and skills", ["speed of thinking on new problems", "reaction time", "memory for names only"], "Like vocabulary."),
        mc("Basics", "Fluid intelligence", "declines gradually with age on average", ["rises until age $80$", "never changes", "is the same as vocabulary"], "Reasoning with new problems."),
        mc("Key ideas", "Compared with midlife, emotional well-being in older adulthood is often", "higher", ["lower", "identical", "impossible to measure"], "Fewer negative emotions on average."),
        mc("Key ideas", "Socioemotional selectivity theory says that when time seems limited people prioritize", "emotionally meaningful goals", ["new information", "large social networks", "risk-taking"], "Carstensen's theory."),
        mc("Worked examples", "A grandfather who does crosswords easily but is confused by a new phone interface shows", "strong crystallized but weaker fluid intelligence", ["dementia", "no intelligence", "strong fluid intelligence"], "Different abilities change differently."),
        mc("Worked examples", "An experienced older pilot who anticipates problems early is showing", "compensation", ["dementia", "foreclosure", "egocentrism"], "Experience offsets slower reactions."),
        mc("Worked examples", "A retired teacher choosing a few close friends over large parties fits", "socioemotional selectivity", ["identity diffusion", "learned helplessness", "cohort effects"], "Meaningful relationships come first.", true),
        mc("Theory and evidence", "The Seattle Longitudinal Study found that many abilities peak in", "middle adulthood", ["the twenties", "the eighties", "childhood"], "Not the twenties."),
        mc("Theory and evidence", "Cross-sectional studies can exaggerate decline because of", "cohort differences such as education", ["too large a sample", "random assignment", "double blinding"], "Different generations."),
        mc("Theory and evidence", "In randomized trials, a year of walking in older adults was linked to", "a small increase in hippocampal volume and better memory", ["no change", "shrinking brain regions", "worse sleep"], "Exercise helps the brain.", true),
        mc("Common mistakes", "Mental decline in old age is", "gradual and not universal", ["rapid and universal", "impossible", "limited to women"], "Many older adults stay sharp."),
        mc("Common mistakes", "Dementia is", "a serious loss that interferes with daily life, not normal aging", ["normal aging", "caused by age alone", "harmless forgetfulness"], "Seek evaluation."),
        mc("Common mistakes", "Age differences found in one-time studies may be due to", "cohort effects, not only aging", ["aging only", "chance only", "the equipment"], "Longitudinal data help.", true),
        mc("Quick reference", "Erikson's final stage is", "integrity versus despair", ["identity versus role confusion", "generativity versus stagnation", "trust versus mistrust"], "Reflecting on one's life."),
        mc("Quick reference", "Memory for new events and names (episodic) tends to", "decline more than general knowledge", ["improve most", "stay identical", "vanish quickly"], "Semantic memory holds up."),
      ],
    },
    {
      id: "stress-coping",
      subject: "Psychology",
      stage: "High school",
      title: "Stress, Coping and Health",
      keywords: ["stress", "coping", "general adaptation syndrome", "fight or flight", "cortisol", "stressors", "problem-focused coping", "emotion-focused coping", "social support", "life events stress", "appraisal", "stress and illness"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Stress** is the process by which we appraise and respond to events (**stressors**) that we see as challenging or threatening. A little stress can help performance, but long-lasting stress can harm health.",
        "The body's quick response is **fight or flight**: the **sympathetic nervous system** and the adrenal glands release adrenaline, raising heart rate and blood pressure and sending energy to muscles. A slower system, the **HPA axis** (hypothalamus-pituitary-adrenal), releases the hormone **cortisol**.",
        "Hans Selye described the **General Adaptation Syndrome (GAS)** in three stages: **alarm** (the body mobilizes), **resistance** (it copes while staying alert) and **exhaustion** (resources run out, and the risk of illness rises).",
      ],
      key: [
        "**Appraisal:** Richard Lazarus showed that stress depends on how we interpret an event: \"is it a threat, and do I have the resources to cope?\" The same exam can be a challenge for one student and a threat for another.",
        "**Coping strategies:** **problem-focused coping** acts on the stressor (making a study plan), while **emotion-focused coping** manages the feelings (talking to a friend, relaxing). Both can be useful, depending on whether the problem is controllable.",
        "**Social support** from friends and family buffers stress and is linked to better health.",
        "**Healthy coping:** exercise, enough sleep, relaxation and mindfulness, and humor. **Unhealthy coping:** avoidance, substance use and rumination can make things worse.",
        "**Chronic stress** can weaken immune function, raise blood pressure and affect mood and memory.",
      ],
      theory: [
        "**Stress and the immune system.** Short-term stress can briefly boost immunity, but chronic stress suppresses it through prolonged cortisol, making infections more likely and slowing healing.",
        "**Control matters.** Feeling a lack of control over a stressor makes it more harmful. Giving people more control, even a small amount, tends to reduce stress effects.",
        "**Optimal arousal.** Moderate stress improves performance (as in the Yerkes-Dodson pattern), but too much impairs it, which is why very high exam anxiety can lower scores.",
        "**Individual differences.** Genes, past experiences, personality and social resources all change how people respond to the same stressor.",
      ],
      proofs: [
        "**Stress and colds (Cohen, $1991$).** Healthy volunteers rated their stress and were then deliberately exposed to cold viruses in nose drops and quarantined. The rate of developing a cold rose steadily with stress, from about $27\\%$ in the lowest stress group to about $47\\%$ in the highest. Because exposure was controlled, the result is strong evidence that stress raises susceptibility.",
        "**Stress and wound healing.** Janice Kiecolt-Glaser and colleagues made small standard wounds on the arms of women caring for relatives with dementia and of matched controls. The wounds of the caregivers, who were under chronic stress, took about $24\\%$ longer to heal. This links chronic stress to slower immune-related healing.",
        "**Selye's rats.** Selye exposed rats to various harmful agents (cold, injury, toxins) and found the same pattern of physical changes (enlarged adrenal glands, shrunken thymus, ulcers) regardless of the agent. This led to the idea of a general stress response with alarm, resistance and exhaustion stages.",
        "**Life events scales.** Holmes and Rahe ($1967$) ranked life changes (death of a spouse, divorce, moving, and even happy events like marriage) by the readjustment they require. Scores were correlated with later illness, but the correlation is modest, and daily hassles and how events are appraised also matter.",
        "**Support as a buffer.** In studies of people facing the same stressor, those with more supportive relationships showed lower cortisol and blood pressure responses and lower rates of illness, supporting social support as a protective factor (though healthier people may also attract more support).",
        "**Mindfulness and exercise.** Randomized trials find that mindfulness programs and aerobic exercise reduce self-reported stress and anxiety on average, with small to moderate effects, supporting their use as coping tools.",
      ],
      example: [
        "Before a big test, a student's heart pounds and palms sweat: the fight-or-flight response, even though there is nothing to run from.",
        "A student overwhelmed by a project breaks it into steps (problem-focused) and talks to a friend about feeling anxious (emotion-focused).",
        "After weeks of finals, a student catches a cold, consistent with the link between chronic stress and weaker immunity.",
      ],
      mistakes: [
        "Believing that all stress is bad. Moderate stress can improve performance and motivation.",
        "Using only one coping style for every situation. Problem-focused works best when something can be changed, and emotion-focused when it cannot.",
        "Ignoring signs of chronic stress, such as persistent sleep trouble, headaches or loss of interest.",
      ],
      formulas: [
        "GAS: alarm $\\to$ resistance $\\to$ exhaustion",
        "fight or flight: adrenaline (fast); cortisol via HPA axis (slower)",
        "stress $=$ appraisal of demands vs resources",
        "problem-focused: change the stressor; emotion-focused: manage feelings",
        "colds: $27\\%$ (low stress) $\\to$ $47\\%$ (high stress)",
      ],
      deep: {
        intro: [
          "**Eustress and distress.** Selye distinguished positive stress (eustress), such as the excitement before a game, from harmful stress (distress).",
          "**Stress in daily life.** Daily hassles, such as traffic and conflicts, may affect health as much as rare major events.",
          "**Culture.** Sources of stress and acceptable ways of coping differ among cultures and communities.",
        ],
        key: [
          "**Tend-and-befriend:** Shelley Taylor proposed that under stress many people, especially women, seek social contact and care for others, not only fight or flight.",
          "**Resilience:** the ability to adapt well to adversity, supported by relationships, a sense of purpose and skills for coping.",
          "**Burnout:** a state of exhaustion and reduced effectiveness from long-term stress, common in demanding jobs and studies.",
        ],
        example: [
          "**Tend-and-befriend.** After a disaster, neighbors gather to help each other and share food.",
          "**Resilience.** A student who experiences a family move keeps friends through video calls and joins a new club, adapting well.",
          "**Burnout.** A student who works late every night for months feels constantly tired and cynical about school.",
        ],
        mistakes: [
          "Treating resilience as a fixed trait rather than something that can be developed.",
          "Waiting until burnout to seek help or rest.",
          "Assuming that the same coping strategy works for everyone.",
        ],
        formulas: [
          "eustress vs distress (Selye)",
          "resilience: adapting well to adversity",
          "burnout: exhaustion from prolonged stress",
        ],
      },
      quiz: [
        mc("Basics", "The fight-or-flight response is driven by", "the sympathetic nervous system and adrenaline", ["sleep", "the parasympathetic system only", "melatonin"], "A fast response."),
        mc("Basics", "Selye's three stages are", "alarm, resistance, exhaustion", ["anger, denial, acceptance", "birth, growth, decay", "stress, rest, repeat"], "The General Adaptation Syndrome."),
        mc("Key ideas", "Whether an event causes stress depends partly on", "how we appraise it", ["its size only", "the time of day only", "our age only"], "Lazarus's appraisal theory."),
        mc("Key ideas", "Making a study plan for a big test is", "problem-focused coping", ["emotion-focused coping", "avoidance", "denial"], "It acts on the stressor."),
        mc("Worked examples", "In Cohen's study the cold rate rose from about $27\\%$ to about", "$47\\%$", ["$30\\%$", "$60\\%$", "$90\\%$"], "From low to high stress."),
        mc("Worked examples", "Caregivers' wounds healed about", "$24\\%$ slower", ["$24\\%$ faster", "at the same rate", "twice as fast"], "Chronic stress and healing."),
        mc("Worked examples", "Talking to a friend about feeling anxious is", "emotion-focused coping", ["problem-focused coping", "avoidance", "a stressor"], "It manages feelings.", true),
        mc("Theory and evidence", "Chronic stress affects immunity through", "prolonged high cortisol", ["low adrenaline", "high melatonin", "extra sleep"], "It suppresses immune function."),
        mc("Theory and evidence", "Giving people more control over a stressor tends to", "reduce its harmful effects", ["increase its effects", "have no effect", "prevent appraisal"], "Control matters."),
        mc("Theory and evidence", "The Holmes and Rahe life events scale correlates with illness", "modestly", ["perfectly", "negatively", "not at all"], "Appraisal and hassles matter too.", true),
        mc("Common mistakes", "Is all stress bad?", "No, moderate stress can improve performance", ["Yes always", "Yes for adults", "Only in exams"], "Eustress."),
        mc("Common mistakes", "Problem-focused coping works best when the stressor", "can be changed", ["cannot be changed", "is imaginary", "is past"], "Otherwise use emotion-focused coping."),
        mc("Common mistakes", "Persistent sleep trouble and headaches during a stressful period are", "signs worth taking seriously", ["always normal", "meaningless", "proof of exhaustion stage only"], "Seek support.", true),
        mc("Quick reference", "The HPA axis releases the hormone", "cortisol", ["insulin", "melatonin", "oxytocin"], "A slower stress response."),
        mc("Quick reference", "Social support", "buffers stress", ["causes stress", "has no effect", "raises cortisol"], "Linked to better health."),
      ],
    },
    {
      id: "therapy-approaches",
      subject: "Psychology",
      stage: "High school",
      title: "Approaches to Psychological Therapy",
      keywords: ["psychotherapy", "therapy approaches", "psychodynamic therapy", "humanistic therapy", "client-centered therapy", "carl rogers", "behavior therapy", "systematic desensitization", "biomedical therapy", "therapeutic alliance", "effectiveness of therapy", "smith and glass", "eclectic approach"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Psychotherapy** is treatment of psychological problems through a relationship with a trained therapist. Different **approaches** rest on different ideas about why people suffer and how they change.",
        "**Psychodynamic therapy** (from Freud) explores unconscious conflicts and past experiences. **Humanistic therapy** (Carl Rogers) offers a supportive relationship so the person can grow. **Behavior therapy** applies learning principles to change behavior. **Cognitive therapy** changes unhelpful thinking, and the two are combined in **cognitive-behavioral therapy (CBT)**. **Biomedical therapy** uses medication or other medical treatments.",
        "Many therapists are **eclectic**: they combine techniques from different approaches to suit the client and the problem.",
      ],
      key: [
        "**Psychodynamic:** talking about feelings, memories and dreams to gain **insight**; the therapist interprets patterns and the relationship with the therapist.",
        "**Client-centered (Rogers):** the therapist shows **unconditional positive regard**, **empathy** and **genuineness**, and does not direct the client.",
        "**Behavior therapy:** **exposure** and **systematic desensitization** (relaxing while gradually facing a feared situation), and reinforcement of desired behavior.",
        "**CBT:** identifies and tests distorted thoughts and builds coping skills; it is short-term and structured and has strong evidence for anxiety, depression and other problems.",
        "**Biomedical:** antidepressants, anti-anxiety and antipsychotic drugs, and in severe cases electroconvulsive therapy (ECT) for depression that has not responded to other treatments.",
      ],
      theory: [
        "**The therapeutic alliance.** The quality of the relationship between client and therapist (trust, agreement on goals) predicts outcomes across all approaches, probably because it supports the person's willingness to try new things.",
        "**Common factors.** Features shared by therapies, such as hope, a plausible explanation of the problem, support and a chance to practice new ways of acting, may explain why different therapies often do about equally well.",
        "**Evidence-based practice.** Treatments should be chosen using the best research evidence, the therapist's expertise and the client's values and preferences.",
        "**Placebo and spontaneous recovery.** Some people improve without treatment or because they expect to, so good research compares therapy with control groups.",
      ],
      proofs: [
        "**The Smith and Glass meta-analysis ($1977$).** Mary Lee Smith and Gene Glass combined results from about $375$ studies of psychotherapy. They found an average effect size of about $0.68$ standard deviations, meaning that the average treated person was better off than about $75\\%$ of untreated people. This was early strong evidence that psychotherapy works.",
        "**Equivalence of therapies (the \"Dodo bird verdict\").** Many comparisons find that different well-established therapies produce similar average improvement for general problems, supporting the importance of common factors. But for specific disorders, such as phobias and panic disorder, exposure-based and CBT methods tend to have an advantage.",
        "**Evidence for exposure.** In trials of treatment for specific phobias, a single long session of gradual exposure leads many participants to approach the feared object that they previously avoided. This supports the behavioral idea that facing fear reduces it.",
        "**Rogers's conditions.** Studies of client-centered therapy found that clients who rated their therapists as more empathic, warm and genuine tended to improve more, supporting the importance of the relationship. Therapist empathy has a moderate relation with outcome in meta-analyses.",
        "**Drugs and therapy for depression.** Trials of mild to moderate depression generally find that CBT works about as well as antidepressant medication, and that for severe depression a combination of both is often best, as in the adolescent TADS study.",
        "**ECT.** For severe depression that has not responded to other treatments, ECT (a brief electrical stimulus under anesthesia) relieves symptoms in a substantial share of patients, but it can cause temporary memory problems, so it is reserved for serious cases.",
      ],
      example: [
        "A client with a fear of elevators works with a therapist to build a list of steps, from looking at a picture to riding one floor: systematic desensitization.",
        "A client who feels judged by everyone finds that a Rogerian therapist accepts what they say without criticism, which helps them express feelings openly.",
        "A person with panic attacks learns in CBT that their racing heart is not dangerous, and practices breathing and facing the sensations.",
      ],
      mistakes: [
        "Believing that therapy is only for people with severe disorders. It also helps people with everyday difficulties.",
        "Thinking that one approach is best for every problem. The best choice depends on the problem and the person.",
        "Expecting the therapist to give advice or fix the problem. In most approaches the client does much of the work.",
      ],
      formulas: [
        "psychodynamic: insight; humanistic: growth; behavioral: learning; CBT: thoughts and behavior; biomedical: medication",
        "Rogers: unconditional positive regard, empathy, genuineness",
        "therapeutic alliance predicts outcome",
        "Smith and Glass: effect size $\\approx0.68$ ($\\approx75\\%$ better off than untreated)",
        "eclectic: combine approaches",
      ],
      deep: {
        intro: [
          "**Who provides therapy.** Clinical psychologists, counselors, social workers and psychiatrists (medical doctors who can prescribe drugs) all provide mental health care, with different training.",
          "**Different formats.** Therapy may be individual, in a group, with families or couples, or online.",
          "**Getting help.** A school counselor or doctor can help someone find a therapist, and many communities have low-cost or free services.",
        ],
        key: [
          "**Group therapy** provides support and a chance to learn from others with similar problems.",
          "**Mindfulness-based therapies** teach acceptance of thoughts and feelings and are used for depression relapse prevention and anxiety.",
          "**Culturally sensitive therapy** takes the client's background, language and values into account.",
        ],
        example: [
          "**Group therapy.** Students with social anxiety practice conversations with each other and share tips.",
          "**Mindfulness.** A person learns to notice a worrying thought and let it pass instead of arguing with it.",
          "**Cultural fit.** A therapist who asks how family and community values shape the client's goals may build a stronger alliance.",
        ],
        mistakes: [
          "Giving up after one session. It can take time to find a good fit with a therapist.",
          "Stopping medication suddenly without medical advice.",
          "Assuming that someone seeing a therapist is weak. Seeking help is a sign of strength.",
        ],
        formulas: [
          "psychiatrists can prescribe; psychologists generally use psychotherapy",
          "group, family, individual formats",
          "good fit with therapist matters",
        ],
      },
      quiz: [
        mc("Basics", "Psychodynamic therapy emphasizes", "unconscious conflicts and past experiences", ["only current behavior", "medication", "exercise"], "It comes from Freud."),
        mc("Basics", "CBT combines", "cognitive and behavioral techniques", ["drugs and surgery", "dream analysis and hypnosis", "rest and diet"], "Thoughts and behavior."),
        mc("Key ideas", "Carl Rogers's client-centered therapy offers", "unconditional positive regard, empathy and genuineness", ["interpretations of dreams", "drugs", "rewards and punishments"], "A supportive relationship."),
        mc("Key ideas", "Systematic desensitization pairs relaxation with", "gradual exposure to a feared situation", ["punishment", "dream interpretation", "avoidance"], "A behavior therapy."),
        mc("Worked examples", "A client building a list of steps from looking at an elevator picture to riding one is doing", "systematic desensitization", ["psychoanalysis", "ECT", "client-centered therapy"], "Gradual exposure."),
        mc("Worked examples", "Learning that a racing heart is not dangerous is typical of", "CBT for panic disorder", ["psychodynamic therapy", "ECT", "hypnosis"], "Testing thoughts about sensations."),
        mc("Worked examples", "A therapist who accepts what a client says without criticism is showing", "unconditional positive regard", ["interpretation", "reinforcement", "desensitization"], "A Rogerian condition.", true),
        mc("Theory and evidence", "The Smith and Glass meta-analysis found the average treated person was better off than about", "$75\\%$ of untreated people", ["$5\\%$ of untreated people", "$50\\%$ of untreated people", "$100\\%$ of untreated people"], "Effect size about $0.68$."),
        mc("Theory and evidence", "Which factor predicts therapy outcomes across approaches?", "the therapeutic alliance", ["the therapist's age", "the length of the building's lease", "the number of sessions only"], "Trust and agreement on goals."),
        mc("Theory and evidence", "For mild to moderate depression, CBT generally works", "about as well as antidepressants", ["far worse than antidepressants", "far better than antidepressants", "not at all"], "Combination is often best for severe cases.", true),
        mc("Common mistakes", "Therapy is only for people with", "no one in particular: it also helps with everyday difficulties", ["severe disorders", "children", "adults only"], "A common misconception."),
        mc("Common mistakes", "The single best approach for all problems", "does not exist", ["is psychoanalysis", "is CBT", "is medication"], "It depends on the problem and the person."),
        mc("Common mistakes", "Stopping a prescribed medication suddenly should be", "avoided without medical advice", ["done at once", "done on weekends", "recommended"], "It can cause problems.", true),
        mc("Quick reference", "Psychiatrists differ from psychologists in that they", "are medical doctors who can prescribe drugs", ["cannot treat anyone", "only study animals", "only teach"], "Training differs."),
        mc("Quick reference", "An eclectic therapist", "combines techniques from several approaches", ["uses only one approach", "gives only advice", "avoids all techniques"], "Tailored to the client."),
      ],
    },
    {
      id: "observational-learning",
      subject: "Psychology",
      stage: "High school",
      title: "Observational Learning and Modeling",
      keywords: ["observational learning", "social learning theory", "modeling", "bandura", "bobo doll experiment", "vicarious reinforcement", "imitation", "mirror neurons", "media violence", "prosocial modeling", "attention retention reproduction motivation"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Observational learning** is learning by watching others. We pick up skills, habits, attitudes and emotions by observing **models**: parents, peers, teachers and people in the media.",
        "Albert Bandura's **social learning theory** says that learning does not require direct experience or reinforcement. It also depends on **cognition**: what we notice, remember and expect.",
        "Bandura identified four processes: **attention** (noticing the model), **retention** (remembering what was seen), **reproduction** (being able to do it) and **motivation** (wanting to, based on expected outcomes).",
      ],
      key: [
        "**Vicarious reinforcement and punishment:** we are more likely to copy behavior that we see rewarded, and less likely to copy behavior that we see punished.",
        "**Who we imitate:** models who are warm, skilled, powerful, similar to us or admired are copied more.",
        "**Learning versus performance:** we may learn a behavior by watching it but not perform it until there is a reason to.",
        "**Prosocial modeling:** people can also learn helping, sharing and courage by observation, and not only aggression.",
        "**Mirror neurons:** in monkeys, some neurons fire both when the animal performs an action and when it watches another do it. Their role in human imitation is debated.",
      ],
      theory: [
        "**Learning without reward.** Behaviorists believed that learning needs reinforcement of the learner's own actions. Observational learning shows that cognitive processes allow learning from others' consequences.",
        "**Self-efficacy.** Watching similar others succeed raises our belief that we can succeed too, which affects the goals we try.",
        "**Media effects.** Television, films and games can act as models. Research suggests that exposure to violent media is linked to small increases in aggressive thoughts and behavior on average, but the size of the effect and its causes are debated.",
        "**Cultural transmission.** Observation is how languages, customs and skills spread across generations and societies.",
      ],
      proofs: [
        "**The Bobo doll experiment ($1961$).** Bandura, Ross and Ross had nursery-school children watch an adult either attack an inflatable Bobo doll with a mallet and shouts, or play quietly with toys, or (control) see no model. Left alone with the doll, children who had seen the aggressive model imitated the specific acts, including the same words and hits. For boys, physical aggression toward the doll averaged roughly $38$ acts after the aggressive model, about $17$ with no model and about $1$-$2$ after the quiet model.",
        "**Vicarious reinforcement ($1965$).** Children saw a film in which the aggressive adult was rewarded, punished, or had no consequences. Children who saw the model rewarded or not punished imitated more than those who saw it punished. But when later offered a reward for copying the behavior, all groups showed that they had learned it, so the punishment affected performance and not learning.",
        "**Mirror neurons in monkeys.** In the $1990$s, Giacomo Rizzolatti and colleagues recorded from the premotor cortex of macaques and found neurons firing both when the monkey grasped an object and when it watched an experimenter do so. This suggests a brain mechanism linking action and observation, though how much it explains human imitation is disputed.",
        "**Real-world modeling.** A study of children who watched a calm adult fearlessly handle a dog found that fearful children approached dogs more after observing, and the effect lasted (Bandura, Grusec and Menlove, $1967$). This shows that modeling can be used to reduce fears.",
        "**Media violence research.** Experiments assign people to play violent or nonviolent video games and measure short-term aggression with tasks such as noise blasts, often finding small increases. Long-term correlational studies find small positive links between violent media use and aggression. Because effects are small and other factors matter, researchers disagree about how serious the harm is, but the evidence supports the idea that media act as models.",
        "**Prosocial effects.** Children who watched episodes of educational shows that model sharing and cooperation behaved more helpfully than those who watched neutral shows, supporting that positive models also teach.",
      ],
      example: [
        "A child watches an older sibling safely climb a ladder and then tries it, showing observational learning of a skill.",
        "A teenager sees a popular influencer rewarded with likes for a risky stunt and is more likely to try something similar: vicarious reinforcement.",
        "A student who watches a classmate give an excellent presentation and receive praise feels more confident to try it, an increase in self-efficacy.",
      ],
      mistakes: [
        "Believing that people copy everything they see. They imitate selectively depending on attention, memory, ability and motivation.",
        "Thinking that learning only occurs when a behavior is performed. We can learn by watching and perform later.",
        "Assuming that media violence is the only cause of aggression. It is one factor among many.",
      ],
      formulas: [
        "four processes: attention, retention, reproduction, motivation",
        "vicarious reinforcement increases imitation",
        "learning $\\ne$ performance",
        "models: warm, similar, skilled, admired $\\to$ copied more",
        "mirror neurons: fire for doing and watching (in monkeys)",
      ],
      deep: {
        intro: [
          "**A cognitive revolution.** Bandura's work helped move psychology beyond strict behaviorism by including mental processes.",
          "**Teaching with models.** Teachers and coaches use demonstrations because watching an expert makes complex skills easier to learn.",
          "**Social media.** Online platforms provide a vast supply of models, and what they reward shapes what people copy.",
        ],
        key: [
          "**Modeling in therapy:** therapists use modeling to help people overcome fears, as in watching others handle feared objects calmly.",
          "**Self-efficacy** is built from successes, watching similar others, encouragement and managing emotions.",
          "**Reciprocal determinism:** behavior, personal factors and the environment influence each other.",
        ],
        example: [
          "**Self-efficacy.** A student who sees a similar classmate improve with practice believes she can improve as well.",
          "**Therapy.** A child afraid of the dentist watches a peer calmly undergo a checkup first.",
          "**Reciprocal.** A confident student speaks up, gets positive responses, and becomes more confident.",
        ],
        mistakes: [
          "Ignoring the role of the learner's own beliefs and choices.",
          "Assuming that models only teach bad behavior.",
          "Believing that modeling is useful only for children.",
        ],
        formulas: [
          "self-efficacy: success, similar models, encouragement, emotion management",
          "reciprocal determinism: behavior, person, environment",
          "modeling used in therapy",
        ],
      },
      quiz: [
        mc("Basics", "Observational learning is learning by", "watching others", ["trial and error only", "punishment only", "sleeping"], "From models."),
        mc("Basics", "Bandura's four processes are attention, retention, reproduction and", "motivation", ["reflex", "reward only", "repetition"], "Wanting to do it."),
        mc("Key ideas", "Vicarious reinforcement means we imitate behavior that", "we see being rewarded", ["we are rewarded for directly", "is hidden", "is punished"], "Learning from others' consequences."),
        mc("Key ideas", "We are more likely to imitate models who are", "warm, similar or admired", ["ignored", "strangers only", "punished"], "Features of the model."),
        mc("Worked examples", "In Bandura's Bobo doll study, children who saw an aggressive model", "imitated the specific acts", ["were not affected", "refused to play", "became calm"], "Compared with controls."),
        mc("Worked examples", "In the $1965$ film study, children who saw the model punished later", "still showed they had learned the behavior when offered a reward", ["forgot everything", "performed more", "refused the reward"], "Punishment affected performance, not learning."),
        mc("Worked examples", "A child watches a calm adult handle a dog and loses some fear. This is", "modeling to reduce fear", ["classical conditioning only", "extinction by punishment", "a reflex"], "Bandura, Grusec and Menlove.", true),
        mc("Theory and evidence", "Mirror neurons in monkeys fire when the animal", "does an action and when it watches the action", ["sleeps", "eats only", "hears music"], "Their role in humans is debated."),
        mc("Theory and evidence", "Research on violent media finds links to aggression that are", "small on average and debated", ["large and certain", "zero", "negative"], "One factor among many."),
        mc("Theory and evidence", "Children who watched shows modeling sharing later behaved", "more helpfully", ["more aggressively", "the same", "less helpfully"], "Prosocial modeling works.", true),
        mc("Common mistakes", "People copy", "selectively, depending on attention, memory, ability and motivation", ["everything they see", "nothing they see", "only punished behavior"], "Four processes."),
        mc("Common mistakes", "Learning", "can occur without performance", ["always shows in behavior", "needs reinforcement every time", "is the same as performing"], "We may perform later."),
        mc("Common mistakes", "Media violence is", "one factor among many that may influence aggression", ["the only cause", "never relevant", "caused by mirror neurons alone"], "Avoid single-cause claims.", true),
        mc("Quick reference", "Self-efficacy is", "belief in one's ability to succeed", ["a type of model", "a neuron", "a punishment"], "Raised by watching similar others succeed."),
        mc("Quick reference", "Reciprocal determinism says behavior, personal factors and environment", "influence each other", ["are independent", "are the same", "never interact"], "A Bandura idea."),
      ],
    },
    {
      id: "study-strategies",
      subject: "Psychology",
      stage: "High school",
      title: "Study Strategies That Work: Testing, Spacing and Interleaving",
      keywords: ["study strategies", "testing effect", "retrieval practice", "spacing effect", "distributed practice", "interleaving", "elaboration", "desirable difficulties", "illusion of competence", "learning techniques", "how to study", "rereading"],
      theoryHeading: "Theory and evidence",
      intro: [
        "Cognitive psychology has tested which study methods actually work. Many popular methods (rereading, highlighting, cramming) feel productive but are **less effective** than others that feel harder.",
        "Two of the best-supported strategies are **retrieval practice** (testing yourself instead of just rereading) and **spacing** (spreading study over time instead of cramming).",
        "Other helpful strategies include **interleaving** (mixing different kinds of problems), **elaboration** (explaining ideas in your own words and connecting them to what you know) and **dual coding** (combining words with diagrams).",
      ],
      key: [
        "**The testing effect:** bringing information out of memory strengthens it more than putting it in again. Flashcards, practice problems and self-quizzing all count.",
        "**The spacing effect:** studying the same material in several shorter sessions with gaps leads to much better long-term retention than one long session.",
        "**Interleaving:** practicing a mix of problem types (for example, all kinds of math problems together) helps you learn to choose the right method.",
        "**Illusion of competence:** rereading makes material feel familiar, which we mistake for knowing it. Testing reveals what you do not really know.",
        "**Desirable difficulties:** conditions that make learning feel harder in the short term, such as spacing and testing, often improve long-term learning.",
      ],
      theory: [
        "**Why retrieval helps.** Recalling information strengthens and reorganizes memory pathways and makes it easier to retrieve again. It also gives feedback on what you need to review.",
        "**Why spacing helps.** Some forgetting happens between sessions, so retrieving the material again requires effort, which strengthens it. The best gap depends on how long you need to remember: a longer delay needs longer gaps.",
        "**Metacognition.** People are poor at judging their own learning, so strategies that give feedback, like quizzing, help guide study.",
        "**Limits.** These techniques take more effort and may lower performance on an immediate test, so students often avoid them even though they give better results later.",
      ],
      proofs: [
        "**The testing effect experiment (Roediger and Karpicke, $2006$).** Students read a passage and then either studied it again several times or took repeated recall tests without feedback. Five minutes later, the restudy group did slightly better. But one week later, the group that had been tested recalled about $61\\%$ of the material and the restudy group only about $40\\%$.",
        "**Spacing in experiments.** In many studies, people who learn material in two sessions separated by days recall more after a delay than those who study the same total time in one block. A large review (Cepeda and colleagues, $2006$) of hundreds of results found a clear benefit of spaced practice, with longer gaps better when the final test is farther away.",
        "**Ebbinghaus's forgetting curve.** Hermann Ebbinghaus found that memory for new material falls quickly at first and then levels off. Each review resets the curve at a higher level and makes it flatter, so a schedule of reviews at increasing intervals keeps knowledge high with less total time.",
        "**Interleaving in math.** In a study of math practice, students who solved mixed problems performed worse during practice than those who did blocks of one type, but a week later they scored much higher (about $63\\%$ versus $20\\%$ in one classic experiment by Rohrer and Taylor). They learned to pick the right method, not just apply one repeatedly.",
        "**What students actually do.** Surveys find that most students rely on rereading and highlighting. A comprehensive review (Dunlosky and colleagues, $2013$) rated practice testing and distributed practice as having high usefulness, and highlighting, rereading and summarizing as having low usefulness.",
        "**Illusions of competence.** After rereading a chapter, students predict they will remember much more than they do. Students who had taken a practice test predicted their later performance more accurately, showing that testing improves judgments of learning.",
      ],
      example: [
        "A student studying for a history exam makes flashcards, quizzes herself on three evenings across the week, and reviews missed cards, instead of rereading the chapter the night before.",
        "A math student practices a mixed set of problems from different chapters on a weekend, even though it feels harder than doing one chapter at a time.",
        "A language learner reviews vocabulary after one day, three days and one week using spaced repetition software.",
      ],
      mistakes: [
        "Rereading and highlighting as the main study method, because it feels familiar and not because it works.",
        "Cramming the night before. It may help the next day but is quickly forgotten.",
        "Giving up on retrieval practice because it feels harder or leads to mistakes. Errors with feedback help learning.",
      ],
      formulas: [
        "retrieval practice $>$ rereading (long term)",
        "spaced $>$ massed practice",
        "interleaved $>$ blocked practice (long term)",
        "testing effect: $61\\%$ vs $40\\%$ after one week (Roediger and Karpicke)",
        "familiarity $\\ne$ knowledge",
      ],
      deep: {
        intro: [
          "**Learning versus performing.** What helps you do well during practice is not always what helps you remember later, a key idea behind desirable difficulties.",
          "**A study plan.** Learning is more effective with several short sessions, active recall and feedback, rather than one marathon.",
          "**Beyond memorizing.** These strategies also help with understanding, problem solving and transfer to new situations.",
        ],
        key: [
          "**Elaborative interrogation:** asking \"why?\" and \"how?\" about facts and linking them to what you know.",
          "**Self-explanation:** explaining the steps in a solution in your own words.",
          "**Sleep helps:** sleep after learning aids consolidation, so avoiding all-nighters supports learning.",
        ],
        example: [
          "**Elaboration.** Asking \"why does the Nile flood matter to Egyptian farming?\" helps connect facts.",
          "**Self-explanation.** After seeing a worked example, you write why each step follows from the previous one.",
          "**Sleep.** A student who studies in the evening and sleeps well recalls more the next morning than one who stays up.",
        ],
        mistakes: [
          "Assuming learning is the same for everyone in a fixed \"learning style\". Evidence for matching teaching to learning styles is weak.",
          "Studying only until the material feels familiar.",
          "Skipping feedback after a practice test.",
        ],
        formulas: [
          "ask \"why?\" and \"how?\"",
          "explain steps in your own words",
          "sleep consolidates learning",
        ],
      },
      quiz: [
        mc("Basics", "Retrieval practice means", "testing yourself to bring information out of memory", ["rereading the chapter", "highlighting the text", "copying notes"], "It strengthens memory."),
        mc("Basics", "The spacing effect says that studying", "in several sessions with gaps beats one long session", ["in one long session is best", "right before the test is best", "with no breaks is best"], "Distributed practice."),
        mc("Key ideas", "Interleaving practice means", "mixing different kinds of problems", ["doing one kind only", "avoiding practice", "repeating the same problem"], "It helps you choose methods."),
        mc("Key ideas", "The illusion of competence arises because rereading", "makes material feel familiar", ["makes it harder", "makes it forgotten", "tests memory"], "Familiarity is not knowledge."),
        mc("Worked examples", "In Roediger and Karpicke's study, one week later the tested group recalled about", "$61\\%$", ["$20\\%$", "$40\\%$", "$100\\%$"], "Versus about $40\\%$ for restudy."),
        mc("Worked examples", "A student who quizzes herself with flashcards on three evenings is using", "retrieval practice and spacing", ["cramming", "highlighting", "passive reading"], "Two strong strategies."),
        mc("Worked examples", "In the interleaving math study, a week later mixed practice produced", "much higher scores than blocked practice", ["lower scores", "equal scores", "no learning"], "Though it felt harder during practice.", true),
        mc("Theory and evidence", "Dunlosky's review rated which techniques as highly useful?", "practice testing and distributed practice", ["highlighting and rereading", "summarizing only", "keyword mnemonics only"], "Based on evidence."),
        mc("Theory and evidence", "Ebbinghaus found that forgetting is", "fast at first and then levels off", ["constant", "slow at first then fast", "nonexistent"], "Each review flattens the curve."),
        mc("Theory and evidence", "After rereading a chapter, students tend to", "overestimate how much they will remember", ["underestimate it", "predict accurately", "remember everything"], "Illusions of competence.", true),
        mc("Common mistakes", "Rereading and highlighting are", "less effective than they feel", ["the best methods", "equal to testing", "harmful"], "They feel productive."),
        mc("Common mistakes", "Cramming the night before is", "quickly forgotten", ["the best long-term plan", "equal to spacing", "impossible"], "It may help the next day only."),
        mc("Common mistakes", "Errors made during retrieval practice (with feedback)", "help learning", ["should be avoided", "ruin memory", "are meaningless"], "Feedback corrects them.", true),
        mc("Quick reference", "Desirable difficulties are conditions that", "feel harder but improve long-term learning", ["make learning impossible", "reduce effort", "are only for exams"], "Spacing and testing are examples."),
        mc("Quick reference", "The best way to know what you do not know is to", "test yourself", ["reread", "highlight", "copy notes"], "Retrieval reveals gaps."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const brainTiming = (() => {
    const c = chart({ x: [8, 28], y: [0, 10], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const sig = (x0, k) => (t) => 9 / (1 + Math.exp(-(t - x0) / k)) + 0.4;
    return c.wrap(c.axes({ xlabel: "age (years)", ylabel: "relative maturity", origin: false, xticks: [[10], [15], [20], [25]], yticks: [] }) + c.curve(sig(12, 1.6), "fg-b", { from: 8, to: 28 }) + c.curve(sig(20, 3), "fg-a", { from: 8, to: 28 }) +
      c.text(8.3, 9.4, "limbic system (reward, emotion)", label("fg-tb", "start", 11)) + c.text(15.8, 3.6, "prefrontal cortex (planning, control)", label("fg-ta", "start", 11)) + c.text(15, 7.5, "teen gap:", label("fg-tm", "start", 10)) + c.text(15, 6.9, "strong drives,", label("fg-tm", "start", 10)) + c.text(15, 6.3, "developing control", label("fg-tm", "start", 10)),
      "Two curves of relative brain maturity against age, with the reward and emotion system rising early and the prefrontal planning and control system rising later into the mid twenties");
  })();
  const marcia = (() => {
    const box = (x, y, t, d, cls) => rect(x, y, 170, 62, cls, 10) + text(x + 85, y + 26, t, label("fg-t", "middle", 13)) + text(x + 85, y + 46, d, label("fg-tm", "middle", 10));
    return FG.svg(
      text(260, 18, "Marcia's identity statuses", label("fg-ta", "middle", 14)) +
      text(190, 46, "no commitment", label("fg-tb", "middle", 11)) + text(370, 46, "commitment", label("fg-tb", "middle", 11)) + text(60, 96, "no exploration", label("fg-tb", "middle", 11)) + text(60, 172, "exploration", label("fg-tb", "middle", 11)) +
      box(105, 56, "Diffusion", "drifting, not exploring", "fg-fill-b") + box(285, 56, "Foreclosure", "committed without exploring", "fg-fill-d") + box(105, 132, "Moratorium", "exploring, not yet committed", "fg-fill-a") + box(285, 132, "Achievement", "explored, then committed", "fg-fill-c"),
      "A two by two grid of Marcia's identity statuses based on whether a person has explored alternatives and whether they have committed", { w: 520, h: 206 });
  })();
  FIGURES["adolescence-development"] = [
    { section: "Key ideas", caption: "The reward system matures before the control system, creating a gap in the teen years.", svg: brainTiming },
    { section: "Worked examples", caption: "Identity statuses combine exploration and commitment.", svg: marcia },
  ];

  const abilities = (() => {
    const c = chart({ x: [20, 85], y: [0, 100], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "age (years)", ylabel: "average performance (illustrative)", origin: false, xticks: [[20], [40], [60], [80]], yticks: [] }) + c.curve((a) => 86 - 0.0095 * Math.pow(a - 20, 2), "fg-b", { from: 20, to: 85 }) + c.curve((a) => 58 + 30 * (1 - Math.exp(-(a - 20) / 22)) - (a > 72 ? 0.4 * (a - 72) : 0), "fg-a", { from: 20, to: 85 }) +
      c.text(24, 24, "orange: fluid intelligence and speed (gradual decline)", label("fg-tb", "start", 11)) + c.text(24, 15, "blue: crystallized intelligence (keeps growing)", label("fg-ta", "start", 11)) + c.text(24, 6, "illustrative curves, not exact data", label("fg-tm", "start", 10)),
      "Illustrative curves of fluid intelligence declining gradually with age while crystallized intelligence rises into the sixties");
  })();
  const aspects = (() => {
    const rows = [["Processing speed", "slows gradually", "fg-fill-b"], ["Episodic memory (new events, names)", "declines more", "fg-fill-b"], ["Semantic memory, vocabulary", "stable or improves", "fg-fill-c"], ["Skills with practice (procedural)", "largely preserved", "fg-fill-c"], ["Emotional well-being", "often higher than in midlife", "fg-fill-a"]];
    let inner = text(260, 18, "What changes and what holds up", label("fg-ta", "middle", 14));
    rows.forEach(([n, d, cls], i) => { const y = 30 + i * 36; inner += rect(14, y, 250, 30, cls, 6) + text(26, y + 20, n, label("fg-t", "start", 11)) + text(276, y + 20, d, label("fg-tb", "start", 12)); });
    return FG.svg(inner, "A list of cognitive and emotional abilities and how each tends to change with age", { w: 520, h: 214 });
  })();
  FIGURES["aging-development"] = [
    { section: "Key ideas", caption: "Fluid intelligence declines gradually; crystallized intelligence keeps growing (illustrative).", svg: abilities },
    { section: "Worked examples", caption: "Different abilities follow different paths across the lifespan.", svg: aspects },
  ];

  const gas = (() => {
    const c = chart({ x: [0, 10], y: [0, 10], pad: { l: 56, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "time under stress", ylabel: "resistance to stress", origin: false, xticks: [], yticks: [[3, "normal"]] }) + c.curve((t) => (t < 1 ? 3 - 1.2 * Math.sin((t * Math.PI) / 1) : t < 2 ? 3 + 5.5 * (t - 1) * 0 + 5.2 * (t - 1) : t < 7 ? 8.2 - 0.05 * (t - 2) : 8 - 3.2 * (t - 7) ** 1.2 / 1.8), "fg-a", { from: 0, to: 9.4 }) +
      c.text(0.1, 1.2, "alarm", label("fg-tb", "start", 11)) + c.text(3.2, 9.0, "resistance", label("fg-ta", "start", 11)) + c.text(7.5, 5.2, "exhaustion", label("fg-tc", "start", 11)),
      "A curve of resistance to stress over time showing an initial dip during alarm, a high plateau during resistance and a fall during exhaustion");
  })();
  const coping = (() => {
    const box = (x, y, w, t, d, cls) => rect(x, y, w, 70, cls, 10) + text(x + w / 2, y + 24, t, label("fg-t", "middle", 13)) + text(x + w / 2, y + 44, d, label("fg-tm", "middle", 10)) + text(x + w / 2, y + 60, "", label("fg-tm", "middle", 10));
    return FG.svg(
      text(260, 18, "Two ways to cope", label("fg-ta", "middle", 14)) +
      box(20, 34, 220, "Problem-focused", "change the stressor", "fg-fill-a") + box(280, 34, 220, "Emotion-focused", "manage the feelings", "fg-fill-b") +
      text(130, 128, "make a study plan", label("fg-t", "middle", 11)) + text(130, 144, "ask the teacher for help", label("fg-t", "middle", 11)) + text(390, 128, "talk to a friend, exercise", label("fg-t", "middle", 11)) + text(390, 144, "relax, mindfulness", label("fg-t", "middle", 11)) +
      text(260, 182, "Use problem-focused coping when something can be changed;", label("fg-tb", "middle", 11)) + text(260, 198, "emotion-focused when it cannot. Many situations need both.", label("fg-tb", "middle", 11)),
      "Two boxes comparing problem-focused coping that changes the stressor with emotion-focused coping that manages feelings, with examples of each", { w: 520, h: 212 });
  })();
  FIGURES["stress-coping"] = [
    { section: "Key ideas", caption: "Selye's three stages: alarm, resistance and exhaustion.", svg: gas },
    { section: "Worked examples", caption: "Problem-focused and emotion-focused coping suit different situations.", svg: coping },
  ];

  const therapies = (() => {
    const rows = [["Psychodynamic", "unconscious conflicts, past", "insight, interpretation", "fg-fill-a"], ["Humanistic", "self-growth, acceptance", "empathy, positive regard", "fg-fill-b"], ["Behavioral", "learned behavior", "exposure, reinforcement", "fg-fill-c"], ["Cognitive (CBT)", "unhelpful thoughts", "testing thoughts, skills", "fg-fill-d"], ["Biomedical", "brain chemistry", "medication, (ECT)", "fg-fill-a"]];
    let inner = text(260, 18, "Approaches to therapy", label("fg-ta", "middle", 14)) + text(70, 40, "approach", label("fg-tb", "middle", 11)) + text(222, 40, "focus", label("fg-tb", "middle", 11)) + text(400, 40, "main technique", label("fg-tb", "middle", 11));
    rows.forEach(([a, f, t, cls], i) => { const y = 48 + i * 34; inner += rect(14, y, 112, 28, cls, 6) + text(70, y + 19, a, label("fg-t", "middle", 11)) + text(140, y + 19, f, label("fg-t", "start", 11)) + text(318, y + 19, t, label("fg-t", "start", 11)); });
    return FG.svg(inner, "A table of five therapy approaches with their focus and main technique", { w: 520, h: 228 });
  })();
  const effect = (() => {
    const c = chart({ x: [-3.5, 5], y: [0, 0.5], pad: { l: 40, r: 16, t: 28, b: 40 } });
    const pdf = (mu) => (x) => Math.exp(-0.5 * (x - mu) ** 2) / Math.sqrt(2 * Math.PI);
    return c.wrap(c.axes({ xlabel: "improvement (standard deviations)", origin: false, xticks: [[0], [0.68]], yticks: [] }) + c.curve(pdf(0), "fg-b", { from: -3.5, to: 4 }) + c.curve(pdf(0.68), "fg-a", { from: -3, to: 5 }) + c.line(0.68, 0, 0.68, 0.45, "fg-grid", true) +
      c.text(-3.4, 0.46, "orange: untreated;  blue: treated", label("fg-t", "start", 11)) + c.text(1.9, 0.34, "average treated person is", label("fg-ta", "start", 11)) + c.text(1.9, 0.30, "better off than about 75%", label("fg-ta", "start", 11)) + c.text(1.9, 0.26, "of untreated people", label("fg-ta", "start", 11)),
      "Two overlapping bell curves for untreated and treated groups, shifted by about 0.68 standard deviations, illustrating the Smith and Glass effect size");
  })();
  FIGURES["therapy-approaches"] = [
    { section: "Key ideas", caption: "Each approach has a different view of the problem and a different main technique.", svg: therapies },
    { section: "Worked examples", caption: "Psychotherapy helps: an effect size of about 0.68 means the average treated person is better off than about 75% of untreated people.", svg: effect },
  ];

  const fourSteps = (() => {
    const box = (x, y, t, d, cls) => rect(x, y, 108, 64, cls, 10) + text(x + 54, y + 26, t, label("fg-t", "middle", 12)) + text(x + 54, y + 46, d, label("fg-tm", "middle", 10));
    return FG.svg(
      text(260, 18, "Bandura's four processes", label("fg-ta", "middle", 14)) +
      box(14, 46, "1. Attention", "notice the model", "fg-fill-a") + arrow(124, 78, 140, 78, "fg-ink") + box(142, 46, "2. Retention", "remember it", "fg-fill-b") + arrow(252, 78, 268, 78, "fg-ink") + box(270, 46, "3. Reproduction", "able to do it", "fg-fill-c") + arrow(380, 78, 396, 78, "fg-ink") + box(398, 46, "4. Motivation", "expect a reward", "fg-fill-d") +
      text(260, 148, "Models who are warm, similar and admired are copied more;", label("fg-t", "middle", 11)) + text(260, 166, "seeing a model rewarded makes us more likely to copy.", label("fg-t", "middle", 11)),
      "Four boxes in sequence for attention, retention, reproduction and motivation, the processes of observational learning", { w: 520, h: 182 });
  })();
  const bobo = (() => {
    const c = chart({ x: [0, 4], y: [0, 45], pad: { l: 52, r: 16, t: 28, b: 52 } });
    return c.wrap(c.axes({ ylabel: "physical aggression acts (boys, approx.)", origin: false, yticks: [[10], [20], [30], [40]] }) + c.rect(0.4, 0, 1.2, 38, "fg-fill-b") + c.rect(1.4, 0, 2.2, 17, "fg-fill-d") + c.rect(2.4, 0, 3.2, 1.5, "fg-fill-c") +
      c.text(0.8, 41, "≈38", label("fg-t", "middle", 13)) + c.text(1.8, 20, "≈17", label("fg-t", "middle", 13)) + c.text(2.8, 4.5, "≈1–2", label("fg-t", "middle", 13)) + c.text(0.8, -6, "aggressive model", label("fg-tm", "middle", 10)) + c.text(1.8, -6, "no model", label("fg-tm", "middle", 10)) + c.text(2.8, -6, "quiet model", label("fg-tm", "middle", 10)),
      "A bar chart of approximate physical aggression toward the Bobo doll by boys: about thirty eight after an aggressive model, seventeen with no model and one to two after a quiet model");
  })();
  FIGURES["observational-learning"] = [
    { section: "Key ideas", caption: "Learning from a model requires attention, memory, ability and motivation.", svg: fourSteps },
    { section: "Worked examples", caption: "In the Bobo doll study, children copied the aggressive model (approximate averages).", svg: bobo },
  ];

  const testing = (() => {
    const c = chart({ x: [0, 3], y: [0, 80], pad: { l: 52, r: 16, t: 28, b: 52 } });
    return c.wrap(c.axes({ ylabel: "recalled one week later (%)", origin: false, yticks: [[20], [40], [60]] }) + c.rect(0.4, 0, 1.2, 40, "fg-fill-b") + c.rect(1.6, 0, 2.4, 61, "fg-fill-a") +
      c.text(0.8, 44, "≈40", label("fg-t", "middle", 13)) + c.text(2.0, 65, "≈61", label("fg-t", "middle", 13)) + c.text(0.8, -7, "repeated study", label("fg-tm", "middle", 11)) + c.text(2.0, -7, "repeated testing", label("fg-tm", "middle", 11)) + c.text(0.4, 72, "Roediger and Karpicke (2006)", label("fg-ta", "start", 11)),
      "A bar chart of recall one week later, about forty percent after repeated study and sixty one percent after repeated testing");
  })();
  const spacing = (() => {
    const c = chart({ x: [0, 30], y: [0, 105], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const f1 = (t) => 100 * Math.exp(-t / 3);
    const f2 = (t) => { const rev = [0, 1, 4, 10, 20]; let last = 0; rev.forEach((r) => { if (t >= r) last = r; }); const k = rev.indexOf(last); const s = 3 * (k + 1) * 1.6; return 100 * Math.exp(-(t - last) / s); };
    return c.wrap(c.axes({ xlabel: "days", ylabel: "how much you remember (%)", origin: false, xticks: [[0], [10], [20], [30]], yticks: [[50], [100]] }) + c.curve(f1, "fg-b", { from: 0, to: 30 }) + c.curve(f2, "fg-a", { from: 0, to: 30 }) +
      c.text(10, 36, "orange: no review, fast forgetting", label("fg-tb", "start", 11)) + c.text(10, 26, "blue: reviews at days 1, 4, 10, 20", label("fg-ta", "start", 11)) + c.text(10, 17, "keep memory high (illustrative)", label("fg-tm", "start", 10)),
      "Two illustrative forgetting curves: without review memory falls quickly toward zero, while spaced reviews at increasing intervals keep it high");
  })();
  FIGURES["study-strategies"] = [
    { section: "Key ideas", caption: "Testing yourself beats rereading for long-term memory.", svg: testing },
    { section: "Worked examples", caption: "Spaced reviews reset the forgetting curve at a higher level each time (illustrative).", svg: spacing },
  ];
})();
