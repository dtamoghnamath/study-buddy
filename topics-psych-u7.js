// Built-in topics (Psychology, undergraduate, batch 7: behavioral neuroscience): neurons and synapses in behavior,
// the limbic system and emotion, brain imaging methods, psychopharmacology.
(() => {
  const { chart, text, line, arrow, rect, ellipse } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "neural-signaling-plasticity-behavior",
      subject: "Psychology",
      stage: "Undergraduate",
      title: "Neural Signaling and Plasticity: How Cells Produce Behavior",
      keywords: ["neural signaling", "resting potential and threshold", "all or none spike", "myelin and conduction speed", "excitatory and inhibitory postsynaptic potentials", "temporal and spatial summation", "hebbian learning", "long term potentiation", "aplysia gill withdrawal kandel", "hubel and wiesel critical period", "london taxi drivers hippocampus", "adult neurogenesis debate"],
      theoryHeading: "Theory and evidence",
      intro: [
        "Every thought, feeling and movement depends on electrical and chemical signals in networks of nerve cells. A **neuron** receives inputs, decides whether to fire and passes a signal on to other cells. Biological psychology asks how these cell-level events add up to behavior and how experience changes them.",
        "Two levels of explanation work together. Within a neuron, signals are **electrical**: a brief reversal in the voltage across the cell membrane travels along the axon. Between neurons, the signal is usually **chemical**: transmitter molecules cross a tiny gap, the synapse, and act on the next cell.",
        "The second theme is **plasticity**: connections between neurons change with experience, which is the cell-level basis of learning and memory and also explains why early experience can have lasting effects.",
      ],
      key: [
        "**Resting potential:** at rest the inside of a neuron is about $-70$ mV compared with the outside, because of unequal distributions of ions and a pump that moves sodium out and potassium in.",
        "**Action potential:** when inputs push the membrane to the **threshold** (about $-55$ mV), sodium channels open, the voltage shoots up to about $+30$ mV and then falls back. It is **all-or-none**: its size does not depend on how strong the stimulus was, only whether it reached the threshold.",
        "**Myelin:** a fatty sheath around many axons that makes the signal jump between gaps, which raises conduction speed from about $1$ m/s to up to about $100$ m/s.",
        "**Synaptic integration:** each neuron adds up many **excitatory** inputs (which push toward firing) and **inhibitory** inputs (which push away from it). Inputs can be added over space (many synapses at once) and over time (rapid repeated inputs).",
        "**Plasticity:** synapses strengthen or weaken with use. **Long-term potentiation (LTP)** is a lasting strengthening after intense or repeated activity.",
      ],
      theory: [
        "**Firing is a decision.** A neuron does not simply relay. It integrates thousands of inputs, and the strength of a message is coded mostly by **how often** it fires and by **which** neurons fire together, not by the size of the spikes.",
        "**Chemical transmission.** An action potential arriving at the terminal opens calcium channels, calcium triggers vesicles to release transmitter into the cleft, the transmitter binds receptors on the next cell and opens or modulates ion channels, and then it is removed by **reuptake** or broken down by enzymes. The whole process takes about a millisecond.",
        "**Hebb's idea.** Donald Hebb proposed in 1949 that when one cell repeatedly helps to fire another, the connection between them strengthens, often summarized as \"cells that fire together wire together\". It offers a mechanism for associative learning.",
        "**The NMDA receptor as a coincidence detector.** A type of glutamate receptor opens only when the transmitter is present **and** the receiving cell is already depolarized, which means it can detect that two events occurred together. It is central to the induction of LTP in many brain areas.",
        "**Structure changes too.** Learning can alter the number and shape of synapses, and some brain regions change in size with use. There are sensitive periods in development when certain experiences have especially large effects.",
      ],
      proofs: [
        "**The squid giant axon (1952).** Hodgkin and Huxley used the very large axon of the squid to record the voltage during an action potential and to separate the flows of sodium and potassium ions. Their equations predicted the shape and speed of the spike and earned a Nobel Prize in 1963. They established that the action potential is a self-regenerating wave of ion movement.",
        "**Learning in a sea slug (1970s to 1980s).** Kandel and colleagues studied the gill-withdrawal reflex of the sea slug *Aplysia*, which has large and identifiable neurons. Repeated gentle touch led to **habituation** (weaker response, because less transmitter was released), and a shock to the tail led to **sensitization** (stronger response, through modulatory transmitters). Long-term sensitization needed new protein synthesis and led to more synaptic terminals on the sensory neurons (Bailey and Chen). Kandel shared the 2000 Nobel Prize for this work. It showed that simple learning changes specific synapses.",
        "**Long-term potentiation (1973).** Bliss and Lømo gave brief high-frequency stimulation to a pathway into the hippocampus of anesthetized rabbits. The response of the target cells to later single pulses was enhanced for hours. Later work showed it can last much longer and depends on the NMDA receptor. LTP is a leading model of memory formation, though evidence that it is the actual mechanism of memory in a living animal is indirect.",
        "**Blocking NMDA receptors impairs learning (1986).** Morris gave rats a drug (AP5) that blocks NMDA receptors. The rats were impaired at learning the location of a hidden platform in a pool of water and LTP was blocked in the hippocampus, while they could still swim and perform an already-learned task. This linked LTP to spatial learning, although a drug affects many processes.",
        "**Critical period in vision (1960s and 1970s).** Hubel and Wiesel closed one eye of kittens during the first weeks of life. Neurons in the visual cortex later responded poorly to the deprived eye, and the loss was largely irreversible, whereas the same deprivation in adult cats had little effect. They shared the 1981 Nobel Prize. The work showed that the development of normal connections needs experience during a sensitive period.",
        "**Experience reshapes the brain (2000, 2011).** Maguire and colleagues scanned London taxi drivers, who must memorize thousands of streets. The back part of the hippocampus was larger than in control participants and larger in drivers with more years of experience. In a later study (Woollett and Maguire, 2011), trainees who passed the exam showed an increase in the same region, while those who failed did not. The findings fit structural plasticity, though the first study alone was correlational.",
        "**Do adults make new neurons? (1998 to 2018).** Eriksson and colleagues found newly made cells in the hippocampus of people who had received a tracer during cancer treatment, supporting adult neurogenesis. Sorrells and colleagues (2018) found almost no new neurons in adult human brain tissue, while Boldrini and colleagues (2018) reported that neurogenesis continues. The question remains debated and shows the difficulty of studying human brain tissue.",
      ],
      example: [
        "A neuron at rest ($-70$ mV) has a threshold of $-55$ mV, so it needs a net depolarization of $15$ mV. If each excitatory input adds $4$ mV and each inhibitory input subtracts $2$ mV, then $5$ excitatory and $1$ inhibitory input give $5 \\times 4 - 1 \\times 2 = 18$ mV, reaching $-52$ mV, so it **fires**. $3$ excitatory and $1$ inhibitory give $12 - 2 = 10$ mV, reaching $-60$ mV, so it does **not** fire.",
        "A signal over $1$ m of unmyelinated axon at about $1$ m/s takes about $1$ s. With myelin at about $100$ m/s it takes about $0.01$ s, which is why myelination matters for movement and reflexes.",
        "A local anesthetic such as lidocaine blocks voltage-gated sodium channels in pain fibers, so action potentials cannot fire and pain signals do not reach the brain.",
      ],
      mistakes: [
        "Thinking that a **stronger stimulus** produces a **bigger** action potential. It produces more frequent ones, or recruits more neurons.",
        "Thinking that neurons touch each other. There is a **synaptic gap**, which transmitter molecules cross.",
        "Saying that \"**we use only ten percent**\" of neurons. There is no evidence for this, and most of the brain is active over a day.",
        "Believing that **LTP is proven to be the cause of memory** in every case. It is a strong model, but the evidence is partly indirect.",
      ],
      formulas: [
        "net input $= \\sum(\\text{excitatory}) - \\sum(\\text{inhibitory})$; fires if resting $+$ net $\\geq$ threshold",
        "rest $\\approx -70$ mV; threshold $\\approx -55$ mV; peak $\\approx +30$ mV",
        "conduction time $= \\dfrac{\\text{distance}}{\\text{speed}}$",
        "Hebb: repeated joint activity $\\to$ stronger connection",
      ],
      deep: {
        intro: [
          "**Glia.** Neurons are outnumbered or matched by glial cells. Oligodendrocytes make myelin in the brain and spinal cord, and Schwann cells do so in the body. Astrocytes help to regulate the chemical environment and may influence synapses.",
          "**When myelin fails.** In multiple sclerosis the immune system attacks myelin, slowing or blocking signals, which causes problems with movement, vision and sensation.",
          "**Reflexes.** In the knee-jerk reflex a sensory neuron synapses directly onto a motor neuron in the spinal cord, so the response occurs before the brain is involved.",
        ],
        key: [
          "**Glia:** support cells, some of which form myelin.",
          "**Demyelination:** loss of myelin, which slows or blocks signals.",
          "**Reflex arc:** a pathway from a sensory neuron to a motor neuron that bypasses the brain.",
        ],
        example: [
          "**Glia.** Oligodendrocytes wrap axons in the brain with myelin.",
          "**Demyelination.** Damage to myelin in the optic nerve can blur or dim vision.",
          "**Reflex.** Pulling a hand from a hot stove before feeling the pain.",
        ],
        mistakes: [
          "Treating glia as unimportant filler.",
          "Assuming damaged neurons always die rather than lose function because of myelin loss.",
          "Believing that all behavior needs the brain to decide first.",
        ],
        formulas: [
          "myelin $\\to$ saltatory conduction $\\to$ faster signals",
          "demyelination $\\to$ slowed or blocked conduction",
          "reflex arc: sensory neuron $\\to$ (interneuron) $\\to$ motor neuron",
        ],
      },
      quiz: [
        mc("Basics", "The resting potential of a neuron is about", "-70 mV", ["+70 mV", "0 mV", "-5 mV"], "Inside negative."),
        mc("Basics", "An action potential is described as all-or-none, meaning its size", "does not depend on stimulus strength once threshold is reached", ["grows with stimulus strength", "is random", "depends on myelin only"], "A strong stimulus makes more spikes."),
        mc("Key ideas", "Myelin mainly increases", "conduction speed", ["resting potential", "number of synapses", "transmitter amount"], "Saltatory conduction."),
        mc("Key ideas", "Long-term potentiation is a", "lasting strengthening of synapses", ["loss of neurons", "type of myelin", "drug"], "A model of memory."),
        mc("Worked examples", "With rest $-70$ mV, threshold $-55$ mV, excitatory inputs $+4$ mV and inhibitory $-2$ mV, does $3$ excitatory and $1$ inhibitory input make the neuron fire?", "No: net $+10$ mV only reaches $-60$ mV", ["Yes: net +15 mV", "Yes: net +12 mV", "No: net 0"], "Needs 15 mV."),
        mc("Worked examples", "A signal along a $1$ m myelinated axon at $100$ m/s takes about", "0.01 s", ["1 s", "0.1 s", "100 s"], "Distance over speed."),
        mc("Worked examples", "A local anesthetic blocks pain by blocking", "sodium channels so spikes cannot fire", ["myelin", "vision", "sleep"], "No action potentials.", true),
        mc("Theory and evidence", "Hodgkin and Huxley studied action potentials in the", "squid giant axon", ["rat hippocampus", "human cortex", "sea slug gill"], "A very large axon."),
        mc("Theory and evidence", "Hubel and Wiesel's kittens with one eye closed early in life showed", "lasting loss of cortical response to that eye", ["no change", "faster learning", "extra vision"], "A critical period."),
        mc("Theory and evidence", "The Maguire taxi driver study found the back of the hippocampus", "larger with more years of experience", ["smaller", "unchanged", "missing"], "Plasticity, though correlational at first.", true),
        mc("Common mistakes", "A stronger stimulus makes", "more frequent action potentials, not bigger ones", ["bigger action potentials", "slower ones", "no spikes"], "Rate coding."),
        mc("Common mistakes", "Neurons communicate chemically across", "a synaptic gap", ["direct contact always", "the blood", "myelin"], "Transmitter crosses it."),
        mc("Common mistakes", "The claim that humans use only $10\\%$ of their neurons is", "unsupported by evidence", ["proven", "true for adults", "true for sleep"], "A myth.", true),
        mc("Quick reference", "Repeated gentle touch leading to a weaker response in Aplysia is", "habituation", ["sensitization", "potentiation", "myelination"], "Less transmitter released."),
        mc("Quick reference", "Hebb's idea is summarized as cells that", "fire together wire together", ["rest together die together", "grow apart", "share myelin"], "Associative learning."),
      ],
    },
    {
      id: "emotion-brain-fear-reward-theories",
      subject: "Psychology",
      stage: "Undergraduate",
      title: "Emotion in the Brain: Fear, Reward and Theories of Emotion",
      keywords: ["emotion and the brain", "amygdala and fear conditioning", "patient s m amygdala damage", "low road and high road", "two factor theory of emotion", "james lange theory of emotion", "reward prediction error", "wanting versus liking", "facial feedback hypothesis", "constructed emotion theory", "basic emotions ekman", "emotion regulation reappraisal"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Emotions** are short-lived responses that combine a feeling, bodily changes, expressions and tendencies to act. The brain is central in producing and regulating them, but the details are less simple than the old idea of a single \"emotional brain\".",
        "The older idea of a **limbic system**, a ring of structures around the center of the brain thought to be the seat of emotion, has been replaced by a view in which emotion arises from **networks** that include the amygdala, the hippocampus, the hypothalamus, reward circuits and the prefrontal cortex.",
        "Psychologists also compare **theories of emotion**: whether the body's response comes before the feeling, whether the interpretation of a situation comes first and whether emotions are universal categories or constructed from simpler ingredients.",
      ],
      key: [
        "**Amygdala:** an almond-shaped structure in the temporal lobe that helps to detect threats and to learn what is dangerous. It is not the \"fear center\", because other circuits also produce fear.",
        "**Fear conditioning:** a neutral stimulus paired with a shock comes to produce fear responses. In the **low road** a fast, rough route runs from the thalamus directly to the amygdala, and in the **high road** a slower, detailed route passes through the cortex.",
        "**Reward system:** circuits using dopamine, which signal **prediction errors**: whether an outcome is better or worse than expected.",
        "**Theories:** James-Lange (the body response comes first), Cannon-Bard (feeling and body response occur together), Schachter-Singer two-factor (arousal plus a cognitive label) and appraisal theories (evaluation of the situation).",
        "**Emotion regulation:** strategies such as **reappraisal** (reinterpreting a situation) and **suppression** (hiding the expression).",
      ],
      theory: [
        "**From limbic system to networks.** Papez (1937) and MacLean (1952) proposed a limbic circuit for emotion. Later work showed that the \"limbic system\" has no clear boundaries, that its structures serve other functions such as memory, and that emotion involves many other regions.",
        "**Learning what to fear.** In fear conditioning the amygdala links the neutral stimulus with the threat. The hippocampus adds the context, and the prefrontal cortex helps to **extinguish** fear when the stimulus is no longer followed by danger. Extinction is new learning that suppresses the old association, not erasure.",
        "**Reward and learning.** A simple rule describes learning from prediction errors: $\\delta = r - V$ (reward received minus reward expected), and the expectation is updated by $V \\leftarrow V + \\alpha\\delta$, where $\\alpha$ is a learning rate. Dopamine neurons fire for unexpected rewards and signal the error, not simply pleasure.",
        "**Categories or construction?** Basic emotion theories hold that emotions such as fear, anger and joy are distinct, biologically based and universal. Constructionist theories hold that emotions are built from more basic ingredients (arousal, pleasantness) interpreted using concepts and context.",
      ],
      proofs: [
        "**Amygdala damage in monkeys (1939).** Klüver and Bucy removed the temporal lobes of monkeys, which made them unusually tame, unafraid of snakes and prone to putting objects in their mouths. Later studies traced the loss of fear to the amygdala. The work gave early evidence for a role of the amygdala in threat processing.",
        "**Patient S.M. (1994 to 2013).** S.M. has damage to both amygdalae because of a rare genetic disease. Adolphs and colleagues found that she was poor at recognizing fear in faces. Feinstein and colleagues (2011) found that she showed little fear of snakes and spiders, in a haunted house and in scary films. Yet in a later study (2013), when she and two other patients with this condition inhaled air with extra carbon dioxide, they had intense panic. Fear is therefore not only produced by the amygdala, and other circuits, such as those that sense the body, can produce it.",
        "**Fear conditioning in rats (1980s and 1990s).** LeDoux and colleagues paired a tone with a shock. Damage to the amygdala abolished the conditioned freezing response, and the direct thalamus-to-amygdala route was enough for conditioned fear of a simple tone. This led to the idea of a fast low road. LeDoux and Pine (2016) later argued that survival circuits that control defensive behavior should be separated from the conscious experience of fear.",
        "**Two-factor theory (1962).** Schachter and Singer injected participants with adrenaline and told some of them what to expect, told others nothing, and then exposed them to a confederate acting euphoric or angry. Participants who did not know why they were aroused tended to report feelings matching the confederate. The study is famous but its evidence is mixed, and later attempts to replicate its main results have not clearly succeeded.",
        "**Facial feedback (1988, 2016).** Strack, Martin and Stepper had participants hold a pen in their teeth, which makes a smile, or in their lips, which prevents one, while they rated cartoons. Those in the smile condition rated cartoons as funnier. A registered replication across $17$ laboratories (Wagenmakers and colleagues, 2016) found essentially no effect. Later studies with other methods report a small effect at most, so facial feedback is a weak influence on feelings.",
        "**Reward prediction errors (1997).** Schultz, Dayan and Montague recorded dopamine neurons in monkeys. The neurons fired to an unexpected juice reward, then to the cue that predicted it once learned, and dropped below baseline when an expected reward was omitted. The pattern matches a prediction error signal and links learning theory to brain activity.",
        "**Wanting and liking (1998).** Berridge and colleagues found that rats with almost all dopamine removed showed normal facial signs of liking sweet tastes but did not seek food. Berridge distinguished \"liking\" (pleasure) from \"wanting\" (motivation), with dopamine more involved in wanting. This helps to explain why people may crave something they no longer enjoy.",
        "**Universal expressions? (1971 to 2014).** Ekman and Friesen showed photographs of faces to people of the Fore culture in Papua New Guinea, and found that they matched expressions to emotion stories at a rate above chance. Critics noted that the task offered a forced choice among a few options. In free-sorting tasks with the Himba of Namibia (Gendron and colleagues, 2014) participants sorted faces more by pleasantness than by Western categories. Whether basic emotions are universal is still debated.",
        "**Regulating emotion (1998).** Gross showed participants a disgusting film. Those told to reappraise it as a detached observer reported less disgust, while those told to suppress their expression felt the same amount of disgust but showed greater physiological arousal. Reappraisal is generally the more effective strategy.",
      ],
      example: [
        "A rat hears a tone, then gets a mild shock, several times. Later the tone alone makes it freeze: **fear conditioning**. Playing the tone many times without shock gradually reduces the freezing: **extinction**.",
        "With $\\alpha = 0.2$ and a reward of $1$ each trial, starting from $V = 0$: the first prediction error is $\\delta = 1 - 0 = 1$ and $V = 0.2$; then $\\delta = 0.8$ and $V = 0.36$; then $\\delta = 0.64$ and $V = 0.488$. Errors shrink as the reward becomes expected.",
        "A person gets an unexpected bonus: prediction error is positive. If the usual reward fails to arrive, the error is negative and the response drops below baseline.",
      ],
      mistakes: [
        "Calling the amygdala \"the fear center\". It contributes to threat detection and learning, and fear can arise without it.",
        "Thinking that the **limbic system** is a well-defined emotional brain. The concept is mostly historical.",
        "Treating dopamine as the \"pleasure chemical\". It is more tied to **wanting** and learning from prediction errors.",
        "Assuming that **smiling makes you happy** is well established. The best evidence suggests a small effect at most.",
      ],
      formulas: [
        "prediction error: $\\delta = r - V$",
        "learning update: $V_{\\text{new}} = V + \\alpha\\,\\delta$",
        "after $n$ rewarded trials from $V = 0$: $V = 1 - (1 - \\alpha)^n$",
        "reappraisal: reinterpret the situation; suppression: hide the expression",
      ],
      deep: {
        intro: [
          "**Dimensions of emotion.** Russell's circumplex model places emotions on two dimensions, **valence** (pleasant to unpleasant) and **arousal** (calm to excited). Excited and pleasant means joy, and calm and unpleasant means sadness or boredom.",
          "**The prefrontal cortex.** The ventromedial prefrontal cortex helps to regulate emotion and extinguish fear, and damage can impair decisions that depend on emotional signals.",
          "**Anxiety and treatment.** Exposure therapy works partly through extinction, by repeated safe encounters with a feared stimulus. Because extinction does not erase the original memory, fear can return.",
        ],
        key: [
          "**Valence and arousal:** two dimensions on which emotional states can be placed.",
          "**Spontaneous recovery:** the return of an extinguished fear response after a delay.",
          "**Exposure therapy:** repeated safe contact with a feared stimulus to reduce fear.",
        ],
        example: [
          "**Valence and arousal.** Fear is unpleasant and high in arousal, contentment is pleasant and low.",
          "**Spontaneous recovery.** A phobia returns weeks after treatment ended.",
          "**Exposure.** A person afraid of dogs spends time near a calm dog, with the intensity increased gradually.",
        ],
        mistakes: [
          "Treating extinction as the erasure of the original fear memory.",
          "Assuming that suppressing emotions removes them.",
          "Assuming each emotion has a single brain location.",
        ],
        formulas: [
          "emotion state $\\approx$ (valence, arousal)",
          "extinction: new learning that competes with the old association",
          "spontaneous recovery after a delay $\\Rightarrow$ original memory still present",
        ],
      },
      quiz: [
        mc("Basics", "The amygdala is most closely linked with", "detecting threats and learning what is dangerous", ["speech production", "vision", "balance"], "But not the only fear circuit."),
        mc("Basics", "Dopamine neurons mainly signal", "reward prediction errors", ["only pleasure", "pain", "sleep"], "Schultz."),
        mc("Key ideas", "In the \"low road\" the signal goes from the", "thalamus directly to the amygdala", ["cortex to thalamus only", "amygdala to eye", "hippocampus to spine"], "Fast and rough."),
        mc("Key ideas", "In the James-Lange theory the bodily response", "comes first and leads to the feeling", ["follows the feeling", "is irrelevant", "is identical to the feeling"], "We feel afraid because we tremble."),
        mc("Worked examples", "With $\\alpha = 0.2$ and reward $1$, the first prediction error from $V = 0$ is", "1", ["0.2", "0", "0.8"], "$1 - 0$."),
        mc("Worked examples", "After three rewarded trials ($\\alpha = 0.2$, start $V = 0$), $V$ is", "0.488", ["0.6", "0.2", "1"], "$1 - 0.8^3$."),
        mc("Worked examples", "A tone repeatedly sounded without shock after conditioning gradually reduces freezing. This is", "extinction", ["sensitization", "habituation only", "reinforcement"], "New learning.", true),
        mc("Theory and evidence", "Patient S.M., with damage to both amygdalae, had intense panic when she", "inhaled air with extra carbon dioxide", ["saw a snake", "watched a horror film", "entered a haunted house"], "Fear can arise by other routes."),
        mc("Theory and evidence", "The 17-laboratory replication of the pen-in-mouth facial feedback study found", "essentially no effect", ["a large effect", "a reversed effect", "no data"], "Wagenmakers and colleagues."),
        mc("Theory and evidence", "In Gross's film study, suppression of emotional expression", "did not reduce felt disgust but raised arousal", ["removed disgust", "reduced arousal", "increased liking"], "Reappraisal worked better.", true),
        mc("Common mistakes", "The amygdala is the fear center", "is too simple: fear can arise without it", ["is fully correct", "is proven", "is true for humans only"], "Other circuits contribute."),
        mc("Common mistakes", "Dopamine is the pleasure chemical", "oversimplifies: it is more tied to wanting and prediction errors", ["is fully correct", "is true for opioids only", "is proven"], "Berridge's wanting versus liking."),
        mc("Common mistakes", "After extinction the original fear memory is", "still present and can return", ["erased", "stronger", "unrelated"], "Spontaneous recovery.", true),
        mc("Quick reference", "The two dimensions of Russell's circumplex model are valence and", "arousal", ["intelligence", "memory", "attention"], "Pleasant-unpleasant and calm-excited."),
        mc("Quick reference", "Reinterpreting a situation to change its emotional impact is", "reappraisal", ["suppression", "extinction", "conditioning"], "A regulation strategy."),
      ],
    },
    {
      id: "brain-imaging-methods-resolution-inference",
      subject: "Psychology",
      stage: "Undergraduate",
      title: "Brain Imaging Methods: EEG, fMRI, PET, TMS and Lesion Studies",
      keywords: ["brain imaging methods", "eeg and event related potentials", "fmri bold signal", "pet scans", "spatial versus temporal resolution", "transcranial magnetic stimulation", "lesion method and double dissociation", "reverse inference problem", "dead salmon fmri", "voodoo correlations", "patient hm", "seductive allure of neuroscience"],
      theoryHeading: "Theory and evidence",
      intro: [
        "Researchers use many methods to study how the living brain relates to thought and behavior. Each measures something different, and each has a trade-off between **where** and **when** it can detect activity, and between **observing** and **causing** changes.",
        "Methods fall into four kinds: those that show **structure** (such as MRI), those that record **electrical or magnetic activity** (EEG, MEG), those that track **blood flow or metabolism** (fMRI, PET) and those that **interfere** with the brain to test causal roles (lesions, TMS).",
        "Brain images are persuasive, but their interpretation needs care. The central skill is to ask what the method actually measures and what conclusions the data can support.",
      ],
      key: [
        "**EEG:** electrodes on the scalp record the summed electrical activity of many neurons with a resolution of milliseconds, but it is hard to say where in the brain the signal came from. **ERPs** average EEG responses to repeated events.",
        "**fMRI:** measures the **BOLD** signal, a change in blood oxygen linked to neural activity, with a spatial resolution of a few millimeters but a slow time resolution of seconds.",
        "**PET:** tracks a radioactive tracer to map blood flow or the binding of molecules such as dopamine receptors, with good chemical specificity but a slow time scale and exposure to radiation.",
        "**Lesion and TMS studies:** damage or temporary disruption tests whether an area is **necessary** for a function. **TMS** uses brief magnetic pulses to disrupt or stimulate a small region.",
        "**Resolution trade-off:** no single method is best in both space and time, so researchers combine methods.",
      ],
      theory: [
        "**Correlation versus causation.** Imaging methods show which regions are **active** during a task, which is correlational. A region can be active without being necessary. Lesion and stimulation methods test necessity, and combining both gives stronger evidence.",
        "**What the BOLD signal is.** Active neurons use oxygen, and the blood supply responds with a delay, so the BOLD signal peaks about $5$ seconds after neural activity. fMRI is therefore an indirect and delayed measure of neural activity.",
        "**Subtraction logic.** A typical fMRI study compares activity in a task condition with a control condition and examines the **difference**. The result depends on the choice of control, so a region that \"lights up\" is not by itself the region for a function.",
        "**Reverse inference.** Reasoning from \"this region was active\" to \"this mental process occurred\" is risky, because most regions are active in many tasks. The conclusion is only as strong as the specificity of the region's response.",
        "**Statistics at scale.** A scan has tens of thousands of measurement points (voxels), so there are many opportunities for chance findings, and corrections for multiple comparisons are essential.",
      ],
      proofs: [
        "**The lesion method (1861, 1957).** Broca described a patient who could understand speech but could say only one syllable, and at autopsy found damage in the left frontal lobe. The patient H.M. (Scoville and Milner, 1957) had both medial temporal lobes removed to treat epilepsy and afterwards could not form new long-term memories. Milner showed that he could still learn a motor skill, which indicates separate memory systems. Studies of patients like this showed which regions are necessary for a function.",
        "**Double dissociation.** If damage to region A impairs function X but not Y, and damage to region B impairs Y but not X, the two functions depend on at least partly separate systems. This logic, applied to many patients, is stronger than a single dissociation, which can reflect task difficulty.",
        "**EEG and ERPs (1929, 1980).** Berger recorded the first human EEG and described the regular alpha rhythm of about $8$ to $12$ Hz when the eyes are closed. Kutas and Hillyard (1980) recorded ERPs to sentences ending with an unexpected word (\"He spread the warm bread with socks\") and found a negative wave about $400$ ms after the word (the N400). ERPs show the timing of cognitive processes to the millisecond.",
        "**BOLD fMRI (1990 to 1997).** Ogawa and colleagues found that blood oxygenation changes can be measured with MRI, and in 1992 several groups recorded the first human fMRI of visual and motor tasks. Kanwisher and colleagues (1997) found a region of the fusiform gyrus that responded more to faces than to other objects. Such findings helped establish fMRI as the leading tool for mapping brain function.",
        "**TMS (1985).** Barker and colleagues showed that a brief magnetic pulse over the motor cortex can make a muscle twitch without surgery. Pulses over other regions can briefly disrupt processing, and repeated TMS over the prefrontal cortex is used as a treatment for depression. TMS can test a causal role, though its effects are limited to superficial regions and are not perfectly focal.",
        "**The dead salmon (2009).** Bennett and colleagues put a dead Atlantic salmon in a scanner, showed it photographs of people in social situations and analyzed the data without correction for multiple comparisons. They found \"activation\" in the salmon's brain. The point was not that scans are worthless but that testing many voxels without correction produces false positives. The study led to more careful use of corrections.",
        "**Analysis problems (2009, 2016).** Vul and colleagues (2009) argued that many reports of very high correlations between brain activity and personality were inflated, because the researchers selected voxels using the same data they then used to measure the correlation (circular analysis). Eklund, Nichols and Knutsson (2016) found that commonly used software for cluster-based inference could give false-positive rates of up to about $70\\%$ in some tests, when $5\\%$ was intended. Bugs and assumptions were corrected after this.",
        "**Large samples (2022).** Marek and colleagues analyzed thousands of participants and found that the correlations between brain measures and behavior or cognition were very small (typically around $.01$ to $.2$), so studies with a few dozen participants often cannot reliably find them. Task-based studies of individual functions can have larger effects, but small samples remain a problem.",
        "**Persuasive images (2008).** Weisberg and colleagues found that adding irrelevant neuroscience information made poor explanations of psychological phenomena seem more satisfying to non-experts. McCabe and Castel (2008) reported that brain images made reasoning seem more scientific. Later attempts found weaker or no effects of the images themselves, so the size of the effect is uncertain, though the caution about overinterpreting neuroscience remains sound.",
      ],
      example: [
        "A scan has about $100{,}000$ voxels. Testing each at $\\alpha = .05$ with no correction produces about $100{,}000 \\times .05 = 5{,}000$ false positives even if nothing is happening. A Bonferroni correction uses $.05/100{,}000 = 5 \\times 10^{-7}$ per voxel.",
        "A visual stimulus is shown at time $0$. Neural activity occurs within milliseconds, which EEG can follow, but the BOLD response in fMRI rises over a few seconds and peaks at about $5$ s.",
        "An alpha rhythm of $10$ Hz has a period of $\\dfrac{1}{10} = 0.1$ s, so there are ten cycles per second.",
      ],
      mistakes: [
        "Saying that a region **is the center** for a function because it lit up. Activity does not show necessity.",
        "Using **reverse inference** (\"the insula was active so the person must be in love\") without checking how specific the region is.",
        "Believing that **fMRI measures neurons directly**. It measures a delayed blood-oxygen signal.",
        "Treating **colorful brain images** as stronger evidence than the data warrant.",
      ],
      formulas: [
        "BOLD peak $\\approx 5$ s after neural activity",
        "expected false positives $=$ number of tests $\\times\\ \\alpha$",
        "Bonferroni: per-test $\\alpha = \\alpha_{\\text{total}} / \\text{number of tests}$",
        "period $= \\dfrac{1}{\\text{frequency}}$",
      ],
      deep: {
        intro: [
          "**Structural imaging.** CT uses X-rays and MRI uses magnetic fields to make detailed pictures of brain structure, for instance to find tumors, strokes or differences in the size of regions. Diffusion imaging traces white-matter pathways.",
          "**Decoding.** Multivoxel pattern analysis looks at patterns across many voxels and can predict, above chance, what a person is looking at, though accuracy is limited and depends on training data from the same person.",
          "**Intracranial recording.** In patients being monitored for surgery, electrodes in the brain record activity at high resolution in both space and time, which provides rare, precise data but only in clinical populations.",
        ],
        key: [
          "**Structural MRI:** shows anatomy, not activity.",
          "**Diffusion imaging:** shows the direction of white-matter tracts.",
          "**Pattern decoding:** predicts a mental state from a pattern of activity across voxels.",
        ],
        example: [
          "**Structural MRI.** A scan shows a tumor pressing on the temporal lobe.",
          "**Diffusion imaging.** Maps the bundle of axons connecting two regions.",
          "**Decoding.** A classifier trained on one session predicts whether a person was viewing a face or a house.",
        ],
        mistakes: [
          "Confusing a structural scan with a functional scan.",
          "Taking above-chance decoding as proof that a region is where the information is processed.",
          "Generalizing from patients with epilepsy to everyone without caution.",
        ],
        formulas: [
          "structure: MRI, CT; function: EEG, MEG, fMRI, PET",
          "decoding accuracy above chance (for example $50\\%$ for two classes) is needed",
          "precise space and time: intracranial recording, but only in patients",
        ],
      },
      quiz: [
        mc("Basics", "EEG records", "electrical activity from the scalp", ["blood flow", "radioactive tracers", "X-rays only"], "Millisecond timing."),
        mc("Basics", "The BOLD signal in fMRI reflects changes in", "blood oxygenation", ["electrical spikes directly", "radiation", "magnetic stimulation"], "An indirect measure."),
        mc("Key ideas", "Which method has the best time resolution?", "EEG", ["fMRI", "PET", "structural MRI"], "Milliseconds."),
        mc("Key ideas", "TMS can test whether a region is", "necessary for a function", ["only active", "structurally normal", "chemically rich"], "By disrupting it."),
        mc("Worked examples", "$100{,}000$ voxels each tested at $\\alpha = .05$ with nothing happening give about this many false positives:", "5,000", ["50", "500", "100,000"], "$100000 \\times .05$."),
        mc("Worked examples", "An alpha rhythm of $10$ Hz has a period of", "0.1 s", ["10 s", "1 s", "0.01 s"], "$1/10$."),
        mc("Worked examples", "A visual stimulus is shown at time $0$. The BOLD response typically peaks at about", "5 seconds", ["5 milliseconds", "5 minutes", "50 seconds"], "A delayed response.", true),
        mc("Theory and evidence", "The N400 found by Kutas and Hillyard is a wave after", "an unexpected word in a sentence", ["a flash of light", "a loud noise", "a touch"], "About 400 ms."),
        mc("Theory and evidence", "The dead salmon study showed the danger of", "testing many voxels without correction", ["scanning fish", "using EEG", "using small magnets"], "False positives."),
        mc("Theory and evidence", "Marek and colleagues' large-sample study found brain-behavior correlations were typically", "very small", ["very large", "always zero", "negative"], "So small samples are unreliable.", true),
        mc("Common mistakes", "A region that lights up in a task is", "not necessarily necessary for it", ["the center for it", "proven causal", "always the only region"], "Activity is correlational."),
        mc("Common mistakes", "Reasoning that a region was active, so a particular mental process occurred, is called", "reverse inference", ["subtraction", "double dissociation", "replication"], "Risky unless the region is specific."),
        mc("Common mistakes", "Brain images make explanations", "seem more convincing than they should, to some people", ["always more accurate", "irrelevant", "illegal"], "Evidence for the effect is mixed.", true),
        mc("Quick reference", "H.M. lost the ability to", "form new long-term memories", ["see", "walk", "speak"], "After medial temporal lobe removal."),
        mc("Quick reference", "A double dissociation uses damage to two regions that impair", "different functions", ["the same function", "no functions", "all functions"], "Shows separable systems."),
      ],
    },
    {
      id: "psychopharmacology-drug-action-addiction",
      subject: "Psychology",
      stage: "Undergraduate",
      title: "Psychopharmacology: How Drugs Act on the Brain and Behavior",
      keywords: ["psychopharmacology", "drug half life and steady state", "tolerance and withdrawal", "therapeutic index", "agonists antagonists and partial agonists", "blood brain barrier", "opioid receptors and naloxone", "benzodiazepines and gaba a", "balanced placebo design", "rat park experiment", "vietnam heroin study", "ketamine rapid antidepressant effect"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Psychopharmacology** studies how drugs change the brain, mood, thinking and behavior. It covers medicines for psychological disorders, and substances such as alcohol, nicotine and opioids that people use for their effects and that can lead to dependence.",
        "Two questions organize the field: what the body does to the drug (**pharmacokinetics**: absorption, distribution, metabolism and excretion) and what the drug does to the body (**pharmacodynamics**: where it acts and what that produces).",
        "This guide is for study. It does not give advice about taking or stopping any drug, which should be decided with a doctor or pharmacist.",
      ],
      key: [
        "**Receptor actions:** an **agonist** mimics a transmitter and activates a receptor, an **antagonist** blocks it, and a **partial agonist** activates it weakly. A **reuptake inhibitor** keeps the transmitter in the synapse longer.",
        "**Half-life:** the time for the amount of a drug in the body to fall by half. A steady level is reached after about **five** half-lives of regular dosing.",
        "**Dose-response and safety:** the **therapeutic index** is the lethal dose for half of animals divided by the effective dose for half ($LD_{50}/ED_{50}$). A larger index means a wider safety margin.",
        "**Tolerance, dependence and withdrawal:** with repeated use, larger doses are needed for the same effect (**tolerance**), the body adapts so that stopping causes symptoms (**withdrawal**), and **addiction** is compulsive use despite harm.",
        "**Set and setting:** expectations, mood and environment affect the effects of a drug.",
      ],
      theory: [
        "**Getting to the brain.** The route of administration changes how quickly a drug acts (inhaling and injecting are faster than swallowing). The **blood-brain barrier**, a tight lining of brain capillaries, blocks many molecules, so only drugs that can cross it, such as small fat-soluble molecules, affect the brain.",
        "**Classes and mechanisms.** **Stimulants** such as cocaine block the reuptake of dopamine and other transmitters, and amphetamine also increases release. **Alcohol** and **benzodiazepines** enhance the action of the inhibitory transmitter GABA at its A-type receptor. **Opioids** such as morphine and heroin act as agonists at mu opioid receptors, and **naloxone** is an antagonist that reverses an overdose. **SSRIs** block the reuptake of serotonin. **Antipsychotics** block dopamine D2 receptors. **Lithium** stabilizes mood in bipolar disorder by mechanisms that are not fully understood.",
        "**A delay between action and benefit.** SSRIs change serotonin levels within hours, but improvement in depression usually takes weeks, which suggests that slower adaptive changes in the brain are important.",
        "**Reward and addiction.** Most addictive drugs increase dopamine in the brain's reward circuit, including the **nucleus accumbens**. With repeated use, the circuits adapt, so that drug cues become powerful triggers for craving and ordinary rewards matter less, while control from the prefrontal cortex weakens.",
        "**Context and expectation.** Placebo effects and expectations can account for part of the response to a drug, and the environment strongly affects whether drug use continues.",
      ],
      proofs: [
        "**Dopamine and addictive drugs (1988).** Di Chiara and Imperato measured dopamine in the brains of freely moving rats. Drugs that people abuse, including cocaine, amphetamine, morphine, nicotine and alcohol, all raised dopamine in the nucleus accumbens at doses that animals will self-administer, and raised it more there than in a region involved in movement. The result linked many drugs to a common reward pathway.",
        "**Environment and addiction (1981).** In the Rat Park experiments, Alexander and colleagues found that rats living in a spacious, social colony drank less morphine solution than rats housed alone in cages. The study was cited to argue that addiction depends on the environment, but later attempts by other laboratories had mixed results, so the finding is suggestive and not settled.",
        "**Heroin in Vietnam (1974).** Robins studied U.S. soldiers who returned from Vietnam, where heroin was widely used. Of the men who had been addicted in Vietnam, only about $5\\%$ became addicted again within a year of returning. This showed that use is strongly affected by context and cues and that relapse after leaving a setting is not inevitable, though it does not mean that addiction is easy to overcome in general, since the circumstances in Vietnam were unusual.",
        "**Expectations about alcohol (1980).** In balanced placebo studies, participants were given alcohol or a placebo drink and were told that they had alcohol or not, independently. Marlatt and Rohsenow found that what people believed they had drunk influenced some social and drinking behavior, while the actual alcohol affected motor and cognitive performance. The design separates the pharmacological effect from the expectation effect.",
        "**Slow onset of antidepressants and new fast-acting drugs (2000 onward).** Berman and colleagues found that a single low dose of ketamine, which blocks NMDA receptors, improved depression within hours in a small group of patients. Later trials supported rapid effects, and a nasal spray of the related esketamine was approved in the United States in 2019 for treatment-resistant depression. Effects often fade within days to weeks, and long-term effects and risks are still being studied.",
        "**Psilocybin trials (2016 onward).** Small studies, such as the open-label study by Carhart-Harris and colleagues (2016) and a randomized trial against a waiting list by Davis and colleagues (2021), found large reductions in depression after supervised psilocybin sessions. The trials are small, hard to blind because participants can tell that they have taken a psychedelic, and often depend on psychological support, so larger trials are needed.",
        "**Medication for opioid use disorder.** A review by Sordo and colleagues (2017) found that people receiving methadone or buprenorphine maintenance treatment had about half the risk of death compared with people out of treatment, in observational studies that cannot fully rule out differences between those who stay in treatment and those who do not.",
      ],
      example: [
        "A drug with a half-life of $6$ hours is taken as a $100$ mg dose. After $6$ h about $50$ mg remains, after $12$ h about $25$ mg, after $18$ h about $12.5$ mg and after $24$ h about $6.25$ mg. With regular dosing, steady state is reached after about $5 \\times 6 = 30$ hours.",
        "A drug has $LD_{50} = 200$ mg/kg and $ED_{50} = 20$ mg/kg, so the therapeutic index is $\\dfrac{200}{20} = 10$. A drug with $ED_{50} = 20$ and $LD_{50} = 40$ has an index of $2$ and is much riskier.",
        "Naloxone is an antagonist that occupies opioid receptors more strongly than heroin, so it can quickly reverse the effects of an opioid overdose.",
      ],
      mistakes: [
        "Thinking that a drug works because it increases one chemical, such as serotonin, and treating that as a full **explanation** of the disorder.",
        "Believing that **tolerance** and **addiction** are the same thing. Tolerance is a drug adaptation, and addiction is compulsive use despite harm.",
        "Believing that **stopping a medication suddenly** is always safe, or that all withdrawal means addiction. Medical guidance is needed.",
        "Assuming that **\"natural\"** means safe or that **\"drug\"** only means illegal substances.",
      ],
      formulas: [
        "amount remaining $= A_0 \\left(\\dfrac{1}{2}\\right)^{t / t_{1/2}}$",
        "steady state after about $5\\, t_{1/2}$ of regular dosing",
        "therapeutic index $= \\dfrac{LD_{50}}{ED_{50}}$",
        "agonist: activates; antagonist: blocks; reuptake inhibitor: prolongs transmitter",
      ],
      deep: {
        intro: [
          "**Individual differences.** Genes affect how quickly drugs are metabolized, so the same dose can be too little or too much for different people, and age, other drugs and illness matter as well.",
          "**Dependence treatment.** Treatments combine medicines (such as methadone, buprenorphine or naltrexone for opioids), counseling, and social support, and they work best when they address the circumstances that sustain use.",
          "**Drug interactions.** Combining sedatives such as alcohol and benzodiazepines or opioids can multiply their effect on breathing, which is why such combinations are dangerous.",
        ],
        key: [
          "**Metabolism:** the body's chemical breakdown of a drug, mostly in the liver.",
          "**Pharmacogenetics:** how genetic differences alter drug effects.",
          "**Additive effects:** two drugs with similar actions together can have a stronger effect than either alone.",
        ],
        example: [
          "**Metabolism.** A person who breaks down a drug slowly has higher levels from the same dose.",
          "**Pharmacogenetics.** Two patients on the same dose of an antidepressant have very different blood levels.",
          "**Interaction.** Alcohol taken with a sedative increases drowsiness and breathing problems.",
        ],
        mistakes: [
          "Using a standard dose for everyone without considering individual differences.",
          "Underestimating the effect of combining sedating drugs.",
          "Treating addiction as only a failure of willpower.",
        ],
        formulas: [
          "slower metabolism $\\Rightarrow$ higher drug level for the same dose",
          "two sedatives together: effects add or multiply",
          "treatment: medication $+$ counseling $+$ social support",
        ],
      },
      quiz: [
        mc("Basics", "A drug that activates a receptor like the natural transmitter is a(n)", "agonist", ["antagonist", "reuptake inhibitor", "placebo"], "Mimics the transmitter."),
        mc("Basics", "The blood-brain barrier mainly", "blocks many molecules from entering the brain", ["speeds all drugs", "stores transmitter", "makes myelin"], "Only some drugs cross."),
        mc("Key ideas", "The time for a drug's amount in the body to fall by half is its", "half-life", ["dose", "tolerance", "therapeutic index"], "Steady state after about five."),
        mc("Key ideas", "Naloxone reverses opioid overdose because it is a(n)", "antagonist at opioid receptors", ["agonist at opioid receptors", "reuptake inhibitor", "stimulant"], "It blocks the receptors."),
        mc("Worked examples", "A $100$ mg dose with a $6$-hour half-life leaves about how much after $12$ hours?", "25 mg", ["50 mg", "12.5 mg", "0 mg"], "Two half-lives."),
        mc("Worked examples", "$LD_{50} = 200$ mg/kg and $ED_{50} = 20$ mg/kg give a therapeutic index of", "10", ["2", "0.1", "180"], "$200/20$."),
        mc("Worked examples", "With a $6$-hour half-life, steady state with regular dosing takes about", "30 hours", ["6 hours", "12 hours", "5 hours"], "About five half-lives.", true),
        mc("Theory and evidence", "Di Chiara and Imperato found that addictive drugs all raised dopamine in the", "nucleus accumbens", ["cerebellum", "retina", "spinal cord"], "A common reward pathway."),
        mc("Theory and evidence", "In Robins's study, of soldiers addicted to heroin in Vietnam, after returning home about", "5% became addicted again within a year", ["95% became addicted again", "all stopped forever", "none had used"], "Context matters."),
        mc("Theory and evidence", "Rat Park results have been", "suggestive but with mixed replications", ["fully confirmed", "ignored", "impossible"], "Not settled.", true),
        mc("Common mistakes", "Tolerance and addiction are", "different: one is adaptation, the other is compulsive use despite harm", ["the same thing", "both illegal", "both harmless"], "Distinct concepts."),
        mc("Common mistakes", "Stopping a prescribed medication suddenly is", "something to discuss with a doctor first", ["always safe", "always required", "never advisable"], "Withdrawal risks vary."),
        mc("Common mistakes", "Combining sedating drugs such as alcohol and opioids is", "dangerous because effects can multiply", ["safe", "cancelling", "useful"], "Breathing can slow."),
        mc("Quick reference", "SSRIs mainly block the reuptake of", "serotonin", ["GABA", "insulin", "glucose"], "Benefit takes weeks."),
        mc("Quick reference", "Most antipsychotic drugs block", "dopamine D2 receptors", ["opioid receptors", "serotonin reuptake only", "sodium channels"], "The dopamine hypothesis."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const spike = (() => {
    const c = chart({ x: [0, 5], y: [-98, 50], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const s = (x) => x * x * (3 - 2 * x);
    const v = (t) => (t < 1 ? -70 : t < 1.5 ? -70 + 105 * s((t - 1) / 0.5) : t < 2.5 ? 35 - 117 * s((t - 1.5) / 1) : t < 4 ? -82 + 12 * s((t - 2.5) / 1.5) : -70);
    return c.wrap(c.axes({ xlabel: "time (ms)", ylabel: "membrane voltage (mV)", origin: false, xticks: [[1], [2], [3], [4]], yticks: [[-70], [-55], [0]] }) +
      c.line(0, -55, 5, -55, "fg-grid", true) + c.curve(v, "fg-a", { from: 0, to: 5 }) +
      c.text(0.9, 20, "sodium rushes in", label("fg-tb", "end", 11)) + c.text(2.1, 18, "potassium flows out", label("fg-tc", "start", 11)) +
      c.text(4.95, -50, "threshold", label("fg-tm", "end", 10)) + c.text(0.1, -78, "resting", label("fg-tm", "start", 10)) + c.text(3.0, -92, "undershoot", label("fg-tm", "start", 10)),
      "A voltage trace of an action potential: resting at minus seventy millivolts, rising past the threshold of minus fifty five to about plus thirty five, falling below the resting level and then returning");
  })();
  const synapse = (() => {
    const steps = [["1. Spike", "reaches terminal"], ["2. Calcium", "enters"], ["3. Vesicles", "release transmitter"], ["4. Receptors", "bind it"], ["5. Cleanup:", "reuptake or enzymes"]];
    let inner = text(270, 16, "Five steps at a chemical synapse", label("fg-ta", "middle", 14));
    steps.forEach(([a, b], i) => {
      const x = 8 + i * 106;
      inner += rect(x, 36, 98, 56, i === 4 ? "fg-fill-c" : "fg-fill-a", 10) + text(x + 49, 60, a, label("fg-t", "middle", 11)) + text(x + 49, 78, b, label("fg-tm", "middle", 9));
      if (i < 4) inner += arrow(x + 99, 64, x + 105, 64, "fg-ink");
    });
    inner += text(270, 122, "The whole sequence takes about a millisecond.", label("fg-tb", "middle", 12));
    return FG.svg(inner, "Five boxes in sequence: a spike reaches the terminal, calcium enters, vesicles release transmitter, receptors bind it and the transmitter is cleared by reuptake or enzymes", { w: 540, h: 138 });
  })();
  FIGURES["neural-signaling-plasticity-behavior"] = [
    { section: "Key ideas", caption: "An action potential: all-or-none once the threshold is reached.", svg: spike },
    { section: "Worked examples", caption: "The sequence of events at a chemical synapse.", svg: synapse },
  ];

  const roads = (() => {
    const box = (x, y, w, h, t, cls) => rect(x, y, w, h, cls, 10) + text(x + w / 2, y + h / 2 + 4, t, label("fg-t", "middle", 12));
    return FG.svg(
      text(280, 16, "Two routes to the amygdala", label("fg-ta", "middle", 14)) +
      box(10, 96, 84, 40, "Stimulus", "fg-fill-b") + box(130, 96, 90, 40, "Thalamus", "fg-fill-a") + box(270, 34, 110, 40, "Cortex", "fg-fill-c") + box(410, 96, 100, 40, "Amygdala", "fg-fill-d") + box(410, 168, 100, 34, "Freeze, racing heart", "fg-fill-b") +
      arrow(96, 116, 128, 116, "fg-ink") + arrow(222, 116, 408, 116, "fg-ink") + arrow(190, 94, 268, 62, "fg-ink") + arrow(382, 58, 440, 94, "fg-ink") + arrow(460, 138, 460, 166, "fg-ink") +
      text(315, 132, "low road: fast and rough", label("fg-tb", "middle", 11)) + text(180, 54, "high road: slower, detailed", label("fg-tc", "middle", 11)),
      "A diagram of two routes from a stimulus: a direct fast route from the thalamus to the amygdala, and a slower route through the cortex to the amygdala, leading to defensive responses", { w: 560, h: 212 });
  })();
  const predError = (() => {
    const c = chart({ x: [0, 12], y: [0, 1.15], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "rewarded trials", ylabel: "value and error", origin: false, xticks: [[3], [6], [9], [12]], yticks: [[0.25], [0.5], [0.75], [1]] }) +
      c.curve((t) => 1 - Math.pow(0.8, t), "fg-a", { from: 0, to: 12 }) + c.curve((t) => Math.pow(0.8, t), "fg-b", { from: 0, to: 12 }) +
      c.text(7, 0.9, "expected reward V rises", label("fg-ta", "start", 11)) + c.text(6.2, 0.14, "prediction error shrinks", label("fg-tb", "start", 11)),
      "Two curves over rewarded trials: the expected reward rises toward one while the prediction error falls toward zero");
  })();
  FIGURES["emotion-brain-fear-reward-theories"] = [
    { section: "Key ideas", caption: "A fast, rough route and a slower, detailed route reach the amygdala.", svg: roads },
    { section: "Worked examples", caption: "With a learning rate of 0.2, prediction errors shrink as the reward becomes expected.", svg: predError },
  ];

  const resolution = (() => {
    const ticksX = [["1 ms", 80], ["10 ms", 150], ["100 ms", 220], ["1 s", 290], ["10 s", 360], ["1 min", 430]];
    const ticksY = [["10 µm", 180], ["1 mm", 130], ["1 cm", 80]];
    let inner = text(270, 16, "Spatial and temporal resolution of methods", label("fg-ta", "middle", 14)) + line(60, 200, 500, 200, "fg-ink") + line(60, 200, 60, 30, "fg-ink");
    ticksX.forEach(([t, x]) => { inner += line(x, 200, x, 205, "fg-ink") + text(x, 218, t, label("fg-tm", "middle", 10)); });
    ticksY.forEach(([t, y]) => { inner += line(55, y, 60, y, "fg-ink") + text(52, y + 4, t, label("fg-tm", "end", 10)); });
    const blob = (cx, cy, name, cls) => ellipse(cx, cy, 40, 15, cls) + text(cx, cy + 4, name, label("fg-t", "middle", 10));
    inner += blob(114, 180, "single cell", "fg-fill-c") + blob(165, 78, "EEG / MEG", "fg-fill-a") + blob(305, 126, "fMRI", "fg-fill-b") + blob(420, 108, "PET", "fg-fill-d") +
      text(280, 238, "time: finer to the left", label("fg-tm", "middle", 10)) + text(480, 40, "space: finer lower", label("fg-tm", "end", 10));
    return FG.svg(inner, "A chart with time resolution on the horizontal axis and spatial resolution on the vertical axis: single-cell recording is fine in both, EEG and MEG are fast but coarse in space, fMRI is slower with millimeter detail and PET is slowest", { w: 520, h: 248 });
  })();
  const bold = (() => {
    const c = chart({ x: [0, 25], y: [-0.5, 1.25], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const G6 = 120, G16 = 1307674368000;
    const g = (t, k, G) => Math.pow(t, k - 1) * Math.exp(-t) / G;
    const p1 = g(5, 6, G6), p2 = g(15, 16, G16);
    const h = (t) => (t <= 0 ? 0 : g(t, 6, G6) / p1 - 0.3 * g(t, 16, G16) / p2);
    return c.wrap(c.axes({ xlabel: "seconds after the stimulus", ylabel: "BOLD signal (relative)", origin: false, xticks: [[5], [10], [15], [20], [25]], yticks: [[0], [0.5], [1]] }) +
      c.line(0, 0, 25, 0, "fg-grid", true) + c.line(0, -0.5, 0, 1.25, "fg-b", true) + c.curve(h, "fg-a", { from: 0, to: 25 }) +
      c.text(0.5, -0.25, "stimulus", label("fg-tb", "start", 11)) + c.text(5.5, 1.1, "peak at about 5 s", label("fg-ta", "start", 11)) + c.text(15, -0.38, "undershoot", label("fg-tm", "middle", 10)),
      "An illustrative blood oxygen level dependent response that begins after the stimulus, peaks at about five seconds and then dips below baseline before recovering");
  })();
  FIGURES["brain-imaging-methods-resolution-inference"] = [
    { section: "Key ideas", caption: "No method is best in both space and time (approximate positions).", svg: resolution },
    { section: "Worked examples", caption: "The fMRI signal is delayed: it peaks about 5 seconds after neural activity (illustrative).", svg: bold },
  ];

  const actions = (() => {
    const rows = [["Agonist", "mimics the transmitter and activates the receptor", "morphine at opioid receptors", "fg-fill-a"], ["Antagonist", "blocks the receptor", "naloxone; antipsychotics at D2", "fg-fill-b"], ["Reuptake inhibitor", "keeps transmitter in the synapse longer", "SSRIs; cocaine", "fg-fill-c"], ["Positive modulator", "boosts the receptor's response to its transmitter", "benzodiazepines at GABA-A", "fg-fill-d"]];
    let inner = text(280, 16, "How drugs act at synapses", label("fg-ta", "middle", 14));
    rows.forEach(([a, b, c, cls], i) => {
      const y = 30 + i * 52;
      inner += rect(10, y, 140, 42, cls, 8) + text(80, y + 26, a, label("fg-t", "middle", 12)) + text(162, y + 18, b, label("fg-t", "start", 11)) + text(162, y + 34, "example: " + c, label("fg-tm", "start", 10));
    });
    return FG.svg(inner, "A table of four kinds of drug action: agonist, antagonist, reuptake inhibitor and positive modulator, with what each does and an example", { w: 560, h: 244 });
  })();
  const halfLife = (() => {
    const c = chart({ x: [0, 36], y: [0, 112], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const pts = [[0, 100], [6, 50], [12, 25], [18, 12.5], [24, 6.25]];
    return c.wrap(c.axes({ xlabel: "hours (half-life 6 h)", ylabel: "drug remaining (mg)", origin: false, xticks: [[6], [12], [18], [24], [30]], yticks: [[25], [50], [75], [100]] }) +
      c.curve((t) => 100 * Math.pow(0.5, t / 6), "fg-a", { from: 0, to: 36 }) +
      pts.map(([t, v]) => c.text(t === 0 ? 2.2 : t + 0.8, t === 0 ? 98 : v + 8, v + " mg", label("fg-tb", "start", 11))).join(""),
      "A decay curve of a drug with a six hour half life, from one hundred milligrams to fifty at six hours, twenty five at twelve, twelve and a half at eighteen and six and a quarter at twenty four");
  })();
  FIGURES["psychopharmacology-drug-action-addiction"] = [
    { section: "Key ideas", caption: "Four ways a drug can act at a synapse.", svg: actions },
    { section: "Worked examples", caption: "Half-life: the amount halves every 6 hours.", svg: halfLife },
  ];
})();
