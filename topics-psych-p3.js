// Built-in topics (Psychology, high school): attitudes and persuasion, group behavior,
// prejudice and discrimination, research ethics, reading psychology claims critically.
(() => {
  const { chart, text, line, arrow, circle, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "attitudes-persuasion",
      subject: "Psychology",
      stage: "High school",
      title: "Attitudes and Persuasion: Dissonance, Two Routes and Compliance",
      keywords: ["attitudes", "attitude change", "cognitive dissonance theory", "festinger and carlsmith", "elaboration likelihood model", "central route", "peripheral route", "foot in the door", "door in the face", "mere exposure effect", "compliance techniques", "advertising psychology"],
      theoryHeading: "Theory and evidence",
      intro: [
        "An **attitude** is a lasting evaluation of a person, object or idea, made of **feelings**, **beliefs** and a tendency to **act**. Attitudes shape what we choose, but our behavior can also shape our attitudes.",
        "**Persuasion** is an attempt to change attitudes or behavior. It depends on the **source** (who is speaking), the **message** (what is said) and the **audience** (who is listening).",
        "Psychologists study two related questions: when do attitudes predict behavior, and how do people change their minds, whether by good arguments, by social pressure or by the need to feel consistent?",
      ],
      key: [
        "**Cognitive dissonance** (Leon Festinger): we feel uncomfortable when our actions and beliefs conflict, and we often reduce the discomfort by **changing the belief** to fit what we did.",
        "**Elaboration likelihood model** (Petty and Cacioppo): there are two routes to persuasion. The **central route** uses careful thought about the arguments. The **peripheral route** uses cues such as an attractive or famous speaker, or how many people agree.",
        "**Foot-in-the-door:** agreeing to a small request makes people more likely to agree to a larger one later.",
        "**Door-in-the-face:** after refusing a very large request, people are more likely to agree to a smaller one.",
        "**Mere exposure effect:** repeated contact with something, without any bad experience, tends to increase liking for it.",
      ],
      theory: [
        "**Self-perception and commitment.** After a small act, people may infer \"I am the kind of person who does this\", which helps explain foot-in-the-door. Public commitments are especially strong.",
        "**Reciprocity.** The door-in-the-face works partly because the requester seems to have made a concession, and people feel pressure to return a concession.",
        "**When thinking is high or low.** If the topic matters to you and you have time and ability, argument quality matters most. If you are distracted or uninterested, surface cues matter most. Attitudes formed by the central route tend to last longer and resist change better.",
        "**Insufficient justification.** Dissonance is strongest when you cannot blame outside pressure for your behavior. A large reward gives an easy excuse, so little attitude change is needed. A small reward leaves no excuse, so the attitude shifts.",
      ],
      proofs: [
        "**Festinger and Carlsmith ($1959$).** Students did a boring task (turning pegs). Afterward, some were paid one dollar and others twenty dollars to tell the next participant that the task was fun, and a control group did not lie. Later, asked how enjoyable the task really was on a scale from $-5$ to $+5$, the control group averaged about $-0.45$, the twenty-dollar group about $-0.05$ and the one-dollar group about $+1.35$. The group with the weak justification changed its belief the most, as dissonance theory predicts.",
        "**Elaboration likelihood experiment ($1981$).** Petty, Cacioppo and Goldman had students hear a talk proposing a new exam requirement. For students who were personally affected (high involvement), strong arguments persuaded far more than weak ones, and the speaker's expertise mattered little. For students not affected (low involvement), the speaker's expertise mattered, and argument strength mattered little. This supports two routes whose use depends on motivation.",
        "**Foot-in-the-door ($1966$).** In a field study by Freedman and Fraser, homeowners first asked to display a small sign or sign a petition about safe driving were much more likely, two weeks later, to agree to put a large, ugly sign on their lawn: roughly half agreed, compared with fewer than one in five of those who had not been asked the small favor first.",
        "**Door-in-the-face ($1975$).** Cialdini and colleagues asked college students to spend two years as volunteer counselors for juvenile offenders, which almost everyone refused. When the same students were then asked to chaperone a single zoo trip, about $50\\%$ agreed, compared with about $17\\%$ of students who were asked only about the zoo trip.",
        "**Mere exposure ($1968$).** Robert Zajonc showed people unfamiliar symbols, nonsense words or faces a different number of times. Later, people rated the items they had seen more often as more positive, even when they could not recall seeing them. This helps explain why repeated advertising can raise liking.",
        "**Attitudes and behavior.** Studies find that attitudes predict behavior better when they are strong, specific, based on direct experience and when the situation does not push against them. A general attitude toward the environment predicts a specific act, such as recycling this week, only weakly.",
      ],
      example: [
        "A student who argues for a school policy in a debate she was assigned, with no reward, may come to like the policy more: dissonance reduction.",
        "A salesperson first asks you to try a free sample (small), then asks you to buy a subscription (large): foot-in-the-door.",
        "A commercial that shows a celebrity smiling with a product, with no real facts, uses the peripheral route.",
      ],
      mistakes: [
        "Believing that attitudes always cause behavior. Behavior can also change attitudes, and situations can override attitudes.",
        "Thinking that dissonance is always a conscious, deliberate calculation. Most of it is automatic and the person often does not notice.",
        "Mixing up foot-in-the-door (small request first) and door-in-the-face (large request first).",
      ],
      formulas: [
        "attitude: feelings $+$ beliefs $+$ action tendency",
        "dissonance: actions $\\ne$ beliefs $\\to$ change the belief",
        "ELM: central route (arguments) vs peripheral route (cues)",
        "foot-in-the-door: small $\\to$ large; door-in-the-face: large $\\to$ small",
        "Festinger and Carlsmith: $-0.45$, $-0.05$, $+1.35$",
      ],
      deep: {
        intro: [
          "**Advertising and politics.** Both use persuasion research, mixing facts and emotional or social cues, which is one reason that media literacy matters.",
          "**Resisting persuasion.** Knowing the techniques, thinking about the arguments and checking the source help people resist unwanted influence.",
          "**Culture.** Which cues persuade, and how strongly people value consistency, can differ across cultures.",
        ],
        key: [
          "**Source credibility:** people are more persuaded by sources seen as expert and trustworthy.",
          "**Fear appeals** work best when they include a clear, doable way of avoiding the danger.",
          "**Inoculation:** exposing people to weak versions of a misleading argument, with a rebuttal, makes them more resistant to stronger versions later.",
        ],
        example: [
          "**Credibility.** A health message from a doctor is more persuasive than the same message from an unknown source.",
          "**Fear appeal.** A campaign that shows the dangers of smoking and also offers a free quit line.",
          "**Inoculation.** A class that practices spotting manipulative ad tricks becomes less swayed by them.",
        ],
        mistakes: [
          "Assuming that scaring people always works. Fear without a way to act can lead to denial.",
          "Believing that you are immune to persuasion. Everyone is influenced by peripheral cues.",
          "Ignoring who is paying for or presenting a message.",
        ],
        formulas: [
          "credible source $\\to$ more persuasion",
          "fear $+$ clear action $\\to$ more effective",
          "inoculation: weak argument $+$ rebuttal $\\to$ resistance",
        ],
      },
      quiz: [
        mc("Basics", "An attitude is made of", "feelings, beliefs and an action tendency", ["only facts", "only behavior", "only habits"], "A lasting evaluation."),
        mc("Basics", "Cognitive dissonance is the discomfort felt when", "actions and beliefs conflict", ["we are tired", "we are praised", "we agree with everyone"], "Festinger's idea."),
        mc("Key ideas", "Which route to persuasion uses careful thought about the arguments?", "the central route", ["the peripheral route", "the foot route", "the mere route"], "The elaboration likelihood model."),
        mc("Key ideas", "In foot-in-the-door, people first agree to", "a small request", ["a large request", "nothing", "a refusal"], "Then a larger one."),
        mc("Worked examples", "In Festinger and Carlsmith's study, which group liked the boring task most afterward?", "the group paid one dollar", ["the group paid twenty dollars", "the control group", "all equally"], "Weak justification means more attitude change."),
        mc("Worked examples", "In the door-in-the-face study, about what share agreed to the zoo trip after refusing the big request?", "$50\\%$", ["$5\\%$", "$17\\%$", "$95\\%$"], "Versus about $17\\%$ for the control."),
        mc("Worked examples", "A celebrity smiling with a product, with no facts, mainly uses", "the peripheral route", ["the central route", "dissonance", "door-in-the-face"], "A cue, not an argument.", true),
        mc("Theory and evidence", "In the elaboration likelihood experiment, students who were personally affected were mostly persuaded by", "argument quality", ["speaker expertise", "the room", "chance"], "High involvement means central route."),
        mc("Theory and evidence", "Dissonance is strongest when the person", "has no good outside excuse for the behavior", ["is paid a lot", "was forced", "did not act"], "Insufficient justification."),
        mc("Theory and evidence", "Attitudes predict behavior best when they are", "strong, specific and based on experience", ["vague and general", "recent and weak", "unrelated to the situation"], "Studies find a modest link overall.", true),
        mc("Common mistakes", "Attitudes always cause behavior", "false: behavior can also change attitudes", ["true", "true only for adults", "true only for experts"], "Both directions occur."),
        mc("Common mistakes", "Door-in-the-face means", "a large request first, then a smaller one", ["a small request first", "no request", "two small requests"], "Not the same as foot-in-the-door."),
        mc("Common mistakes", "Only gullible people are influenced by peripheral cues", "false: everyone is influenced", ["true", "true for children only", "true for experts only"], "Cues work automatically.", true),
        mc("Quick reference", "The mere exposure effect says repeated contact usually", "increases liking", ["decreases liking", "has no effect", "causes dissonance"], "Zajonc, $1968$."),
        mc("Quick reference", "Inoculation theory says weak versions of an argument, with rebuttals, make people", "more resistant to stronger arguments", ["less resistant", "agree with it", "forget it"], "A preventive approach."),
      ],
    },
    {
      id: "group-behavior-social-loafing",
      subject: "Psychology",
      stage: "High school",
      title: "Group Behavior: Social Loafing, Polarization and Deindividuation",
      keywords: ["group behavior psychology", "social loafing", "ringelmann effect", "group polarization", "risky shift", "deindividuation", "social facilitation", "diffusion of responsibility groups", "collective effort", "group decision making", "anonymity in groups", "zajonc social facilitation"],
      theoryHeading: "Theory and evidence",
      intro: [
        "Being in a group changes how we act. Groups can make us **work harder**, **work less**, **decide more extremely** or **lose our usual restraint**. These effects are among the best-studied in social psychology.",
        "Four effects are worth knowing: **social facilitation** (others' presence changes performance), **social loafing** (less effort when sharing a task), **group polarization** (discussion makes a group's leaning stronger) and **deindividuation** (loss of self-awareness in a crowd or when anonymous).",
        "None of these is a fixed law. Whether they appear depends on the task, whether individual effort can be seen, and how much people care about the group.",
      ],
      key: [
        "**Social facilitation:** the presence of others improves performance on **simple or well-learned** tasks and hurts it on **difficult or new** tasks, probably because it raises arousal.",
        "**Social loafing:** people often put in less effort when their individual contribution is not identifiable and is pooled with others'.",
        "**Group polarization:** group discussion tends to strengthen the average opinion the members already had, making it more extreme in the same direction.",
        "**Deindividuation:** anonymity and being absorbed in a group lower self-awareness and concern about evaluation, which can increase impulsive or aggressive behavior (and also, in some settings, generous behavior).",
        "**Groupthink** (Irving Janis): a tight group that wants harmony may ignore warning signs and alternatives. The Bay of Pigs invasion is a standard case.",
      ],
      theory: [
        "**Arousal and the dominant response.** Robert Zajonc proposed that an audience raises arousal, which strengthens the most likely response. For an easy task this is correct and helps. For a hard task the most likely response is often wrong.",
        "**Why loafing happens.** Effort is hard to trace to a person, responsibility is spread out, and people expect others to pick up the slack. Loafing shrinks when each person's output is measured, when the task is interesting, and when members are committed to the group.",
        "**Why groups polarize.** In discussion people hear more arguments for the leaning side (informational influence) and compare themselves with others, wanting to be at least as strong in the shared direction (social comparison).",
        "**Culture.** Social loafing has been found to be weaker in more collectivist cultures, where group goals are valued more highly.",
      ],
      proofs: [
        "**Ringelmann's rope pulling.** In the late nineteenth century Max Ringelmann measured how hard people pulled on a rope alone and in groups. The commonly cited averages show per-person effort falling as the group grows: about $93\\%$ of solo effort in pairs, about $85\\%$ in trios and about $49\\%$ in groups of eight. Part of the drop is poor coordination, so later experiments were needed to isolate motivation.",
        "**Separating motivation from coordination ($1979$).** Latané, Williams and Harkins asked students to shout or clap as loudly as possible, alone or in groups, with blindfolds and headphones playing noise. When people only believed they were shouting with others (but actually shouted alone), their output still fell, so the loss was due to reduced effort, not poor coordination.",
        "**Social facilitation ($1965$).** Zajonc reviewed studies showing that cockroaches, as well as people, ran faster through a simple maze in the presence of others of their kind, but slower through a complex maze. This pattern fits the arousal explanation across species.",
        "**Group polarization ($1970$).** Myers and Bishop had high-prejudice and low-prejudice students discuss racial issues in groups of like-minded people. After discussion, high-prejudice groups became more prejudiced and low-prejudice groups less so, showing polarization in both directions.",
        "**Deindividuation ($1969$).** Zimbardo had women deliver what they thought were electric shocks to a confederate. Women wearing hoods and robes that hid their identity delivered shocks for about twice as long on average as women wearing name tags and normal clothes. The anonymous condition lowered restraint.",
        "**Groupthink case study.** Janis analyzed the $1961$ Bay of Pigs invasion decision and found symptoms such as an illusion of unanimity, pressure on dissenters and self-appointed mindguards. This is a case analysis, not an experiment, so it shows a pattern but cannot prove cause.",
      ],
      example: [
        "A cyclist rides faster in a race beside others than alone: social facilitation on a well-practiced task.",
        "In a group project where one grade is given to the whole group and no one tracks who did what, one member does less: social loafing.",
        "A student council that already favors a longer school day discusses it and ends up favoring it even more strongly: group polarization.",
      ],
      mistakes: [
        "Assuming that an audience always improves performance. For hard tasks it often hurts.",
        "Thinking that all groups loaf. Effort stays high when contributions are visible and the task matters.",
        "Treating groupthink as proven by one case study. It is a useful description with limited experimental support.",
      ],
      formulas: [
        "audience: simple task $\\uparrow$, hard task $\\downarrow$",
        "pooled output, anonymous effort $\\to$ social loafing",
        "discussion: group leaning $\\to$ stronger in the same direction",
        "anonymity $\\to$ deindividuation",
        "Ringelmann (cited): $100\\%$, $93\\%$, $85\\%$, $49\\%$ for $1$, $2$, $3$, $8$ people",
      ],
      deep: {
        intro: [
          "**Making groups work.** Defining individual roles, measuring individual contributions and keeping groups small all reduce loafing.",
          "**Online groups.** Anonymity online can lead to deindividuated behavior, though identifiable communities often keep behavior in check.",
          "**Good decisions.** Groups can do better than individuals when they gather different information, but they often fail to share what only one member knows.",
        ],
        key: [
          "**Hidden profiles:** groups tend to discuss information everyone already knows and neglect unique information held by one member.",
          "**Devil's advocate:** assigning someone to argue against the plan can reduce groupthink.",
          "**Collective efficacy:** a group's shared belief that it can succeed raises its effort.",
        ],
        example: [
          "**Hidden profiles.** Each committee member knows one unique fact about a candidate, but the group talks mostly about shared facts and chooses poorly.",
          "**Devil's advocate.** A planning team asks one member to list every way the plan could fail.",
          "**Efficacy.** A team that believes it can win trains harder.",
        ],
        mistakes: [
          "Believing that consensus is proof of a good decision.",
          "Letting the most confident person dominate the discussion.",
          "Assuming anonymity always produces bad behavior.",
        ],
        formulas: [
          "unique information shared $\\to$ better decisions",
          "devil's advocate $\\to$ less groupthink",
          "shared belief in success $\\to$ more effort",
        ],
      },
      quiz: [
        mc("Basics", "Social loafing is", "putting in less effort when work is pooled", ["working harder in a group", "copying a model", "obeying orders"], "Individual output is not visible."),
        mc("Basics", "Group polarization is when discussion", "strengthens a leaning the group already had", ["reverses opinion", "removes opinion", "has no effect"], "The group becomes more extreme."),
        mc("Key ideas", "An audience tends to improve performance on", "simple or well-learned tasks", ["hard new tasks", "no tasks", "only sleep"], "Social facilitation."),
        mc("Key ideas", "Deindividuation is linked to", "anonymity and lowered self-awareness", ["clear identification", "careful thought", "isolation"], "In crowds or when disguised."),
        mc("Worked examples", "In Ringelmann's commonly cited figures, a group of eight pulled at about what share of solo effort per person?", "$49\\%$", ["$93\\%$", "$85\\%$", "$100\\%$"], "Per-person effort fell."),
        mc("Worked examples", "In the shouting experiment, people who only believed they were in a group still shouted less, which shows the drop was due to", "reduced effort, not coordination", ["poor coordination", "hearing loss", "chance"], "Latané, Williams and Harkins."),
        mc("Worked examples", "A group already favoring a policy ends up favoring it more strongly after discussion. This is", "group polarization", ["social loafing", "deindividuation", "reciprocity"], "Same direction, more extreme.", true),
        mc("Theory and evidence", "Zimbardo's hooded women delivered shocks for", "longer than women wearing name tags", ["a shorter time", "the same time", "no time"], "Anonymity lowered restraint."),
        mc("Theory and evidence", "Social facilitation is thought to work because an audience raises", "arousal", ["sleep", "memory", "hunger"], "It strengthens the dominant response."),
        mc("Theory and evidence", "Janis's evidence for groupthink was mainly", "case studies of decisions", ["randomized experiments", "brain scans", "surveys of children"], "It suggests a pattern but cannot prove cause.", true),
        mc("Common mistakes", "An audience always improves performance", "false: it can hurt on hard tasks", ["true", "true for sports only", "true for adults only"], "Depends on task difficulty."),
        mc("Common mistakes", "Social loafing is reduced when", "individual contributions are measured", ["tasks are boring", "groups grow larger", "work is anonymous"], "Visibility raises effort."),
        mc("Common mistakes", "Groupthink is fully proven by experiments", "false: support is mainly from case studies", ["true", "true for all groups", "true for large groups only"], "Treat it as a useful description.", true),
        mc("Quick reference", "Which technique can reduce groupthink?", "a devil's advocate", ["more pressure to agree", "removing dissenters", "shorter meetings"], "Invites dissent."),
        mc("Quick reference", "Hidden profile problems occur when groups", "discuss shared information and neglect unique information", ["share everything", "avoid talking", "vote immediately"], "Unique facts are underused."),
      ],
    },
    {
      id: "prejudice-discrimination-contact",
      subject: "Psychology",
      stage: "High school",
      title: "Prejudice and Discrimination: Roots, Evidence and Reduction",
      keywords: ["prejudice and discrimination", "stereotype threat", "contact hypothesis", "allport", "robbers cave experiment", "ingroup bias", "minimal group paradigm", "implicit association test", "jigsaw classroom", "superordinate goals", "resume audit study", "stereotype prejudice discrimination"],
      theoryHeading: "Theory and evidence",
      intro: [
        "Psychologists separate three related ideas. A **stereotype** is a belief about the traits of a group (a thought). **Prejudice** is a negative attitude toward a group (a feeling). **Discrimination** is unfair treatment of people because of their group (an action).",
        "The three can occur apart: a person may hold a stereotype without acting on it, and discrimination can happen through rules or habits even when individuals do not feel hostile.",
        "Research asks where prejudice comes from, how it shows up in the real world, and what actually reduces it.",
      ],
      key: [
        "**Ingroup bias:** we tend to favor our own group (the **ingroup**) over outsiders (the **outgroup**), even when groups are formed on trivial grounds.",
        "**Competition and conflict:** when groups compete for limited resources, hostility rises. This is realistic conflict theory.",
        "**Categorization and stereotypes:** the mind simplifies the world into categories, which is efficient but leads to overgeneralizing.",
        "**Contact hypothesis** (Gordon Allport): contact between groups reduces prejudice when it involves **equal status**, **common goals**, **cooperation** and **support from authorities**.",
        "**Stereotype threat:** worry about confirming a negative stereotype may hurt performance in that area. How large and general this effect is has been debated.",
      ],
      theory: [
        "**Social identity theory** (Tajfel and Turner): part of our self-esteem comes from the groups we belong to, so we favor our group to feel good.",
        "**Subtle and implicit bias.** Overt prejudice has declined in surveys, but biases can operate automatically. The Implicit Association Test measures speed of pairing groups with good or bad words, but its reliability for individuals and its power to predict behavior are debated.",
        "**Structural discrimination.** Unequal outcomes can come from policies and institutions, not only individual attitudes.",
        "**Reducing prejudice.** Cooperation toward shared goals works better than just bringing groups together, and perspective-taking and personal friendships help.",
      ],
      proofs: [
        "**Minimal groups ($1970$s).** Henri Tajfel assigned teenage boys to groups using trivial criteria, such as a preference for one of two painters or a coin toss. Asked to divide points between two other people, they gave more to members of their own group, even though groups had no history and no personal benefit. This shows that ingroup favoritism arises with minimal grounds.",
        "**Robbers Cave ($1954$).** Muzafer Sherif took twenty-two boys to a summer camp and split them into two groups. Competitive games produced name-calling and raids between the groups. Simply bringing them together to eat did not help. Tasks that needed everyone, such as fixing the water supply or pulling a stuck truck (superordinate goals), reduced hostility and led to cross-group friendships.",
        "**Contact meta-analysis ($2006$).** Pettigrew and Tropp combined about $500$ studies with over $250{,}000$ participants and found that intergroup contact is associated with lower prejudice, and more so when Allport's conditions are met. Many studies are correlational, but longitudinal and experimental studies also support the effect.",
        "**The jigsaw classroom ($1971$).** After school desegregation in Austin, Elliot Aronson had students work in small groups where each child held a piece of the material that the others needed. Students in jigsaw classes showed more liking for groupmates, including across ethnic lines, than students in traditional classes.",
        "**Resume audit study ($2004$).** Bertrand and Mullainathan sent about $5{,}000$ fictitious resumes to employers, identical except for names that sounded White or Black. Resumes with White-sounding names received about $9.65\\%$ callbacks and those with Black-sounding names about $6.45\\%$, roughly $50\\%$ more callbacks for the first group, showing discrimination in a real-world setting.",
        "**Stereotype threat ($1995$).** Steele and Aronson gave Black and White students difficult verbal test items. When the test was described as diagnostic of ability, Black students scored lower than White students with matched prior scores. When it was described as a problem-solving task, the gap shrank. Some later replications found smaller or no effects, so the size of the effect is uncertain.",
      ],
      example: [
        "A student believes that people from another town are unfriendly (stereotype), dislikes them (prejudice) and does not invite them (discrimination).",
        "Two rival teams are asked to work together to fix a bus so that both can go on a trip: a superordinate goal.",
        "A school sets up mixed teams where each member teaches part of a lesson, giving equal status and cooperation.",
      ],
      mistakes: [
        "Using the three terms interchangeably. Stereotype is a belief, prejudice a feeling and discrimination an action.",
        "Assuming that contact alone always reduces prejudice. Conditions matter, and bad contact can make things worse.",
        "Treating a single IAT score as a verdict on a person. Its predictive power for individuals is limited.",
      ],
      formulas: [
        "stereotype (thought), prejudice (feeling), discrimination (action)",
        "ingroup bias appears with minimal groups",
        "Allport: equal status, common goals, cooperation, authority support",
        "callbacks: $9.65\\%$ vs $6.45\\%$ ($\\approx50\\%$ more)",
        "superordinate goals reduce intergroup conflict",
      ],
      deep: {
        intro: [
          "**Everyday effects.** Discrimination can affect hiring, housing, health care and education, and also the health of those who experience it.",
          "**Not only one direction.** Anyone can hold prejudice toward groups different from their own.",
          "**Change is possible.** Norms, laws and personal contacts have shifted attitudes substantially over decades.",
        ],
        key: [
          "**Scapegoating:** blaming an outgroup for problems during hard times.",
          "**Just-world belief:** assuming people get what they deserve can lead to blaming victims.",
          "**Intergroup empathy:** taking others' perspectives and learning their stories can reduce bias.",
        ],
        example: [
          "**Scapegoating.** During an economic downturn, a community blames newcomers for job losses.",
          "**Just-world.** Saying that someone who was robbed \"must have been careless\".",
          "**Perspective-taking.** A class reads first-person accounts from different communities, then discusses them.",
        ],
        mistakes: [
          "Assuming that prejudice is rare because overt expressions are less common.",
          "Thinking that only hostile people discriminate. Habits and rules can do it.",
          "Expecting a single lesson to remove prejudice.",
        ],
        formulas: [
          "hard times $\\to$ scapegoating risk",
          "just-world belief $\\to$ blaming victims",
          "perspective-taking $\\to$ less bias",
        ],
      },
      quiz: [
        mc("Basics", "A stereotype is", "a belief about the traits of a group", ["a feeling toward a group", "an unfair action", "a law"], "A thought."),
        mc("Basics", "Discrimination is", "unfair treatment because of group membership", ["a belief", "a feeling", "a memory"], "An action."),
        mc("Key ideas", "Ingroup bias is the tendency to", "favor members of our own group", ["favor outsiders", "ignore groups", "avoid all groups"], "Even with minimal groups."),
        mc("Key ideas", "Which is one of Allport's conditions for helpful contact?", "equal status", ["competition", "anonymity", "avoidance"], "Along with common goals and cooperation."),
        mc("Worked examples", "In Robbers Cave, what reduced hostility between the groups?", "tasks needing both groups to cooperate", ["more competition", "eating together only", "separating them"], "Superordinate goals."),
        mc("Worked examples", "In the resume study, callbacks were about $9.65\\%$ for White-sounding names and about", "$6.45\\%$ for Black-sounding names", ["$20\\%$ for Black-sounding names", "$9.65\\%$ for both", "$1\\%$ for both"], "About $50\\%$ more for the first group."),
        mc("Worked examples", "A mixed jigsaw team where each member teaches part of the lesson provides", "equal status and cooperation", ["competition", "anonymity", "isolation"], "Allport's conditions.", true),
        mc("Theory and evidence", "Tajfel's minimal groups showed that ingroup favoritism", "appears even with trivial group assignments", ["requires long conflict", "never occurs", "needs rewards"], "No history or benefit needed."),
        mc("Theory and evidence", "The Pettigrew and Tropp meta-analysis found that contact is linked to", "lower prejudice", ["higher prejudice", "no change", "more stereotypes"], "Especially with Allport's conditions."),
        mc("Theory and evidence", "Stereotype threat findings have been", "debated, with some replications finding smaller effects", ["universally confirmed", "completely refuted", "never studied again"], "The size is uncertain.", true),
        mc("Common mistakes", "Stereotype, prejudice and discrimination are", "different: thought, feeling and action", ["the same", "all actions", "all feelings"], "They can occur separately."),
        mc("Common mistakes", "Contact between groups always reduces prejudice", "false: conditions matter", ["true", "true for adults only", "true for sports only"], "Bad contact can backfire."),
        mc("Common mistakes", "A single IAT score is a reliable verdict on an individual's bias", "false: individual-level prediction is limited", ["true", "true for adults", "true in all cases"], "Debated.", true),
        mc("Quick reference", "Superordinate goals are goals that", "require groups to work together", ["only one group wants", "create competition", "are hidden"], "Sherif."),
        mc("Quick reference", "Social identity theory says self-esteem comes partly from", "the groups we belong to", ["our age", "our height", "our tests"], "Tajfel and Turner."),
      ],
    },
    {
      id: "research-ethics-psychology",
      subject: "Psychology",
      stage: "High school",
      title: "Research Ethics: Consent, Deception and Review Boards",
      keywords: ["research ethics", "informed consent", "institutional review board", "irb", "belmont report", "tuskegee syphilis study", "debriefing", "deception in research", "nuremberg code", "apa ethics code", "little albert", "animal research ethics", "confidentiality", "right to withdraw"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Research ethics** are the rules that protect the people (and animals) in studies. Because psychology experiments can cause stress, embarrassment or harm, researchers must weigh the knowledge gained against the risks to participants.",
        "Modern rules came out of historical abuses. Standards include **informed consent**, **minimizing harm**, **confidentiality**, **voluntary participation** with the **right to withdraw**, and **debriefing** after the study.",
        "In the United States, an **Institutional Review Board (IRB)** must approve research with human participants before it starts.",
      ],
      key: [
        "**Informed consent:** participants are told what the study involves, including risks and their right to quit, and agree freely. For children, parents consent and the child gives **assent**.",
        "**Deception:** sometimes needed (a study of conformity would not work if participants knew its purpose), but allowed only when there is no good non-deceptive alternative, the risk is low, and participants are **debriefed**.",
        "**Confidentiality and privacy:** data are stored securely and reported without identifying participants.",
        "**Minimizing harm:** researchers must reduce physical and psychological risks and stop if serious harm arises.",
        "**Animal research:** requires committee approval and follows the **3 Rs**: replace animals where possible, reduce the number and refine procedures to reduce suffering.",
      ],
      theory: [
        "**The Belmont Report ($1979$).** It names three principles: **respect for persons** (autonomy and consent), **beneficence** (maximize benefits, minimize harm) and **justice** (a fair distribution of burdens and benefits).",
        "**Risk-benefit analysis.** IRBs ask whether the risks are reasonable compared with the likely knowledge gained, and whether the study could be done with less risk.",
        "**Vulnerable groups.** Children, prisoners, people with cognitive impairment and others who may feel pressure to agree get extra protection.",
        "**Scientific integrity.** Ethics also covers honesty in science: no fabricating or falsifying data, giving credit and reporting results fully.",
      ],
      proofs: [
        "**Tuskegee ($1932$-$1972$).** In a US Public Health Service study, about $400$ Black men with syphilis in Alabama were observed for decades. They were not told their diagnosis accurately and were not offered penicillin after it became the standard treatment in the $1940$s. Public exposure in $1972$ led to the National Research Act of $1974$, which required IRBs, and to the Belmont Report. It is a medical study, but it shaped ethics for all human research.",
        "**The Nuremberg Code ($1947$).** After trials of Nazi doctors who had performed abusive experiments, the court set out principles beginning with the requirement of voluntary consent. The Declaration of Helsinki ($1964$) later set international standards for medical research.",
        "**Milgram ($1961$-$1963$).** Participants were told to give increasing shocks (fake) to a learner. Many showed extreme distress, and some believed they had harmed someone. Critics such as Diana Baumrind raised concerns about harm and deception. Milgram debriefed participants and reported that most said they were glad to have taken part, but the study would face much stricter review today.",
        "**Little Albert ($1920$).** Watson and Rayner conditioned an infant to fear a white rat. The child was not properly deconditioned and the full story of what happened to him is still uncertain. The study would not pass modern consent and harm standards.",
        "**Stanford prison study ($1971$).** Planned for two weeks, it was ended after six days because of the distress of some participants. It is now widely discussed both for its ethical problems and because later reports suggest that guards were coached, which weakens its scientific claims.",
        "**Ethics improved research.** Modern debriefing studies find that participants in deception experiments, when properly debriefed, generally do not report lasting harm and often value the experience, which supports allowing carefully reviewed deception.",
      ],
      example: [
        "A researcher studying stress tells students that they will give a short speech and be videotaped. Before starting, each signs a consent form saying they may stop at any time.",
        "A study of helping uses an actor who pretends to need help. The IRB approves the deception because the risk is low, and participants are debriefed at the end.",
        "A school survey about drug use is anonymous, with no names collected, to protect privacy.",
      ],
      mistakes: [
        "Thinking that deception is never allowed. It can be, when justified, low risk and followed by debriefing.",
        "Believing that signing a form is all that consent requires. People must understand the study and be free to refuse or leave.",
        "Assuming that ethics rules apply only to experiments. Surveys, observation and data use can also raise ethical issues.",
      ],
      formulas: [
        "Belmont: respect for persons, beneficence, justice",
        "consent $+$ right to withdraw $+$ debriefing",
        "deception: justified $+$ low risk $+$ debriefing",
        "IRB: reviews risks vs benefits before the study",
        "animals: replace, reduce, refine (3 Rs)",
      ],
      deep: {
        intro: [
          "**Open science.** Sharing data and methods supports honesty, but it must be balanced with participants' privacy.",
          "**Online research.** Collecting data from social media or apps raises questions about what counts as public and whether consent is needed.",
          "**Participants' voices.** Modern practice increasingly consults the communities being studied.",
        ],
        key: [
          "**Assent** is a child's agreement to take part, in addition to a parent's consent.",
          "**Anonymous** means no one can link data to a person; **confidential** means researchers know but do not reveal identity.",
          "**Conflicts of interest** (such as funding sources) should be disclosed.",
        ],
        example: [
          "**Assent.** An eight-year-old agrees to a reading study after the researcher explains it in simple words, and her parent also signs.",
          "**Anonymous vs confidential.** A survey with no names is anonymous. An interview in which the researcher knows the participant's name but does not publish it is confidential.",
          "**Conflict of interest.** A researcher discloses that a company funding the study makes the product being tested.",
        ],
        mistakes: [
          "Treating anonymous and confidential as the same thing.",
          "Hiding who funded a study.",
          "Collecting more personal data than the study needs.",
        ],
        formulas: [
          "assent $+$ parental consent for children",
          "anonymous $\\ne$ confidential",
          "disclose conflicts of interest",
        ],
      },
      quiz: [
        mc("Basics", "Informed consent means participants", "know what the study involves and agree freely", ["are told nothing", "are paid", "are forced"], "They can also quit."),
        mc("Basics", "An IRB", "reviews and approves human-subjects research before it starts", ["pays participants", "publishes results", "analyzes data"], "Required in the United States."),
        mc("Key ideas", "Deception is acceptable only if", "it is justified, low risk and followed by debriefing", ["participants never find out", "it is cheaper", "the researcher prefers it"], "Not the default."),
        mc("Key ideas", "The 3 Rs of animal research are", "replace, reduce, refine", ["record, repeat, report", "rest, reward, reuse", "read, rate, review"], "Reduce suffering."),
        mc("Worked examples", "The Tuskegee study led directly to", "the National Research Act and required IRBs", ["the Nuremberg Code", "the Declaration of Helsinki", "the end of medical research"], "In $1974$."),
        mc("Worked examples", "A survey with no names collected is", "anonymous", ["confidential but not anonymous", "deceptive", "unethical"], "No one can link data to a person."),
        mc("Worked examples", "An eight-year-old agreeing after the study is explained, plus a parent's signature, shows", "assent and parental consent", ["deception", "debriefing", "anonymity"], "Both are needed.", true),
        mc("Theory and evidence", "The Belmont Report's three principles are respect for persons, beneficence and", "justice", ["secrecy", "profit", "obedience"], "A fair distribution of burdens and benefits."),
        mc("Theory and evidence", "The Nuremberg Code begins with the requirement of", "voluntary consent", ["payment", "publication", "randomization"], "After the doctors' trials in $1947$."),
        mc("Theory and evidence", "Studies of debriefed participants in deception experiments find", "generally no lasting harm reported", ["severe lasting harm", "that all were angry", "that none were told"], "Supports careful use of deception.", true),
        mc("Common mistakes", "Deception in research is", "sometimes allowed under strict conditions", ["never allowed", "always allowed", "allowed without debriefing"], "IRBs review it."),
        mc("Common mistakes", "Anonymous and confidential mean", "different things", ["the same", "both mean public", "both mean paid"], "Anonymous: not linkable at all."),
        mc("Common mistakes", "Ethics rules apply only to experiments", "false: surveys and data use can raise issues too", ["true", "true for adults", "true for labs only"], "Observation and online data count.", true),
        mc("Quick reference", "Debriefing happens", "after the study, explaining its purpose", ["before consent", "never", "only if harm occurs"], "Especially after deception."),
        mc("Quick reference", "Participants may withdraw", "at any time without penalty", ["only at the start", "only if paid", "never"], "A core principle."),
      ],
    },
    {
      id: "evaluating-psychology-claims",
      subject: "Psychology",
      stage: "High school",
      title: "Reading Psychology Claims Critically: Replication and Bias",
      keywords: ["replication crisis", "psychology claims", "p hacking", "publication bias", "effect size", "open science collaboration", "pop psychology myths", "power posing", "weird samples", "preregistration", "statistical significance meaning", "reading research news", "ten percent of the brain myth", "multiple comparisons"],
      theoryHeading: "Theory and evidence",
      intro: [
        "Headlines about psychology often say that \"a study shows\" something. Learning to **read such claims critically** means asking what was measured, who was studied, how big the effect was and whether the result has been **replicated** (found again by other researchers).",
        "Since about $2011$ psychology has had a **replication crisis**: when many famous findings were repeated, a large share did not hold up as strongly. This led to better practices, and it is a good example of science correcting itself.",
        "The goal is not cynicism but calibrated trust: stronger belief for results that come from large samples, careful designs and repeated confirmation.",
      ],
      key: [
        "**Ask the key questions:** Who was studied (how many, what kind of people)? Was it an experiment or a correlation? How big is the effect? Has it been replicated? Who funded it?",
        "**Statistical significance** ($p<0.05$) means a result would be unlikely if there were no real effect. It does **not** mean the effect is large or important, and it is not the probability that the hypothesis is true.",
        "**Effect size** tells how big a difference is, not just whether it is detectable. A tiny effect can be significant in a large study.",
        "**Publication bias:** studies with exciting, significant results are more likely to be published than null results, so the published record looks stronger than reality.",
        "**p-hacking:** trying many analyses or stopping data collection when a result becomes significant inflates false positives.",
      ],
      theory: [
        "**Multiple comparisons.** If you test many outcomes, some will appear significant by chance. With $n$ independent tests at the $0.05$ level, the chance of at least one false positive is $1-0.95^{\\,n}$.",
        "**Small samples.** Small studies give noisy estimates, and the significant ones tend to overestimate the true effect.",
        "**WEIRD samples.** Most studies used participants from Western, Educated, Industrialized, Rich, Democratic societies, often university students, so results may not generalize to everyone.",
        "**Remedies.** Preregistration (stating the plan beforehand), registered reports (publication decided before results), larger samples, open data and replication studies make results more trustworthy.",
      ],
      proofs: [
        "**The Open Science Collaboration ($2015$).** A large team attempted to replicate $100$ published psychology studies. About $97\\%$ of the original studies had reported significant results, but only about $36\\%$ of the replications did, and the average replication effect size was about half the original size. This is evidence that the published record overstated many effects, though not that all failed.",
        "**The multiple comparisons calculation.** For $20$ independent tests at $\\alpha=0.05$ with no real effects, the chance of at least one false positive is $1-0.95^{20}\\approx0.64$, or about $64\\%$. A researcher who reports only the one significant test out of twenty can make noise look like a discovery.",
        "**Flexible analysis ($2011$).** Simmons, Nelson and Simonsohn showed, using real participants, that by choosing when to stop collecting data and which variables to include, they could produce the false conclusion that listening to a song made people younger. This showed how ordinary analysis choices can produce false positives.",
        "**Power posing.** A $2010$ study claimed that holding expansive poses for a couple of minutes changed hormone levels and risk-taking. Larger replication attempts did not find the hormone effects, and one of the original authors later said she no longer believed in the effects. Some small effects on feeling powerful may remain.",
        "**Popular myths.** The claim that we use only $10\\%$ of the brain is false: brain imaging shows activity throughout the brain, and damage to almost any region has effects. The claim that people learn better in their preferred \"learning style\" has weak support in controlled experiments.",
        "**WEIRD samples ($2010$).** Henrich, Heine and Norenzayan reviewed studies and found that people from WEIRD societies are often outliers in areas such as visual illusions, fairness judgments and moral reasoning, so findings from them may not generalize.",
      ],
      example: [
        "A news article says \"chocolate makes you smarter\" based on a survey of $30$ people. You ask: correlation or experiment? How big was it? Was it replicated?",
        "A study with $50{,}000$ participants finds a significant difference of $0.1$ points on a $100$-point scale: statistically significant but practically tiny.",
        "A lab tests $20$ different outcomes and reports only the one that was significant: multiple comparisons without correction.",
      ],
      mistakes: [
        "Treating one study as proof. Single studies are provisional until replicated.",
        "Reading \"significant\" as \"large\" or \"important\".",
        "Rejecting all psychology because of the replication crisis. Many findings are well supported, and the field is improving its methods.",
      ],
      formulas: [
        "$p<0.05$: unlikely if no real effect (not a measure of size)",
        "P(at least one false positive) $=1-0.95^{\\,n}$",
        "$n=20$: $1-0.95^{20}\\approx0.64$",
        "Open Science Collaboration: $97\\%$ original vs $36\\%$ replications significant",
        "replicated $>$ single study",
      ],
      deep: {
        intro: [
          "**Science correcting itself.** The discovery of problems, and the reforms that followed, show the scientific process working, not failing.",
          "**Media and incentives.** Journals, press offices and news outlets reward surprising results, which can exaggerate findings.",
          "**You as a reader.** A few habits go a long way: look for the sample size, the design and the replication.",
        ],
        key: [
          "**Meta-analysis** combines results from many studies to estimate an overall effect and can reveal publication bias.",
          "**Base rates:** surprising claims are more likely to be false before the evidence, so they need stronger evidence.",
          "**Extraordinary claims** need extraordinary evidence.",
        ],
        example: [
          "**Meta-analysis.** Combining $40$ studies of a teaching method gives a more reliable estimate than any single one.",
          "**Base rates.** A study claiming to show mind-reading deserves more skepticism than one showing that sleep helps memory.",
          "**Checking.** Before sharing a headline, you find the original paper and see that the sample was $12$ students.",
        ],
        mistakes: [
          "Trusting a headline without checking the study.",
          "Assuming that a published result has been verified.",
          "Dismissing a claim only because it is surprising, without looking at the evidence.",
        ],
        formulas: [
          "meta-analysis: combine many studies",
          "surprising claim $\\to$ needs stronger evidence",
          "headline $\\to$ check sample, design, replication",
        ],
      },
      quiz: [
        mc("Basics", "A replication is", "repeating a study to see if the result holds", ["the first study", "a news article", "a survey"], "By other researchers."),
        mc("Basics", "Effect size tells you", "how big an effect is", ["only whether it is significant", "who paid for it", "the sample's age"], "Not just whether it exists."),
        mc("Key ideas", "$p<0.05$ means the result", "would be unlikely if there were no real effect", ["is large and important", "is certainly true", "has been replicated"], "It says nothing about size."),
        mc("Key ideas", "Publication bias makes the published record", "look stronger than reality", ["weaker than reality", "perfectly accurate", "empty"], "Null results are less often published."),
        mc("Worked examples", "In the Open Science Collaboration, about what share of replications had significant results?", "$36\\%$", ["$97\\%$", "$5\\%$", "$100\\%$"], "Versus $97\\%$ of originals."),
        mc("Worked examples", "With $20$ independent tests at $0.05$ and no real effects, the chance of at least one false positive is about", "$64\\%$", ["$5\\%$", "$20\\%$", "$100\\%$"], "$1-0.95^{20}$."),
        mc("Worked examples", "A survey of $30$ people claims that chocolate makes you smarter. A good first question is", "was it an experiment or just a correlation, and has it been replicated?", ["who prints the article", "how tasty was it", "when was it posted"], "Design and replication.", true),
        mc("Theory and evidence", "The \"10% of the brain\" claim is", "false: imaging shows activity throughout the brain", ["true", "true for adults", "unstudied"], "Damage to most regions has effects."),
        mc("Theory and evidence", "Preregistration helps by", "stating the analysis plan before seeing the data", ["hiding the data", "increasing p-values", "removing the sample"], "It limits p-hacking."),
        mc("Theory and evidence", "WEIRD samples are a problem because findings may", "not generalize to people in other societies", ["be too large", "be illegal", "be duplicated"], "Western, Educated, Industrialized, Rich, Democratic.", true),
        mc("Common mistakes", "A single published study is", "provisional until replicated", ["proof", "worthless", "always replicated"], "Wait for confirmation."),
        mc("Common mistakes", "\"Significant\" means", "unlikely under no effect, not necessarily large", ["large", "important", "true"], "Check the effect size."),
        mc("Common mistakes", "The replication crisis means psychology should be", "treated with calibrated trust, not rejected", ["entirely rejected", "entirely trusted", "ignored"], "Methods have improved.", true),
        mc("Quick reference", "p-hacking is", "trying analyses until something is significant", ["preregistering", "replicating", "random sampling"], "It inflates false positives."),
        mc("Quick reference", "A meta-analysis", "combines results from many studies", ["is a single survey", "is a news story", "is an opinion"], "Better estimate of the overall effect."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const festinger = (() => {
    const c = chart({ x: [0, 4], y: [-1, 2], pad: { l: 52, r: 16, t: 28, b: 52 } });
    return c.wrap(c.axes({ ylabel: "rated enjoyment of the task (-5 to +5)", origin: false, yticks: [[-1], [0], [1], [2]] }) + c.line(0, 0, 4, 0, "fg-grid", true) +
      c.rect(0.4, -0.45, 1.2, 0, "fg-fill-c") + c.rect(1.4, -0.05, 2.2, 0, "fg-fill-b") + c.rect(2.4, 0, 3.2, 1.35, "fg-fill-a") +
      c.text(0.8, -0.75, "-0.45", label("fg-t", "middle", 12)) + c.text(1.8, -0.35, "-0.05", label("fg-t", "middle", 12)) + c.text(2.8, 1.55, "+1.35", label("fg-t", "middle", 12)) +
      c.text(0.8, -1.3, "no lie (control)", label("fg-tm", "middle", 10)) + c.text(1.8, -1.3, "paid 20 dollars", label("fg-tm", "middle", 10)) + c.text(2.8, -1.3, "paid 1 dollar", label("fg-tm", "middle", 10)),
      "A bar chart of average enjoyment ratings of a boring task: about minus 0.45 for the control group, about minus 0.05 for the twenty dollar group and about plus 1.35 for the one dollar group");
  })();
  const elm = (() => {
    const box = (x, y, w, h, t, d, cls) => rect(x, y, w, h, cls, 10) + text(x + w / 2, y + 22, t, label("fg-t", "middle", 13)) + text(x + w / 2, y + 40, d, label("fg-tm", "middle", 10));
    return FG.svg(
      text(260, 18, "Two routes to persuasion", label("fg-ta", "middle", 14)) +
      box(205, 30, 110, 50, "Message", "heard or read", "fg-fill-d") + arrow(230, 82, 130, 112, "fg-ink") + arrow(290, 82, 390, 112, "fg-ink") +
      text(330, 58, "motivated and able to think?", label("fg-tb", "start", 10)) +
      box(20, 120, 220, 64, "Central route", "weighs the arguments", "fg-fill-a") + box(280, 120, 220, 64, "Peripheral route", "relies on cues: looks, fame, crowd", "fg-fill-b") +
      text(130, 206, "lasting, resists change", label("fg-t", "middle", 11)) + text(390, 206, "quicker, often fades", label("fg-t", "middle", 11)),
      "A diagram of the elaboration likelihood model: a message leads either to the central route, where arguments are weighed and attitudes last, or the peripheral route, where cues are used and attitudes fade", { w: 520, h: 222 });
  })();
  FIGURES["attitudes-persuasion"] = [
    { section: "Key ideas", caption: "Persuasion can follow a central route (arguments) or a peripheral route (cues).", svg: elm },
    { section: "Worked examples", caption: "In Festinger and Carlsmith's study, the weakly justified (one dollar) group changed its belief most.", svg: festinger },
  ];

  const ringelmann = (() => {
    const c = chart({ x: [0, 9], y: [0, 125], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const pts = [[1, 100], [2, 93], [3, 85], [8, 49]];
    let inner = c.axes({ xlabel: "people in the group", ylabel: "effort per person (% of solo)", origin: false, xticks: [[1], [2], [3], [8]], yticks: [[50], [100]] });
    pts.forEach(([x, y]) => { inner += c.rect(x - 0.3, 0, x + 0.3, y, "fg-fill-b") + c.text(x, y + 6, `${y}%`, label("fg-t", "middle", 12)); });
    return c.wrap(inner + c.text(3.8, 112, "commonly cited Ringelmann figures", label("fg-tm", "start", 10)), "A bar chart of effort per person falling as group size grows: one hundred percent alone, ninety three for two, eighty five for three and forty nine for eight people");
  })();
  const polar = (() => {
    return FG.svg(
      text(260, 18, "Group polarization", label("fg-ta", "middle", 14)) +
      text(150, 44, "against", label("fg-tm", "start", 10)) + text(490, 44, "in favor", label("fg-tm", "end", 10)) +
      text(14, 84, "group leaning", label("fg-tb", "start", 11)) + text(14, 98, "toward in favor", label("fg-tb", "start", 11)) +
      line(150, 90, 490, 90, "fg-ink") + circle(360, 90, 7, "fg-fill-b") + arrow(372, 90, 440, 90, "fg-ink") + circle(450, 90, 7, "fg-fill-a") +
      text(14, 154, "group leaning", label("fg-tb", "start", 11)) + text(14, 168, "toward against", label("fg-tb", "start", 11)) +
      line(150, 160, 490, 160, "fg-ink") + circle(290, 160, 7, "fg-fill-b") + arrow(278, 160, 210, 160, "fg-ink") + circle(200, 160, 7, "fg-fill-a") +
      text(260, 206, "orange: average before discussion;  blue: average after", label("fg-tm", "middle", 10)),
      "Two number lines showing the average opinion of a group moving further in the same direction after discussion, once toward in favor and once toward against", { w: 520, h: 222 });
  })();
  FIGURES["group-behavior-social-loafing"] = [
    { section: "Key ideas", caption: "Discussion pushes a group's average further in the direction it already leaned.", svg: polar },
    { section: "Worked examples", caption: "Per-person effort falls as the group grows (commonly cited Ringelmann averages).", svg: ringelmann },
  ];

  const abc = (() => {
    const box = (x, t, d, e, cls) => rect(x, 40, 150, 100, cls, 12) + text(x + 75, 66, t, label("fg-t", "middle", 14)) + text(x + 75, 88, d, label("fg-tb", "middle", 11)) + text(x + 75, 112, e, label("fg-tm", "middle", 10));
    return FG.svg(
      text(260, 20, "Three related ideas", label("fg-ta", "middle", 14)) +
      box(20, "Stereotype", "a thought", "\"they are all alike\"", "fg-fill-a") + box(185, "Prejudice", "a feeling", "dislike, fear, contempt", "fg-fill-b") + box(350, "Discrimination", "an action", "unfair treatment", "fg-fill-c") +
      arrow(172, 90, 184, 90, "fg-ink") + arrow(337, 90, 349, 90, "fg-ink") +
      text(260, 168, "They often go together but can occur separately,", label("fg-t", "middle", 11)) + text(260, 184, "and rules or habits can discriminate without individual hostility.", label("fg-t", "middle", 11)),
      "Three boxes: stereotype as a thought, prejudice as a feeling and discrimination as an action", { w: 520, h: 200 });
  })();
  const resume = (() => {
    const c = chart({ x: [0, 3], y: [0, 12], pad: { l: 52, r: 16, t: 28, b: 52 } });
    return c.wrap(c.axes({ ylabel: "callbacks per resume sent (%)", origin: false, yticks: [[3], [6], [9], [12]] }) + c.rect(0.4, 0, 1.2, 9.65, "fg-fill-a") + c.rect(1.6, 0, 2.4, 6.45, "fg-fill-b") +
      c.text(0.8, 10.6, "9.65%", label("fg-t", "middle", 13)) + c.text(2.0, 7.4, "6.45%", label("fg-t", "middle", 13)) +
      c.text(0.8, -1.4, "White-sounding names", label("fg-tm", "middle", 10)) + c.text(2.0, -1.4, "Black-sounding names", label("fg-tm", "middle", 10)),
      "A bar chart of callback rates for identical resumes: 9.65 percent for White-sounding names and 6.45 percent for Black-sounding names");
  })();
  FIGURES["prejudice-discrimination-contact"] = [
    { section: "Key ideas", caption: "Stereotype is a thought, prejudice a feeling and discrimination an action.", svg: abc },
    { section: "Worked examples", caption: "Identical resumes got fewer callbacks with Black-sounding names (Bertrand and Mullainathan, 2004).", svg: resume },
  ];

  const timeline = (() => {
    const items = [[1932, "Tuskegee study begins"], [1947, "Nuremberg Code"], [1964, "Declaration of Helsinki"], [1972, "Tuskegee exposed"], [1974, "Research Act (IRBs)"], [1979, "Belmont Report"]];
    let inner = text(260, 18, "Milestones in research ethics (not to scale)", label("fg-ta", "middle", 14)) + line(30, 110, 490, 110, "fg-ink");
    items.forEach(([yr, t], i) => {
      const x = 72 + i * 76;
      const up = i % 2 === 0;
      inner += circle(x, 110, 5, "fg-fill-a") + line(x, 110, x, up ? 84 : 136, "fg-grid") + text(x, up ? 76 : 150, String(yr), label("fg-tb", "middle", 11)) + text(x, up ? 62 : 166, t, label("fg-t", "middle", 10));
    });
    return FG.svg(inner, "A timeline of research ethics milestones from 1932 to 1979", { w: 520, h: 186 });
  })();
  const belmont = (() => {
    const box = (x, t, d1, d2, cls) => rect(x, 40, 150, 110, cls, 12) + text(x + 75, 66, t, label("fg-t", "middle", 13)) + text(x + 75, 94, d1, label("fg-tb", "middle", 11)) + text(x + 75, 114, d2, label("fg-tm", "middle", 10));
    return FG.svg(
      text(260, 20, "Belmont Report principles and what they require", label("fg-ta", "middle", 14)) +
      box(20, "Respect for persons", "informed consent", "voluntary, can withdraw", "fg-fill-a") + box(185, "Beneficence", "weigh risks and benefits", "minimize harm", "fg-fill-b") + box(350, "Justice", "fair selection", "burdens and benefits shared", "fg-fill-c") +
      text(260, 182, "An IRB checks all three before a study begins.", label("fg-t", "middle", 11)),
      "Three boxes for the Belmont Report principles: respect for persons requiring informed consent, beneficence requiring risk-benefit weighing, and justice requiring fair selection", { w: 520, h: 200 });
  })();
  FIGURES["research-ethics-psychology"] = [
    { section: "Key ideas", caption: "Ethics rules grew out of historical abuses.", svg: timeline },
    { section: "Worked examples", caption: "The Belmont principles and what each requires of researchers.", svg: belmont },
  ];

  const replication = (() => {
    const c = chart({ x: [0, 3], y: [0, 122], pad: { l: 52, r: 16, t: 28, b: 52 } });
    return c.wrap(c.axes({ ylabel: "studies with significant results (%)", origin: false, yticks: [[25], [50], [75], [100]] }) + c.rect(0.4, 0, 1.2, 97, "fg-fill-b") + c.rect(1.6, 0, 2.4, 36, "fg-fill-a") +
      c.text(0.8, 103, "≈97%", label("fg-t", "middle", 13)) + c.text(2.0, 42, "≈36%", label("fg-t", "middle", 13)) +
      c.text(0.8, -9, "original studies", label("fg-tm", "middle", 10)) + c.text(2.0, -9, "100 replications", label("fg-tm", "middle", 10)),
      "A bar chart: about 97 percent of the original psychology studies were significant but only about 36 percent of the replications were");
  })();
  const multiple = (() => {
    const c = chart({ x: [0, 40], y: [0, 105], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "number of independent tests (no real effects)", ylabel: "chance of at least one false positive (%)", origin: false, xticks: [[1], [10], [20], [30], [40]], yticks: [[25], [50], [75], [100]] }) +
      c.curve((n) => 100 * (1 - Math.pow(0.95, n)), "fg-a", { from: 0, to: 40 }) + c.line(20, 0, 20, 64, "fg-grid", true) + c.line(0, 64, 20, 64, "fg-grid", true) +
      c.text(21, 54, "20 tests: about 64%", label("fg-ta", "start", 12)) + c.text(4, 6, "1 test: 5%", label("fg-tm", "start", 10)),
      "A curve showing the chance of at least one false positive rising with the number of tests: five percent for one test and about sixty four percent for twenty tests");
  })();
  FIGURES["evaluating-psychology-claims"] = [
    { section: "Key ideas", caption: "Many original findings did not replicate as significant (Open Science Collaboration, 2015).", svg: replication },
    { section: "Worked examples", caption: "Running many tests makes a false positive likely: 1 − 0.95ⁿ.", svg: multiple },
  ];
})();
