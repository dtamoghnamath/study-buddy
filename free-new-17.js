// Free-response questions for guides added after the first library (batch 17: psychology, graduate, cognitive neuroscience).

Object.assign(FREE_RESPONSE, {
  "fmri-eeg-analysis-modeling-decoding": [
    fr(
      "Ten voxels (or tests) give the $p$ values $.001, .008, .020, .030, .041, .060, .20, .40, .60, .90$. Apply the Benjamini-Hochberg procedure at $q = .05$ and compare the result with a Bonferroni correction. When would you prefer each?",
      "Sort the $p$ values and compare the $i$th smallest with $\\dfrac{i}{m}q$ where $m = 10$: the thresholds are $.005, .010, .015, .020, .025, \\ldots$. We find the largest $i$ such that $p_{(i)} \\leq \\dfrac{i}{m}q$. For $i = 1$, $.001 \\leq .005$ holds. For $i = 2$, $.008 \\leq .010$ holds. For $i = 3$, $.020 \\leq .015$ fails, and so do $i = 4$ ($.030 > .020$), $i = 5$ ($.041 > .025$) and the rest. The largest passing rank is $2$, so the two smallest are declared discoveries.",
      "Bonferroni uses $.05/10 = .005$ for every test, so only $.001$ passes, giving one discovery. Bonferroni controls the chance of **any** false positive (family-wise error), whereas BH controls the expected **proportion** of false positives among the discoveries, which allows more discoveries when many effects are real.",
      "Use Bonferroni or other family-wise methods when a single false positive would be costly, for example when claiming that a specific region is involved in a function. Use FDR when screening many tests and one can tolerate a known fraction of false leads, as in exploratory whole-brain analysis. In either case the correction should be chosen in advance, and cluster methods should be validated, since Eklund and colleagues found that some had inflated false-positive rates.",
    ),
    fr(
      "A classifier decodes the category of a viewed object from activity in a region with $62\\%$ accuracy (chance is $50\\%$). What can and what can't be concluded, and how would you make the analysis more convincing?",
      "The result shows that the region's activity **contains information** that distinguishes the categories, if the accuracy is reliably above chance. It does not show that the brain **uses** that information in behavior, that the region is the only place the information is available, or that the representation has the same format as the category. Information could be present as a by-product, for example from low-level visual differences between the images.",
      "To make the analysis more convincing: test on data not used for training (cross-validation across runs, because trials within a run share noise), assess significance with a permutation test, control for low-level image properties, and check that other regions or a control region do not show the same accuracy.",
      "To go from information to use, one needs causal or behavioral evidence: for instance, showing that trial-by-trial decoding strength predicts behavior (as done in some studies), or that disrupting the region with TMS or lesions impairs the categorization.",
    ),
  ],
  "working-memory-models-capacity": [
    fr(
      "In a change detection task with $6$ items a participant has a hit rate of $.75$ and a false-alarm rate of $.25$. Calculate Cowan's $K$ and explain why the task is used to estimate capacity instead of memory span. What would a resource model say about the same data?",
      "Cowan's formula for a single-probe change detection task is $K = N(H - F) = 6(.75 - .25) = 3.0$, so the participant holds about three items. The formula corrects the hit rate for guessing, using the false-alarm rate.",
      "Change detection is used because brief displays of unrelated objects, with a short delay, prevent rehearsal and make chunking hard, which are ways that span tasks can overestimate capacity. Estimates with this method are usually about $3$ to $4$, in line with Cowan's focus of attention and with the plateau of the contralateral delay activity.",
      "A resource model would say that there is no fixed number of items: the memory resource is shared among all items, so each item is stored with lower precision as the set grows. Errors would be explained as noisy or imprecise memories and not as items missing entirely. Continuous-report experiments (Bays and Husain) support this, whereas mixture models (Zhang and Luck) find a mixture of precise memories and guesses that fits slots. Many researchers now favor hybrid models, and the data from change detection alone cannot decide between them.",
    ),
    fr(
      "Describe how the evidence for persistent delay activity in prefrontal cortex and the evidence for activity-silent storage differ, and what each implies about how working memory is implemented.",
      "Fuster and Alexander, and later Goldman-Rakic and colleagues, recorded neurons in the monkey prefrontal cortex that kept firing during a delay when a location or object had to be remembered, and the firing was specific to the remembered item. This suggests that information is maintained by **persistent activity**, with the neurons holding it through ongoing firing.",
      "Later work challenged the claim that persistent firing is always present: single-trial firing is often sporadic, and in some tasks the remembered content can be decoded from activity early in the delay but not later, even though the memory is still used. Mongillo, Barak and Tsodyks proposed that short-term changes in synaptic strength hold information with little spiking. Wolff and colleagues showed that a task-irrelevant impulse stimulus during the delay evoked an EEG response that contained information about the remembered item, as if a hidden synaptic trace was revealed.",
      "The implication is that working memory may use several mechanisms, active firing for items in the current focus and synaptic traces for others, which also fits ideas that only a few items are in the focus of attention. The two kinds of evidence are not incompatible, though measurement limits (single neurons versus EEG) mean the conclusions are still debated.",
    ),
  ],
  "neural-basis-of-memory-systems": [
    fr(
      "Compare the standard consolidation theory and multiple trace theory. What patterns of data would each predict for patients with hippocampal damage, and why are the data hard to interpret?",
      "The **standard theory** says that the hippocampus is needed to form memories and for a period afterwards, while connections in the neocortex gradually strengthen. After consolidation, remote memories are independent of the hippocampus. It predicts a **graded retrograde amnesia**: recent memories are lost and remote ones spared after hippocampal damage, as in Squire and Alvarez's analysis.",
      "**Multiple trace theory** (Nadel and Moscovitch) says that detailed episodic memories always depend on the hippocampus, which creates a new trace each time a memory is retrieved. It predicts that vivid episodic memories are lost at all ages after damage, while semantic or gist memory of remote events may be spared and become independent.",
      "The data are hard to interpret because the measures differ (episodic detail versus facts), patients' damage varies in extent and often includes other regions, retrograde gradients may reflect how often a memory has been rehearsed instead of its age, and imaging studies of healthy people show hippocampal activation for remote memories in some studies and not in others. Both theories have been revised, and the question is open.",
    ),
    fr(
      "Explain how Liu and colleagues' engram experiment tested whether a set of cells is sufficient to produce a memory, and describe a control or additional experiment that would be needed to claim that these cells are the engram.",
      "Mice were genetically engineered so that cells active during a time window (while the mouse was conditioned to fear a shock in chamber A) expressed a light-sensitive protein. Later, in a different chamber B where no shock had occurred, light was used to reactivate these labeled cells in the dentate gyrus. The mice froze, as if they recalled the shock. Because activating those cells produced fear behavior without the usual context, the cells are **sufficient** to evoke the memory.",
      "Additional experiments are needed to claim they are the engram. First, **necessity**: silencing the labeled cells should impair natural recall of the fear memory in chamber A, and later studies did this. Second, controls are needed to show that the effect is specific, for example that reactivating cells labeled in a neutral context does not produce freezing, that the effect depends on conditioning and that artificial activation is not simply producing fear by general stimulation.",
      "Even then, an engram probably spreads across several regions and includes strengthened connections between cells, not just the cells themselves, so the claim is that these cells are an essential part of the trace.",
    ),
  ],
  "attention-networks-biased-competition": [
    fr(
      "In an attention network test the mean reaction times were: no cue $540$ ms, double cue $500$ ms, center cue $520$ ms, spatial cue $480$ ms, congruent $480$ ms and incongruent $560$ ms. Calculate the three network scores and explain what each one measures.",
      "**Alerting** is the benefit of a warning cue without spatial information: $540 - 500 = 40$ ms. It reflects the ability to reach and maintain a state of readiness. **Orienting** is the benefit of a cue that tells where the target will appear, relative to a cue that does not: $520 - 480 = 40$ ms. It reflects selecting information from a location. **Executive control** (conflict) is the cost of incongruent flankers: $560 - 480 = 80$ ms. It reflects the ability to resolve conflict between competing responses.",
      "Each score is a **difference** between two conditions, which removes general speed. The idea is that the three scores reflect the efficiency of separate networks: right frontoparietal regions and norepinephrine for alerting, dorsal and ventral frontoparietal systems for orienting and the anterior cingulate and prefrontal cortex for conflict.",
      "A limitation is that difference scores tend to have lower reliability than the reaction times they are built from, and the test-retest reliability of the alerting and orienting scores is only moderate, so the ANT is more suitable for group comparisons than for judging individuals.",
    ),
    fr(
      "Describe the biased competition model of attention using the Moran and Desimone experiment, and say what it implies about how attention operates in visual cortex.",
      "Desimone and Duncan proposed that objects in the visual field compete for representation in the neural activity of visual areas, and that attention biases the competition toward the stimulus relevant to the current goal. Moran and Desimone recorded from neurons in monkey area V4 when two stimuli were inside the neuron's receptive field, one that the neuron preferred and one it did not.",
      "When the monkey attended to the preferred stimulus, the neuron responded strongly, but when it attended to the non-preferred stimulus at the same location, the response was much weaker, although the visual input was identical. Attention therefore changed the response so that it was determined mainly by the attended stimulus, as if the other were filtered out of the receptive field.",
      "The implication is that attention operates early in visual processing by changing neuronal responses, rather than only acting after perception, and that it works by resolving competition between stimuli. It fits with accounts in which top-down signals from frontoparietal networks bias activity in sensory cortex, though the details of the circuits are still being worked out.",
    ),
  ],
});
