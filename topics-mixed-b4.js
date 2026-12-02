// Built-in topics: Piaget's stages, brain structures, citing sources, the Great Depression and
// New Deal, volcanoes, bonds and yields.
(() => {
  const { chart, text, line, arrow, circle, ellipse, rect, poly, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "piaget-stages",
      subject: "Psychology",
      stage: "High school",
      title: "Piaget's Stages of Cognitive Development",
      keywords: ["piaget", "cognitive development", "stages of development", "sensorimotor stage", "preoperational stage", "concrete operational stage", "formal operational stage", "object permanence", "conservation", "egocentrism", "assimilation", "accommodation", "child development", "vygotsky"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Jean Piaget** (Swiss psychologist, $1896$-$1980$) argued that children are not just small adults with less knowledge: they **think differently** at different ages, and they actively build their understanding of the world.",
        "Children organize knowledge into **schemas** (mental frameworks). In **assimilation** they fit new experiences into an existing schema (a child who knows \"dog\" calls a horse a dog). In **accommodation** they change the schema to fit the new experience (learning that a horse is a different animal). The balance between them is **equilibration**.",
        "Piaget proposed **four stages**, each marked by a new way of thinking: sensorimotor, preoperational, concrete operational and formal operational.",
      ],
      key: [
        "**Sensorimotor** (birth to about $2$): infants learn through senses and actions. The milestone is **object permanence**, understanding that objects exist when out of sight.",
        "**Preoperational** ($2$ to $7$): language and pretend play grow, but thinking is **egocentric** (difficulty taking another's view) and children lack **conservation**.",
        "**Concrete operational** ($7$ to $11$): logical thinking about real objects. Children master **conservation**, **reversibility** and **classification**.",
        "**Formal operational** ($11$ and up): abstract, hypothetical and systematic thinking, such as scientific reasoning and \"what if\" problems.",
        "**Conservation** is the understanding that quantity stays the same when only appearance changes (for example, water poured into a taller glass).",
      ],
      theory: [
        "**Constructivism.** Piaget held that children learn by acting on the world, not by being told. They are \"little scientists\", and cognitive conflict (when an expectation fails) drives accommodation.",
        "**Stage theory claims.** Stages come in a fixed order, are universal, and each represents a qualitatively different way of thinking, not just more knowledge.",
        "**Criticisms.** Later research found infants and young children more capable than Piaget thought, development is more gradual and varies across tasks, and culture and teaching matter more than he allowed.",
        "**Vygotsky's alternative.** Lev Vygotsky stressed social interaction. His **zone of proximal development** is the gap between what a child can do alone and what they can do with help, and learning happens in that gap.",
      ],
      proofs: [
        "**Evidence for conservation errors.** In Piaget's liquid task, a child sees equal amounts of water in two identical glasses. The water from one is then poured into a tall, thin glass. Children around $4$-$6$ typically say the tall glass has more, focusing on one feature (height). Children around $7$ or older say the amounts are equal, because they can reason that the water could be poured back (reversibility).",
        "**Evidence for the A-not-B error.** An infant sees a toy hidden at location A several times and finds it. When the toy is then visibly hidden at location B, many infants of about $8$-$12$ months still search at A. Piaget saw this as incomplete object permanence.",
        "**Evidence for egocentrism, and a challenge.** In the three mountains task, young children asked what a doll sees from another position often describe their own view. But Hughes ($1975$) changed the task so that a doll tried to hide from a policeman doll, and about $90\\%$ of children aged $3\\frac12$ to $5$ succeeded. Piaget's task had underestimated children by being unfamiliar and confusing.",
        "**Evidence that infants are more capable.** In Baillargeon's ($1985$) study, $5$-month-old infants watched a screen rotate like a drawbridge. They looked longer when it appeared to pass through a hidden box than when it stopped at the box. Looking longer at an impossible event suggests they expected the hidden box to still be there, earlier than Piaget claimed.",
        "**Evidence on formal thinking.** Piaget's pendulum task asks which factor (string length, weight, release height, push) controls the swing rate. Adolescents who vary one factor at a time solve it systematically, but many adults do not use formal reasoning on unfamiliar tasks, so reaching the formal stage depends on experience and education.",
        "**Evidence for social learning.** Children given help from a more skilled partner solve problems they could not do alone. Vygotsky's idea of the zone of proximal development explains this and underlies teaching methods such as scaffolding, where support is given and then gradually removed.",
      ],
      example: [
        "A $3$-year-old holds a toy phone and says \"Mommy, look!\" with the screen facing herself: egocentric thinking.",
        "A $6$-year-old agrees that two clay balls are equal, but says the one rolled into a sausage has more clay.",
        "A $14$-year-old can reason \"If everyone had the same income, how would the economy change?\", a hypothetical question typical of formal operations.",
      ],
      mistakes: [
        "Treating the ages as strict boundaries. Children vary, and a child may use different stages of thinking on different tasks.",
        "Saying children cannot think logically before age $7$. Newer research shows they succeed on simpler, familiar versions of tasks.",
        "Confusing assimilation and accommodation: assimilation fits the new into the old, accommodation changes the old to fit the new.",
      ],
      formulas: [
        "stages: sensorimotor ($0$-$2$), preoperational ($2$-$7$), concrete operational ($7$-$11$), formal operational ($11+$)",
        "assimilation: fit new into old schema; accommodation: change schema",
        "object permanence $\\to$ sensorimotor milestone",
        "conservation $\\to$ concrete operational milestone",
        "zone of proximal development (Vygotsky)",
      ],
      deep: {
        intro: [
          "**A founder of the field.** Piaget began by studying children's wrong answers on intelligence tests and realized their errors followed patterns that revealed how they think.",
          "**Active learners.** His central message influenced education: let children explore and discover, and teach at a level slightly beyond their current understanding.",
          "**Still influential.** Although many details have been revised, his questions and methods shaped developmental psychology.",
        ],
        key: [
          "**Substages of the sensorimotor period:** reflexes, repeating chance actions, intentional behavior, and finally mental representation by about age $2$.",
          "**Centration** is focusing on one feature of a situation, and **decentration** is taking several features into account.",
          "**Implications for teaching:** concrete materials for younger children, and abstract reasoning for adolescents.",
        ],
        example: [
          "**Pretend play.** Using a banana as a telephone shows the symbolic thought that appears in the preoperational stage.",
          "**Classification.** A $9$-year-old can sort animals into nested groups (poodles are dogs, dogs are mammals).",
          "**Scaffolding.** A parent helping a child with a puzzle, then letting go as the child improves.",
        ],
        mistakes: [
          "Assuming that every adult reaches formal operations on every kind of problem.",
          "Thinking Piaget's theory has been rejected entirely. It has been refined and corrected.",
          "Forgetting that culture influences which skills develop and when.",
        ],
        formulas: [
          "centration $\\to$ decentration",
          "sensorimotor ends with mental representation",
          "scaffolding: support that is gradually removed",
        ],
      },
      quiz: [
        mc("Basics", "In assimilation, a child", "fits a new experience into an existing schema", ["changes the schema completely", "ignores the experience", "forgets the old schema"], "Calling a horse a dog."),
        mc("Basics", "Object permanence is the understanding that", "objects exist when out of sight", ["objects are permanent in size", "objects can be counted", "toys belong to the child"], "A sensorimotor milestone."),
        mc("Key ideas", "A child who cannot conserve liquid quantity is most likely in the", "preoperational stage", ["sensorimotor stage", "formal operational stage", "concrete operational stage"], "Around ages $2$-$7$."),
        mc("Key ideas", "Abstract, hypothetical reasoning marks the", "formal operational stage", ["preoperational stage", "sensorimotor stage", "concrete operational stage"], "Age $11$ and up."),
        mc("Worked examples", "A $6$-year-old says the sausage-shaped clay has more than the ball. This shows a lack of", "conservation", ["object permanence", "reversibility of time", "assimilation"], "Appearance changed, not amount."),
        mc("Worked examples", "A toddler holds a toy phone with the screen facing herself and says \"look!\" This illustrates", "egocentric thinking", ["conservation", "formal reasoning", "accommodation"], "Difficulty with another's viewpoint."),
        mc("Worked examples", "In the A-not-B error an infant", "searches where the toy was hidden before", ["searches nowhere", "finds the toy at B", "stops playing"], "Incomplete object permanence.", true),
        mc("Theory and evidence", "In Hughes's policeman doll study about what percent of children succeeded?", "about $90\\%$", ["about $10\\%$", "about $50\\%$", "$0\\%$"], "Piaget's task had underestimated them."),
        mc("Theory and evidence", "Baillargeon's drawbridge study suggests infants have", "object permanence earlier than Piaget claimed", ["no object permanence", "formal reasoning", "egocentrism"], "They looked longer at the impossible event."),
        mc("Theory and evidence", "Vygotsky's zone of proximal development is the gap between", "what a child can do alone and with help", ["two ages", "two stages", "home and school"], "Learning happens there.", true),
        mc("Common mistakes", "The ages in Piaget's stages are", "approximate, not strict", ["exact for every child", "irrelevant", "fixed by law"], "Children vary."),
        mc("Common mistakes", "Accommodation means", "changing a schema to fit new information", ["fitting new into old", "forgetting information", "repeating behavior"], "Assimilation is the other."),
        mc("Common mistakes", "Do all adults use formal operations on every problem?", "No, it depends on experience and the task", ["Yes always", "Only children do", "Only with calculators"], "Many fail on unfamiliar tasks.", true),
        mc("Quick reference", "The stage from about $7$ to $11$ is", "concrete operational", ["sensorimotor", "preoperational", "formal operational"], "Logic about real objects."),
        mc("Quick reference", "Equilibration is the balance between", "assimilation and accommodation", ["stages and ages", "play and work", "language and thought"], "It drives development."),
      ],
    },
    {
      id: "brain-structures",
      subject: "Psychology",
      stage: "High school",
      title: "Brain Structures and Their Functions",
      keywords: ["brain structures", "cerebral cortex", "frontal lobe", "temporal lobe", "parietal lobe", "occipital lobe", "hippocampus", "amygdala", "cerebellum", "brainstem", "broca's area", "wernicke's area", "phineas gage", "split brain", "neuroplasticity", "limbic system"],
      theoryHeading: "Theory and evidence",
      intro: [
        "The human brain contains about **$86$ billion neurons** and is organized into regions that specialize in different jobs, though most behaviors involve many regions working together.",
        "The outer wrinkled layer is the **cerebral cortex**, divided into four lobes: **frontal** (planning, decision-making, movement, speech production), **parietal** (touch and spatial awareness), **temporal** (hearing, language comprehension, memory) and **occipital** (vision).",
        "Beneath the cortex are older structures: the **brainstem** (breathing, heart rate, alertness), the **cerebellum** (balance and coordinated movement), and the **limbic system**, which includes the **thalamus** (relay station), **hypothalamus** (hunger, thirst, temperature), **amygdala** (fear and emotion) and **hippocampus** (forming new memories).",
      ],
      key: [
        "**Language areas:** **Broca's area** (left frontal lobe) is needed to produce speech, and **Wernicke's area** (left temporal lobe) is needed to understand it.",
        "**Corpus callosum:** a thick band of fibers linking the two **hemispheres**. The left hemisphere is usually dominant for language, the right for spatial tasks, but each person uses both.",
        "**Prefrontal cortex:** the front of the frontal lobe, involved in planning, impulse control and judgment. It matures into the mid-twenties.",
        "**Neuroplasticity:** the brain changes its connections with experience and can partly reorganize after injury, especially in children.",
        "**Methods of study:** case studies of brain damage, lesion studies, EEG (electrical activity), and brain imaging such as fMRI (blood flow) and CT or PET scans.",
      ],
      theory: [
        "**Localization of function.** Particular functions depend on particular regions, as shown by deficits after damage to those regions. But complex abilities depend on networks that connect many areas.",
        "**Hemispheric specialization.** Language is processed mainly in the left hemisphere for most people, but popular claims of \"left-brained\" and \"right-brained\" personalities are myths.",
        "**Memory systems.** The hippocampus is critical for forming new explicit (conscious) memories, while memories are stored across the cortex, and skills rely on other regions such as the cerebellum.",
        "**Emotion.** The amygdala helps detect threats and tags memories with emotion, while the prefrontal cortex regulates emotional responses.",
      ],
      proofs: [
        "**Phineas Gage ($1848$).** A railroad worker survived an iron rod passing through his frontal lobe. His memory and speech were intact, but reports say his personality and self-control changed. The case was early evidence that the frontal lobes help regulate behavior and personality, although the details of his change are debated.",
        "**Patient Tan ($1861$).** Paul Broca studied a patient who could understand speech but could say only one syllable. After the man died, Broca found damage in the left frontal lobe, which led to the name **Broca's area** and to evidence that speech production is localized.",
        "**Patient H.M. ($1953$).** To treat his severe epilepsy, surgeons removed much of H.M.'s hippocampus on both sides. He could no longer form new explicit memories, although he could remember his earlier life and could still learn motor skills such as mirror drawing. This showed the hippocampus is essential for new explicit memories and that different memory systems use different structures.",
        "**Split-brain research.** Roger Sperry and Michael Gazzaniga studied patients whose corpus callosum had been cut to control epilepsy. When an image was shown only to the right hemisphere, patients could not name it aloud (language is in the left hemisphere) but could pick the object with their left hand. This showed that the hemispheres can function separately and specialize.",
        "**Experience changes the brain.** In $2000$, Maguire and colleagues found that London taxi drivers, who memorize thousands of streets, had a larger posterior hippocampus than other people, and the size was related to years on the job. This is evidence for neuroplasticity.",
        "**Evidence from imaging.** fMRI studies show that visual stimuli activate the occipital lobe, hearing activates the temporal lobe, and difficult planning tasks activate the prefrontal cortex. The pattern agrees with the lesion studies and shows that many tasks use networks and not single areas.",
      ],
      example: [
        "A stroke damaging Broca's area leaves a person able to understand but unable to speak fluently. Damage to Wernicke's area produces fluent but meaningless speech with poor comprehension.",
        "Damage to the cerebellum, as in intoxication with alcohol, causes clumsy, uncoordinated movement and poor balance.",
        "The amygdala responds strongly when a person sees a frightening face, and people with damage to it may show reduced fear responses.",
      ],
      mistakes: [
        "Believing \"we only use $10\\%$ of our brains\". Imaging shows that nearly all regions are active over a day, and damage almost anywhere has consequences.",
        "Assuming that each function lives in exactly one spot. Most functions rely on networks across several regions.",
        "Thinking people are \"left-brained\" or \"right-brained\" in personality. Both hemispheres work together in nearly all tasks.",
      ],
      formulas: [
        "lobes: frontal, parietal, temporal, occipital",
        "Broca: speech production; Wernicke: language comprehension",
        "hippocampus: new explicit memories; amygdala: emotion; cerebellum: coordination",
        "corpus callosum connects the hemispheres",
        "about $86$ billion neurons",
      ],
      deep: {
        intro: [
          "**Layers of evolution.** The brainstem and cerebellum are old structures shared with many animals, the limbic system is shared with other mammals, and the large cortex is especially developed in humans.",
          "**A network.** Connections matter as much as regions: white matter tracts link areas, and conditions like autism and schizophrenia are studied as changes in connectivity.",
          "**A living organ.** The brain develops through adolescence, changes through learning, and is shaped by sleep, stress and exercise.",
        ],
        key: [
          "**Motor and sensory cortex:** strips along the central fold map the body: the motor cortex in the frontal lobe controls movement and the somatosensory cortex in the parietal lobe receives touch.",
          "**Neurotransmitters** such as dopamine (reward), serotonin (mood) and acetylcholine (memory, movement) carry messages across synapses.",
          "**Lateralization:** the left hemisphere controls the right side of the body and vice versa.",
        ],
        example: [
          "**Body maps.** Hands and lips take up large areas of the sensory cortex because they are very sensitive.",
          "**Dopamine.** Losing dopamine-producing cells causes the movement problems of Parkinson's disease.",
          "**Crossed control.** A stroke in the left motor cortex weakens the right side of the body.",
        ],
        mistakes: [
          "Confusing the cerebellum (movement) with the cerebrum (the large upper brain).",
          "Assuming damage to one hemisphere always affects the same side of the body.",
          "Forgetting that brain scans show correlations in activity, not the full cause of behavior.",
        ],
        formulas: [
          "left hemisphere controls the right body",
          "dopamine: reward and movement; serotonin: mood",
          "motor cortex (frontal), somatosensory cortex (parietal)",
        ],
      },
      quiz: [
        mc("Basics", "The occipital lobe is mainly involved in", "vision", ["hearing", "touch", "movement"], "At the back of the brain."),
        mc("Basics", "The hippocampus is critical for", "forming new explicit memories", ["breathing", "vision", "balance"], "Shown by patient H.M."),
        mc("Key ideas", "Broca's area is needed for", "producing speech", ["understanding speech", "seeing", "balance"], "In the left frontal lobe."),
        mc("Key ideas", "The corpus callosum connects", "the two hemispheres", ["the brain to the spine", "the lobes of one hemisphere only", "the eyes"], "A thick band of fibers."),
        mc("Worked examples", "Damage to the cerebellum most likely causes", "clumsy, uncoordinated movement", ["loss of vision", "loss of language", "loss of memory"], "Balance and coordination."),
        mc("Worked examples", "A stroke damaging Wernicke's area leaves a person", "speaking fluently but with poor comprehension", ["unable to speak but understanding", "blind", "unable to move"], "Meaningless fluent speech."),
        mc("Worked examples", "The amygdala is most associated with", "fear and emotion", ["hearing", "language production", "balance"], "It detects threats.", true),
        mc("Theory and evidence", "Phineas Gage's case suggested the frontal lobes help regulate", "behavior and personality", ["vision", "hearing", "breathing"], "His memory and speech were intact."),
        mc("Theory and evidence", "Patient H.M. could not form new memories but could still learn", "motor skills", ["names", "facts", "faces"], "Different memory systems."),
        mc("Theory and evidence", "London taxi drivers' larger posterior hippocampus supports", "neuroplasticity", ["localization only", "the myth of $10\\%$", "left-brain thinking"], "Experience changes the brain.", true),
        mc("Common mistakes", "\"We use only $10\\%$ of our brains\" is", "a myth", ["true", "true for adults only", "true for children"], "Nearly all regions are active."),
        mc("Common mistakes", "Most complex functions depend on", "networks across several regions", ["a single spot", "the cerebellum", "the skull"], "Localization is partial."),
        mc("Common mistakes", "A person described as \"left-brained\" or \"right-brained\" is", "a popular myth, since both hemispheres work together", ["scientifically established", "determined by handedness only", "a medical diagnosis"], "Both are used in nearly all tasks.", true),
        mc("Quick reference", "The left hemisphere controls", "the right side of the body", ["the left side", "both sides equally", "the head"], "Control is crossed."),
        mc("Quick reference", "The temporal lobe is involved in", "hearing and language comprehension", ["vision", "touch", "planning only"], "Wernicke's area is there."),
      ],
    },
    {
      id: "citing-sources",
      subject: "Writing and Language",
      stage: "High school",
      title: "Citing Sources and Avoiding Plagiarism",
      keywords: ["citations", "plagiarism", "citing sources", "mla format", "apa format", "paraphrasing", "quoting sources", "works cited", "references list", "in-text citation", "academic integrity", "summarizing", "patchwriting", "common knowledge"],
      theoryHeading: "Theory and analysis",
      intro: [
        "**Plagiarism** is presenting someone else's words or ideas as your own. It includes copying text without quotation marks, paraphrasing too closely, using ideas without credit, and turning in another person's work.",
        "You can use sources legitimately in three ways: **quoting** (exact words in quotation marks), **paraphrasing** (restating an idea in your own words and sentence structure) and **summarizing** (a shorter version of the main points). **All three need a citation.**",
        "A citation has two parts: a short **in-text citation** where you use the source, and a full entry in a **works cited** or **references** list at the end. Styles such as **MLA**, **APA** and **Chicago** set the format.",
      ],
      key: [
        "**Common knowledge** (for example, that Washington was the first US president) needs no citation, but facts or ideas that are specific, debatable or surprising do.",
        "**Quotation:** use exact words in quotation marks, with the source and page. Quote only when the wording itself matters.",
        "**Paraphrase:** change both the vocabulary **and** the sentence structure, keep the meaning, and still cite. Swapping a few words is not paraphrasing.",
        "**MLA in-text:** author and page, as in (Rivera $45$). **APA in-text:** author, year and page, as in (Rivera, $2020$, p. $45$).",
        "**Integrate sources:** introduce the source, present the evidence, then explain how it supports your point.",
      ],
      theory: [
        "**Why it matters ethically.** Citing credits the people who did the work, shows the reader where to check your evidence, and makes your argument stronger by showing that it rests on research.",
        "**Unintentional plagiarism is still plagiarism.** Careless notes or copying phrases from memory can produce it. The remedy is good habits: record sources while taking notes and mark exact quotes.",
        "**Patchwriting.** Copying a source and changing a few words is a common form of plagiarism, even with a citation, because the structure and phrasing remain the original author's.",
        "**Evaluating sources.** Good sources are authoritative, current, relevant, accurate and written for a clear purpose. Check who wrote it, whether claims have evidence, and whether it is reviewed or biased.",
      ],
      proofs: [
        "**A plagiarized, a patchwritten, and a good version.** Original: \"The octopus has three hearts and blue blood, adaptations that help it live in cold, low-oxygen water.\" Plagiarized (copied with no credit): same sentence. Patchwritten: \"The octopus has three hearts and blue blood, which help it live in cold water with little oxygen.\" This is too close, with the same structure. Good paraphrase: \"Because its blood carries oxygen using copper and it has several hearts, an octopus can survive in cold waters where oxygen is scarce (Rivera $45$).\"",
        "**Why the good version works.** It restructures the sentence, uses different wording and adds its own explanation, while keeping the facts accurate and giving credit to the source. It is neither a copy nor a distortion.",
        "**Citation formats compared.** For a book by Ana Rivera, *The Quiet Ocean* (Harbor Press, $2020$): MLA works cited entry: Rivera, Ana. *The Quiet Ocean*. Harbor Press, $2020$. APA reference entry: Rivera, A. ($2020$). *The quiet ocean*. Harbor Press. The facts are the same, but the order and punctuation follow each style's rules.",
        "**When to quote.** A quotation is justified when the author's exact words are the evidence (a striking phrase, a definition, a historical document) or when you are analyzing the language. Otherwise a paraphrase keeps your own voice and flow.",
        "**Integrating a quotation.** Weak: dropping a quote alone in a paragraph. Stronger: \"As Rivera explains, the octopus 'thrives in cold, low-oxygen water' (45), which shows how closely its body is adapted to the deep sea.\" The sentence introduces the source, uses the quote briefly, and explains what it means.",
        "**Deciding whether to cite.** Ask: did I know this before researching? Is it widely known and found in many sources? If not, or if it is a specific statistic, an interpretation, or someone's argument, cite it. When unsure, cite.",
      ],
      example: [
        "A student writes \"Global sea level has risen about $20\\ \\text{cm}$ since $1900$\" and cites a science agency report, since this is a specific data point.",
        "A student uses a classmate's essay structure and phrases without credit: this is plagiarism even though no published source is involved.",
        "A student who writes that \"the Civil War ended in $1865$\" does not need a citation, because this is widely known.",
      ],
      mistakes: [
        "Thinking a paraphrase does not need a citation because the words are your own. The idea still belongs to the source.",
        "Copying and pasting while taking notes without marking what is a quotation, which later leads to accidental plagiarism.",
        "Listing a source in the works cited but never citing it in the text, or the reverse.",
      ],
      formulas: [
        "quote $=$ exact words $+$ quotation marks $+$ citation",
        "paraphrase $=$ new words $+$ new structure $+$ citation",
        "MLA in-text: (Author page); APA in-text: (Author, year, p. page)",
        "every in-text citation has an entry in the works cited / references",
        "common knowledge: no citation; specific or debatable: cite",
      ],
      deep: {
        intro: [
          "**Ideas are credited too.** Plagiarism covers ideas, data, images and code, not only sentences.",
          "**Different fields, different styles.** MLA is common in the humanities, APA in psychology and social sciences, and Chicago in history. Check which your teacher wants.",
          "**A matter of trust.** Academic work builds on others' work, so honest citation is the way the system stays trustworthy.",
        ],
        key: [
          "**Block quotations:** long quotes (more than four lines in MLA) are set off as an indented block, without quotation marks.",
          "**Ellipses and brackets:** use `...` to omit words and `[ ]` to add your own words within a quotation, without changing the meaning.",
          "**Digital sources:** include the author, title, website or publisher, date and the URL or DOI.",
        ],
        example: [
          "**Ellipsis.** \"The octopus ... thrives in cold, low-oxygen water\" shortens a longer sentence honestly.",
          "**Brackets.** \"[The octopus] thrives in cold water\" replaces a pronoun for clarity.",
          "**Website entry (MLA style).** Author. \"Title of Page.\" *Website Name*, Publisher, date, URL.",
        ],
        mistakes: [
          "Changing the meaning of a quotation when omitting words.",
          "Using a quotation that is longer than the point you make about it.",
          "Citing only the website homepage instead of the specific page.",
        ],
        formulas: [
          "ellipsis for omissions, brackets for additions",
          "block quote for long passages",
          "web source: author, title, site, date, URL",
        ],
      },
      quiz: [
        mc("Basics", "Plagiarism is", "presenting someone else's words or ideas as your own", ["quoting with credit", "writing a summary with a citation", "using common knowledge"], "Including careless copying."),
        mc("Basics", "A paraphrase needs a citation because", "the idea still belongs to the source", ["the words are copied", "the source is old", "it is a quotation"], "Credit the idea."),
        mc("Key ideas", "A good paraphrase changes", "both vocabulary and sentence structure", ["only a few words", "only the order of sentences", "nothing"], "Swapping words is not enough."),
        mc("Key ideas", "An MLA in-text citation looks like", "(Rivera 45)", ["(2020)", "Rivera, A. (2020).", "[1]"], "Author and page."),
        mc("Worked examples", "Which is patchwriting?", "Copying a sentence and changing a few words", ["Quoting with quotation marks and a citation", "A summary in your own structure", "Citing common knowledge"], "The structure remains the original."),
        mc("Worked examples", "An APA in-text citation includes the", "author, year and (for quotes) page", ["author only", "title only", "publisher only"], "(Rivera, 2020, p. 45)."),
        mc("Worked examples", "\"The Civil War ended in $1865$\" needs a citation", "no, it is common knowledge", ["yes always", "yes in APA only", "yes in MLA only"], "Widely known.", true),
        mc("Theory and analysis", "Unintentional plagiarism is", "still plagiarism", ["not plagiarism", "only a minor mistake with no consequence", "allowed if you apologize"], "Good note-taking habits prevent it."),
        mc("Theory and analysis", "A quotation is best when", "the exact wording is the evidence", ["you want to avoid thinking", "the passage is long", "the idea is common"], "Otherwise paraphrase."),
        mc("Theory and analysis", "An integrated quotation should be", "introduced and then explained", ["left alone in a paragraph", "unattributed", "replaced by a summary"], "Introduce, quote, explain.", true),
        mc("Common mistakes", "A paraphrase without a citation is", "plagiarism", ["acceptable", "common knowledge", "a quotation"], "The idea is not yours."),
        mc("Common mistakes", "While taking notes you should", "mark quotes and record the source", ["copy without marking", "avoid writing sources", "paraphrase everything later"], "Prevents accidental plagiarism."),
        mc("Common mistakes", "Every in-text citation should match", "an entry in the works cited or references list", ["a footnote only", "the title page", "the introduction"], "And vice versa.", true),
        mc("Quick reference", "An ellipsis in a quotation shows", "omitted words", ["added words", "a new author", "a footnote"], "Do not change the meaning."),
        mc("Quick reference", "Square brackets in a quotation show", "words you added", ["omitted words", "the page number", "the author"], "For clarity."),
      ],
    },
    {
      id: "great-depression-new-deal",
      subject: "History and Social Studies",
      stage: "High school",
      title: "The Great Depression and the New Deal",
      keywords: ["great depression", "new deal", "stock market crash of 1929", "franklin roosevelt", "herbert hoover", "fdic", "social security act", "wpa", "dust bowl", "bank holiday", "alphabet agencies", "unemployment 1930s", "fireside chats"],
      theoryHeading: "Theory and analysis",
      intro: [
        "The **Great Depression** was the worst economic downturn in American history. It began with the **stock market crash of October $1929$** and deepened through the early $1930$s: banks failed, businesses closed, and by $1933$ about **one in four** workers was unemployed.",
        "President **Herbert Hoover** believed in limited government action and relied mainly on voluntary cooperation and modest public works. Many Americans blamed him as conditions worsened, and in $1932$ they elected **Franklin D. Roosevelt**.",
        "Roosevelt's **New Deal** ($1933$-$1939$) used federal power to provide **relief** (help for the unemployed), **recovery** (reviving the economy) and **reform** (preventing future crises).",
      ],
      key: [
        "**Causes (debated):** stock speculation on borrowed money, an unequal distribution of income, weak banks, falling farm prices, and a collapse in spending and credit. Bank failures wiped out savings (about $9{,}000$ banks failed from $1930$ to $1933$).",
        "**Banking reforms:** the Bank Holiday and Emergency Banking Act ($1933$) restored confidence, the **FDIC** insured deposits ($1933$), and the **SEC** regulated stock markets ($1934$).",
        "**Relief and jobs:** the **CCC** (Civilian Conservation Corps) and **WPA** (Works Progress Administration, $1935$) employed millions on public projects, such as roads, parks and bridges.",
        "**Lasting programs:** the **Social Security Act** ($1935$) created old-age pensions and unemployment insurance, and the **Wagner Act** ($1935$) protected workers' right to organize unions.",
        "**The end of the Depression:** unemployment fell during the New Deal but remained high; it dropped sharply with the spending and mobilization of **World War II**.",
      ],
      theory: [
        "**Role of government.** The New Deal shifted the expectation that the federal government should manage the economy and provide a safety net, a change that continues to shape debates today.",
        "**Debate about effectiveness.** Historians disagree on how much the New Deal ended the Depression: some stress that recovery was uneven and incomplete before $1941$, while others emphasize its reforms and relief. Many economists argue the spending was too small, and that leaving the gold standard and the banking reforms mattered most for recovery.",
        "**Critics from both sides.** Conservatives, such as the American Liberty League, said it expanded government too much. Others, like Huey Long and Father Coughlin, said it did too little.",
        "**Who was left out.** Many New Deal programs excluded or treated unequally agricultural and domestic workers, which included large numbers of Black Americans, and some agencies practiced discrimination.",
      ],
      proofs: [
        "**Evidence from unemployment.** Unemployment was about $3\\%$ in $1929$, rose to about $25\\%$ in $1933$, fell to about $14\\%$ by $1937$, rose again to $19\\%$ in the $1937$-$1938$ recession when spending was cut, and fell below $10\\%$ only in $1941$. This pattern shows partial recovery under the New Deal and full recovery with wartime mobilization.",
        "**Evidence from the banking system.** About $9{,}000$ banks failed between $1930$ and $1933$, and depositors lost savings because there was no insurance. After the FDIC began in $1933$, bank failures dropped from thousands a year to a few dozen, showing that deposit insurance ended the bank runs.",
        "**Evidence on the scale of the collapse.** Real output fell by roughly a quarter between $1929$ and $1933$, and prices also fell (deflation), making debts harder to repay. This sharp drop distinguishes the Depression from an ordinary recession.",
        "**Evidence for lasting reform.** Social Security, the FDIC, the SEC and federal labor law all survive today. The Social Security Act provided a pension system, which sharply reduced poverty among the elderly in later decades.",
        "**Evidence on limits and exclusions.** The Social Security Act at first excluded farm and domestic workers, which were large shares of the Black workforce in the South, and the Agricultural Adjustment Act paid landowners to cut production in ways that often displaced tenant farmers. Such cases show that benefits were distributed unequally.",
        "**Evidence on opposition and the courts.** The Supreme Court struck down parts of the early New Deal, such as the National Industrial Recovery Act in $1935$. In $1937$ Roosevelt proposed adding justices to the Court. The \"court-packing\" plan failed and cost him political support, but the Court soon began to uphold New Deal laws.",
      ],
      example: [
        "Roosevelt's \"fireside chats\" on the radio explained the banking crisis in plain language, and bank deposits rose after the Bank Holiday.",
        "In the Dust Bowl on the southern Plains, drought and poor farming practices blew away topsoil, driving many families west to California.",
        "The WPA employed about $8$ million people over its life, including artists and writers who made murals and guidebooks.",
      ],
      mistakes: [
        "Saying the New Deal ended the Depression by itself. Unemployment stayed high until wartime spending.",
        "Treating the stock market crash as the only cause. It was a trigger in a system already weakened by other problems.",
        "Forgetting that opinion was divided: the New Deal had strong critics from the left and the right.",
      ],
      formulas: [
        "crash $1929$ $\\to$ low point $1933$ ($\\approx25\\%$ unemployed)",
        "$1933$: Bank Holiday, FDIC; $1934$: SEC",
        "$1935$: Social Security, Wagner Act, WPA",
        "relief, recovery, reform",
        "$1937$-$1938$ recession; $1941$ unemployment below $10\\%$",
      ],
      deep: {
        intro: [
          "**A global crisis.** The Depression hit the whole world, and countries that left the gold standard earlier tended to recover earlier.",
          "**Daily life.** Families lost homes, \"Hoovervilles\" of shacks grew on city edges, and marriage and birth rates dropped.",
          "**Political realignment.** The Depression brought a Democratic coalition of workers, urban voters, Southern whites and Black voters that dominated politics for decades.",
        ],
        key: [
          "**The First and Second New Deals:** the first ($1933$-$1934$) focused on recovery and banking, and the second ($1935$-$1936$) on labor rights, Social Security and jobs.",
          "**Keynesian ideas:** the argument that government spending can lift a weak economy when private spending falls influenced later policy, though FDIC and Social Security matter in different ways.",
          "**Black voters** shifted toward the Democratic Party in the $1930$s, in part from relief programs, although discrimination remained.",
        ],
        example: [
          "**Hoovervilles.** Shantytowns named for the President blamed for the crisis grew in cities across the country.",
          "**The CCC.** About $3$ million young men planted trees and built trails, sending most of their pay home.",
          "**The Tennessee Valley Authority.** It built dams and brought electricity and flood control to a poor region.",
        ],
        mistakes: [
          "Believing that all Americans suffered equally. Some groups, such as Black workers and tenant farmers, were hit hardest.",
          "Assuming that Roosevelt had a single plan from the start. The New Deal was a series of experiments.",
          "Forgetting that the Depression's effects shaped later attitudes toward saving and government.",
        ],
        formulas: [
          "First New Deal: recovery and banks; Second New Deal: labor and Social Security",
          "CCC: about $3$ million men; WPA: about $8$ million workers",
          "gold standard exit helped recovery",
        ],
      },
      quiz: [
        mc("Basics", "The stock market crash that opened the Depression came in", "October $1929$", ["$1920$", "$1933$", "$1941$"], "Black Tuesday."),
        mc("Basics", "The three Rs of the New Deal were", "relief, recovery and reform", ["rest, rebuild and repay", "reduce, reuse and recycle", "reading, writing and arithmetic"], "A common summary."),
        mc("Key ideas", "The FDIC", "insured bank deposits", ["regulated the stock market", "created Social Security", "built dams"], "It ended bank runs."),
        mc("Key ideas", "The Social Security Act of $1935$ created", "old-age pensions and unemployment insurance", ["the CCC", "the WPA", "the SEC"], "A lasting safety net."),
        mc("Worked examples", "At its worst in $1933$, unemployment was about", "$25\\%$", ["$3\\%$", "$10\\%$", "$50\\%$"], "One in four workers."),
        mc("Worked examples", "The WPA", "employed millions on public works projects", ["insured deposits", "regulated unions", "ended segregation"], "Roads, bridges, murals and more."),
        mc("Worked examples", "The recession of $1937$-$1938$ followed", "cuts in government spending", ["a stock crash", "a war", "the Dust Bowl"], "Unemployment rose again.", true),
        mc("Theory and analysis", "What finally ended high unemployment?", "mobilization for World War II", ["the Bank Holiday alone", "the SEC", "the CCC"], "Below $10\\%$ in $1941$."),
        mc("Theory and analysis", "Critics on the left, such as Huey Long, said the New Deal", "did too little", ["did too much", "was unconstitutional", "was not needed"], "They wanted more redistribution."),
        mc("Theory and analysis", "Early Social Security excluded", "farm and domestic workers", ["all workers", "only the rich", "the unemployed"], "Many of them were Black Americans.", true),
        mc("Common mistakes", "The New Deal ended the Depression", "partly, but recovery was incomplete before wartime spending", ["completely by $1935$", "not at all", "before it began"], "Unemployment stayed high."),
        mc("Common mistakes", "The $1929$ crash was", "a trigger within a weakened economy", ["the only cause", "unrelated", "a minor event"], "Banks, debt and farm prices also mattered."),
        mc("Common mistakes", "Roosevelt's \"court-packing\" plan", "failed but the Court soon upheld New Deal laws", ["succeeded completely", "was never proposed", "ended the New Deal"], "It cost him support.", true),
        mc("Quick reference", "The SEC ($1934$) regulates", "the stock market", ["banks' deposits", "farm prices", "unions"], "To prevent speculation abuses."),
        mc("Quick reference", "The Wagner Act protected", "workers' right to organize unions", ["bank deposits", "farm incomes", "stock traders"], "$1935$."),
      ],
    },
    {
      id: "volcanoes",
      subject: "Earth and Space Science",
      stage: "High school",
      title: "Volcanoes: Types, Eruptions and Hazards",
      keywords: ["volcanoes", "volcano types", "shield volcano", "stratovolcano", "composite volcano", "cinder cone", "magma viscosity", "pyroclastic flow", "ring of fire", "supervolcano", "volcanic explosivity index", "lava", "lahar", "eruption", "mount st. helens", "pinatubo"],
      theoryHeading: "Theory and evidence",
      intro: [
        "A **volcano** is an opening in Earth's crust through which **magma** (molten rock underground) escapes as **lava** (at the surface), ash and gases. Most volcanoes form where tectonic plates move apart or collide, or above a **hotspot** (a plume of hot mantle rock).",
        "About **$75\\%$** of the world's active volcanoes lie in the **Ring of Fire** around the Pacific Ocean, where oceanic plates sink (subduct) beneath others. Hotspots build chains like Hawaii, and divergent boundaries produce volcanoes along mid-ocean ridges such as Iceland.",
        "The three main types are **shield volcanoes** (broad, gentle slopes, runny lava), **composite volcanoes** or **stratovolcanoes** (steep cones of alternating lava and ash) and **cinder cones** (small, steep piles of ash and cinders).",
      ],
      key: [
        "**Viscosity controls style.** Low-silica (basaltic) magma is runny and lets gas escape, so eruptions are gentle (Hawaii). High-silica (andesitic or rhyolitic) magma is thick and traps gas, so pressure builds and eruptions are explosive (Mount St. Helens).",
        "**Hazards:** lava flows, **ash** fall, **pyroclastic flows** (fast, hot clouds of gas and ash), **lahars** (volcanic mudflows), toxic gases and tsunamis.",
        "**Volcanic Explosivity Index (VEI):** a $0$-$8$ scale based mostly on erupted volume. Each step up means about $10$ times more material.",
        "**Climate effects:** large eruptions inject sulfur dioxide into the stratosphere, forming aerosols that reflect sunlight and cool Earth for a year or two.",
        "**Monitoring and warning:** scientists track earthquakes, ground swelling, gas emissions and heat to forecast eruptions and issue evacuation warnings.",
      ],
      theory: [
        "**Where magma comes from.** At subduction zones, water from the sinking plate lowers the melting point of the overlying mantle, producing magma that rises. At divergent boundaries, decompression melting occurs as mantle rock rises. At hotspots, a hot plume melts rock as it nears the surface.",
        "**Why gas matters.** Dissolved gases (mostly water vapor and carbon dioxide) come out of solution as magma rises, like opening a soda bottle. In thick magma the bubbles cannot escape, so the pressure shatters the magma into ash.",
        "**Volcanic rocks and landforms.** Fast-cooling lava forms basalt, thick magma forms rhyolite, and explosive eruptions can empty a magma chamber, so the ground collapses to form a **caldera**.",
        "**Supervolcanoes.** Eruptions of VEI $8$ (more than $1000\\ \\text{km}^3$ of material), such as past Yellowstone eruptions, are extremely rare, occurring on timescales of tens to hundreds of thousands of years.",
      ],
      proofs: [
        "**Evidence from the shapes of volcanoes.** Mauna Loa in Hawaii is a shield volcano with slopes of only a few degrees, built by runny basalt that flows far, and it is among the largest mountains on Earth when measured from the sea floor. Mount Fuji and Mount St. Helens, built of thick lava and ash, have steep slopes. The shape records how the magma flowed.",
        "**Evidence from Mount St. Helens ($1980$).** On May $18$, $1980$, a landslide released pressure on the magma and the volcano erupted sideways, killing $57$ people and removing about $400$ meters from the summit. The thick, gas-rich magma and sudden decompression produced the blast, a case study in explosive volcanism.",
        "**Evidence for climate effects: Pinatubo ($1991$).** Mount Pinatubo in the Philippines injected about $20$ million tonnes of sulfur dioxide into the stratosphere. Global average temperatures fell by about $0.5^\\circ\\text{C}$ over the next year or two, until the aerosols settled. Tambora's $1815$ eruption was followed by the \"year without a summer\" in $1816$, with crop failures in Europe and North America.",
        "**Evidence from the Ring of Fire.** Maps of volcanoes and earthquakes line up with plate boundaries, and about $75\\%$ of active volcanoes lie around the Pacific. This pattern was key evidence for plate tectonics.",
        "**Evidence from pyroclastic flows.** The $79$ CE eruption of Vesuvius buried Pompeii and Herculaneum under ash and surges of hot gas and ash. Excavations show that victims died from the heat and the flows, which can travel hundreds of kilometers per hour at temperatures of several hundred degrees Celsius.",
        "**Evidence from successful forecasting.** Before Pinatubo erupted in $1991$, scientists saw increased earthquakes and gas emissions, and evacuated tens of thousands of people, saving an estimated several thousand lives. This shows that monitoring can work, although exact timing is hard to predict.",
      ],
      example: [
        "Kilauea in Hawaii erupts runny lava that flows slowly enough that people can usually walk away from it, though it destroys property.",
        "A pyroclastic flow from Mount Pelee in $1902$ destroyed the town of Saint-Pierre on Martinique, killing about $28{,}000$ people within minutes.",
        "In $2010$ the eruption of Eyjafjallajokull in Iceland sent ash into the air that grounded flights across Europe for days, because ash damages jet engines.",
      ],
      mistakes: [
        "Thinking that all volcanoes are explosive. Basaltic volcanoes such as Kilauea erupt gently.",
        "Believing that lava is the deadliest volcanic hazard. Pyroclastic flows, ash and lahars have killed far more people.",
        "Forgetting that volcanoes need not be cone-shaped mountains. Fissures, calderas and underwater vents are volcanoes too.",
      ],
      formulas: [
        "magma $\\to$ lava (at the surface)",
        "low silica $\\to$ runny $\\to$ gentle; high silica $\\to$ thick $\\to$ explosive",
        "VEI: each step $\\approx10\\times$ more erupted material",
        "$\\approx75\\%$ of active volcanoes in the Ring of Fire",
        "types: shield, composite, cinder cone",
      ],
      deep: {
        intro: [
          "**Creators and destroyers.** Volcanoes built the continents' first crust and brought up the gases that formed the oceans and atmosphere, but eruptions have also caused enormous disasters.",
          "**Fertile soil.** Volcanic ash weathers into rich soil, which is why many people live near volcanoes despite the risks.",
          "**Beyond Earth.** Olympus Mons on Mars, a shield volcano about $22$ km high, is the tallest known volcano in the solar system, and Io, a moon of Jupiter, has the most active volcanoes.",
        ],
        key: [
          "**Eruption types:** Hawaiian (gentle lava fountains), Strombolian (regular bursts), Plinian (tall ash columns, very explosive).",
          "**Volcanic gases:** water vapor, CO$_2$, SO$_2$ and H$_2$S. Carbon dioxide can collect in low places and suffocate people and animals.",
          "**Geothermal energy:** volcanic regions, like Iceland, use underground heat for electricity and heating.",
        ],
        example: [
          "**Plinian eruption.** The $79$ CE Vesuvius eruption produced a column of ash over $30$ km high.",
          "**CO$_2$ hazard.** In $1986$ a release of carbon dioxide from Lake Nyos in Cameroon killed about $1700$ people.",
          "**Energy.** Iceland produces most of its electricity and heating from geothermal and hydroelectric sources.",
        ],
        mistakes: [
          "Treating a volcano as dead because it has been quiet for a century. Dormant volcanoes can erupt again.",
          "Ignoring that volcanic CO$_2$ is small compared with human emissions (about $1\\%$ or less per year).",
          "Assuming ash is harmless like soot. It is made of sharp glass and rock particles that damage lungs and engines.",
        ],
        formulas: [
          "eruption types: Hawaiian, Strombolian, Plinian",
          "volcanic CO$_2$ is far less than human emissions",
          "Olympus Mons: $\\approx22$ km high",
        ],
      },
      quiz: [
        mc("Basics", "Magma that reaches the surface is called", "lava", ["basalt", "ash", "soil"], "Magma is underground."),
        mc("Basics", "About what share of active volcanoes lie in the Ring of Fire?", "about $75\\%$", ["about $5\\%$", "about $25\\%$", "$100\\%$"], "Around the Pacific."),
        mc("Key ideas", "Thick, high-silica magma tends to produce", "explosive eruptions", ["gentle eruptions", "no eruptions", "only lava lakes"], "It traps gas."),
        mc("Key ideas", "A pyroclastic flow is", "a fast, hot cloud of gas and ash", ["a slow lava river", "a mudflow", "an earthquake"], "Extremely deadly."),
        mc("Worked examples", "Mauna Loa has gentle slopes because it is", "a shield volcano built from runny basalt", ["a cinder cone", "a composite volcano", "a caldera"], "The lava flows far."),
        mc("Worked examples", "Pinatubo ($1991$) cooled the globe by about", "$0.5^\\circ\\text{C}$", ["$5^\\circ\\text{C}$", "$0.01^\\circ\\text{C}$", "it warmed it"], "Sulfate aerosols reflect sunlight."),
        mc("Worked examples", "The VEI scale increases by about what factor per step?", "$10$", ["$2$", "$100$", "$1.5$"], "Roughly tenfold in erupted volume.", true),
        mc("Theory and evidence", "At subduction zones magma forms because water", "lowers the melting point of mantle rock", ["heats the crust", "freezes the magma", "adds silica"], "Flux melting."),
        mc("Theory and evidence", "The \"year without a summer\" ($1816$) followed the eruption of", "Tambora ($1815$)", ["Krakatoa ($1883$)", "Pinatubo ($1991$)", "Vesuvius ($79$ CE)"], "Crop failures followed."),
        mc("Theory and evidence", "A caldera forms when", "a magma chamber empties and the ground collapses", ["lava piles up", "ash cools", "a plume rises"], "After a huge eruption.", true),
        mc("Common mistakes", "Are all volcanoes explosive?", "No, basaltic ones such as Kilauea erupt gently", ["Yes", "Only on islands", "Only underwater"], "Viscosity matters."),
        mc("Common mistakes", "The deadliest volcanic hazards are often", "pyroclastic flows, ash and lahars", ["lava flows", "volcanic bombs only", "lightning"], "Lava is usually slow."),
        mc("Common mistakes", "A volcano that has been quiet for $100$ years", "may still erupt", ["can never erupt", "is extinct", "has no magma"], "Dormant is not dead.", true),
        mc("Quick reference", "A lahar is", "a volcanic mudflow", ["a gas cloud", "a lava fountain", "an ash cloud"], "Often triggered by melting snow."),
        mc("Quick reference", "The three main volcano types are shield, composite and", "cinder cone", ["lava dome only", "caldera only", "geyser"], "Small steep piles of cinders."),
      ],
    },
    {
      id: "bonds-yields",
      subject: "Economics and Finance",
      stage: "Undergraduate",
      title: "Bonds, Prices and Yields",
      keywords: ["bonds", "bond pricing", "yield to maturity", "coupon rate", "zero-coupon bond", "current yield", "bond duration", "interest rate risk", "yield curve", "fixed income", "par value", "discount bond", "premium bond"],
      intro: [
        "A **bond** is a loan from an investor to a borrower (a government or company). The borrower promises to pay a fixed **coupon** each period and to repay the **face value** (par value, often $\\$1000$) at **maturity**.",
        "A bond's **price** is the present value of its promised payments, discounted at the market **yield** $y$: $P=\\sum_{t=1}^n\\dfrac{C}{(1+y)^t}+\\dfrac{F}{(1+y)^n}$.",
        "The **yield to maturity (YTM)** is the single discount rate that makes the present value of all payments equal to the bond's market price. It is the bond's overall annual return if held to maturity, with all payments made on time and reinvested at the same yield.",
      ],
      key: [
        "**Price and yield move in opposite directions.** When market yields rise, existing bonds with lower fixed coupons become less attractive and their prices fall.",
        "**Par, discount, premium:** if yield $=$ coupon rate, the price equals face value (par). If yield $>$ coupon rate, the price is below par (a discount). If yield $<$ coupon rate, the price is above par (a premium).",
        "**Current yield** $=\\dfrac{\\text{annual coupon}}{\\text{price}}$, which ignores the gain or loss at maturity.",
        "**Zero-coupon bond:** pays no coupons, only face value at maturity, so $P=\\dfrac F{(1+y)^n}$.",
        "**Interest-rate risk and duration:** longer-maturity and lower-coupon bonds are more sensitive to rate changes. **Duration** measures this sensitivity: the percentage price change is about $-D\\times$ (change in yield).",
      ],
      theory: [
        "**Why the relationship is convex.** The price-yield curve bends upward (convexity), so a drop in yields raises the price by more than a rise in yields of the same size lowers it.",
        "**Credit risk.** Borrowers might not pay. The extra yield above a safe government bond is the **credit spread**, compensation for the risk of default.",
        "**The yield curve** plots yields against maturity. Normally it slopes upward (longer bonds pay more), and an **inverted** curve (short rates above long rates) has often preceded recessions.",
        "**The term structure and expectations.** Long-term yields reflect expected future short rates plus a premium for the risk of holding long bonds.",
      ],
      proofs: [
        "**Pricing formula.** A bond paying coupon $C$ for $n$ periods and face value $F$ has present value $\\sum_{t=1}^n\\frac C{(1+y)^t}+\\frac F{(1+y)^n}$. The coupons form an annuity, giving $P=C\\cdot\\frac{1-(1+y)^{-n}}y+\\frac F{(1+y)^n}$.",
        "**A bond at par.** A $5$-year bond with $\\$1000$ face value and a $4\\%$ annual coupon ($\\$40$) with market yield $4\\%$ has $P=40\\cdot4.4518+821.93=178.07+821.93=\\$1000$. When yield equals the coupon rate, price equals par.",
        "**A yield increase lowers price.** At $5\\%$: $P=40\\cdot\\frac{1-1.05^{-5}}{0.05}+\\frac{1000}{1.05^5}=40(4.3295)+783.53=173.18+783.53\\approx\\$956.71$, a discount. At $3\\%$: $P=40(4.5797)+862.61\\approx\\$1045.80$, a premium.",
        "**Duration estimate.** The price changes from $\\$1045.80$ at $3\\%$ to $\\$956.71$ at $5\\%$, so for a $2$ percentage point change the price drops $\\frac{1045.80-956.71}{1000}=8.9\\%$. This gives an effective duration of about $\\frac{8.9\\%}{2\\%}\\approx4.45$ years: each $1\\%$ change in yield moves the price about $4.45\\%$.",
        "**A zero-coupon bond.** A $10$-year zero with face value $\\$1000$ at yield $5\\%$ costs $\\frac{1000}{1.05^{10}}=\\frac{1000}{1.6289}\\approx\\$613.91$. Its price is more sensitive to yields than a coupon bond of the same maturity, because all its cash flow comes at the end.",
        "**Current yield versus yield to maturity.** The bond priced at $\\$956.71$ has current yield $\\frac{40}{956.71}=4.18\\%$ but yield to maturity $5\\%$, because the buyer also gains $\\$43.29$ as the price rises to $\\$1000$ at maturity.",
      ],
      example: [
        "An investor holds a $30$-year Treasury bond when rates rise sharply. The bond's market price drops, even though the government will still pay the promised coupons and face value.",
        "A company with a poor credit rating must pay a higher coupon than the government, say $7\\%$ versus $4\\%$, a credit spread of $3$ percentage points.",
        "A homeowner who sees mortgage rates fall can refinance, just as a bond issuer can call (redeem early) a high-coupon bond.",
      ],
      mistakes: [
        "Thinking that a bond's price cannot change because the coupon is fixed. The market price moves with yields.",
        "Confusing the coupon rate (fixed at issue) with the yield (set by the market).",
        "Believing that a higher yield is always better. A high yield may signal higher default risk.",
      ],
      formulas: [
        "$P=\\sum\\frac C{(1+y)^t}+\\frac F{(1+y)^n}$",
        "zero-coupon: $P=\\frac F{(1+y)^n}$",
        "current yield $=\\frac{\\text{coupon}}{\\text{price}}$",
        "yield $>$ coupon $\\Rightarrow$ discount; yield $<$ coupon $\\Rightarrow$ premium",
        "$\\frac{\\Delta P}{P}\\approx-D\\,\\Delta y$",
      ],
      deep: {
        intro: [
          "**The bond market is huge.** It is larger than the stock market, and government bond yields are benchmarks for loans, mortgages and corporate borrowing.",
          "**Central banks and bonds.** When central banks change short-term rates or buy bonds, they move yields across the economy.",
          "**Different issuers.** Treasury bonds (federal government), municipal bonds (state and local) and corporate bonds differ in risk, taxes and yields.",
        ],
        key: [
          "**Macaulay duration** is the weighted average time to receive the cash flows, and **modified duration** $=\\frac{D_{\\text{Mac}}}{1+y}$ gives the price sensitivity.",
          "**Reinvestment risk:** coupon payments may have to be reinvested at lower rates, which affects the realized return.",
          "**Inflation risk:** a fixed payment loses purchasing power when inflation rises, which is why inflation-protected bonds exist.",
        ],
        example: [
          "**Duration of a zero.** A zero-coupon bond's Macaulay duration equals its maturity, $10$ years for a $10$-year zero.",
          "**Reinvestment.** A $6\\%$ coupon reinvested at $3\\%$ yields less than the stated $6\\%$ return.",
          "**Real yield.** A $4\\%$ nominal yield with $3\\%$ inflation gives a real yield of about $1\\%$.",
        ],
        mistakes: [
          "Assuming duration is exact for large yield changes. It is a linear approximation that ignores convexity.",
          "Comparing yields of bonds with very different risks or maturities as if they were equivalent.",
          "Forgetting that a bond's price depends on the time left to maturity as well as the yield.",
        ],
        formulas: [
          "modified duration $=\\frac{D_{\\text{Mac}}}{1+y}$",
          "zero-coupon duration $=$ maturity",
          "real yield $\\approx$ nominal yield $-$ inflation",
        ],
      },
      quiz: [
        mc("Basics", "A bond's price equals the present value of its", "promised coupon and face value payments", ["issuer's profits", "past coupons", "market capitalization"], "Discounted at the yield."),
        mc("Basics", "When market yields rise, existing bond prices", "fall", ["rise", "stay the same", "double"], "Their fixed coupons look less attractive."),
        mc("Key ideas", "If yield equals the coupon rate, the bond sells at", "par", ["a discount", "a premium", "zero"], "Price equals face value."),
        mc("Key ideas", "A zero-coupon bond pays", "only face value at maturity", ["coupons only", "nothing", "double face value"], "$P=\\frac F{(1+y)^n}$."),
        mc("Worked examples", "A $5$-year $4\\%$ coupon bond with $\\$1000$ face at $5\\%$ yield costs about", "$\\$956.71$", ["$\\$1000$", "$\\$1045.80$", "$\\$800$"], "A discount."),
        mc("Worked examples", "A $10$-year zero with face value $\\$1000$ at $5\\%$ costs about", "$\\$613.91$", ["$\\$500$", "$\\$950$", "$\\$1000$"], "$\\frac{1000}{1.05^{10}}$."),
        mc("Worked examples", "The current yield of the $\\$956.71$ bond with $\\$40$ coupon is about", "$4.18\\%$", ["$5\\%$", "$4\\%$", "$3\\%$"], "$\\frac{40}{956.71}$.", true),
        mc("Theory and proofs", "An inverted yield curve means", "short-term yields exceed long-term yields", ["long yields exceed short yields", "all yields are zero", "bonds are free"], "It has often preceded recessions."),
        mc("Theory and proofs", "Convexity means a yield fall raises price", "more than a same-size yield rise lowers it", ["less than", "exactly as much as", "not at all"], "The price-yield curve bends."),
        mc("Theory and proofs", "The credit spread compensates investors for", "the risk of default", ["inflation only", "taxes", "the coupon schedule"], "Yield above a safe bond.", true),
        mc("Common mistakes", "A bond's market price", "changes with yields even though the coupon is fixed", ["never changes", "equals face value always", "depends only on the coupon"], "Present values change."),
        mc("Common mistakes", "A higher yield may signal", "higher default risk", ["a safer bond", "lower inflation", "no risk"], "Investors demand compensation."),
        mc("Common mistakes", "Duration approximates price changes", "for small yield changes only", ["for all changes exactly", "never", "only for zeros"], "It ignores convexity.", true),
        mc("Quick reference", "If yield is above the coupon rate, the bond sells at", "a discount", ["a premium", "par", "double"], "Price below face value."),
        mc("Quick reference", "A zero-coupon bond's duration equals its", "maturity", ["coupon", "yield", "price"], "All cash flow arrives at the end."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const piagetStages = (() => {
    const rows = [["Sensorimotor", "0–2 years", "learn by senses and actions; object permanence", "fg-fill-a"], ["Preoperational", "2–7 years", "symbols and pretend play; egocentric; no conservation", "fg-fill-b"], ["Concrete operational", "7–11 years", "logic about real objects; conservation", "fg-fill-c"], ["Formal operational", "11+ years", "abstract and hypothetical reasoning", "fg-fill-d"]];
    let inner = text(260, 20, "Piaget's four stages", label("fg-ta", "middle", 14));
    rows.forEach(([n, a, d, cls], i) => { const y = 34 + i * 52, x = 20 + i * 18; inner += rect(x, y, 440 - i * 18, 44, cls, 8) + text(x + 12, y + 18, n, label("fg-t", "start", 13)) + text(x + 12, y + 35, d, label("fg-tm", "start", 10)) + text(x + 428 - i * 18, y + 18, a, label("fg-tb", "end", 11)); });
    return FG.svg(inner, "A staircase of four boxes for Piaget's stages with their approximate ages and main features", { w: 500, h: 250 });
  })();
  const conservation = (() => {
    const glass = (x, w, h, fill, lbl) => rect(x, 160 - h, w, h, "fg-box", 2) + rect(x + 1, 160 - fill, w - 2, fill, "fg-fill-a", 0) + text(x + w / 2, 180, lbl, label("fg-tm", "middle", 10));
    return FG.svg(
      text(250, 20, "The conservation of liquid task", label("fg-ta", "middle", 14)) +
      glass(50, 50, 70, 50, "glass A") + glass(130, 50, 70, 50, "glass B") + arrow(205, 120, 262, 120, "fg-ink") + text(233, 108, "pour B", label("fg-tm", "middle", 10)) + glass(275, 26, 130, 96, "tall glass") +
      text(390, 70, "Same amount of water.", label("fg-t", "start", 12)) + text(390, 94, "Age ~5: \"the tall one has more\"", label("fg-tb", "start", 11)) + text(390, 110, "(focuses on height)", label("fg-tb", "start", 11)) + text(390, 136, "Age ~8: \"the same, you could", label("fg-tc", "start", 11)) + text(390, 152, "pour it back\"", label("fg-tc", "start", 11)),
      "Two identical glasses with equal water and then one poured into a tall thin glass, showing that younger children think the tall glass holds more", { w: 620, h: 200 });
  })();
  FIGURES["piaget-stages"] = [
    { section: "Key ideas", caption: "Four stages, each a new way of thinking, in a fixed order.", svg: piagetStages },
    { section: "Worked examples", caption: "Conservation: the amount of water does not change when only its shape does.", svg: conservation },
  ];

  const brainLobes = (() => {
    const cx = 200, cy = 112;
    return FG.svg(
      ellipse(cx, cy, 150, 84, "fg-fill-a") +
      path("M 200 30 C 235 33, 268 52, 288 92 L 200 112 Z", "fg-fill-b") + path("M 200 30 C 150 28, 96 54, 66 100 L 200 112 Z", "fg-fill-c") + path("M 288 92 C 330 112, 335 150, 292 176 L 200 112 Z", "fg-fill-d") + path("M 66 100 C 58 140, 96 174, 150 184 L 200 112 Z", "fg-fill-a") +
      ellipse(cx, cy, 150, 84, "fg-ink") + ellipse(300, 196, 40, 17, "fg-fill-c") + rect(228, 186, 24, 40, "fg-fill-b", 6) +
      text(140, 66, "Frontal", label("fg-t", "middle", 12)) + text(244, 66, "Parietal", label("fg-t", "middle", 12)) + text(296, 122, "Occipital", label("fg-t", "middle", 12)) + text(120, 140, "Temporal", label("fg-t", "middle", 12)) +
      text(300, 200, "Cerebellum", label("fg-t", "middle", 10)) + text(240, 240, "Brainstem", label("fg-t", "middle", 10)) +
      text(390, 56, "Frontal: planning,", label("fg-tb", "start", 11)) + text(390, 72, "speech production (Broca)", label("fg-tb", "start", 11)) + text(390, 100, "Parietal: touch, space", label("fg-tb", "start", 11)) + text(390, 128, "Occipital: vision", label("fg-tb", "start", 11)) + text(390, 156, "Temporal: hearing,", label("fg-tb", "start", 11)) + text(390, 172, "language understanding", label("fg-tb", "start", 11)) + text(390, 188, "(Wernicke), memory", label("fg-tb", "start", 11)),
      "A schematic side view of the brain with the frontal, parietal, occipital and temporal lobes, the cerebellum and the brainstem labeled with their main functions", { w: 580, h: 252 });
  })();
  const patients = (() => {
    const rows = [["Phineas Gage (1848)", "frontal lobe injury", "personality and self-control changed", "fg-fill-a"], ["Patient Tan (1861)", "left frontal lobe (Broca)", "understood speech but could not produce it", "fg-fill-b"], ["H.M. (1953)", "hippocampus removed", "no new explicit memories; skills still learned", "fg-fill-c"], ["Split-brain patients", "corpus callosum cut", "each hemisphere acts on its own", "fg-fill-d"]];
    let inner = text(260, 20, "Classic cases and what they showed", label("fg-ta", "middle", 14));
    rows.forEach(([n, d, r, cls], i) => { const y = 34 + i * 48; inner += rect(14, y, 140, 40, cls, 6) + text(84, y + 25, n, label("fg-t", "middle", 11)) + text(166, y + 16, d, label("fg-tb", "start", 11)) + text(166, y + 32, r, label("fg-tm", "start", 11)); });
    return FG.svg(inner, "Four classic cases in neuroscience with the brain region involved and the result", { w: 520, h: 232 });
  })();
  FIGURES["brain-structures"] = [
    { section: "Key ideas", caption: "The four lobes of the cortex and the structures beneath them.", svg: brainLobes },
    { section: "Worked examples", caption: "Brain damage cases are the foundation of what we know about localization of function.", svg: patients },
  ];

  const sandwich = (() => {
    const row = (y, t, d, cls) => rect(30, y, 140, 40, cls, 8) + text(100, y + 25, t, label("fg-t", "middle", 13)) + text(184, y + 25, d, label("fg-tm", "start", 11));
    return FG.svg(
      text(260, 20, "How to bring a source into your writing", label("fg-ta", "middle", 14)) +
      row(34, "1. Introduce", "name the author or source and say why it matters", "fg-fill-a") + arrow(100, 76, 100, 92, "fg-ink") + row(94, "2. Present", "short quotation, paraphrase or summary + citation", "fg-fill-b") + arrow(100, 136, 100, 152, "fg-ink") + row(154, "3. Explain", "say what it shows and link it to your argument", "fg-fill-c") +
      text(260, 218, "Every source use gets a citation; your own explanation stays your own.", label("fg-tb", "middle", 11)),
      "Three stacked steps for integrating a source: introduce it, present the evidence with a citation, and explain how it supports your argument", { w: 540, h: 232 });
  })();
  const citeDecision = (() => {
    const box = (x, y, w, t, cls) => rect(x, y, w, 36, cls, 8) + text(x + w / 2, y + 22, t, label("fg-t", "middle", 11));
    return FG.svg(
      text(250, 18, "Do I need to cite this?", label("fg-ta", "middle", 14)) +
      box(150, 30, 200, "Did I know it before researching?", "fg-fill-d") +
      arrow(190, 66, 110, 98, "fg-ink") + arrow(310, 66, 390, 98, "fg-ink") + text(130, 86, "yes", label("fg-tm", "middle", 10)) + text(370, 86, "no", label("fg-tm", "middle", 10)) +
      box(20, 100, 180, "Is it widely known and undisputed?", "fg-fill-a") + box(310, 100, 170, "Cite it", "fg-fill-c") +
      arrow(110, 136, 60, 170, "fg-ink") + arrow(110, 136, 180, 170, "fg-ink") + text(70, 158, "yes", label("fg-tm", "middle", 10)) + text(165, 158, "no", label("fg-tm", "middle", 10)) +
      box(10, 172, 110, "No citation needed", "fg-fill-b") + box(140, 172, 90, "Cite it", "fg-fill-c") +
      text(250, 232, "Quotes, paraphrases, statistics and arguments all need citations. When unsure, cite.", label("fg-tb", "middle", 11)),
      "A decision flowchart for whether a claim needs a citation: cite specific, debatable or newly learned information, and skip citation for widely known facts", { w: 500, h: 246 });
  })();
  FIGURES["citing-sources"] = [
    { section: "Key ideas", caption: "Introduce a source, present it with a citation, then explain it.", svg: sandwich },
    { section: "Worked examples", caption: "A quick decision guide for when a citation is needed.", svg: citeDecision },
  ];

  const unemployment = (() => {
    const data = [[1929, 3.2], [1930, 8.7], [1931, 15.9], [1932, 23.6], [1933, 24.9], [1934, 21.7], [1935, 20.1], [1936, 16.9], [1937, 14.3], [1938, 19.0], [1939, 17.2], [1940, 14.6], [1941, 9.9], [1942, 4.7]];
    const c = chart({ x: [1928, 1943], y: [0, 30], pad: { l: 48, r: 16, t: 24, b: 40 } });
    return c.wrap(c.axes({ xlabel: "year", ylabel: "unemployment rate (%)", origin: false, xticks: [[1930], [1933], [1937], [1941]], yticks: [[10], [20], [30]] }) + data.map(([x, v], i) => (i ? c.line(data[i - 1][0], data[i - 1][1], x, v, "fg-a") : "") + c.point(x, v)).join("") +
      c.text(1933.2, 27, "peak ≈ 25% (1933)", label("fg-tb", "start", 11)) + c.text(1937.2, 11, "1937–38 recession", label("fg-tm", "start", 10)) + c.text(1939.2, 22, "war mobilization", label("fg-tc", "start", 10)) + c.text(1928.4, 6, "1929: ≈ 3%", label("fg-tm", "start", 10)),
      "A line chart of the approximate unemployment rate from 1929 to 1942, rising to about twenty five percent in 1933, falling, rising again in 1938 and falling during the war");
  })();
  const newDeal = (() => {
    const rows = [["1933", "Bank Holiday, FDIC", "restored trust in banks", "fg-fill-a"], ["1933", "CCC, TVA", "jobs and development", "fg-fill-b"], ["1934", "SEC", "regulated the stock market", "fg-fill-c"], ["1935", "Social Security Act", "pensions and unemployment insurance", "fg-fill-d"], ["1935", "Wagner Act, WPA", "union rights and public works", "fg-fill-a"]];
    let inner = text(260, 18, "Key New Deal measures", label("fg-ta", "middle", 14));
    rows.forEach(([y, n, d, cls], i) => { const yy = 30 + i * 40; inner += rect(14, yy, 52, 32, cls, 6) + text(40, yy + 21, y, label("fg-t", "middle", 12)) + text(76, yy + 14, n, label("fg-tb", "start", 12)) + text(76, yy + 28, d, label("fg-tm", "start", 10)); });
    return FG.svg(inner, "A list of key New Deal programs with their years and what each did", { w: 500, h: 236 });
  })();
  FIGURES["great-depression-new-deal"] = [
    { section: "Key ideas", caption: "Unemployment peaked near 25% in 1933 and fell below 10% only with wartime mobilization.", svg: unemployment },
    { section: "Worked examples", caption: "The main New Deal measures, grouped by year and purpose.", svg: newDeal },
  ];

  const volcanoSection = (() => {
    return FG.svg(
      text(250, 18, "Cross-section of a composite volcano", label("fg-ta", "middle", 14)) +
      poly([[40, 190], [460, 190], [460, 222], [40, 222]], "fg-fill-d") + poly([[110, 190], [236, 62], [264, 62], [390, 190]], "fg-fill-b") +
      rect(243, 66, 14, 124, "fg-fill-c", 3) + ellipse(250, 206, 62, 18, "fg-fill-c") + poly([[236, 62], [243, 70], [257, 70], [264, 62]], "fg-fill-d") +
      circle(250, 42, 16, "fg-grid") + circle(268, 30, 14, "fg-grid") + circle(232, 30, 12, "fg-grid") +
      text(250, 210, "magma chamber", label("fg-t", "middle", 10)) + text(372, 44, "ash cloud", label("fg-tb", "start", 11)) + arrow(368, 52, 285, 40, "fg-b") +
      text(300, 98, "vent", label("fg-tc", "start", 11)) + arrow(298, 98, 260, 100, "fg-c") + text(130, 150, "layers of lava", label("fg-tm", "middle", 10)) + text(130, 164, "and ash", label("fg-tm", "middle", 10)) + text(70, 214, "crust", label("fg-t", "middle", 10)),
      "A cross-section of a composite volcano with a magma chamber, a vent leading up to a crater, layers of lava and ash forming the cone, and an ash cloud above", { w: 500, h: 232 });
  })();
  const vei = (() => {
    const c = chart({ x: [3, 9], y: [0, 5.4], pad: { l: 48, r: 16, t: 28, b: 44 } });
    let bars = "";
    [4, 5, 6, 7, 8].forEach((v, i) => { bars += c.rect(v - 0.35, 0, v + 0.35, i + 0.5, "fg-fill-b"); });
    return c.wrap(c.axes({ xlabel: "VEI", ylabel: "minimum erupted volume (km³, log scale)", origin: false, xticks: [[4], [5], [6], [7], [8]], yticks: [[0.5, "0.1"], [1.5, "1"], [2.5, "10"], [3.5, "100"], [4.5, "1000"]] }) + bars +
      c.text(3.1, 4.2, "each step ≈ 10× more material", label("fg-ta", "start", 12)) + c.text(5, 1.8, "St. Helens ≈ 5", label("fg-tm", "middle", 9)) + c.text(6, 2.8, "Pinatubo ≈ 6", label("fg-tm", "middle", 9)) + c.text(7, 3.8, "Tambora ≈ 7", label("fg-tm", "middle", 9)),
      "A bar chart of the minimum erupted volume for volcanic explosivity index steps four to eight on a log scale, each step about ten times larger");
  })();
  FIGURES["volcanoes"] = [
    { section: "Key ideas", caption: "A composite volcano: magma rises from a chamber through a vent; layers of lava and ash build the cone.", svg: volcanoSection },
    { section: "Worked examples", caption: "Each step of the VEI scale means about ten times more erupted material.", svg: vei },
  ];

  const priceYield = (() => {
    const price = (y) => (40 * (1 - Math.pow(1 + y, -5))) / y + 1000 / Math.pow(1 + y, 5);
    const c = chart({ x: [0.01, 0.09], y: [800, 1120], pad: { l: 52, r: 16, t: 24, b: 40 } });
    return c.wrap(c.axes({ xlabel: "market yield", ylabel: "bond price ($)", origin: false, xticks: [[0.02, "2%"], [0.04, "4%"], [0.06, "6%"], [0.08, "8%"]], yticks: [[900], [1000], [1100]] }) + c.curve(price, "fg-a", { from: 0.012, to: 0.09 }) + c.line(0.01, 1000, 0.09, 1000, "fg-grid", true) + c.point(0.04, price(0.04)) + c.point(0.05, price(0.05)) + c.point(0.03, price(0.03)) +
      c.text(0.0305, 1065, "3%: $1045.80 (premium)", label("fg-tb", "start", 11)) + c.text(0.041, 1012, "4%: $1000 (par)", label("fg-ta", "start", 11)) + c.text(0.052, 940, "5%: $956.71 (discount)", label("fg-tc", "start", 11)) + c.text(0.0105, 830, "5-year bond, 4% coupon", label("fg-tm", "start", 10)),
      "The price of a five year four percent coupon bond against market yield, a convex decreasing curve passing through one thousand forty five at three percent, one thousand at four percent and nine hundred fifty seven at five percent");
  })();
  const yieldCurve = (() => {
    const c = chart({ x: [0, 30], y: [2, 6], pad: { l: 48, r: 16, t: 24, b: 40 } });
    return c.wrap(c.axes({ xlabel: "years to maturity", ylabel: "yield (%)", origin: false, xticks: [[2], [10], [20], [30]], yticks: [[3], [4], [5]] }) + c.curve((t) => 3 + 1.5 * (1 - Math.exp(-t / 8)), "fg-a", { from: 0.3, to: 30 }) + c.curve((t) => 5.3 - 1.4 * (1 - Math.exp(-t / 6)), "fg-b", { from: 0.3, to: 30 }) +
      c.text(10, 5.7, "blue: normal (upward-sloping)", label("fg-ta", "start", 12)) + c.text(10, 5.35, "orange: inverted (short rates above long)", label("fg-tb", "start", 12)),
      "Two stylized yield curves, a normal upward-sloping curve and an inverted downward-sloping curve, plotted against years to maturity");
  })();
  FIGURES["bonds-yields"] = [
    { section: "Key ideas", caption: "Bond prices and yields move in opposite directions; the curve bends (convexity).", svg: priceYield },
    { section: "Worked examples", caption: "A normal yield curve slopes upward; an inverted one has often come before recessions.", svg: yieldCurve },
  ];
})();
