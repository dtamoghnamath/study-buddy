// Built-in topics (Psychology, high school): attachment, sleep, neurotransmitters, sensation and
// perception, anxiety and depression, correlation and experiments.
(() => {
  const { chart, text, line, arrow, circle, ellipse, rect, poly, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "attachment",
      subject: "Psychology",
      stage: "High school",
      title: "Attachment: Bowlby, Ainsworth and Harlow",
      keywords: ["attachment", "attachment theory", "bowlby", "ainsworth", "strange situation", "secure attachment", "insecure attachment", "harlow monkeys", "contact comfort", "separation anxiety", "internal working model", "caregiver bond"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Attachment** is the strong emotional bond between an infant and a caregiver. **John Bowlby** argued that infants are born ready to form attachments because staying close to a caregiver helped our ancestors survive.",
        "Bowlby proposed that early relationships create an **internal working model**: a mental picture of whether people can be trusted to respond, which shapes later relationships.",
        "**Mary Ainsworth** measured attachment with the **Strange Situation**: an infant is observed in an unfamiliar room while the caregiver leaves and returns and a stranger enters. The infant's reaction to the **reunion** matters most.",
      ],
      key: [
        "**Secure** (about $65\\%$ of US infants): upset when the caregiver leaves, quickly comforted on return, and explores freely when the caregiver is present.",
        "**Insecure-avoidant** (about $20\\%$): little visible distress at separation, and avoids or ignores the caregiver on return.",
        "**Insecure-ambivalent (resistant)** (about $10$-$15\\%$): very distressed at separation, and both seeks and resists comfort on return.",
        "**Caregiver sensitivity** (noticing and responding promptly and appropriately to the baby's signals) is the strongest predictor of secure attachment in Ainsworth's work.",
        "**Contact comfort:** Harlow showed that infant monkeys needed warm physical contact, not just food.",
      ],
      theory: [
        "**Attachment as adaptation.** Behaviors like crying, smiling and clinging bring the caregiver close. Separation anxiety usually appears at about $8$ to $12$ months and peaks around $15$ months.",
        "**Temperament versus caregiving.** Critics such as Jerome Kagan argue that an infant's inborn temperament (for example, how easily upset it is) partly explains behavior in the Strange Situation, so security may not come only from parenting.",
        "**Culture.** Proportions of attachment types differ among countries (more avoidant classifications in Germany, more ambivalent in Japan), which may reflect child-rearing norms rather than quality of care.",
        "**Not destiny.** Later relationships, therapy and supportive environments can change a person's patterns, and early insecurity does not doom anyone.",
      ],
      proofs: [
        "**Harlow's monkeys ($1958$).** Infant rhesus monkeys were raised with two artificial \"mothers\": a bare wire one that gave milk and a cloth-covered one that gave none. The infants spent roughly $17$ hours a day clinging to the cloth mother and only about an hour on the wire one, even though only the wire mother fed them. This shows that comfort from contact, not feeding, is the basis of the bond.",
        "**Harlow's isolation results.** Monkeys raised with no mother at all later showed fear, aggression and difficulty mating and parenting. This was strong evidence that early social experience matters, although the experiments are now widely regarded as ethically troubling.",
        "**The Strange Situation.** In Ainsworth's procedure there are eight short episodes: infant and caregiver enter, a stranger joins, the caregiver leaves, returns, leaves again with the infant alone, the stranger returns, and the caregiver returns. The classification rests on behavior at the two reunions, and about two thirds of infants in US samples are classified as secure.",
        "**Evidence for caregiver sensitivity.** Ainsworth observed mothers at home during the first year. Those who responded promptly to crying and held babies tenderly had infants who were later classified as secure, while rejecting or unpredictable responding was linked to insecure patterns. This is correlational, so it cannot by itself show cause.",
        "**Romanian orphans.** In the Bucharest Early Intervention Project, children raised in institutions were randomly assigned either to foster families or to continued institutional care. Children placed in foster care before about age $2$ showed better attachment and cognitive outcomes than those who stayed. Because assignment was random, this is stronger evidence that early caregiving affects development.",
        "**Longitudinal follow-up.** In the Minnesota Longitudinal Study, children classified as securely attached in infancy were rated, on average, as more socially competent and independent in childhood and adolescence. Findings like these are correlations with moderate size, and later experiences also shape outcomes.",
      ],
      example: [
        "A toddler cries when her father leaves for work, then runs to him and calms quickly when he returns: a pattern typical of secure attachment.",
        "A baby who barely reacts when the caregiver leaves and turns away at the reunion shows the avoidant pattern in the Strange Situation.",
        "Foster care programs try to place young children in stable families because consistent, responsive care supports secure attachment.",
      ],
      mistakes: [
        "Assuming that attachment type is fixed for life. It can change with later experiences.",
        "Believing that avoidant babies do not feel distress. Physiological measures show their heart rates rise even when they appear calm.",
        "Concluding that parenting alone determines attachment, ignoring temperament and culture.",
      ],
      formulas: [
        "secure $\\approx65\\%$, avoidant $\\approx20\\%$, ambivalent $\\approx10$-$15\\%$ (US samples)",
        "caregiver sensitivity $\\to$ secure attachment",
        "Harlow: contact comfort $>$ feeding",
        "internal working model (Bowlby)",
        "Strange Situation: judge the reunions",
      ],
      deep: {
        intro: [
          "**Why it matters.** Attachment research changed hospitals and adoption practices: parents are now encouraged to stay with hospitalized children, and institutional care is discouraged.",
          "**Adult relationships.** Researchers have studied whether attachment styles appear in adult romantic relationships, finding that patterns of comfort with closeness and fear of abandonment are fairly stable but can change.",
          "**Science of caregiving.** Responsive care is not about perfection: \"good enough\" parenting, with repairs after mistakes, supports security.",
        ],
        key: [
          "**Disorganized attachment** (added by Mary Main) shows contradictory behavior, such as approaching while looking away, and is more common in cases of maltreatment.",
          "**Multiple attachments:** infants form bonds with fathers, grandparents and other caregivers, not just the mother (Bowlby's idea of monotropy has been challenged).",
          "**Sensitive period:** early years are an especially important time, although the idea of a strict critical period is too rigid.",
        ],
        example: [
          "**Disorganized pattern.** An infant freezes or moves toward the caregiver and then suddenly backs away at reunion.",
          "**Multiple bonds.** A child may be securely attached to a grandmother and less securely to another caregiver.",
          "**Repair.** A parent who comforts a child after losing their temper helps keep trust in the relationship.",
        ],
        mistakes: [
          "Thinking that day care automatically harms attachment. Quality of care and family context matter more.",
          "Treating attachment classifications as diagnoses of the child or the parent.",
          "Using the Strange Situation as a test for older children, since it was designed for about $12$ to $18$ months.",
        ],
        formulas: [
          "disorganized: contradictory behavior at reunion",
          "Strange Situation designed for $\\approx12$-$18$ months",
          "multiple attachments are normal",
        ],
      },
      quiz: [
        mc("Basics", "Attachment is", "the emotional bond between infant and caregiver", ["a type of memory", "a feeding schedule", "a stage of sleep"], "Studied by Bowlby and Ainsworth."),
        mc("Basics", "Ainsworth's Strange Situation focuses on the infant's reaction to", "the reunion with the caregiver", ["the toys in the room", "the stranger only", "the length of the study"], "That reveals the attachment type."),
        mc("Key ideas", "About what share of US infants are classified as securely attached?", "about $65\\%$", ["about $5\\%$", "about $20\\%$", "about $95\\%$"], "The most common pattern."),
        mc("Key ideas", "Caregiver sensitivity means", "noticing and responding promptly and appropriately to the baby's signals", ["feeding on a strict schedule", "never saying no", "constant holding"], "The best predictor of security."),
        mc("Worked examples", "Harlow's infant monkeys clung mostly to", "the cloth mother, even though the wire mother had the milk", ["the wire mother", "neither", "other monkeys"], "Contact comfort."),
        mc("Worked examples", "A baby who barely reacts to separation and avoids the caregiver at reunion shows", "insecure-avoidant attachment", ["secure attachment", "ambivalent attachment", "no attachment"], "A pattern from the Strange Situation."),
        mc("Worked examples", "In the Romanian orphan study, foster care before about age $2$ led to", "better outcomes than staying in the institution", ["worse outcomes", "no difference", "outcomes that depended on the stranger"], "Random assignment makes this strong evidence.", true),
        mc("Theory and evidence", "Jerome Kagan argued that behavior in the Strange Situation also reflects", "the infant's inborn temperament", ["the room's temperature", "the stranger's age", "the experimenter"], "Not only parenting."),
        mc("Theory and evidence", "Ainsworth's link between maternal sensitivity and security is", "correlational, so it does not prove cause", ["experimental and proves cause", "unrelated to behavior", "based on monkeys"], "Home observations."),
        mc("Theory and evidence", "Which evidence for the effects of early care is strongest because of random assignment?", "the Bucharest Early Intervention Project", ["Harlow's cloth mothers", "the Minnesota Longitudinal Study", "home observations by Ainsworth"], "Children were randomly assigned.", true),
        mc("Common mistakes", "Attachment type is", "not fixed for life", ["fixed at birth", "fixed at age $2$", "determined by genes alone"], "Later experiences matter."),
        mc("Common mistakes", "Avoidant babies who look calm", "may still have raised heart rates", ["feel no distress", "have no attachment", "are the most secure"], "Physiology shows stress."),
        mc("Common mistakes", "Attachment is determined by", "caregiving, temperament and culture together", ["parenting alone", "genes alone", "feeding alone"], "Many influences.", true),
        mc("Quick reference", "The mental picture of whether people can be trusted to respond is the", "internal working model", ["Strange Situation", "contact comfort", "reunion episode"], "Bowlby's idea."),
        mc("Quick reference", "Separation anxiety typically appears at about", "$8$ to $12$ months", ["$1$ month", "$3$ years", "$10$ years"], "Peaking near $15$ months."),
      ],
    },
    {
      id: "sleep-dreams",
      subject: "Psychology",
      stage: "High school",
      title: "Sleep Stages, Circadian Rhythms and Dreams",
      keywords: ["sleep", "sleep stages", "rem sleep", "nrem sleep", "circadian rhythm", "melatonin", "dreams", "sleep deprivation", "teenage sleep", "slow-wave sleep", "sleep cycle", "insomnia"],
      theoryHeading: "Theory and evidence",
      intro: [
        "Sleep is an active state, not a switched-off one. During a night the brain cycles through stages that can be recognized by their **brain waves** on an EEG and by muscle activity and eye movements.",
        "There are two main kinds: **NREM** sleep (non-rapid eye movement), which has three stages from light (N1) to deep (N3, slow-wave sleep), and **REM** sleep (rapid eye movement), when the brain is highly active, most vivid dreams occur, and the body's voluntary muscles are temporarily paralyzed.",
        "A full cycle lasts about **$90$ minutes**, and a night has about $4$ to $6$ cycles. Deep sleep dominates the first half of the night, and REM periods get longer toward morning.",
      ],
      key: [
        "**N1:** light sleep, easy to wake. **N2:** about half of the night, with sleep spindles and K-complexes. **N3:** deep, slow delta waves, hard to wake, important for physical restoration.",
        "**REM:** fast, irregular brain waves similar to waking, about $20$-$25\\%$ of sleep in adults.",
        "**Circadian rhythm:** a roughly $24$-hour body clock set by the suprachiasmatic nucleus in the hypothalamus, which responds to light. **Melatonin** rises in the evening and promotes sleepiness.",
        "**How much sleep:** about $8$ to $10$ hours for teenagers and at least $7$ hours for adults, although individuals vary.",
        "**Functions:** memory consolidation, learning, mood regulation, growth and immune function. Chronic loss of sleep harms attention, memory, mood and health.",
      ],
      theory: [
        "**Why we sleep.** Theories include restoration (repair and clearing of waste), energy conservation, and memory processing. They are not mutually exclusive.",
        "**Memory consolidation.** Evidence suggests that deep sleep helps stabilize facts and REM sleep helps integrate emotional and skill memories, though the details are still under study.",
        "**Teen sleep shift.** During adolescence the body clock shifts later: melatonin rises about $1$ to $2$ hours later than in children, so teens naturally feel sleepy later and wake later.",
        "**Dreams.** Dreams happen in REM and also in NREM sleep, where they are less vivid and more thought-like. Freud thought dreams reveal hidden wishes; modern theories include memory processing and activation-synthesis (the brain makes a story from random neural activity).",
      ],
      proofs: [
        "**Discovery of REM sleep ($1953$).** Eugene Aserinsky and Nathaniel Kleitman recorded sleepers' eye movements and brain waves. They found periods of rapid eye movement with waking-like EEG, and people woken during them often reported vivid dreams. This showed sleep is not uniform.",
        "**The sleep-deprivation record.** In $1964$, teenager Randy Gardner stayed awake for $264$ hours ($11$ days) under observation. He did not go insane, but by the end he had slurred speech, trouble concentrating and difficulty with simple tasks. He then slept about $14$ hours and recovered most of his normal pattern. It is a single unplanned case, so it cannot be generalized.",
        "**Later school start times.** In Fayette County, Kentucky, high school start times were delayed by one hour. A study by Danner and Phillips found that the rate of teenage car crashes fell by about $16\\%$ the following year, while it rose in the rest of the state. This supports the view that early starts hurt teens' alertness.",
        "**Sleep and learning.** In experiments, volunteers who slept after learning a task (such as a finger-tapping sequence) performed better the next day than volunteers who stayed awake for the same period, and the improvement was related to the amount of N2 or REM sleep. This supports memory consolidation during sleep.",
        "**Circadian clock evidence.** Volunteers living in caves or windowless labs without clocks settle into a sleep-wake cycle of slightly longer than $24$ hours (about $24.2$), showing an internal clock that light normally resets each day.",
        "**Effects of alcohol and caffeine.** Alcohol can make people fall asleep faster but reduces REM sleep and fragments the second half of the night. Caffeine blocks adenosine receptors, which promote sleepiness, and can delay sleep for hours after drinking it.",
      ],
      example: [
        "A teenager who goes to bed at $11$ p.m. and wakes at $6$ a.m. gets only $7$ hours, below the recommended $8$ to $10$, and may feel drowsy in morning classes.",
        "Sleepwalking and night terrors happen mostly in deep N3 sleep early in the night, while vivid dreams occur mostly in REM.",
        "Jet lag happens because the body clock is out of step with the new time zone, and morning light helps reset it.",
      ],
      mistakes: [
        "Thinking that dreaming happens only in REM sleep. Dreams also occur in NREM, but they are usually less vivid.",
        "Believing that sleep lost during the week can be fully repaid on the weekend. Irregular sleep disrupts the body clock and some effects persist.",
        "Describing teenagers' late sleeping as laziness. A biological shift in the body clock plays a large role.",
      ],
      formulas: [
        "cycle $\\approx90$ min; $4$-$6$ cycles per night",
        "N1, N2, N3 (deep) then REM",
        "REM $\\approx20$-$25\\%$ of sleep",
        "teens $8$-$10$ h; adults $\\ge7$ h",
        "circadian period $\\approx24$ h; melatonin rises at night",
      ],
      deep: {
        intro: [
          "**Brain activity during sleep.** The sleeping brain replays and reorganizes information, and REM brain activity resembles waking in many areas.",
          "**Muscle paralysis in REM.** The brainstem blocks motor signals so we do not act out dreams. In REM sleep behavior disorder this fails.",
          "**Sleep problems.** Insomnia (trouble falling or staying asleep), sleep apnea (breathing stops briefly) and narcolepsy (sudden sleep attacks) are among the common disorders.",
        ],
        key: [
          "**Sleep debt** is the accumulated shortfall of sleep, and effects of chronic sleep loss include poorer attention, memory and mood, and higher risks of accidents and illness.",
          "**Good sleep habits:** keeping a regular schedule, dim lights and screens before bed, a cool dark room, and limiting caffeine late in the day.",
          "**Blue light:** bright light, especially blue wavelengths, in the evening suppresses melatonin and can delay sleep.",
        ],
        example: [
          "**Sleep debt.** A student sleeping $6$ hours a night when needing $9$ builds a debt of $3$ hours a night, $15$ hours over a school week.",
          "**Apnea.** A person with sleep apnea may stop breathing dozens of times an hour and feel unrested despite a full night in bed.",
          "**Screens.** Using a bright phone in bed delays melatonin release and can push back falling asleep.",
        ],
        mistakes: [
          "Using alcohol as a sleep aid. It reduces sleep quality.",
          "Assuming that you can train yourself to need much less sleep without effects on performance.",
          "Treating occasional trouble sleeping as insomnia disorder, which requires persistent difficulty.",
        ],
        formulas: [
          "sleep debt $=$ (needed $-$ actual) $\\times$ nights",
          "melatonin suppressed by evening light",
          "apnea: repeated pauses in breathing",
        ],
      },
      quiz: [
        mc("Basics", "A full sleep cycle lasts about", "$90$ minutes", ["$10$ minutes", "$4$ hours", "$24$ hours"], "Four to six cycles per night."),
        mc("Basics", "Most vivid dreams occur in", "REM sleep", ["N1 sleep", "N3 sleep", "no stage"], "Though dreams also occur in NREM."),
        mc("Key ideas", "The body clock is set by light acting on the", "suprachiasmatic nucleus", ["cerebellum", "hippocampus", "cortex"], "In the hypothalamus."),
        mc("Key ideas", "Recommended sleep for teenagers is about", "$8$ to $10$ hours", ["$4$ to $5$ hours", "$6$ hours", "$12$ to $14$ hours"], "More than adults need."),
        mc("Worked examples", "Randy Gardner stayed awake about", "$264$ hours ($11$ days)", ["$24$ hours", "$100$ hours", "$30$ days"], "He had slurred speech and poor concentration."),
        mc("Worked examples", "In Fayette County, delaying school start times by an hour was followed by", "a drop in teen car crashes of about $16\\%$", ["no change", "a rise in crashes", "a drop to zero"], "Danner and Phillips."),
        mc("Worked examples", "A student needing $9$ hours who sleeps $6$ hours builds a sleep debt over a school week of", "$15$ hours", ["$3$ hours", "$9$ hours", "$30$ hours"], "$3\\times5$.", true),
        mc("Theory and evidence", "Aserinsky and Kleitman discovered", "REM sleep", ["melatonin", "the circadian clock", "sleep apnea"], "In $1953$."),
        mc("Theory and evidence", "In caves with no clocks, people's sleep-wake cycle is about", "$24.2$ hours", ["$12$ hours", "$36$ hours", "$18$ hours"], "An internal clock normally reset by light."),
        mc("Theory and evidence", "Alcohol before bed", "reduces REM sleep and fragments the second half of the night", ["improves REM sleep", "has no effect on sleep", "shortens the cycle to $30$ minutes"], "Poor sleep quality.", true),
        mc("Common mistakes", "Dreams happen", "in both REM and NREM sleep", ["only in REM", "only in N3", "only in N1"], "NREM dreams are less vivid."),
        mc("Common mistakes", "Can weekend sleep fully repay a week of lost sleep?", "No, irregular sleep disrupts the body clock", ["Yes always", "Yes if you sleep $20$ hours", "Only for teens"], "Some effects persist."),
        mc("Common mistakes", "Teenagers' late sleeping is partly explained by", "a later shift in the body clock", ["laziness only", "a lack of melatonin", "excess deep sleep"], "Melatonin rises later in adolescence.", true),
        mc("Quick reference", "REM makes up about what share of adult sleep?", "$20$-$25\\%$", ["$5\\%$", "$50\\%$", "$90\\%$"], "About a quarter."),
        mc("Quick reference", "Deep, slow-wave sleep is stage", "N3", ["N1", "REM", "N2"], "Dominates early in the night."),
      ],
    },
    {
      id: "neurotransmitters",
      subject: "Psychology",
      stage: "High school",
      title: "Neurotransmitters and the Synapse",
      keywords: ["neurotransmitters", "synapse", "dopamine", "serotonin", "acetylcholine", "gaba", "glutamate", "endorphins", "reuptake", "ssri", "parkinson's disease", "psychoactive drugs", "agonist antagonist"],
      theoryHeading: "Theory and evidence",
      intro: [
        "Neurons communicate across tiny gaps called **synapses**. When an electrical signal reaches the end of a neuron, it releases chemical messengers called **neurotransmitters** from vesicles. They cross the gap and bind to **receptors** on the next neuron, like keys fitting locks.",
        "A neurotransmitter can be **excitatory** (making the next neuron more likely to fire) or **inhibitory** (less likely). After release, it is removed by **reuptake** into the sending neuron or broken down by enzymes, which ends the signal.",
        "Drugs and many medicines act on synapses: an **agonist** mimics or boosts a neurotransmitter, and an **antagonist** blocks it.",
      ],
      key: [
        "**Dopamine:** reward, motivation and movement. Loss of dopamine neurons causes **Parkinson's disease**.",
        "**Serotonin:** mood, sleep and appetite. **SSRIs** (selective serotonin reuptake inhibitors) treat depression by blocking serotonin reuptake.",
        "**Acetylcholine (ACh):** muscle movement and memory. It is reduced in Alzheimer's disease.",
        "**GABA** is the main **inhibitory** neurotransmitter and **glutamate** the main **excitatory** one.",
        "**Endorphins:** natural painkillers released during exercise or injury, which opiate drugs such as morphine imitate.",
      ],
      theory: [
        "**Chemical transmission.** Signals are electrical inside a neuron but chemical between neurons. The speed and strength of a message depend on how much transmitter is released and how many receptors respond.",
        "**Tolerance and dependence.** With repeated drug use, the brain adjusts by changing receptor numbers or transmitter release, so a person needs more drug to feel the same effect, and stopping can cause withdrawal.",
        "**Not one chemical per behavior.** Each transmitter has many roles, and behaviors involve networks of many transmitters, so statements like \"serotonin is the happiness chemical\" oversimplify.",
        "**Learning changes synapses.** Repeated use of a pathway can strengthen synapses (long-term potentiation), which is the basis of many theories of memory.",
      ],
      proofs: [
        "**Loewi's frog heart experiment ($1921$).** Otto Loewi stimulated the vagus nerve of one frog heart (slowing it) and transferred the fluid surrounding it to a second heart, which also slowed. This showed that a chemical, later identified as acetylcholine, carries the nerve's message. He received a Nobel Prize in $1936$.",
        "**Pleasure centers in the brain ($1954$).** James Olds and Peter Milner placed electrodes in the brains of rats so that pressing a lever stimulated certain regions. Rats pressed the lever hundreds of times an hour, ignoring food. Later work linked this reward circuit to dopamine.",
        "**Cocaine and dopamine.** Cocaine blocks the reuptake of dopamine, so more stays in the synapse and keeps stimulating the next neuron, producing intense pleasure. Over time the brain reduces its own response, which helps explain craving and tolerance.",
        "**Parkinson's disease and L-DOPA.** In Parkinson's disease, dopamine-producing neurons in the substantia nigra die, causing tremor and slowed movement. Giving L-DOPA, which the brain converts to dopamine, improves symptoms for many patients, showing the link between dopamine and movement.",
        "**Poisons act at synapses.** Botulinum toxin blocks the release of acetylcholine at the junction between nerves and muscles, causing paralysis. Curare blocks ACh receptors, also causing paralysis. Both are used (in tiny amounts) in medicine, for muscle spasms and in anesthesia.",
        "**Dopamine and prediction.** Recordings from monkeys' dopamine neurons (Wolfram Schultz) showed that they fired when a reward was unexpected and not when it was fully predicted. This suggests that dopamine signals surprises about reward, not just pleasure, and is important for learning.",
      ],
      example: [
        "An SSRI such as fluoxetine blocks serotonin reuptake, leaving more serotonin active in the synapse, and over weeks can lift mood for many people with depression.",
        "A runner's \"high\" after a long run is associated with endorphin release, and naloxone, an opioid antagonist, can block pain relief by endorphins.",
        "Nicotine mimics acetylcholine at some receptors, so it is an agonist, while atropine blocks ACh receptors and is an antagonist.",
      ],
      mistakes: [
        "Saying that serotonin is \"the happiness chemical\". It has many functions, and mood depends on many systems.",
        "Thinking antidepressants work instantly. SSRIs raise serotonin in the synapse within hours, but mood improves over weeks.",
        "Confusing the neurotransmitter with the receptor. The transmitter is the key, the receptor is the lock.",
      ],
      formulas: [
        "release $\\to$ binding to receptors $\\to$ reuptake or breakdown",
        "agonist: mimics or boosts; antagonist: blocks",
        "dopamine: reward and movement; serotonin: mood; ACh: muscles and memory",
        "GABA inhibits; glutamate excites",
        "SSRI: blocks serotonin reuptake",
      ],
      deep: {
        intro: [
          "**Size of the gap.** The synaptic cleft is only about $20$ nanometers wide, and a signal crosses it in a fraction of a millisecond.",
          "**Many receptor types.** One transmitter can have several receptor types with different effects, which is why drugs can be designed to target specific ones.",
          "**Balance.** Healthy function depends on a balance of excitation and inhibition; too much excitation can cause seizures.",
        ],
        key: [
          "**Hormones versus neurotransmitters:** hormones travel in the blood to distant targets, neurotransmitters act across a tiny synapse.",
          "**Antipsychotic drugs** reduce dopamine activity at certain receptors, and can help with symptoms of schizophrenia.",
          "**Amphetamines** increase the release of dopamine, and caffeine blocks adenosine receptors.",
        ],
        example: [
          "**Seizure treatment.** Many anti-seizure medications enhance GABA or reduce glutamate activity.",
          "**Adrenaline** acts as both a hormone and a neurotransmitter, preparing the body for fight or flight.",
          "**Caffeine.** It blocks adenosine receptors, so the sleepiness signal is not received.",
        ],
        mistakes: [
          "Believing that all drugs of abuse act on the same transmitter in the same way.",
          "Assuming that more of a transmitter always means better function.",
          "Forgetting that a synapse needs a way to clear the transmitter.",
        ],
        formulas: [
          "cleft width $\\approx20$ nm",
          "hormone: blood; neurotransmitter: synapse",
          "caffeine: adenosine antagonist",
        ],
      },
      quiz: [
        mc("Basics", "Neurotransmitters cross the", "synapse between neurons", ["axon of one neuron", "cell body", "blood vessels"], "From sending to receiving neuron."),
        mc("Basics", "A neurotransmitter binds to", "receptors on the next neuron", ["the same neuron's DNA", "red blood cells", "the skull"], "Like a key in a lock."),
        mc("Key ideas", "The main inhibitory neurotransmitter is", "GABA", ["glutamate", "dopamine", "acetylcholine"], "Glutamate is the main excitatory one."),
        mc("Key ideas", "Loss of dopamine neurons causes", "Parkinson's disease", ["Alzheimer's disease", "narcolepsy", "insomnia"], "Tremor and slowed movement."),
        mc("Worked examples", "SSRIs treat depression by", "blocking the reuptake of serotonin", ["destroying serotonin", "blocking dopamine release", "adding ACh"], "More serotonin stays in the synapse."),
        mc("Worked examples", "Cocaine produces its effect by", "blocking dopamine reuptake", ["blocking serotonin release", "mimicking GABA", "destroying receptors"], "More dopamine in the synapse."),
        mc("Worked examples", "Nicotine mimics acetylcholine, so it is a(n)", "agonist", ["antagonist", "hormone", "reuptake inhibitor"], "It activates ACh receptors.", true),
        mc("Theory and evidence", "Loewi's frog heart experiment showed that nerves send messages by", "chemicals", ["electricity only", "the blood only", "heat"], "Later identified as acetylcholine."),
        mc("Theory and evidence", "Olds and Milner's rats pressed a lever for", "electrical stimulation of reward regions", ["food", "water", "a mate"], "They ignored food."),
        mc("Theory and evidence", "Dopamine neurons in Schultz's monkeys fired most for", "unexpected rewards", ["fully predicted rewards", "no rewards", "pain"], "A prediction-error signal.", true),
        mc("Common mistakes", "Serotonin is best described as", "involved in mood, sleep and appetite, among other roles", ["the happiness chemical", "only a sleep chemical", "a hormone only"], "Oversimplified claims are wrong."),
        mc("Common mistakes", "SSRIs typically improve mood", "over weeks", ["within minutes", "within seconds", "never"], "Serotonin rises quickly but mood changes slowly."),
        mc("Common mistakes", "The neurotransmitter is to the receptor as", "a key is to a lock", ["a lock is to a key", "a wire is to a wall", "a nerve is to a bone"], "They fit together.", true),
        mc("Quick reference", "An antagonist", "blocks a neurotransmitter's effect", ["mimics it", "creates it", "stores it"], "Atropine is an example."),
        mc("Quick reference", "Botulinum toxin causes paralysis by blocking the release of", "acetylcholine", ["dopamine", "serotonin", "GABA"], "At the nerve-muscle junction."),
      ],
    },
    {
      id: "sensation-perception",
      subject: "Psychology",
      stage: "High school",
      title: "Sensation and Perception",
      keywords: ["sensation", "perception", "absolute threshold", "just noticeable difference", "weber's law", "signal detection", "sensory adaptation", "gestalt principles", "depth perception", "visual illusions", "rods and cones", "bottom-up processing", "top-down processing", "color vision"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Sensation** is the detection of physical energy (light, sound, pressure, chemicals) by the sense organs. **Perception** is the brain's organization and interpretation of that information into meaningful experience.",
        "Perception works in two directions. **Bottom-up processing** builds up from the raw sensory data, and **top-down processing** uses expectations, context and experience to interpret it. We read a smudged word easily because top-down knowledge fills in the gaps.",
        "A stimulus must be strong enough to notice. The **absolute threshold** is the smallest stimulus we detect half the time. The **just noticeable difference (JND)** is the smallest change we can detect.",
      ],
      key: [
        "**Weber's law:** the JND is a constant **fraction** of the original stimulus, $\\dfrac{\\Delta I}{I}=k$. If you can just notice $2\\ \\text{g}$ added to $100\\ \\text{g}$ ($k=0.02$), you need $20\\ \\text{g}$ added to $1000\\ \\text{g}$.",
        "**Sensory adaptation:** with constant stimulation, sensitivity falls (you stop noticing a smell or the feel of your clothes).",
        "**Vision:** about $120$ million **rods** (dim light, no color) and about $6$ million **cones** (color, detail) in the retina. Three cone types (short, medium and long wavelength) support **trichromatic** color vision, and **opponent processes** (red-green, blue-yellow) explain afterimages.",
        "**Gestalt principles:** the mind organizes sensations into wholes: **figure-ground**, **proximity**, **similarity**, **closure** and **continuity**.",
        "**Depth perception** uses binocular cues (**retinal disparity**, the difference between the eyes' images) and monocular cues (relative size, interposition, texture, linear perspective).",
      ],
      theory: [
        "**Signal detection theory.** Detecting a faint stimulus involves both sensitivity and the observer's **criterion** (willingness to say yes). There are four outcomes: hit, miss, false alarm and correct rejection, and a doctor reading an X-ray must trade off misses against false alarms.",
        "**Perceptual constancy.** We perceive objects as stable in size, shape and color despite changing retinal images: a door still looks rectangular when it opens at an angle.",
        "**Illusions reveal the rules.** Visual illusions occur when processes that normally give accurate perception are misapplied, which tells us what assumptions the brain makes.",
        "**Nature and nurture.** Some perceptual abilities appear early (infants avoid a visual cliff by about the time they crawl), while experience tunes perception (for example to a language's sounds).",
      ],
      proofs: [
        "**Weber's law in a calculation.** If the JND for weight is $2\\%$ of the standard, then for a $50\\ \\text{g}$ weight you notice a change of $1\\ \\text{g}$ and for a $500\\ \\text{g}$ weight a change of $10\\ \\text{g}$. The fraction stays constant, not the absolute difference.",
        "**Hubel and Wiesel ($1959$-$1960$s).** David Hubel and Torsten Wiesel recorded from single neurons in the visual cortex of cats while showing lines. Particular neurons responded most to edges at particular angles. This showed that the cortex builds up images from simple features (bottom-up processing), and they received the Nobel Prize in $1981$.",
        "**Kittens in a carousel ($1963$).** Held and Hein raised pairs of kittens in the dark, then let them see in a carousel apparatus: one kitten walked and pulled the other, which was carried passively and saw the same scenery. The active kittens developed normal visual-motor coordination while the passive ones did not, showing that perceptual development needs active experience.",
        "**The Müller-Lyer illusion and culture.** Two lines of equal length look different when their arrow-like ends point in or out. Segall and colleagues ($1966$) found that people from carpentered environments, with many right angles and straight edges, were more susceptible than people from rural settings with few. This suggests that experience shapes perception, though explanations are debated.",
        "**Color afterimages.** Stare at a red patch for about $30$ seconds and then at a white surface and you see a green afterimage. This supports the opponent-process theory: the red-sensitive part of the pathway tires, so the opposite signal dominates.",
        "**Signal detection in action.** A radiologist who says \"abnormal\" for any hint (a lenient criterion) will have more hits but also more false alarms, while a strict criterion reduces false alarms but increases misses. The best choice depends on the costs of each type of error.",
      ],
      example: [
        "After a few minutes in a room with a background hum, you stop noticing it: sensory adaptation.",
        "A dotted pattern of circles is seen as a triangle because of the Gestalt principle of closure.",
        "A friend who looks the same size at $5$ m and at $20$ m shows size constancy, even though the retinal image shrinks to a quarter.",
      ],
      mistakes: [
        "Thinking sensation and perception are the same. Sensation is detection, perception is interpretation.",
        "Believing the JND is a fixed amount. It is a fixed proportion of the original stimulus.",
        "Assuming that illusions are only tricks. They show how normal perception works.",
      ],
      formulas: [
        "Weber: $\\frac{\\Delta I}{I}=k$",
        "rods: dim light; cones: color and detail",
        "three cone types (trichromatic) $+$ opponent processes",
        "retinal disparity: binocular depth cue",
        "signal detection: hit, miss, false alarm, correct rejection",
      ],
      deep: {
        intro: [
          "**The senses.** Beyond sight and hearing, we have taste, smell, touch, balance and the sense of body position (proprioception).",
          "**Transduction.** Each sense converts physical energy into neural signals; for sight, light is turned into electrical signals by photoreceptors.",
          "**Selective attention.** We cannot process everything, so attention filters what reaches awareness, as in the cocktail party effect of hearing your own name across a noisy room.",
        ],
        key: [
          "**Inattentional blindness:** when attending to one thing, people can fail to notice something obvious, as in the invisible gorilla experiment.",
          "**Change blindness:** failing to notice large changes in a scene when they happen during a brief interruption.",
          "**Sound localization:** the brain compares the timing and loudness of sounds at the two ears.",
        ],
        example: [
          "**Invisible gorilla.** In Simons and Chabris's video, about half of viewers counting basketball passes did not notice a person in a gorilla suit walking through.",
          "**Cocktail party.** You notice your name in another conversation because the brain monitors unattended sound.",
          "**Localization.** A sound from the right reaches the right ear slightly sooner and louder.",
        ],
        mistakes: [
          "Believing that we notice everything in our visual field.",
          "Assuming that all sensory systems adapt equally. Pain adapts little.",
          "Treating perception as a camera. It is constructed and can be wrong.",
        ],
        formulas: [
          "inattentional blindness: attention limits awareness",
          "sound localization: timing and loudness differences",
          "transduction: energy to neural signals",
        ],
      },
      quiz: [
        mc("Basics", "Sensation is", "detecting physical energy with the sense organs", ["interpreting meaning", "remembering", "deciding"], "Perception is the interpretation."),
        mc("Basics", "Top-down processing uses", "expectations and context", ["only raw data", "only the retina", "only reflexes"], "Like reading a smudged word."),
        mc("Key ideas", "Weber's law says the JND is a constant", "fraction of the original stimulus", ["amount of stimulus", "time", "color"], "$\\frac{\\Delta I}{I}=k$."),
        mc("Key ideas", "Cones are mainly responsible for", "color and detail", ["dim light vision", "hearing", "balance"], "Rods handle dim light."),
        mc("Worked examples", "With $k=0.02$, the JND for a $500\\ \\text{g}$ weight is", "$10\\ \\text{g}$", ["$2\\ \\text{g}$", "$1\\ \\text{g}$", "$50\\ \\text{g}$"], "$0.02\\times500$."),
        mc("Worked examples", "A green afterimage after staring at red supports", "the opponent-process theory", ["trichromatic theory only", "Weber's law", "signal detection"], "The red channel tires."),
        mc("Worked examples", "A lenient criterion in signal detection increases", "hits and false alarms", ["only misses", "only correct rejections", "nothing"], "A trade-off.", true),
        mc("Theory and evidence", "Hubel and Wiesel found cortical neurons that respond to", "edges at particular angles", ["colors only", "sounds", "smells"], "A bottom-up feature detection."),
        mc("Theory and evidence", "Held and Hein's kittens showed that perceptual development needs", "active movement through the environment", ["darkness", "passive viewing only", "no experience"], "Active kittens developed normally."),
        mc("Theory and evidence", "People from carpentered environments were more susceptible to the", "Müller-Lyer illusion", ["afterimage effect", "cocktail party effect", "Weber effect"], "Segall's cross-cultural study.", true),
        mc("Common mistakes", "Sensation and perception are", "different: detection versus interpretation", ["identical", "both only about the eyes", "both only about attention"], "Two stages."),
        mc("Common mistakes", "The JND is", "a fixed proportion, not a fixed amount", ["a fixed amount", "always $1$ unit", "zero"], "Weber's law."),
        mc("Common mistakes", "Visual illusions are", "useful for understanding normal perception", ["meaningless tricks", "always errors of the eye", "only in children"], "They reveal assumptions.", true),
        mc("Quick reference", "Retinal disparity is a", "binocular depth cue", ["monocular depth cue", "color cue", "sound cue"], "The difference between the eyes' images."),
        mc("Quick reference", "Closure is a Gestalt principle in which we", "fill in gaps to see complete shapes", ["see only colors", "group by sound", "ignore objects"], "A dotted triangle looks like a triangle."),
      ],
    },
    {
      id: "anxiety-depression",
      subject: "Psychology",
      stage: "High school",
      title: "Anxiety and Depression: Symptoms, Causes and Treatments",
      keywords: ["anxiety", "depression", "anxiety disorders", "major depressive disorder", "cognitive behavioral therapy", "cbt", "antidepressants", "learned helplessness", "cognitive triad", "phobia", "panic disorder", "mental health disorders", "biopsychosocial model"],
      theoryHeading: "Theory and evidence",
      intro: [
        "Everyone feels worried or sad sometimes. A **psychological disorder** is a pattern of thoughts, feelings or behavior that is unusual, distressing and interferes with daily life over time. **Anxiety disorders** and **depression** are the most common.",
        "**Anxiety disorders** involve excessive fear or worry. They include **generalized anxiety disorder** (persistent worry about many things), **panic disorder** (sudden intense attacks of fear), **specific phobias** (intense fear of an object or situation) and **social anxiety disorder**.",
        "**Major depressive disorder** involves a persistently low mood or loss of interest or pleasure, for at least **two weeks**, together with other symptoms (changes in sleep or appetite, fatigue, trouble concentrating, feelings of worthlessness, thoughts of death), at least five in all. These disorders are common and **treatable**.",
      ],
      key: [
        "**How common:** in a large US survey, roughly $29\\%$ of adults had an anxiety disorder at some point in life and about $17\\%$ had major depression.",
        "**The biopsychosocial model:** disorders arise from the interaction of biology (genes, brain chemistry), psychology (thinking patterns, past experience) and social factors (stress, relationships, culture).",
        "**Cognitive explanation:** Aaron Beck proposed that depressed people hold a **negative triad** of views about themselves, the world and the future, and interpret events in distorted ways.",
        "**Treatments:** **cognitive-behavioral therapy (CBT)** teaches people to notice and change unhelpful thoughts and avoidance behaviors. **Medications** such as SSRIs adjust brain chemistry. Often the two are combined.",
        "**Getting help:** talking with a trusted adult, school counselor or doctor is a strong first step. In the United States, calling or texting $988$ reaches a crisis line at any time.",
      ],
      theory: [
        "**Learned helplessness.** Martin Seligman proposed that experiencing uncontrollable bad events can lead to a belief that nothing you do matters, which resembles depression. It has been refined to emphasize how people explain bad events to themselves.",
        "**Genetics.** Twin studies suggest heritability of about $35$-$40\\%$ for major depression and similar for anxiety disorders, so genes raise risk but do not decide the outcome.",
        "**Stress-vulnerability.** People differ in vulnerability, and stressful life events can trigger a disorder in those with higher vulnerability.",
        "**Avoidance maintains anxiety.** Avoiding feared situations brings short-term relief but prevents learning that the feared outcome is unlikely, so fear persists. This is why treatment uses gradual exposure.",
      ],
      proofs: [
        "**The Treatment for Adolescents with Depression Study (TADS, $2004$).** About $430$ adolescents with major depression were randomly assigned to fluoxetine alone, CBT alone, both together, or a placebo. After $12$ weeks the share who improved was about $71\\%$ for the combination, $61\\%$ for fluoxetine, $43\\%$ for CBT and $35\\%$ for placebo. This supports that treatment works, and that the combination did best in the short term.",
        "**Learned helplessness in dogs ($1967$).** Seligman and Maier gave dogs shocks they could not escape. Later, in a situation where escape was easy, many of these dogs did not try, while dogs that had control or no shocks did. This was influential in thinking about depression, but it used harmful experiments on animals and the results with humans are more complex.",
        "**Evidence for exposure therapy.** People with a specific phobia, such as of spiders, who gradually approach the feared object with a therapist often lose most of their fear within a single long session or a few sessions. This shows that facing a fear, rather than avoiding it, reduces anxiety.",
        "**Evidence for genetic influence.** Studies of twins find that if one identical twin has depression the other has a higher chance of also having it than a fraternal twin, but the concordance for identical twins is well below $100\\%$. So environment matters too.",
        "**Beck's negative triad in thinking.** A depressed student who gets a low grade might think \"I am stupid\" (self), \"school is pointless\" (world) and \"I'll never succeed\" (future). CBT helps the person test those thoughts against evidence, such as past successes, and replace them with more balanced ones.",
        "**Why the symptoms must last.** The two-week and impairment requirements help distinguish a disorder from normal sadness after a loss or a bad week, and they also guide when treatment is appropriate.",
      ],
      example: [
        "A student who avoids speaking in class because of fear of embarrassment may find the fear growing; gradual practice, starting with small steps, can reduce it.",
        "Someone with panic disorder may mistake a fast heartbeat for a heart attack and then fear the next attack; CBT helps them learn the sensations are not dangerous.",
        "A teen who loses interest in friends and activities, sleeps much more, and feels worthless for several weeks should talk to a trusted adult or doctor.",
      ],
      mistakes: [
        "Treating depression or anxiety as a personal weakness or a choice. They are medical conditions influenced by biology, experience and circumstances.",
        "Assuming that nothing can help. Therapy and medication help most people.",
        "Self-diagnosing from a list of symptoms. A professional assessment is needed to diagnose a disorder.",
      ],
      formulas: [
        "disorder $=$ unusual $+$ distressing $+$ interferes with life, over time",
        "major depression: $\\ge5$ symptoms for $\\ge2$ weeks",
        "biopsychosocial: biology $+$ psychology $+$ social",
        "CBT: change unhelpful thoughts and avoidance",
        "TADS: combination $71\\%$, fluoxetine $61\\%$, CBT $43\\%$, placebo $35\\%$",
      ],
      deep: {
        intro: [
          "**Stigma.** Many people do not seek help because of shame or fear of being judged. Speaking openly about mental health reduces stigma and makes help easier to find.",
          "**Different from stress.** Stress is a response to demands and is usually temporary; disorders involve persistent symptoms that interfere with functioning.",
          "**Teens.** Depression and anxiety often first appear in adolescence, and early treatment improves outcomes.",
        ],
        key: [
          "**Supporting a friend:** listen without judging, encourage them to talk to a trusted adult, and take any talk of self-harm seriously by telling an adult immediately.",
          "**Healthy habits help:** regular sleep, exercise and social contact are linked to better mood and are part of treatment plans.",
          "**Other disorders** such as obsessive-compulsive disorder, PTSD and bipolar disorder have their own symptoms and treatments.",
        ],
        example: [
          "**Exercise.** Studies find that regular aerobic exercise reduces symptoms of mild to moderate depression and anxiety on average.",
          "**Supporting a friend.** If a friend says they feel hopeless, say you care, listen, and help them reach a counselor or call or text $988$ together.",
          "**OCD.** Unwanted repeated thoughts (obsessions) and behaviors (compulsions) are treated with exposure and response prevention.",
        ],
        mistakes: [
          "Promising to keep secrets about someone's safety. Safety comes first and an adult should be told.",
          "Telling someone to \"just cheer up\" or \"think positive\".",
          "Stopping medication suddenly without talking to a doctor.",
        ],
        formulas: [
          "safety concerns: tell a trusted adult; US crisis line $988$",
          "exercise, sleep, social contact support treatment",
          "OCD: exposure and response prevention",
        ],
      },
      quiz: [
        mc("Basics", "A psychological disorder is a pattern that is unusual, distressing and", "interferes with daily life over time", ["lasts one day", "is always genetic", "is always visible"], "Not just normal worry or sadness."),
        mc("Basics", "Major depression requires symptoms lasting at least", "two weeks", ["one day", "one hour", "one year"], "At least five symptoms."),
        mc("Key ideas", "The biopsychosocial model says disorders arise from", "biology, psychology and social factors together", ["biology only", "weak character", "bad luck only"], "A combination."),
        mc("Key ideas", "CBT helps people by", "changing unhelpful thoughts and avoidance behaviors", ["hiding symptoms", "removing all stress", "changing their genes"], "A skills-based therapy."),
        mc("Worked examples", "In the TADS study, which treatment had the highest response rate?", "fluoxetine plus CBT", ["CBT alone", "placebo", "fluoxetine alone"], "$71\\%$."),
        mc("Worked examples", "A phobia is usually treated by", "gradual exposure to the feared object", ["avoiding it", "ignoring it", "punishment"], "Facing fears reduces them."),
        mc("Worked examples", "A student who thinks \"I am stupid, school is pointless, I'll never succeed\" shows Beck's", "negative triad", ["learned helplessness", "panic disorder", "reuptake"], "Self, world, future.", true),
        mc("Theory and evidence", "Heritability of major depression from twin studies is about", "$35$-$40\\%$", ["$0\\%$", "$100\\%$", "$5\\%$"], "Genes raise risk but do not decide."),
        mc("Theory and evidence", "Avoidance keeps anxiety going because it", "prevents learning that the feared outcome is unlikely", ["makes the situation dangerous", "uses up energy", "causes sleep"], "Short-term relief, long-term cost."),
        mc("Theory and evidence", "Seligman's dogs that had received inescapable shocks later", "often did not try to escape an easy situation", ["escaped faster", "became aggressive", "slept more"], "Learned helplessness.", true),
        mc("Common mistakes", "Depression is", "a treatable condition, not a personal weakness", ["a character flaw", "untreatable", "a choice"], "Therapy and medication help."),
        mc("Common mistakes", "To diagnose a disorder you need", "a professional assessment", ["an online quiz", "a friend's opinion", "a list of symptoms alone"], "Self-diagnosis is unreliable."),
        mc("Common mistakes", "If a friend talks about harming themselves you should", "tell a trusted adult right away", ["keep it secret", "ignore it", "wait a month"], "Safety comes first.", true),
        mc("Quick reference", "In the US, the number to call or text for a crisis line is", "$988$", ["$411$", "$311$", "$611$"], "Available at any time."),
        mc("Quick reference", "Panic disorder involves", "sudden attacks of intense fear", ["a fear of one animal", "a long period of low mood", "mood swings"], "With physical symptoms."),
      ],
    },
    {
      id: "correlation-experiments",
      subject: "Psychology",
      stage: "High school",
      title: "Correlation, Causation and Experiments in Psychology",
      keywords: ["correlation", "causation", "correlation coefficient", "scatterplot", "third variable problem", "experiment", "independent variable", "dependent variable", "operational definition", "spurious correlation", "research methods psychology", "bobo doll", "random assignment psychology", "illusory correlation"],
      theoryHeading: "Theory and evidence",
      intro: [
        "Psychologists test ideas with data. Two main tools are **correlational studies**, which measure whether two variables change together, and **experiments**, which test whether changing one variable **causes** a change in another.",
        "The **correlation coefficient** $r$ ranges from $-1$ to $+1$. A positive $r$ means both variables tend to rise together, a negative $r$ means one rises as the other falls, and $r$ near $0$ means no linear relationship. A **scatterplot** shows it.",
        "In an **experiment**, the researcher manipulates the **independent variable (IV)**, measures the **dependent variable (DV)**, and uses **random assignment** to put participants in conditions. That is what allows conclusions about cause.",
      ],
      key: [
        "**Correlation is not causation.** If $A$ and $B$ are correlated, maybe $A$ causes $B$, maybe $B$ causes $A$ (**reverse causation**), or maybe a **third variable** causes both.",
        "**Operational definitions** state exactly how a concept is measured, such as \"aggression = number of times a child hits the doll\".",
        "**Experimental control:** a **control group** provides a baseline, and everything except the IV is kept the same across groups. **Random assignment** makes the groups alike on average.",
        "**Strength of $r$:** about $0.1$ is weak, $0.3$ moderate and $0.5$ or more strong. The square $r^2$ is the fraction of the variation that is shared.",
        "**Replication:** a finding is trusted more when other researchers get the same result.",
      ],
      theory: [
        "**Why only experiments show cause.** Random assignment makes groups equal on every other factor on average, so a difference in the DV can be attributed to the IV. Correlational studies cannot rule out confounds.",
        "**Illusory correlation.** People often see relationships that are not there (for example that more crimes happen on a full moon) because they remember the confirming cases.",
        "**Ethics.** Many causal questions (such as the effects of abuse or smoking on humans) cannot be tested by experiments for ethical reasons, so researchers combine correlational evidence, natural experiments and animal studies.",
        "**Limits of $r$.** The correlation coefficient measures only linear relationships and is sensitive to outliers. Two variables can have a strong nonlinear relationship and $r\\approx0$.",
      ],
      proofs: [
        "**Computing a correlation.** For $x=1,2,3,4,5$ and $y=2,4,5,4,5$: $\\bar x=3$, $\\bar y=4$. Then $\\sum(x-\\bar x)(y-\\bar y)=(-2)(-2)+(-1)(0)+(0)(1)+(1)(0)+(2)(1)=6$, $\\sum(x-\\bar x)^2=10$, $\\sum(y-\\bar y)^2=6$. So $r=\\frac6{\\sqrt{10\\cdot6}}\\approx0.77$ and $r^2=0.6$: $60\\%$ of the variation is shared.",
        "**A spurious correlation.** A $2012$ analysis found that countries with higher chocolate consumption per person produce more Nobel laureates per capita, with $r\\approx0.79$. Nobody concludes that chocolate causes Nobel Prizes: wealth and the research funding of rich countries are likely third variables.",
        "**Bandura's Bobo doll experiment ($1961$).** Nursery-age children were randomly assigned to watch an adult hit an inflatable doll aggressively, watch a calm adult, or see no model. Afterward, children who had seen the aggressive adult imitated the specific acts more than the others. Because of random assignment and a control group, this supports that observing aggression can cause imitation (in this setting).",
        "**Reverse causation.** Studies find that people who use social media more also report more loneliness. Perhaps social media increases loneliness, or perhaps lonely people turn to social media, or both. The correlation alone cannot tell, so experiments (for instance randomly limiting use) are needed.",
        "**Third variable.** Ice cream sales and drownings both rise in summer with $r$ strongly positive. Hot weather increases both swimming and ice cream eating, so there is no causal link between the two.",
        "**A nonlinear relationship.** Performance often rises with arousal and then falls when arousal is too high (the Yerkes-Dodson pattern). A straight-line correlation of performance with arousal over the whole range could be near $0$ even though the relationship is strong.",
      ],
      example: [
        "A study finds that students who sleep more get better grades ($r=0.4$). It cannot say that sleep causes better grades, since motivation or health might explain both.",
        "To test whether a mindfulness app reduces stress, researchers randomly assign students to use the app or a waitlist, and compare stress scores after a month.",
        "Operational definition: \"stress\" might be measured by a questionnaire score and the level of the hormone cortisol in saliva.",
      ],
      mistakes: [
        "Concluding that causation exists because of a strong correlation.",
        "Believing that $r=0$ means no relationship at all. It means no linear relationship.",
        "Confusing random assignment (placing participants in groups) with random sampling (choosing participants from a population).",
      ],
      formulas: [
        "$-1\\le r\\le+1$; $r^2=$ shared variation",
        "IV manipulated; DV measured",
        "random assignment $\\to$ causal conclusions",
        "$A$ correlated with $B$: $A\\to B$, $B\\to A$, or a third variable",
        "operational definition: how a concept is measured",
      ],
      deep: {
        intro: [
          "**The scientific attitude.** Psychology treats claims as hypotheses to test and is open to being wrong, which is why replication matters.",
          "**Replication crisis.** In $2015$ a large project that repeated $100$ published psychology studies found that about a third to a half reproduced, which led to reforms such as pre-registration.",
          "**Research in daily life.** News headlines often report correlations as causes, so the skills in this guide help us read them critically.",
        ],
        key: [
          "**Pre-registration:** stating hypotheses and methods before collecting data, to reduce selective reporting.",
          "**Double-blind designs:** neither participants nor researchers know who is in which group, which prevents expectation effects.",
          "**Sample size:** larger samples give more reliable estimates, and small samples can give striking but false results.",
        ],
        example: [
          "**Double-blind.** In a drug trial, neither patients nor doctors know who receives the real pill, so expectations cannot bias the reports.",
          "**Small samples.** A correlation of $r=0.8$ from $5$ people can arise by chance far more easily than from $500$ people.",
          "**Pre-registration.** A researcher who registers the planned analysis cannot later pick only the tests that came out significant.",
        ],
        mistakes: [
          "Running many analyses and reporting only the ones that worked.",
          "Treating one study as proof, without replication.",
          "Relying on small samples for big claims.",
        ],
        formulas: [
          "replication: repeat to check",
          "double-blind: no one knows the condition",
          "larger $n$ $\\to$ more reliable",
        ],
      },
      quiz: [
        mc("Basics", "A correlation of $r=-0.8$ means", "a strong tendency for one variable to fall as the other rises", ["no relationship", "a weak positive relationship", "causation"], "Negative and strong."),
        mc("Basics", "The independent variable is the one the researcher", "manipulates", ["measures", "ignores", "cannot change"], "The DV is measured."),
        mc("Key ideas", "A third variable can", "explain why two variables are correlated", ["prove causation", "make $r$ equal to $1$", "replace random assignment"], "For example summer heat."),
        mc("Key ideas", "Random assignment makes the groups", "alike on average before the treatment", ["different on purpose", "equal in size only", "known to the researcher"], "That supports causal conclusions."),
        mc("Worked examples", "For the example data, $r\\approx$", "$0.77$", ["$0.25$", "$-0.77$", "$6$"], "$\\frac6{\\sqrt{60}}$."),
        mc("Worked examples", "Chocolate consumption and Nobel Prizes per capita are best explained by", "third variables such as national wealth", ["chocolate improving the brain", "Nobel Prizes raising chocolate sales", "chance only"], "A spurious correlation."),
        mc("Worked examples", "In Bandura's Bobo doll study, random assignment and a control group allowed the conclusion that", "watching aggression can cause imitation", ["children are naturally violent", "dolls cause aggression", "the correlation was spurious"], "An experiment, not just a correlation.", true),
        mc("Theory and evidence", "Only experiments can show causation because", "random assignment balances other factors", ["they use bigger samples", "they avoid statistics", "they are always ethical"], "Confounds are controlled."),
        mc("Theory and evidence", "A correlation of $r=0$ can still hide", "a strong nonlinear relationship", ["a strong linear relationship", "causation by force", "a perfect line"], "$r$ measures linear association."),
        mc("Theory and evidence", "Many causal questions about harm cannot be tested experimentally because of", "ethics", ["cost only", "statistics", "time zones"], "Researchers use correlational and natural experiments.", true),
        mc("Common mistakes", "A strong correlation proves causation", "false", ["true", "true if $r>0.5$", "true for experiments only"], "Other explanations remain."),
        mc("Common mistakes", "$r=0$ means", "no linear relationship", ["no relationship of any kind", "a perfect relationship", "an error"], "A curve may exist."),
        mc("Common mistakes", "Random assignment is different from random sampling because it", "places participants into groups rather than choosing them from a population", ["chooses participants from a population", "is used only in surveys", "is the same thing"], "Different goals.", true),
        mc("Quick reference", "$r^2=0.6$ means", "$60\\%$ of the variation is shared", ["$60\\%$ of people are affected", "$r=0.6$", "causation of $60\\%$"], "A measure of shared variance."),
        mc("Quick reference", "An operational definition states", "exactly how a concept is measured", ["why it matters", "who invented it", "how to publish it"], "Aggression as number of hits."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const attachBars = (() => {
    const c = chart({ x: [0, 4], y: [0, 80], pad: { l: 52, r: 16, t: 28, b: 52 } });
    return c.wrap(c.axes({ ylabel: "share of infants (%), US samples", origin: false, yticks: [[20], [40], [60]] }) + c.rect(0.4, 0, 1.2, 65, "fg-fill-a") + c.rect(1.4, 0, 2.2, 20, "fg-fill-b") + c.rect(2.4, 0, 3.2, 15, "fg-fill-c") +
      c.text(0.8, 70, "≈65", label("fg-t", "middle", 13)) + c.text(1.8, 25, "≈20", label("fg-t", "middle", 13)) + c.text(2.8, 20, "≈10–15", label("fg-t", "middle", 13)) + c.text(0.8, -7, "secure", label("fg-tm", "middle", 11)) + c.text(1.8, -7, "avoidant", label("fg-tm", "middle", 11)) + c.text(2.8, -7, "ambivalent", label("fg-tm", "middle", 11)) + c.text(1.4, 50, "attachment types in the", label("fg-ta", "start", 11)) + c.text(1.4, 44, "Strange Situation", label("fg-ta", "start", 11)),
      "A bar chart of the approximate shares of secure, avoidant and ambivalent attachment in US samples: about sixty five, twenty and ten to fifteen percent");
  })();
  const harlow = (() => {
    const c = chart({ x: [0, 3.2], y: [0, 20], pad: { l: 52, r: 16, t: 28, b: 52 } });
    return c.wrap(c.axes({ ylabel: "hours per day clinging", origin: false, yticks: [[5], [10], [15]] }) + c.rect(0.4, 0, 1.2, 17, "fg-fill-a") + c.rect(1.8, 0, 2.6, 1, "fg-fill-b") +
      c.text(0.8, 18.2, "≈17", label("fg-t", "middle", 13)) + c.text(2.2, 2.2, "≈1", label("fg-t", "middle", 13)) + c.text(0.8, -3, "cloth mother", label("fg-tm", "middle", 11)) + c.text(2.2, -3, "wire mother (with milk)", label("fg-tm", "middle", 10)) + c.text(1.3, 14, "contact comfort wins over food", label("fg-tb", "start", 11)),
      "A bar chart of the approximate hours per day infant monkeys spent clinging to a cloth mother, about seventeen, versus a wire mother that gave milk, about one");
  })();
  FIGURES["attachment"] = [
    { section: "Key ideas", caption: "Most infants in US samples show secure attachment in the Strange Situation (approximate shares).", svg: attachBars },
    { section: "Worked examples", caption: "Harlow's monkeys spent most of their time with the cloth mother, though only the wire mother fed them.", svg: harlow },
  ];

  const hypno = (() => {
    const stageY = { Awake: 4, REM: 3, N1: 2.3, N2: 1.5, N3: 0.7 };
    const seq = [[0, "Awake"], [0.3, "N1"], [0.6, "N2"], [1.0, "N3"], [1.5, "N2"], [1.6, "REM"], [1.75, "N2"], [2.0, "N3"], [2.8, "N2"], [3.1, "REM"], [3.4, "N2"], [3.8, "N3"], [4.3, "N2"], [4.7, "REM"], [5.1, "N2"], [5.8, "N2"], [6.0, "REM"], [6.6, "N2"], [6.9, "REM"], [7.5, "N2"], [7.8, "Awake"], [8, "Awake"]];
    const c = chart({ x: [0, 8], y: [0, 4.8], pad: { l: 52, r: 16, t: 28, b: 44 } });
    let inner = c.axes({ xlabel: "hours of sleep", origin: false, xticks: [[0], [2], [4], [6], [8]], yticks: [[4, "awake"], [3, "REM"], [2.3, "N1"], [1.5, "N2"], [0.7, "N3"]] });
    seq.forEach(([t, s], i) => { if (i) { const [t0, s0] = seq[i - 1]; inner += c.line(t0, stageY[s0], t, stageY[s0], "fg-a") + c.line(t, stageY[s0], t, stageY[s], "fg-a"); } });
    inner += c.text(0.2, 4.55, "a typical night: deep sleep early, REM later and longer", label("fg-tb", "start", 11));
    return c.wrap(inner, "A sleep stage chart over eight hours showing cycles of about ninety minutes, with deep N3 sleep mostly early in the night and REM periods growing longer toward morning");
  })();
  const sleepNeeds = (() => {
    const c = chart({ x: [0, 5], y: [0, 19], pad: { l: 52, r: 16, t: 28, b: 52 } });
    return c.wrap(c.axes({ ylabel: "recommended hours of sleep", origin: false, yticks: [[5], [10], [15]] }) + c.rect(0.3, 0, 1.1, 15.5, "fg-fill-a") + c.rect(1.5, 0, 2.3, 11, "fg-fill-b") + c.rect(2.5, 0, 3.3, 9, "fg-fill-c") + c.rect(3.5, 0, 4.3, 8, "fg-fill-d") +
      c.text(0.7, 16.8, "14–17", label("fg-t", "middle", 11)) + c.text(1.9, 12.3, "9–12", label("fg-t", "middle", 11)) + c.text(2.9, 10.3, "8–10", label("fg-t", "middle", 11)) + c.text(3.9, 9.3, "7–9", label("fg-t", "middle", 11)) + c.text(0.7, -3, "newborn", label("fg-tm", "middle", 10)) + c.text(1.9, -3, "child", label("fg-tm", "middle", 10)) + c.text(2.9, -3, "teen", label("fg-tm", "middle", 10)) + c.text(3.9, -3, "adult", label("fg-tm", "middle", 10)),
      "A bar chart of recommended hours of sleep by age: newborns fourteen to seventeen, children nine to twelve, teens eight to ten and adults seven to nine");
  })();
  FIGURES["sleep-dreams"] = [
    { section: "Key ideas", caption: "Sleep cycles through stages about every 90 minutes; REM lengthens toward morning.", svg: hypno },
    { section: "Worked examples", caption: "Teenagers need more sleep than adults (approximate recommended ranges).", svg: sleepNeeds },
  ];

  const synapse = (() => {
    return FG.svg(
      text(260, 18, "A chemical synapse", label("fg-ta", "middle", 14)) +
      path("M 20 50 L 230 50 L 230 150 L 20 150 Z", "fg-fill-a") + path("M 290 50 L 500 50 L 500 150 L 290 150 Z", "fg-fill-b") +
      [[60, 80], [95, 110], [140, 85], [175, 115], [205, 90]].map(([x, y]) => circle(x, y, 8, "fg-fill-c")).join("") + text(120, 38, "sending neuron", label("fg-t", "middle", 12)) + text(395, 38, "receiving neuron", label("fg-t", "middle", 12)) +
      [[245, 85], [262, 100], [250, 120], [270, 80]].map(([x, y]) => circle(x, y, 3.5, "fg-dot")).join("") + rect(286, 80, 12, 18, "fg-solid-c", 3) + rect(286, 112, 12, 18, "fg-solid-c", 3) +
      text(130, 175, "vesicles of neurotransmitter", label("fg-tc", "middle", 11)) + text(260, 175, "synaptic cleft", label("fg-tb", "middle", 11)) + text(395, 175, "receptors", label("fg-tc", "middle", 11)) +
      arrow(215, 135, 245, 115, "fg-ink") + text(180, 150, "reuptake", label("fg-tm", "middle", 10)) +
      text(260, 202, "Release → binds receptors → cleared by reuptake or enzymes", label("fg-t", "middle", 11)),
      "A diagram of a synapse with vesicles in the sending neuron, neurotransmitter molecules crossing the cleft, receptors on the receiving neuron, and reuptake back into the sending neuron", { w: 520, h: 214 });
  })();
  const ntTable = (() => {
    const rows = [["Dopamine", "reward, motivation, movement", "Parkinson's: too little", "fg-fill-a"], ["Serotonin", "mood, sleep, appetite", "SSRIs raise it", "fg-fill-b"], ["Acetylcholine", "muscles, memory", "reduced in Alzheimer's", "fg-fill-c"], ["GABA", "main inhibitory transmitter", "anti-anxiety, anti-seizure drugs", "fg-fill-d"], ["Glutamate", "main excitatory transmitter", "learning; too much can harm", "fg-fill-a"], ["Endorphins", "natural pain relief", "mimicked by morphine", "fg-fill-b"]];
    let inner = text(260, 18, "Major neurotransmitters", label("fg-ta", "middle", 14));
    rows.forEach(([n, f, c, cls], i) => { const y = 30 + i * 34; inner += rect(14, y, 104, 28, cls, 6) + text(66, y + 19, n, label("fg-t", "middle", 11)) + text(128, y + 12, f, label("fg-tb", "start", 11)) + text(128, y + 25, c, label("fg-tm", "start", 10)); });
    return FG.svg(inner, "A table of six neurotransmitters with their main functions and an example of a medical or drug connection", { w: 520, h: 240 });
  })();
  FIGURES["neurotransmitters"] = [
    { section: "Key ideas", caption: "Chemical messengers cross the synaptic cleft and are then cleared by reuptake.", svg: synapse },
    { section: "Worked examples", caption: "The main neurotransmitters, their jobs, and what goes wrong or what drugs target.", svg: ntTable },
  ];

  const weber = (() => {
    const c = chart({ x: [0, 1100], y: [0, 24], pad: { l: 52, r: 16, t: 24, b: 44 } });
    return c.wrap(c.axes({ xlabel: "standard weight (g)", ylabel: "just noticeable difference (g)", origin: false, xticks: [[100], [500], [1000]], yticks: [[5], [10], [20]] }) + c.line(0, 0, 1100, 22, "fg-a") + c.point(100, 2) + c.point(500, 10) + c.point(1000, 20) +
      c.text(110, 4.2, "100 g: JND 2 g", label("fg-tb", "start", 11)) + c.text(510, 12.2, "500 g: JND 10 g", label("fg-tb", "start", 11)) + c.text(40, 21.5, "Weber's law: JND = 0.02 × weight", label("fg-ta", "start", 12)),
      "A straight line showing that the just noticeable difference in weight grows in proportion to the standard weight, with a constant fraction of two percent");
  })();
  const mullerLyer = (() => {
    const wing = (x, y, dir, out) => line(x, y, x + (out ? 1 : -1) * dir * 22, y - 20, "fg-ink") + line(x, y, x + (out ? 1 : -1) * dir * 22, y + 20, "fg-ink");
    return FG.svg(
      text(260, 20, "The Müller-Lyer illusion", label("fg-ta", "middle", 14)) +
      line(80, 80, 250, 80, "fg-a") + wing(80, 80, 1, true) + wing(250, 80, -1, true) +
      line(80, 150, 250, 150, "fg-b") + wing(80, 150, -1, true) + wing(250, 150, 1, true) +
      line(270, 66, 270, 164, "fg-grid", true) +
      text(310, 82, "Both lines are the same length", label("fg-tb", "start", 12)) + text(310, 102, "(170 units).", label("fg-t", "start", 12)) + text(310, 130, "The line with outward-pointing", label("fg-t", "start", 11)) + text(310, 146, "fins looks longer. People from", label("fg-t", "start", 11)) + text(310, 162, "carpentered environments are", label("fg-t", "start", 11)) + text(310, 178, "more susceptible (Segall, 1966).", label("fg-t", "start", 11)),
      "Two lines of equal length with arrow-like fins, one with fins pointing inward and one outward, illustrating the Muller-Lyer illusion", { w: 560, h: 196 });
  })();
  FIGURES["sensation-perception"] = [
    { section: "Key ideas", caption: "Weber's law: the smallest noticeable change is a constant fraction of the stimulus.", svg: weber },
    { section: "Worked examples", caption: "The Müller-Lyer illusion: perception is an interpretation, not a camera.", svg: mullerLyer },
  ];

  const cbtTriangle = (() => {
    const box = (x, y, t, cls) => rect(x - 56, y - 18, 112, 36, cls, 10) + text(x, y + 5, t, label("fg-t", "middle", 13));
    return FG.svg(
      text(260, 20, "The CBT triangle: thoughts, feelings and behavior affect each other", label("fg-ta", "middle", 13)) +
      box(260, 62, "Thoughts", "fg-fill-a") + box(120, 168, "Feelings", "fg-fill-b") + box(400, 168, "Behavior", "fg-fill-c") +
      arrow(224, 78, 150, 150, "fg-ink") + arrow(146, 150, 220, 78, "fg-ink") + arrow(296, 78, 372, 150, "fg-ink") + arrow(374, 150, 298, 78, "fg-ink") + arrow(180, 172, 340, 172, "fg-ink") + arrow(340, 178, 180, 178, "fg-ink") +
      text(260, 208, "\"I'll embarrass myself\" → anxious → avoid speaking → no chance to learn it was fine", label("fg-t", "middle", 11)) + text(260, 226, "CBT works on the thoughts and the behavior to break the loop.", label("fg-tb", "middle", 11)),
      "A triangle linking thoughts, feelings and behavior with arrows in both directions, illustrating cognitive behavioral therapy", { w: 520, h: 240 });
  })();
  const prevalence = (() => {
    const c = chart({ x: [0, 3], y: [0, 36], pad: { l: 52, r: 16, t: 28, b: 52 } });
    return c.wrap(c.axes({ ylabel: "lifetime prevalence, US adults (%)", origin: false, yticks: [[10], [20], [30]] }) + c.rect(0.4, 0, 1.2, 29, "fg-fill-a") + c.rect(1.6, 0, 2.4, 17, "fg-fill-b") +
      c.text(0.8, 31, "≈29", label("fg-t", "middle", 13)) + c.text(2.0, 19, "≈17", label("fg-t", "middle", 13)) + c.text(0.8, -4, "any anxiety disorder", label("fg-tm", "middle", 10)) + c.text(2.0, -4, "major depression", label("fg-tm", "middle", 10)) + c.text(1.5, 28, "common, and treatable", label("fg-ta", "start", 11)) + c.text(1.5, 25, "(approximate figures)", label("fg-tm", "start", 10)),
      "A bar chart of approximate lifetime prevalence among US adults: about twenty nine percent for any anxiety disorder and seventeen percent for major depression");
  })();
  FIGURES["anxiety-depression"] = [
    { section: "Key ideas", caption: "These conditions are common: roughly a quarter or more of adults experience one in their lifetime.", svg: prevalence },
    { section: "Worked examples", caption: "CBT targets the loop between thoughts, feelings and behavior.", svg: cbtTriangle },
  ];

  const scatter = (() => {
    const pts = [[1, 2], [2, 4], [3, 5], [4, 4], [5, 5]];
    const c = chart({ x: [0, 6], y: [0, 6.5], pad: { l: 44, r: 16, t: 24, b: 40 } });
    return c.wrap(c.axes({ xlabel: "x", ylabel: "y", origin: false, xticks: [[1], [2], [3], [4], [5]], yticks: [[2], [4], [6]] }) + c.line(0.5, 2.35, 5.6, 5.0, "fg-b", true) + pts.map(([x, y]) => c.point(x, y)).join("") +
      c.text(0.3, 6.1, "r ≈ 0.77  (r² = 0.6)", label("fg-ta", "start", 13)) + c.text(3.3, 2.3, "best-fit line", label("fg-tb", "start", 11)),
      "A scatterplot of five data points with a positive trend and a best fit line, with a correlation coefficient of about zero point seven seven");
  })();
  const confound = (() => {
    const node = (x, y, t, cls) => rect(x - 64, y - 20, 128, 40, cls, 10) + text(x, y + 5, t, label("fg-t", "middle", 12));
    return FG.svg(
      text(260, 20, "A third variable can create a correlation", label("fg-ta", "middle", 14)) +
      node(260, 60, "hot weather", "fg-fill-d") + node(110, 170, "ice cream sales", "fg-fill-a") + node(410, 170, "drownings", "fg-fill-b") +
      arrow(230, 82, 130, 148, "fg-c") + arrow(290, 82, 390, 148, "fg-c") + line(176, 170, 344, 170, "fg-b", true) + text(260, 160, "correlated, but no causal link", label("fg-tb", "middle", 11)) +
      text(260, 214, "More swimming and more ice cream both come from hot weather.", label("fg-t", "middle", 11)),
      "A diagram where hot weather causes both ice cream sales and drownings, so they are correlated without either causing the other", { w: 520, h: 228 });
  })();
  FIGURES["correlation-experiments"] = [
    { section: "Key ideas", caption: "A scatterplot and correlation coefficient: how strongly two variables move together.", svg: scatter },
    { section: "Worked examples", caption: "A third variable can make unrelated things correlate.", svg: confound },
  ];
})();
