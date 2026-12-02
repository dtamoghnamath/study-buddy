// Built-in topics: grammar and punctuation, essay writing, rhetoric and argument, literary devices.
(() => {
  const { text, line, arrow, circle, rect, poly, path, ellipse } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "grammar-punctuation",
      subject: "Writing and Language",
      stage: "High school",
      title: "Grammar and Punctuation",
      keywords: ["grammar", "punctuation", "commas", "comma rules", "semicolon", "colon", "apostrophe", "parts of speech", "subject verb agreement", "run-on sentence", "comma splice", "sentence fragment", "its and it's", "clauses", "english grammar", "sentence structure"],
      theoryHeading: "Theory and analysis",
      intro: [
        "A **sentence** needs a **subject** (who or what) and a **predicate** (what it does or is), and must express a complete thought. The eight **parts of speech** are noun, pronoun, verb, adjective, adverb, preposition, conjunction, and interjection.",
        "An **independent clause** can stand alone as a sentence. A **dependent clause** has a subject and verb but cannot stand alone because it begins with a word like *because*, *although*, or *when*.",
        "**Punctuation** shows the reader how the words are grouped. A misplaced mark can change the meaning completely.",
      ],
      key: [
        "**Commas:** after an introductory element, between items in a list, around nonessential information, and **before** a coordinating conjunction joining two independent clauses. The conjunctions are **FANBOYS**: *for, and, nor, but, or, yet, so*.",
        "**Semicolon (;)** joins two closely related independent clauses: *I studied all night; the test was easy.*",
        "**Colon (:)** follows a complete sentence to introduce a list, quotation, or explanation.",
        "**Apostrophes:** show possession (*the dog's bone*) and mark contractions (*don't*). **It's** means *it is*; **its** is possessive.",
        "**Subject-verb agreement:** a singular subject takes a singular verb: *The list of rules is long.*",
      ],
      theory: [
        "**Punctuation changes meaning.** \"Let's eat, Grandma\" and \"Let's eat Grandma\" differ only by a comma.",
        "**Restrictive versus nonrestrictive.** Information essential to identify the noun takes no commas (*The book that I bought is long*). Extra information takes commas (*My book, which I bought yesterday, is long*).",
        "**Parallelism.** Items in a list or comparison should share a form: *She likes hiking, swimming, and biking*, not *hiking, to swim, and bikes*.",
        "**Voice.** Active voice (*The dog chased the cat*) is usually clearer than passive (*The cat was chased by the dog*), though passive suits cases where the actor is unknown.",
      ],
      proofs: [
        "**The period test for semicolons.** If you can replace the semicolon with a period and both sides are complete sentences, a semicolon is correct: *I was tired. I went to bed.* becomes *I was tired; I went to bed.*",
        "**Comma splice.** Joining two independent clauses with only a comma is an error: *I was tired, I went to bed.* Fix it with a period, a semicolon, or a comma plus a conjunction: *I was tired, so I went to bed.*",
        "**The it's/its test.** Replace the word with *it is*. If the sentence still makes sense, use *it's*: *It's raining* (*It is raining*). Otherwise use *its*: *The dog wagged its tail*.",
        "**Agreement example.** In \"The box of cookies is empty\", the subject is *box* (not *cookies*), so the verb is singular.",
        "**Fragments.** \"Because it was raining.\" has a subject and verb but is a dependent clause. Attach it to an independent clause: *We stayed home because it was raining.*",
        "**Who versus whom.** Substitute *he* or *him*: if *he* fits, use *who*; if *him* fits, use *whom*. *Whom did you call?* works because *you called him*.",
      ],
      example: [
        "Correct: *We packed sandwiches, fruit, and water.* Incorrect: *We packed sandwiches fruit and water.*",
        "Correct: *I wanted to go, but it was too late.* A comma comes before *but* when it joins two independent clauses.",
        "Correct: *There are three things I need: patience, practice, and time.* The colon follows a complete sentence.",
      ],
      mistakes: [
        "Using an apostrophe to make a plural: *apple's for sale* should be *apples for sale*.",
        "Mixing up *their* (possessive), *there* (place), and *they're* (*they are*).",
        "Putting a colon directly after a verb: *My favorites are: red, blue* (remove the colon).",
      ],
      formulas: [
        "FANBOYS: for, and, nor, but, or, yet, so",
        "independent clause $+$ , $+$ conjunction $+$ independent clause",
        "semicolon: independent clause ; independent clause",
        "it's $=$ it is; its $=$ belongs to it",
        "who $\\to$ he; whom $\\to$ him",
      ],
      deep: {
        intro: [
          "**Phrase versus clause.** A phrase lacks a subject-verb pair (*in the morning*), while a clause has both (*when the sun rose*).",
          "**Sentence types:** simple (one independent clause), compound (two or more), complex (independent plus dependent), and compound-complex.",
          "**Why it matters.** Clear grammar keeps readers focused on your ideas rather than your errors.",
        ],
        key: [
          "**Dashes and parentheses** add asides: a dash gives emphasis, and parentheses play down the extra information.",
          "**Quotation marks:** use them for direct speech and short quotations, and place periods and commas inside them in American English.",
          "**Pronoun agreement:** a pronoun should match its antecedent in number, as in *Each student brought their book* (widely accepted) or *his or her book* (formal).",
        ],
        example: [
          "**Introductory comma.** *After the game, we went home.*",
          "**Nonrestrictive.** *My brother, who lives in Texas, called.* The commas show the information is extra.",
          "**Compound sentence.** *It rained; however, we went anyway.* A semicolon comes before *however* and a comma after it.",
        ],
        mistakes: [
          "Forgetting the comma after an introductory phrase.",
          "Misplacing modifiers: *Running down the street, the bus left me behind* (the bus did not run).",
          "Using *however* with only a comma: *It rained, however we went* is a comma splice.",
        ],
        formulas: [
          "simple, compound, complex, compound-complex sentences",
          "introductory element $+$ , $+$ main clause",
          "; however, $\\ldots$ joins two independent clauses",
        ],
      },
      quiz: [
        mc("Basics", "An independent clause", "can stand alone as a sentence", ["cannot stand alone", "has no subject", "has no verb"], "It expresses a complete thought."),
        mc("Basics", "The word \"it's\" means", "it is", ["belonging to it", "its own", "it was only"], "A contraction."),
        mc("Key ideas", "Which is in the FANBOYS list?", "but", ["because", "however", "although"], "For, and, nor, but, or, yet, so."),
        mc("Key ideas", "A semicolon joins", "two related independent clauses", ["a verb and a noun", "a list", "a fragment to a sentence"], "Each side must be a complete sentence."),
        mc("Worked examples", "Which sentence is correct?", "I wanted to go, but it was too late.", ["I wanted to go but, it was too late.", "I wanted to go; but it was too late.", "I wanted to go, however it was too late."], "A comma comes before *but* joining two clauses."),
        mc("Worked examples", "Which uses the colon correctly?", "I need three things: patience, practice, and time.", ["My favorites are: red and blue.", "I need: patience, practice, and time.", "I need three things; patience, practice, and time."], "A colon follows a complete sentence."),
        mc("Worked examples", "Which is correct?", "The dog wagged its tail.", ["The dog wagged it's tail.", "The dog wagged its' tail.", "The dog wagged its tail's."], "*Its* is the possessive.", true),
        mc("Theory and analysis", "\"Let's eat, Grandma\" shows that", "punctuation can change meaning", ["commas are optional", "grammar never matters", "capital letters matter most"], "Without the comma it says something else."),
        mc("Theory and analysis", "In \"The box of cookies is empty\", the verb agrees with", "box", ["cookies", "empty", "of"], "The head noun is *box*."),
        mc("Theory and analysis", "Parallelism means", "items in a list share the same form", ["every sentence has the same length", "all verbs are passive", "all words rhyme"], "*Hiking, swimming, and biking*.", true),
        mc("Common mistakes", "A comma splice joins two independent clauses with", "only a comma", ["a semicolon", "a period", "a comma and a conjunction"], "That is an error."),
        mc("Common mistakes", "The plural of \"apple\" is written", "apples", ["apple's", "apples'", "apple´s"], "No apostrophe for plurals."),
        mc("Common mistakes", "\"Because it was raining.\" is", "a sentence fragment", ["a complete sentence", "a run-on", "a question"], "It is a dependent clause.", true),
        mc("Quick reference", "Use \"whom\" when you could substitute", "him", ["he", "they", "it"], "*Whom did you call? You called him.*"),
        mc("Quick reference", "A colon should follow", "a complete sentence", ["a verb", "a preposition", "the word *because*"], "Then it introduces a list or explanation."),
      ],
    },
    {
      id: "essay-writing",
      subject: "Writing and Language",
      stage: "High school",
      title: "Essay Writing: Thesis, Structure and Revision",
      keywords: ["essay writing", "essays", "thesis statement", "thesis", "essay structure", "paragraph structure", "topic sentence", "revision", "outlining", "introduction and conclusion", "evidence and analysis", "five paragraph essay", "writing process", "plagiarism", "academic writing"],
      theoryHeading: "Theory and analysis",
      intro: [
        "An **essay** presents an argument or idea, organized so a reader can follow it. At its center is the **thesis statement**: a specific, arguable claim that the whole essay supports.",
        "A basic essay has an **introduction** (hook, context, thesis), **body paragraphs** (each making one point), and a **conclusion** (what it all means).",
        "Good writing is rewritten. The **writing process** runs from prewriting and outlining to drafting, **revising** (big changes), **editing** (sentence-level), and proofreading.",
      ],
      key: [
        "**A strong thesis** is specific, arguable (a reasonable person could disagree), and focused. *Social media is bad* is weak. *Social media's design encourages comparison, which harms teenagers' self-esteem* is strong.",
        "**Paragraph structure (PEEL):** **P**oint (a topic sentence), **E**vidence (a quote, fact, or example), **E**xplanation (analysis of how the evidence supports the point), and **L**ink (back to the thesis or onward).",
        "**Evidence needs analysis.** Never drop a quotation in without saying what it shows.",
        "**Counterargument:** acknowledge the strongest opposing view and respond to it, which makes your argument more convincing.",
        "**Cite your sources.** Using someone's words or ideas without credit is plagiarism.",
      ],
      theory: [
        "**Audience and purpose** shape tone, vocabulary, and evidence. An argument for a skeptical audience needs more proof than one for supporters.",
        "**Coherence.** Each paragraph should relate to the thesis, and transitions (*however*, *as a result*, *in contrast*) show how ideas connect.",
        "**Claim, evidence, reasoning.** An argument works when the evidence is relevant and the reasoning explains why it supports the claim.",
        "**Revision versus editing.** Revising changes ideas, organization, and evidence. Editing fixes grammar, word choice, and style. Do the first before the second.",
      ],
      proofs: [
        "**Weak and strong theses compared.** \"Pollution is a problem\" cannot be argued against. \"City governments should ban cars from downtown centers to cut air pollution\" takes a position that needs support.",
        "**A PEEL paragraph.** *Point:* Homework can reduce sleep. *Evidence:* A survey found that students with over three hours of homework slept under seven hours. *Explanation:* Since teenagers need about nine hours, long homework loads eat into necessary rest. *Link:* This shows why schools should limit homework.",
        "**The reverse outline.** After drafting, write one sentence summarizing each paragraph. If a paragraph does not support the thesis, or two repeat each other, the outline shows it.",
        "**A word budget.** For a $600$-word essay, an introduction of $80$ words, three body paragraphs of about $140$ each, and a conclusion of $100$ keeps the proportions balanced.",
        "**Why revising comes before editing.** Polishing the grammar of a paragraph you later delete wastes effort. Fixing structure first saves time.",
        "**Plagiarism check.** If a sentence is copied without quotation marks and a citation, or a paraphrase follows the original too closely, it counts as plagiarism, even when a source is listed.",
      ],
      example: [
        "Thesis: *Because school starts too early for teenagers' biology, districts should start high school after $8{:}30$ a.m.* It is specific, arguable, and gives a reason.",
        "Introduction: a hook (a surprising fact), background, then the thesis as the last sentence.",
        "Conclusion: go beyond repeating the thesis by explaining why the argument matters or what should happen next.",
      ],
      mistakes: [
        "Writing a thesis that states a fact instead of an arguable claim.",
        "Summarizing the evidence without explaining it.",
        "Introducing brand new arguments in the conclusion.",
      ],
      formulas: [
        "essay $=$ introduction $+$ body $+$ conclusion",
        "paragraph $=$ Point $+$ Evidence $+$ Explanation $+$ Link",
        "thesis $=$ specific $+$ arguable $+$ focused",
        "process: plan $\\to$ draft $\\to$ revise $\\to$ edit $\\to$ proofread",
      ],
      deep: {
        intro: [
          "**Types of essays:** argumentative (take a position), expository (explain), narrative (tell a story), and analytical (interpret a text).",
          "**Prewriting techniques:** brainstorming, freewriting, and listing help you find ideas before you commit to a thesis.",
          "**Reader's view.** A reader should be able to state your main point after reading only your introduction and the first sentence of each paragraph.",
        ],
        key: [
          "**Hooks:** a question, a surprising statistic, a short anecdote, or a bold claim can open an essay.",
          "**Quoting well:** introduce the quotation, keep it short, and follow it with your analysis.",
          "**Transitions** between paragraphs signal addition (*also*), contrast (*however*), cause (*therefore*), and example (*for instance*).",
        ],
        example: [
          "**Integrating a quote.** *The author notes that \"change is slow,\" which suggests patience is required.* The quote is short and followed by interpretation.",
          "**Transition.** *Although supporters claim X, the evidence shows Y.* This acknowledges and answers a counterargument.",
          "**Revision question.** For each paragraph ask: what point does it make, and how does it support the thesis?",
        ],
        mistakes: [
          "Starting with \"Since the dawn of time\" or other empty openers.",
          "Using long quotes in place of your own analysis.",
          "Changing the thesis in the conclusion so the essay no longer matches.",
        ],
        formulas: [
          "hook $\\to$ context $\\to$ thesis",
          "quote $\\to$ analysis",
          "conclusion: significance, not repetition",
        ],
      },
      quiz: [
        mc("Basics", "The thesis statement is", "the central arguable claim of the essay", ["a summary of the plot", "a list of sources", "the title"], "Everything else supports it."),
        mc("Basics", "In the writing process, revising comes", "before editing", ["after proofreading", "instead of drafting", "before planning"], "Fix ideas before polishing sentences."),
        mc("Key ideas", "A strong thesis is", "specific and arguable", ["a statement of fact", "very broad", "a question"], "People could disagree with it."),
        mc("Key ideas", "In PEEL, the second E stands for", "explanation", ["example", "emphasis", "ending"], "Analysis of how the evidence supports the point."),
        mc("Worked examples", "Which thesis is strongest?", "Districts should start high school after $8{:}30$ a.m. because teenagers need more sleep.", ["Sleep is important.", "School starts at $8$ a.m.", "Teenagers sleep."], "It takes a specific position with a reason."),
        mc("Worked examples", "The best place for a thesis is usually", "the end of the introduction", ["the first word of the essay", "the conclusion only", "the title page"], "It tells the reader the point."),
        mc("Worked examples", "A $600$-word essay with a $100$-word conclusion is", "reasonably balanced if the body is about $420$ words", ["unbalanced because conclusions must be $300$ words", "impossible", "invalid"], "Roughly proportional parts.", true),
        mc("Theory and analysis", "Evidence in a paragraph needs", "analysis explaining how it supports the point", ["a longer quotation", "no explanation", "a different topic"], "Don't just drop in quotes."),
        mc("Theory and analysis", "A reverse outline is made by", "summarizing each paragraph in a sentence", ["deleting the thesis", "copying the sources", "reordering the title"], "It reveals structure problems."),
        mc("Theory and analysis", "Addressing a counterargument", "strengthens the essay", ["weakens the essay", "is plagiarism", "is off topic"], "It shows you considered other views.", true),
        mc("Common mistakes", "A thesis that is just a fact", "gives nothing to argue", ["is the strongest kind", "is ideal for conclusions", "needs no support"], "It cannot be debated."),
        mc("Common mistakes", "New arguments in the conclusion", "should be avoided", ["are required", "replace the thesis", "are the hook"], "The conclusion wraps up."),
        mc("Common mistakes", "Using someone's words without quotation marks and a citation is", "plagiarism", ["paraphrasing", "revision", "a hook"], "Even if a source is listed elsewhere.", true),
        mc("Quick reference", "PEEL stands for", "Point, Evidence, Explanation, Link", ["Plan, Edit, End, Learn", "Paragraph, Essay, Edit, Link", "Point, Example, End, List"], "A paragraph structure."),
        mc("Quick reference", "Editing fixes", "grammar, word choice, and style", ["the whole argument", "the thesis topic", "the sources"], "Revising handles the big picture."),
      ],
    },
    {
      id: "rhetoric-argument",
      subject: "Writing and Language",
      stage: "High school",
      title: "Rhetoric, Argument and Logical Fallacies",
      keywords: ["rhetoric", "argument", "ethos pathos logos", "rhetorical appeals", "logical fallacies", "persuasion", "toulmin model", "syllogism", "ad hominem", "straw man", "rhetorical analysis", "critical thinking", "deductive reasoning", "inductive reasoning", "persuasive writing", "rhetorical situation"],
      theoryHeading: "Theory and analysis",
      intro: [
        "**Rhetoric** is the art of effective communication, especially persuasion. Aristotle identified three **appeals**: **ethos** (the speaker's credibility), **pathos** (emotion), and **logos** (logic and evidence).",
        "The **rhetorical situation** includes the speaker, audience, purpose, message, and context. The same message must be shaped differently for different audiences.",
        "A good **argument** has a **claim** supported by **evidence** and reasoning. A **logical fallacy** is an error in reasoning that makes an argument seem stronger than it is.",
      ],
      key: [
        "**Toulmin model:** a **claim**, **grounds** (evidence), and a **warrant** (the reasoning linking them), with optional **backing**, a **qualifier** (*usually*, *probably*), and a **rebuttal**.",
        "**Deductive** reasoning moves from general rules to specific cases and, if valid with true premises, guarantees its conclusion. **Inductive** reasoning moves from specific cases to a general claim and is only probable.",
        "**Common fallacies:** *ad hominem* (attacking the person), **straw man** (misrepresenting the view), **false dilemma** (only two options), **slippery slope** (unsupported chain of consequences), **hasty generalization**, **bandwagon**, **appeal to authority**, and **circular reasoning**.",
        "**Rhetorical devices:** **anaphora** (repeated opening words), **tricolon** (a list of three), and **antithesis** (contrasting ideas).",
        "**Kairos** is the sense of timing: a message works best at the right moment.",
      ],
      theory: [
        "**Validity versus soundness.** A deductive argument is **valid** if the conclusion follows from the premises, and **sound** if it is valid and the premises are actually true.",
        "**Burden of proof.** The person making a claim must support it. \"Prove me wrong\" shifts the burden unfairly.",
        "**Balancing the appeals.** Emotion without evidence is manipulative, and evidence with no connection to the audience may fail to persuade.",
        "**Analyzing a text.** Ask what the author wants, who the audience is, which appeals are used, and how language and structure serve the purpose.",
      ],
      proofs: [
        "**A valid and sound syllogism.** All humans are mortal. Socrates is a human. Therefore Socrates is mortal. The form is valid and both premises are true.",
        "**A valid-looking but invalid form.** All dogs are animals. All cats are animals. Therefore all dogs are cats. Both premises are true, but the conclusion does not follow, so the argument is invalid.",
        "**Spotting a straw man.** *Person A: We should spend a little more on public transit. Person B: So you want to ban cars entirely!* B misrepresents A's position to make it easy to attack.",
        "**False dilemma.** \"Either we cut all taxes or the economy will collapse\" ignores many options in between.",
        "**A Toulmin example.** Claim: *The school should start later.* Grounds: *Studies show teenagers need more sleep.* Warrant: *Schedules should fit students' needs.* Qualifier: *probably.* Rebuttal: *unless transport schedules cannot change.*",
        "**Appeals in an ad.** A charity ad using a sad photograph (pathos), a doctor's endorsement (ethos), and statistics on lives saved (logos) uses all three together.",
      ],
      example: [
        "A speech that begins \"I have a dream\" repeatedly uses anaphora to build emphasis and rhythm.",
        "\"Nine out of ten dentists recommend it\" appeals to authority (ethos), but is it from a reliable survey?",
        "\"Everyone is buying this phone, so it must be good\" is a bandwagon fallacy.",
      ],
      mistakes: [
        "Calling any disagreement an ad hominem. It is a fallacy only if it attacks the person instead of the argument.",
        "Confusing valid with true: an argument can be valid but have false premises.",
        "Relying on only one appeal, such as emotion with no evidence.",
      ],
      formulas: [
        "appeals: ethos (credibility), pathos (emotion), logos (logic)",
        "Toulmin: claim, grounds, warrant (+ backing, qualifier, rebuttal)",
        "sound $=$ valid $+$ true premises",
        "anaphora: repeated openings; tricolon: three items; antithesis: contrast",
      ],
      deep: {
        intro: [
          "**Rhetoric in daily life.** Ads, speeches, debates, and social media posts all use rhetoric to persuade.",
          "**Persuasion versus manipulation.** Persuasion respects the audience's ability to reason; manipulation exploits weaknesses.",
          "**Critical reading** asks not only what is said, but how and why it is said.",
        ],
        key: [
          "**Types of evidence:** statistics, expert testimony, examples, anecdotes, and analogies, and each has strengths and weaknesses.",
          "**Credibility checks:** who wrote it, what is their expertise, is there bias, and is the claim supported elsewhere?",
          "**Tone and diction** (word choice) signal attitude and affect the audience's response.",
        ],
        example: [
          "**Credibility.** A peer-reviewed study by researchers is usually more credible than an anonymous post.",
          "**Analogy.** \"The brain is like a muscle: it grows with exercise\" helps explain but is not proof.",
          "**Tricolon.** \"Government of the people, by the people, for the people\" uses three parallel phrases.",
        ],
        mistakes: [
          "Treating an anecdote as proof of a general claim (hasty generalization).",
          "Assuming a popular claim is true because many people believe it.",
          "Dismissing a good argument because of who said it.",
        ],
        formulas: [
          "evidence types: statistics, testimony, examples, analogies",
          "credibility: author, expertise, bias, corroboration",
          "analogy illustrates but does not prove",
        ],
      },
      quiz: [
        mc("Basics", "Ethos is an appeal to", "the speaker's credibility", ["emotion", "logic", "timing"], "Aristotle's three appeals are ethos, pathos, logos."),
        mc("Basics", "Logos is an appeal to", "logic and evidence", ["emotion", "the speaker's character", "authority only"], "Reason and facts."),
        mc("Key ideas", "In the Toulmin model, the warrant", "links the grounds to the claim", ["is the claim", "is the opposing view", "is a statistic"], "It is the underlying reasoning."),
        mc("Key ideas", "An ad hominem fallacy", "attacks the person instead of the argument", ["misstates the argument", "offers two options only", "repeats the claim"], "Latin for \"to the person\"."),
        mc("Worked examples", "\"So you want to ban cars entirely!\" in reply to \"let's fund more transit\" is a", "straw man", ["bandwagon", "slippery slope", "circular reasoning"], "It distorts the original position."),
        mc("Worked examples", "\"Either we cut all taxes or the economy will collapse\" is a", "false dilemma", ["hasty generalization", "ad hominem", "red herring"], "It ignores other options."),
        mc("Worked examples", "\"All dogs are animals; all cats are animals; so all dogs are cats\" is", "invalid", ["valid and sound", "valid but unsound", "inductive"], "The conclusion does not follow.", true),
        mc("Theory and analysis", "A sound argument is", "valid with true premises", ["valid with false premises", "invalid with true premises", "persuasive"], "Both conditions are needed."),
        mc("Theory and analysis", "Inductive reasoning gives conclusions that are", "probable, not certain", ["certain", "always false", "always valid"], "From specific cases to a general claim."),
        mc("Theory and analysis", "The burden of proof lies with", "the person making the claim", ["the audience", "the opponent only", "no one"], "\"Prove me wrong\" shifts it unfairly.", true),
        mc("Common mistakes", "Disagreeing with someone's argument is", "not automatically an ad hominem", ["always an ad hominem", "a straw man", "a bandwagon"], "It is a fallacy only if it targets the person."),
        mc("Common mistakes", "A valid argument", "can have false premises", ["always has true premises", "is always sound", "cannot be invalid"], "Validity is about form."),
        mc("Common mistakes", "Relying on emotion alone is", "weak, since evidence is missing", ["the strongest approach", "always logical", "required"], "A balance of appeals is more persuasive.", true),
        mc("Quick reference", "Anaphora is", "repeating words at the start of successive phrases", ["a list of three", "a contrast", "a question"], "As in \"I have a dream...\""),
        mc("Quick reference", "Pathos appeals to", "emotion", ["logic", "credibility", "timing"], "Feelings."),
      ],
    },
    {
      id: "literary-devices",
      subject: "Writing and Language",
      stage: "High school",
      title: "Literary Devices, Plot and Point of View",
      keywords: ["literary devices", "figurative language", "metaphor", "simile", "personification", "irony", "symbolism", "foreshadowing", "plot structure", "point of view", "theme", "imagery", "alliteration", "hyperbole", "literary analysis", "narrator", "tone and mood", "freytag"],
      theoryHeading: "Theory and analysis",
      intro: [
        "**Literary devices** are techniques writers use to create meaning, mood, and effect. **Figurative language** says one thing to mean another: a **simile** compares using *like* or *as*, a **metaphor** states that one thing *is* another, and **personification** gives human qualities to nonhuman things.",
        "Other common devices: **hyperbole** (deliberate exaggeration), **imagery** (language that appeals to the senses), **symbolism** (an object standing for an idea), **alliteration** (repeated initial sounds), and **onomatopoeia** (words that sound like their meaning).",
        "A story's **plot** is its sequence of events, and its **point of view** is who tells it.",
      ],
      key: [
        "**Plot structure (Freytag's pyramid):** **exposition** (setting and characters), **rising action** (conflict builds), **climax** (the turning point), **falling action**, and **resolution**.",
        "**Point of view:** first person (*I*), second person (*you*), third-person limited (one character's thoughts), and third-person omniscient (all characters' thoughts).",
        "**Irony:** *verbal* (saying the opposite of what is meant), *situational* (the outcome is the opposite of what is expected), and *dramatic* (the audience knows something the characters do not).",
        "**Theme** is the underlying message or idea about life, not just the topic. A topic is \"love\"; a theme is \"love can overcome prejudice\".",
        "**Foreshadowing** hints at later events, and **flashback** shows earlier events.",
      ],
      theory: [
        "**Devices create effects.** A metaphor can make an abstract idea concrete, and imagery can create mood. Analysis asks what effect a device has, not just what it is called.",
        "**Tone versus mood.** Tone is the author's attitude toward the subject, and mood is the feeling the reader gets.",
        "**Show, don't tell.** Writers often reveal character through actions, dialogue, and details rather than stating traits directly.",
        "**Unreliable narrators** tell the story in a way readers cannot fully trust, which creates tension between what is said and what is true.",
      ],
      proofs: [
        "**Simile versus metaphor.** *Her smile was as bright as the sun* (simile, uses *as*). *Her smile was the sun* (metaphor, no comparison word).",
        "**Personification.** *The wind whispered through the trees* gives the wind a human action.",
        "**Dramatic irony.** In *Romeo and Juliet*, Romeo believes Juliet is dead and kills himself while the audience knows she is only drugged, a case where the audience knows more than the character.",
        "**Situational irony.** A fire station burning down is the opposite of what we expect.",
        "**Mapping a plot.** In a typical story the conflict is introduced early, tension rises through complications, the climax is the moment of greatest tension or decision, and the falling action ties up consequences before the resolution.",
        "**Theme from evidence.** To find a theme, notice repeated images, how the main character changes, and the outcome of the central conflict, then state the lesson as a full sentence.",
      ],
      example: [
        "\"Time is a thief\" is a metaphor, and \"Peter Piper picked a peck of pickled peppers\" is alliteration.",
        "\"I've told you a million times\" is hyperbole: a deliberate exaggeration for emphasis.",
        "A green light in a story that stands for hope or desire is a symbol, as in *The Great Gatsby*.",
      ],
      mistakes: [
        "Confusing simile and metaphor. A simile uses *like* or *as*.",
        "Stating a topic instead of a theme: \"friendship\" is a topic, \"true friends support each other in hard times\" is a theme.",
        "Treating the narrator as the author. A narrator is a voice the author creates.",
      ],
      formulas: [
        "simile: A is like B; metaphor: A is B",
        "plot: exposition $\\to$ rising action $\\to$ climax $\\to$ falling action $\\to$ resolution",
        "irony: verbal, situational, dramatic",
        "theme $=$ message, not just topic",
      ],
      deep: {
        intro: [
          "**Why devices matter.** They make writing vivid and memorable and give readers more to think about than plain statements.",
          "**Sound devices:** alliteration (same starting sound), assonance (same vowel sound), and rhyme (same ending sound).",
          "**Genres:** fiction, poetry, drama, and nonfiction each use these tools differently.",
        ],
        key: [
          "**Motif:** a recurring element (an image, a phrase, a sound) that helps develop a theme.",
          "**Characterization:** direct (the narrator tells us) and indirect (we infer from actions, speech, thoughts, and others' reactions).",
          "**Allusion:** a brief reference to a well-known person, event, or text, such as calling someone \"a Scrooge\".",
        ],
        example: [
          "**Characterization.** Showing a character who always gives away her lunch reveals generosity without saying so.",
          "**Allusion.** Calling a risky plan \"a Trojan horse\" refers to the Greek myth of a deceptive gift.",
          "**Mood.** Dark, stormy imagery and short sentences create a tense, ominous mood.",
        ],
        mistakes: [
          "Naming devices without explaining their effect.",
          "Assuming a symbol has only one correct meaning. Context shapes its meaning.",
          "Confusing the setting (when and where) with the plot (what happens).",
        ],
        formulas: [
          "device $\\to$ effect on meaning, mood, or character",
          "motif: repeated element supporting a theme",
          "direct vs indirect characterization",
        ],
      },
      quiz: [
        mc("Basics", "A simile compares using", "like or as", ["nothing", "personification", "irony"], "\"Brave as a lion\"."),
        mc("Basics", "Personification gives", "human qualities to non-human things", ["animal qualities to people", "sound to words", "the opposite meaning"], "\"The wind whispered\"."),
        mc("Key ideas", "The climax of a story is", "the turning point of greatest tension", ["the introduction of characters", "the final sentence", "the setting"], "Part of Freytag's pyramid."),
        mc("Key ideas", "A narrator using \"I\" is told in", "first person", ["second person", "third person limited", "omniscient"], "The narrator is a character."),
        mc("Worked examples", "\"Time is a thief\" is a", "metaphor", ["simile", "hyperbole", "alliteration"], "No *like* or *as*."),
        mc("Worked examples", "\"I've told you a million times\" is", "hyperbole", ["understatement", "simile", "irony"], "Deliberate exaggeration."),
        mc("Worked examples", "In *Romeo and Juliet*, Romeo thinking Juliet is dead while the audience knows she is alive is", "dramatic irony", ["situational irony", "verbal irony", "a flashback"], "The audience knows more than the character.", true),
        mc("Theory and analysis", "Tone is", "the author's attitude toward the subject", ["the reader's feeling", "the plot", "the setting"], "Mood is the reader's feeling."),
        mc("Theory and analysis", "A theme is best stated as", "a message about life, in a full sentence", ["a single word", "the setting", "a character's name"], "\"Friendship\" is a topic, not a theme."),
        mc("Theory and analysis", "An unreliable narrator", "cannot be fully trusted", ["always tells the truth", "is the author", "is omniscient"], "It creates tension.", true),
        mc("Common mistakes", "A metaphor differs from a simile because it", "does not use like or as", ["uses like or as", "is longer", "is always about nature"], "It states one thing is another."),
        mc("Common mistakes", "A narrator and the author are", "not the same", ["always the same", "both characters", "both symbols"], "The narrator is a created voice."),
        mc("Common mistakes", "A good literary analysis", "explains the effect of a device", ["only lists devices", "only summarizes the plot", "avoids quotes"], "Naming is not analysis.", true),
        mc("Quick reference", "Freytag's pyramid ends with", "resolution", ["exposition", "climax", "rising action"], "After the falling action."),
        mc("Quick reference", "A recurring element that supports a theme is a", "motif", ["flashback", "simile", "climax"], "A repeated image or phrase."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const anatomy = FG.svg(
    text(240, 28, "The cat chased the mouse because it was hungry.", label("fg-t", "middle", 16)) +
    rect(40, 50, 120, 30, "fg-fill-a", 6) + text(100, 70, "subject", label("fg-ta", "middle", 12)) + rect(170, 50, 110, 30, "fg-fill-b", 6) + text(225, 70, "verb", label("fg-tb", "middle", 12)) + rect(290, 50, 140, 30, "fg-fill-c", 6) + text(360, 70, "object", label("fg-tc", "middle", 12)) +
    path("M40,92 L40,100 L430,100 L430,92", "fg-ink") + text(235, 118, "independent clause: can stand alone", label("fg-t", "middle", 12)) +
    rect(40, 140, 390, 30, "fg-fill-d", 6) + text(235, 160, "dependent clause: because it was hungry (needs the main clause)", label("fg-t", "middle", 12)) +
    text(240, 200, "A complete sentence needs an independent clause.", label("fg-tm", "middle", 12)) + text(240, 220, "Dependent clause alone → fragment", label("fg-tb", "middle", 12)),
    "A sentence broken into subject, verb and object, with its independent clause and its dependent clause marked", { w: 480, h: 236 });
  const punctChart = (() => {
    const rows = [[",", "list items, after intros, before FANBOYS joining clauses", "We bought milk, eggs, and bread."], [";", "joins two related independent clauses", "I was tired; I went to bed."], [":", "after a complete sentence, introduces a list or explanation", "I need three things: time, focus, rest."], ["'", "possession and contractions (it's = it is)", "The dog's bone; don't."]];
    let inner = text(240, 20, "Which mark when?", label("fg-ta", "middle", 14));
    rows.forEach(([m, use, ex], i) => { const y = 34 + i * 54; inner += rect(20, y, 440, 46, i % 2 ? "fg-fill-a" : "fg-fill-b", 8) + text(50, y + 32, m, label("fg-t", "middle", 28)) + text(80, y + 20, use, label("fg-t", "start", 11)) + text(80, y + 37, "e.g. " + ex, label("fg-tm", "start", 11)); });
    return FG.svg(inner, "A chart of when to use commas, semicolons, colons and apostrophes, each with an example", { w: 480, h: 256 });
  })();
  FIGURES["grammar-punctuation"] = [
    { section: "Key ideas", caption: "A sentence needs an independent clause; a dependent clause cannot stand alone.", svg: anatomy },
    { section: "Worked examples", caption: "A quick guide to the four marks that cause the most mistakes.", svg: punctChart },
  ];

  const essayShape = FG.svg(
    rect(60, 20, 360, 60, "fg-fill-a", 10) + text(240, 42, "Introduction", label("fg-ta", "middle", 14)) + text(240, 62, "hook → context → THESIS", label("fg-t", "middle", 12)) +
    [0, 1, 2].map((i) => rect(60 + i * 124, 100, 112, 80, "fg-fill-b", 10) + text(116 + i * 124, 122, `Body ${i + 1}`, label("fg-tb", "middle", 13)) + text(116 + i * 124, 142, "one point:", label("fg-t", "middle", 11)) + text(116 + i * 124, 158, "evidence + analysis", label("fg-t", "middle", 10))).join("") +
    rect(60, 200, 360, 50, "fg-fill-c", 10) + text(240, 220, "Conclusion", label("fg-tc", "middle", 14)) + text(240, 238, "what it all means, not new arguments", label("fg-t", "middle", 11)) +
    arrow(440, 56, 440, 120, "fg-b") + text(445, 94, "every", label("fg-tb", "start", 10)) + text(445, 106, "paragraph", label("fg-tb", "start", 10)) + text(445, 118, "supports", label("fg-tb", "start", 10)) + text(445, 130, "the thesis", label("fg-tb", "start", 10)),
    "The structure of an essay with an introduction ending in a thesis, three body paragraphs each making one point, and a conclusion", { w: 520, h: 260 });
  const peel = (() => {
    const layers = [["Point", "topic sentence: the claim of this paragraph", "fg-fill-a"], ["Evidence", "a fact, quote, or example", "fg-fill-b"], ["Explanation", "how the evidence proves the point", "fg-fill-c"], ["Link", "tie back to the thesis", "fg-fill-d"]];
    let inner = text(240, 20, "PEEL paragraph", label("fg-ta", "middle", 14));
    layers.forEach(([n, d, cls], i) => { const y = 34 + i * 52; inner += rect(60, y, 360, 44, cls, 10) + text(110, y + 28, n, label("fg-t", "middle", 15)) + text(200, y + 28, d, label("fg-t", "start", 11)); });
    return FG.svg(inner, "The four layers of a PEEL paragraph: point, evidence, explanation and link", { w: 480, h: 252 });
  })();
  FIGURES["essay-writing"] = [
    { section: "Key ideas", caption: "Every paragraph in an essay works toward proving the thesis.", svg: essayShape },
    { section: "Worked examples", caption: "A reliable paragraph recipe: Point, Evidence, Explanation, Link.", svg: peel },
  ];

  const rhetTriangle = FG.svg(
    poly([[240, 30], [60, 190], [420, 190]], "fg-fill-a") + circle(240, 30, 6, "fg-solid-b") + circle(60, 190, 6, "fg-solid-b") + circle(420, 190, 6, "fg-solid-b") +
    text(240, 20, "Message", label("fg-ta", "middle", 14)) + text(60, 214, "Speaker", label("fg-ta", "middle", 14)) + text(420, 214, "Audience", label("fg-ta", "middle", 14)) +
    text(240, 120, "Rhetorical situation", label("fg-t", "middle", 13)) + text(240, 140, "purpose + context", label("fg-tm", "middle", 11)) +
    text(100, 100, "ETHOS", label("fg-tb", "middle", 14)) + text(100, 116, "credibility", label("fg-tm", "middle", 10)) + text(380, 100, "PATHOS", label("fg-tb", "middle", 14)) + text(380, 116, "emotion", label("fg-tm", "middle", 10)) + text(240, 175, "LOGOS", label("fg-tb", "middle", 14)) + text(240, 190, "logic and evidence", label("fg-tm", "middle", 10)),
    "The rhetorical triangle linking speaker, audience and message, with ethos for credibility, pathos for emotion and logos for logic", { w: 480, h: 230 });
  const toulmin = (() => {
    const b = (x, y, w, t, d, cls) => rect(x, y, w, 52, cls, 8) + text(x + w / 2, y + 22, t, label("fg-t", "middle", 13)) + text(x + w / 2, y + 40, d, label("fg-tm", "middle", 10));
    return FG.svg(
      b(20, 70, 130, "Grounds", "evidence: studies on teen sleep", "fg-fill-b") + arrow(152, 96, 208, 96, "fg-ink") + b(210, 70, 130, "Claim", "start school later", "fg-fill-a") + arrow(342, 96, 358, 96, "fg-ink") + text(405, 100, "so", label("fg-tm", "middle", 12)) +
      b(85, 150, 170, "Warrant", "schedules should fit students' needs", "fg-fill-c") + line(170, 150, 170, 124, "fg-ink") + b(270, 150, 150, "Backing", "support for the warrant", "fg-fill-c") +
      b(210, 10, 130, "Qualifier", "probably", "fg-fill-d") + b(20, 10, 160, "Rebuttal", "unless buses can't change", "fg-fill-d") + line(275, 62, 275, 70, "fg-ink") + line(100, 62, 100, 70, "fg-ink") +
      text(240, 232, "The warrant is the unstated link from evidence to claim", label("fg-ta", "middle", 12)),
      "The Toulmin model of an argument showing grounds leading to a claim through a warrant, with backing, a qualifier and a rebuttal", { w: 480, h: 246 });
  })();
  FIGURES["rhetoric-argument"] = [
    { section: "Key ideas", caption: "Ethos, pathos and logos link the speaker, the audience and the message.", svg: rhetTriangle },
    { section: "Worked examples", caption: "The Toulmin model shows the parts of a complete argument, including the often-hidden warrant.", svg: toulmin },
  ];

  const plotArc = (() => {
    const pts = [[40, 190], [140, 150], [240, 50], [330, 110], [430, 160]];
    return FG.svg(
      path("M40,190 C100,170 180,90 240,50 C300,90 360,140 430,160", "fg-a") + line(40, 190, 430, 190, "fg-ink") + circle(240, 50, 6, "fg-dot") +
      line(240, 56, 240, 190, "fg-grid", true) + text(75, 210, "Exposition", label("fg-tb", "middle", 12)) + text(160, 210, "Rising action", label("fg-tb", "middle", 12)) + text(240, 36, "Climax", label("fg-ta", "middle", 14)) + text(330, 210, "Falling action", label("fg-tb", "middle", 12)) + text(425, 210, "Resolution", label("fg-tb", "middle", 12)) +
      text(75, 150, "characters and", label("fg-tm", "middle", 10)) + text(75, 162, "setting", label("fg-tm", "middle", 10)) + text(120, 110, "conflict grows", label("fg-tm", "middle", 10)) + text(335, 85, "consequences", label("fg-tm", "middle", 10)) + text(425, 140, "loose ends", label("fg-tm", "middle", 10)) + text(425, 152, "tied up", label("fg-tm", "middle", 10)),
      "Freytag's pyramid showing exposition, rising action, climax, falling action and resolution along a rising and falling line of tension", { w: 480, h: 222 });
  })();
  const devicesChart = (() => {
    const rows = [["Simile", "compares with like or as", "brave as a lion"], ["Metaphor", "says one thing is another", "time is a thief"], ["Personification", "human traits for non-human things", "the wind whispered"], ["Hyperbole", "deliberate exaggeration", "a million times"], ["Alliteration", "repeated starting sounds", "peter piper picked"], ["Irony", "meaning differs from expectation", "fire station burns down"]];
    let inner = text(240, 18, "Common literary devices", label("fg-ta", "middle", 14));
    rows.forEach(([n, d, e], i) => { const col = i % 2, row = Math.floor(i / 2), x = 14 + col * 236, y = 32 + row * 64; inner += rect(x, y, 228, 56, ["fg-fill-a", "fg-fill-b", "fg-fill-c"][row], 8) + text(x + 114, y + 18, n, label("fg-t", "middle", 13)) + text(x + 114, y + 34, d, label("fg-tm", "middle", 10)) + text(x + 114, y + 48, `"${e}"`, label("fg-ta", "middle", 10)); });
    return FG.svg(inner, "A chart of six literary devices, simile, metaphor, personification, hyperbole, alliteration and irony, each with a short definition and example", { w: 480, h: 232 });
  })();
  FIGURES["literary-devices"] = [
    { section: "Key ideas", caption: "Plot rises through conflict to a climax, then falls toward a resolution.", svg: plotArc },
    { section: "Worked examples", caption: "A quick reference of figurative devices with an example of each.", svg: devicesChart },
  ];
})();
