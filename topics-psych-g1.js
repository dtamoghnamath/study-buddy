// Built-in topics (Psychology, graduate, batch 1: cognitive neuroscience): fMRI and EEG analysis, working memory
// models, the neural basis of memory, attention networks.
(() => {
  const { chart, text, line, arrow, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "fmri-eeg-analysis-modeling-decoding",
      subject: "Psychology",
      stage: "Graduate",
      title: "fMRI and EEG Analysis: Modeling, Decoding and Inference",
      keywords: ["general linear model for fmri", "hemodynamic response function convolution", "false discovery rate", "family wise error correction", "multivoxel pattern analysis", "representational similarity analysis", "encoding models in neuroimaging", "functional connectivity", "default mode network", "eeg time frequency analysis", "source localization inverse problem", "test retest reliability of task fmri"],
      theoryHeading: "Theory and evidence",
      intro: [
        "At the graduate level the question changes from what each method measures to **how the data are turned into evidence**. An fMRI scan is a time series of about $10^5$ noisy voxels, and an EEG recording is a set of mixed signals from many sources. Every conclusion depends on a chain of modeling and statistical choices.",
        "Most analyses fall into three families: **activation** analyses (which voxels respond more in one condition than another), **multivariate** analyses (what information is carried in patterns across voxels or sensors) and **connectivity** analyses (which regions fluctuate together). Each answers a different question and has its own pitfalls.",
        "The recurring theme is that flexibility in analysis, the number of tests and the low reliability of many measures mean that apparently clear images need to be interpreted with statistical care.",
      ],
      key: [
        "**General linear model (GLM):** each voxel's time series is modeled as $y = X\\beta + \\varepsilon$, where the columns of $X$ are task regressors convolved with a **hemodynamic response function** and $\\beta$ are the effect sizes fitted at each voxel.",
        "**Preprocessing:** motion correction, slice-timing correction, normalization to a standard brain and **spatial smoothing** (often $6$ to $8$ mm FWHM) to raise the signal-to-noise ratio and to meet statistical assumptions.",
        "**Correction for many tests:** **family-wise error** (FWE) control limits the chance of any false positive, and **false discovery rate** (FDR) limits the expected proportion of false positives among the results.",
        "**Multivariate pattern analysis (MVPA):** a classifier is trained to predict a condition from the pattern across voxels, and above-chance accuracy on held-out data shows that the region carries information about it.",
        "**EEG analysis:** filtering, artifact removal (for instance with independent component analysis), epoching around events, averaging (ERPs) or time-frequency decomposition of oscillatory power and phase.",
      ],
      theory: [
        "**From neural activity to the model.** Neural events are assumed to produce a BOLD response approximately linearly, so the expected signal is the event time course convolved with a standard response function that peaks at about $5$ s. The GLM estimates how much of the observed signal each regressor explains, and a **contrast** such as $c^\\top\\beta$ tests a comparison between conditions with $t = \\dfrac{c^\\top\\hat\\beta}{\\sqrt{\\hat\\sigma^2 c^\\top (X^\\top X)^{-1} c}}$.",
        "**Inference at scale.** With $10^5$ voxels, an uncorrected threshold produces thousands of false positives. FWE methods (Bonferroni, random field theory, permutation tests) are conservative, and FDR (Benjamini-Hochberg) is more powerful when many voxels are truly active. Cluster-extent inference adds sensitivity but depends on assumptions about the smoothness of the data.",
        "**Decoding and encoding.** **Decoding** predicts the stimulus from brain activity. **Encoding** models go the other way, predicting activity from stimulus features, and are tested on new stimuli. **Representational similarity analysis** compares the geometry of patterns (how similar the response is to each pair of stimuli) across regions, models and species. These methods ask about information, not just activation, but above-chance decoding does not show that the brain uses the information.",
        "**Connectivity.** **Functional connectivity** is the correlation between regional time courses, either at rest or during a task. It is not directional or necessarily direct. **Effective connectivity** uses a model to infer influence of one region on another. Head motion, physiological noise and preprocessing choices can all produce spurious correlations.",
        "**EEG source problem.** Many different arrangements of sources inside the head can produce the same scalp potentials, so the **inverse problem** is ill-posed, and source localization needs assumptions such as smoothness or sparsity. EEG is best treated as a measure of the time course and of large-scale patterns, with spatial claims treated cautiously.",
      ],
      proofs: [
        "**The GLM for imaging (1995).** Friston and colleagues introduced the general linear model for functional imaging in the statistical parametric mapping framework, which made it possible to test hypotheses at each voxel with a common statistical machinery. Boynton and colleagues (1996) showed that the BOLD response in visual cortex is approximately linear in stimulus duration, which supported the use of convolution, though the linearity breaks down for very short or closely spaced events.",
        "**Rest has structure (1995 to 2005).** Biswal and colleagues found that spontaneous low-frequency fluctuations in the left motor cortex correlated with those in the right motor cortex at rest. Raichle and colleagues (2001) described a **default mode** of regions more active at rest than during demanding tasks, and Fox and colleagues (2005) reported that this network was anticorrelated with task-positive regions. The anticorrelation partly depends on global signal regression in preprocessing, an example of how analysis choices affect results.",
        "**Motion can mimic connectivity (2012).** Power and colleagues showed that small head movements, of a fraction of a millimeter, systematically changed measures of functional connectivity, increasing short-range correlations and decreasing long-range ones. This was a problem for studies comparing groups that differ in motion, such as children and adults or patients and controls, and led to stricter motion control.",
        "**Distributed patterns (2001, 2005).** Haxby and colleagues showed that the category of a viewed object (faces, houses, chairs) could be identified from the pattern of responses across ventral temporal cortex, even excluding the voxels that responded maximally. Kamitani and Tong (2005) decoded the orientation of a grating from V1 activity, showing that information too fine to be seen in single voxels can be recovered from patterns.",
        "**Representational geometry and encoding models (2008, 2016).** Kriegeskorte and colleagues introduced representational similarity analysis to compare brain areas and models. Huth and colleagues (2016) fitted encoding models to fMRI data while people listened to stories for hours and mapped how words with related meanings were represented across the cortex. These studies require large amounts of data per participant, and their conclusions rest on the models tested.",
        "**Controlling false discoveries (1995, 2016).** Benjamini and Hochberg proposed the FDR procedure, which controls the expected proportion of false discoveries and has more power than FWE control when many effects are real. Eklund, Nichols and Knutsson (2016) found that some widely used parametric cluster-inference methods had false-positive rates far above the nominal $5\\%$, up to about $70\\%$ in some settings, because the assumed spatial smoothness did not match real data. Permutation-based methods held the nominal rates better.",
        "**Reliability (2020).** Elliott and colleagues combined test-retest data from many studies and found that the average reliability of task-fMRI activation measures was poor, with an intraclass correlation of about $.4$ in a meta-analysis and lower in the Human Connectome Project tasks. A measure that is reliable at the group level can still be too unreliable to distinguish individuals, which limits its use for diagnosis or for studies of individual differences.",
        "**Source localization (1853 onward).** Helmholtz showed that the distribution of electric sources within a conductor cannot be determined uniquely from the potentials on its surface. Modern methods get around this by adding constraints, and their accuracy depends on how realistic the head model is. This is why spatial claims from EEG alone are limited.",
      ],
      example: [
        "**Benjamini-Hochberg.** There are $m = 10$ tests with $p$ values $.001, .008, .020, .030, .041, .060, .20, .40, .60, .90$ and $q = .05$. The $i$th smallest is compared with $\\dfrac{i}{m}q$: $.005$, $.010$, $.015$, $.020$, ... The largest $i$ with $p_{(i)} \\leq \\dfrac{i}{m}q$ is $i = 2$ ($.008 \\leq .010$), so the two smallest are declared discoveries. Bonferroni ($.05/10 = .005$) would only accept the first.",
        "**A contrast.** If $\\hat\\beta_A = 1.2$ and $\\hat\\beta_B = 0.7$ with a standard error of the difference of $0.25$, then $t = \\dfrac{1.2 - 0.7}{0.25} = 2.0$.",
        "**Decoding.** A classifier distinguishing two categories from a region achieves $62\\%$ accuracy on held-out trials, where chance is $50\\%$. Whether this is above chance must be tested (for example with a permutation test), and the result says the region contains information, not that the brain uses it.",
      ],
      mistakes: [
        "Selecting voxels using the same data used to estimate effects (**circular analysis**), which inflates effects.",
        "Interpreting **a lack of activation** in a contrast as a lack of involvement. Both conditions could activate the region equally.",
        "Treating a **functional connectivity** correlation as evidence of direct communication or of direction.",
        "Assuming **above-chance decoding** means the information is used by the brain.",
        "Ignoring **head motion** and other confounds when comparing groups.",
      ],
      formulas: [
        "GLM: $y = X\\beta + \\varepsilon$, with $\\hat\\beta = (X^\\top X)^{-1} X^\\top y$",
        "contrast: $t = \\dfrac{c^\\top\\hat\\beta}{\\sqrt{\\hat\\sigma^2\\, c^\\top (X^\\top X)^{-1} c}}$",
        "Benjamini-Hochberg: find the largest $i$ with $p_{(i)} \\leq \\dfrac{i}{m}\\,q$ and reject all smaller",
        "Bonferroni: $\\alpha_{\\text{per test}} = \\alpha / m$",
      ],
      deep: {
        intro: [
          "**Cross-validation.** Decoding must be tested on data not used for training. If the same trials are used for both, accuracy is inflated. Data from the same session may also share noise, so folds should be split by run.",
          "**Time-frequency analysis.** EEG oscillations are summarized by power and phase in frequency bands such as theta ($4$ to $8$ Hz), alpha ($8$ to $12$ Hz) and gamma ($30$ Hz and above). Wavelet transforms give power as a function of time and frequency.",
          "**Open practices.** Sharing data and code, preregistering analyses and using standard pipelines help to reduce the number of analysis choices available to a researcher, which was found in some studies to change results.",
        ],
        key: [
          "**Cross-validation:** testing a model on data it was not trained on.",
          "**Power and phase:** the strength and timing of an oscillation at a frequency.",
          "**Analytic flexibility:** the many defensible choices in a pipeline that can change a result.",
        ],
        example: [
          "**Cross-validation.** Train on runs $1$ to $4$ and test on run $5$, then rotate.",
          "**Power.** Alpha power over visual cortex rises when the eyes are closed.",
          "**Flexibility.** Different groups analyzing the same dataset reached different conclusions about some hypotheses (Botvinik-Nezer and colleagues, 2020).",
        ],
        mistakes: [
          "Using the same data to choose features and test the classifier.",
          "Splitting trials randomly when trials within a run are correlated.",
          "Reporting results from one pipeline without testing the robustness.",
        ],
        formulas: [
          "cross-validated accuracy $=$ mean accuracy on held-out folds",
          "chance level for $k$ balanced classes $= 1/k$",
          "power in a band $\\propto$ squared amplitude of the oscillation",
        ],
      },
      quiz: [
        mc("Basics", "In a GLM analysis, task regressors are convolved with the", "hemodynamic response function", ["EEG alpha rhythm", "skull conductivity", "classifier weights"], "The BOLD response shape."),
        mc("Basics", "Spatial smoothing of fMRI data mainly", "raises the signal-to-noise ratio", ["removes motion", "gives timing", "reveals sources"], "At a cost of spatial detail."),
        mc("Key ideas", "FDR control limits", "the expected proportion of false positives among discoveries", ["the chance of any false positive", "the number of voxels", "the smoothing"], "Versus FWE."),
        mc("Key ideas", "Multivariate pattern analysis asks whether", "a pattern across voxels carries information about a condition", ["one voxel is active", "a region is large", "the scanner is stable"], "Decoding."),
        mc("Worked examples", "With $m = 10$ tests and $q = .05$, the second smallest $p$ is compared with", ".010", [".005", ".050", ".020"], "$(2/10)(.05)$."),
        mc("Worked examples", "Bonferroni with $10$ tests at $.05$ uses a per-test threshold of", ".005", [".05", ".5", ".0005"], "$.05/10$."),
        mc("Worked examples", "If $\\hat\\beta_A = 1.2$, $\\hat\\beta_B = 0.7$ and the standard error of the difference is $0.25$, $t$ is", "2.0", ["0.5", "4.8", "0.2"], "$0.5/0.25$.", true),
        mc("Theory and evidence", "Power and colleagues found that head motion", "changed functional connectivity estimates systematically", ["had no effect", "only affected EEG", "only affected structural scans"], "A confound in group comparisons."),
        mc("Theory and evidence", "Eklund, Nichols and Knutsson found some cluster inference methods had false positive rates", "far above the nominal 5%", ["exactly 5%", "far below 5%", "0%"], "Up to about 70% in some settings."),
        mc("Theory and evidence", "Elliott and colleagues found task-fMRI measures typically had", "poor test-retest reliability", ["perfect reliability", "no variance", "reliability above .95"], "ICC about .4.", true),
        mc("Common mistakes", "Choosing voxels from the same data used to estimate effects is", "circular and inflates effects", ["unbiased", "required", "cross-validation"], "Needs independent data."),
        mc("Common mistakes", "Above-chance decoding from a region shows that", "the region contains information, not that the brain uses it", ["the brain uses the information", "the region causes the behavior", "the effect is large"], "Information is not use."),
        mc("Common mistakes", "A functional connectivity correlation shows", "co-fluctuation, not direct or directional communication", ["direct communication", "causal influence", "anatomical wiring"], "Many routes can produce it.", true),
        mc("Quick reference", "The EEG inverse problem is", "ill-posed: many sources can give the same scalp pattern", ["solved exactly", "irrelevant", "only for fMRI"], "Helmholtz."),
        mc("Quick reference", "Chance accuracy for a balanced classifier with $4$ classes is", "25%", ["50%", "4%", "100%"], "$1/4$."),
      ],
    },
    {
      id: "working-memory-models-capacity",
      subject: "Psychology",
      stage: "Graduate",
      title: "Working Memory Models: Multicomponent, Embedded Processes and Capacity",
      keywords: ["multicomponent model of working memory", "phonological loop and visuospatial sketchpad", "episodic buffer", "embedded processes model of cowan", "capacity limit of four chunks", "slot versus resource models of capacity", "change detection task capacity", "contralateral delay activity", "persistent delay period activity", "activity silent storage", "articulatory suppression", "individual differences in capacity and attention control"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Working memory** is the system that holds and manipulates a small amount of information over seconds, and supports reasoning, comprehension and planning. A central question is what its **structure** is, how its **capacity** is limited and how it is implemented in the brain.",
        "Models differ in whether working memory is a separate set of specialized stores (Baddeley and Hitch) or the activated part of long-term memory under a limited focus of attention (Cowan), and in whether capacity limits come from a fixed number of **slots** or from a limited **resource** shared among items.",
        "These questions have been tested with behavioral experiments, neuropsychology, neuroimaging, electrophysiology and computational models, and the field has become more cautious about simple answers.",
      ],
      key: [
        "**Multicomponent model:** a **central executive** controls attention and coordinates two storage systems, the **phonological loop** (verbal and acoustic information) and the **visuospatial sketchpad**, plus (since $2000$) an **episodic buffer** that binds information from different sources and from long-term memory.",
        "**Embedded processes model (Cowan):** working memory is the part of long-term memory that is currently activated, with a **focus of attention** limited to about **four** chunks.",
        "**Capacity:** Miller's \"seven plus or minus two\" (1956) is now generally thought to reflect chunking, with the pure capacity closer to **three to four** items.",
        "**Slot versus resource models:** slots store a few items with high precision. Resource models share a fixed pool across all items, so precision falls as more items are held.",
        "**Neural signatures:** persistent firing in prefrontal and parietal cortex during delays, a **contralateral delay activity** in EEG that grows with the number of items held, and oscillations in theta and gamma bands.",
      ],
      theory: [
        "**Evidence for separable stores.** Verbal and visuospatial tasks interfere with others of the same kind more than with each other, and patients show selective impairments. The phonological loop is characterized by the **phonological similarity effect** (similar-sounding words are harder to remember), the **word-length effect** (memory span depends on how long words take to say) and **articulatory suppression** (repeating an irrelevant word removes these effects and impairs rehearsal).",
        "**Capacity and chunking.** What counts as an item depends on prior knowledge: letters grouped into familiar acronyms count as fewer chunks. To measure capacity, researchers use tasks in which rehearsal and chunking are blocked, such as visual change detection. Capacity estimates computed from change detection are usually $K \\approx 3$ to $4$.",
        "**Slots or resources?** Experiments with continuous report (reproducing a color or orientation) found that precision falls as the set size increases, which supports resources. Mixture models (Zhang and Luck) suggest that the data are a mix of precise memories and random guesses, which supports slots. Hybrid models with a limited number of items each given a variable resource fit well, and the debate is not settled.",
        "**How is information held?** Classic work showed persistent delay-period firing in the prefrontal cortex. More recent findings show that the content can be decoded from sensory areas even when firing drops back to baseline, which suggests that short-term synaptic changes (**activity-silent** storage) hold the information in addition to or instead of persistent firing.",
        "**Why it matters.** Individual differences in working memory capacity predict performance on tests of reasoning and the ability to control attention in the face of distraction, though the causal direction is debated and the correlations depend on how capacity is measured.",
      ],
      proofs: [
        "**The magical number (1956).** Miller reviewed span tasks and noted that people can hold about seven items, whether digits, letters or words, and argued that the unit is the **chunk**. Later work (Cowan, 2001) argued that when chunking and rehearsal are controlled, the limit is about four chunks, a revision based on many different paradigms.",
        "**The multicomponent model (1974, 1975, 2000).** Baddeley and Hitch proposed the model after dual-task experiments showed that loading memory with digits did not impair reasoning as much as a single store would predict. Baddeley, Thomson and Buchanan (1975) found that the number of words recalled was about the number that could be spoken in roughly two seconds, so short words were recalled better than long ones. The episodic buffer was added in $2000$ to explain how information from several sources is bound together.",
        "**Capacity of visual objects (1997).** Luck and Vogel presented arrays of colored squares, followed by a second array in which one square might have changed. Accuracy was near perfect for up to about $3$ or $4$ items and declined beyond that. When objects had several features, such as color and orientation, people could remember about the same number of objects, which suggested that capacity is limited by the number of objects, not features, though later work found that more features reduce precision.",
        "**Resources and precision (2008).** Bays and Husain asked people to recall the orientation of a number of bars and found that the error grew steadily with the number of items, with no sharp limit at three or four, and argued for a continuous resource. Zhang and Luck (2008) modeled the same kind of data as a mixture of a small number of high-precision memories and guesses, and found evidence that fits slots. Subsequent analyses have shown that both models fit part of the data.",
        "**Neural correlates of load (2004).** Vogel and Machizawa recorded EEG while people held items in one visual hemifield. The negative slow wave contralateral to the attended hemifield (CDA) increased as the number of items rose up to about three or four and then leveled off, and its asymptote predicted individual differences in capacity. This gave a neural measure that matches behavior.",
        "**Delay activity (1971 to 1995).** Fuster and Alexander found neurons in the monkey prefrontal cortex that kept firing during a delay in which an item had to be remembered. Goldman-Rakic and colleagues showed that such activity was specific to the location being remembered. This was taken as the neural basis of working memory, but the sustained firing in single trials is sometimes more variable and bursty than the average suggests.",
        "**Activity-silent memory (2008 to 2017).** Mongillo, Barak and Tsodyks proposed that short-term synaptic facilitation could hold information with little spiking. Wolff and colleagues (2017) presented a task-irrelevant impulse stimulus during a delay, which evoked an EEG response containing information about the remembered item even when ongoing activity did not, which is consistent with a hidden, synaptic trace. These results suggest that working memory content can be held in several ways.",
        "**Capacity and attention control (2003 onward).** Kane and Engle found that people with low working memory capacity made more errors in a Stroop task with many congruent trials, as if they forgot the goal, and that individual differences in capacity were related to the control of attention. Latent-variable studies found moderate to strong correlations between working memory capacity and fluid intelligence, and debates continue about whether attention control or storage capacity explains the link.",
      ],
      example: [
        "**Cowan's K.** In a change detection task with set size $N = 6$, a participant has a hit rate $H = .75$ and a false-alarm rate $F = .25$. Then $K = N(H - F) = 6(.75 - .25) = 3.0$ items.",
        "**The loop.** If a person can say about $3$ words per second and the loop holds about $2$ seconds of speech, then the span is about $3 \\times 2 = 6$ words. Longer words, which are said more slowly, would give a smaller span.",
        "**Chunking.** The digits $1\\,4\\,9\\,2\\,1\\,7\\,7\\,6$ are $8$ items, but a person who recognizes the years $1492$ and $1776$ holds only $2$ chunks.",
      ],
      mistakes: [
        "Treating Miller's seven as **the** capacity limit, without noting chunking.",
        "Saying that working memory is \"short-term memory\" with a new name. The modern concept includes manipulation and attentional control.",
        "Assuming that **persistent firing** is the only mechanism for holding information.",
        "Assuming that capacity differences cause differences in intelligence, although they are correlated.",
      ],
      formulas: [
        "Cowan's $K = N(H - F)$ for single-probe change detection",
        "Pashler's $K = N\\,\\dfrac{H - F}{1 - F}$ for whole-display change detection",
        "span $\\approx$ speaking rate $\\times$ loop duration (about $2$ s)",
        "mixture model: response $=$ precise memory with probability $p$, random guess with probability $1 - p$",
      ],
      deep: {
        intro: [
          "**Individual differences and training.** Training on working memory tasks improves performance on those tasks, but meta-analyses find little evidence that it transfers to broader cognitive abilities such as reasoning, so claims for such \"brain training\" should be treated with caution.",
          "**Development and aging.** Capacity increases through childhood and declines in older age, partly through slower processing and a weaker ability to ignore distraction.",
          "**Working memory in clinical conditions.** Deficits are found in schizophrenia, in ADHD and in some forms of anxiety, where worry may occupy the limited resources.",
        ],
        key: [
          "**Near and far transfer:** improvement on trained tasks versus on different, untrained abilities.",
          "**Processing speed:** the rate of basic mental operations, which declines in later life.",
          "**Attentional control:** the ability to maintain goals and resist distraction.",
        ],
        example: [
          "**Near transfer.** Practice on a digit span task raises digit span.",
          "**Far transfer.** Does the same practice raise reading comprehension? Meta-analyses find little.",
          "**Attentional control.** Staying on task in a noisy room.",
        ],
        mistakes: [
          "Assuming that gains on trained tasks mean broader improvement.",
          "Ignoring baseline differences when comparing trained and untrained groups.",
          "Attributing all age differences to storage capacity.",
        ],
        formulas: [
          "near transfer: trained task $\\uparrow$; far transfer: untrained ability $\\uparrow$ (rarely found)",
          "capacity $\\approx$ items stored; control $\\approx$ resistance to interference",
          "load $\\uparrow$ $\\Rightarrow$ precision $\\downarrow$ (resource view)",
        ],
      },
      quiz: [
        mc("Basics", "In Baddeley's model, verbal information is held in the", "phonological loop", ["visuospatial sketchpad", "central executive", "episodic buffer"], "With rehearsal."),
        mc("Basics", "Cowan estimates the capacity of the focus of attention at about", "four chunks", ["seven chunks", "one chunk", "twenty chunks"], "After controlling for chunking."),
        mc("Key ideas", "The episodic buffer was added to the model to explain", "binding of information from several sources", ["visual illusions", "sleep", "motor skill"], "Baddeley, 2000."),
        mc("Key ideas", "Slot models say that capacity is limited by", "a small number of items stored with fixed precision", ["total brain size", "an unlimited resource", "language"], "Versus resource models."),
        mc("Worked examples", "With $N = 6$, $H = .75$ and $F = .25$, Cowan's $K$ is", "3.0", ["4.5", "0.5", "6.0"], "$6(.75-.25)$."),
        mc("Worked examples", "A person who says about $3$ words/s and has a $2$-second loop has a span of about", "6 words", ["2 words", "12 words", "3 words"], "$3 \\times 2$."),
        mc("Worked examples", "The digits 1492 and 1776 (eight digits) can be held as", "two chunks for someone who knows the years", ["eight chunks always", "no chunks", "four chunks always"], "Chunking.", true),
        mc("Theory and evidence", "In Luck and Vogel's change detection task, accuracy dropped beyond about", "three or four items", ["one item", "twelve items", "twenty items"], "A capacity of about 3-4."),
        mc("Theory and evidence", "Vogel and Machizawa's contralateral delay activity", "rose with load up to capacity and then leveled off", ["fell with load", "did not vary", "appeared only in sleep"], "And predicted individual capacity."),
        mc("Theory and evidence", "Wolff and colleagues' impulse stimulus study supports", "activity-silent storage", ["only persistent firing", "no storage", "visual masking"], "A hidden synaptic trace.", true),
        mc("Common mistakes", "Miller's seven is", "partly due to chunking, with pure capacity nearer four", ["the exact limit", "irrelevant", "limited to words"], "Cowan."),
        mc("Common mistakes", "Working memory training has", "shown little far transfer in meta-analyses", ["broad proven benefits", "no effect on trained tasks", "been banned"], "Near transfer is common."),
        mc("Common mistakes", "Persistent firing is", "not the only way information may be held", ["the only mechanism", "unrelated to memory", "found only in humans"], "Synaptic traces too.", true),
        mc("Quick reference", "Repeating an irrelevant word during a memory task is called", "articulatory suppression", ["chunking", "priming", "extinction"], "It blocks rehearsal."),
        mc("Quick reference", "Hybrid slot-and-resource models propose", "a limited number of items, each with variable resource", ["unlimited slots", "no limits", "only guessing"], "Fits much of the data."),
      ],
    },
    {
      id: "neural-basis-of-memory-systems",
      subject: "Psychology",
      stage: "Graduate",
      title: "The Neural Basis of Memory: Systems, Hippocampus and Consolidation",
      keywords: ["memory systems in the brain", "declarative versus procedural memory systems", "standard consolidation theory", "multiple trace theory", "place cells and grid cells", "pattern separation and pattern completion", "engram cells and optogenetics", "memory reconsolidation", "sleep replay in the hippocampus", "subsequent memory effect", "retrograde amnesia gradient", "hippocampal indexing theory"],
      theoryHeading: "Theory and evidence",
      intro: [
        "Memory is not one thing. Neuroscientists distinguish **systems** that depend on different brain structures, such as explicit memory for facts and events and implicit memory for skills and habits. A central question is how experiences are **encoded** by neural activity, **stored** as changes in connections and **retrieved** later.",
        "The medial temporal lobe, and especially the **hippocampus**, is critical for forming new explicit memories. Over time, memories are thought to become less dependent on the hippocampus through **consolidation**, although the nature of that process is debated.",
        "Modern methods allow researchers to record the activity of individual cells in animals, to identify and manipulate the neurons that hold a memory and to image memory processes in people. This guide covers the main findings and where interpretations differ.",
      ],
      key: [
        "**Memory systems:** declarative (explicit) memory depends on the medial temporal lobe and hippocampus, **procedural** memory on the striatum and cerebellum, **emotional** memory on the amygdala and **priming** on sensory cortex.",
        "**Hippocampal indexing:** the hippocampus binds together the cortical patterns of an experience and serves as an index to reactivate them.",
        "**Spatial cells:** **place cells** fire when an animal is in a specific location, and **grid cells** in the entorhinal cortex fire at the vertices of a hexagonal lattice, providing a map-like code.",
        "**Consolidation:** memories become stable over time. The **standard** theory says that memories are eventually independent of the hippocampus. **Multiple trace** theory says that detailed episodic memories always depend on it.",
        "**Engram:** the physical trace of a memory, thought to be a set of cells with strengthened connections.",
      ],
      theory: [
        "**Patterns of loss and sparing.** Damage to the hippocampus causes severe **anterograde amnesia** (inability to form new explicit memories) and often **retrograde amnesia** for the recent past, with older memories better preserved (a **gradient**, called Ribot's law). Skills, priming and classical conditioning are often spared, which shows that they use other systems.",
        "**Pattern separation and completion.** The dentate gyrus is thought to make similar experiences less similar (**pattern separation**), while recurrent connections in CA3 can recover a whole memory from a partial cue (**pattern completion**). The balance between the two lets us keep similar episodes distinct and also recall from fragments.",
        "**Consolidation and replay.** During sleep and quiet rest, sequences of hippocampal activity from earlier experience are replayed, often faster than in real time, along with activity in the cortex. This is thought to help gradually transfer or strengthen memories in the cortex.",
        "**Reconsolidation.** A retrieved memory can become temporarily labile and must be stored again. Interfering during this window can weaken the memory in animals, which suggests that memories are rewritten on use. Evidence in humans is less consistent.",
        "**Encoding success.** Activity in the hippocampus and surrounding cortex at the time of encoding predicts whether an item will later be remembered. This is the **subsequent memory effect**, and it links brain activity to behavior on the same trials.",
      ],
      proofs: [
        "**Systems taxonomy (1957 to 1992).** Scoville and Milner described H.M., who after bilateral removal of the medial temporal lobes could not form new explicit memories, although he learned a mirror-drawing skill across days without remembering the practice sessions (Milner, 1962). Squire's analyses of such patients led to a taxonomy of multiple memory systems that is now standard, with the central evidence being selective loss and sparing.",
        "**Place cells and grid cells (1971, 2005).** O'Keefe and Dostrovsky recorded from the hippocampus of freely moving rats and found cells that fired when the rat was in a particular place. Hafting and colleagues (2005) recorded in the medial entorhinal cortex and found grid cells with regular hexagonal firing fields. O'Keefe and the Mosers shared the 2014 Nobel Prize. The cells have been found in several species, and evidence for similar signals in humans comes from recordings in patients and from imaging.",
        "**Replay in sleep (1994).** Wilson and McNaughton recorded groups of place cells in rats while they ran and then during sleep. Cells that fired together during running tended to fire together in later sleep, in the same order. Later studies found that disrupting replay-related events impairs learning, supporting a causal role, although disruption methods are imperfect.",
        "**Engram cells (2012).** Liu and colleagues used genetic tools in mice to label neurons in the hippocampal dentate gyrus that were active during fear conditioning in one chamber. When these labeled cells were later reactivated with light in a different chamber, the mice froze as if they remembered the shock. This showed that a specific subset of cells is **sufficient** to trigger a memory, and later studies showed that silencing them impairs recall. The method relies on assumptions about labeling and about artificial activation.",
        "**Reconsolidation (2000).** Nader, Schafe and LeDoux conditioned rats to fear a tone, and a day later gave a protein synthesis inhibitor into the amygdala after a brief reminder. The next day the fear memory was weaker, but not if the drug was given without the reminder. This indicated that retrieval makes a memory vulnerable. Attempts to use reconsolidation to weaken traumatic memories in people have produced mixed results.",
        "**Consolidation gradients (1995 to 1997).** Squire and Alvarez proposed the standard model after observing that patients had graded retrograde amnesia, with older memories better preserved. Nadel and Moscovitch (1997) argued that detailed, episodic memories remain dependent on the hippocampus however old they are, and that only gist or semantic aspects become independent. Imaging studies are split, and the question remains open.",
        "**The subsequent memory effect (1998).** Wagner, Brewer and colleagues scanned people while they saw words or pictures, and later tested their memory. Activity at encoding in the hippocampal and parahippocampal regions and the left prefrontal cortex was greater for items that were later remembered than for those that were forgotten. This links encoding processes to later success on a trial-by-trial basis, but the effect is correlational and can reflect attention or arousal.",
        "**Pattern separation in humans (2008).** Bakker and colleagues scanned people while they viewed objects that were repeated, new or similar to earlier ones (lures). Activity in the dentate gyrus and CA3 region responded to a similar lure as if it were new, rather than as a repeat, which is consistent with pattern separation. The resolution of fMRI makes it hard to separate these small subregions, so conclusions need care.",
      ],
      example: [
        "**Spared skill.** A patient with severe amnesia improves on a mirror-drawing task over several days while insisting that they have never done it before: **procedural** memory is intact while **declarative** memory is not.",
        "**Replay.** A rat runs a track in $10$ s. If the sequence is replayed in sleep at about $20$ times speed, it takes about $\\dfrac{10}{20} = 0.5$ s.",
        "**Engram test.** Cells active during learning are labeled. If silencing them impairs recall (**necessity**) and activating them produces recall without the usual cue (**sufficiency**), they have the properties expected of an engram.",
      ],
      mistakes: [
        "Treating memory as stored in **one place**. It is distributed, and different systems handle different kinds.",
        "Saying that the hippocampus is **where memories are stored forever**. The standard view is that it helps to form and index them.",
        "Believing that **memory retrieval is a simple replay**. It is reconstructive, and retrieval can alter the memory.",
        "Reading a **subsequent memory effect** as proof that the region caused the remembering.",
      ],
      formulas: [
        "necessity: silencing the cells impairs the memory",
        "sufficiency: activating the cells produces the memory without the usual cue",
        "replay time $=$ original duration / compression factor",
        "retrograde gradient: older memories $\\to$ less dependent on the hippocampus (standard theory)",
      ],
      deep: {
        intro: [
          "**Sleep and memory.** Slow-wave sleep and spindles are linked to consolidation of declarative memories, and REM sleep has been linked to some procedural and emotional memories. Studies that deprive or cue sleep find effects on memory, with modest sizes.",
          "**Forgetting.** Forgetting may reflect failures of retrieval, interference from other memories and active processes that weaken or remove traces, such as changes in neurogenesis.",
          "**Disease.** In Alzheimer's disease the medial temporal lobe is affected early, which accounts for early problems with new learning. Other dementias affect different systems and show different patterns.",
        ],
        key: [
          "**Targeted memory reactivation:** presenting a cue linked to learning during sleep to boost consolidation.",
          "**Interference:** other memories compete with or disrupt a target memory.",
          "**Early Alzheimer's pattern:** difficulty forming new explicit memories.",
        ],
        example: [
          "**Reactivation.** A sound played during sleep that was linked to an object location improves memory for it the next day.",
          "**Interference.** Learning a new password makes recalling the old one harder.",
          "**Alzheimer's.** A person repeats a question minutes after being answered.",
        ],
        mistakes: [
          "Assuming forgetting always means the trace is lost.",
          "Using sleep studies with a small sample as proof of large effects.",
          "Treating all dementias as the same pattern of memory loss.",
        ],
        formulas: [
          "retrieval failure: trace present but inaccessible",
          "interference: competing traces lower recall",
          "sleep $\\to$ replay and reactivation $\\to$ stronger consolidation (modest effect)",
        ],
      },
      quiz: [
        mc("Basics", "Procedural memory depends mainly on the", "striatum and cerebellum", ["hippocampus", "visual cortex", "brainstem only"], "Skills and habits."),
        mc("Basics", "Place cells fire when an animal is", "in a particular location", ["asleep only", "eating", "in the dark only"], "O'Keefe."),
        mc("Key ideas", "Grid cells in the entorhinal cortex fire in a", "hexagonal lattice pattern", ["single spot", "random pattern", "square only"], "Hafting and colleagues."),
        mc("Key ideas", "Pattern separation makes similar experiences", "less similar in their representations", ["identical", "forgotten", "faster"], "Dentate gyrus."),
        mc("Worked examples", "A $10$ s run replayed at $20$ times speed takes about", "0.5 s", ["200 s", "10 s", "2 s"], "$10/20$."),
        mc("Worked examples", "A patient who improves at mirror drawing but denies having practiced shows", "intact procedural and impaired declarative memory", ["intact declarative memory", "no learning", "retrograde amnesia only"], "Separate systems."),
        mc("Worked examples", "Cells whose silencing impairs recall and whose activation triggers recall meet the tests of", "necessity and sufficiency", ["only sufficiency", "only necessity", "neither"], "Engram criteria.", true),
        mc("Theory and evidence", "In Liu and colleagues' mouse study, reactivating labeled cells with light in a new chamber caused", "freezing as if recalling the shock", ["no behavior", "sleep", "faster running"], "Sufficiency of an engram."),
        mc("Theory and evidence", "In Nader, Schafe and LeDoux's study, the protein synthesis inhibitor weakened memory only when given", "after a reminder", ["without any reminder", "before conditioning only", "to the cortex only"], "Reconsolidation."),
        mc("Theory and evidence", "Multiple trace theory claims that detailed episodic memories", "remain dependent on the hippocampus", ["become independent after a day", "are stored in the cerebellum", "do not exist"], "Versus the standard model.", true),
        mc("Common mistakes", "The hippocampus is where memories are stored forever is", "an oversimplification", ["fully correct", "true for skills", "proven"], "It helps form and index them."),
        mc("Common mistakes", "Retrieval is best described as", "reconstructive and able to alter the memory", ["a perfect replay", "irrelevant to memory", "only for facts"], "Reconsolidation."),
        mc("Common mistakes", "A subsequent memory effect shows that encoding activity", "predicts later remembering, correlationally", ["proves causation", "is independent of attention", "is found only in sleep"], "Correlational evidence.", true),
        mc("Quick reference", "The inability to form new explicit memories is", "anterograde amnesia", ["retrograde amnesia", "priming", "habituation"], "As in H.M."),
        mc("Quick reference", "Recovering a whole memory from a partial cue is", "pattern completion", ["pattern separation", "extinction", "replay"], "CA3."),
      ],
    },
    {
      id: "attention-networks-biased-competition",
      subject: "Psychology",
      stage: "Graduate",
      title: "Attention Networks: Alerting, Orienting, Control and Biased Competition",
      keywords: ["attention network test", "alerting orienting and executive control networks", "dorsal and ventral attention networks", "circuit breaker model of attention", "biased competition theory", "hemispatial neglect", "alpha oscillations and attention", "sustained attention and vigilance decrement", "frontoparietal control network", "locus coeruleus and adaptive gain", "reliability paradox of attention tasks"],
      theoryHeading: "Theory and evidence",
      intro: [
        "Attention is not a single mechanism. Cognitive neuroscience has identified **distinct brain networks** that serve different attentional functions: staying alert, selecting a location or feature, and resolving conflict between competing responses. Each has its own anatomy, neurochemistry and measures.",
        "At the level of neurons, a leading account is **biased competition**: stimuli compete for neural representation, and attention biases this competition toward what is relevant to the current goal.",
        "The clinical picture, such as spatial neglect after a right parietal stroke, shows what happens when parts of these systems fail. The measurement picture, as with the attention network test, also raises questions about the reliability of the tasks used to study individual differences.",
      ],
      key: [
        "**Alerting network:** achieving and maintaining a state of readiness, tied to the **norepinephrine** system (locus coeruleus) and right frontal and parietal regions.",
        "**Orienting network:** selecting information from sensory input. A **dorsal** frontoparietal network (intraparietal sulcus, frontal eye fields) mediates goal-directed selection, and a **ventral** network (temporoparietal junction, ventral frontal cortex) detects unexpected relevant events.",
        "**Executive control network:** resolving conflict among responses and monitoring performance, involving the anterior cingulate and lateral prefrontal cortex.",
        "**Biased competition:** a neuron responds to a mix of stimuli in its field as if they compete, and attention shifts the response toward the attended stimulus.",
        "**Alpha oscillations:** alpha ($8$ to $12$ Hz) power rises in regions processing irrelevant information and falls where attention is directed, which suggests an inhibitory role.",
      ],
      theory: [
        "**Three networks.** Posner and Petersen (1990, updated 2012) proposed that alerting, orienting and executive control are separate networks with distinct anatomy and chemistry. The idea gave a framework to link anatomy to specific cognitive operations and has influenced research on development and disorders.",
        "**The attention network test (ANT).** Fan and colleagues (2002) combined a cueing task with a flanker task. Alerting is measured as the benefit of a warning cue, orienting as the benefit of a spatially informative cue, and conflict as the extra cost of incongruent flankers. The three scores were reported to be relatively independent.",
        "**Dorsal and ventral systems.** Corbetta and Shulman (2002) suggested that the dorsal system produces top-down signals and prepares responses, while the ventral system, mostly in the right hemisphere, acts as a **circuit breaker** that interrupts the dorsal system when something unexpected but relevant occurs.",
        "**Biased competition and gain.** In a visual area, a neuron's response to two stimuli in its receptive field is typically a compromise between the responses to each alone. Attending to one stimulus moves the response toward what it would be for that stimulus alone, as though the other were removed. Related accounts say that attention changes the **gain** of responses, and that the locus coeruleus adjusts gain across the brain according to the utility of the task.",
        "**Failures.** Damage to the right parietal cortex, and the right temporoparietal junction, often causes **hemispatial neglect**, in which patients ignore the left side of space. It reflects a loss of attention and not blindness.",
      ],
      proofs: [
        "**Three networks (1990, 2012).** Posner and Petersen reviewed imaging and lesion data to argue for anatomically separate attention systems, and later work added the neurochemical links: norepinephrine for alerting, acetylcholine for orienting and dopamine for executive control. These links come from pharmacological and genetic studies with modest effect sizes, so the details are less certain than the broad structure.",
        "**The ANT (2002).** Fan and colleagues tested healthy adults and found typical differences of tens of milliseconds for each network (for instance roughly $40$ to $50$ ms for alerting and orienting and about $80$ ms for conflict), and fMRI activations that differed across the three subtractions. The task is widely used for children, patients and cross-cultural studies. The test-retest reliability of the alerting and orienting scores is only moderate (MacLeod and colleagues, 2010), which limits its use for individual differences.",
        "**Dorsal and ventral networks (2000 to 2002).** Corbetta and colleagues scanned people during a spatial cueing task. A frontoparietal dorsal network was active when attention was directed by a cue, while the right temporoparietal junction responded strongly when a target appeared at an unexpected location (an invalid cue) and attention had to be redirected. This supported separate top-down and stimulus-driven systems that interact.",
        "**Competition in visual cortex (1985 to 1999).** Moran and Desimone recorded from neurons in monkey V4 and found that when two stimuli were in the receptive field, the response depended on which one the monkey attended: if attention was on the preferred stimulus, the response was strong, and if on the other, the response was reduced. Reynolds, Chelazzi and Desimone (1999) showed that adding a second stimulus changed the response in a way that attention reversed, supporting the biased competition model proposed by Desimone and Duncan (1995).",
        "**Neglect and network balance (2005).** Corbetta and colleagues studied stroke patients and found that neglect was related not only to the damaged region but also to abnormal activity in the intact, undamaged hemisphere, because the usual balance between the two dorsal networks was disrupted. Neglect often improves in the months after a stroke, and the changes in network balance track recovery.",
        "**Alpha lateralization (2000).** Worden and colleagues recorded EEG while people were cued to attend to one side. Alpha power over the visual cortex was higher on the side corresponding to the ignored location and lower for the attended one, and this lateralization grew before the target appeared. Interventions that stimulate alpha at a specific phase can alter perception in some studies, which suggests a causal role, though results vary.",
        "**Sustained attention (1948).** Mackworth asked observers to watch a clock hand that occasionally made a double jump. Detection fell by a large amount within the first half hour of watching. This vigilance decrement has been found in many contexts, such as radar and security monitoring, and is linked with changes in the alerting system.",
        "**The reliability paradox (2018).** Hedge, Powell and Sumner showed that tasks that give robust average effects, such as the Stroop and flanker tasks, often have only low to moderate test-retest reliability for individual differences. A task designed to produce a large and consistent group effect tends to have little variance between people, so it can be poor at separating individuals.",
      ],
      example: [
        "**ANT scores.** Mean reaction times are no cue $540$ ms, double cue $500$ ms, center cue $520$ ms, spatial cue $480$ ms, congruent $480$ ms and incongruent $560$ ms. Alerting $= 540 - 500 = 40$ ms. Orienting $= 520 - 480 = 40$ ms. Conflict (executive control) $= 560 - 480 = 80$ ms.",
        "**Neglect.** A patient with a right parietal stroke eats only the right half of the food on the plate and draws only the right side of a clock, although the left side of the visual field is intact.",
        "**Vigilance decrement.** A security officer watching monitors misses more events in the second hour than in the first.",
      ],
      mistakes: [
        "Treating attention as **one thing** with a single location in the brain.",
        "Confusing **neglect** with **blindness**. Vision may be intact, and attention to one side is impaired.",
        "Assuming that tasks that give large group effects are **good measures of individual differences**.",
        "Treating the neurochemical mapping of each network as settled.",
      ],
      formulas: [
        "alerting $=$ RT(no cue) $-$ RT(double cue)",
        "orienting $=$ RT(center cue) $-$ RT(spatial cue)",
        "executive control (conflict) $=$ RT(incongruent) $-$ RT(congruent)",
        "reliability of a difference score is lower than that of its components if they are highly correlated",
      ],
      deep: {
        intro: [
          "**Difference scores.** The ANT scores are differences between reaction times. Difference scores are less reliable than their components when the components correlate strongly, as reaction times in different conditions usually do.",
          "**Development and disorders.** The three networks develop at different rates. Alerting and orienting mature early and executive control continues to develop through childhood and adolescence. Differences in network efficiency have been reported in ADHD, anxiety and other conditions, with small and inconsistent effect sizes.",
          "**Frontoparietal control.** A frontoparietal control network flexibly adjusts connectivity with other networks as task demands change, and has been proposed as a hub for goal-directed control.",
        ],
        key: [
          "**Difference score:** a score computed by subtracting performance in two conditions.",
          "**Frontoparietal control network:** a network that adapts its coupling with other networks to task demands.",
          "**Effect size in clinical comparisons:** the standardized difference between patient and control groups.",
        ],
        example: [
          "**Difference score.** A conflict score of $80$ ms is incongruent RT minus congruent RT.",
          "**Development.** Young children show larger conflict costs that shrink with age.",
          "**Control network.** During a hard task it increases connectivity with the dorsal attention network.",
        ],
        mistakes: [
          "Comparing difference scores without considering their reliability.",
          "Taking small group differences in network scores as diagnostic of individuals.",
          "Treating development of executive control as complete in early childhood.",
        ],
        formulas: [
          "difference score $= RT_A - RT_B$",
          "lower reliability $\\Rightarrow$ weaker correlations with other variables",
          "conflict cost shrinks with development",
        ],
      },
      quiz: [
        mc("Basics", "The three attention networks are alerting, orienting and", "executive control", ["memory", "perception", "language"], "Posner and Petersen."),
        mc("Basics", "The chemical most linked to the alerting network is", "norepinephrine", ["insulin", "melatonin", "serotonin only"], "Locus coeruleus."),
        mc("Key ideas", "The ventral attention network is thought to act as a", "circuit breaker for unexpected relevant events", ["sleep switch", "memory store", "language area"], "Corbetta and Shulman."),
        mc("Key ideas", "In biased competition, attention", "biases neural responses toward the attended stimulus", ["blocks all stimuli", "creates the stimulus", "speeds the heart"], "Desimone and Duncan."),
        mc("Worked examples", "With no cue $540$ ms and double cue $500$ ms, the alerting score is", "40 ms", ["20 ms", "80 ms", "1040 ms"], "$540 - 500$."),
        mc("Worked examples", "With congruent $480$ ms and incongruent $560$ ms, the conflict score is", "80 ms", ["40 ms", "560 ms", "20 ms"], "$560 - 480$."),
        mc("Worked examples", "A patient who draws only the right half of a clock despite intact vision shows", "hemispatial neglect", ["blindness", "amnesia", "aphasia"], "An attention deficit.", true),
        mc("Theory and evidence", "In Moran and Desimone's V4 recordings, the response to two stimuli depended on", "which stimulus the monkey attended", ["the monkey's age", "the color only", "nothing"], "Attention resolves competition."),
        mc("Theory and evidence", "Worden and colleagues found alpha power was higher over the side", "corresponding to the ignored location", ["corresponding to the attended location", "of the eyes closed only", "of a missing stimulus only"], "Alpha suggests inhibition."),
        mc("Theory and evidence", "Hedge, Powell and Sumner's reliability paradox says that tasks with robust group effects", "often have low reliability for individual differences", ["are always reliable", "cannot show effects", "are for patients only"], "Little between-person variance.", true),
        mc("Common mistakes", "Neglect is the same as blindness", "false: vision is intact but attention to one side is impaired", ["true", "true after any stroke", "true for children"], "An attention deficit."),
        mc("Common mistakes", "Large group effects in a task guarantee that it is a good measure of individual differences", "false", ["true", "true for reaction times", "true for EEG"], "Reliability can still be low."),
        mc("Common mistakes", "Difference scores like the ANT scores are", "often less reliable than the reaction times they are built from", ["more reliable", "perfectly reliable", "unrelated to reliability"], "Because the components correlate.", true),
        mc("Quick reference", "The decline in detection over a long watch is the", "vigilance decrement", ["attentional blink", "Stroop effect", "McGurk effect"], "Mackworth."),
        mc("Quick reference", "The dorsal attention network includes the", "intraparietal sulcus and frontal eye fields", ["amygdala and hippocampus", "cerebellum and brainstem", "visual cortex only"], "Goal-directed selection."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const pipeline = (() => {
    const steps = [["Raw scans", "noisy time series"], ["Preprocess", "motion, smoothing"], ["Model", "GLM per voxel"], ["Contrast", "t map"], ["Correct", "FWE or FDR"]];
    let inner = text(270, 16, "A standard fMRI activation pipeline", label("fg-ta", "middle", 14));
    steps.forEach(([a, b], i) => {
      const x = 8 + i * 106;
      inner += rect(x, 36, 98, 56, i === 4 ? "fg-fill-c" : "fg-fill-a", 10) + text(x + 49, 60, a, label("fg-t", "middle", 11)) + text(x + 49, 78, b, label("fg-tm", "middle", 9));
      if (i < 4) inner += arrow(x + 99, 64, x + 105, 64, "fg-ink");
    });
    inner += text(270, 120, "Each step involves choices that can change the final map.", label("fg-tb", "middle", 12));
    return FG.svg(inner, "Five boxes in sequence: raw scans, preprocessing, a general linear model fitted at each voxel, a contrast producing a t map, and correction for multiple comparisons", { w: 540, h: 136 });
  })();
  const bhPlot = (() => {
    const c = chart({ x: [0, 11], y: [0, 0.07], pad: { l: 56, r: 16, t: 28, b: 44 } });
    const ps = [0.001, 0.008, 0.02, 0.03, 0.041, 0.06];
    return c.wrap(c.axes({ xlabel: "rank of the p value (i)", ylabel: "p value", origin: false, xticks: [[2], [4], [6], [8], [10]], yticks: [[0.02], [0.04], [0.06]] }) +
      c.line(0, 0, 10, 0.05, "fg-b") + c.line(0, 0.005, 10, 0.005, "fg-a", true) +
      ps.map((p, i) => c.text(i + 1, p - 0.002, "●", label(i < 2 ? "fg-tc" : "fg-tm", "middle", 13))).join("") +
      c.text(6.4, 0.0415, "BH line: p = (i/m) q", label("fg-tb", "start", 11)) + c.text(6.4, 0.0075, "Bonferroni: .005", label("fg-ta", "start", 11)),
      "A plot of the six smallest sorted p values against rank, with the Benjamini Hochberg line rising from zero to point zero five at rank ten and the flat Bonferroni line at point zero zero five: the two smallest p values fall below the Benjamini Hochberg line");
  })();
  FIGURES["fmri-eeg-analysis-modeling-decoding"] = [
    { section: "Key ideas", caption: "From raw scans to a corrected statistical map.", svg: pipeline },
    { section: "Worked examples", caption: "Benjamini-Hochberg accepts the 2 smallest p values (below the sloping line); Bonferroni accepts only 1.", svg: bhPlot },
  ];

  const baddeley = (() => {
    const box = (x, y, w, h, t, d, cls) => rect(x, y, w, h, cls, 10) + text(x + w / 2, y + 24, t, label("fg-t", "middle", 12)) + text(x + w / 2, y + 42, d, label("fg-tm", "middle", 10));
    return FG.svg(
      text(280, 16, "Baddeley's multicomponent model of working memory", label("fg-ta", "middle", 13)) +
      box(195, 28, 170, 56, "Central executive", "attention and control", "fg-fill-d") +
      box(10, 140, 160, 56, "Phonological loop", "speech and sound", "fg-fill-b") + box(205, 140, 150, 56, "Episodic buffer", "binds information", "fg-fill-c") + box(390, 140, 160, 56, "Visuospatial sketchpad", "images and space", "fg-fill-a") +
      line(250, 84, 90, 140, "fg-ink") + line(280, 84, 280, 140, "fg-ink") + line(310, 84, 470, 140, "fg-ink") +
      rect(100, 216, 360, 34, "fg-fill-b", 8) + text(280, 238, "Long-term memory", label("fg-t", "middle", 12)) + line(280, 196, 280, 216, "fg-ink"),
      "A diagram with the central executive on top connected to the phonological loop, the episodic buffer and the visuospatial sketchpad, with the episodic buffer linked to long-term memory", { w: 560, h: 262 });
  })();
  const capacity = (() => {
    const c = chart({ x: [0, 9], y: [0, 5], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const pts = [[1, 1], [2, 2], [3, 2.9], [4, 3.3], [6, 3.2], [8, 3.1]];
    let segs = "";
    for (let i = 0; i < pts.length - 1; i++) segs += c.line(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], "fg-a");
    return c.wrap(c.axes({ xlabel: "number of items shown (set size N)", ylabel: "estimated capacity K", origin: false, xticks: [[1], [2], [4], [6], [8]], yticks: [[1], [2], [3], [4]] }) +
      c.line(0, 4, 9, 4, "fg-grid", true) + segs + pts.map(([x, y]) => c.text(x, y - 0.15, "●", label("fg-ta", "middle", 13))).join("") +
      c.text(5.5, 4.35, "plateau at about 3 to 4", label("fg-tb", "middle", 11)) + c.text(1.2, 1.7, "K = N for small sets", label("fg-tm", "start", 10)),
      "An illustrative chart of estimated capacity K against set size: K rises with the number of items up to three or four and then levels off");
  })();
  FIGURES["working-memory-models-capacity"] = [
    { section: "Key ideas", caption: "The multicomponent model, as revised with an episodic buffer.", svg: baddeley },
    { section: "Worked examples", caption: "Estimated capacity K rises with set size, then plateaus at about 3 to 4 (illustrative).", svg: capacity },
  ];

  const systems = (() => {
    const rows = [["Declarative", "facts and events", "hippocampus, medial temporal lobe", "fg-fill-a"], ["Procedural", "skills and habits", "striatum, cerebellum", "fg-fill-b"], ["Emotional", "fear and arousal", "amygdala", "fg-fill-c"], ["Priming", "faster processing", "sensory cortex", "fg-fill-d"]];
    let inner = text(280, 16, "Memory systems and the structures they depend on", label("fg-ta", "middle", 13));
    rows.forEach(([a, b, c, cls], i) => {
      const y = 30 + i * 50;
      inner += rect(10, y, 130, 40, cls, 8) + text(75, y + 25, a, label("fg-t", "middle", 12)) + text(152, y + 17, b, label("fg-t", "start", 11)) + text(152, y + 33, "depends on: " + c, label("fg-tm", "start", 10));
    });
    return FG.svg(inner, "A table of four memory systems, declarative, procedural, emotional and priming, with what each stores and the brain structures they depend on", { w: 560, h: 236 });
  })();
  const gradient = (() => {
    const c = chart({ x: [0, 10], y: [0, 110], pad: { l: 52, r: 16, t: 28, b: 52 } });
    return c.wrap(c.axes({ xlabel: "time since the memory was formed", ylabel: "relative dependence (illustrative)", origin: false, xticks: [], yticks: [] }) +
      c.curve((t) => 100 * Math.exp(-t / 3), "fg-a", { from: 0, to: 10 }) + c.curve((t) => 100 * (1 - Math.exp(-t / 3)), "fg-b", { from: 0, to: 10 }) +
      c.text(1.3, 92, "hippocampus", label("fg-ta", "start", 11)) + c.text(9.7, 90, "neocortex", label("fg-tb", "end", 11)) +
      c.text(0.2, -9, "recent", label("fg-tm", "start", 10)) + c.text(9.8, -9, "remote", label("fg-tm", "end", 10)),
      "Two crossing curves illustrating the standard consolidation model: dependence on the hippocampus falls with time while dependence on the neocortex rises");
  })();
  FIGURES["neural-basis-of-memory-systems"] = [
    { section: "Key ideas", caption: "Different kinds of memory depend on different structures.", svg: systems },
    { section: "Worked examples", caption: "The standard consolidation model: memories become less hippocampus-dependent with time (illustrative; multiple trace theory disagrees).", svg: gradient },
  ];

  const netTable = (() => {
    const rows = [["Alerting", "readiness", "right frontal and parietal; norepinephrine", "fg-fill-a"], ["Orienting", "selecting inputs", "dorsal: IPS, FEF; ventral: TPJ", "fg-fill-b"], ["Executive control", "resolving conflict", "anterior cingulate, lateral prefrontal", "fg-fill-c"]];
    let inner = text(280, 16, "Three attention networks", label("fg-ta", "middle", 14));
    rows.forEach(([a, b, c, cls], i) => {
      const y = 30 + i * 54;
      inner += rect(10, y, 140, 44, cls, 8) + text(80, y + 27, a, label("fg-t", "middle", 12)) + text(162, y + 19, b, label("fg-t", "start", 11)) + text(162, y + 36, c, label("fg-tm", "start", 10));
    });
    return FG.svg(inner, "A table of the alerting, orienting and executive control networks with their functions and brain regions", { w: 560, h: 196 });
  })();
  const antBars = (() => {
    const c = chart({ x: [0, 7], y: [440, 580], pad: { l: 52, r: 16, t: 28, b: 56 } });
    const bars = [[0.3, 540, "no cue", "fg-fill-b"], [1.3, 500, "double cue", "fg-fill-a"], [2.3, 520, "center cue", "fg-fill-b"], [3.3, 480, "spatial cue", "fg-fill-a"], [4.3, 560, "incongruent", "fg-fill-b"], [5.3, 480, "congruent", "fg-fill-a"]];
    return c.wrap(c.axes({ ylabel: "mean reaction time (ms), axis starts at 440", origin: false, yticks: [[480], [520], [560]] }) +
      bars.map(([x, v, name, cls]) => c.rect(x, 440, x + 0.8, v, cls) + c.text(x + 0.4, v + 7, String(v), label("fg-t", "middle", 11)) + c.text(x + 0.4, 428, name, label("fg-tm", "middle", 9))).join(""),
      "A bar chart of mean reaction times in the attention network test: no cue five forty, double cue five hundred, center cue five twenty, spatial cue four eighty, incongruent five sixty and congruent four eighty milliseconds");
  })();
  FIGURES["attention-networks-biased-competition"] = [
    { section: "Key ideas", caption: "Three networks with different functions, regions and chemistry.", svg: netTable },
    { section: "Worked examples", caption: "ANT scores: alerting 40 ms (540 - 500), orienting 40 ms (520 - 480), conflict 80 ms (560 - 480).", svg: antBars },
  ];
})();
