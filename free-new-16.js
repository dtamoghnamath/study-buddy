// Free-response questions for guides added after the first library (batch 16: psychology, undergraduate, behavioral neuroscience).

Object.assign(FREE_RESPONSE, {
  "neural-signaling-plasticity-behavior": [
    fr(
      "A neuron rests at $-70$ mV and fires at $-55$ mV. Each excitatory input adds $4$ mV and each inhibitory input subtracts $2$ mV. Does the neuron fire when it receives $5$ excitatory and $1$ inhibitory input at once? What about $3$ and $1$? Explain what this shows about how neurons work.",
      "The neuron needs a net depolarization of $-55 - (-70) = 15$ mV. With $5$ excitatory and $1$ inhibitory input, the net change is $5 \\times 4 - 1 \\times 2 = 18$ mV, which brings the membrane to $-52$ mV, past the threshold, so it fires. With $3$ excitatory and $1$ inhibitory input the net change is $12 - 2 = 10$ mV, bringing it to $-60$ mV, which is below the threshold, so it does not fire.",
      "This shows that a neuron **integrates** many inputs, adding the excitatory and subtracting the inhibitory, and fires only if the total reaches the threshold. It is not a simple relay. Because firing is all-or-none, the neuron cannot send a partly strong message by a bigger spike. Information is carried by whether it fires, how often it fires, and which neurons fire together.",
      "The same logic applies over time: inputs arriving close together can add up (temporal summation) even when each one alone would be too small, and inputs at many synapses at once add up over space.",
    ),
    fr(
      "Describe two lines of evidence that experience changes the brain, one at the level of synapses and one at the level of larger structures, and give one limitation of each.",
      "**Synapses.** Kandel's studies of the sea slug *Aplysia* showed that a simple learned change in the gill-withdrawal reflex was due to changes at identifiable synapses: habituation reduced transmitter release, and sensitization increased it and, with long-term training, increased the number of synaptic terminals. Bliss and Lømo's long-term potentiation, a lasting increase in the response of hippocampal cells after high-frequency stimulation, is another example. A limitation is that a sea slug reflex is far simpler than human learning, and that LTP is produced by artificial stimulation, so evidence that it is the mechanism of natural memory is partly indirect.",
      "**Larger structures.** Maguire found that the back of the hippocampus was larger in London taxi drivers, who learn thousands of streets, and larger in those with more years of experience. In a later study of trainees, those who qualified showed growth in the same region and those who failed did not. A limitation is that the first study was correlational (people with larger hippocampi might choose to become drivers), the trainee study was small, and gray-matter volume does not show what changed at the cellular level.",
      "Together they suggest that the brain is plastic at many levels, although each study alone leaves room for alternative explanations.",
    ),
  ],
  "emotion-brain-fear-reward-theories": [
    fr(
      "Patient S.M. has damage to both amygdalae and seemed unafraid of snakes, spiders and haunted houses, yet she had intense panic after inhaling carbon dioxide. What does this show about the claim that the amygdala is the fear center?",
      "S.M. shows that the amygdala is important for **detecting external threats** and for the fear they evoke: she poorly recognizes fear in faces and does not show normal fear of snakes, spiders and scary situations. This fits animal studies in which amygdala damage reduces conditioned fear.",
      "However, she had intense panic when she inhaled air with extra carbon dioxide, a bodily signal of suffocation. So fear itself can be produced without an amygdala, probably through other circuits that sense the state of the body, such as brainstem and insular regions. Fear is therefore not produced by a single structure.",
      "A better description is that the amygdala is one important part of a network for threat detection and learning, and that different kinds of fear (external danger versus internal bodily threat) depend on different routes. LeDoux and Pine have also argued that circuits that control defensive behavior should be distinguished from the processes that produce the conscious feeling of fear.",
    ),
    fr(
      "Explain how a reward prediction error is calculated and updated, using $\\alpha = 0.2$ and a reward of $1$ on each trial starting from an expectation of $0$. What does this say about why a reward is less exciting when it is expected?",
      "The prediction error is the reward received minus the reward expected, $\\delta = r - V$, and the expectation is updated by $V \\leftarrow V + \\alpha\\delta$. On trial $1$: $\\delta = 1 - 0 = 1$, so $V = 0.2$. On trial $2$: $\\delta = 1 - 0.2 = 0.8$, so $V = 0.36$. On trial $3$: $\\delta = 0.64$, so $V = 0.488$. In general $V = 1 - 0.8^n$ after $n$ trials.",
      "As the reward becomes expected, the error shrinks toward zero. Schultz and colleagues found that dopamine neurons in monkeys fired to an unexpected reward, shifted their response to the cue that predicts the reward after learning, and dropped below baseline when an expected reward was omitted. This matches a prediction error signal.",
      "So a fully expected reward produces little error signal and so little learning, while a surprising reward produces a large one. This fits the idea that dopamine signals what is better or worse than expected, rather than pleasure itself, and it helps explain why novelty and surprise are rewarding.",
    ),
  ],
  "brain-imaging-methods-resolution-inference": [
    fr(
      "Compare EEG and fMRI in terms of temporal and spatial resolution. Give one research question for which EEG is better suited and one for which fMRI is better suited, and explain why.",
      "EEG records electrical activity from the scalp with a resolution of milliseconds, but because the signals are blurred by the skull and scalp, it is hard to say precisely where in the brain they come from. fMRI measures a blood-oxygen signal with a spatial resolution of a few millimeters, but the signal is slow, peaking about $5$ seconds after neural activity.",
      "EEG is better for questions about **timing**, for example when the brain first distinguishes a surprising word in a sentence: the N400 wave appears about $400$ ms after the word, which fMRI could not resolve. fMRI is better for questions about **location**, for example which part of the temporal lobe responds more to faces than to objects (the fusiform face area).",
      "Because each method is strong where the other is weak, researchers often combine them or use other methods, and use lesion or stimulation methods such as TMS to test whether a region is necessary and not merely active.",
    ),
    fr(
      "A scan includes about $100{,}000$ voxels, and a researcher tests each one at $\\alpha = .05$. Explain what goes wrong and how the dead salmon study illustrates it. What would be a better analysis?",
      "If each voxel is tested at $\\alpha = .05$ and no real activity exists, then about $100{,}000 \\times .05 = 5{,}000$ voxels will appear \"significant\" by chance alone. Reporting those as activations would be misleading.",
      "Bennett and colleagues put a dead salmon in an fMRI scanner, showed it pictures of people in social situations and analyzed the data without correction. They found a cluster of \"activation\" in the fish's brain. The study showed that uncorrected testing of many voxels yields false positives.",
      "A better analysis corrects for multiple comparisons, for example with a Bonferroni correction ($.05/100{,}000 = 5 \\times 10^{-7}$ per voxel) or with methods that control the false discovery rate or cluster-based inference, being careful that the methods are validated. Choosing regions in advance, using independent data to select and to measure, and replicating in a new sample also help.",
    ),
  ],
  "psychopharmacology-drug-action-addiction": [
    fr(
      "A drug with a half-life of $6$ hours is taken as a $100$ mg dose at time zero. How much remains after $6$, $12$ and $24$ hours, and how long does it take for regular dosing to reach a steady level? Why is half-life important in practice?",
      "The amount halves every $6$ hours: about $50$ mg after $6$ hours, $25$ mg after $12$ hours and $6.25$ mg after $24$ hours. With regular dosing the level builds up until the amount eliminated between doses equals the amount taken, which takes about five half-lives, here $5 \\times 6 = 30$ hours.",
      "Half-life matters because it determines how often a drug must be taken to maintain its effect, how long its effects and side effects last and how long it takes for the body to clear it after stopping. A drug with a short half-life may need frequent doses and can cause more noticeable withdrawal when stopped, while one with a long half-life builds up more slowly and lingers.",
      "Half-life varies between people because of differences in metabolism, which depends on genes, age, liver function and other drugs, so the same dose can have different effects in different people.",
    ),
    fr(
      "Robins found that only about $5\\%$ of soldiers addicted to heroin in Vietnam became addicted again within a year of returning to the United States, and Rat Park found rats in an enriched colony drank less morphine. What do these results suggest about addiction, and why should each be interpreted with caution?",
      "Both suggest that addiction is not determined by the drug alone: the **environment and cues** play a large role. In Vietnam, heroin was cheap and available and the environment was stressful. After returning, the cues and context changed and most men did not relapse. Rat Park suggests that animals in a stimulating, social environment are less likely to consume the drug than isolated animals.",
      "Caution is needed for several reasons. The Vietnam soldiers were not a typical group, and many had used heroin in a setting from which they could leave, and the study did not show that addiction is easy to overcome in everyday circumstances. Rat Park was one set of experiments, and later attempts to repeat it in other laboratories had mixed results, so the finding is suggestive and not settled. Rats and people also differ.",
      "Neither result shows that drugs have no effect on the brain: most addictive drugs raise dopamine in reward circuits (Di Chiara and Imperato) and repeated use changes those circuits. A good summary is that addiction results from an interaction of the drug, the person's biology and the environment.",
    ),
  ],
});
