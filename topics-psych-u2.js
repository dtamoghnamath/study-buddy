// Built-in topics (Psychology, undergraduate, batch 2: social psychology): attribution theory,
// interpersonal attraction, prosocial behavior and helping, aggression, group dynamics and leadership.
(() => {
  const { chart, text, line, arrow, circle, rect, poly } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "attribution-theory-biases",
      subject: "Psychology",
      stage: "Undergraduate",
      title: "Attribution Theory: Covariation, Self-Serving Bias and Culture",
      keywords: ["attribution theory", "heider naive psychology", "kelley covariation model", "consensus distinctiveness consistency", "correspondent inference theory", "actor observer asymmetry", "self-serving bias", "weiner attribution theory", "dispositional versus situational", "ross quiz game", "correspondence bias", "holistic versus analytic attribution"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Attribution theory** studies how people explain behavior, their own and other people's. The central distinction, from Fritz Heider, is between **dispositional** (internal) causes, such as traits and abilities, and **situational** (external) causes, such as pressure, luck or circumstances.",
        "These explanations matter because they guide what we do next. If a classmate fails a test because of laziness, we respond differently than if the test was unfairly hard.",
        "Research has found that people are not neutral detectives. Their attributions follow **systematic patterns of bias**, and some of these patterns differ across cultures.",
      ],
      key: [
        "**Correspondent inference (Jones and Davis):** we infer a trait from an action when the action was freely chosen, was unusual or unexpected, and had few other possible explanations.",
        "**Covariation model (Kelley):** we consider three kinds of information: **consensus** (do others behave this way?), **distinctiveness** (does the person act this way in other situations?) and **consistency** (does this happen at other times?).",
        "**Fundamental attribution (correspondence) bias:** underestimating situational influences on others' behavior and overestimating dispositions.",
        "**Actor-observer difference:** we tend to explain our own behavior by the situation, and other people's by their dispositions.",
        "**Self-serving bias:** we take credit for successes (internal) and blame failures on external factors.",
      ],
      theory: [
        "**Kelley's rule.** A **person** attribution is likely when consensus is low, distinctiveness is low and consistency is high. A **situation (stimulus)** attribution is likely when all three are high. A **circumstance** attribution is likely when consistency is low.",
        "**Weiner's dimensions.** Causes can be classified by **locus** (internal or external), **stability** (stable or unstable) and **controllability**. Failing from lack of ability is internal and stable, while failing from lack of effort is internal and unstable, which predicts different expectations and emotions.",
        "**Why the bias?** Explanations include that behavior is salient and the situation is background (perceptual salience), that dispositional inferences are made quickly and corrected effortfully (anchoring and adjustment), and that people have more information about their own situations.",
        "**Culture.** East Asian participants are more likely to consider context and relationships (holistic), whereas many North American participants focus on the individual (analytic), although the bias appears in both groups, with different strength.",
      ],
      proofs: [
        "**Jones and Harris ($1967$).** Participants read an essay supporting or opposing Fidel Castro and rated the writer's real attitude. When the writer had freely chosen the position, readers inferred a matching attitude. When told the writer had been assigned the position, they still inferred a partly matching attitude, though weaker. This is the correspondence bias: the situation (assignment) was ignored too much.",
        "**The quiz game ($1977$).** Ross, Amabile and Steinmetz randomly assigned students to be questioner or contestant in a general knowledge quiz. Questioners made up difficult questions from their own knowledge, which obviously gave them an advantage. Observers and contestants nevertheless rated the questioners as more knowledgeable than the contestants. The role advantage was overlooked, and a trait was inferred.",
        "**Covariation test (McArthur, $1972$).** Participants read sentences such as \"John laughs at the comedian\" with consensus, distinctiveness and consistency information. Their attributions largely matched Kelley's predictions: low consensus, low distinctiveness and high consistency produced person attributions, while high on all three produced attributions to the comedian. Consensus information was used less than predicted, which points to a weaker use of base rates.",
        "**Self-serving bias ($1975$).** Miller and Ross reviewed studies in which people received success or failure feedback. Participants made more internal attributions after success and more external ones after failure. Part of the effect reflects motivation (protecting self-esteem) and part reflects information (people expect success and so explain it by themselves). Distinguishing the two has been hard.",
        "**Culture and attribution ($1994$).** Morris and Peng showed participants cartoons of a fish swimming ahead of a group of fish. American participants more often explained the lead fish's behavior by its internal traits, while Chinese participants more often pointed to the group. In explanations of newspaper stories about murders, English-language papers emphasized the killer's character and Chinese-language papers emphasized circumstances and relationships.",
        "**Actor-observer evidence ($1971$, $1973$).** Jones and Nisbett proposed the asymmetry, and Nisbett and colleagues found that students explained their own choice of, say, a college major by features of the options, but explained their friends' choices more by the friends' personalities. The effect is not always found, and it depends on the kind of behavior and how well the observer knows the actor.",
      ],
      example: [
        "A driver cut off in traffic thinks \"what a jerk\", but explains his own similar move as \"I was in a rush\": actor-observer difference.",
        "A student who gets an A says \"I'm smart\", and who gets a D says \"the test was unfair\": self-serving bias.",
        "Everyone in the class fails an exam, including the usual top students: consensus is high, so the failure is attributed to the exam.",
      ],
      mistakes: [
        "Believing that the fundamental attribution error is universal and equally strong in every culture. The size of the effect varies.",
        "Treating all dispositional inferences as wrong. Behavior often does reflect stable traits.",
        "Confusing locus (internal or external) with stability. Effort and ability are both internal but differ in stability.",
      ],
      formulas: [
        "person: low consensus, low distinctiveness, high consistency",
        "situation: high consensus, high distinctiveness, high consistency",
        "circumstance: low consistency",
        "Weiner: locus $\\times$ stability $\\times$ controllability",
        "bias: overrate dispositions of others, underrate their situations",
      ],
      deep: {
        intro: [
          "**Consequences.** Attributions shape blame, helping and expectations. People are more likely to help if they attribute need to uncontrollable causes.",
          "**Attribution in education.** Teaching students to attribute failure to effort and strategy, not ability, can improve persistence.",
          "**Relationships.** Distressed couples tend to attribute a partner's negative behavior to stable traits and positive behavior to the situation.",
        ],
        key: [
          "**Defensive attribution:** blaming victims to feel that the world is safe and that bad things will not happen to us.",
          "**Intergroup (ultimate) attribution error:** explaining an outgroup member's bad acts by disposition and good acts by circumstance, and the opposite for the ingroup.",
          "**Attributional retraining:** interventions that shift attributions for failure to controllable causes.",
        ],
        example: [
          "**Defensive.** \"She must have been careless\" about a person who was robbed.",
          "**Ultimate attribution.** Crediting a rival team's win to luck and one's own team's win to skill.",
          "**Retraining.** After a failed exam, a student is encouraged to see the result as a signal to change study strategy.",
        ],
        mistakes: [
          "Using attributions to justify blame without examining the evidence.",
          "Overlooking that attributions differ between partners in a conflict.",
          "Assuming that a self-serving bias reflects dishonesty.",
        ],
        formulas: [
          "defensive attribution: blame the victim to feel safe",
          "ultimate attribution error: ingroup good $\\to$ disposition, outgroup good $\\to$ situation",
          "controllable cause $\\to$ more blame, less help",
        ],
      },
      quiz: [
        mc("Basics", "A dispositional attribution explains behavior by", "internal traits or abilities", ["the situation", "luck", "the weather"], "Versus situational causes."),
        mc("Basics", "Self-serving bias means taking credit for", "successes and blaming failures on external factors", ["failures only", "other people's successes", "luck only"], "Protects self-esteem."),
        mc("Key ideas", "In Kelley's model, which information asks whether others behave the same way?", "consensus", ["distinctiveness", "consistency", "control"], "Consensus is about other people."),
        mc("Key ideas", "The actor-observer difference says we explain our own behavior mostly by", "the situation", ["our traits", "our genes", "chance only"], "While others' behavior is explained by traits."),
        mc("Worked examples", "Low consensus, low distinctiveness and high consistency suggest an attribution to", "the person", ["the situation", "chance", "the stimulus"], "Kelley's rule."),
        mc("Worked examples", "In the quiz game study, observers rated the questioners as", "more knowledgeable, ignoring their role advantage", ["less knowledgeable", "equally knowledgeable", "cheaters"], "Correspondence bias."),
        mc("Worked examples", "Failing because of low effort is classified as", "internal and unstable", ["external and stable", "internal and stable", "external and unstable"], "Effort can change.", true),
        mc("Theory and evidence", "In Jones and Harris's study, readers inferred an attitude matching the essay even when the writer", "had been assigned the position", ["wrote freely", "wrote anonymously", "was a friend"], "Though more weakly."),
        mc("Theory and evidence", "Morris and Peng found Chinese participants more often explained the lead fish by", "the group", ["its traits", "its size", "luck"], "A holistic pattern."),
        mc("Theory and evidence", "Distinguishing motivational from informational causes of self-serving bias has been", "difficult", ["easy", "impossible", "unnecessary"], "Both contribute.", true),
        mc("Common mistakes", "The correspondence bias is", "present across cultures but varies in strength", ["absent in all cultures", "identical everywhere", "found only in children"], "Culture shapes it."),
        mc("Common mistakes", "Effort and ability attributions differ in", "stability", ["locus", "being internal", "being causes"], "Both are internal."),
        mc("Common mistakes", "Dispositional inferences are", "sometimes accurate, since behavior often reflects traits", ["always wrong", "never made", "irrelevant"], "The bias is overuse, not use.", true),
        mc("Quick reference", "Weiner's dimensions are locus, stability and", "controllability", ["intelligence", "culture", "age"], "Three dimensions."),
        mc("Quick reference", "Blaming a victim to feel the world is safe is", "defensive attribution", ["self-serving bias", "mere exposure", "framing"], "A just-world motive."),
      ],
    },
    {
      id: "attraction-relationships",
      subject: "Psychology",
      stage: "Undergraduate",
      title: "Interpersonal Attraction: Proximity, Similarity and Love",
      keywords: ["interpersonal attraction", "proximity effect friendship", "westgate housing study", "similarity attraction", "reciprocity of liking", "physical attractiveness stereotype", "matching hypothesis", "suspension bridge study", "misattribution of arousal", "triangular theory of love", "sternberg love", "investment model", "speed dating research", "romantic relationships psychology"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Interpersonal attraction** is the study of why people come to like and love one another. The strongest predictors are rarely mysterious: who we meet, who is similar to us, and who seems to like us.",
        "Social psychologists separate **initial attraction** (liking a stranger) from **close relationships** (friendship, romance) that depend on interdependence, commitment and shared experience over time.",
        "Many findings are about everyday processes. The surprising part is how powerful simple factors such as physical distance can be.",
      ],
      key: [
        "**Proximity:** we form friendships with people who live and work near us, partly through **mere exposure** (repeated contact increases liking).",
        "**Similarity:** we like people who share our attitudes, values and background, and similarity predicts lasting relationships better than \"opposites attract\".",
        "**Reciprocity:** we like people who like us, especially when the liking is sincere and not automatic.",
        "**Physical attractiveness:** people tend to like attractive others and to assume they have other good traits (the **halo effect**), but personality and similarity matter more over time.",
        "**Love (Sternberg's triangle):** three components, **intimacy**, **passion** and **commitment**, combine to produce kinds of love such as companionate (intimacy and commitment) and consummate (all three).",
      ],
      theory: [
        "**Social exchange and equity.** People evaluate relationships by rewards minus costs, compared with alternatives. Relationships last when partners feel they receive fair outcomes.",
        "**Investment model (Rusbult).** Commitment depends on satisfaction, the quality of alternatives and the size of investments such as time, shared friends and memories.",
        "**Misattribution of arousal.** Arousal produced by something else, such as fear, can be mistaken for attraction to a person who is nearby, consistent with a two-factor view of emotion.",
        "**Evolutionary and social-role accounts.** Evolutionary theories predict sex differences in mate preferences, while social-role theories attribute them to differing gender roles. Differences found in stated preferences are often smaller in actual choices.",
      ],
      proofs: [
        "**Westgate housing ($1950$).** Festinger, Schachter and Back studied married students assigned randomly to apartments in a housing project. About $41\\%$ of residents named next-door neighbors as close friends, about $22\\%$ named those two doors away, and only about $10\\%$ named those at the far end of the building. Since assignment was essentially random, distance, not prior similarity, drove friendship.",
        "**Mere exposure in a classroom ($1992$).** Moreland and Beach had women attend different numbers of class sessions (zero, five, ten or fifteen) as silent confederates. Students who later rated photos of them liked those who had attended more sessions more, and judged them as more similar, even though no one had spoken to them.",
        "**Suspension bridge ($1974$).** Dutton and Aron had a woman interviewer approach men on a high, swaying suspension bridge or on a low, solid bridge, and give them her phone number. About half of the men on the high bridge, roughly $9$ of $18$, called her, compared with about $2$ of $16$ on the low bridge. The explanation is that arousal from fear was misattributed to attraction, though the small samples and later critiques mean the effect should be treated with care.",
        "**Computer dance ($1966$).** Walster and colleagues paired students randomly at a dance. They found that physical attractiveness was the main predictor of how much partners were liked and whether they wished to meet again, with little evidence for the **matching hypothesis** that people prefer partners of similar attractiveness. In real relationships, however, couples are often matched in attractiveness, probably because of realistic choice and competition.",
        "**Similarity (Newcomb, $1961$).** Newcomb gave male students free housing and tracked friendships. Those who had been assigned roommates with similar attitudes were more likely to become friends, and attitude similarity predicted liking more strongly as time went on.",
        "**Speed dating ($2008$).** Eastwick and Finkel found that participants' stated ideals (such as attractiveness or earning potential) did not predict who they actually liked at a speed-dating event. Ideal preferences listed in advance were poor predictors of real attraction in person, suggesting that people have limited insight into what attracts them.",
      ],
      example: [
        "Two students seated next to each other in class become friends: proximity and exposure.",
        "Two people find they share an unusual hobby and quickly feel close: similarity.",
        "A couple with strong intimacy and long-term commitment but declining passion: companionate love.",
      ],
      mistakes: [
        "Believing that opposites attract. Similarity is a far more reliable predictor of attraction.",
        "Treating the suspension bridge study as definitive. It has small samples and alternative explanations.",
        "Assuming that people know what they want in a partner. Stated preferences often fail to predict choices.",
      ],
      formulas: [
        "Westgate: $41\\%$ (next door), $22\\%$ (two doors), $10\\%$ (far end)",
        "love $=$ intimacy $+$ passion $+$ commitment (Sternberg)",
        "satisfaction $-$ alternatives $+$ investments $\\to$ commitment",
        "mere exposure: more contact $\\to$ more liking",
        "reward $-$ cost vs alternatives (social exchange)",
      ],
      deep: {
        intro: [
          "**Online relationships.** Dating apps and social media change who we meet, but the same factors, such as similarity and reciprocity, still matter.",
          "**Relationship maintenance.** Behaviors like accommodation, shared activities and positive illusions help couples last.",
          "**Culture.** Ideas about love, marriage and the role of family differ across cultures.",
        ],
        key: [
          "**Positive illusions:** couples who see each other slightly more positively than a neutral observer would tend to be more satisfied and stay together longer.",
          "**Gottman's findings:** the ratio of positive to negative interactions, and contempt in particular, predict divorce.",
          "**Attachment styles in adults:** secure, anxious and avoidant styles shape adult relationships.",
        ],
        example: [
          "**Positive illusion.** A partner sees a quirky habit as charming.",
          "**Gottman.** A couple that argues but keeps many more positive moments than negative ones fares better than one with frequent contempt.",
          "**Attachment.** An anxious partner repeatedly seeks reassurance, while an avoidant partner withdraws.",
        ],
        mistakes: [
          "Thinking that conflict alone predicts breakups. How couples handle it matters more.",
          "Expecting passion to stay constant. It often declines while intimacy and commitment grow.",
          "Treating attachment styles as fixed labels.",
        ],
        formulas: [
          "positive illusions $\\to$ higher satisfaction",
          "contempt predicts divorce (Gottman)",
          "attachment styles: secure, anxious, avoidant",
        ],
      },
      quiz: [
        mc("Basics", "The mere exposure effect says repeated contact usually", "increases liking", ["decreases liking", "has no effect", "causes fear"], "Zajonc."),
        mc("Basics", "Which factor is a more reliable predictor of attraction?", "similarity", ["being opposites", "randomness", "height"], "\"Opposites attract\" is weakly supported."),
        mc("Key ideas", "The halo effect in attraction is the assumption that attractive people", "have other good traits", ["are dishonest", "are less intelligent", "are lonely"], "A stereotype."),
        mc("Key ideas", "Sternberg's three components of love are intimacy, passion and", "commitment", ["jealousy", "friendship", "agreement"], "Triangular theory."),
        mc("Worked examples", "In the Westgate study, the percentage naming next-door neighbors as close friends was about", "$41\\%$", ["$10\\%$", "$22\\%$", "$90\\%$"], "Versus about $10\\%$ at the far end."),
        mc("Worked examples", "Intimacy plus commitment, without passion, is", "companionate love", ["infatuation", "consummate love", "empty love"], "Sternberg's types."),
        mc("Worked examples", "On the high suspension bridge, about half the men called the interviewer, which is explained by", "misattribution of arousal", ["mere exposure", "similarity", "equity"], "Fear was mistaken for attraction.", true),
        mc("Theory and evidence", "In the computer dance study, the main predictor of liking was", "physical attractiveness", ["similarity of attitudes", "matching attractiveness", "age"], "Little support for matching in that study."),
        mc("Theory and evidence", "Eastwick and Finkel found that stated ideal preferences", "did not predict who participants actually liked", ["predicted perfectly", "were ignored", "were always accurate"], "People lack insight."),
        mc("Theory and evidence", "Rusbult's investment model says commitment depends on satisfaction, alternatives and", "investments", ["age", "income", "luck"], "Time and shared friends are investments.", true),
        mc("Common mistakes", "Opposites attract is", "weakly supported by research", ["strongly supported", "a proven law", "true for friends only"], "Similarity wins."),
        mc("Common mistakes", "The suspension bridge study is", "interesting but small and open to other explanations", ["definitive", "irrelevant", "fraudulent"], "Interpret with care."),
        mc("Common mistakes", "Passion in long relationships", "often declines while intimacy and commitment grow", ["never changes", "always increases", "is the only component"], "Companionate love.", true),
        mc("Quick reference", "Gottman identified which behavior as a strong predictor of divorce?", "contempt", ["humor", "gifts", "travel"], "Toxic communication."),
        mc("Quick reference", "Social exchange theory evaluates relationships by", "rewards minus costs, compared with alternatives", ["age differences", "geography only", "friends' opinions"], "Equity matters too."),
      ],
    },
    {
      id: "helping-prosocial-behavior",
      subject: "Psychology",
      stage: "Undergraduate",
      title: "Prosocial Behavior and Helping: Empathy, Norms and Situations",
      keywords: ["prosocial behavior", "helping behavior", "altruism", "empathy altruism hypothesis", "batson", "darley and latane seizure study", "latane and darley decision model", "kitty genovese", "good samaritan study", "negative state relief", "kin selection", "reciprocal altruism", "social responsibility norm", "bystander intervention"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Prosocial behavior** is any action intended to benefit others. **Altruism** is helping motivated by concern for the other person, and not for rewards. A basic question is whether truly selfless helping exists.",
        "Research on helping began after the $1964$ murder of Kitty Genovese in New York, which newspapers reported as being ignored by $38$ witnesses. Later investigation showed the account was exaggerated, but it inspired decades of useful experiments on **bystander intervention**.",
        "Helping depends on both the **situation** (who is around, how much the emergency is ambiguous) and the **person** (empathy, mood, values).",
      ],
      key: [
        "**Latané and Darley's five steps:** a bystander must **notice** the event, **interpret** it as an emergency, **take responsibility**, **know how to help** and **decide to help**. A failure at any step means no help.",
        "**Diffusion of responsibility:** with more bystanders, each person feels less personally responsible, so help becomes less likely.",
        "**Pluralistic ignorance:** each person looks at others for cues, sees no one reacting and concludes that it is not an emergency.",
        "**Empathy-altruism hypothesis (Batson):** empathic concern produces genuinely altruistic motivation to help, even when escape is easy.",
        "**Evolutionary explanations:** **kin selection** (helping relatives who share genes) and **reciprocal altruism** (helping those who may help back).",
      ],
      theory: [
        "**Cost-reward model.** People weigh the costs of helping (effort, danger, embarrassment) against the costs of not helping (guilt, blame). Helping is more likely when costs are low and the need is clear.",
        "**Egoistic alternatives.** **Negative-state relief** says people help to relieve their own sadness, and **empathic joy** says they help to share in the other's happiness. These challenge the claim that helping can be purely selfless.",
        "**Norms.** The **norm of reciprocity** (return favors) and the **social responsibility norm** (help those who depend on us) encourage helping.",
        "**Person and situation.** Mood, time pressure and the presence of others influence helping strongly, while stable traits such as empathy and moral identity matter as well. Small situational changes can outweigh character.",
      ],
      proofs: [
        "**The seizure study ($1968$).** Darley and Latané had students discuss personal problems over an intercom in separate rooms. One \"participant\" appeared to have a seizure. When the real participant believed they were the only other listener, about $85\\%$ reported the emergency within a minute. When they believed one other bystander was listening, about $62\\%$ did, and with four other bystanders about $31\\%$ did. As the group grew, the help rate fell, which supports diffusion of responsibility.",
        "**Ambiguity and others ($1968$).** Latané and Darley had participants fill in a questionnaire while smoke seeped into the room. Alone, about $75\\%$ reported the smoke. With two passive confederates, only about $10\\%$ did, as the participants relied on their calm to interpret the situation as safe: pluralistic ignorance.",
        "**Empathy-altruism ($1981$).** Batson and colleagues had participants watch \"Elaine\" receiving shocks, and offered to let them take her place or leave. Participants made to feel high empathy helped even when escape was easy, while low-empathy participants helped mainly when escape was hard. This supports an altruistic motive that is not just a way to avoid distress, although critics propose other egoistic explanations.",
        "**The Good Samaritan study ($1973$).** Darley and Batson asked seminary students to walk to another building to give a talk, some on the parable of the Good Samaritan, and a slumped man was lying in the path. Whether they were in a hurry strongly predicted helping: about $63\\%$ of low-hurry students helped, about $45\\%$ of medium-hurry, and about $10\\%$ of high-hurry students, regardless of the talk topic.",
        "**Rethinking Genovese ($2007$).** Manning, Levine and Collins reviewed records and found that the number of witnesses who clearly saw the attack was much smaller than $38$, and that some did call the police. The widely told story was inaccurate, though it still led to productive research.",
        "**Helping in toddlers ($2006$).** Warneken and Tomasello found that $18$-month-old children spontaneously helped an experimenter who could not reach a dropped object or open a door, without being asked or rewarded. This suggests an early tendency to help, which later experience and culture shape.",
      ],
      example: [
        "A person sees someone collapse in a crowded station and assumes someone else has called: diffusion of responsibility.",
        "Hearing a loud crash, a person looks at others, who seem calm, and decides it is nothing: pluralistic ignorance.",
        "A volunteer who feels deep concern for a stranger helps even when she could leave: an altruistic motive, according to Batson.",
      ],
      mistakes: [
        "Concluding that people are indifferent in emergencies. People help a great deal, especially when the emergency is clear and they are alone with it.",
        "Believing that character alone predicts helping. Time pressure and the situation can matter more.",
        "Treating the standard Genovese story as fact.",
      ],
      formulas: [
        "no other bystander: $85\\%$; $1$ other: $62\\%$; $4$ others: $31\\%$ (Darley and Latané)",
        "five steps: notice, interpret, responsibility, know how, decide",
        "diffusion of responsibility: more bystanders $\\to$ less help",
        "hurry: $63\\%$, $45\\%$, $10\\%$ helped (Good Samaritan)",
        "empathy $\\to$ altruistic motivation (Batson)",
      ],
      deep: {
        intro: [
          "**Training.** Learning about the bystander effect increases the chance that people intervene.",
          "**Online helping.** Social media can spread requests for help but also create diffusion of responsibility.",
          "**Culture.** Norms about helping strangers versus family differ across societies.",
        ],
        key: [
          "**Bystander effect conditions:** the effect is weaker when the situation is clearly dangerous, bystanders are friends or the victim is similar.",
          "**Moral exemplars:** people who risked their lives to rescue others, such as in the Holocaust, often described strong early moral socialization and a sense of connection.",
          "**Prosocial media:** exposure to prosocial content increases helpful behavior in some studies.",
        ],
        example: [
          "**Clear emergency.** A person who sees someone with an obviously life-threatening injury is much more likely to act, even in a crowd.",
          "**Friends.** Bystanders who know each other are more likely to discuss and help.",
          "**Prosocial media.** After playing a cooperative game, participants helped pick up spilled pencils more.",
        ],
        mistakes: [
          "Generalizing the bystander effect to all situations.",
          "Assuming that a failure to help shows bad character.",
          "Forgetting that costs to the helper are real.",
        ],
        formulas: [
          "clear danger $\\to$ weaker bystander effect",
          "friends present $\\to$ more helping",
          "prosocial media $\\to$ more helping (some studies)",
        ],
      },
      quiz: [
        mc("Basics", "Altruism is helping motivated mainly by", "concern for the other person", ["rewards", "being watched", "fear"], "Versus egoistic motives."),
        mc("Basics", "Diffusion of responsibility means that with more bystanders each person feels", "less responsible", ["more responsible", "equally responsible", "unaware"], "Help becomes less likely."),
        mc("Key ideas", "Pluralistic ignorance happens when people", "look to others' calm and conclude there is no emergency", ["all panic", "know exactly what to do", "ignore the victim on purpose"], "Social cues mislead."),
        mc("Key ideas", "Batson's empathy-altruism hypothesis says empathy produces", "genuinely altruistic motivation", ["only selfish motives", "no motivation", "fear"], "Even when escape is easy."),
        mc("Worked examples", "In the seizure study, the percentage reporting within a minute when no other bystander was involved was about", "$85\\%$", ["$31\\%$", "$62\\%$", "$5\\%$"], "Falling to $31\\%$ with four other bystanders."),
        mc("Worked examples", "In the smoke study, participants with two passive confederates reported the smoke about", "$10\\%$ of the time", ["$75\\%$ of the time", "$50\\%$ of the time", "$100\\%$ of the time"], "Versus about $75\\%$ alone."),
        mc("Worked examples", "In the Good Samaritan study, the best predictor of helping was", "whether the student was in a hurry", ["the topic of the talk", "age", "grades"], "Situation over topic.", true),
        mc("Theory and evidence", "Negative-state relief suggests people sometimes help to", "reduce their own sadness", ["increase pay", "avoid police", "impress strangers"], "An egoistic alternative."),
        mc("Theory and evidence", "Later research on the Genovese case found the original account was", "exaggerated", ["fully accurate", "invented entirely", "about a different city"], "Few witnesses saw the attack clearly."),
        mc("Theory and evidence", "Toddlers aged $18$ months in Warneken and Tomasello's study", "spontaneously helped without reward", ["never helped", "helped only for rewards", "helped only family"], "Early tendency to help.", true),
        mc("Common mistakes", "People in emergencies are", "often helpful, especially when alone with a clear emergency", ["always indifferent", "always heroic", "unaffected by others"], "The situation matters."),
        mc("Common mistakes", "Time pressure compared with character as a predictor of helping is", "sometimes stronger", ["irrelevant", "always weaker", "never measured"], "Good Samaritan study."),
        mc("Common mistakes", "The popular $38$ witnesses story is", "not accurate", ["accurate", "proven by video", "from a court record"], "Manning, Levine and Collins.", true),
        mc("Quick reference", "Kin selection explains helping of", "relatives", ["strangers only", "enemies", "rivals"], "Shared genes."),
        mc("Quick reference", "The first of Latané and Darley's five steps is to", "notice the event", ["decide to help", "know how to help", "ask permission"], "Then interpret it as an emergency."),
      ],
    },
    {
      id: "aggression-theories-evidence",
      subject: "Psychology",
      stage: "Undergraduate",
      title: "Aggression: Biology, Learning and the General Aggression Model",
      keywords: ["aggression psychology", "hostile versus instrumental aggression", "frustration aggression hypothesis", "weapons effect", "catharsis hypothesis", "general aggression model", "culture of honor", "testosterone and aggression", "heat and aggression", "media violence research", "cognitive neoassociation", "aggression and violence causes"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Aggression** is behavior intended to harm another person who wants to avoid the harm. **Hostile** (reactive) aggression comes from anger and aims to hurt, and **instrumental** aggression is a means to another goal, such as money or status.",
        "Explanations operate at several levels: **biological** (genes, hormones, brain), **learned** (reinforcement and observation), **situational** (frustration, provocation, heat, weapons) and **cultural** (norms about honor and violence).",
        "The most influential integrative account is the **General Aggression Model**, which describes how personal and situational inputs affect thoughts, feelings and arousal, which lead to appraisal and behavior.",
      ],
      key: [
        "**Frustration-aggression hypothesis:** frustration, blocking of a goal, increases the likelihood of aggression. Berkowitz revised this: frustration produces anger, which leads to aggression when **cues** make it likely.",
        "**Weapons effect:** the mere presence of weapons can increase aggressive thoughts and behavior in provoked people.",
        "**Social learning:** aggression is learned through reinforcement and observation of models, as in Bandura's Bobo doll studies.",
        "**Biology:** testosterone and low serotonin are linked to aggression, as are brain regions that regulate impulse control. Genes matter in interaction with environment.",
        "**Catharsis hypothesis:** the idea that venting aggression reduces it. Evidence mostly shows that venting maintains or increases anger and aggression.",
      ],
      theory: [
        "**General Aggression Model (Anderson and Bushman).** Person factors (traits, beliefs) and situation factors (provocation, cues) feed into the **present internal state** (cognition, affect and arousal), which leads through appraisal and decision processes to thoughtful or impulsive action. Repeated experiences build **aggressive knowledge structures**.",
        "**Heat and aggression.** Hot temperatures are associated with more irritability, aggressive thoughts and violent crime. The exact shape of the relationship is debated.",
        "**Culture of honor.** In regions where reputation protects against threats, insults provoke strong responses, and people are socialized to defend honor.",
        "**Self-control.** Aggression is often a failure of regulation: alcohol, fatigue and ruminating on a provocation all weaken control.",
      ],
      proofs: [
        "**The weapons effect ($1967$).** Berkowitz and LePage angered participants by giving them either one or seven shocks from a partner. Then participants could shock the partner. Angered participants gave more shocks when a rifle and revolver were visible on the table than when badminton racquets were there. The weapons seemed to prime aggressive thoughts. Later meta-analysis supports a small but reliable effect.",
        "**Catharsis does not work ($2002$).** Bushman had angered participants hit a punching bag while thinking about the person who had insulted them, hit it while thinking about fitness, or sit quietly. Afterward, participants could blast the person with loud noise. Those who punched while thinking about the provoker blasted the longest and were the angriest, and the quiet group blasted least. Venting increased aggression.",
        "**Culture of honor ($1996$).** Cohen, Nisbett, Bowdle and Schwarz had a confederate bump male students and insult them. Southern men raised in honor-related regions showed greater increases in cortisol and testosterone and were more likely to behave aggressively in a later confrontation than Northern men, who often laughed it off.",
        "**Media violence ($2010$).** Anderson and colleagues' meta-analysis of studies of violent video games found a small positive association with aggressive behavior, with a correlation of about $r\\approx0.2$ in many analyses. In terms of Cohen's $d$, $d=\\frac{2r}{\\sqrt{1-r^2}}\\approx0.41$ for $r=0.2$. Critics argue that publication bias inflates the estimate and that effects might be smaller, so the size and importance of the effect are debated.",
        "**Biology.** Twin studies estimate a substantial heritability for aggressive behavior, with some studies placing it around $40\\%$-$50\\%$. A well-known gene-environment finding (Caspi and colleagues, $2002$) reported that boys with a low-activity version of the MAOA gene were more likely to become antisocial if they were maltreated, but not if they were not. Replications are mixed.",
        "**Alcohol and provocation.** Experiments show that intoxicated participants respond more aggressively to provocation than sober ones, especially when the provocation is strong. This is consistent with reduced self-control and attention to consequences.",
      ],
      example: [
        "A driver blocked in traffic honks and shouts: frustration leading to hostile aggression.",
        "A thief threatens a shopkeeper to get money: instrumental aggression.",
        "A student punches a pillow while picturing the person who insulted them and then feels angrier: evidence against catharsis.",
      ],
      mistakes: [
        "Assuming that frustration always produces aggression. It depends on cues, appraisals and self-control.",
        "Believing that venting anger is healthy. It generally does not reduce it.",
        "Treating correlations between media violence and aggression as proof that media alone cause violence.",
      ],
      formulas: [
        "frustration $\\to$ anger $\\to$ aggression (given cues)",
        "GAM: person $+$ situation $\\to$ internal state $\\to$ appraisal $\\to$ action",
        "$d=\\dfrac{2r}{\\sqrt{1-r^2}}$; $r=0.2\\Rightarrow d\\approx0.41$",
        "hostile (reactive) vs instrumental (goal-directed)",
        "venting $\\to$ more, not less, aggression",
      ],
      deep: {
        intro: [
          "**Reducing aggression.** Effective approaches include teaching emotional regulation, modeling nonviolent responses and changing norms.",
          "**Cyberaggression.** Anonymity and distance online can reduce inhibitions and increase hostility.",
          "**Intimate partner violence.** Risk factors include a history of violence, alcohol use and attitudes supporting control.",
        ],
        key: [
          "**Hostile attribution bias:** interpreting ambiguous actions as hostile, which predicts reactive aggression, especially in children.",
          "**Relational aggression:** harming others through social exclusion or rumors, more common than physical aggression in some groups.",
          "**Social information processing:** aggressive children encode fewer cues, interpret intent as hostile and generate fewer nonaggressive responses.",
        ],
        example: [
          "**Hostile attribution.** A child bumped in a hallway assumes it was on purpose.",
          "**Relational aggression.** Spreading a rumor to isolate a classmate.",
          "**Intervention.** A program teaches children to pause, consider other explanations and choose a calm response.",
        ],
        mistakes: [
          "Thinking that aggression is only physical.",
          "Treating aggressive children as incapable of change.",
          "Using punishment alone to reduce aggression, which can also model aggression.",
        ],
        formulas: [
          "hostile attribution $\\to$ reactive aggression",
          "relational aggression: harm through relationships",
          "teach pause and reappraise $\\to$ less aggression",
        ],
      },
      quiz: [
        mc("Basics", "Hostile aggression is mainly driven by", "anger, with the aim to hurt", ["money", "status", "curiosity"], "Instrumental aggression serves a goal."),
        mc("Basics", "The catharsis hypothesis says venting aggression", "reduces it (but the evidence mostly does not support this)", ["increases it for sure", "has no effect ever", "is never done"], "Venting tends to maintain or increase anger."),
        mc("Key ideas", "Berkowitz revised the frustration-aggression hypothesis by adding that frustration produces", "anger, and aggressive cues make aggression more likely", ["calm", "obedience", "sleep"], "Cues matter."),
        mc("Key ideas", "The weapons effect is that the sight of weapons can", "increase aggressive thoughts and behavior in provoked people", ["reduce all aggression", "have no effect", "cause calm"], "Berkowitz and LePage."),
        mc("Worked examples", "In Bushman's study, who blasted the longest?", "those who punched the bag while thinking about the provoker", ["those who sat quietly", "those who thought about fitness", "all equally"], "Venting increased aggression."),
        mc("Worked examples", "For a correlation of $r=0.2$, Cohen's $d$ is about", "$0.41$", ["$0.20$", "$1.0$", "$0.02$"], "$d=2r/\\sqrt{1-r^2}$."),
        mc("Worked examples", "A thief threatening a shopkeeper for money shows", "instrumental aggression", ["hostile aggression", "catharsis", "reciprocity"], "Aggression as a means to a goal.", true),
        mc("Theory and evidence", "In the General Aggression Model, inputs affect aggression through the", "present internal state of cognition, affect and arousal", ["weather only", "height", "age only"], "Then appraisal and decision."),
        mc("Theory and evidence", "In the culture of honor study, Southern men showed", "larger increases in cortisol and testosterone after an insult", ["no reaction", "less arousal", "laughter only"], "Cohen and colleagues."),
        mc("Theory and evidence", "Estimates of the effect of violent video games on aggression are", "small and debated, partly because of publication bias", ["huge and certain", "zero and certain", "negative"], "Interpret with caution.", true),
        mc("Common mistakes", "Venting anger is", "generally not an effective way to reduce it", ["a proven cure", "healthy always", "recommended by research"], "Evidence against catharsis."),
        mc("Common mistakes", "Frustration always produces aggression", "false: it depends on cues, appraisal and control", ["true", "true for adults only", "true in the lab only"], "Berkowitz's revision.", true),
        mc("Common mistakes", "Aggression is only physical", "false: relational aggression is also common", ["true", "true for boys", "true for adults"], "Rumors and exclusion count.", true),
        mc("Quick reference", "Hostile attribution bias means interpreting ambiguous acts as", "intentionally hostile", ["kind", "accidental", "irrelevant"], "Predicts reactive aggression."),
        mc("Quick reference", "Alcohol tends to make aggression", "more likely after provocation", ["less likely", "impossible", "unchanged"], "Reduces self-control."),
      ],
    },
    {
      id: "group-dynamics-leadership-styles",
      subject: "Psychology",
      stage: "Undergraduate",
      title: "Group Dynamics and Leadership: Stages, Styles and Group Performance",
      keywords: ["group dynamics", "tuckman stages", "forming storming norming performing", "leadership styles", "lewin lippitt white", "fiedler contingency model", "transformational leadership", "transactional leadership", "process loss", "production blocking", "brainstorming groups", "group cohesion", "great man theory", "social identity theory of leadership"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Group dynamics** is the study of how groups form, develop, make decisions and perform. A **group** is two or more people who interact and depend on one another, with shared goals or identity.",
        "A group's output is not just the sum of its members. It depends on **roles**, **norms** (shared expectations), **cohesion**, communication and **leadership**.",
        "Psychologists ask two practical questions: how do groups develop over time, and what makes **leaders** effective?",
      ],
      key: [
        "**Tuckman's stages:** **forming** (getting acquainted), **storming** (conflict over roles and goals), **norming** (agreement on norms), **performing** (productive work), and later **adjourning**.",
        "**Group performance (Steiner):** actual productivity $=$ potential productivity $-$ **process losses** (coordination problems, loafing, blocking).",
        "**Leadership styles (Lewin):** **authoritarian**, **democratic** and **laissez-faire**. In classic experiments democratic leadership produced better group climate and quality.",
        "**Contingency theories (Fiedler):** the effectiveness of a leader depends on the fit between the leader's style and the situation (leader-member relations, task structure, position power).",
        "**Transformational leadership (Bass):** leaders inspire and develop followers through vision, individual attention and intellectual stimulation, compared with **transactional** leaders who rely on rewards and corrections.",
      ],
      theory: [
        "**Great person versus situation.** Early research looked for the traits of leaders. Traits such as intelligence, extraversion and conscientiousness have modest relations with leader emergence, but the situation and followers also matter.",
        "**Social identity theory of leadership.** Groups prefer leaders who are **prototypical**, who best represent the group's identity, so leadership is partly a matter of fit with the group.",
        "**Group cohesion** raises satisfaction and conformity, and increases performance when the group's norms favor productivity.",
        "**Decision-making problems.** Groups are subject to process losses, such as production blocking in brainstorming (only one person can talk at a time), and to information-sharing failures. Remedies include structured methods and independent idea generation.",
      ],
      proofs: [
        "**Lewin, Lippitt and White ($1939$).** Boys in after-school clubs were led by adults who acted in an authoritarian, democratic or laissez-faire way. Under authoritarian leaders, groups were productive when the leader was present but showed more hostility and scapegoating, and work fell when the leader left. Democratic groups showed good morale and continued work in the leader's absence. Laissez-faire groups were the least productive. Note the small sample and unusual design.",
        "**Brainstorming ($1987$).** Diehl and Stroebe compared real brainstorming groups with **nominal groups**, in which the same number of individuals worked alone and their ideas were pooled afterward. Nominal groups produced more ideas, and experiments pointed to production blocking as the main cause. The belief that group brainstorming boosts creativity is therefore not supported.",
        "**Tuckman's model ($1965$).** Tuckman reviewed $50$ studies of small group development and proposed a sequence. Later reviews find that real groups do not always pass through stages in order, and that groups may cycle, so the model is a useful description and not a strict law.",
        "**Fiedler's contingency model ($1967$).** Fiedler measured leaders' least-preferred-coworker (LPC) score and tested their groups under different situations. Task-oriented (low LPC) leaders performed best in very favorable and very unfavorable situations, and relationship-oriented (high LPC) leaders performed best in moderately favorable ones. The model has been criticized for measurement and consistency, but it introduced the idea of fit.",
        "**Transformational leadership ($2004$).** A meta-analysis by Judge and Piccolo found that transformational leadership was positively related to follower satisfaction, motivation and group performance, with correlations above $0.5$ for follower satisfaction with the leader, and that it predicted outcomes beyond transactional leadership. The studies are largely correlational, based on follower ratings.",
        "**Gender and leadership ($2003$).** Eagly, Johannesen-Schmidt and van Engen's meta-analysis found that women leaders were on average slightly more transformational than men, though differences were small. Women who lead in a style seen as stereotypically masculine can face a backlash, which illustrates how group expectations shape perceptions of leaders.",
      ],
      example: [
        "A new project team argues about who is in charge, then settles on norms and then works efficiently: storming, norming, performing.",
        "A coach who explains the plan, asks the team for input and then decides: a democratic style.",
        "A manager who sets a shared vision and mentors each employee: transformational leadership.",
      ],
      mistakes: [
        "Believing that group brainstorming always outperforms individuals. Pooling ideas from individuals usually yields more.",
        "Treating Tuckman's stages as a fixed timetable for every group.",
        "Assuming that there is one best leadership style for all situations.",
      ],
      formulas: [
        "forming $\\to$ storming $\\to$ norming $\\to$ performing $\\to$ adjourning",
        "actual productivity $=$ potential $-$ process loss",
        "Lewin: authoritarian, democratic, laissez-faire",
        "Fiedler: leader style $\\times$ situation favorableness",
        "transformational vs transactional leadership",
      ],
      deep: {
        intro: [
          "**Teams at work.** Effective teams have clear goals, defined roles, psychological safety and ways to share information.",
          "**Virtual teams.** Remote work changes communication and cohesion but the same processes apply.",
          "**Followers.** Leaders depend on followers, and follower expectations influence who emerges as a leader.",
        ],
        key: [
          "**Psychological safety (Edmondson):** the shared belief that one can speak up without being punished, linked to team learning.",
          "**Shared mental models:** teams perform better when members have similar understandings of tasks and roles.",
          "**Nominal group technique:** members write ideas individually, then share and rank them, reducing blocking and dominance.",
        ],
        example: [
          "**Psychological safety.** A nurse feels able to question a doctor's order, and catches a mistake.",
          "**Shared models.** A surgical team that briefs together before an operation.",
          "**Nominal group.** Students list ideas silently before any discussion.",
        ],
        mistakes: [
          "Mistaking quiet agreement for good decisions.",
          "Allowing the highest-status member to speak first, which can bias the group.",
          "Believing that more cohesion is always better.",
        ],
        formulas: [
          "psychological safety $\\to$ speaking up $\\to$ learning",
          "shared mental models $\\to$ coordination",
          "nominal group: individual ideas first, then pool",
        ],
      },
      quiz: [
        mc("Basics", "In Tuckman's model, the stage with conflict over roles and goals is", "storming", ["forming", "norming", "performing"], "Before norms are agreed."),
        mc("Basics", "Steiner's equation says actual productivity equals potential productivity minus", "process losses", ["profit", "time", "members"], "Coordination problems and loafing."),
        mc("Key ideas", "Lewin's three leadership styles are authoritarian, democratic and", "laissez-faire", ["transformational", "charismatic", "situational"], "Classic club experiments."),
        mc("Key ideas", "Transformational leaders mainly", "inspire and develop followers through vision", ["rely on rewards and punishments", "avoid decisions", "work alone"], "Versus transactional."),
        mc("Worked examples", "In the brainstorming studies, nominal groups produced", "more ideas than real groups", ["fewer ideas", "equal ideas", "no ideas"], "Production blocking."),
        mc("Worked examples", "Under authoritarian leaders, work in the Lewin study", "fell when the leader left", ["rose when the leader left", "was unchanged", "was the best"], "And hostility was higher."),
        mc("Worked examples", "A team that argues over roles, sets norms and then works efficiently has gone through", "storming, norming, performing", ["only forming", "adjourning first", "no stages"], "Tuckman's sequence.", true),
        mc("Theory and evidence", "Fiedler's contingency model says leader effectiveness depends on", "the fit between leader style and the situation", ["traits only", "luck only", "age only"], "Leader-member relations, task structure, power."),
        mc("Theory and evidence", "Judge and Piccolo's meta-analysis found transformational leadership was", "positively related to satisfaction and performance", ["unrelated", "negatively related", "only related to age"], "Largely correlational."),
        mc("Theory and evidence", "Later reviews find Tuckman's stages", "do not always occur in order", ["always occur in order", "never occur", "apply only to children"], "Groups may cycle.", true),
        mc("Common mistakes", "Group brainstorming always beats individuals", "false: pooled individual ideas usually yield more", ["true", "true for creative tasks", "true for large groups"], "Production blocking."),
        mc("Common mistakes", "There is one best leadership style", "false: it depends on the situation and followers", ["true", "true for experts", "true for large groups"], "Contingency view."),
        mc("Common mistakes", "More cohesion is always better", "false: cohesive groups can reinforce unproductive norms", ["true", "true for teams only", "true for new groups"], "Depends on the norms.", true),
        mc("Quick reference", "Psychological safety is a belief that", "one can speak up without being punished", ["one will be paid", "one will lead", "one will win"], "Edmondson."),
        mc("Quick reference", "In the social identity theory of leadership, groups prefer leaders who are", "prototypical of the group", ["unusual", "distant", "powerful only"], "They fit the group's identity."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const weiner = (() => {
    const cell = (x, y, t, d, cls) => rect(x, y, 190, 64, cls, 10) + text(x + 95, y + 26, t, label("fg-t", "middle", 13)) + text(x + 95, y + 46, d, label("fg-tm", "middle", 10));
    return FG.svg(
      text(260, 18, "Weiner's classification of causes (success or failure at a test)", label("fg-ta", "middle", 13)) +
      text(215, 50, "stable", label("fg-tb", "middle", 12)) + text(415, 50, "unstable", label("fg-tb", "middle", 12)) + text(60, 98, "internal", label("fg-tb", "middle", 12)) + text(60, 170, "external", label("fg-tb", "middle", 12)) +
      cell(120, 60, "Ability", "\"I am good at this subject\"", "fg-fill-a") + cell(320, 60, "Effort", "\"I studied hard this week\"", "fg-fill-b") + cell(120, 132, "Task difficulty", "\"the course is hard\"", "fg-fill-c") + cell(320, 132, "Luck", "\"the questions happened to fit\"", "fg-fill-d"),
      "A two by two grid of causes by locus and stability: ability is internal and stable, effort internal and unstable, task difficulty external and stable, and luck external and unstable", { w: 520, h: 212 });
  })();
  const kelley = (() => {
    const row = (y, name, vals, result, cls) => text(14, y + 4, name, label("fg-tb", "start", 11)) + vals.map((v, i) => rect(150 + i * 72, y - 12, 64, 24, v === "high" ? "fg-fill-c" : "fg-fill-b", 6) + text(182 + i * 72, y + 4, v, label("fg-t", "middle", 11))).join("") + text(376, y + 4, result, label(cls, "start", 12));
    return FG.svg(
      text(260, 16, "Kelley's covariation model", label("fg-ta", "middle", 14)) +
      text(182, 40, "consensus", label("fg-tm", "middle", 10)) + text(254, 40, "distinctiveness", label("fg-tm", "middle", 10)) + text(326, 40, "consistency", label("fg-tm", "middle", 10)) +
      row(66, "Person", ["low", "low", "high"], "→ the person", "fg-ta") + row(104, "Situation", ["high", "high", "high"], "→ the situation", "fg-tb") + row(142, "Circumstance", ["", "", "low"], "→ circumstances", "fg-tc") +
      text(260, 182, "Example: \"Sam is laughing at the comedian.\"", label("fg-tm", "middle", 11)),
      "A table of Kelley's covariation model: low consensus, low distinctiveness and high consistency lead to a person attribution; high on all three lead to a situation attribution; low consistency leads to a circumstance attribution", { w: 520, h: 196 });
  })();
  FIGURES["attribution-theory-biases"] = [
    { section: "Key ideas", caption: "Kelley's covariation rule: what the three kinds of information point to.", svg: kelley },
    { section: "Worked examples", caption: "Weiner's grid classifies a cause by locus and stability.", svg: weiner },
  ];

  const westgate = (() => {
    const c = chart({ x: [0, 4], y: [0, 55], pad: { l: 52, r: 16, t: 28, b: 56 } });
    return c.wrap(c.axes({ ylabel: "named as a close friend (%)", origin: false, yticks: [[10], [20], [30], [40], [50]] }) + c.rect(0.3, 0, 1.1, 41, "fg-fill-a") + c.rect(1.5, 0, 2.3, 22, "fg-fill-b") + c.rect(2.7, 0, 3.5, 10, "fg-fill-c") +
      c.text(0.7, 45, "≈41%", label("fg-t", "middle", 12)) + c.text(1.9, 26, "≈22%", label("fg-t", "middle", 12)) + c.text(3.1, 14, "≈10%", label("fg-t", "middle", 12)) +
      c.text(0.7, -6, "next door", label("fg-tm", "middle", 10)) + c.text(1.9, -6, "two doors", label("fg-tm", "middle", 10)) + c.text(3.1, -6, "far end", label("fg-tm", "middle", 10)),
      "A bar chart of the Westgate housing study: about forty one percent named next door neighbors as close friends, about twenty two percent those two doors away and about ten percent those at the far end");
  })();
  const triangle = (() => {
    return FG.svg(
      text(260, 16, "Sternberg's triangular theory of love", label("fg-ta", "middle", 14)) +
      poly([[260, 40], [110, 190], [410, 190]], "fg-fill-d") +
      text(260, 34, "Passion", label("fg-tb", "middle", 12)) + text(96, 208, "Intimacy", label("fg-tb", "end", 12)) + text(424, 208, "Commitment", label("fg-tb", "start", 12)) +
      text(260, 130, "Consummate", label("fg-t", "middle", 12)) + text(260, 146, "(all three)", label("fg-tm", "middle", 10)) +
      text(196, 150, "romantic", label("fg-tm", "middle", 10)) + text(324, 150, "fatuous", label("fg-tm", "middle", 10)) + text(260, 184, "companionate", label("fg-tm", "middle", 10)) +
      text(440, 90, "Only intimacy: liking", label("fg-tm", "start", 10)) + text(440, 104, "Only passion: infatuation", label("fg-tm", "start", 10)) + text(440, 118, "Only commitment: empty love", label("fg-tm", "start", 10)),
      "A triangle with corners labeled passion, intimacy and commitment, and the kinds of love named along its sides and centre", { w: 600, h: 222 });
  })();
  FIGURES["attraction-relationships"] = [
    { section: "Key ideas", caption: "Sternberg's three components of love and the kinds they combine into.", svg: triangle },
    { section: "Worked examples", caption: "Friendship by distance in the Westgate housing study (approximate).", svg: westgate },
  ];

  const seizure = (() => {
    const c = chart({ x: [0, 5], y: [0, 100], pad: { l: 52, r: 16, t: 28, b: 56 } });
    return c.wrap(c.axes({ ylabel: "reported the seizure within a minute (%)", origin: false, yticks: [[25], [50], [75], [100]] }) + c.rect(0.3, 0, 1.3, 85, "fg-fill-a") + c.rect(1.8, 0, 2.8, 62, "fg-fill-b") + c.rect(3.3, 0, 4.3, 31, "fg-fill-c") +
      c.text(0.8, 91, "85%", label("fg-t", "middle", 13)) + c.text(2.3, 68, "62%", label("fg-t", "middle", 13)) + c.text(3.8, 37, "31%", label("fg-t", "middle", 13)) +
      c.text(0.8, -9, "no other bystander", label("fg-tm", "middle", 10)) + c.text(2.3, -9, "1 other", label("fg-tm", "middle", 10)) + c.text(3.8, -9, "4 others", label("fg-tm", "middle", 10)),
      "A bar chart from Darley and Latane: eighty five percent reported the seizure with no other bystander, sixty two percent with one other and thirty one percent with four others");
  })();
  const steps = (() => {
    const labels = [["1. Notice", "the event"], ["2. Interpret", "as an emergency"], ["3. Take", "responsibility"], ["4. Know", "how to help"], ["5. Decide", "to help"]];
    let inner = text(260, 16, "Five steps before a bystander helps", label("fg-ta", "middle", 14));
    labels.forEach(([a, b], i) => { const x = 10 + i * 102; inner += rect(x, 40, 92, 58, i === 4 ? "fg-fill-c" : "fg-fill-a", 10) + text(x + 46, 64, a, label("fg-t", "middle", 11)) + text(x + 46, 82, b, label("fg-tm", "middle", 10)); if (i < 4) inner += arrow(x + 92, 69, x + 102, 69, "fg-ink"); });
    inner += text(260, 126, "A \"no\" at any step means no help.", label("fg-tb", "middle", 12)) + text(260, 148, "Step 2 fails with pluralistic ignorance; step 3 fails with diffusion of responsibility.", label("fg-t", "middle", 11));
    return FG.svg(inner, "Five boxes in sequence: notice, interpret as an emergency, take responsibility, know how to help and decide to help", { w: 520, h: 164 });
  })();
  FIGURES["helping-prosocial-behavior"] = [
    { section: "Key ideas", caption: "Latané and Darley's five steps toward helping.", svg: steps },
    { section: "Worked examples", caption: "More bystanders, less help (Darley and Latané, 1968).", svg: seizure },
  ];

  const gam = (() => {
    const box = (x, y, w, h, t, d, cls) => rect(x, y, w, h, cls, 10) + text(x + w / 2, y + 22, t, label("fg-t", "middle", 12)) + text(x + w / 2, y + 40, d, label("fg-tm", "middle", 10));
    return FG.svg(
      text(260, 16, "General Aggression Model", label("fg-ta", "middle", 14)) +
      box(10, 30, 120, 58, "Person", "traits, beliefs", "fg-fill-a") + box(10, 100, 120, 58, "Situation", "provocation, cues, heat", "fg-fill-b") +
      arrow(132, 59, 168, 80, "fg-ink") + arrow(132, 129, 168, 108, "fg-ink") +
      box(170, 54, 150, 80, "Internal state", "thoughts, feelings, arousal", "fg-fill-d") + arrow(322, 94, 356, 94, "fg-ink") +
      box(358, 54, 150, 80, "Appraisal and decision", "impulsive or thoughtful", "fg-fill-c") +
      text(260, 182, "The outcome feeds back into what the person learns next time.", label("fg-t", "middle", 11)),
      "A flow diagram of the General Aggression Model: person and situation inputs lead to an internal state of thoughts, feelings and arousal, then to appraisal and decision, with feedback", { w: 520, h: 198 });
  })();
  const hostileInstr = (() => {
    const col = (x, title, rows, cls) => rect(x, 30, 240, 138, cls, 12) + text(x + 120, 54, title, label("fg-t", "middle", 14)) + rows.map((r, i) => text(x + 120, 80 + i * 22, r, label("fg-tm", "middle", 11))).join("");
    return FG.svg(
      text(260, 16, "Two kinds of aggression", label("fg-ta", "middle", 14)) +
      col(10, "Hostile (reactive)", ["driven by anger", "aim: to hurt", "impulsive", "example: a punch after an insult"], "fg-fill-b") +
      col(270, "Instrumental (proactive)", ["a means to a goal", "aim: money, status, power", "planned or calculated", "example: a robbery"], "fg-fill-a"),
      "Two columns comparing hostile aggression, which is driven by anger, with instrumental aggression, which is a means to another goal", { w: 520, h: 182 });
  })();
  FIGURES["aggression-theories-evidence"] = [
    { section: "Key ideas", caption: "The General Aggression Model combines person and situation through the internal state.", svg: gam },
    { section: "Worked examples", caption: "Hostile and instrumental aggression differ in motive.", svg: hostileInstr },
  ];

  const tuckman = (() => {
    const c = chart({ x: [0, 10], y: [0, 100], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "time in the group", ylabel: "group productivity (illustrative)", origin: false, xticks: [], yticks: [] }) + c.curve((t) => (t < 2 ? 25 + 12 * t : t < 4 ? 49 - 14 * Math.sin(((t - 2) / 2) * Math.PI) : t < 6 ? 49 + 17 * (t - 4) : 83 + 3 * Math.sin((t - 6) / 2)), "fg-a", { from: 0, to: 9.6 }) +
      c.text(0.2, 12, "forming", label("fg-tb", "start", 11)) + c.text(2.2, 12, "storming", label("fg-tb", "start", 11)) + c.text(4.3, 12, "norming", label("fg-tb", "start", 11)) + c.text(6.8, 12, "performing", label("fg-tb", "start", 11)) +
      c.line(2, 0, 2, 100, "fg-grid", true) + c.line(4, 0, 4, 100, "fg-grid", true) + c.line(6, 0, 6, 100, "fg-grid", true),
      "An illustrative curve of group productivity over time through Tuckman's stages: modest while forming, dipping during storming, rising during norming and highest while performing");
  })();
  const leaderStyles = (() => {
    const rows = [["Authoritarian", "leader decides", "productive when watched; hostility, scapegoating", "fg-fill-b"], ["Democratic", "group takes part", "good morale; work continues without leader", "fg-fill-c"], ["Laissez-faire", "leader steps back", "least productive, little direction", "fg-fill-d"]];
    let inner = text(260, 16, "Lewin, Lippitt and White (1939)", label("fg-ta", "middle", 14)) + text(70, 42, "style", label("fg-tm", "middle", 10)) + text(190, 42, "how decisions are made", label("fg-tm", "middle", 10)) + text(390, 42, "what happened in the club", label("fg-tm", "middle", 10));
    rows.forEach(([a, b, c, cls], i) => { const y = 52 + i * 44; inner += rect(10, y, 120, 36, cls, 8) + text(70, y + 23, a, label("fg-t", "middle", 11)) + text(140, y + 23, b, label("fg-t", "start", 11)) + text(270, y + 23, c, label("fg-t", "start", 11)); });
    return FG.svg(inner, "A table of three leadership styles from Lewin, Lippitt and White: authoritarian, democratic and laissez-faire, with how decisions are made and what happened in the clubs", { w: 560, h: 196 });
  })();
  FIGURES["group-dynamics-leadership-styles"] = [
    { section: "Key ideas", caption: "Tuckman's stages: groups often dip in productivity while they work out roles (illustrative).", svg: tuckman },
    { section: "Worked examples", caption: "Three leadership styles in the classic club experiments.", svg: leaderStyles },
  ];
})();
