// Built-in topics (Psychology, graduate, batch 5: social and cultural psychology): social cognition,
// cultural psychology, intergroup relations.
(() => {
  const { chart, text, line, arrow, circle, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "social-cognition-dual-process-models",
      subject: "Psychology",
      stage: "Graduate",
      title: "Social Cognition: Dual-Process Models, Schemas and Automaticity",
      keywords: ["social cognition", "dual process models of social judgment", "automatic versus controlled processing", "continuum model of impression formation", "three stage model of attribution correction", "social priming replication", "hypothesis confirming social inference", "thin slice judgments", "face based trait inferences", "mentalizing network temporoparietal junction", "implicit measures predictive validity", "motivated reasoning in social judgment"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Social cognition** is the study of how people perceive, interpret, remember and use information about other people and about themselves. It applies the methods of cognitive psychology to social judgment: how we form impressions, explain behavior, decide whom to trust and predict what others will do.",
        "A central theme is that much of social judgment is **fast and automatic** and based on prior knowledge, such as categories, schemas and expectations, while some of it is **slow and controlled**. Dual-process models describe how the two interact and when each is used.",
        "The field was also at the center of the replication debate, because some of the most striking early demonstrations of automatic social influence have not held up, and this reshaped what researchers accept as evidence.",
      ],
      key: [
        "**Schemas and scripts:** organized knowledge structures about people, roles and events that guide attention, interpretation and memory and fill in missing information.",
        "**Dual-process models:** judgments result from an automatic, associative process and a controlled, effortful process. Bargh's **four horsemen** distinguish automatic processes as being unaware, unintended, efficient (not requiring resources) and uncontrollable.",
        "**Continuum model (Fiske and Neuberg):** impression formation starts with automatic categorization and moves toward individuating, attribute-by-attribute processing only if the target is relevant and the perceiver has motivation and capacity.",
        "**Cognitive miser versus motivated tactician:** people conserve effort, but they can deploy careful thought when goals, accountability or stakes require it.",
        "**Mentalizing:** inferring others' beliefs and intentions, which engages a network that includes the temporoparietal junction and medial prefrontal cortex.",
      ],
      theory: [
        "**Categorization first.** On meeting a person, we automatically assign them to categories such as age, sex and race, which brings associated beliefs to mind. This is fast and often useful but can produce stereotyped judgments, particularly when perceivers are hurried, distracted or motivated to confirm expectations.",
        "**Anchoring and correction.** Gilbert proposed that observers first automatically characterize behavior in terms of the actor's disposition and then, with effort, correct for situational factors. Because correction requires resources, it is the step that fails under cognitive load, which explains why the correspondence bias is stronger when people are busy.",
        "**Confirmation processes.** Perceivers with an expectation selectively attend to, interpret and remember information that fits, and they may ask questions that elicit confirming answers. Expectations can thus seem validated even when they are unfounded.",
        "**Motivated reasoning.** People reach desired conclusions only to the extent that they can construct justifications that seem reasonable, so motives bias which evidence is considered and how it is weighed, within limits set by plausibility.",
        "**Implicit social cognition.** Reaction-time measures such as the Implicit Association Test aim to capture automatic associations that people may not report. Their meaning is debated: they measure associations with moderate reliability, and the link between those associations and behavior is smaller than was originally hoped.",
      ],
      proofs: [
        "**Cognitive load and attribution (1988).** Gilbert, Pelham and Krull had participants watch a silent video of a woman who seemed anxious while subtitles said that she was discussing either anxiety-provoking or benign topics. Participants who were not busy took the topic into account, but those who were mentally loaded with a memory task rated her as dispositionally anxious in both conditions. The finding supports the idea that situational correction is effortful.",
        "**Expectancy and interpretation (1978, 1983).** Snyder and Swann found that interviewers testing whether a person was extraverted asked questions that tended to elicit extraverted answers, so that the interviewees came to look as the interviewers expected. Darley and Gross (1983) showed participants a video of a child performing on a test. Those told that the child came from a high-income family judged the performance as above grade level, and those told she was from a low-income family judged the same performance as below, so that expectations shaped the interpretation of ambiguous information.",
        "**Social priming and its failure to replicate (1996, 2012).** Bargh, Chen and Burrows reported that participants exposed to words related to the elderly later walked more slowly down a corridor. Doyen and colleagues (2012) tried to replicate the study with automatic infrared timing and found the effect only when the experimenters believed in it and timed participants by hand, suggesting experimenter expectancy. Several other social priming effects have also not replicated, and the field now regards the evidence for strong effects of subtle primes on complex behavior as weak.",
        "**Thin slices and faces (1992, 2005).** Ambady and Rosenthal found that ratings of teachers made from brief silent video clips, in some cases only a few seconds long, correlated substantially (about $.7$) with student evaluations at the end of the term. Todorov and colleagues (2005) found that judgments of competence from a one-second look at the faces of political candidates predicted about $70\\%$ of U.S. Senate and House election outcomes. Such findings show that quick judgments contain some information, but critics point out that the judgments may reflect cues that are not valid indicators of ability, and later work found weaker predictive validity in other settings.",
        "**The mentalizing network (2003).** Saxe and Kanwisher scanned people reading stories about false beliefs and stories about outdated physical representations such as photographs. The right temporoparietal junction responded more strongly to the stories about beliefs, which suggested that this region is specialized for reasoning about others' mental states. Later work found that the region is also involved in attention reorienting, so its specificity has been debated.",
        "**Predictive validity of implicit measures (2009, 2013, 2019).** Greenwald and colleagues' meta-analysis found that IAT scores predicted behavior with a correlation of about $.27$, compared with about $.36$ for explicit measures. Oswald and colleagues (2013) reported smaller correlations for discriminatory behavior (around $.14$). Forscher and colleagues (2019) combined hundreds of studies of interventions to change implicit measures and found that effects on the implicit measures were small and that there was little evidence that they changed behavior. Test-retest reliability of the IAT is usually around $.5$.",
        "**Motivated reasoning (1990).** Kunda reviewed experiments in which people evaluated evidence about a threatening claim, such as the link between caffeine and disease for heavy coffee drinkers. People used more critical scrutiny for conclusions they did not like, and generated more supportive evidence for those they did, but only within what seemed plausible. This model explains biased judgments without assuming that people ignore evidence.",
      ],
      example: [
        "**Continuum model.** A manager sees an applicant who belongs to a stereotyped group. If the manager is rushed and the applicant is one of many, the impression stays at the **category-based** end. If the manager is accountable for the decision and has time, they attend to the applicant's **individual** record.",
        "**IAT D score.** The mean reaction time is $750$ ms in the compatible block and $900$ ms in the incompatible block, with a pooled standard deviation of $250$ ms. The $D$ score is $\\dfrac{900 - 750}{250} = 0.60$, a moderately large association by the usual benchmarks.",
        "**Reliability limits prediction.** If a measure has test-retest reliability $.50$ and a behavior measure has reliability $.80$, the maximum correlation between them is $\\sqrt{.50 \\times .80} \\approx .63$ even if the true constructs are perfectly related, and typical observed values are far lower.",
      ],
      mistakes: [
        "Treating **automatic** as meaning **inevitable**. Automatic processes can be influenced by goals and context.",
        "Interpreting an **implicit score** as a fixed, individual diagnosis of a person's bias.",
        "Believing that the findings of early **social priming** studies are well established.",
        "Assuming that **first impressions** are accurate because they are confident and fast.",
        "Attributing the **correspondence bias** to a lack of intelligence. It appears to be a failure to correct under limited resources.",
      ],
      formulas: [
        "attribution: automatic characterization $\\to$ effortful correction for the situation (fails under load)",
        "IAT $D = \\dfrac{M_{\\text{incompatible}} - M_{\\text{compatible}}}{SD_{\\text{pooled}}}$",
        "maximum correlation between two measures $= \\sqrt{r_{xx}\\, r_{yy}}$",
        "impression formation: category-based $\\leftrightarrow$ individuating, depending on motivation and capacity",
      ],
      deep: {
        intro: [
          "**Accountability and accuracy.** Telling perceivers that they will have to justify their judgments to someone with unknown views tends to make them process information more carefully, and reduces some biases, although it can also produce hedging and compromise.",
          "**Stereotype application and control.** Devine proposed that stereotypes are automatically activated for everyone who knows them, but that low-prejudice people can control their application through effort. Later studies showed that activation itself varies with goals and context.",
          "**Social neuroscience.** Imaging studies relate social judgments to activity in regions such as the amygdala, medial prefrontal cortex and temporoparietal junction. The inferences from regional activation to specific social processes are weaker than the findings might suggest, for the reasons discussed under reverse inference.",
        ],
        key: [
          "**Accountability:** the expectation that one will have to justify a judgment to others.",
          "**Activation versus application:** a stereotype coming to mind versus being used in judgment.",
          "**Reverse inference:** inferring a mental process from the activity of a brain region.",
        ],
        example: [
          "**Accountability.** Raters told that they must justify scores to a panel pay more attention to evidence.",
          "**Control.** A person notices a stereotype coming to mind and chooses to disregard it in a decision.",
          "**Reverse inference.** Concluding that someone is in love because the insula was active.",
        ],
        mistakes: [
          "Assuming accountability always improves accuracy.",
          "Equating the activation of a stereotype with prejudice.",
          "Treating regional brain activity as a readout of a single social process.",
        ],
        formulas: [
          "accountability to an unknown audience $\\to$ more systematic processing",
          "activation $\\neq$ application of a stereotype",
          "region active $\\not\\Rightarrow$ specific process occurred",
        ],
      },
      quiz: [
        mc("Basics", "A schema is", "an organized knowledge structure that guides perception and memory", ["a reaction time", "a brain region", "a personality test"], "Fills in missing information."),
        mc("Basics", "In Gilbert's model, the step that fails under cognitive load is", "correction for the situation", ["characterization", "categorization", "recognition"], "It takes effort."),
        mc("Key ideas", "In the continuum model, individuating processing requires", "motivation and capacity", ["a stereotype", "time pressure", "anonymity"], "Fiske and Neuberg."),
        mc("Key ideas", "A cognitive miser", "conserves mental effort", ["never thinks", "always reasons carefully", "avoids people"], "Versus motivated tactician."),
        mc("Worked examples", "Compatible $750$ ms, incompatible $900$ ms and SD $250$ ms give an IAT $D$ of", "0.60", ["0.17", "6.0", "0.06"], "$150/250$."),
        mc("Worked examples", "With reliabilities $.50$ and $.80$, the maximum correlation between two measures is about", ".63", [".40", ".90", "1.0"], "$\\sqrt{.40}$."),
        mc("Worked examples", "A rushed manager forming an impression of an applicant is most likely to rely on", "category-based processing", ["individuating processing", "no information", "a lie detector"], "Low capacity.", true),
        mc("Theory and evidence", "In Gilbert, Pelham and Krull's study, loaded participants rated the woman as anxious", "regardless of the topic of conversation", ["only for anxious topics", "only for benign topics", "not at all"], "No correction."),
        mc("Theory and evidence", "Doyen and colleagues' replication of the elderly priming study found an effect only when", "experimenters expected it and timed by hand", ["timing was automatic", "participants were older", "words were longer"], "Experimenter expectancy."),
        mc("Theory and evidence", "Forscher and colleagues found interventions that changed implicit measures had", "little evidence of changing behavior", ["large behavioral effects", "no effect on measures at all", "effects only in children"], "2019 meta-analysis.", true),
        mc("Common mistakes", "Automatic processes are inevitable", "false: goals and context can influence them", ["true", "true for stereotypes only", "true for priming only"], "Control is possible."),
        mc("Common mistakes", "The early social priming findings are", "not well established, since many failed to replicate", ["firmly established", "proven universal", "supported by all labs"], "Replication problems."),
        mc("Common mistakes", "A confident, fast first impression is", "not necessarily accurate", ["always accurate", "always wrong", "impossible"], "Some validity, but weak."),
        mc("Quick reference", "The region most associated with reasoning about false beliefs in Saxe and Kanwisher's study was the", "right temporoparietal junction", ["amygdala", "visual cortex", "cerebellum"], "Mentalizing."),
        mc("Quick reference", "Expecting to justify a judgment to others is called", "accountability", ["priming", "anchoring", "habituation"], "Increases effortful processing."),
      ],
    },
    {
      id: "cultural-psychology-self-cognition-values",
      subject: "Psychology",
      stage: "Graduate",
      title: "Cultural Psychology: Self, Cognition and Values Across Cultures",
      keywords: ["cultural psychology", "independent and interdependent self construal", "individualism and collectivism dimensions", "schwartz theory of basic values", "holistic versus analytic thinking east and west", "self enhancement across cultures", "reference group effect in likert ratings", "rice theory of culture", "cultural tightness and looseness", "cultural frame switching", "cultural change toward individualism", "ultimatum game across societies"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Cultural psychology** studies how culture, a shared system of meanings, values, practices and institutions, shapes psychological processes, and how those processes in turn sustain culture. It asks whether basic findings about perception, thought, the self and emotion hold across cultures or vary with them.",
        "Much of psychology has been based on **WEIRD** samples (Western, educated, industrialized, rich and democratic), which are unusual in some respects. Cross-cultural comparisons test the generality of findings, while cultural psychology goes further and treats culture as constitutive of mind.",
        "Culture is not a single trait of nations. It varies within countries, changes over time and is only one of several influences. Claims about cultural differences therefore need careful attention to measurement, effect sizes and alternative explanations.",
      ],
      key: [
        "**Self-construal:** an **independent** self is defined by internal attributes, goals and abilities, and an **interdependent** self is defined by relationships and roles (Markus and Kitayama, 1991).",
        "**Dimensions of cultural variation:** Hofstede's individualism-collectivism, power distance and others, and **Schwartz's** ten basic values arranged on two dimensions (openness versus conservation, self-enhancement versus self-transcendence).",
        "**Holistic versus analytic cognition:** attention to context and relationships (more common in East Asian samples) versus attention to focal objects and categories (more common in Western samples), according to Nisbett's account.",
        "**Cultural tightness-looseness:** the strength of social norms and the tolerance of deviation. It is related to ecological and historical threat.",
        "**Cultural frame switching:** bicultural individuals shift between cultural interpretive frames in response to cues.",
      ],
      theory: [
        "**Culture and self.** If the self is understood as a bounded individual, motives such as self-esteem, uniqueness and consistency are emphasized. If the self is relational, harmony, fitting in and the fulfilment of roles take priority. These orientations are said to be fostered by different social practices, from child rearing to economic arrangements.",
        "**Where do differences come from?** Proposals include subsistence and ecology (for example herding versus farming), the spread of institutions such as markets and religion and historical threats. Rice farming, which requires coordinated irrigation, has been linked to more interdependent norms than wheat farming. These are historical hypotheses that are hard to test.",
        "**Measurement and equivalence.** Comparing mean ratings across cultures assumes that the scale means the same in each. Differences in response styles (acquiescence, extreme responding) and in the standards of comparison people use can create or hide differences. Direct tests of measurement invariance and behavioral measures are needed.",
        "**Magnitude and overlap.** Cultural differences are differences between **averages**. Within-culture variation is usually much larger than the difference between cultures, so even a sizable difference leaves most people from different cultures overlapping.",
        "**Culture is dynamic.** Societies change, and the same individual can access different cultural frames according to context, so culture is better thought of as a set of available meanings than as a fixed trait of a person.",
      ],
      proofs: [
        "**Independent and interdependent selves (1991).** Markus and Kitayama proposed the distinction between independent and interdependent self-construals and reviewed evidence that it affects cognition, emotion and motivation. Self-descriptions give some support: in the Twenty Statements Test, Americans more often describe themselves with abstract traits, while Japanese participants more often refer to roles and situations (Cousins, 1989). The theory has been influential but criticized for treating cultures as uniform and for relying on self-report.",
        "**Is the need for positive self-regard universal? (1999, 2007).** Heine, Lehman, Markus and Kitayama reviewed evidence that North Americans tend to self-enhance, rating themselves above average, while Japanese participants often self-criticize. Heine and Hamamura (2007) combined $91$ comparisons and found a large difference in self-enhancement between Western and East Asian samples on most measures, though East Asians show self-enhancement on some culturally valued traits. This indicates that the **form** of the motive may differ across cultures.",
        "**Attention to context (2001, 2003).** Masuda and Nisbett showed participants animated underwater scenes and asked what they had seen. Americans mentioned the focal fish first and more often, while Japanese participants mentioned more background elements and relationships, about $60\\%$ more, and recognized the fish less well when it was placed against a new background. In the framed-line test (Kitayama and colleagues, 2003), Americans were more accurate in reproducing absolute line length, and Japanese participants in reproducing the line relative to its frame. Not all follow-up studies have found the effects to be robust, and the size of the differences varies with the task.",
        "**WEIRD samples (2005, 2010).** In ultimatum game experiments across $15$ small-scale societies, Henrich and colleagues found that average offers varied from about $26\\%$ of the pie among the Machiguenga of Peru to over $50\\%$ among the Lamalera whale hunters of Indonesia, and that the variation was related to the degree of market integration and cooperative practices. Henrich, Heine and Norenzayan (2010) argued that WEIRD populations are often outliers on measures such as fairness, visual illusions and moral reasoning, so that they are a poor basis for generalizing to humans.",
        "**Tight and loose cultures (2011).** Gelfand and colleagues surveyed people in $33$ nations about the strength of norms and the tolerance of deviance. Countries such as Pakistan, Malaysia and Singapore were relatively tight, while Ukraine, Estonia and Hungary were relatively loose. Tightness was higher in nations with histories of ecological threat such as scarcity, disease and territorial conflict, which suggests that strict norms help coordination under threat. The measure is based on self-report, and the pattern is a correlation at the national level.",
        "**Rice and wheat (2014).** Talhelm and colleagues compared people in rice-growing southern China and wheat-growing northern China and found that those from rice regions were more holistic in thought and less individualistic, even when comparing neighboring counties. The study offers a way to separate farming practices from national differences, but later studies have replicated some of the findings and not others, and the causal story is debated.",
        "**Reference-group effects (2002).** Heine, Lehman, Peng and Greenholtz found that when people rate themselves on scales such as conscientiousness, they compare themselves with others in their own culture, so rating means across nations can be misleading. For example, national differences in self-reported conscientiousness were the opposite of those found with objective behavioral measures, such as walking speed and postal efficiency. The finding is a warning that cross-cultural comparisons of rating scale means need caution.",
        "**Cultural frame switching (2000).** Hong, Morris, Chiu and Benet-Martínez primed Hong Kong students with icons of American or Chinese culture and then asked them to explain the behavior of a fish swimming ahead of a group. Participants exposed to Chinese icons gave more situational explanations related to the group than those exposed to American icons. The result suggests that culture works as a set of accessible frames, and not as a fixed property of a person.",
        "**Cultural change (2017).** Santos, Varnum and Grossmann examined indicators of individualistic practices, such as living alone, household size and divorce, in $78$ countries from $1960$ to $2014$, and found a rise in most of them, linked to socioeconomic development. This indicates that cultural patterns change, and that comparisons between societies at one time are snapshots.",
      ],
      example: [
        "**Overlap.** Suppose two cultures differ by $d = 0.5$ on a trait with equal standard deviations. The probability that a randomly chosen person from the higher culture scores above a randomly chosen person from the other is $\\Phi\\!\\left(\\dfrac{d}{\\sqrt{2}}\\right) = \\Phi(0.354) \\approx .64$. For $d = 0.2$ it is about $.56$. Most of the variation is within cultures.",
        "**Controlling response style.** A respondent rates five items $4, 5, 5, 3, 5$, a mean of $4.4$. Centering within the person gives $-0.4, +0.6, +0.6, -1.4, +0.6$, which removes a general tendency to agree.",
        "**Reference group.** A student in a country with high norms of diligence rates themselves $4$ out of $7$ on conscientiousness while a student in a country with lower norms rates themselves $5$, though the first one works longer hours. The ratings reflect the comparison standard as well as behavior.",
      ],
      mistakes: [
        "Treating **countries** as homogeneous cultures with a single value.",
        "Interpreting **mean differences** as if every person in a culture shared the trait.",
        "Comparing **Likert means** across cultures without checking response style or measurement invariance.",
        "Assuming **cultural differences** are fixed or biological. They change and depend on context.",
        "Treating a **WEIRD** sample as the default for \"people\".",
      ],
      formulas: [
        "common-language effect size $= \\Phi\\!\\left(\\dfrac{d}{\\sqrt{2}}\\right)$ (equal SDs)",
        "within-person centering: $x_{ij}^* = x_{ij} - \\bar x_i$",
        "independent self: self $=$ attributes; interdependent self: self $=$ relationships",
        "culture $=$ shared meanings and practices, varying within and between societies",
      ],
      deep: {
        intro: [
          "**Emotion across cultures.** Cultures differ in which emotions are valued (high-arousal positive emotions such as excitement versus low-arousal ones such as calm), which influences ideals, behavior and even the choice of products and the kind of happiness pursued.",
          "**Acculturation.** People who live in a new culture adopt, retain or integrate cultural practices to varying degrees. Integration, in which both cultures are valued, is often associated with better adjustment, although the context of discrimination and opportunity matters.",
          "**Methods.** Good cross-cultural studies use samples that are matched or well described, test measurement equivalence, include behavioral and implicit measures, and replicate across many sites.",
        ],
        key: [
          "**Ideal affect:** the emotional states that a culture values most.",
          "**Acculturation:** changes in people who live in contact with a second culture.",
          "**Measurement equivalence:** the instrument means the same thing in each group.",
        ],
        example: [
          "**Ideal affect.** Americans more often prefer excitement and East Asians calm.",
          "**Acculturation.** An immigrant keeps home-language friendships and adopts local work norms.",
          "**Equivalence.** A scale shows the same factor structure in two languages.",
        ],
        mistakes: [
          "Assuming that emotion words translate exactly.",
          "Treating acculturation as an all-or-nothing change.",
          "Interpreting differences from non-equivalent instruments.",
        ],
        formulas: [
          "ideal affect varies: high-arousal versus low-arousal valued",
          "acculturation strategies: integration, assimilation, separation, marginalization",
          "valid comparison needs measurement equivalence",
        ],
      },
      quiz: [
        mc("Basics", "In an independent self-construal, the self is defined mainly by", "internal attributes and goals", ["family roles only", "geography", "the weather"], "Markus and Kitayama."),
        mc("Basics", "WEIRD stands for Western, educated, industrialized, rich and", "democratic", ["diverse", "dynamic", "disciplined"], "Henrich and colleagues."),
        mc("Key ideas", "Holistic cognition emphasizes", "context and relationships", ["isolated objects only", "rules only", "speed"], "Nisbett's account."),
        mc("Key ideas", "Cultural tightness refers to", "the strength of norms and low tolerance of deviation", ["economic wealth", "population size", "age"], "Gelfand."),
        mc("Worked examples", "Two cultures differing by $d = 0.5$ give a probability of superiority of about", ".64", [".95", ".50", ".31"], "$\\Phi(0.354)$."),
        mc("Worked examples", "Ratings $4, 5, 5, 3, 5$ centered within the person give the first value", "-0.4", ["4", "0", "+0.6"], "$4 - 4.4$."),
        mc("Worked examples", "A mean difference between cultures means that", "the distributions overlap substantially", ["no overlap", "everyone differs", "the cultures are identical"], "Within-culture variance is large.", true),
        mc("Theory and evidence", "In Masuda and Nisbett's aquarium study, Japanese participants mentioned", "more background elements than Americans", ["fewer background elements", "no fish", "only the focal fish"], "About 60% more."),
        mc("Theory and evidence", "Heine and colleagues' reference group study showed that", "rating means across cultures can be misleading", ["ratings are always valid", "culture has no effect", "behavior is irrelevant"], "Comparison standards differ."),
        mc("Theory and evidence", "Hong and colleagues' priming of Chinese versus American icons produced", "different attributions, supporting cultural frame switching", ["no change", "identical answers", "a language change"], "Culture as accessible frames.", true),
        mc("Common mistakes", "Treating a country as one culture with a single value is", "an oversimplification", ["accurate", "required", "proven"], "Variation within countries."),
        mc("Common mistakes", "Comparing Likert means across cultures requires checking", "response styles and measurement invariance", ["sample color", "alphabetical order", "median age"], "Acquiescence and extreme responding."),
        mc("Common mistakes", "Cultural differences are", "dynamic and context-dependent", ["fixed forever", "biological", "meaningless"], "They change with development.", true),
        mc("Quick reference", "Santos, Varnum and Grossmann found individualistic practices", "rose in most of $78$ countries from 1960 to 2014", ["fell everywhere", "did not change", "rose only in one country"], "Cultural change."),
        mc("Quick reference", "Schwartz's value dimensions include openness versus", "conservation", ["wealth", "silence", "age"], "And self-enhancement versus self-transcendence."),
      ],
    },
    {
      id: "intergroup-relations-identity-conflict-contact",
      subject: "Psychology",
      stage: "Graduate",
      title: "Intergroup Relations: Social Identity, Conflict and Contact",
      keywords: ["intergroup relations", "social identity theory tajfel and turner", "self categorization theory", "integrated threat theory", "social dominance orientation", "system justification theory", "dehumanization and intergroup emotions", "intergroup contact meta analysis", "jigsaw classroom cooperative learning", "radio soap opera in rwanda", "contact effects in field experiments", "prejudice reduction interventions"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Intergroup relations** is the study of how people think about, feel toward and behave toward members of their own and other social groups, and how conflict, cooperation, discrimination and solidarity between groups arise. It connects individual psychology with history, politics and social structure.",
        "Two traditions are central. **Realistic conflict** accounts focus on competition over scarce resources, and **social identity** accounts focus on the need for a positive group-based self. A third set of models treats intergroup attitudes as justifications of hierarchy.",
        "Reducing prejudice and conflict is also a practical aim. The best-studied approach, **intergroup contact**, has strong support in correlational work, but evidence from field experiments is more mixed, and the field has become more careful about what interventions achieve.",
      ],
      key: [
        "**Social identity theory (Tajfel and Turner):** people derive part of their self-concept from group membership and are motivated to see their group positively, which leads to **positive distinctiveness** through favorable comparison with outgroups.",
        "**Self-categorization theory (Turner):** whether people think of themselves as individuals or as group members depends on the context, and when the group identity is salient, behavior follows group norms.",
        "**Threat and dominance models:** **integrated threat theory** (realistic threat, symbolic threat, intergroup anxiety and negative stereotypes), **social dominance theory** (support for group hierarchy, measured as SDO) and **system justification** (motivation to see existing arrangements as fair).",
        "**Dehumanization:** denying others full human qualities, which makes harm and exclusion easier.",
        "**Intergroup contact:** Allport's hypothesis that contact reduces prejudice under conditions of equal status, common goals, cooperation and institutional support.",
      ],
      theory: [
        "**Why groups matter psychologically.** Mere categorization into groups can produce favoritism, and identification increases it. Group membership satisfies needs for belonging and distinctiveness, and gives a means of self-evaluation. These processes need no prior conflict.",
        "**Why conflict arises.** Competition for resources or status, perceived threats to values and group-based emotions such as anger, fear and contempt all drive hostility. Different emotions lead to different actions: fear to avoidance, anger to confrontation, contempt to exclusion.",
        "**Hierarchy and ideology.** People who prefer hierarchical group relations (high SDO) tend to endorse ideologies that justify inequality. System justification suggests that even disadvantaged groups may sometimes endorse arrangements that disadvantage them, because they reduce uncertainty and discomfort.",
        "**How contact is supposed to work.** Mediators include greater knowledge about the outgroup, reduced anxiety, increased empathy and perspective-taking, and re-categorization (seeing a shared, superordinate group). Contact with one outgroup member can generalize to the group if the member is seen as typical.",
        "**Which contact, for whom?** The effects depend on the quality of contact (cooperative, equal-status, voluntary) and on the group. Contact under competition or in unequal settings can intensify hostility. Contact tends to benefit majority group attitudes more than those of minority groups, and it may reduce minority groups' support for collective action.",
      ],
      proofs: [
        "**Categorization and identity (1971, 1979).** Tajfel and colleagues created groups on trivial bases, such as a preference for one painter, and found that participants allocated more to members of their own group even when they could not gain personally and did not know anyone. Participants sometimes preferred to maximize the difference between groups over maximizing the joint payoff. Tajfel and Turner (1979) built social identity theory to explain this. The paradigm shows that favoritism can arise easily, but it does not show that it leads to hostility.",
        "**Superordinate goals (1954, 1961).** Sherif's field studies at summer camps for boys found that competition between groups produced hostility, and that bringing the groups together for pleasant activities did not reduce it, but cooperative tasks with goals that required both groups did. The work supports realistic conflict theory and the role of common goals, though the camps were small, all-male and had a high degree of experimenter control.",
        "**A large meta-analysis (2006).** Pettigrew and Tropp reviewed $515$ studies, with $713$ samples and over $250{,}000$ participants, and found that intergroup contact was associated with less prejudice, with a mean correlation of about $-.21$ (about $d = -.43$), and a stronger association of about $-.29$ in studies where Allport's conditions were present. Mediation analyses suggested that reduced anxiety and increased empathy and knowledge played a role. Most studies were correlational, so people with less prejudice may seek out more contact.",
        "**A cautionary review (2019).** Paluck, Green and Green reviewed randomized and field studies of contact and found that the evidence for lasting effects of contact on prejudice and behavior is more limited than the correlational literature implies. Most experiments measured attitudes shortly after contact, many involved short laboratory interactions and few measured behavior over time. They called for more field experiments with long follow-up.",
        "**Contact can backfire (2014, 2021).** Enos randomly assigned Spanish-speaking confederates to appear on the platforms of Boston commuter trains and found that regular commuters became more exclusionary toward immigrants after a short period of exposure. Lowe (2021) randomly assigned Indian men to cricket teams with members of different castes, and found that **cooperative** contact (as teammates) increased friendship and trust, whereas **adversarial** contact (as opponents) did not and could increase negative attitudes. Together they show that the kind of contact matters.",
        "**Cooperative contact in the field (2018).** Scacco and Warren randomly assigned young men in Nigeria to computer-training classes that were mixed or segregated by religion, and found that those in mixed classes behaved less discriminatory toward the other group in a behavioral game and in some real-world choices, such as visiting a market in the other group's area. It is among the strongest field evidence for a behavioral effect of sustained, cooperative contact.",
        "**Changing norms (2009).** Paluck randomly assigned communities in Rwanda to listen to a radio soap opera that modeled reconciliation, or to a health program. After a year, listeners' personal beliefs had not changed much, but their perceptions of social norms and their behaviors, such as discussion of sensitive issues and willingness to intermarry, had changed. The result suggests that interventions may work by changing what people believe others do and expect.",
        "**Dehumanization in the brain (2006).** Harris and Fiske scanned people viewing photographs of social groups. Photographs of extreme outgroups, such as homeless people and drug addicts, evoked less activity in a region of the medial prefrontal cortex associated with thinking about people than other groups did. The finding supports the idea that some groups are treated more like objects, but the activation difference does not by itself show dehumanization.",
      ],
      example: [
        "**Effect size conversion.** A correlation of $r = -.21$ corresponds to $d = \\dfrac{2r}{\\sqrt{1 - r^2}} = \\dfrac{-.42}{.978} \\approx -.43$. It explains $r^2 = .044$, about $4\\%$, of the variance in prejudice. With Allport's conditions, $r = -.29$ gives $d \\approx -.61$ and about $8\\%$ of the variance.",
        "**Allocation choice.** Given a choice between (ingroup $19$, outgroup $25$), which maximizes the joint payoff, and (ingroup $7$, outgroup $1$), which maximizes the difference, participants in the minimal group studies often chose the latter, giving the ingroup less in absolute terms but more than the outgroup.",
        "**Two kinds of contact.** Teammates from different castes cooperate toward a shared goal (equal status, common goals), while opposing teams compete. The first resembles Allport's conditions, and the second does not.",
      ],
      mistakes: [
        "Treating the **correlation** between contact and tolerance as proof that contact reduces prejudice.",
        "Assuming that **any** contact is beneficial. Competitive, unequal or involuntary contact can backfire.",
        "Assuming that **changing attitudes** will change behavior without measuring it.",
        "Treating **in-group favoritism** as the same thing as out-group hostility.",
        "Ignoring the **minority group's perspective**: contact can reduce its support for efforts to change inequality.",
      ],
      formulas: [
        "$d = \\dfrac{2r}{\\sqrt{1 - r^2}}$; variance explained $= r^2$",
        "social identity: categorization $\\to$ identification $\\to$ comparison $\\to$ positive distinctiveness",
        "contact effect $\\approx$ f(equal status, common goals, cooperation, support) via anxiety, empathy, knowledge",
        "ingroup favoritism $\\neq$ outgroup hostility",
      ],
      deep: {
        intro: [
          "**Extended and imagined contact.** Knowing that an ingroup member has a friend in the outgroup, or imagining a positive interaction, can reduce prejudice and is useful where real contact is rare, though effects tend to be modest and short-lived.",
          "**Collective action.** Group-based anger and a sense of efficacy and identification drive collective action by disadvantaged groups. Contact with advantaged groups may reduce prejudice and reduce collective action at the same time (the irony of harmony).",
          "**Structural factors.** Intergroup attitudes are shaped by laws, segregation and economic conditions. Psychological interventions work within these structures and cannot replace changes to them.",
        ],
        key: [
          "**Extended contact:** reduced prejudice from knowing that ingroup members have outgroup friends.",
          "**Irony of harmony:** positive contact increasing acceptance of inequality among disadvantaged groups.",
          "**Collective action:** group-based efforts to change the status of one's group.",
        ],
        example: [
          "**Extended contact.** A student learns that a friend has a close friend from another religion.",
          "**Irony of harmony.** A minority employee feels positive toward colleagues and is less inclined to press for policy change.",
          "**Collective action.** A petition or protest to change a policy.",
        ],
        mistakes: [
          "Expecting imagined contact to produce lasting change alone.",
          "Treating reduced prejudice as the same as reduced structural inequality.",
          "Ignoring the effect of the broader context on whether contact is positive.",
        ],
        formulas: [
          "extended contact: ingroup friend has outgroup friend $\\to$ less prejudice (modest)",
          "contact $\\to$ lower prejudice but possibly lower collective action among the disadvantaged",
          "structure $+$ psychology $\\to$ intergroup outcomes",
        ],
      },
      quiz: [
        mc("Basics", "Social identity theory says people seek", "positive distinctiveness for their group", ["isolation", "neutral comparison", "maximum conflict"], "Tajfel and Turner."),
        mc("Basics", "Allport's conditions for contact include equal status, common goals, cooperation and", "institutional support", ["competition", "anonymity", "short duration"], "Four conditions."),
        mc("Key ideas", "Realistic conflict theory emphasizes", "competition over resources", ["only identity", "only language", "only personality"], "Sherif."),
        mc("Key ideas", "Social dominance orientation is a preference for", "group-based hierarchy", ["equality", "isolation", "cooperation"], "Sidanius and Pratto."),
        mc("Worked examples", "A correlation of $r = -.21$ explains about what share of variance?", "4%", ["21%", "42%", "2%"], "$r^2 = .044$."),
        mc("Worked examples", "Converted to $d$, $r = -.21$ is about", "-0.43", ["-0.21", "-2.1", "-0.04"], "$2r/\\sqrt{1-r^2}$."),
        mc("Worked examples", "In the allocation choice, participants who pick (ingroup $7$, outgroup $1$) over (ingroup $19$, outgroup $25$) are maximizing", "the difference between groups", ["the joint payoff", "fairness", "the outgroup's gain"], "Despite earning less.", true),
        mc("Theory and evidence", "Pettigrew and Tropp's meta-analysis found contact was associated with", "less prejudice (mean r about -.21)", ["more prejudice", "no change", "only more knowledge"], "515 studies."),
        mc("Theory and evidence", "In Lowe's cricket study, teammates from different castes showed", "more friendship and trust than adversarial contact", ["less trust", "no effect", "more hostility than opponents"], "Cooperative contact helped."),
        mc("Theory and evidence", "Paluck's Rwanda radio soap opera mainly changed", "perceived norms and behavior, not personal beliefs", ["beliefs only", "nothing", "language"], "A year after the broadcast.", true),
        mc("Common mistakes", "The correlation between contact and tolerance proves contact reduces prejudice", "false: tolerant people may seek more contact", ["true", "true if r is large", "true for experiments only"], "Direction of causation."),
        mc("Common mistakes", "Any contact between groups reduces prejudice", "false: competitive or unequal contact can backfire", ["true", "true in schools only", "true for adults only"], "Enos and Lowe."),
        mc("Common mistakes", "Ingroup favoritism is the same as outgroup hostility", "false: favoritism can occur without hostility", ["true", "true in minimal groups", "proven"], "Distinct processes.", true),
        mc("Quick reference", "Self-categorization theory says that group identity depends on", "context and salience", ["age", "language alone", "income alone"], "Turner."),
        mc("Quick reference", "Harris and Fiske's scans found less medial prefrontal activity for", "extreme outgroups such as homeless people", ["family members", "friends", "teachers"], "Linked to dehumanization."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const continuum = (() => {
    const box = (x, y, w, h, t, d, cls) => rect(x, y, w, h, cls, 10) + text(x + w / 2, y + 22, t, label("fg-t", "middle", 11)) + text(x + w / 2, y + 38, d, label("fg-tm", "middle", 9));
    return FG.svg(
      text(280, 16, "Fiske and Neuberg's continuum model", label("fg-ta", "middle", 14)) +
      box(8, 74, 96, 52, "Encounter", "a person", "fg-fill-a") + box(142, 74, 112, 52, "Categorize", "automatic: age, sex, race", "fg-fill-b") + box(292, 74, 112, 52, "Motivation", "and capacity?", "fg-fill-d") +
      box(440, 24, 114, 52, "Category-based", "impression", "fg-fill-b") + box(440, 124, 114, 52, "Individuating", "attributes weighed", "fg-fill-c") +
      arrow(106, 100, 140, 100, "fg-ink") + arrow(256, 100, 290, 100, "fg-ink") + arrow(406, 86, 438, 56, "fg-ink") + arrow(406, 114, 438, 144, "fg-ink") +
      text(414, 54, "low", label("fg-tb", "end", 10)) + text(414, 150, "high", label("fg-tc", "end", 10)),
      "A flow from encountering a person to automatic categorization to a decision about motivation and capacity, leading either to a category based impression when low or to individuating processing when high", { w: 570, h: 196 });
  })();
  const iat = (() => {
    const c = chart({ x: [0, 4], y: [600, 960], pad: { l: 52, r: 16, t: 28, b: 52 } });
    return c.wrap(c.axes({ ylabel: "mean reaction time (ms), axis starts at 600", origin: false, yticks: [[700], [800], [900]] }) + c.rect(0.5, 600, 1.5, 750, "fg-fill-a") + c.rect(2.0, 600, 3.0, 900, "fg-fill-b") +
      c.text(1.0, 765, "750", label("fg-t", "middle", 13)) + c.text(2.5, 915, "900", label("fg-t", "middle", 13)) +
      c.text(1.0, 580, "compatible block", label("fg-tm", "middle", 10)) + c.text(2.5, 580, "incompatible block", label("fg-tm", "middle", 10)) +
      c.text(0.1, 900, "D = (900 - 750) / 250", label("fg-tb", "start", 11)) + c.text(0.1, 875, "  = 0.60", label("fg-tb", "start", 11)),
      "A bar chart of mean reaction times in an implicit association test: seven fifty milliseconds in the compatible block and nine hundred in the incompatible block, giving a D score of point six");
  })();
  FIGURES["social-cognition-dual-process-models"] = [
    { section: "Key ideas", caption: "Impressions move from category-based to individuating processing only with motivation and capacity.", svg: continuum },
    { section: "Worked examples", caption: "An IAT D score divides the reaction-time difference by the pooled standard deviation (SD = 250 ms).", svg: iat },
  ];

  const selves = (() => {
    return FG.svg(
      text(280, 16, "Two models of the self", label("fg-ta", "middle", 14)) +
      circle(140, 112, 56, "fg-fill-a") + text(140, 108, "Self", label("fg-t", "middle", 13)) + text(140, 124, "traits, goals", label("fg-tm", "middle", 10)) +
      text(140, 190, "Independent: self is a bounded", label("fg-tm", "middle", 10)) + text(140, 203, "set of internal attributes", label("fg-tm", "middle", 10)) +
      circle(400, 112, 40, "fg-fill-b") + text(400, 116, "Self", label("fg-t", "middle", 13)) +
      circle(342, 62, 28, "fg-fill-c") + text(342, 66, "family", label("fg-t", "middle", 10)) +
      circle(462, 62, 28, "fg-fill-c") + text(462, 66, "friends", label("fg-t", "middle", 10)) +
      circle(400, 172, 28, "fg-fill-c") + text(400, 176, "work", label("fg-t", "middle", 10)) +
      text(400, 222, "Interdependent: self is defined by", label("fg-tm", "middle", 10)) + text(400, 235, "relationships and roles", label("fg-tm", "middle", 10)),
      "Two diagrams: an independent self shown as a separate circle of traits and goals, and an interdependent self shown overlapping with circles for family, friends and work", { w: 560, h: 246 });
  })();
  const overlap = (() => {
    const c = chart({ x: [-3.5, 4], y: [0, 0.5], pad: { l: 20, r: 16, t: 28, b: 44 } });
    const pdf = (m) => (x) => Math.exp(-0.5 * (x - m) ** 2) / Math.sqrt(2 * Math.PI);
    return c.wrap(c.axes({ xlabel: "trait score (standard deviations)", origin: false, xticks: [[-2], [0], [0.5], [2]], yticks: [] }) +
      c.curve(pdf(0), "fg-b", { from: -3.5, to: 4 }) + c.curve(pdf(0.5), "fg-a", { from: -3.5, to: 4 }) +
      c.line(0, 0, 0, pdf(0)(0), "fg-grid", true) + c.line(0.5, 0, 0.5, pdf(0.5)(0.5), "fg-grid", true) +
      c.text(-1.0, 0.44, "culture B", label("fg-tb", "end", 11)) + c.text(1.6, 0.44, "culture A (d = 0.5)", label("fg-ta", "start", 11)) +
      c.text(3.9, 0.3, "a random person from A", label("fg-tm", "end", 10)) + c.text(3.9, 0.26, "outscores one from B", label("fg-tm", "end", 10)) + c.text(3.9, 0.22, "only 64% of the time", label("fg-tm", "end", 10)),
      "Two heavily overlapping bell curves for two cultures whose means differ by half a standard deviation, showing that a random person from the higher group outscores one from the other about sixty four percent of the time");
  })();
  FIGURES["cultural-psychology-self-cognition-values"] = [
    { section: "Key ideas", caption: "Independent and interdependent self-construals (after Markus and Kitayama).", svg: selves },
    { section: "Worked examples", caption: "A cultural difference of d = 0.5 still leaves the groups overlapping a great deal.", svg: overlap },
  ];

  const sit = (() => {
    const steps = [["Categorize", "us and them"], ["Identify", "with the ingroup"], ["Compare", "ingroup and outgroup"], ["Positive", "distinctiveness"]];
    let inner = text(280, 16, "Social identity theory: from categories to favoritism", label("fg-ta", "middle", 13));
    steps.forEach(([a, b], i) => {
      const x = 8 + i * 138;
      inner += rect(x, 36, 124, 56, i === 3 ? "fg-fill-c" : "fg-fill-a", 10) + text(x + 62, 60, a, label("fg-t", "middle", 12)) + text(x + 62, 78, b, label("fg-tm", "middle", 10));
      if (i < 3) inner += arrow(x + 126, 64, x + 136, 64, "fg-ink");
    });
    inner += text(280, 122, "A threatened or low-status identity can lead to other strategies:", label("fg-tm", "middle", 11)) + text(280, 138, "leaving the group, creative redefinition or collective action.", label("fg-tm", "middle", 11));
    return FG.svg(inner, "Four boxes in sequence: categorize into us and them, identify with the ingroup, compare ingroup and outgroup, and seek positive distinctiveness, with a note on strategies for low-status identities", { w: 560, h: 152 });
  })();
  const contact = (() => {
    const c = chart({ x: [0, 4], y: [-0.36, 0.06], pad: { l: 52, r: 16, t: 28, b: 24 } });
    return c.wrap(c.axes({ ylabel: "correlation of contact with prejudice (r)", origin: false, yticks: [[-0.1], [-0.2], [-0.3]] }) +
      c.rect(0.3, -0.21, 1.1, 0, "fg-fill-a") + c.rect(1.5, -0.29, 2.3, 0, "fg-fill-c") + c.rect(2.7, -0.2, 3.5, 0, "fg-fill-b") +
      c.text(0.7, 0.03, "overall -.21", label("fg-t", "middle", 11)) + c.text(1.9, 0.03, "with Allport's conditions -.29", label("fg-tc", "middle", 10)) + c.text(3.1, 0.03, "without -.20", label("fg-t", "middle", 11)),
      "A bar chart of mean correlations between intergroup contact and prejudice from Pettigrew and Tropp: minus point two one overall, minus point two nine in studies with Allport's conditions and minus point two without");
  })();
  FIGURES["intergroup-relations-identity-conflict-contact"] = [
    { section: "Key ideas", caption: "Social identity theory: categorization leads to identification, comparison and the search for positive distinctiveness.", svg: sit },
    { section: "Worked examples", caption: "Contact is associated with less prejudice, more so when Allport's conditions hold (Pettigrew and Tropp, 2006; approximate).", svg: contact },
  ];
})();
