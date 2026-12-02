// Built-in topics (Psychology, undergraduate, batch 1): attention, perception, language and thought,
// judgment and decision making, problem solving, cognitive development.
(() => {
  const { chart, text, line, arrow, circle, ellipse, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "attention-selection",
      subject: "Psychology",
      stage: "Undergraduate",
      title: "Attention: Selection, Capacity and Awareness",
      keywords: ["attention psychology", "selective attention", "dichotic listening", "cocktail party effect", "broadbent filter model", "treisman attenuation", "late selection", "perceptual load theory", "inattentional blindness", "change blindness", "posner cueing task", "stroop effect", "divided attention", "attentional blink"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Attention** is the set of processes that select some information for deeper processing while leaving the rest in the background. We are surrounded by far more input than the brain can fully process, so selection is essential.",
        "Cognitive psychologists ask three questions: **what gets selected** (selective attention), **how much we can do at once** (capacity and divided attention), and **what we notice without attention** (awareness).",
        "The central theoretical debate is about **when** selection happens: **early**, before the meaning of inputs is analyzed, or **late**, after meaning has been extracted.",
      ],
      key: [
        "**Early selection (Broadbent, $1958$):** a **filter** passes only one channel, chosen by physical features such as the voice or location, for meaning analysis. Everything else is blocked.",
        "**Attenuation (Treisman, $1960$):** unattended messages are **turned down**, not blocked. Very important or primed words (such as your own name) can still break through.",
        "**Late selection** (Deutsch and Deutsch): all inputs are analyzed for meaning, and selection occurs afterward when we decide what to respond to.",
        "**Load theory (Lavie):** whether unattended items are processed depends on **perceptual load**. With a high-load task, little is left over for distractors. With a low-load task, distractors are processed.",
        "**Inattentional blindness:** an unexpected but fully visible object can go unnoticed when attention is engaged elsewhere. **Change blindness** is failing to notice large changes to a scene.",
      ],
      theory: [
        "**Spotlight metaphor.** Attention can be moved to a location, with or without eye movements (**covert attention**), and enhances processing there. Posner's cueing task measures this with faster responses to targets at cued locations.",
        "**Automaticity and interference.** Practiced skills such as reading become automatic, so they run without intention and are hard to suppress. In the **Stroop task**, naming the ink color of the word RED printed in blue is slow because reading intrudes.",
        "**Capacity and multitasking.** There is a limit to what can be done at the same time when tasks need the same processes. Genuinely simultaneous performance of two demanding tasks is rare, and what seems like multitasking is often fast switching with a cost.",
        "**Neural basis.** Attention involves frontal and parietal networks that bias activity in sensory regions. Attending to a stimulus increases the response of neurons that represent it.",
      ],
      proofs: [
        "**Dichotic listening (Cherry, $1953$).** Participants wore headphones with a different message in each ear and **shadowed** (repeated aloud) one. They could report almost nothing about the meaning of the other ear, but noticed physical changes such as a switch from a male to a female voice. This supports early selection based on physical features.",
        "**Breakthrough of the name.** Moray ($1959$) found that about a third of participants noticed their own name in the unattended ear. Treisman showed that when the two messages were swapped mid-sentence, people sometimes followed the meaning into the wrong ear. These results show that unattended information is not completely blocked, which supports attenuation over strict filtering.",
        "**The invisible gorilla ($1999$).** Simons and Chabris had observers count basketball passes among players in white shirts while players in black shirts also passed. A person in a gorilla suit walked through the middle for about nine seconds. Roughly half of the observers failed to notice the gorilla. The ones who counted the white team were less likely to notice the black gorilla than expected, so awareness depends on what is attended.",
        "**Load theory test.** Lavie and Tsal showed that distractors interfere more with a target task under low perceptual load (few items to search) than high load (many items, hard discrimination). This reverses the intuition that more complex displays should be more distracting and fits the view that capacity left over is used automatically.",
        "**Change blindness.** In flicker and real-world experiments (such as Simons and Levin, $1998$), a stranger asking for directions was swapped for a different person during a brief interruption. About half of participants did not notice the swap. Large changes can go undetected when attention is not on them.",
        "**Cueing (Posner, $1980$).** A cue points to a location, and the target then appears there (valid) or elsewhere (invalid). Responses are faster on valid trials and slower on invalid trials, showing that attention improves processing at the attended place and takes time to shift.",
      ],
      example: [
        "At a party you follow one conversation but hear your name across the room: breakthrough of an important unattended message, as attenuation predicts.",
        "A driver looking at a phone misses a pedestrian in plain view: inattentional blindness.",
        "A fluent reader asked to name the ink color of color words is slowed by automatic reading: the Stroop effect.",
      ],
      mistakes: [
        "Concluding that unattended information is never processed. It is processed to some extent, and sometimes to the level of meaning.",
        "Believing that people who miss the gorilla are careless. The result is typical and shows how attention works.",
        "Treating multitasking as free. Switching between demanding tasks carries a cost in speed and accuracy.",
      ],
      formulas: [
        "Broadbent: filter on physical features, then meaning",
        "Treisman: attenuation, not blocking",
        "load theory: high perceptual load $\\to$ less distractor processing",
        "Posner: valid cue $\\to$ faster responses than invalid",
        "Stroop: automatic reading interferes with color naming",
      ],
      deep: {
        intro: [
          "**Attention and eye movements.** The eyes usually follow attention, but covert attention can move without them.",
          "**Individual differences.** People differ in working memory capacity and in how well they control attention, which predicts performance on many tasks.",
          "**Applied settings.** Findings about attention inform the design of cockpits, warnings and interfaces, and driving laws.",
        ],
        key: [
          "**Attentional blink:** after detecting one target in a rapid stream, a second target about $200$ to $500$ ms later is often missed.",
          "**Feature integration (Treisman):** simple features are detected in parallel, but combining features into objects needs attention, so conjunction searches are slower with more items.",
          "**Alerting, orienting and executive control** are three networks that Posner and colleagues distinguish.",
        ],
        example: [
          "**Attentional blink.** Spotting a letter in a stream of digits and then missing a second letter that appears shortly after.",
          "**Feature search.** A red dot among green dots pops out quickly regardless of how many dots there are. A red vertical bar among red horizontal and green vertical bars takes longer as items increase.",
          "**Executive control.** Ignoring a flanking distractor that points in the opposite direction while judging the central arrow.",
        ],
        mistakes: [
          "Assuming that attention works like a single resource for all tasks. Tasks that use different processes interfere less.",
          "Treating pop-out and conjunction search as the same.",
          "Using the gorilla result to claim that attention is poor in general.",
        ],
        formulas: [
          "feature search: flat; conjunction search: slope increases with items",
          "attentional blink: about $200$-$500$ ms",
          "three networks: alerting, orienting, executive",
        ],
      },
      quiz: [
        mc("Basics", "Selective attention is", "choosing some information for deeper processing", ["remembering everything", "forgetting", "sleeping"], "Out of a larger input."),
        mc("Basics", "In dichotic listening, participants usually could report", "physical features of the unattended message but not its meaning", ["its full meaning", "nothing at all, including voice changes", "only its first word"], "Cherry, $1953$."),
        mc("Key ideas", "Broadbent's filter model says selection is based on", "physical features, before meaning is analyzed", ["meaning only", "memory", "emotion only"], "Early selection."),
        mc("Key ideas", "Treisman's attenuation model says unattended input is", "turned down, not blocked", ["blocked completely", "fully processed", "stored forever"], "Important words can break through."),
        mc("Worked examples", "Hearing your own name from across the room is evidence for", "breakthrough of unattended meaning", ["perfect filtering", "change blindness", "automatic reading only"], "Moray, $1959$."),
        mc("Worked examples", "In the invisible gorilla study, roughly what share missed the gorilla?", "about half", ["almost nobody", "almost everybody", "exactly none"], "While counting passes."),
        mc("Worked examples", "A driver on a phone misses a pedestrian in plain view. This is", "inattentional blindness", ["the Stroop effect", "the attentional blink", "priming"], "Unexpected objects go unnoticed.", true),
        mc("Theory and evidence", "In Posner's cueing task, responses to targets at cued locations are", "faster", ["slower", "unchanged", "impossible"], "Valid cues help."),
        mc("Theory and evidence", "Load theory predicts distractors are processed most when perceptual load is", "low", ["high", "zero", "negative"], "Leftover capacity is used automatically."),
        mc("Theory and evidence", "In the stranger-swap experiment, about half of participants", "did not notice the person had changed", ["noticed immediately", "refused to take part", "remembered the stranger's name"], "Change blindness.", true),
        mc("Common mistakes", "Unattended information is", "processed to some extent, not totally ignored", ["never processed", "always fully processed", "always remembered"], "Evidence shows breakthrough."),
        mc("Common mistakes", "Multitasking on two demanding tasks is", "usually fast switching with a cost", ["free", "always better", "impossible to measure"], "Capacity is limited."),
        mc("Common mistakes", "People who miss the gorilla are", "typical, not careless", ["unusually careless", "visually impaired", "always older"], "It shows how attention works.", true),
        mc("Quick reference", "The Stroop effect arises because reading is", "automatic", ["slow", "impossible", "unconscious only"], "It interferes with color naming."),
        mc("Quick reference", "Conjunction search, compared with feature search, is", "slower as items increase", ["equally fast", "faster", "impossible"], "Feature integration theory."),
      ],
    },
    {
      id: "perception-gestalt-signal-detection",
      subject: "Psychology",
      stage: "Undergraduate",
      title: "Perceptual Organization: Gestalt Principles, Top-Down Processing and Signal Detection",
      keywords: ["perceptual organization", "gestalt principles", "figure ground", "bottom-up and top-down perception", "predictive coding", "perceptual constancy", "signal detection theory", "d prime", "mcgurk effect", "ecological perception", "gibson affordances", "muller lyer illusion", "marr levels"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Perception** is the process of organizing and interpreting sensory input to produce a stable, meaningful experience of the world. The same retinal image could come from many possible scenes, so the brain must make inferences.",
        "Two broad kinds of processing work together: **bottom-up** (driven by the stimulus and its features) and **top-down** (driven by knowledge, expectations and context).",
        "Theories differ on how much the stimulus alone provides. **Gestalt psychologists** emphasized built-in organizing principles, **Gibson** emphasized rich information in the environment, and **modern Bayesian and predictive-coding** accounts treat perception as inference that combines prior expectations with sensory evidence.",
      ],
      key: [
        "**Gestalt principles:** the whole is perceived as more than the sum of its parts. Elements are grouped by **proximity**, **similarity**, **closure**, **good continuation** and **common fate**, and scenes are split into **figure** and **ground**.",
        "**Perceptual constancy:** an object's perceived size, shape, brightness and color stay stable despite changes in the retinal image.",
        "**Top-down effects:** context changes perception. The same ambiguous shape is read as a letter or a number depending on its surroundings.",
        "**Multisensory integration:** vision, hearing and other senses are combined. In the **McGurk effect**, the sound /ba/ paired with a mouth articulating /ga/ is heard as /da/.",
        "**Signal detection theory:** detecting a faint stimulus depends on both **sensitivity** ($d'$) and the observer's **response criterion**, which can be shifted by expectations and payoffs.",
      ],
      theory: [
        "**Marr's levels.** Understanding vision needs three levels: the **computational** (what problem is solved), the **algorithmic** (what representations and procedures) and the **implementational** (how neurons realize them).",
        "**Perception as inference.** A retinal image is ambiguous, so the brain selects the most probable interpretation. In Bayesian terms, the posterior is proportional to the likelihood times the prior: $P(\\text{scene}\\mid\\text{image})\\propto P(\\text{image}\\mid\\text{scene})P(\\text{scene})$.",
        "**Direct perception.** Gibson argued that the optic array already specifies useful properties, such as the flow of the visual field when you move, and that organisms perceive **affordances** (what the environment offers for action) without elaborate inference.",
        "**Illusions as evidence.** Illusions reveal the assumptions built into perception. In the Müller-Lyer illusion, lines with outward fins look longer, often explained by depth cues from corners.",
      ],
      proofs: [
        "**Signal detection model.** Suppose noise alone produces an internal response distributed as a normal curve, and signal plus noise shifts that curve upward by $d'$ standard deviations. The observer says \"yes\" when the response exceeds a criterion. Then hit rate $H=P(\\text{yes}\\mid\\text{signal})$ and false-alarm rate $F=P(\\text{yes}\\mid\\text{noise})$ give $d'=z(H)-z(F)$, where $z$ is the inverse of the standard normal distribution function.",
        "**Worked $d'$.** If $H=0.84$ and $F=0.16$, then $z(0.84)\\approx0.99$ and $z(0.16)\\approx-0.99$, so $d'\\approx2.0$. If the observer becomes more cautious and $H=0.69$, $F=0.07$, then $d'=0.50-(-1.48)\\approx2.0$ again, so sensitivity is unchanged and only the criterion moved.",
        "**Gestalt grouping.** Wertheimer ($1923$) presented rows of dots and showed that people spontaneously see groups based on proximity and similarity, even though the physical array is a uniform set of elements. Such demonstrations led to the idea that grouping is automatic and early.",
        "**McGurk effect ($1976$).** McGurk and MacDonald showed adults a video of a person saying /ga/ while the audio played /ba/. Most reported hearing /da/, a fusion. Closing the eyes restored /ba/. This shows that vision shapes what is heard, so speech perception integrates senses.",
        "**Context and expectation.** In the classic study by Biederman and others, objects placed in an inappropriate scene (a fire hydrant on a desk) were identified more slowly and less accurately than objects in appropriate scenes. This shows that top-down knowledge about scenes aids recognition.",
        "**Constancy.** Observers asked to judge an object's size at several distances do so with a high degree of accuracy when depth cues are available, and the judgments move toward retinal size when cues are removed (such as by looking through a reduction tube). This shows that size constancy uses distance information.",
      ],
      example: [
        "A pattern of dots in rows that is seen as columns when the columns are closer together: grouping by proximity.",
        "A radiologist who expects a tumor is more likely to report a faint shadow: a criterion shift in signal detection, not necessarily a change in sensitivity.",
        "Watching a dubbed film where the lips do not match the sound and finding the speech harder to understand: multisensory integration.",
      ],
      mistakes: [
        "Treating perception as a passive recording of the world. It is an active interpretation.",
        "Confusing sensitivity with bias in signal detection. A change in hit rate alone does not mean better perception.",
        "Assuming that illusions mean perception is broken. They are by-products of rules that work well in most scenes.",
      ],
      formulas: [
        "$d'=z(H)-z(F)$",
        "posterior $\\propto$ likelihood $\\times$ prior",
        "Gestalt: proximity, similarity, closure, continuity, common fate",
        "McGurk: audio /ba/ $+$ lips /ga/ $\\to$ heard /da/",
        "bottom-up (stimulus) $+$ top-down (knowledge)",
      ],
      deep: {
        intro: [
          "**Neural code.** Visual cortex is organized in hierarchies from simple edge detectors to complex object detectors, with strong feedback connections that carry expectations.",
          "**Perceptual learning.** Practice improves detection and discrimination, with changes in early sensory areas.",
          "**Perception and action.** Vision serves action, and the ventral (what) and dorsal (where and how) pathways support different tasks.",
        ],
        key: [
          "**Predictive coding:** higher levels send predictions down, and lower levels send up only the prediction error.",
          "**Receiver operating characteristic (ROC):** plotting hit rate against false-alarm rate as the criterion varies gives a curve whose area measures sensitivity.",
          "**Binocular rivalry:** when each eye sees a different image, perception alternates between them.",
        ],
        example: [
          "**Predictive coding.** A familiar face in an expected place needs little processing, while a surprise creates a large error signal.",
          "**ROC.** A very cautious and a very liberal observer lie on the same curve if they have the same sensitivity.",
          "**Rivalry.** A face to one eye and a house to the other alternates in awareness every few seconds.",
        ],
        mistakes: [
          "Reading a single hit rate without the false-alarm rate.",
          "Treating the ventral and dorsal pathways as independent.",
          "Assuming that constancy means the retinal image does not change.",
        ],
        formulas: [
          "ROC area measures sensitivity",
          "prediction error $=$ input $-$ prediction",
          "ventral: what; dorsal: where and how",
        ],
      },
      quiz: [
        mc("Basics", "Bottom-up processing is driven by", "the stimulus and its features", ["expectations only", "memory only", "emotion only"], "The input itself."),
        mc("Basics", "Perceptual constancy means that an object's perceived properties", "stay stable despite changes in the retinal image", ["change with each image", "disappear", "depend on color only"], "For example size."),
        mc("Key ideas", "Dots grouped by their closeness illustrate the Gestalt principle of", "proximity", ["closure", "common fate", "continuity"], "Near elements group together."),
        mc("Key ideas", "In signal detection theory, detecting a faint signal depends on sensitivity and", "the response criterion", ["the stimulus color", "the room", "age only"], "Bias matters."),
        mc("Worked examples", "If $H=0.84$ and $F=0.16$, then $d'$ is about", "$2.0$", ["$0$", "$0.68$", "$4$"], "$z(0.84)-z(0.16)\\approx0.99+0.99$."),
        mc("Worked examples", "In the McGurk effect, audio /ba/ with lips saying /ga/ is usually heard as", "/da/", ["/ba/", "/ga/", "silence"], "A fusion."),
        mc("Worked examples", "A radiologist expecting a tumor reports more faint shadows. This mainly shows a change in", "the criterion", ["sensitivity", "the retina", "visual acuity"], "Not necessarily better detection.", true),
        mc("Theory and evidence", "Marr's three levels are computational, algorithmic and", "implementational", ["emotional", "perceptual", "cultural"], "How neurons realize it."),
        mc("Theory and evidence", "Gibson argued that perception is", "direct, picking up affordances from rich information", ["only inference", "only memory", "unrelated to action"], "The optic array is informative."),
        mc("Theory and evidence", "Objects in inappropriate scenes (a hydrant on a desk) are recognized", "more slowly and less accurately", ["faster", "equally", "never"], "Top-down knowledge aids recognition.", true),
        mc("Common mistakes", "Perception is", "an active interpretation", ["a passive recording", "identical to sensation", "always accurate"], "Inference is needed."),
        mc("Common mistakes", "A higher hit rate alone means better perception", "false: the false-alarm rate matters too", ["true", "true for experts", "true for vision only"], "Bias can raise both."),
        mc("Common mistakes", "Illusions mean perception is broken", "false: they come from rules that usually work", ["true", "true for children", "true for hearing only"], "Reveal built-in assumptions.", true),
        mc("Quick reference", "In predictive coding, lower levels send up", "prediction errors", ["raw copies of all input", "nothing", "memories"], "Higher levels send predictions down."),
        mc("Quick reference", "The ventral visual pathway mainly supports", "recognizing what things are", ["where and how", "hearing", "balance"], "The dorsal pathway handles where and how."),
      ],
    },
    {
      id: "language-thought-acquisition",
      subject: "Psychology",
      stage: "Undergraduate",
      title: "Language and Thought: Acquisition, Critical Periods and Linguistic Relativity",
      keywords: ["language acquisition theories", "linguistic relativity", "sapir whorf hypothesis", "critical period for language", "universal grammar", "statistical learning infants", "berlin and kay color terms", "winawer russian blues", "broca and wernicke", "psycholinguistics", "language and cognition", "poverty of the stimulus"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Language** is a system of arbitrary symbols and rules for combining them, used to express an unlimited number of ideas. Psycholinguistics studies how it is **acquired**, **processed** and how it relates to **thought**.",
        "Three debates run through the field. How much of language is **innate** and how much **learned**? Is there a **critical period** after which language is hard to acquire? Does the language you speak **shape how you think** (**linguistic relativity**)?",
        "Evidence comes from children's development, the study of people who lacked early language, brain damage, cross-language experiments and computational models.",
      ],
      key: [
        "**Nativist view (Chomsky):** children are born with a language-specific capacity (**universal grammar**), since the input is too poor to teach grammar alone (**poverty of the stimulus**).",
        "**Learning-based view:** children use general learning mechanisms, such as **statistical learning**, and rich social interaction to learn language from input.",
        "**Critical (or sensitive) period:** language acquisition is most successful in early life, and ultimate attainment declines with age of first exposure.",
        "**Linguistic relativity (Sapir-Whorf):** the strong form says language **determines** thought, and the weak form says language **influences** it. The strong form is largely rejected, while weak effects are supported.",
        "**Brain areas:** **Broca's** area (left frontal) is linked to speech production and syntax, and **Wernicke's** area (left temporal) to comprehension, though language relies on wide networks.",
      ],
      theory: [
        "**Stages of acquisition.** Infants babble at about $6$ months, say first words at about $12$ months, combine words at about $18$-$24$ months, and master most basic grammar by about age $4$. Children overregularize (\"goed\"), which suggests they learn rules, not only memorize forms.",
        "**Statistical learning.** Infants track how often sounds follow one another, and use dips in these probabilities to find word boundaries in continuous speech.",
        "**Sensitive periods.** Evidence from deaf and immigrant learners suggests that the effect of age is gradual and depends on the aspect of language (accent and grammar are more age-sensitive than vocabulary).",
        "**Relativity, carefully.** Language can bias attention and memory for features that it marks (colors, spatial frames, grammatical gender), especially when thinking itself uses words, but speakers can still think about distinctions their language does not mark.",
      ],
      proofs: [
        "**Statistical learning ($1996$).** Saffran, Aslin and Newport played $8$-month-old infants a continuous stream of nonsense syllables for two minutes. Within words, each syllable predicted the next perfectly, but between words transitions were less predictable. In a test, the infants listened longer to part-words (which spanned a word boundary) than to words, showing that they had detected the statistics and segmented the stream after minutes of exposure.",
        "**Age of arrival ($1989$).** Johnson and Newport tested Chinese and Korean speakers who had lived in the United States for several years on English grammar. Those who arrived between ages $3$ and $7$ scored like native speakers. Among those who arrived later, scores fell steadily as age of arrival increased. This is evidence for a sensitive period for grammar, with a gradual and not sharply abrupt decline.",
        "**Late first-language learning.** Deaf individuals who first learned sign language as teenagers or adults generally reach lower grammatical proficiency than those who learned it in early childhood (Mayberry and others). The case of Genie, a girl isolated until $13$, supports the importance of early input, but her isolation and abuse limit what can be concluded.",
        "**Color terms ($1969$).** Berlin and Kay surveyed $20$ languages and found that basic color terms are added in a fixed order: terms for dark and light first, then red, then green or yellow, then blue, then brown, and finally purple, pink, orange and gray. This points to universal constraints on how languages divide the color space, and it argues against unlimited arbitrariness.",
        "**Russian blues ($2007$).** Winawer and colleagues found that Russian speakers, whose language has separate basic words for light blue (goluboy) and dark blue (siniy), were faster to discriminate two blues that fell on opposite sides of that boundary than on the same side. English speakers showed no such pattern. The effect disappeared when participants repeated digits (verbal interference) but not when they performed a spatial task, which suggests that language helped online in the task.",
        "**Spatial frames.** Speakers of Guugu Yimithirr and some other languages describe positions using compass directions rather than left and right. Levinson and others found that such speakers keep track of cardinal directions more accurately, which supports a weak effect of language habits on spatial thinking.",
      ],
      example: [
        "A toddler says \"I goed to the park\", applying the past-tense rule to an irregular verb: evidence of rule learning.",
        "An adult who learned a second language at $30$ speaks fluently but with an accent and occasional grammar errors: consistent with a gradual age effect.",
        "A Russian speaker quickly telling apart two shades of blue that an English speaker would both call blue: a weak relativity effect.",
      ],
      mistakes: [
        "Concluding from the Eskimo \"snow words\" story that language determines thought. The claim is exaggerated, and the strong version is not supported.",
        "Treating the critical period as a sudden cliff at puberty. The data show a gradual decline, with differences by language component.",
        "Assuming that nativist and learning-based views are completely opposed. Most researchers now allow for both innate biases and learning.",
      ],
      formulas: [
        "stages: babble $\\approx6$ mo, first words $\\approx12$ mo, combinations $\\approx18$-$24$ mo",
        "statistical learning: low transitional probability $\\to$ word boundary",
        "Johnson and Newport: arrival before about $7$ $\\to$ native-like grammar",
        "Berlin and Kay: dark/light $\\to$ red $\\to$ green/yellow $\\to$ blue $\\to$ brown $\\to$ others",
        "strong relativity (rejected) vs weak relativity (supported)",
      ],
      deep: {
        intro: [
          "**Bilingualism.** Learning two languages from early on does not harm development and may improve some forms of executive control, though the size of this advantage is debated.",
          "**Sign languages.** They are full languages with their own grammar, and new ones can emerge, as in Nicaraguan Sign Language.",
          "**Language and the brain.** Damage to different regions produces different aphasias, but imaging shows widely distributed networks.",
        ],
        key: [
          "**Nicaraguan Sign Language:** deaf children brought together in schools in the $1970$s and $1980$s created a new sign language, with later cohorts adding more systematic grammar.",
          "**Aphasia:** Broca's aphasia involves halting, effortful speech with relatively preserved comprehension, and Wernicke's aphasia fluent but meaningless speech with poor comprehension.",
          "**Pragmatics:** understanding language depends on context and the speaker's intent, not only on grammar.",
        ],
        example: [
          "**Emerging language.** Younger signers in a new deaf community regularize grammar that older signers use inconsistently.",
          "**Aphasia.** A patient says \"Walk... dog... park\" with great effort but understands questions well: a Broca-type pattern.",
          "**Pragmatics.** \"Can you pass the salt?\" is usually a request, not a question about ability.",
        ],
        mistakes: [
          "Believing that bilingual children are confused. They reach milestones on a similar schedule.",
          "Assuming that a single brain area contains language.",
          "Reading only literal meaning from conversation.",
        ],
        formulas: [
          "new sign languages show grammar emerging across cohorts",
          "Broca: production affected; Wernicke: comprehension affected",
          "meaning $=$ literal $+$ pragmatic context",
        ],
      },
      quiz: [
        mc("Basics", "The nativist view says children are born with", "a language-specific capacity", ["no abilities", "a full vocabulary", "only a memory"], "Universal grammar."),
        mc("Basics", "Overregularization, such as saying \"goed\", suggests children", "learn rules, not only memorize forms", ["cannot learn", "copy exactly", "are not listening"], "They apply the past-tense rule."),
        mc("Key ideas", "Linguistic relativity's weak form says language", "influences thought", ["determines thought", "has no relation to thought", "is thought"], "The strong form is largely rejected."),
        mc("Key ideas", "A critical period for language means acquisition is", "most successful in early life", ["impossible later", "unaffected by age", "limited to vocabulary"], "A gradual decline."),
        mc("Worked examples", "In Saffran's study, infants listened longer to", "part-words that spanned word boundaries", ["words", "silence", "their mother's voice"], "They had detected the statistics."),
        mc("Worked examples", "In Johnson and Newport's study, learners who arrived before about age $7$", "scored like native speakers on grammar", ["failed completely", "scored lower than later arrivals", "spoke no English"], "Later arrival meant steadily lower scores."),
        mc("Worked examples", "Winawer's Russian blues effect disappeared when participants", "repeated digits (verbal interference)", ["did a spatial task", "closed their eyes", "sat down"], "Suggests language was helping online.", true),
        mc("Theory and evidence", "Berlin and Kay found that basic color terms are added", "in a fixed order across languages", ["randomly", "all at once", "never"], "Dark and light first."),
        mc("Theory and evidence", "Genie's case supports the importance of early input but is limited because", "her isolation and abuse confound the interpretation", ["she learned perfectly", "she never lived", "no records exist"], "Many factors co-occurred."),
        mc("Theory and evidence", "Speakers of languages that use compass directions are often better at", "tracking cardinal directions", ["distinguishing colors", "counting", "speaking quickly"], "A weak relativity effect.", true),
        mc("Common mistakes", "The strong form of linguistic relativity is", "largely rejected", ["fully proven", "the only form", "unrelated to language"], "Weak effects are supported."),
        mc("Common mistakes", "The critical period decline is", "gradual, with differences by language component", ["a sudden cliff", "nonexistent", "only for vocabulary"], "Accent and grammar are more age-sensitive."),
        mc("Common mistakes", "Bilingual children are", "not confused and reach milestones on a similar schedule", ["delayed", "confused", "unable to learn"], "No harm.", true),
        mc("Quick reference", "Broca's area is linked mainly to", "speech production", ["vision", "balance", "memory only"], "Left frontal."),
        mc("Quick reference", "Infants find word boundaries partly by", "tracking sound-sequence probabilities", ["counting syllables", "reading", "guessing"], "Statistical learning."),
      ],
    },
    {
      id: "judgment-decision-prospect-theory",
      subject: "Psychology",
      stage: "Undergraduate",
      title: "Judgment and Decision Making: Heuristics, Biases and Prospect Theory",
      keywords: ["judgment and decision making", "heuristics and biases", "availability heuristic", "representativeness heuristic", "anchoring and adjustment", "prospect theory", "loss aversion", "framing effect", "conjunction fallacy", "linda problem", "kahneman and tversky", "system 1 and system 2", "fast and frugal heuristics", "asian disease problem"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Judgment** is estimating how likely or how large something is. **Decision making** is choosing among options. Both usually happen with limited time, information and mental effort.",
        "Daniel Kahneman and Amos Tversky showed that people rely on **heuristics**, mental shortcuts that are often useful but lead to systematic **biases**. Their work also produced **prospect theory**, a descriptive model of how people evaluate gains and losses.",
        "The contrast with classical economics is that people are not perfectly rational maximizers of expected utility. They are **predictably** irrational in ways that can be studied.",
      ],
      key: [
        "**Availability:** judging likelihood by how easily examples come to mind, which makes vivid or recent events seem more frequent.",
        "**Representativeness:** judging probability by similarity to a prototype, which can ignore **base rates** and lead to the **conjunction fallacy**.",
        "**Anchoring and adjustment:** estimates are pulled toward an initial number, even an irrelevant one, because adjustment from it is usually insufficient.",
        "**Prospect theory:** outcomes are judged as **gains or losses relative to a reference point**. The value curve is steeper for losses (**loss aversion**) and has diminishing sensitivity.",
        "**Framing:** logically equivalent descriptions can lead to different choices, such as describing outcomes as lives saved or lives lost.",
      ],
      theory: [
        "**Two systems.** **System 1** is fast, automatic and intuitive, while **System 2** is slow, effortful and deliberate. Heuristic errors often occur when System 1 answers and System 2 does not check.",
        "**Expected value versus prospect theory.** The expected value of a gamble is the sum of outcomes times probabilities. People deviate: they are risk-averse for gains and risk-seeking for losses, and they overweight small probabilities.",
        "**The value function.** A common form is $v(x)=x^{\\alpha}$ for gains and $v(x)=-\\lambda(-x)^{\\beta}$ for losses, with estimates around $\\alpha\\approx\\beta\\approx0.88$ and loss aversion $\\lambda\\approx2.25$.",
        "**Ecological rationality.** Gerd Gigerenzer argues that simple heuristics, such as \"take the best\", can perform well in real environments, so the errors seen in the laboratory partly reflect unnatural tasks.",
      ],
      proofs: [
        "**The conjunction fallacy ($1983$).** Tversky and Kahneman described Linda, a $31$-year-old, outspoken, bright philosophy major concerned with social justice. About $85\\%$ of participants judged \"bank teller and active in the feminist movement\" as more probable than \"bank teller\". This is impossible, because the probability of a conjunction cannot exceed that of either part: $P(A\\cap B)\\le P(A)$. Representativeness replaced probability.",
        "**Anchoring ($1974$).** A wheel of fortune was rigged to stop at $10$ or $65$, and participants then estimated the percentage of African countries in the United Nations. Median estimates were about $25\\%$ after the anchor $10$ and about $45\\%$ after the anchor $65$, even though the number was obviously random.",
        "**The Asian disease problem ($1981$).** Participants imagined an outbreak expected to kill $600$ people. When treatments were framed as lives saved (certain saving of $200$ versus a $\\frac13$ chance of saving all $600$), about $72\\%$ chose the certain option. When framed as deaths (certain death of $400$ versus a $\\frac13$ chance that nobody dies), about $78\\%$ chose the risky option, so only about $22\\%$ chose the certain one. The expected outcomes were identical in both frames.",
        "**Loss aversion in a gamble.** With $\\lambda\\approx2.25$, a gamble that gives a $50\\%$ chance of winning $x$ and a $50\\%$ chance of losing $y$ is valued at about $0.5x^{0.88}-0.5(2.25)\\,y^{0.88}$. It is positive only if $x>2.25^{1/0.88}\\,y\\approx2.5y$, so people typically need to win more than about twice what they might lose.",
        "**Availability ($1973$).** Participants judged whether more English words begin with $k$ or have $k$ as the third letter. Most chose the first position, although the third position is about twice as common, because words starting with a letter are easier to recall.",
        "**Base-rate neglect.** If a disease affects $1\\%$ of people and a test has $90\\%$ sensitivity and $9\\%$ false-positive rate, then by Bayes' rule $P(\\text{disease}\\mid\\text{positive})=\\frac{0.01\\cdot0.9}{0.01\\cdot0.9+0.99\\cdot0.09}\\approx0.092$, about $9\\%$. Many people, including physicians, estimate far higher by focusing on the test's accuracy and ignoring the base rate.",
      ],
      example: [
        "After seeing news of a plane crash, a person overestimates the danger of flying: availability.",
        "A shopper told an item is \"was 100, now 60\" feels they have a bargain because the original price anchors the judgment.",
        "A doctor says \"90% survive the operation\" and a patient agrees, but refuses when told \"10% die\": framing.",
      ],
      mistakes: [
        "Concluding that people are simply irrational. Heuristics are often accurate, and the biases are specific and predictable.",
        "Ignoring the base rate when interpreting a test result or a description.",
        "Assuming that experts are immune. Training helps in some domains but experts show many of the same biases.",
      ],
      formulas: [
        "$P(A\\cap B)\\le P(A)$",
        "$v(x)=x^{0.88}$ (gains), $v(x)=-2.25(-x)^{0.88}$ (losses)",
        "Bayes: $P(D\\mid +)=\\dfrac{P(+\\mid D)P(D)}{P(+)}$",
        "anchoring: estimates move toward the anchor",
        "framing: same outcomes, different descriptions $\\to$ different choices",
      ],
      deep: {
        intro: [
          "**Nudges.** Choice architecture, such as default options, uses these findings to improve decisions without restricting choices.",
          "**Affect.** Emotion guides risk perception, and the **affect heuristic** uses feelings about something as a cue for its risk and benefit.",
          "**Debiasing.** Considering the opposite, using statistics, and slowing down can reduce some biases.",
        ],
        key: [
          "**Endowment effect:** people value something more once they own it, consistent with loss aversion.",
          "**Sunk cost:** continuing an investment because of what has already been spent, which should not matter for future-oriented choices.",
          "**Overconfidence:** people's confidence exceeds their accuracy, especially for hard questions.",
        ],
        example: [
          "**Default.** Organ donation rates are far higher in countries where consent is the default than where it requires opting in.",
          "**Endowment.** Mug owners ask for about twice as much to sell as buyers will pay.",
          "**Sunk cost.** Watching a bad film to the end because the ticket was expensive.",
        ],
        mistakes: [
          "Treating defaults as trivial.",
          "Counting sunk costs when deciding what to do next.",
          "Assuming high confidence guarantees accuracy.",
        ],
        formulas: [
          "default effect: opt-out $\\gg$ opt-in participation",
          "endowment: selling price $\\approx2\\times$ buying price (typical)",
          "overconfidence: confidence $>$ accuracy",
        ],
      },
      quiz: [
        mc("Basics", "The availability heuristic judges likelihood by", "how easily examples come to mind", ["exact statistics", "random guessing", "the size of the sample"], "Vivid events seem frequent."),
        mc("Basics", "Anchoring means estimates are pulled toward", "an initial number", ["the average", "zero", "the truth"], "Even an irrelevant one."),
        mc("Key ideas", "In prospect theory, losses", "loom larger than equal gains", ["matter less than gains", "are ignored", "are the same as gains"], "Loss aversion."),
        mc("Key ideas", "Framing effects show that equivalent descriptions can", "lead to different choices", ["never matter", "change the facts", "prevent decisions"], "Lives saved vs lives lost."),
        mc("Worked examples", "In the Linda problem, about $85\\%$ judged \"bank teller and feminist\" as", "more probable than \"bank teller\"", ["less probable than bank teller", "equally probable", "impossible"], "This violates $P(A\\cap B)\\le P(A)$."),
        mc("Worked examples", "In the Asian disease problem, the gain frame produced about $72\\%$ choosing", "the certain option", ["the risky option", "neither", "both"], "The loss frame reversed preferences."),
        mc("Worked examples", "A disease affects $1\\%$ of people, and a test has $90\\%$ sensitivity and $9\\%$ false positives. A positive result means about", "$9\\%$ chance of disease", ["$90\\%$", "$50\\%$", "$99\\%$"], "Bayes' rule with the base rate.", true),
        mc("Theory and evidence", "In the wheel-of-fortune study, estimates after the anchor $65$ were", "higher than after the anchor $10$", ["lower", "identical", "random"], "About $45\\%$ versus about $25\\%$."),
        mc("Theory and evidence", "Gigerenzer argues that simple heuristics", "can be accurate in natural environments", ["are always wrong", "are never used", "cannot be studied"], "Ecological rationality."),
        mc("Theory and evidence", "With $\\lambda\\approx2.25$, a $50$-$50$ gamble to win $x$ or lose $y$ is attractive only if $x$ is roughly", "$2.5y$ or more", ["$y/2$", "$y$", "$0$"], "Gains must outweigh weighted losses.", true),
        mc("Common mistakes", "Heuristic errors show that people are", "systematically biased in predictable ways", ["random", "perfectly rational", "unintelligent"], "Heuristics are often useful."),
        mc("Common mistakes", "Base-rate neglect means ignoring", "how common something is in general", ["the test's accuracy", "the sample size only", "the anchor"], "A Bayes error."),
        mc("Common mistakes", "Experts are", "also subject to many of these biases", ["immune", "worse than novices always", "never wrong"], "Training helps in some domains.", true),
        mc("Quick reference", "System 1 is", "fast, automatic and intuitive", ["slow and effortful", "only used by experts", "deliberate"], "System 2 is the deliberate one."),
        mc("Quick reference", "The sunk cost fallacy is", "continuing because of past spending", ["quitting early", "choosing the cheapest", "ignoring price"], "It should not matter for the future."),
      ],
    },
    {
      id: "problem-solving-insight-expertise",
      subject: "Psychology",
      stage: "Undergraduate",
      title: "Problem Solving: Insight, Fixation and Expertise",
      keywords: ["problem solving psychology", "insight problems", "functional fixedness", "duncker candle problem", "means-ends analysis", "problem space", "tower of hanoi", "einstellung effect", "luchins water jar", "chunking in chess", "chase and simon", "expert novice differences", "gestalt insight", "mental set"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Problem solving** is thinking directed at reaching a goal when the way to it is not immediately obvious. Psychologists distinguish **well-defined** problems (clear start, rules and goal, like a chess puzzle) from **ill-defined** ones (like designing a good city).",
        "Two traditions describe it. The **Gestalt** tradition emphasizes **restructuring** and sudden **insight**. The **information-processing** tradition of Newell and Simon describes search through a **problem space** guided by heuristics.",
        "Performance depends heavily on **knowledge**: experts see and remember problems differently from novices, and they rarely search as widely.",
      ],
      key: [
        "**Problem space:** an **initial state**, a **goal state**, and **operators** that move between states. Solving is finding a path.",
        "**Means-ends analysis:** compare the current state with the goal and choose an operator that reduces the difference, creating **subgoals** when needed.",
        "**Insight:** a sudden restructuring of the problem, often after an impasse, that makes the solution obvious.",
        "**Fixation:** past experience can block new solutions. **Functional fixedness** is seeing an object only in its usual use, and the **Einstellung** (mental set) effect is persisting with a familiar method.",
        "**Expertise:** experts store large numbers of **chunks** (meaningful patterns) in long-term memory, so they perceive the structure of a problem rather than its surface.",
      ],
      theory: [
        "**Search and heuristics.** The size of a problem space can grow exponentially, so exhaustive search is impossible. Heuristics such as working backward, using analogies and breaking a problem into subgoals prune the search.",
        "**Insight versus analysis.** Insight solutions are reported as sudden and surprising, and are accompanied by distinct neural activity (such as increased right anterior temporal activity), although many researchers argue that the underlying processes are continuous with ordinary thinking.",
        "**Analogical transfer.** People often fail to apply a known solution to a new problem with different surface features, but succeed when they compare two examples and abstract the shared structure.",
        "**Deliberate practice.** Expertise requires thousands of hours of focused practice with feedback, but how much of the variation it explains is debated.",
      ],
      proofs: [
        "**Tower of Hanoi.** To move $n$ disks from one peg to another, you must first move $n-1$ disks to the spare peg, move the largest disk, then move the $n-1$ disks on top of it. So the minimum number of moves satisfies $T(n)=2T(n-1)+1$ with $T(1)=1$, which gives $T(n)=2^{n}-1$. For $n=3$ this is $7$ moves, and for $n=6$ it is $63$. The doubling shows why search without subgoals quickly becomes unmanageable.",
        "**Kohler's chimpanzees ($1917$).** The chimpanzee Sultan failed to reach a banana with either of two short sticks, and after a period of apparent inactivity fitted them together into a longer one and used it. Kohler took this as evidence of insight through restructuring, not trial and error. Later critics note that Sultan had earlier experience playing with sticks.",
        "**The candle problem ($1945$).** Duncker asked participants to fix a candle to a wall so that it could burn without dripping on the table, with a box of tacks and matches. The solution is to tack the box to the wall as a platform. Few found it when the tacks were in the box, because the box was seen only as a container. Glucksberg ($1964$) found that when the tacks were outside the box, many more solved it quickly, showing functional fixedness.",
        "**The water jar problems ($1942$).** Luchins gave participants a series of problems about measuring a quantity with three jars. After several problems that all needed the same three-step method, most kept using it even on problems with a simpler one-step solution, and some failed a problem that was solvable only with the simple method. This is the Einstellung effect.",
        "**Chess expertise ($1973$).** Chase and Simon showed chess positions for five seconds. Masters recalled positions from real games far better than novices, but when the pieces were placed randomly, masters were no better than novices. Masters were not simply smarter: they relied on thousands of stored patterns, which only help when the position makes sense.",
        "**Analogical transfer (Gick and Holyoak, $1980$).** After reading a story about a general who split his army to attack a fortress, only about $20\\%$ of participants used the idea to solve Duncker's radiation problem, but about $90\\%$ did so after being told that the story was relevant, and comparing two analogous stories increased spontaneous transfer. Noticing the shared structure is the hard part.",
      ],
      example: [
        "A student stuck on a geometry proof suddenly sees that adding one auxiliary line makes it simple: insight after restructuring.",
        "Someone trying to open a paint can looks for a screwdriver and overlooks the coin in their pocket: functional fixedness.",
        "An experienced doctor identifies a rash at a glance, because she has stored many examples: chunking.",
      ],
      mistakes: [
        "Treating insight as magic. It follows preparation and an impasse, and depends on relevant knowledge.",
        "Assuming that experts simply think faster or search more. They search less and recognize more.",
        "Expecting a solution to transfer automatically to a new problem with different surface features.",
      ],
      formulas: [
        "Tower of Hanoi: $T(n)=2T(n-1)+1=2^{n}-1$",
        "problem space: initial state, goal state, operators",
        "means-ends analysis: reduce the difference to the goal",
        "expert recall of random positions $\\approx$ novice recall",
        "analogical transfer needs structural comparison",
      ],
      deep: {
        intro: [
          "**Incubation.** Taking a break from a stuck problem sometimes helps, possibly because inappropriate approaches fade.",
          "**Creativity.** Divergent thinking (generating many ideas) and convergent thinking (finding the one right answer) work together.",
          "**Computers and problem solving.** Newell and Simon's programs were among the first to model human problem solving, and modern systems solve many puzzles by search combined with learned heuristics.",
        ],
        key: [
          "**Incubation effect:** a modest benefit is found in some experiments when a break includes undemanding tasks.",
          "**Remote Associates Test:** find a word linking three words, such as \"cottage, swiss, cake\" (cheese), used to study insight-like problem solving.",
          "**Working backward:** starting from the goal is powerful for problems like proving a theorem or planning a route.",
        ],
        example: [
          "**Incubation.** Stepping away from a puzzle and returning with a new idea after a walk.",
          "**RAT.** \"Cottage, swiss, cake\" is solved by seeing that each pairs with cheese.",
          "**Backward.** To arrive at a meeting at nine, work back from travel time to leaving time.",
        ],
        mistakes: [
          "Expecting incubation to solve every problem.",
          "Treating a single solution path as the only one.",
          "Using forward search on problems whose goal is much more constrained than the start.",
        ],
        formulas: [
          "incubation: small benefit, task-dependent",
          "RAT: find the linking word",
          "work backward from the goal when it is more constrained",
        ],
      },
      quiz: [
        mc("Basics", "A problem space consists of an initial state, a goal state and", "operators", ["emotions", "chunks", "anchors"], "The moves between states."),
        mc("Basics", "Functional fixedness is", "seeing an object only in its usual use", ["fear of tools", "creative thinking", "forgetting"], "Duncker's candle problem."),
        mc("Key ideas", "Means-ends analysis chooses operators that", "reduce the difference between current state and goal", ["increase the difference", "avoid subgoals", "pick at random"], "Newell and Simon."),
        mc("Key ideas", "Insight is typically a", "sudden restructuring of the problem", ["slow memorization", "random guess", "habit"], "Often after an impasse."),
        mc("Worked examples", "The minimum number of moves for the Tower of Hanoi with $4$ disks is", "$15$", ["$8$", "$16$", "$31$"], "$2^4-1$."),
        mc("Worked examples", "In the candle problem, solutions were more common when the tacks were", "outside the box", ["inside the box", "missing", "colored"], "The box was then seen as a possible platform."),
        mc("Worked examples", "After several jar problems with the same method, people kept using it even when a simpler one worked. This is the", "Einstellung effect", ["testing effect", "halo effect", "anchoring"], "A mental set.", true),
        mc("Theory and evidence", "In Chase and Simon's study, masters were no better than novices at recalling", "randomly arranged pieces", ["real game positions", "all positions", "none"], "Expertise depends on stored patterns."),
        mc("Theory and evidence", "In Gick and Holyoak's experiments, spontaneous transfer from an analogous story was", "rare unless participants were hinted or compared stories", ["common", "perfect", "unrelated to hints"], "Noticing structure is hard."),
        mc("Theory and evidence", "Kohler's chimpanzee study is criticized because", "the animal had prior experience with sticks", ["it used no sticks", "it was too short", "it was a computer simulation"], "So insight is not certain.", true),
        mc("Common mistakes", "Experts solve problems mainly by", "recognizing patterns, not searching more", ["searching more", "thinking faster only", "guessing"], "Chunking."),
        mc("Common mistakes", "Insight is", "preceded by preparation and relevant knowledge", ["magic", "unrelated to knowledge", "impossible to study"], "It follows an impasse."),
        mc("Common mistakes", "A solution learned in one problem transfers to a new one with different surface features", "not automatically", ["always", "never", "only for experts"], "Structure must be noticed.", true),
        mc("Quick reference", "The Tower of Hanoi recurrence is", "$T(n)=2T(n-1)+1$", ["$T(n)=T(n-1)+1$", "$T(n)=n^2$", "$T(n)=n$"], "Gives $2^n-1$."),
        mc("Quick reference", "A chunk is", "a meaningful pattern stored in memory", ["a single letter", "a mistake", "a rule"], "Experts have many."),
      ],
    },
    {
      id: "cognitive-development-theory-of-mind",
      subject: "Psychology",
      stage: "Undergraduate",
      title: "Cognitive Development: Vygotsky, Infant Cognition and Theory of Mind",
      keywords: ["cognitive development theories", "vygotsky", "zone of proximal development", "scaffolding", "violation of expectation", "object permanence infants", "core knowledge", "theory of mind", "false belief task", "sally anne test", "baron-cohen", "information processing development", "sociocultural theory"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Cognitive development** is how thinking, knowing and reasoning change from infancy to adulthood. Piaget's stage theory remains a starting point, but later research has revised it substantially.",
        "Three developments reshaped the field: **Vygotsky's** view that thinking develops through **social interaction**, studies of **infants** that reveal early knowledge about objects and numbers, and research on **theory of mind**, the understanding that others have beliefs and desires of their own.",
        "The current picture is that children begin with **early, limited knowledge** in some areas and build more flexible understanding through experience, culture and maturation.",
      ],
      key: [
        "**Vygotsky:** higher mental functions arise from social interaction and are internalized. Language and culture provide **tools of thought**.",
        "**Zone of proximal development (ZPD):** the gap between what a child can do alone and what they can do with guidance. Instruction is most effective inside it.",
        "**Scaffolding:** temporary support from a more skilled partner that is gradually withdrawn as the child gains skill.",
        "**Infant cognition:** infants show surprise at physically impossible events, suggesting early expectations about objects, such as that they continue to exist and cannot pass through one another.",
        "**Theory of mind:** the ability to attribute mental states to others, tested by **false belief** tasks, typically passed at about ages $4$ to $5$.",
      ],
      theory: [
        "**Revisions to Piaget.** Piaget underestimated young children because his tasks demanded verbal and motor skills. Simplified tasks show earlier competence, but children still change in how reliably they apply understanding across contexts.",
        "**Core knowledge.** Some researchers propose that infants have innate systems for representing objects, number, agents and space. Others argue that the same findings can be explained by perceptual preferences and rapid learning.",
        "**Information processing.** Cognitive improvements track growth in **working memory**, processing speed, attention control and strategy use.",
        "**Culture.** Learning how to think and remember is shaped by cultural tools and practices, such as writing, counting systems and schooling.",
      ],
      proofs: [
        "**Violation of expectation ($1985$).** Baillargeon showed $5$-month-old infants a screen rotating up and down. Then a box was placed behind its path. In the possible event the screen stopped at the box, and in the impossible event it appeared to pass through the space the box occupied. Infants looked longer at the impossible event. Since looking time is a measure of surprise, this suggests that infants expect hidden objects to continue to exist and to block movement, much earlier than Piaget thought.",
        "**False belief ($1983$).** In the Sally-Anne task, Sally puts a marble in her basket and leaves. Anne moves it to her box. Children are asked where Sally will look. Wimmer and Perner found that most $3$-year-olds say \"the box\", where the marble actually is, while most $5$-year-olds correctly say \"the basket\", reflecting Sally's false belief.",
        "**Theory of mind and autism ($1985$).** Baron-Cohen, Leslie and Frith found that about $85\\%$ of typically developing children and about $85\\%$ of children with Down syndrome passed the Sally-Anne test, compared with about $20\\%$ of autistic children of similar or higher mental age. The result suggests that difficulty with theory of mind is not explained by general intellectual disability, though later work shows variation and the role of language.",
        "**Scaffolding experiment (Wood, Bruner and Ross, $1976$).** Tutors helped children aged $3$ to $5$ build a block pyramid. Effective tutors adjusted help to the child's needs, giving more guidance after failures and less after successes. Children tutored this way learned the task more fully than those who were just shown or left alone.",
        "**Number in infancy ($1992$).** Wynn showed $5$-month-olds a doll, then screened it and added a second doll. When the screen was lifted, infants looked longer at an impossible outcome of one doll than at the possible outcome of two. This was interpreted as early arithmetic, but critics suggested that infants may track object locations without numerical concepts.",
        "**Conservation, revisited.** In Piaget's task, children are asked whether the amount of liquid changes when it is poured into a taller glass. McGarrigle and Donaldson ($1974$) found that more $4$-$6$-year-olds conserved when a toy \"naughty teddy\" messed up the arrangement accidentally than when the experimenter did it deliberately, suggesting that the second question implied the answer had changed.",
      ],
      example: [
        "A parent steadies a bicycle and gradually lets go as a child gains balance: scaffolding within the ZPD.",
        "A $3$-year-old watching a puppet searching in the wrong place says it will look in the new location, failing a false belief task.",
        "A baby stares longer when a toy seems to pass through a solid wall: a violation of expectation.",
      ],
      mistakes: [
        "Concluding that Piaget was wrong about everything. His observations of change in children's reasoning are still foundational, though ages and mechanisms were revised.",
        "Reading infant looking time as proof of adult-like understanding. It shows a difference in attention, and the interpretation is debated.",
        "Treating theory of mind as a single sudden event. It develops over years, with earlier and later components.",
      ],
      formulas: [
        "ZPD $=$ can do with help $-$ can do alone",
        "violation of expectation: longer looking at the impossible event",
        "false belief task: pass at about ages $4$-$5$",
        "Sally-Anne: typical about $85\\%$, Down about $85\\%$, autism about $20\\%$",
        "scaffolding: help adjusted to the child, then withdrawn",
      ],
      deep: {
        intro: [
          "**Executive function.** The ability to plan, inhibit responses and hold information in mind develops through childhood and adolescence.",
          "**Play and pretend.** Pretend play appears around age $2$ and is linked to the development of symbolic thought and perspective-taking.",
          "**Education.** Understanding of ZPD has influenced reciprocal teaching and peer tutoring.",
        ],
        key: [
          "**Joint attention:** sharing attention with another person on an object by about $9$-$12$ months is an early social-cognitive skill.",
          "**Executive function** includes inhibition, working memory and cognitive flexibility.",
          "**Private speech:** children's talk to themselves while solving problems, which Vygotsky saw as the step toward internal thought.",
        ],
        example: [
          "**Joint attention.** A baby follows a parent's pointing to a dog and looks back to share the moment.",
          "**Executive function.** A child holds back from grabbing a treat to earn two later.",
          "**Private speech.** A child mutters \"first the red one\" while stacking blocks.",
        ],
        mistakes: [
          "Treating private speech as meaningless.",
          "Assuming that executive function is a fixed trait.",
          "Ignoring social context when interpreting a child's performance.",
        ],
        formulas: [
          "joint attention at about $9$-$12$ months",
          "executive function: inhibition, working memory, flexibility",
          "private speech $\\to$ inner speech (Vygotsky)",
        ],
      },
      quiz: [
        mc("Basics", "Vygotsky emphasized that thinking develops through", "social interaction", ["isolation", "genes alone", "punishment"], "Internalized later."),
        mc("Basics", "Scaffolding is", "temporary support that is gradually withdrawn", ["punishment", "testing", "permanent help"], "Matched to the child's needs."),
        mc("Key ideas", "The zone of proximal development is the gap between", "what a child can do alone and what they can do with help", ["two ages", "two tests", "two parents"], "Teaching works best there."),
        mc("Key ideas", "A false belief task tests", "theory of mind", ["memory span", "vocabulary", "object permanence"], "Understanding another's belief."),
        mc("Worked examples", "In the Sally-Anne task, most $3$-year-olds say Sally will look", "where the marble really is", ["in her basket", "nowhere", "in both places"], "They fail to attribute a false belief."),
        mc("Worked examples", "In Baillargeon's study, $5$-month-olds looked longer at", "the impossible event", ["the possible event", "neither", "the box only"], "Surprise measured by looking time."),
        mc("Worked examples", "Baron-Cohen and colleagues found about $20\\%$ of autistic children passed the false belief task, compared with about", "$85\\%$ of typically developing children", ["$5\\%$", "$20\\%$", "$100\\%$"], "And about $85\\%$ with Down syndrome.", true),
        mc("Theory and evidence", "In the scaffolding study, effective tutors", "adjusted help to the child's successes and failures", ["gave the same help always", "never helped", "did the task for the child"], "Wood, Bruner and Ross."),
        mc("Theory and evidence", "Critics of infant number studies suggest infants may", "track object locations without numerical concepts", ["understand algebra", "be unable to see", "ignore all objects"], "The interpretation is debated."),
        mc("Theory and evidence", "McGarrigle and Donaldson found that conservation improved when the change was", "accidental, caused by a naughty teddy", ["done slowly", "done by the experimenter on purpose", "never shown"], "The question had implied the answer changed.", true),
        mc("Common mistakes", "Piaget was", "right about change in reasoning but underestimated young children in some tasks", ["wrong about everything", "completely right", "uninterested in children"], "Ages and mechanisms were revised."),
        mc("Common mistakes", "Infant looking time proves", "a difference in attention, with debated interpretation", ["adult-like understanding", "nothing", "language"], "Interpretation varies."),
        mc("Common mistakes", "Theory of mind develops", "over years, with earlier and later components", ["in a single day", "only in adults", "never"], "Passing false belief is one milestone.", true),
        mc("Quick reference", "Joint attention appears at about", "$9$-$12$ months", ["$3$ years", "$7$ years", "$1$ month"], "Sharing attention on an object."),
        mc("Quick reference", "Vygotsky saw private speech as a step toward", "inner speech and thought", ["silence", "reading", "crying"], "Self-directed talk."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const attentionModels = (() => {
    const box = (x, y, w, t, cls) => rect(x, y, w, 36, cls, 8) + text(x + w / 2, y + 23, t, label("fg-t", "middle", 11));
    return FG.svg(
      text(260, 16, "When does selection happen?", label("fg-ta", "middle", 14)) +
      text(14, 48, "Broadbent (early)", label("fg-tb", "start", 11)) + box(130, 30, 74, "senses", "fg-fill-d") + arrow(206, 48, 224, 48, "fg-ink") + box(226, 30, 74, "FILTER", "fg-fill-b") + arrow(302, 48, 320, 48, "fg-ink") + box(322, 30, 90, "meaning", "fg-fill-a") + text(430, 52, "one channel only", label("fg-tm", "start", 10)) +
      text(14, 108, "Treisman", label("fg-tb", "start", 11)) + box(130, 90, 74, "senses", "fg-fill-d") + arrow(206, 108, 224, 108, "fg-ink") + box(226, 90, 74, "ATTENUATE", "fg-fill-b") + arrow(302, 108, 320, 108, "fg-ink") + box(322, 90, 90, "meaning", "fg-fill-a") + text(430, 112, "turned down, not off", label("fg-tm", "start", 10)) +
      text(14, 168, "Late selection", label("fg-tb", "start", 11)) + box(130, 150, 74, "senses", "fg-fill-d") + arrow(206, 168, 224, 168, "fg-ink") + box(226, 150, 74, "meaning", "fg-fill-a") + arrow(302, 168, 320, 168, "fg-ink") + box(322, 150, 90, "SELECT", "fg-fill-b") + text(430, 172, "choose what to act on", label("fg-tm", "start", 10)),
      "Three rows of boxes comparing when selection happens: Broadbent's filter before meaning, Treisman's attenuation before meaning, and late selection after meaning", { w: 560, h: 198 });
  })();
  const gorilla = (() => {
    const c = chart({ x: [0, 3], y: [0, 100], pad: { l: 52, r: 16, t: 28, b: 52 } });
    return c.wrap(c.axes({ ylabel: "observers (%, approximate)", origin: false, yticks: [[25], [50], [75], [100]] }) + c.rect(0.4, 0, 1.2, 50, "fg-fill-a") + c.rect(1.6, 0, 2.4, 50, "fg-fill-b") +
      c.text(0.8, 56, "about half", label("fg-t", "middle", 12)) + c.text(2.0, 56, "about half", label("fg-t", "middle", 12)) + c.text(0.8, -8, "noticed the gorilla", label("fg-tm", "middle", 10)) + c.text(2.0, -8, "did not notice", label("fg-tm", "middle", 10)) + c.text(0.4, 84, "Simons and Chabris (1999), approximate", label("fg-ta", "start", 11)),
      "A bar chart showing that roughly half of observers noticed the gorilla and roughly half did not");
  })();
  FIGURES["attention-selection"] = [
    { section: "Key ideas", caption: "Early, attenuating and late models of selection.", svg: attentionModels },
    { section: "Worked examples", caption: "Roughly half of observers counting passes missed the gorilla (approximate).", svg: gorilla },
  ];

  const gestalt = (() => {
    const dots = (x0, y0, rows) => rows.map(([dx, dy, cls]) => circle(x0 + dx, y0 + dy, 5, cls)).join("");
    const prox = [0, 14, 28, 60, 74, 88].flatMap((dx) => [0, 14, 28].map((dy) => [dx, dy, "fg-fill-a"]));
    const sim = [0, 1, 2, 3, 4, 5].flatMap((i) => [0, 1, 2].map((j) => [i * 16, j * 14, (i + j) % 2 === 0 ? "fg-fill-a" : "fg-fill-b"]));
    return FG.svg(
      text(260, 16, "Gestalt grouping", label("fg-ta", "middle", 14)) +
      dots(40, 56, prox) + text(86, 120, "proximity: two groups", label("fg-t", "middle", 11)) +
      dots(300, 56, sim) + text(342, 120, "similarity: diagonal stripes", label("fg-t", "middle", 11)) +
      path("M60 160 A28 28 0 1 1 100 186", "fg-a") + text(80, 214, "closure: a circle", label("fg-t", "middle", 11)) +
      path("M300 190 C330 150, 360 230, 390 190 S440 150, 470 190", "fg-b") + text(385, 214, "continuity: one smooth curve", label("fg-t", "middle", 11)),
      "Four demonstrations of Gestalt grouping: dots grouped by proximity, dots grouped by similarity into diagonal stripes, a broken circle completed by closure, and a smooth curve seen by continuity", { w: 520, h: 226 });
  })();
  const sdt = (() => {
    const c = chart({ x: [-3.5, 5.5], y: [0, 0.5], pad: { l: 40, r: 16, t: 28, b: 44 } });
    const pdf = (mu) => (x) => Math.exp(-0.5 * (x - mu) ** 2) / Math.sqrt(2 * Math.PI);
    return c.wrap(c.axes({ xlabel: "internal response", origin: false, xticks: [], yticks: [] }) + c.curve(pdf(0), "fg-b", { from: -3.5, to: 3.5 }) + c.curve(pdf(2), "fg-a", { from: -1.5, to: 5.5 }) + c.line(1, 0, 1, 0.45, "fg-grid", true) +
      c.text(-3.4, 0.46, "orange: noise;  blue: signal + noise", label("fg-t", "start", 11)) + c.text(1.1, 0.43, "criterion", label("fg-tm", "start", 10)) + c.text(-3.4, 0.33, "beyond criterion:", label("fg-tm", "start", 10)) + c.text(-3.4, 0.30, "blue area = hits", label("fg-ta", "start", 10)) + c.text(-3.4, 0.27, "orange tail = FAs", label("fg-tb", "start", 10)) + c.text(-3.4, 0.43, "d' = gap between the peaks", label("fg-tm", "start", 10)),
      "Two overlapping bell curves for noise and signal plus noise separated by d prime, with a vertical criterion line; the area of the signal curve beyond the criterion is hits and of the noise curve beyond it is false alarms");
  })();
  FIGURES["perception-gestalt-signal-detection"] = [
    { section: "Key ideas", caption: "Gestalt grouping: proximity, similarity, closure and continuity.", svg: gestalt },
    { section: "Worked examples", caption: "Signal detection: sensitivity (d') is the separation between the curves; the criterion is the observer's cutoff.", svg: sdt },
  ];

  const critical = (() => {
    const c = chart({ x: [0, 40], y: [0, 100], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "age at first exposure (years)", ylabel: "English grammar score (illustrative)", origin: false, xticks: [[0], [7], [15], [25], [40]], yticks: [] }) + c.curve((a) => (a < 7 ? 95 : 95 - 2.1 * (a - 7) * Math.exp(-(a - 7) / 60)), "fg-a", { from: 0, to: 40 }) + c.line(7, 0, 7, 100, "fg-grid", true) +
      c.text(0.5, 18, "native-like if exposed early", label("fg-ta", "start", 11)) + c.text(8, 12, "gradual decline with later exposure", label("fg-tb", "start", 11)) + c.text(0.5, 5, "illustrative pattern (Johnson and Newport, 1989)", label("fg-tm", "start", 10)),
      "An illustrative curve of grammar score against age at first exposure, flat and native-like until about age seven and then declining gradually");
  })();
  const colorTerms = (() => {
    const step = (x, t1, t2, cls) => rect(x, 52, 88, 72, cls, 10) + text(x + 44, 80, t1, label("fg-t", "middle", 11)) + text(x + 44, 98, t2, label("fg-tm", "middle", 10));
    return FG.svg(
      text(260, 18, "Berlin and Kay: basic color terms appear in this order", label("fg-ta", "middle", 14)) +
      step(10, "1", "dark, light", "fg-fill-d") + arrow(100, 88, 112, 88, "fg-ink") + step(114, "2", "red", "fg-fill-b") + arrow(204, 88, 216, 88, "fg-ink") + step(218, "3", "green or yellow", "fg-fill-c") + arrow(308, 88, 320, 88, "fg-ink") + step(322, "4", "blue", "fg-fill-a") + arrow(412, 88, 424, 88, "fg-ink") +
      rect(426, 52, 90, 72, "fg-fill-d", 10) + text(471, 76, "5-6", label("fg-t", "middle", 11)) + text(471, 94, "brown, then", label("fg-tm", "middle", 10)) + text(471, 108, "purple, pink,", label("fg-tm", "middle", 10)) + text(471, 120, "orange, gray", label("fg-tm", "middle", 10)) +
      text(260, 164, "Languages with few color words follow this sequence, hinting at universal constraints.", label("fg-t", "middle", 11)),
      "A sequence of five boxes showing the order in which languages add basic color terms: dark and light, red, green or yellow, blue, then brown and the rest", { w: 530, h: 180 });
  })();
  FIGURES["language-thought-acquisition"] = [
    { section: "Key ideas", caption: "A sensitive period: early exposure leads to native-like grammar, with a gradual decline afterwards (illustrative).", svg: critical },
    { section: "Worked examples", caption: "Languages add basic color terms in a fixed order.", svg: colorTerms },
  ];

  const valueFn = (() => {
    const c = chart({ x: [-10, 10], y: [-25, 10], pad: { l: 52, r: 16, t: 28, b: 40 } });
    const v = (x) => (x >= 0 ? Math.pow(x, 0.88) : -2.25 * Math.pow(-x, 0.88));
    return c.wrap(c.axes({ xlabel: "outcome relative to the reference point (loss  |  gain)", ylabel: "subjective value", origin: true, xticks: [], yticks: [] }) + c.curve(v, "fg-a", { from: -10, to: 10 }) +
      c.text(1, 8, "gains: flatter", label("fg-ta", "start", 11)) + c.text(-9.5, -22, "losses: steeper (about 2.25 times)", label("fg-tb", "start", 11)) + c.text(-9.5, 6, "v(x) = x^0.88 for gains", label("fg-tm", "start", 10)),
      "The prospect theory value function: a curve through the reference point that is concave for gains and steeper and convex for losses, with loss aversion about 2.25");
  })();
  const asian = (() => {
    const c = chart({ x: [0, 5], y: [0, 100], pad: { l: 52, r: 16, t: 28, b: 56 } });
    return c.wrap(c.axes({ ylabel: "% choosing the certain option", origin: false, yticks: [[25], [50], [75], [100]] }) + c.rect(0.5, 0, 2.0, 72, "fg-fill-a") + c.rect(2.8, 0, 4.3, 22, "fg-fill-b") +
      c.text(1.25, 78, "72%", label("fg-t", "middle", 13)) + c.text(3.55, 28, "22%", label("fg-t", "middle", 13)) + c.text(1.25, -9, "framed as lives saved", label("fg-tm", "middle", 10)) + c.text(3.55, -9, "framed as deaths", label("fg-tm", "middle", 10)) + c.text(2.2, 90, "same outcomes, different words", label("fg-ta", "start", 11)),
      "A bar chart from the Asian disease problem: about 72 percent chose the certain option when outcomes were framed as lives saved and about 22 percent when framed as deaths");
  })();
  FIGURES["judgment-decision-prospect-theory"] = [
    { section: "Key ideas", caption: "Prospect theory's value function: losses loom larger than equal gains.", svg: valueFn },
    { section: "Worked examples", caption: "Framing: identical outcomes produced opposite preferences (Tversky and Kahneman, 1981).", svg: asian },
  ];

  const hanoi = (() => {
    const c = chart({ x: [0, 7], y: [0, 70], pad: { l: 52, r: 16, t: 28, b: 44 } });
    let inner = c.axes({ xlabel: "number of disks n", ylabel: "minimum moves", origin: false, xticks: [[1], [2], [3], [4], [5], [6]], yticks: [[20], [40], [60]] });
    [1, 2, 3, 4, 5, 6].forEach((n) => { const m = 2 ** n - 1; inner += c.rect(n - 0.3, 0, n + 0.3, m, "fg-fill-a") + c.text(n, m + 4, String(m), label("fg-t", "middle", 11)); });
    return c.wrap(inner + c.text(0.4, 58, "T(n) = 2^n - 1: doubling makes search explode", label("fg-ta", "start", 11)), "A bar chart of the minimum moves for the Tower of Hanoi: 1, 3, 7, 15, 31 and 63 for one to six disks");
  })();
  const problemSpace = (() => {
    const box = (x, y, w, h, t, d, cls) => rect(x, y, w, h, cls, 10) + text(x + w / 2, y + 24, t, label("fg-t", "middle", 13)) + text(x + w / 2, y + 42, d, label("fg-tm", "middle", 10));
    return FG.svg(
      text(260, 18, "A problem space", label("fg-ta", "middle", 14)) +
      box(14, 60, 110, 56, "Initial state", "where you start", "fg-fill-a") + box(396, 60, 110, 56, "Goal state", "what you want", "fg-fill-c") +
      box(160, 30, 80, 36, "state", "", "fg-fill-d") + box(160, 110, 80, 36, "state", "", "fg-fill-d") + box(282, 30, 80, 36, "state", "", "fg-fill-d") + box(282, 110, 80, 36, "state", "", "fg-fill-d") +
      arrow(126, 80, 158, 52, "fg-ink") + arrow(126, 96, 158, 126, "fg-ink") + arrow(242, 48, 280, 48, "fg-ink") + arrow(242, 128, 280, 128, "fg-ink") + arrow(364, 52, 394, 80, "fg-ink") + arrow(364, 126, 394, 98, "fg-ink") +
      text(260, 176, "Each arrow is an operator (a legal move). Means-ends analysis picks", label("fg-t", "middle", 11)) + text(260, 192, "the move that most reduces the difference from the goal.", label("fg-t", "middle", 11)),
      "A diagram of a problem space with an initial state, intermediate states joined by arrows that represent operators, and a goal state", { w: 520, h: 206 });
  })();
  FIGURES["problem-solving-insight-expertise"] = [
    { section: "Key ideas", caption: "Solving a problem is finding a path from the initial state to the goal through operators.", svg: problemSpace },
    { section: "Worked examples", caption: "Tower of Hanoi: the minimum number of moves doubles (plus one) with each extra disk.", svg: hanoi },
  ];

  const zpd = (() => {
    return FG.svg(
      text(260, 18, "Zone of proximal development", label("fg-ta", "middle", 14)) +
      ellipse(260, 116, 220, 84, "fg-fill-d") + ellipse(260, 116, 150, 58, "fg-fill-b") + ellipse(260, 116, 80, 30, "fg-fill-a") +
      text(260, 120, "can do alone", label("fg-t", "middle", 12)) + text(260, 78, "ZPD: can do with help", label("fg-tb", "middle", 12)) + text(260, 50, "cannot do yet", label("fg-tm", "middle", 12)) +
      text(260, 228, "Teaching is most effective in the middle ring, with scaffolding that is gradually withdrawn.", label("fg-t", "middle", 11)),
      "Three nested ellipses: what a child can do alone in the centre, what they can do with help in the middle ring which is the zone of proximal development, and what they cannot yet do outside", { w: 520, h: 240 });
  })();
  const falseBelief = (() => {
    const c = chart({ x: [0, 5], y: [0, 115], pad: { l: 52, r: 16, t: 28, b: 56 } });
    return c.wrap(c.axes({ ylabel: "children passing false belief (%, approx.)", origin: false, yticks: [[25], [50], [75], [100]] }) + c.rect(0.3, 0, 1.2, 85, "fg-fill-a") + c.rect(1.9, 0, 2.8, 85, "fg-fill-c") + c.rect(3.5, 0, 4.4, 20, "fg-fill-b") +
      c.text(0.75, 91, "≈85%", label("fg-t", "middle", 12)) + c.text(2.35, 91, "≈85%", label("fg-t", "middle", 12)) + c.text(3.95, 26, "≈20%", label("fg-t", "middle", 12)) +
      c.text(0.75, -9, "typical", label("fg-tm", "middle", 10)) + c.text(2.35, -9, "Down syndrome", label("fg-tm", "middle", 10)) + c.text(3.95, -9, "autism", label("fg-tm", "middle", 10)),
      "A bar chart of approximate false belief pass rates: about eighty five percent for typically developing children and for children with Down syndrome, and about twenty percent for autistic children, from Baron-Cohen, Leslie and Frith 1985");
  })();
  FIGURES["cognitive-development-theory-of-mind"] = [
    { section: "Key ideas", caption: "Vygotsky's zone of proximal development.", svg: zpd },
    { section: "Worked examples", caption: "False belief pass rates (Baron-Cohen, Leslie and Frith, 1985; approximate).", svg: falseBelief },
  ];
})();
