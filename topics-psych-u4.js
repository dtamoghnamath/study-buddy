// Built-in topics (Psychology, undergraduate, batch 4: developmental psychology): language acquisition,
// moral development, lifespan development.
(() => {
  const { chart, text, line, circle, ellipse, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "language-acquisition-milestones-input",
      subject: "Psychology",
      stage: "Undergraduate",
      title: "Language Acquisition: Milestones, Word Learning and Input",
      keywords: ["language development milestones", "babbling in infants", "perceptual narrowing", "werker and tees", "infant directed speech", "fast mapping words", "wug test", "overregularization", "nicaraguan sign language", "word gap hart and risley", "bilingual children development", "child directed speech"],
      theoryHeading: "Theory and evidence",
      intro: [
        "Children learn their first language in just a few years, without formal lessons. **Language acquisition** research asks what the milestones are, how children learn sounds, words and grammar, and how much depends on the language they hear around them.",
        "Learning proceeds in a fairly regular order: infants first tune in to the sounds of their language, then babble, then produce words, then combine them, then master grammar. The order is similar across languages, though the speed varies a lot between children.",
        "Two broad kinds of explanation are compared throughout: **nativist** accounts, which emphasize built-in learning abilities, and **usage-based** or **interactionist** accounts, which emphasize the input and the child's social interaction.",
      ],
      key: [
        "**Milestones:** crying, then cooing (about $2$ months), canonical **babbling** (about $6$ to $10$ months), first words (about $12$ months), a rapid growth of vocabulary and two-word combinations (about $18$ to $24$ months), and sentences with grammar by about $3$ to $4$ years.",
        "**Perceptual narrowing:** young infants can tell apart speech sounds from many languages, and in the first year they become better at the sounds of their own language and worse at others.",
        "**Child-directed speech (parentese):** the slower, higher-pitched, exaggerated speech adults use with babies, which infants prefer to listen to.",
        "**Fast mapping:** a child forms a rough meaning for a new word after only one or a few exposures.",
        "**Overregularization:** applying a rule where it does not belong, as in saying \"goed\" or \"foots\", which shows that the child has learned the rule.",
      ],
      theory: [
        "**Sounds first.** Before they can talk, infants learn the sound patterns of their language. They notice which sounds are meaningful and which word boundaries are likely, and this is a basis for later word learning.",
        "**Words.** Word learning is fast but not simple, because a word can refer to an object, a part, an action or a property. Children use cues such as eye gaze and pointing, a preference for whole objects and the assumption that different words have different meanings (mutual exclusivity).",
        "**Grammar.** Children do not just copy sentences: they produce forms they have never heard, such as \"foots\" or \"goed\", so they must extract rules. Their errors tend to follow rules and not occur randomly.",
        "**Nature and nurture together.** The ability to learn language is a human species trait, but the particular language, the vocabulary and the speed depend on the amount and quality of interaction the child has. Both sides are needed.",
      ],
      proofs: [
        "**Babbling is shaped by experience (1991).** Petitto and Marentette studied hearing and deaf infants. Infants who were deaf and exposed to sign language produced \"manual babbling\", repetitive hand movements with the rhythm of signs, which hearing infants did not. This suggests babbling reflects a general capacity for language, whether spoken or signed, and not only control of the mouth.",
        "**Perceptual narrowing (1984, 2003).** Werker and Tees found that infants raised in English-speaking homes could distinguish speech sounds from Hindi at about $6$ to $8$ months but by about $10$ to $12$ months mostly could not, while infants from Hindi-speaking homes still could. Kuhl, Tsao and Liu (2003) played American babies Mandarin sounds for several sessions at $9$ months. Babies who heard live speakers kept the ability to discriminate Mandarin sounds, but babies who heard the same speech from video or audio did not, so social interaction mattered.",
        "**Child-directed speech (1985).** Fernald found that infants preferred listening to the exaggerated pitch contours of infant-directed speech over adult-directed speech. Such speech may help infants to attend and to learn word boundaries, though children also learn languages in cultures where adults talk less directly to infants.",
        "**Fast mapping (1978).** Carey and Bartlett asked nursery children to bring \"the chromium tray, not the blue one\" (the tray was olive green). After one casual exposure, many children had formed a partial meaning of the new word and remembered it for some time. A first guess is refined over later exposures.",
        "**The wug test (1958).** Berko showed children a picture of an imaginary bird and said \"This is a wug. Now there are two of them. There are two ___.\" Preschool children said \"wugs\", which they could not have heard before. They applied a plural rule to a new word, so grammar is more than memorized forms.",
        "**Overregularization and the U-shaped curve (1992).** Marcus and colleagues analyzed the speech of children over several years. Children who first correctly said \"went\" later said \"goed\" for a while, then returned to \"went\". Errors were uncommon, only a few percent of irregular verbs, but they appeared after the child had learned the rule, which supports a rule-learning account.",
        "**Language creation by children (2001).** In Nicaragua in the late $1970$s, deaf children brought together in new schools had only simple home signs. Over a few years they developed a shared sign language. Senghas and Coppola found that successive groups of younger children made the language more systematic, showing that children can build grammar from limited input.",
        "**The amount of input (1995, 2013).** Hart and Risley recorded $42$ families and estimated that by age $3$ children from professional families had heard about $30$ million more words than children from low-income families, which predicted vocabulary. The sample was small and the exact figures have been questioned in later work. In a better-controlled study, Weisleder and Fernald (2013) found that low-income Spanish-speaking toddlers who heard more speech directed at them at $19$ months knew more words and processed words faster by $24$ months. The quality of interaction seems to matter and not just the total number of words.",
        "**Bilingual children (2012).** Hoff and colleagues found that bilingual toddlers know fewer words in each of their languages than monolingual toddlers, but their combined vocabulary is similar and they reach milestones at similar ages. Claims that bilingualism improves general thinking skills have been debated, because later studies and analyses of published results found small or no effects.",
      ],
      example: [
        "A $2$-year-old says \"I goed to the park\". She once said \"went\", so the new form shows she has learned the past tense rule and applied it too widely.",
        "A child hears \"Look at the dax\" while an adult points at an unfamiliar toy and, one exposure later, picks the toy when asked for a dax: **fast mapping**.",
        "A bilingual toddler knows $60$ Spanish words and $40$ English words, and $20$ of them are translations of each other. Her **conceptual vocabulary** is $60 + 40 - 20 = 80$ concepts.",
      ],
      mistakes: [
        "Believing that children learn language **only** by imitating. They produce forms they never heard, such as \"foots\".",
        "Believing that overregularization means the child is **getting worse**. It shows that a rule has been learned.",
        "Treating the Hart and Risley figures as exact or as measuring anything but a correlation. Language input is related to vocabulary but cannot be separated from other differences between families.",
        "Believing that bilingualism **confuses** children or delays language. Children can learn two languages at the same pace, though each vocabulary may be smaller.",
      ],
      formulas: [
        "milestones: cooing $\\approx 2$ mo, babbling $\\approx 6$ to $10$ mo, first words $\\approx 12$ mo, two-word combinations $\\approx 18$ to $24$ mo",
        "conceptual vocabulary $=$ words in language 1 $+$ words in language 2 $-$ translation equivalents",
        "U-shaped learning: correct $\\to$ overregularized $\\to$ correct",
        "perceptual narrowing: broad sensitivity $\\to$ native-language tuning",
      ],
      deep: {
        intro: [
          "**Gesture and joint attention.** Before speaking, infants point, follow gaze and share attention with a caregiver. Skill in joint attention at about $12$ months predicts later vocabulary.",
          "**Individual differences.** Some children say first words at $9$ months and others at $18$ months, both within the typical range. Late talkers often catch up, though some have a language disorder that benefits from early help.",
          "**Cultures differ in how adults talk to infants.** In some communities caregivers address babies less, yet children acquire language on schedule, as long as they hear it in the community and take part in it.",
        ],
        key: [
          "**Joint attention:** child and adult attend to the same thing and know that they do.",
          "**Late talker:** a toddler with a smaller vocabulary than expected for the age, who may or may not catch up.",
          "**Recast:** an adult repeats a child's utterance in a corrected, expanded form.",
        ],
        example: [
          "**Joint attention.** A baby looks where the parent points and then at the parent, as the parent names the object.",
          "**Late talker.** A $24$-month-old with few words but who understands well and gestures; many such children catch up.",
          "**Recast.** The child says \"Doggie runned\", the parent replies \"Yes, the doggie ran\".",
        ],
        mistakes: [
          "Panicking at a normal variation in the age of first words. Check with a professional if there are other concerns, such as no response to speech.",
          "Assuming explicit correction is how children learn grammar. They often ignore correction and learn from what they hear.",
          "Using screens in place of interaction. The Kuhl study found that social interaction mattered for learning sounds.",
        ],
        formulas: [
          "joint attention $\\to$ word learning",
          "recast: child's utterance $\\to$ adult's corrected version",
          "language growth $\\propto$ quantity and quality of interaction",
        ],
      },
      quiz: [
        mc("Basics", "Repetitive syllables such as \"ba-ba\" appear at about", "6 to 10 months", ["2 weeks", "2 years", "5 years"], "Canonical babbling."),
        mc("Basics", "Saying \"goed\" instead of \"went\" is called", "overregularization", ["fast mapping", "babbling", "joint attention"], "A rule applied too widely."),
        mc("Key ideas", "Perceptual narrowing means that during the first year infants", "become better at their native sounds and worse at others", ["lose hearing", "stop babbling", "learn all languages equally"], "Tuning to the language they hear."),
        mc("Key ideas", "Fast mapping is forming a rough word meaning after", "one or a few exposures", ["many years", "formal teaching", "never"], "Refined later."),
        mc("Worked examples", "A bilingual toddler knows $60$ Spanish words, $40$ English words and $20$ translation pairs. Her conceptual vocabulary is", "80", ["100", "120", "60"], "$60 + 40 - 20$."),
        mc("Worked examples", "A child who said \"went\" later says \"goed\" and then \"went\" again shows", "U-shaped learning", ["a language disorder", "imitation only", "forgetting"], "The rule appears after the form."),
        mc("Worked examples", "A child who says \"two wugs\" for a made-up animal has shown", "knowledge of a plural rule", ["memorized all plurals", "no grammar", "imitation"], "Berko's test.", true),
        mc("Theory and evidence", "In Kuhl, Tsao and Liu's study, infants kept the ability to distinguish Mandarin sounds when they", "heard live speakers", ["watched videos", "heard audio only", "heard nothing"], "Social interaction mattered."),
        mc("Theory and evidence", "In the Nicaraguan deaf children study, later cohorts of children made their sign language", "more systematic", ["less systematic", "disappear", "identical to Spanish"], "Children build grammar."),
        mc("Theory and evidence", "The Hart and Risley estimate of a large word gap has been", "questioned in later work", ["proved exactly", "never cited", "replicated perfectly"], "Small sample.", true),
        mc("Common mistakes", "Children learn language only by imitation is", "false: they produce forms they never heard", ["true", "true for grammar only", "true for words only"], "Such as \"foots\"."),
        mc("Common mistakes", "Learning two languages", "does not delay language development overall", ["always delays language", "confuses children", "prevents grammar"], "Each vocabulary may be smaller."),
        mc("Common mistakes", "A late talker with good understanding", "often catches up", ["never speaks", "has no language", "is deaf"], "But watch for other concerns.", true),
        mc("Quick reference", "The slow, high-pitched, exaggerated speech to babies is called", "child-directed speech", ["babbling", "overregularization", "recasting"], "Also called parentese."),
        mc("Quick reference", "Deaf infants exposed to sign language produce", "manual babbling", ["no babbling", "words earlier", "spoken babbling only"], "Petitto and Marentette."),
      ],
    },
    {
      id: "moral-development-reasoning-intuition",
      subject: "Psychology",
      stage: "Undergraduate",
      title: "Moral Development: Reasoning, Emotion and Intuition",
      keywords: ["moral development theories", "heinz dilemma", "preconventional conventional postconventional", "piaget moral judgment", "gilligan ethic of care", "social intuitionist model", "moral foundations theory", "moral versus conventional transgressions", "moral dumbfounding", "infant moral evaluation", "moral reasoning and behavior", "empathy and moral development"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Moral development** is how children and adults come to tell right from wrong, to feel obligations toward others and to act on them. Researchers ask how moral **reasoning**, **emotion** and **behavior** develop and how they relate.",
        "The field has moved through three major ideas: that morality is learned by reasoning about justice (Piaget, Kohlberg), that it is rooted in empathy and relationships (Gilligan, Hoffman), and that it is often driven by quick **intuitions** that reasoning later explains (Haidt).",
        "These ideas are best treated as complementary. They emphasize different parts of a complex process, and each has strengths and well-known criticisms.",
      ],
      key: [
        "**Piaget:** young children judge acts mostly by their **consequences**, and older children and adolescents judge more by **intentions** and see rules as agreements that can change.",
        "**Kohlberg:** moral reasoning develops through three levels, **preconventional** (consequences for me), **conventional** (rules and social approval) and **postconventional** (principles), with two stages each.",
        "**Gilligan:** morality involves an **ethic of care**, focused on relationships and responsibility, as well as an **ethic of justice**.",
        "**Haidt's social intuitionist model:** moral judgments are usually fast, emotional **intuitions**, and reasoning often serves to justify them afterward.",
        "**Domain theory (Turiel):** even young children separate **moral** rules (about harm and fairness) from **conventional** rules (such as how to address a teacher).",
      ],
      theory: [
        "**Stages of moral reasoning.** Kohlberg presented dilemmas, such as whether a man should steal a drug he cannot afford to save his dying wife (the Heinz dilemma). What counted was the **reasoning** and not whether the person said yes or no. Stages are claimed to be a fixed order that cannot be skipped, with higher stages being more adequate.",
        "**Emotion and empathy.** Hoffman proposed that empathic distress, together with growing perspective-taking, motivates caring behavior, and that parents' reasoning about how a child's actions affect others (induction) promotes moral development.",
        "**Moral foundations.** Haidt and colleagues argue that people draw on several intuitive foundations, such as care and harm, fairness, loyalty, authority and sanctity. Cultures and political groups weight these differently, which helps to explain moral disagreement.",
        "**Reasoning and behavior.** Moral reasoning is only modestly related to what people do. Acting morally also needs sensitivity to the situation, motivation, courage and a sense of one's own moral identity.",
      ],
      proofs: [
        "**Intentions and damage (1932).** Piaget told children pairs of stories: one child accidentally breaks $15$ cups, another breaks one cup while doing something forbidden. Younger children tended to say the first was naughtier, since more was broken, and older children took intentions into account. This is a classic finding on the change from judging by outcomes to judging by intentions, although later studies show that even young children can use intention when stories are simplified.",
        "**Kohlberg's longitudinal study (1958, 1983).** Kohlberg interviewed boys aged $10$ to $16$ about dilemmas and followed them for many years. Colby and colleagues' analysis found that moral reasoning generally advanced one stage at a time and rarely moved backward, and that very few people reached the highest stages. Critics say that the stages reflect Western, educated cultures and that the scoring depends on interpretation.",
        "**Gender and moral voice (1982, 1984).** Gilligan argued that Kohlberg's scheme undervalued a care orientation that she saw more often in girls and women. Walker's review of $108$ studies (1984) found few sex differences in Kohlberg stage scores, though the care orientation remains an influential idea about a different style of reasoning that both men and women use.",
        "**Moral versus conventional rules (1983).** Turiel and Smetana found that preschoolers say that hitting another child is wrong even when there is no rule against it, but that talking in class or wearing pajamas to school is acceptable if the teacher allows it. Children by about age $3$ to $4$ treat harm as wrong independent of rules.",
        "**Intuitions and dumbfounding (1993).** Haidt, Koller and Dias gave stories of harmless but disgusting acts, such as eating a pet dog that had been killed by a car, to adults in Brazil and the United States. Many participants, especially those with lower socioeconomic status, said the act was wrong even though nobody was harmed, and some struggled to give reasons. The finding supports the idea that judgments often come first and reasons second, and that moral concerns vary by culture.",
        "**Early moral evaluation (2007).** Hamlin, Wynn and Bloom showed infants a puppet helping a climber up a hill and another pushing it down. Most infants aged $6$ and $10$ months chose the helper. This suggests that a basic preference for helpers appears before language, but later replications have been mixed, so the size and meaning of the effect are still debated.",
        "**Reasoning predicts action somewhat (1968).** Haan, Smith and Block studied students at the University of California in the Free Speech Movement. Students who reasoned at the postconventional level were much more likely to take part in a sit-in than conventional reasoners. Such studies show a link between reasoning and action, but the link is partial, and other factors such as courage and group pressure matter.",
      ],
      example: [
        "**Piaget.** A child says that the one who broke $15$ cups by accident is naughtier than one who broke one cup while stealing jam: judging by damage.",
        "**Kohlberg.** \"He should steal the drug because a good husband looks after his wife\" shows conventional reasoning, even though \"steal\" is the answer.",
        "**Domain theory.** A $4$-year-old says it is fine to wear a hat in class if the teacher says so, but not fine to hit a classmate even if the teacher says so.",
      ],
      mistakes: [
        "Scoring Kohlberg's stages by the **answer** (steal or not) and not by the **reasoning**.",
        "Assuming that **higher-stage reasoning** guarantees better behavior. The link between reasoning and action is modest.",
        "Treating the infant helper studies as proof that morality is **innate**. They show early preferences, and what they mean is debated.",
        "Treating care and justice as **opposites** or as belonging to one gender. Everyone uses both.",
      ],
      formulas: [
        "Piaget: outcome-based judgment $\\to$ intention-based judgment",
        "Kohlberg: preconventional $\\to$ conventional $\\to$ postconventional (stages $1$ to $6$)",
        "moral rule: harm and fairness, independent of authority; conventional rule: depends on authority",
        "intuition $\\to$ judgment $\\to$ post-hoc reasoning",
      ],
      deep: {
        intro: [
          "**Moral identity (Blasi).** People differ in how central morality is to their sense of self, and those for whom it is central are more likely to act on their reasoning.",
          "**Culture.** Shweder and colleagues argued that moral codes differ across cultures in which values count as moral, such as community, autonomy and divinity. Research needs to avoid treating one culture's moral reasoning as the standard.",
          "**Moral education.** Discussing dilemmas with peers who reason at a somewhat higher level can raise reasoning, and caregivers who explain the effect of actions on others support empathy.",
        ],
        key: [
          "**Induction:** a parent explains how the child's behavior affected another person.",
          "**Moral identity:** how central being a moral person is to one's self-concept.",
          "**Moral dumbfounding:** holding a judgment while being unable to give a reason for it.",
        ],
        example: [
          "**Induction.** \"When you took her toy, she felt sad\" instead of \"Because I said so\".",
          "**Moral identity.** A person who thinks of honesty as a core part of who they are returns extra change to a cashier.",
          "**Dumbfounding.** A person insists an act is wrong but cannot name anyone who is harmed.",
        ],
        mistakes: [
          "Applying one culture's moral categories to every culture without checking.",
          "Assuming that people who justify a judgment must have reasoned their way to it.",
          "Ignoring situational pressure when explaining immoral behavior.",
        ],
        formulas: [
          "induction $\\to$ empathy and perspective-taking $\\to$ prosocial behavior",
          "moral identity $\\to$ greater consistency of reasoning and action",
          "judgment without reasons: dumbfounding",
        ],
      },
      quiz: [
        mc("Basics", "Piaget found that younger children judge wrongdoing mainly by", "the amount of damage", ["intentions", "who is watching", "the child's age"], "Older children weigh intentions."),
        mc("Basics", "Kohlberg's postconventional level is based on", "principles", ["fear of punishment", "approval of friends", "obeying laws only"], "The highest level."),
        mc("Key ideas", "In scoring Kohlberg's dilemmas, what counts is", "the reasoning behind the answer", ["yes or no", "the person's age", "speed of reply"], "Not the answer."),
        mc("Key ideas", "Haidt's social intuitionist model says moral judgments are usually", "fast intuitions that reasoning later justifies", ["slow reasoning first", "learned by rote", "unrelated to emotion"], "Reasoning follows."),
        mc("Worked examples", "\"He should steal the drug because a good husband looks after his wife\" is", "conventional reasoning", ["preconventional reasoning", "postconventional reasoning", "no reasoning"], "Based on social roles."),
        mc("Worked examples", "A $4$-year-old who says hitting is wrong even if the teacher allows it is using", "a moral rule", ["a conventional rule", "no rule", "a legal rule"], "Domain theory."),
        mc("Worked examples", "A person who says it is wrong to eat a pet dog killed by a car but cannot give a reason is showing", "moral dumbfounding", ["empathy", "induction", "conventional reasoning"], "A judgment without reasons.", true),
        mc("Theory and evidence", "Walker's review of $108$ studies found Kohlberg stage scores showed", "few sex differences", ["large sex differences", "no development", "only girls reaching stage 6"], "Challenging a claim by Gilligan."),
        mc("Theory and evidence", "In Hamlin, Wynn and Bloom's studies, infants mostly chose", "the helper puppet", ["the hinderer", "neither", "the larger puppet"], "Later replications have been mixed."),
        mc("Theory and evidence", "In Kohlberg's longitudinal data, people usually moved through stages", "one at a time and rarely backward", ["in random order", "only downward", "in a single jump"], "And few reached the top.", true),
        mc("Common mistakes", "Higher moral reasoning guarantees good behavior is", "false: the link is modest", ["true", "true for adults only", "true for children only"], "Other factors matter."),
        mc("Common mistakes", "The infant helper studies prove that morality is innate", "false: they show early preferences, and the effect is debated", ["true", "true for all behavior", "true for adults"], "Replications are mixed."),
        mc("Common mistakes", "Care and justice orientations", "are used by both men and women", ["belong to one sex only", "cannot be combined", "are not moral"], "Different styles.", true),
        mc("Quick reference", "Parents who explain how an action affected another person are using", "induction", ["reinforcement", "extinction", "modeling"], "Hoffman."),
        mc("Quick reference", "The five or six intuitive foundations come from", "moral foundations theory", ["Piaget", "Erikson", "Kohlberg"], "Haidt and colleagues."),
      ],
    },
    {
      id: "lifespan-development-perspective",
      subject: "Psychology",
      stage: "Undergraduate",
      title: "Lifespan Development: Baltes, Ecological Systems and Adulthood",
      keywords: ["lifespan development", "baltes lifespan perspective", "selection optimization and compensation", "ecological systems theory", "bronfenbrenner", "emerging adulthood", "cross sectional versus longitudinal design", "cohort effects", "midlife crisis myth", "harvard study of adult development", "continuity versus discontinuity", "psychosocial crises in adulthood"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Lifespan development** treats change as lifelong. Earlier views held that development ended with adolescence and that old age was only decline. The lifespan perspective instead studies **gains and losses at every age**, from conception to death.",
        "Its main questions are how much people change or stay the same (continuity and stability), how much change is shared by everyone and how much differs between people, and how biology and the context of a person's life combine.",
        "It also forces a methodological question: how can we separate the effects of **age** from the effects of being born in a particular **period**? The study designs are as important as the theories.",
      ],
      key: [
        "**Baltes's lifespan principles:** development is lifelong, **multidirectional** (some abilities rise while others decline), **plastic** (people can change), influenced by many causes and shaped by context.",
        "**Selection, optimization and compensation (SOC):** a strategy of adaptation, in which people choose goals (**selection**), work to reach them (**optimization**) and use substitutes when abilities decline (**compensation**).",
        "**Ecological systems (Bronfenbrenner):** a person develops within nested contexts: **microsystem** (family, school), **mesosystem** (links between them), **exosystem** (settings that affect the person indirectly), **macrosystem** (culture and laws) and the **chronosystem** (time and historical change).",
        "**Emerging adulthood (Arnett):** in some industrialized societies, ages about $18$ to $25$ form a period of identity exploration, instability, self-focus, feeling in between and possibilities.",
        "**Research designs:** **cross-sectional** (different ages at one time), **longitudinal** (the same people over time) and **sequential** (several cohorts followed over time).",
      ],
      theory: [
        "**Gains and losses.** Development is always a mix of growth and decline. Speed of processing slows with age while knowledge and emotional regulation can improve. The balance of gains and losses changes with age, with more resources going to maintenance and loss management in old age.",
        "**Contexts.** Baltes distinguished **normative age-graded** influences (such as puberty, retirement), **normative history-graded** influences (such as a recession or a pandemic) and **non-normative** events (such as an accident or winning a prize), which differ from person to person.",
        "**Stage ideas and their limits.** Erikson described eight psychosocial crises across life, for example intimacy versus isolation in young adulthood, generativity versus stagnation in middle age and integrity versus despair in old age. They guide research on identity and generativity, but the ages are approximate and people do not pass through them in a fixed way.",
        "**Why designs matter.** An age difference in a cross-sectional study mixes age effects with **cohort effects** (people differ because they grew up in different times). A longitudinal study removes that confusion but has attrition, practice effects and one cohort.",
      ],
      proofs: [
        "**A pianist at eighty (1990).** Baltes and Baltes illustrated SOC with the pianist Arthur Rubinstein, who in old age played fewer pieces (selection), practiced them more (optimization) and slowed down before fast passages to make them seem faster by contrast (compensation). It is a case example and not a controlled study, but it shows the logic of the model.",
        "**SOC in everyday life (1990s and later).** Questionnaires measuring selection, optimization and compensation have been used with adults of different ages. People who report using these strategies more tend to report higher well-being, especially under stress, though the data are mostly correlational and self-reported.",
        "**Ecological systems (1979).** Bronfenbrenner's book argued that psychologists had studied children in artificial settings and neglected the nested environments in which they live. The model guided research on child care, schools and neighborhoods. It is a framework for organizing influences more than a theory with precise predictions, so its tests depend on what is measured.",
        "**Cross-sectional versus longitudinal (1996).** In Schaie's Seattle Longitudinal Study, cross-sectional comparisons suggested that abilities such as reasoning decline from young adulthood onward. Following the same people over time showed that most abilities stayed stable until the late fifties or sixties, with larger declines after that. The difference arose in part because later-born cohorts scored higher at every age (a cohort effect).",
        "**Emerging adulthood (2000).** Arnett described ages $18$ to $25$ in industrialized societies as a distinct period, using interviews and surveys. The idea has been influential and also criticized: it may not apply in societies where people take on adult roles earlier, or to young people with fewer resources, so it describes a context-dependent phase and not a universal stage.",
        "**The midlife crisis (2000).** Wethington analyzed a national U.S. survey of midlife adults. About a quarter of respondents said they had experienced a midlife crisis, and most linked it to events such as a divorce or a job loss and not to turning a certain age. Studies of age and well-being find that middle age brings stress, but a universal age-triggered crisis is not supported.",
        "**Relationships over the life course (1938 onward).** The Harvard Study of Adult Development has followed groups of men, from Harvard and from poor Boston neighborhoods, for decades. Vaillant and Waldinger reported that the quality of relationships in midlife was among the best predictors of later health and happiness. The samples were mostly men and mostly white and the findings are correlational, but similar associations have been found in other studies.",
      ],
      example: [
        "A violinist with arthritis plays fewer, shorter pieces (**selection**), rehearses them more (**optimization**) and uses a simpler fingering for fast passages (**compensation**).",
        "A study compares reasoning scores of $25$-year-olds and $70$-year-olds in the same year and finds that the $70$-year-olds score lower. This **confounds age with cohort**, because the groups also differ in education and in when they grew up.",
        "A recession lowers job prospects for people who graduate in that year. It is a **history-graded** influence because it affects a whole cohort.",
      ],
      mistakes: [
        "Treating **cross-sectional age differences** as proof that individuals decline with age.",
        "Assuming that all **old age** change is loss. Some abilities and emotional skills hold or improve.",
        "Treating Erikson's stages or **emerging adulthood** as fixed universal ages.",
        "Believing that a **midlife crisis** is a normal, age-triggered event for everyone.",
      ],
      formulas: [
        "SOC: selection $\\to$ optimization $\\to$ compensation",
        "cross-sectional difference $=$ age effect $+$ cohort effect (confounded)",
        "Bronfenbrenner: micro $\\to$ meso $\\to$ exo $\\to$ macro, with chronosystem across time",
        "influences: normative age-graded, normative history-graded, non-normative",
      ],
      deep: {
        intro: [
          "**Sequential designs.** Schaie's approach follows several cohorts over time, which allows age, cohort and period effects to be partly separated.",
          "**Continuity and discontinuity.** Some features of development look like gradual change (vocabulary) and others like a stage change (puberty). Many are both, depending on how closely we look.",
          "**Critical and sensitive periods.** A critical period is a time when an experience must occur for normal development, and a sensitive period is a time when it has stronger effects. Most human periods are sensitive and not strictly critical.",
        ],
        key: [
          "**Attrition:** participants dropping out of a longitudinal study, which can bias results.",
          "**Practice effect:** doing better on a test because it has been taken before.",
          "**Sensitive period:** a time of increased responsiveness to an experience, without a strict cutoff.",
        ],
        example: [
          "**Attrition.** In a study of older adults, healthier people stay, so later results look better than the truth.",
          "**Practice effect.** Scores rise at the second test because the person remembers the format.",
          "**Sensitive period.** Children learn a second language more easily in early childhood, but older learners can still succeed.",
        ],
        mistakes: [
          "Ignoring attrition when reading longitudinal results.",
          "Calling a sensitive period critical, which suggests no possibility of change afterward.",
          "Reading one cohort's pattern as a law for every cohort.",
        ],
        formulas: [
          "longitudinal: same people over time (attrition, practice effects)",
          "sequential: several cohorts followed over time",
          "critical period: strict window; sensitive period: stronger effects within a window",
        ],
      },
      quiz: [
        mc("Basics", "The lifespan perspective says development", "continues throughout life with gains and losses", ["ends in adolescence", "is only decline after 60", "is fixed at birth"], "Baltes."),
        mc("Basics", "Which design follows the same people over time?", "longitudinal", ["cross-sectional", "case-control", "survey only"], "Compared with cross-sectional."),
        mc("Key ideas", "In SOC, using a substitute when an ability declines is", "compensation", ["selection", "optimization", "attrition"], "As Rubinstein slowed before fast passages."),
        mc("Key ideas", "In Bronfenbrenner's model, culture and laws belong to the", "macrosystem", ["microsystem", "mesosystem", "exosystem"], "The outer context."),
        mc("Worked examples", "A recession affecting everyone who graduates in a year is a", "history-graded influence", ["age-graded influence", "non-normative event", "cohort-free effect"], "A shared historical event."),
        mc("Worked examples", "Comparing $25$- and $70$-year-olds in one year mixes age effects with", "cohort effects", ["practice effects", "attrition", "sampling error only"], "They grew up in different times."),
        mc("Worked examples", "A violinist who chooses fewer pieces and practices them more is using", "selection and optimization", ["compensation only", "attrition", "a cohort effect"], "SOC strategies.", true),
        mc("Theory and evidence", "In Schaie's data, longitudinal results showed most abilities were", "stable until the late fifties or sixties", ["declining from age 25", "rising until death", "unmeasurable"], "Cross-sectional data suggested earlier decline."),
        mc("Theory and evidence", "In Wethington's analysis, most people reporting a midlife crisis linked it to", "specific life events", ["turning forty", "a hormone change", "retirement planning"], "Such as divorce or job loss."),
        mc("Theory and evidence", "The Harvard Study of Adult Development reported that relationship quality in midlife", "was among the best predictors of later health", ["had no link to health", "predicted income only", "was unmeasurable"], "Correlational findings.", true),
        mc("Common mistakes", "Cross-sectional age differences prove individuals decline is", "false: cohorts differ too", ["true", "true for memory only", "true for children only"], "A cohort confound."),
        mc("Common mistakes", "Emerging adulthood is", "a context-dependent phase, not a universal stage", ["a universal stage", "found only in children", "a disorder"], "Arnett's own view."),
        mc("Common mistakes", "A midlife crisis is a normal age-triggered event for everyone", "false: most people do not report one tied to age", ["true", "true for men only", "true for women only"], "Event-linked for those who report it.", true),
        mc("Quick reference", "A time when an experience has stronger effects, but with no strict cutoff, is a", "sensitive period", ["critical period", "cohort", "stage"], "Most human periods."),
        mc("Quick reference", "Dropping out of a longitudinal study is called", "attrition", ["selection", "compensation", "optimization"], "It can bias results."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const milestones = (() => {
    const x = (m) => 30 + m * 9.5;
    const above = [[2, "cooing"], [12, "first words"], [24, "two-word combinations"], [36, "full sentences"]];
    const below = [[6, "babbling"], [18, "vocabulary spurt"]];
    let inner = text(260, 16, "Typical language milestones (age in months)", label("fg-ta", "middle", 14)) + line(x(0), 100, x(48), 100, "fg-ink");
    [0, 6, 12, 18, 24, 30, 36, 42, 48].forEach((m) => { inner += line(x(m), 96, x(m), 104, "fg-ink") + text(x(m), 172, String(m), label("fg-tm", "middle", 10)); });
    above.forEach(([m, t]) => { inner += circle(x(m), 100, 5, "fg-fill-a") + line(x(m), 95, x(m), 64, "fg-grid", true) + text(x(m), 56, t, label("fg-t", "middle", 11)); });
    below.forEach(([m, t]) => { inner += circle(x(m), 100, 5, "fg-fill-b") + line(x(m), 105, x(m), 124, "fg-grid", true) + text(x(m), 140, t, label("fg-t", "middle", 11)); });
    return FG.svg(inner, "A timeline in months: cooing at two months, babbling at six, first words at twelve, a vocabulary spurt at eighteen, two-word combinations at twenty four and full sentences at thirty six", { w: 520, h: 184 });
  })();
  const ushape = (() => {
    const c = chart({ x: [1.5, 5.5], y: [0, 7], pad: { l: 52, r: 16, t: 28, b: 56 } });
    return c.wrap(c.axes({ xlabel: "age (years)", ylabel: "irregular verbs overregularized (%)", origin: false, xticks: [[2], [3], [4], [5]], yticks: [[2], [4], [6]] }) +
      c.curve((a) => 0.3 + 4.2 * Math.exp(-(((a - 3.6) / 0.85) ** 2)), "fg-b", { from: 1.5, to: 5.5 }) +
      c.text(1.6, 1.7, "says \"went\"", label("fg-tc", "start", 11)) + c.text(3.0, 5.6, "says \"goed\" at times", label("fg-tb", "start", 11)) + c.text(5.45, 1.7, "\"went\" again", label("fg-tc", "end", 11)),
      "An illustrative curve of the percentage of irregular verbs a child overregularizes by age: low at first, rising to a small peak around three and a half years, then falling again");
  })();
  FIGURES["language-acquisition-milestones-input"] = [
    { section: "Key ideas", caption: "Typical language milestones; ages vary between children.", svg: milestones },
    { section: "Worked examples", caption: "U-shaped learning: correct, then overregularized, then correct again (illustrative; the peak is only a few percent).", svg: ushape },
  ];

  const ladder = (() => {
    const steps = [["1", "Obedience and", "punishment", "fg-fill-b"], ["2", "Self-interest", "and exchange", "fg-fill-b"], ["3", "Good person,", "approval", "fg-fill-a"], ["4", "Law and", "order", "fg-fill-a"], ["5", "Social", "contract", "fg-fill-c"], ["6", "Universal", "principles", "fg-fill-c"]];
    let inner = text(280, 16, "Kohlberg's levels and stages of moral reasoning", label("fg-ta", "middle", 14));
    steps.forEach(([n, a, b, cls], i) => {
      const x = 12 + i * 90, h = 56 + i * 18, y = 190 - h;
      inner += rect(x, y, 84, h, cls, 6) + text(x + 42, y + 16, "Stage " + n, label("fg-t", "middle", 11)) + text(x + 42, y + 31, a, label("fg-tm", "middle", 9)) + text(x + 42, y + 43, b, label("fg-tm", "middle", 9));
    });
    inner += text(102, 212, "Preconventional", label("fg-tb", "middle", 11)) + text(282, 212, "Conventional", label("fg-ta", "middle", 11)) + text(462, 212, "Postconventional", label("fg-tc", "middle", 11));
    return FG.svg(inner, "Six steps rising left to right: stage one obedience and punishment, stage two self-interest, stage three good person, stage four law and order, stage five social contract and stage six universal principles, grouped into preconventional, conventional and postconventional levels", { w: 560, h: 224 });
  })();
  const heinz = (() => {
    const rows = [["Stage 1", "Nobody will punish him for saving a life", "He will be sent to jail", "fg-fill-b"], ["Stage 3", "A good husband cares for his wife", "People will think he is a bad person", "fg-fill-a"], ["Stage 5", "Life matters more than property rights", "Laws must apply to all: change them lawfully", "fg-fill-c"]];
    let inner = text(280, 16, "Heinz dilemma: the reasoning decides the stage, not the answer", label("fg-ta", "middle", 13)) + text(210, 42, "if he says: steal", label("fg-tm", "middle", 10)) + text(430, 42, "if he says: do not steal", label("fg-tm", "middle", 10));
    rows.forEach(([s, a, b, cls], i) => { const y = 52 + i * 44; inner += rect(10, y, 62, 36, cls, 8) + text(41, y + 22, s, label("fg-t", "middle", 11)) + text(84, y + 22, a, label("fg-t", "start", 10)) + text(310, y + 22, b, label("fg-t", "start", 10)); });
    return FG.svg(inner, "A table with three rows, stages one, three and five, giving a sample reason for stealing the drug and a reason for not stealing it, to show that the stage depends on the reasoning", { w: 560, h: 196 });
  })();
  FIGURES["moral-development-reasoning-intuition"] = [
    { section: "Key ideas", caption: "Three levels, six stages, each stage more adequate than the last in Kohlberg's theory.", svg: ladder },
    { section: "Worked examples", caption: "The same answer can come from different stages of reasoning.", svg: heinz },
  ];

  const systems = (() => {
    const cx = 200, cy = 128;
    return FG.svg(
      text(260, 16, "Bronfenbrenner's ecological systems", label("fg-ta", "middle", 14)) +
      ellipse(cx, cy, 185, 100, "fg-fill-d") + ellipse(cx, cy, 148, 80, "fg-fill-b") + ellipse(cx, cy, 111, 60, "fg-fill-c") + ellipse(cx, cy, 74, 40, "fg-fill-a") + ellipse(cx, cy, 36, 18, "fg-fill-b") +
      text(cx, cy + 4, "child", label("fg-t", "middle", 11)) +
      text(cx, cy - 26, "microsystem", label("fg-t", "middle", 10)) + text(cx, cy - 46, "mesosystem", label("fg-t", "middle", 10)) + text(cx, cy - 66, "exosystem", label("fg-t", "middle", 10)) + text(cx, cy - 86, "macrosystem", label("fg-t", "middle", 10)) +
      text(400, 70, "micro: family, school, peers", label("fg-tm", "start", 10)) + text(400, 88, "meso: links between them", label("fg-tm", "start", 10)) + text(400, 106, "exo: a parent's workplace", label("fg-tm", "start", 10)) + text(400, 124, "macro: culture, laws, values", label("fg-tm", "start", 10)) + text(400, 148, "chronosystem: change over", label("fg-tb", "start", 10)) + text(400, 162, "time and history", label("fg-tb", "start", 10)),
      "Nested ellipses with the child at the centre, surrounded by the microsystem, mesosystem, exosystem and macrosystem, with notes on each and on the chronosystem", { w: 560, h: 240 });
  })();
  const designs = (() => {
    const c = chart({ x: [20, 80], y: [40, 110], pad: { l: 52, r: 16, t: 28, b: 56 } });
    return c.wrap(c.axes({ xlabel: "age", ylabel: "reasoning score (illustrative)", origin: false, xticks: [[25], [40], [55], [70]], yticks: [] }) +
      c.curve((a) => 100 - 0.55 * (a - 25), "fg-b", { from: 25, to: 80 }) + c.curve((a) => (a < 55 ? 100 : 100 - 0.9 * (a - 55)), "fg-a", { from: 25, to: 80 }) +
      c.text(26, 104, "same people followed over time", label("fg-ta", "start", 11)) + c.text(40, 58, "different people at one time (cross-sectional)", label("fg-tb", "start", 11)),
      "An illustrative chart where the cross-sectional curve declines steadily from age twenty five while the longitudinal curve stays level until the mid fifties and then declines more gently");
  })();
  FIGURES["lifespan-development-perspective"] = [
    { section: "Key ideas", caption: "Development happens inside nested contexts.", svg: systems },
    { section: "Worked examples", caption: "Why design matters: cross-sectional data can show earlier decline than longitudinal data (illustrative, after Schaie).", svg: designs },
  ];
})();
