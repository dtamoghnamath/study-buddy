// Built-in topics (Psychology, research level, batch 2: computational and neural approaches): computational
// psychiatry, decision neuroscience, social neuroscience, machine learning in psychology.
(() => {
  const { chart, text, line, arrow, circle, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "computational-psychiatry-models-inference",
      subject: "Psychology",
      stage: "Research",
      title: "Computational Psychiatry: Models of Learning, Inference and Disorder",
      keywords: ["computational psychiatry", "model based versus model free learning", "two step task", "learning rate and inverse temperature", "compulsivity and goal directed control", "aberrant precision and psychosis", "volatility learning and anxiety", "reward sensitivity and anhedonia", "drift rate in adhd", "parameter recovery and reliability", "hallucinations and strong priors", "theory driven versus data driven psychiatry"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Computational psychiatry** uses mathematical models of how the brain learns, infers and decides to understand mental disorders. Instead of describing a disorder by its symptoms, it asks which **computations** differ: for example, how quickly a person updates beliefs after a surprise, how much they trust past experience over current evidence, or whether they choose by habit or by planning.",
        "Two strands are often distinguished. **Theory-driven** approaches fit models derived from neuroscience and cognitive science (reinforcement learning, Bayesian inference, evidence accumulation) to behavior and brain data. **Data-driven** approaches use machine learning to find patterns that predict diagnosis or outcome without assuming a mechanism.",
        "The promise is more precise, mechanistic descriptions that link brain, behavior and symptoms and might inform treatment. The challenge is that many of the claimed parameter differences are small, are not very reliable and have not yet led to clinical tools.",
      ],
      key: [
        "**Generative model of behavior:** a model with parameters that produces choices. Fitting it to a person's data estimates parameters such as a **learning rate** $\\alpha$ and a choice **inverse temperature** $\\beta$.",
        "**Rescorla-Wagner / temporal-difference learning:** the value of an option is updated by a prediction error, $V \\leftarrow V + \\alpha(r - V)$.",
        "**Softmax choice rule:** $P(A) = \\dfrac{1}{1 + e^{-\\beta(V_A - V_B)}}$. Larger $\\beta$ means more deterministic choice.",
        "**Model-based versus model-free control:** model-based choice uses a model of the task to plan, and model-free choice repeats actions that were rewarded, like a habit.",
        "**Bayesian and predictive accounts:** perception and belief combine priors with sensory evidence weighted by their **precision** (reliability). Disturbances of precision are proposed as the basis of some symptoms.",
      ],
      theory: [
        "**The modeling logic.** A model is useful if its parameters are interpretable, can be recovered from simulated data and relate to symptoms. Researchers compare competing models with measures that penalize complexity and check that fitted models reproduce important features of the data.",
        "**Habit and compulsion.** If actions are guided by a model-free system, they persist after outcomes have lost value, as in compulsions. The **two-step task** separates the two systems: after a reward following a rare transition, a model-free learner repeats the choice, but a model-based learner switches.",
        "**Psychosis as aberrant inference.** In predictive-processing accounts, delusions and hallucinations arise when the weighting of prior beliefs and prediction errors is disturbed, so that irrelevant events seem salient or expectations overwhelm sensory input.",
        "**Mood and anxiety.** Depression has been linked to reduced sensitivity to rewards (anhedonia), and anxiety to difficulty in adjusting learning to how volatile the environment is, so that people over-update or under-update after surprises.",
        "**From parameters to patients.** For parameters to be useful as measures of individual differences or as biomarkers, they must be reliable over time and specific to the disorder. Reliability of behavioral tasks and model parameters is often only moderate.",
      ],
      proofs: [
        "**The two-step task (2011).** Daw, Gershman, Seymour, Dayan and Dolan designed a task in which choices lead probabilistically to second-stage states with rewards. Healthy participants showed a mix of model-free behavior (repeating rewarded choices) and model-based behavior (taking the transition structure into account), and the two were associated with different neural signals. The task became the standard way to measure the balance between habit and planning.",
        "**Compulsivity and goal-directed control (2015, 2016).** Voon and colleagues found reduced model-based control in people with obsessive-compulsive disorder, binge eating disorder and methamphetamine dependence. Gillan and colleagues (2016) tested $1{,}413$ people online and found that a transdiagnostic factor of self-reported compulsive behavior and intrusive thought, and not any individual diagnosis, predicted reduced model-based control. The effect sizes are small to moderate, and online samples and self-report limit the conclusions.",
        "**Anhedonia as reward sensitivity (2013).** Huys, Pizzagalli, Bogdan and Dayan modeled a reward-learning task in which depressed people win less. They found that the difference was better explained by reduced reward sensitivity than by slower learning. The distinction matters for theory because the two explanations imply different mechanisms and treatments. Later studies have found that the exact pattern varies across tasks and samples.",
        "**Anxiety and volatility (2015).** Browning, Behrens, Jocham, O'Reilly and Bishop had participants learn which of two shapes would be rewarded in blocks in which the probabilities were stable or changed frequently. People with low trait anxiety increased their learning rate when the environment was volatile, while people with high trait anxiety did not adjust their learning rate to volatility. The result gave a computational account of why anxious people may misjudge how much to update.",
        "**Strong priors and hallucinations (2017).** Powers, Mathys and Corlett conditioned participants to associate a visual stimulus with a faint tone, and measured **conditioned hallucinations**, reports of hearing the tone when none was played. Voice-hearing patients (and healthy people who hear voices) reported more conditioned hallucinations, and model fits suggested that they relied more strongly on prior expectations. The sample was small, and the task is an indirect model of hallucinations.",
        "**Slower evidence accumulation in ADHD (2014).** Karalunas and colleagues applied the drift diffusion model to reaction-time data and found that children with ADHD had lower drift rates (slower accumulation of evidence) than other children, with the difference visible in several tasks. The finding gives a more specific description than \"slower and more variable\" and has been replicated, although drift rate also depends on motivation and other factors.",
        "**Reliability of model parameters (2020 to 2022).** Studies that measured the same people twice found that parameters from reinforcement-learning tasks often had modest test-retest reliability, with some well below $.5$, and that parameters trade off against each other in fitting. Wilson and Collins (2019) recommend simulating data from the model to check that parameters can be recovered and that competing models can be told apart before fitting real data. Low reliability limits the use of parameters as markers of individual differences.",
        "**A field in progress (2012, 2016).** Montague and colleagues, and Huys, Maia and Frank, set out the program of computational psychiatry, distinguishing theory-driven and data-driven approaches and the hope for mechanistic biomarkers. Reviews since then note progress in describing disorders in terms of learning and inference, and little clinical translation so far.",
      ],
      example: [
        "**Rescorla-Wagner.** With $\\alpha = .3$ and $V = .5$ initially, rewards of $1, 1, 0$ give: trial $1$, error $= .5$, $V = .65$; trial $2$, error $= .35$, $V = .755$; trial $3$, error $= -.755$, $V \\approx .53$. A higher learning rate would make $V$ track the last outcomes more closely.",
        "**Softmax.** With $V_A = .7$ and $V_B = .3$, the choice probability for $A$ is $\\dfrac{1}{1 + e^{-\\beta(.4)}}$: $.5$ if $\\beta = 0$ (random), about $.77$ if $\\beta = 3$ and about $.98$ if $\\beta = 10$ (almost always the better option).",
        "**Two-step logic.** A reward after a **rare** transition: a model-free learner repeats the first-stage choice, because it was followed by reward. A model-based learner switches, because the other first-stage option is the one that usually leads to that second-stage state.",
      ],
      mistakes: [
        "Interpreting a **fitted parameter** as a direct measure of a brain process without checking recovery and reliability.",
        "Assuming that a group difference in a parameter **explains** a symptom. It describes behavior in a task.",
        "Treating **model-based and model-free** as separate brain systems rather than as a useful description of strategies.",
        "Overlooking that **self-report-based factors** and online samples have limits.",
        "Expecting computational parameters to yield a **diagnostic test** soon.",
      ],
      formulas: [
        "$V_{t+1} = V_t + \\alpha(r_t - V_t)$",
        "$P(A) = \\dfrac{1}{1 + e^{-\\beta(V_A - V_B)}}$",
        "Bayesian belief: posterior $\\propto$ prior $\\times$ likelihood, weighted by precision (inverse variance)",
        "evidence accumulation: drift rate $v$, boundary $a$, nondecision time $t_0$",
      ],
      deep: {
        intro: [
          "**Model comparison.** Competing models are compared by how well they predict held-out data, or with criteria such as AIC and BIC that penalize complexity. The best-fitting model may still be wrong in important ways, so posterior predictive checks are needed.",
          "**Hierarchical fitting.** Fitting parameters for each person independently is noisy. Hierarchical Bayesian models share information across people, which improves reliability.",
          "**Neural data.** Model-derived variables, such as the trial-by-trial prediction error, can be used as regressors in fMRI or EEG analyses to find where in the brain they are represented.",
        ],
        key: [
          "**Held-out prediction:** testing a model on data it was not fitted to.",
          "**Hierarchical fitting:** estimating individual parameters together with a group distribution.",
          "**Model-based fMRI:** using a model's latent variables as regressors.",
        ],
        example: [
          "**Held-out.** Fit on the first $80\\%$ of trials and test on the rest.",
          "**Hierarchical.** Individual learning rates pulled toward the group mean when data are noisy.",
          "**Model-based fMRI.** Regressing striatal activity on the model's trial-by-trial prediction error.",
        ],
        mistakes: [
          "Choosing a model by fit to the same data without penalizing complexity.",
          "Fitting each participant separately with little data.",
          "Assuming that a latent variable from a model must be represented in a single region.",
        ],
        formulas: [
          "model comparison: prefer higher held-out likelihood or lower AIC/BIC",
          "hierarchical: individual $\\alpha_i \\sim$ group distribution",
          "model-based regressor: $\\delta_t = r_t - V_t$ from the fitted model",
        ],
      },
      quiz: [
        mc("Basics", "In reinforcement learning, the learning rate $\\alpha$ controls", "how much values change after a prediction error", ["how deterministic choices are", "the reward size", "the number of trials"], "Large $\\alpha$ updates quickly."),
        mc("Basics", "A larger inverse temperature $\\beta$ means choices are", "more deterministic", ["more random", "unrelated to value", "slower"], "Softmax."),
        mc("Key ideas", "A model-free learner tends to", "repeat actions that were rewarded", ["plan with a model of the task", "choose randomly", "avoid rewards"], "Habit-like."),
        mc("Key ideas", "In predictive accounts of psychosis, symptoms may reflect disturbed weighting of", "priors and prediction errors", ["only memory", "only motor control", "only sleep"], "Precision."),
        mc("Worked examples", "With $\\alpha = .3$, $V = .5$ and reward $1$, the updated value is", ".65", [".80", ".30", "1.0"], "$.5 + .3(.5)$."),
        mc("Worked examples", "With $V_A = .7$, $V_B = .3$ and $\\beta = 0$, the probability of choosing $A$ is", ".5", [".77", ".98", "1"], "Random choice."),
        mc("Worked examples", "After a reward following a rare transition, a model-based learner will usually", "switch the first-stage choice", ["repeat it", "stop responding", "choose randomly"], "It reasons about the structure.", true),
        mc("Theory and evidence", "Gillan and colleagues found reduced model-based control was linked to", "a transdiagnostic compulsivity factor", ["only OCD", "only depression", "age"], "$N = 1{,}413$."),
        mc("Theory and evidence", "Browning and colleagues found anxious people", "did not adjust learning rates to environmental volatility", ["learned perfectly", "never learned", "had no anxiety"], "A computational account."),
        mc("Theory and evidence", "Studies of parameter reliability found that learning-model parameters often have", "only modest test-retest reliability", ["perfect reliability", "negative reliability", "no variance"], "Limits individual difference use.", true),
        mc("Common mistakes", "A fitted parameter is automatically", "not a validated measure of a brain process", ["a direct neural measure", "a diagnosis", "reliable"], "Check recovery."),
        mc("Common mistakes", "Model-based and model-free control are", "descriptions of strategies, not necessarily separate brain modules", ["proven separate organs", "the same thing", "irrelevant"], "A useful framework."),
        mc("Common mistakes", "Computational parameters currently provide", "no validated clinical diagnostic tests", ["accurate diagnostic tests", "cures", "full explanations"], "Translation is limited.", true),
        mc("Quick reference", "The two-step task is designed to separate", "model-based from model-free control", ["memory from attention", "sleep from wake", "language from vision"], "Daw and colleagues."),
        mc("Quick reference", "The drift diffusion model describes", "accumulation of evidence toward a decision boundary", ["blood flow", "synaptic growth", "gene expression"], "Used for ADHD."),
      ],
    },
    {
      id: "decision-neuroscience-value-choice",
      subject: "Psychology",
      stage: "Research",
      title: "Decision Neuroscience: Value, Evidence Accumulation and Choice",
      keywords: ["decision neuroscience", "subjective value in vmpfc and striatum", "common currency value signal", "drift diffusion model", "evidence accumulation in parietal cortex", "speed accuracy tradeoff", "hyperbolic delay discounting", "dual systems versus single valuation system", "attentional drift diffusion model", "exploration versus exploitation in the brain", "neuromarketing predictions", "lateral prefrontal cortex and self control"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Decision neuroscience** (including **neuroeconomics**) studies how the brain represents the values of options, accumulates evidence and selects actions, using models from economics and psychology together with neural recordings, imaging and stimulation. Its aim is to describe the computations that produce choices, and to test economic and psychological theories against brain data.",
        "Two broad problems are studied. **Value-based choice** asks how we compare options that differ in many ways, such as a snack, a paycheck or a vacation. **Perceptual or evidence-based choice** asks how noisy evidence is accumulated to decide what we saw. Both have been described with models in which evidence or value is accumulated until a threshold is reached.",
        "The field has produced some of the best-developed links between mathematical models and neural data in psychology, and also some of the clearest cautions about overinterpreting brain images.",
      ],
      key: [
        "**Subjective value:** the worth of an option to the individual, which can be inferred from choices. The ventromedial prefrontal cortex (vmPFC), orbitofrontal cortex (OFC) and ventral striatum carry value signals.",
        "**Common currency:** the idea that different kinds of goods are compared on a single scale of value in the brain.",
        "**Drift diffusion model (DDM):** noisy evidence accumulates at a **drift rate** $v$ until it reaches one of two **boundaries** $\\pm a$. Higher drift gives faster and more accurate decisions, and higher boundaries give slower and more accurate ones.",
        "**Delay discounting:** future rewards are worth less. A **hyperbolic** form $V = \\dfrac{A}{1 + kD}$ fits human and animal choices better than exponential discounting, and steeper discounting (larger $k$) is linked to impulsivity and addiction.",
        "**Exploration and exploitation:** choosing a known good option versus trying an uncertain one to learn more.",
      ],
      theory: [
        "**Value computation and comparison.** Value signals depend on attributes such as magnitude, probability and delay, and are integrated into a single signal. Comparison of options is thought to involve a competitive process, with later stages converting value differences into action.",
        "**Evidence accumulation.** In perceptual decisions, neurons in parietal and frontal areas show activity that ramps up at a rate proportional to the strength of the evidence and reaches a roughly constant level just before the decision. This resembles the accumulation to a boundary in the DDM, and it explains the speed-accuracy trade-off and the shape of response time distributions.",
        "**Attention and value.** In value-based choice, where people look influences what they choose: options that have been fixated longer are chosen more often, and models that let fixation amplify the accumulation of value for the looked-at item explain this pattern.",
        "**Self-control.** Whether choices between immediate and delayed rewards reflect two competing systems (an impulsive one and a deliberative one) or a single valuation system that discounts delays is debated. Lateral prefrontal regions are associated with the ability to choose delayed rewards.",
        "**Limits.** Imaging studies show associations between value and brain activity, but conclusions about causal roles require stimulation, lesion or recording work, and many findings are based on small samples and require careful consideration of reverse inference.",
      ],
      proofs: [
        "**Value neurons in the orbitofrontal cortex (2006).** Padoa-Schioppa and Assad recorded from the OFC of monkeys that chose between different juices offered in varying amounts. Some neurons encoded the **offer value** of one juice, some the **chosen value** and some the identity of the chosen juice, independent of the particular amounts and positions. The finding supports the idea of value representations that are separate from sensory and motor features.",
        "**Subjective value in people (2007, 2012).** Kable and Glimcher had people choose between immediate and delayed monetary rewards, and found that activity in the ventral striatum, vmPFC and posterior cingulate cortex tracked the subjectively discounted value of the delayed option, with discount rates that differed between individuals. Levy and Glimcher's meta-analysis (2012) of many studies found that overlapping regions, mainly vmPFC and ventral striatum, tracked subjective value for different kinds of rewards, which supports the common currency idea, although the evidence rests on the resolution of imaging.",
        "**Ramping activity in the parietal cortex (2002).** Roitman and Shadlen recorded from neurons in the lateral intraparietal area of monkeys deciding about the direction of motion of random dots. The firing rate rose gradually, with a steeper rise when the motion was more coherent, and reached a similar level before the monkey's eye movement choice, whichever direction and coherence. Gold and Shadlen (2007) related this to the accumulation of evidence in the DDM. Later work has found that single neurons can show more complex dynamics than gradual ramping, and that the interpretation is still debated.",
        "**Two systems or one? (2004, 2007).** McClure, Laibson, Loewenstein and Cohen found that choices involving an immediate reward engaged limbic regions more, and choices between delayed options engaged lateral prefrontal regions more, and proposed two systems. Kable and Glimcher (2007) found that a single region set tracked discounted value at all delays, which favors a single system. Figner and colleagues (2010) found that disrupting the left lateral prefrontal cortex with TMS made people choose immediate rewards more often, without changing the subjective valuation of the options, which suggests a role for control. The debate is unresolved.",
        "**Fixations bias choice (2010).** Krajbich, Armel and Rangel recorded eye movements as people chose between snack foods. Options that were looked at longer were more likely to be chosen, and the attentional DDM, in which the value of the fixated item is weighted more heavily, predicted choices and response times better than a model without attention. The findings link attention and value in a quantitative way, though the direction of causation (looking at what one likes or liking what one looks at) is not fully settled.",
        "**Steeper discounting and addiction (1999).** Bickel, Odum and Madden found that opioid-dependent individuals discounted delayed rewards more steeply than non-dependent controls. Later studies found that steeper discounting is associated with several addictive behaviors, and it is partly a stable trait. Whether steep discounting is a cause or a consequence of addiction is not well established.",
        "**Exploration in the brain (2006).** Daw, O'Doherty, Dayan, Seymour and Dolan used a multi-armed bandit task and found that frontopolar regions were more active on trials in which participants explored an uncertain option than when they exploited the best known one. This supports the idea that exploration is a distinct mode of choice, although imaging cannot show that these regions cause the exploration.",
        "**Predicting real-world behavior from brain activity (2012).** Falk, Berkman and Lieberman scanned smokers while they viewed anti-smoking messages, and found that activity in the medial prefrontal cortex predicted the response of a larger population to the campaign, better than the participants' own ratings did. This was cited as evidence that brain activity can reveal preferences that people cannot report. The sample was small, and such results need replication before they can guide practice.",
      ],
      example: [
        "**DDM.** With boundaries at $\\pm a = \\pm 1$ and noise $\\sigma = 1$, the probability of reaching the correct boundary is $\\dfrac{1}{1 + e^{-2av/\\sigma^2}}$ and the mean decision time is $\\dfrac{a}{v}\\tanh\\!\\left(\\dfrac{av}{\\sigma^2}\\right)$. For $v = 0.5$: accuracy $= \\dfrac{1}{1 + e^{-1}} \\approx .73$ and time $= 2\\tanh(.5) \\approx 0.92$ s. For $v = 1$: accuracy $\\approx .88$ and time $\\approx 0.76$ s. Stronger evidence gives faster and more accurate decisions.",
        "**Hyperbolic discounting.** With $k = .05$ per day, a reward of $100$ received in $D = 30$ days is worth $\\dfrac{100}{1 + .05 \\times 30} = 40$ now. For $D = 10$ the value is about $67$, and for $D = 100$ about $17$.",
        "**Preference reversal.** Choose between $50$ dollars at time $D$ and $100$ dollars $30$ days later, with $k = .05$. At $D = 0$: $50$ against $\\dfrac{100}{1 + 1.5} = 40$, so choose the smaller, sooner reward. At $D = 100$ days: $\\dfrac{50}{1 + 5} \\approx 8.3$ against $\\dfrac{100}{1 + 6.5} \\approx 13.3$, so choose the larger, later reward. Exponential discounting cannot produce this reversal.",
      ],
      mistakes: [
        "Concluding that a region **is** the value center from activation alone.",
        "Taking the **DDM** as a literal description of neurons. It is a model that fits data.",
        "Assuming that **two systems** is established for self-control.",
        "Treating **neuromarketing** predictions as validated without replication.",
        "Ignoring that **steep discounting** may be a consequence as well as a cause of addiction.",
      ],
      formulas: [
        "DDM (unbiased start, boundaries $\\pm a$): $P(\\text{correct}) = \\dfrac{1}{1 + e^{-2av/\\sigma^2}}$; mean decision time $= \\dfrac{a}{v}\\tanh\\!\\left(\\dfrac{av}{\\sigma^2}\\right)$",
        "hyperbolic discounting: $V = \\dfrac{A}{1 + kD}$; exponential: $V = Ae^{-rD}$",
        "response time $=$ decision time $+$ nondecision time $t_0$",
        "attentional DDM: accumulation weights the value of the fixated item more",
      ],
      deep: {
        intro: [
          "**Risk and uncertainty.** People differ in their attitudes to risk and ambiguity, and imaging studies relate them to activity in the insula and striatum. Parameters from choice models can be linked to individual differences in the brain.",
          "**Neural stimulation.** Brain stimulation can be used to test whether a region is necessary for a decision-making component, for instance TMS over the lateral prefrontal cortex.",
          "**Individual differences.** Neural measures of value signals have limited reliability and often small samples, which restricts the claims about individual differences that can be made.",
        ],
        key: [
          "**Risk attitude:** the preference for or against options with uncertain outcomes.",
          "**Causal test:** a manipulation (stimulation, lesion) that tests necessity.",
          "**Reliability limits:** low reliability reduces the observed correlations between neural and behavioral measures.",
        ],
        example: [
          "**Risk attitude.** A person who prefers a sure $40$ dollars to a coin flip for $100$ dollars or nothing.",
          "**Causal test.** TMS to the lateral prefrontal cortex changes the share of impulsive choices.",
          "**Reliability.** Scan-based value signals that differ between sessions in the same person.",
        ],
        mistakes: [
          "Interpreting correlations between a noisy neural measure and behavior without considering reliability.",
          "Treating stimulation effects as specific to one process.",
          "Assuming that attitudes to risk are fixed traits.",
        ],
        formulas: [
          "maximum observable correlation $= \\sqrt{r_{xx} r_{yy}}$",
          "TMS effect: change in choices after disruption versus control",
          "risk attitude: compare the certainty equivalent with the expected value of a gamble",
        ],
      },
      quiz: [
        mc("Basics", "The brain regions most often linked to subjective value are the vmPFC and", "ventral striatum", ["cerebellum", "occipital cortex", "brainstem only"], "In many studies."),
        mc("Basics", "In the drift diffusion model, a higher drift rate gives", "faster and more accurate decisions", ["slower decisions", "random decisions", "no decisions"], "Stronger evidence."),
        mc("Key ideas", "Hyperbolic discounting is $V = A/(1 + kD)$, where $k$ measures", "how steeply the future is discounted", ["reward size", "accuracy", "noise"], "Larger $k$ is more impulsive."),
        mc("Key ideas", "A common currency of value means that", "different goods are compared on a single scale", ["all goods are equal", "values are random", "value is unmeasurable"], "Levy and Glimcher."),
        mc("Worked examples", "With $k = .05$, a reward of $100$ in $30$ days is worth now", "40", ["50", "30", "100"], "$100/(1+1.5)$."),
        mc("Worked examples", "With $v = 1$, $a = 1$ and $\\sigma = 1$, DDM accuracy is about", ".88", [".50", ".73", ".99"], "$1/(1+e^{-2})$."),
        mc("Worked examples", "Preferring $50$ now to $100$ in $30$ days but preferring $100$ in $130$ days to $50$ in $100$ days is", "a preference reversal, produced by hyperbolic discounting", ["exponential discounting", "random choice", "risk aversion"], "Time-inconsistent.", true),
        mc("Theory and evidence", "Roitman and Shadlen found parietal neuron firing rates", "ramped up faster with stronger motion evidence", ["fell with evidence", "did not change", "stopped at random"], "Evidence accumulation."),
        mc("Theory and evidence", "Krajbich, Armel and Rangel found options looked at longer were", "chosen more often", ["chosen less often", "ignored", "worth less"], "Attention biases choice."),
        mc("Theory and evidence", "Kable and Glimcher's results favored", "a single valuation system for delayed rewards", ["two separate systems", "no valuation", "random activity"], "A debated issue.", true),
        mc("Common mistakes", "Activity in a region during valuation proves that the region", "is where value is computed, which needs causal evidence", ["causes choice", "is the value center", "stores money"], "Correlation."),
        mc("Common mistakes", "Neuromarketing studies of small samples", "need replication before guiding practice", ["are validated", "always generalize", "are proven"], "Falk and colleagues."),
        mc("Common mistakes", "Steep discounting in addicted people is", "possibly a cause and a consequence of addiction", ["definitely only a cause", "definitely only a consequence", "unrelated"], "Direction unclear.", true),
        mc("Quick reference", "Trying an uncertain option to learn more is", "exploration", ["exploitation", "discounting", "habit"], "Versus exploitation."),
        mc("Quick reference", "The speed-accuracy trade-off in the DDM is controlled by the", "decision boundary", ["drift sign", "noise color", "reward size only"], "Higher boundary is slower and more accurate."),
      ],
    },
    {
      id: "social-neuroscience-brain-social-behavior",
      subject: "Psychology",
      stage: "Research",
      title: "Social Neuroscience: Brain Systems for Understanding and Influencing Others",
      keywords: ["social neuroscience", "empathy for pain and anterior insula", "social pain and cyberball", "mirror neuron system critique", "oxytocin and trust", "social brain hypothesis", "brain to brain coupling", "ventromedial prefrontal lesions and moral judgment", "neural basis of conformity", "inflated brain behavior correlations", "overlap versus shared representation", "social cognition networks in the brain"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Social neuroscience** studies the neural mechanisms behind social behavior: how the brain supports understanding others' minds, feeling with them, being affected by their approval or rejection, cooperating and conforming. It combines methods from social psychology, neuroscience and economics.",
        "The field has produced influential claims, such as that social pain shares mechanisms with physical pain, that mirror neurons explain empathy and understanding, and that a hormone, oxytocin, raises trust. Many of these claims have been refined or questioned as methods have improved, and the history illustrates the difficulties of linking social concepts to brain data.",
        "A careful reader asks what each result shows: that a region is **active** in a task (correlation), that it is **necessary** (lesion or stimulation), and that the activity is **specific** to the social process (not generic arousal, attention or effort).",
      ],
      key: [
        "**Mentalizing network:** regions including the temporoparietal junction, medial prefrontal cortex and precuneus, active when reasoning about other people's beliefs and intentions.",
        "**Empathy for pain:** seeing a loved one in pain engages affective pain regions, such as the anterior insula and the anterior mid-cingulate cortex, but less of the sensory regions.",
        "**Social pain:** social exclusion activates regions also linked with physical pain, notably the dorsal anterior cingulate cortex.",
        "**Mirror neurons:** neurons in monkey premotor cortex that fire both when performing and when observing an action.",
        "**Oxytocin:** a hormone proposed to increase trust and bonding, studied with nasal spray in humans.",
      ],
      theory: [
        "**Specialization and sharing.** Some regions show activity that is selective for social tasks, such as reasoning about beliefs, while others, such as the insula, are active in many non-social contexts. Many social processes recruit general-purpose systems for attention, memory, reward and control, so the idea of a dedicated social brain is only partly supported.",
        "**Overlap does not mean identity.** Two tasks activating the same region at the resolution of fMRI may rely on different neural populations or patterns. Multivariate pattern analyses have tested whether the patterns for physical and social pain are the same, with mixed results.",
        "**Reward and influence.** Agreement with others engages reward circuits, and disagreement engages signals of error, which suggests that conformity may be a form of learning from social feedback.",
        "**Interaction in real time.** Studies that record the brain activity of two people interacting (hyperscanning) test whether their neural activity aligns during communication, which static studies of individual brains cannot.",
        "**Pitfalls.** The field has been affected by small samples, flexible analysis and reverse inference, so that effect sizes for brain-behavior correlations were inflated and some celebrated findings did not replicate.",
      ],
      proofs: [
        "**Empathy for pain (2004).** Singer and colleagues scanned women while they received a painful shock or saw their partner receive one. Both conditions activated the anterior insula and anterior cingulate cortex, regions linked with the affective side of pain, but only receiving the shock activated the sensory regions. Lamm, Decety and Singer's meta-analysis (2011) found that the anterior insula and the anterior mid-cingulate cortex were consistently active in empathy-for-pain studies. The overlap is partial, and later work has asked how specific these regions are to empathy and how much they reflect general salience or negative affect.",
        "**Social exclusion and the dorsal cingulate (2003).** Eisenberger, Lieberman and Williams had participants play a ball-tossing game (Cyberball) in which they were later excluded by the other players. Exclusion activated the dorsal anterior cingulate cortex, and the activity correlated with reported distress. This led to the claim that social pain uses the same neural circuitry as physical pain. Later work (for example Woo and colleagues, 2014) found that a pattern of activation that predicts physical pain did not respond to social rejection, which suggests that the overlap is in regions and not in the detailed neural patterns.",
        "**Mirror neurons (1992 onward).** Di Pellegrino and Rizzolatti and colleagues found neurons in the premotor area F5 of macaque monkeys that fired when the monkey grasped an object and when it watched another grasp it. This inspired theories that the mirror system underlies action understanding, imitation, empathy and language. Hickok (2009) listed problems with the claim that mirror neurons are necessary for action understanding, for example that patients with damage to motor areas can understand actions. Evidence for human mirror neurons rests on indirect imaging, and hypotheses that a \"broken mirror system\" explains autism were not supported by meta-analysis (Hamilton, 2013).",
        "**Oxytocin and trust (2005, 2015, 2016).** Kosfeld and colleagues gave men nasal oxytocin or placebo before a trust game with an investor and a trustee. About $45\\%$ of the oxytocin group showed maximal trust, against about $21\\%$ of the placebo group. This was widely publicized. Nave, Camerer and McCullough (2015) reviewed the later studies and concluded that the evidence for a trust-increasing effect was weak, and Walum, Waldman and Young (2016) highlighted low power, a lack of evidence that nasal spray reaches the brain in relevant amounts and flexible analysis. The effect, if it exists, is probably small and depends on context.",
        "**Neural signals of conformity (2009).** Klucharev, Hytönen, Rijpkema, Smidts and Fernández had participants rate faces and then learn the group's ratings. When their rating differed from the group's, activity in the rostral cingulate zone and ventral striatum showed a pattern like a prediction error, which predicted later changes toward the group opinion. The findings suggest that conformity engages learning signals, although the study cannot show that those signals cause conformity.",
        "**Brain-to-brain coupling (2010).** Stephens, Silbert and Hasson recorded fMRI from a speaker telling a story and from listeners hearing it. Activity in listeners' brains became coupled to the speaker's with a delay, and the degree of coupling predicted how well the listeners understood the story. The result shows that communication aligns brain activity, but the correlational design does not show which processes drive the alignment.",
        "**Lesions and moral judgment (2001, 2007).** Greene and colleagues found that moral dilemmas that involve personally causing harm engaged emotion-related regions more than impersonal dilemmas. Koenigs and colleagues (2007) found that patients with damage to the ventromedial prefrontal cortex gave more utilitarian answers (accepting harm for a greater good) in personal dilemmas. This suggests that emotional processing contributes to judgment, though the interpretation of the dilemmas and the generality of the finding have been debated.",
        "**Inflated correlations (2009).** Vul, Harris, Winkielman and Pashler reviewed studies reporting correlations between brain activity and personality or emotion measures and found that many exceeded the maximum possible given the reliability of the measures. If both measures have a reliability near $.8$ the correlation cannot be above about $.8$, and the reported values often were. The authors concluded that selecting voxels using the same data used to estimate the correlation had inflated them. Studies since then have used independent data for selection.",
      ],
      example: [
        "**Oxytocin trust game.** About $45\\%$ (about $13$ of $29$) of oxytocin participants and $21\\%$ (about $6$ of $29$) of placebo participants showed maximal trust: a $24$ percentage point difference. With groups of this size the study is small.",
        "**Power in small studies.** With $n = 29$ per group, power to detect $d = 0.2$ is about $\\Phi(0.2\\sqrt{29/2} - 1.96) = \\Phi(-1.20) \\approx .12$. For $d = 0.5$ it is about $.48$, and for $d = 0.8$ about $.86$. A study of this size has little chance of detecting a small effect, and significant results are likely to be exaggerated.",
        "**Reliability ceiling.** If a brain measure has test-retest reliability $.70$ and a behavioral measure $.80$, the maximum correlation is $\\sqrt{.70 \\times .80} \\approx .75$. A reported correlation of $.90$ is therefore not plausible as a true correlation.",
      ],
      mistakes: [
        "Believing that overlapping activation in a region shows that two processes **share a mechanism**.",
        "Assuming that **mirror neurons** have been shown to explain empathy, imitation and autism.",
        "Treating **oxytocin** as the \"trust hormone\" without noting the weak replication record.",
        "Interpreting **brain-behavior correlations** above the reliability ceiling as real.",
        "Treating **reverse inference** (this region was active so the process occurred) as proof.",
      ],
      formulas: [
        "power for $n$ per group: $\\approx \\Phi\\!\\left(d\\sqrt{n/2} - 1.96\\right)$",
        "maximum observable correlation $= \\sqrt{r_{xx}\\, r_{yy}}$",
        "overlap in region $\\neq$ same neural population or pattern",
        "active (correlational) $\\ne$ necessary (lesion or stimulation) $\\ne$ specific (selectivity)",
      ],
      deep: {
        intro: [
          "**Autism and social brain research.** Studies of autism have examined mentalizing, face processing and reward responses to social stimuli. Results are heterogeneous, and the field has moved away from single-system explanations.",
          "**Social isolation and the brain.** Studies of loneliness and social network size find correlations with brain structure and with health. Most are cross-sectional, so causal direction is uncertain.",
          "**The social brain hypothesis.** Dunbar proposed that primate brain size evolved in response to the demands of social life, based on the relation between neocortex size and group size. Later analyses (DeCasien and colleagues, 2017) suggested that diet may predict primate brain size better than social group size.",
        ],
        key: [
          "**Heterogeneity in autism research:** inconsistent findings across studies and individuals.",
          "**Cross-sectional correlation:** an association measured at one time, which cannot give the direction of causation.",
          "**Social brain hypothesis:** the idea that social complexity drove the evolution of large brains.",
        ],
        example: [
          "**Heterogeneity.** One study finds reduced face-region activity in autism and another finds none.",
          "**Cross-sectional.** Lonelier adults have smaller volumes in a region, but loneliness could be a cause or an effect.",
          "**Social brain.** Primates in larger groups have relatively larger neocortex in one analysis and not in another.",
        ],
        mistakes: [
          "Generalizing from one group of participants to all individuals with a condition.",
          "Reading direction of causation from cross-sectional correlations.",
          "Treating a single comparative analysis as settled evidence about evolution.",
        ],
        formulas: [
          "cross-sectional association: $r$ at one time, direction unknown",
          "group difference with high heterogeneity: small average effect, large overlap",
          "comparative correlation depends on the species sample and the variables chosen",
        ],
      },
      quiz: [
        mc("Basics", "Empathy for pain studies have found activity in the anterior insula and", "anterior cingulate cortex", ["occipital cortex", "cerebellum", "primary motor cortex"], "Affective pain regions."),
        mc("Basics", "Mirror neurons in monkeys fire when the animal", "performs an action and when it watches the action", ["sleeps", "hears music", "only performs the action"], "Premotor area F5."),
        mc("Key ideas", "The mentalizing network includes the medial prefrontal cortex and", "temporoparietal junction", ["visual cortex", "cerebellum", "spinal cord"], "Reasoning about others' beliefs."),
        mc("Key ideas", "Hyperscanning measures", "brain activity of two or more interacting people", ["only one brain", "genes", "hormones in blood"], "Brain-to-brain coupling."),
        mc("Worked examples", "With $n = 29$ per group, the power to detect $d = 0.2$ is about", ".12", [".80", ".50", ".95"], "Very low."),
        mc("Worked examples", "With reliabilities $.70$ and $.80$, the maximum correlation is about", ".75", [".95", ".56", "1.0"], "$\\sqrt{.56}$."),
        mc("Worked examples", "In Kosfeld and colleagues' study, maximal trust was shown by about", "45% with oxytocin and 21% with placebo", ["5% versus 5%", "90% versus 10%", "no one"], "A 24 point difference.", true),
        mc("Theory and evidence", "Woo and colleagues found a multivariate pattern predicting physical pain", "did not respond to social rejection", ["responded identically", "did not exist", "responded to nothing"], "Overlap is not identity."),
        mc("Theory and evidence", "Vul and colleagues argued that many brain-behavior correlations were inflated because of", "selecting voxels using the same data", ["small effects", "using EEG", "using placebo"], "Circular analysis."),
        mc("Theory and evidence", "Hamilton's meta-analysis of the broken mirror system hypothesis of autism found", "no support for it", ["strong support", "complete proof", "reversal"], "2013.", true),
        mc("Common mistakes", "Two tasks activating the same region show that they", "may not use the same neural mechanism", ["share a mechanism", "are identical", "are social"], "Resolution limits."),
        mc("Common mistakes", "Oxytocin is", "not an established trust hormone given weak replication", ["a proven trust hormone", "a cure for autism", "harmless always"], "Nave and colleagues."),
        mc("Common mistakes", "Reverse inference from region activity to a social process is", "unreliable unless the region is specific", ["proof", "always valid", "the standard"], "Poldrack.", true),
        mc("Quick reference", "Patients with ventromedial prefrontal damage gave more", "utilitarian answers in personal moral dilemmas", ["selfish answers only", "random answers", "no answers"], "Koenigs and colleagues."),
        mc("Quick reference", "The social brain hypothesis links brain size to", "the demands of social group living", ["diet only", "body size only", "climate only"], "Dunbar; contested."),
      ],
    },
    {
      id: "machine-learning-psychology-prediction-interpretation",
      subject: "Psychology",
      stage: "Research",
      title: "Machine Learning in Psychology: Prediction, Overfitting and Interpretation",
      keywords: ["machine learning in psychology", "prediction versus explanation in psychology", "overfitting and cross validation", "bias variance tradeoff", "regularization ridge and lasso", "data leakage in model evaluation", "predicting personality from digital footprints", "suicide risk prediction models", "fragile families challenge", "interpretable machine learning shap", "language models as research participants", "auc and precision recall"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Machine learning (ML)** uses algorithms that learn patterns from data to make predictions, instead of testing a specified theoretical model. In psychology, it is used to predict outcomes such as depression, academic success or suicide risk from questionnaires, brain scans, language and smartphone data, and to analyze text, images and speech.",
        "ML shifts the focus from **explanation** (which variables cause the outcome, and what is the size of the effect?) to **prediction** (how accurately can we forecast the outcome in new people?). Yarkoni and Westfall (2017) argued that psychology has focused on explanation, and that out-of-sample prediction would give a more honest test of its theories.",
        "The strength of ML is flexibility, and the main danger is **overfitting**: a flexible model can fit noise in the sample, and give impressive accuracy that disappears in new data. The central skills are proper evaluation, understanding of base rates and cautious interpretation.",
      ],
      key: [
        "**Supervised learning:** learn a mapping from predictors to a known outcome, using methods from penalized regression to random forests, boosted trees and neural networks.",
        "**Overfitting and the bias-variance trade-off:** simple models have high bias and low variance, and flexible models have low bias and high variance. Test error is lowest at intermediate complexity.",
        "**Cross-validation:** repeatedly train on part of the data and test on the rest. In $k$-fold cross-validation each case is used for testing once. **Data leakage**, in which information from the test data influences training, makes estimates too optimistic.",
        "**Regularization:** penalizing large coefficients to reduce variance. **Ridge** shrinks coefficients, and **lasso** sets some exactly to zero. For orthonormal predictors, ridge estimates equal $\\dfrac{\\hat\\beta_{OLS}}{1 + \\lambda}$.",
        "**Evaluation:** accuracy can be misleading with rare outcomes. The **AUC** is the probability that a random positive case is ranked above a random negative case, and **precision** (positive predictive value) depends on the base rate.",
      ],
      theory: [
        "**Prediction is not explanation.** A model that predicts well need not reveal causes, and predictors may be proxies for other things (for example, language use predicts depression because of correlates of depressed mood). Interpretability tools such as feature importance and SHAP values describe the model, not the world.",
        "**Out-of-sample testing.** A model must be tested on data that played no role in choosing features, tuning or training. With small samples, estimates of accuracy from cross-validation are very uncertain and are inflated when many models or pipelines are tried. A final held-out test set, or external validation in a different population, gives the strongest evidence.",
        "**Base rates.** For rare outcomes, even good models give many false alarms. A screening model with high AUC can have a low positive predictive value, and may not be useful for decisions with costly or risky consequences.",
        "**Fairness and validity.** Models trained on biased labels or unrepresentative data reproduce the bias. The label used as the outcome (for example, an administrative record) may not measure the construct of interest, as in the health algorithm case.",
        "**ML as a measurement and research tool.** Language models and other ML methods can measure psychological constructs in text, speech and images at a scale that questionnaires cannot, and may simulate aspects of human responses, but they need validation against human data and checks for hidden biases.",
      ],
      proofs: [
        "**Prediction versus explanation (2017).** Yarkoni and Westfall argued that psychologists typically fit models to a sample and report in-sample variance explained, which overstates how well the models would predict new cases. They recommended routine cross-validation, noting that many models that appear to be supported by in-sample statistics have poor predictive accuracy and that complex theories might be tested against simple benchmarks.",
        "**Small samples inflate accuracy (2017).** Varoquaux reviewed ML in neuroimaging and found that cross-validated accuracy estimates in studies with fewer than about $100$ participants have large error bars, often $\\pm 10$ percentage points, and that reported accuracy tends to fall as the sample grows. Poldrack, Huckins and Varoquaux (2020) found that studies of diagnostic classification from imaging in psychiatric conditions reported accuracy that decreased with sample size, consistent with overfitting and publication bias.",
        "**Digital footprints and personality (2013, 2015).** Kosinski, Stillwell and Graepel used the Facebook likes of about $58{,}000$ volunteers to predict attributes. Accuracy was high for some characteristics (for example, distinguishing African American from Caucasian American users with an AUC of about $.95$) and modest for others (correlations of about $.4$ for traits such as openness). Youyou, Kosinski and Stillwell (2015) found that predictions based on about $300$ likes matched a spouse's judgments of personality in accuracy. The findings show that digital traces carry information about traits, and also raise privacy concerns.",
        "**Language and community health (2015).** Eichstaedt and colleagues analyzed tweets in U.S. counties and found that language, such as words for anger and negative relationships, predicted county-level heart disease mortality as well as or better than combinations of demographic, socioeconomic and health variables. The result shows the potential of language as a population-level measure, although it concerns communities and not individuals and the associations are correlational.",
        "**Prediction of suicidal behavior (2017, 2019).** Franklin and colleagues reviewed $365$ studies over $50$ years and found that prediction of suicidal thoughts and behaviors from traditional risk factors was only slightly better than chance, with no improvement over decades. Belsher and colleagues (2019) reviewed ML models and found that although the models had high AUC and specificity, their positive predictive values were very low, because suicide attempts are rare, so most people flagged would not go on to attempt. Such models need to be used with caution and care for harm.",
        "**The Fragile Families Challenge (2020).** Salganik and colleagues invited research teams to predict life outcomes of children (such as grade point average and eviction) from a rich dataset collected on about $4{,}000$ families. The $160$ teams used many advanced ML methods, and the best predictions were only slightly better than a simple benchmark model that used a few variables, and were not very accurate in an absolute sense. The study showed that more data and more complex algorithms do not guarantee accurate prediction of human lives.",
        "**Interpretability and bias (2019).** Obermeyer and colleagues showed that a health-care algorithm that predicted costs, in place of need, gave lower risk scores to Black patients who were as sick as white patients. The case shows that prediction models need to be examined for the validity of their labels and checked across groups, and that a model can be accurate on its stated target and still be unfair.",
        "**Language models as participants (2023).** Dillion, Tandon, Gu and Gray reported that the judgments of a large language model on the moral acceptability of scenarios correlated very highly with human averages. Researchers have raised the possibility of using such models to pilot materials and to simulate samples, and also the risks: the models reflect their training data (mostly from WEIRD sources), may not capture individual variation and can give a misleading impression of human response if used as a substitute without validation.",
      ],
      example: [
        "**Cross-validation.** With $n = 1{,}000$ and $5$-fold cross-validation, each iteration trains on $800$ cases and tests on $200$, and the five test scores are averaged. If the data are standardized using all $1{,}000$ cases before splitting, information leaks from the test cases into training.",
        "**Ridge.** An ordinary least squares coefficient is $\\hat\\beta = 2.0$ with orthonormal predictors. With a ridge penalty $\\lambda = 1$ the estimate is $\\dfrac{2.0}{1 + 1} = 1.0$, shrunk toward zero. A larger $\\lambda$ shrinks it further.",
        "**Base rate.** A model flags suicide risk with sensitivity $.80$ and specificity $.90$ for an outcome with a base rate of $1\\%$. Among $1{,}000$ people, $10$ will attempt and $8$ are flagged; of the $990$ who will not, $99$ are flagged. The positive predictive value is $\\dfrac{8}{8 + 99} \\approx 7.5\\%$, so about $92\\%$ of those flagged would not attempt.",
      ],
      mistakes: [
        "Reporting **in-sample** fit as evidence of predictive accuracy.",
        "**Leaking** test information into training through preprocessing, feature selection or tuning.",
        "Trying **many models and reporting the best** cross-validated score as an unbiased estimate.",
        "Equating **good prediction** with explanation or causal understanding.",
        "Ignoring **base rates** when evaluating screening models.",
      ],
      formulas: [
        "bias-variance: expected test error $=$ bias$^2$ $+$ variance $+$ irreducible noise",
        "ridge (orthonormal predictors): $\\hat\\beta_{\\text{ridge}} = \\dfrac{\\hat\\beta_{OLS}}{1 + \\lambda}$",
        "$\\text{PPV} = \\dfrac{\\text{sensitivity} \\times \\text{prevalence}}{\\text{sensitivity} \\times \\text{prevalence} + (1 - \\text{specificity})(1 - \\text{prevalence})}$",
        "AUC $= P(\\text{score of random positive} > \\text{score of random negative})$; chance $= .5$",
      ],
      deep: {
        intro: [
          "**Nested cross-validation.** When tuning hyperparameters, an inner loop selects them and an outer loop estimates performance, so that the same data are not used to choose a model and to evaluate it.",
          "**Calibration.** A model's predicted probabilities should match observed frequencies: among people given a predicted risk of $20\\%$, about $20\\%$ should have the outcome. Calibration matters for decisions and is separate from discrimination (AUC).",
          "**Causal ML.** Methods for estimating heterogeneous treatment effects aim to find who benefits from an intervention, but need randomized or well-controlled data and large samples, and results are often unstable.",
        ],
        key: [
          "**Nested cross-validation:** inner loop for tuning, outer loop for evaluation.",
          "**Calibration:** predicted probabilities that match observed frequencies.",
          "**Heterogeneous treatment effects:** differences in the effect of an intervention across people.",
        ],
        example: [
          "**Nested.** Tune the regularization strength in the inner folds and report the outer fold performance.",
          "**Calibration.** Of people predicted to have a $30\\%$ risk, $31\\%$ show the outcome.",
          "**Treatment effects.** A model suggests that an intervention works better for one subgroup, which needs testing in a new trial.",
        ],
        mistakes: [
          "Selecting hyperparameters using the test fold.",
          "Reporting AUC without checking calibration for decisions.",
          "Treating subgroup effects found by ML as established.",
        ],
        formulas: [
          "nested CV: outer test fold never used for tuning",
          "calibration: predicted risk $\\approx$ observed frequency",
          "heterogeneous effect: $\\tau(x) = E[Y(1) - Y(0) \\mid X = x]$",
        ],
      },
      quiz: [
        mc("Basics", "Overfitting means a model", "fits noise in the training data and generalizes poorly", ["is too simple", "has no parameters", "is perfectly general"], "Low training error, high test error."),
        mc("Basics", "In $k$-fold cross-validation, each case is used for testing", "exactly once", ["never", "$k$ times", "only in the last fold"], "Rotating folds."),
        mc("Key ideas", "Data leakage makes performance estimates", "too optimistic", ["too pessimistic", "exact", "undefined"], "Test information influences training."),
        mc("Key ideas", "Lasso regularization can set some coefficients", "exactly to zero", ["to infinity", "to one", "to negative values only"], "Performs variable selection."),
        mc("Worked examples", "An OLS coefficient of $2.0$ with ridge $\\lambda = 1$ (orthonormal predictors) becomes", "1.0", ["2.0", "4.0", "0.5"], "$2/(1+1)$."),
        mc("Worked examples", "With base rate $1\\%$, sensitivity $.80$ and specificity $.90$, the positive predictive value is about", "7.5%", ["80%", "90%", "50%"], "$8/107$."),
        mc("Worked examples", "With $n = 1{,}000$ and $5$-fold cross-validation, each model is trained on", "800 cases", ["200 cases", "1,000 cases", "500 cases"], "Test on 200.", true),
        mc("Theory and evidence", "Franklin and colleagues found prediction of suicidal behavior from traditional risk factors was", "only slightly better than chance", ["near perfect", "perfect", "worse than chance"], "365 studies."),
        mc("Theory and evidence", "In the Fragile Families Challenge, the best predictions of life outcomes were", "only slightly better than a simple benchmark", ["far better than simple models", "perfect", "not attempted"], "160 teams."),
        mc("Theory and evidence", "Studies of ML classification from neuroimaging found accuracy tends to", "fall as sample size increases", ["rise as sample size increases", "stay the same", "reach 100%"], "Overfitting and bias.", true),
        mc("Common mistakes", "In-sample fit is evidence of", "nothing about out-of-sample predictive accuracy", ["predictive accuracy", "causal effects", "validity"], "Yarkoni and Westfall."),
        mc("Common mistakes", "Good prediction implies", "not necessarily explanation or causation", ["causation", "a valid theory", "fairness"], "Predictors may be proxies."),
        mc("Common mistakes", "A screening model with high AUC for a rare outcome may still have", "a low positive predictive value", ["a high PPV", "no errors", "perfect calibration"], "Base rate.", true),
        mc("Quick reference", "AUC of $.5$ means the model performs", "at chance level", ["perfectly", "worse than chance always", "with certainty"], "Ranking at random."),
        mc("Quick reference", "Nested cross-validation uses an inner loop for", "tuning hyperparameters", ["final testing", "collecting data", "explaining results"], "Outer loop evaluates."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const loop = (() => {
    const steps = [["Behavior", "choices in a task"], ["Fit a model", "learning, inference"], ["Parameters", "alpha, beta, drift"], ["Relate", "to symptoms, brain"]];
    let inner = text(280, 16, "The computational modeling loop", label("fg-ta", "middle", 14));
    steps.forEach(([a, b], i) => {
      const x = 8 + i * 138;
      inner += rect(x, 36, 124, 56, i === 3 ? "fg-fill-c" : "fg-fill-a", 10) + text(x + 62, 60, a, label("fg-t", "middle", 12)) + text(x + 62, 78, b, label("fg-tm", "middle", 10));
      if (i < 3) inner += arrow(x + 126, 64, x + 136, 64, "fg-ink");
    });
    inner += text(280, 122, "Checks: parameter recovery, model comparison, reliability,", label("fg-tb", "middle", 11)) + text(280, 138, "and whether the parameters add to what symptoms already show.", label("fg-tb", "middle", 11));
    return FG.svg(inner, "Four boxes in sequence: behavior in a task, fit a model, estimated parameters, and relate them to symptoms and brain measures, with checks on recovery, model comparison and reliability", { w: 560, h: 152 });
  })();
  const stay = (() => {
    const c = chart({ x: [0, 9.6], y: [0, 1.05], pad: { l: 52, r: 16, t: 28, b: 62 } });
    const names = ["rewarded,", "rewarded,", "unrewarded,", "unrewarded,"];
    const names2 = ["common", "rare", "common", "rare"];
    const mf = [0.8, 0.8, 0.4, 0.4], mb = [0.8, 0.4, 0.4, 0.8];
    return c.wrap(c.axes({ ylabel: "probability of repeating the first-stage choice", origin: false, yticks: [[0.25], [0.5], [0.75], [1]] }) +
      mf.map((v, i) => c.rect(0.4 + i * 2.35, 0, 0.4 + i * 2.35 + 0.9, v, "fg-fill-b") + c.rect(1.35 + i * 2.35, 0, 1.35 + i * 2.35 + 0.9, mb[i], "fg-fill-a") + c.text(1.3 + i * 2.35, -0.07, names[i], label("fg-tm", "middle", 9)) + c.text(1.3 + i * 2.35, -0.14, names2[i] + " transition", label("fg-tm", "middle", 9))).join("") +
      c.text(3.0, 1.0, "orange: model-free", label("fg-tb", "start", 10)) + c.text(6.0, 1.0, "blue: model-based", label("fg-ta", "start", 10)),
      "A grouped bar chart of the probability of repeating a choice in the two step task: a model free learner repeats after any reward, while a model based learner repeats after a reward following a common transition or after no reward following a rare transition");
  })();
  FIGURES["computational-psychiatry-models-inference"] = [
    { section: "Key ideas", caption: "Models turn choices into parameters that can be related to symptoms and brain measures.", svg: loop },
    { section: "Worked examples", caption: "The two-step task: how model-free and model-based learners differ after rewards and rare transitions (illustrative).", svg: stay },
  ];

  const ddm = (() => {
    const c = chart({ x: [0, 1.6], y: [-1.3, 1.3], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const noise = (t, k) => 0.07 * Math.sin(23 * t + k) + 0.05 * Math.sin(41 * t + 2 * k);
    return c.wrap(c.axes({ xlabel: "time (s)", ylabel: "accumulated evidence", origin: false, xticks: [[0.5], [1]], yticks: [] }) +
      c.line(0, 1, 1.6, 1, "fg-ink", true) + c.line(0, -1, 1.6, -1, "fg-ink", true) + c.line(0, 0, 1.6, 0, "fg-grid", true) +
      c.curve((t) => Math.min(1, 1.25 * t + noise(t, 1)), "fg-a", { from: 0, to: 0.86 }) + c.curve((t) => Math.min(1, 0.85 * t + noise(t, 3)), "fg-c", { from: 0, to: 1.2 }) + c.curve((t) => Math.max(-1, -0.9 * t + noise(t, 5)), "fg-b", { from: 0, to: 1.1 }) +
      c.text(1.58, 1.12, "boundary: choose A", label("fg-tm", "end", 10)) + c.text(1.58, -1.2, "boundary: choose B", label("fg-tm", "end", 10)) + c.text(0.9, 0.55, "fast, correct", label("fg-ta", "start", 10)) + c.text(1.25, 0.8, "slower", label("fg-tc", "start", 10)) + c.text(0.8, -0.5, "error", label("fg-tb", "start", 10)),
      "Three noisy evidence accumulation paths between two decision boundaries: one rising quickly to the upper boundary, one rising more slowly, and one that drifts down to the lower boundary and produces an error");
  })();
  const discount = (() => {
    const c = chart({ x: [0, 100], y: [0, 105], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "delay (days)", ylabel: "present value of a reward of 100", origin: false, xticks: [[10], [30], [50], [100]], yticks: [[25], [50], [75], [100]] }) +
      c.curve((d) => 100 / (1 + 0.05 * d), "fg-a", { from: 0, to: 100 }) + c.curve((d) => 100 * Math.exp(-0.0305 * d), "fg-b", { from: 0, to: 100 }) +
      c.line(30, 0, 30, 40, "fg-grid", true) + c.text(33, 44, "40 at 30 days", label("fg-t", "start", 10)) +
      c.text(99, 40, "hyperbolic: steep at first, flat later", label("fg-ta", "end", 10)) + c.text(99, 12, "exponential (same value at 30 days)", label("fg-tb", "end", 10)),
      "Two discounting curves for a reward of one hundred: a hyperbolic curve that falls steeply at short delays and then flattens, and an exponential curve with the same value of forty at thirty days");
  })();
  FIGURES["decision-neuroscience-value-choice"] = [
    { section: "Key ideas", caption: "Drift diffusion: noisy evidence accumulates to a boundary (illustrative paths).", svg: ddm },
    { section: "Worked examples", caption: "Hyperbolic discounting (k = .05 per day) compared with an exponential curve matched at 30 days.", svg: discount },
  ];

  const socialMap = (() => {
    const rows = [["Mentalizing", "reasoning about others' beliefs", "temporoparietal junction, medial prefrontal cortex, precuneus", "fg-fill-a"], ["Empathy and social pain", "feeling with others, rejection", "anterior insula, anterior cingulate cortex", "fg-fill-b"], ["Social reward and influence", "approval, conformity, trust", "ventral striatum, ventromedial prefrontal cortex", "fg-fill-c"]];
    let inner = text(280, 16, "Three social systems and their main regions", label("fg-ta", "middle", 13));
    rows.forEach(([a, b, c, cls], i) => {
      const y = 30 + i * 56;
      inner += rect(10, y, 150, 46, cls, 8) + text(85, y + 28, a, label("fg-t", "middle", 11)) + text(172, y + 20, b, label("fg-t", "start", 11)) + text(172, y + 37, c, label("fg-tm", "start", 10));
    });
    inner += text(280, 206, "Regions are shared with non-social functions; activation is not specificity.", label("fg-tb", "middle", 11));
    return FG.svg(inner, "A table with three social systems, mentalizing, empathy and social pain, and social reward and influence, each with its function and main brain regions", { w: 580, h: 218 });
  })();
  const smallN = (() => {
    const c = chart({ x: [0, 4], y: [0, 1.05], pad: { l: 52, r: 16, t: 28, b: 56 } });
    return c.wrap(c.axes({ ylabel: "power with n = 29 per group", origin: false, yticks: [[0.2], [0.4], [0.6], [0.8]] }) + c.line(0, 0.8, 4, 0.8, "fg-grid", true) +
      c.rect(0.3, 0, 1.0, 0.12, "fg-fill-b") + c.rect(1.5, 0, 2.2, 0.48, "fg-fill-a") + c.rect(2.7, 0, 3.4, 0.86, "fg-fill-c") +
      c.text(0.65, 0.17, ".12", label("fg-t", "middle", 12)) + c.text(1.85, 0.53, ".48", label("fg-t", "middle", 12)) + c.text(3.05, 0.91, ".86", label("fg-t", "middle", 12)) +
      c.text(0.65, -0.08, "d = 0.2", label("fg-tm", "middle", 10)) + c.text(1.85, -0.08, "d = 0.5", label("fg-tm", "middle", 10)) + c.text(3.05, -0.08, "d = 0.8", label("fg-tm", "middle", 10)) + c.text(3.95, 0.84, "conventional target .80", label("fg-tm", "end", 10)),
      "A bar chart of statistical power for twenty nine participants per group: point one two for a small effect, point four eight for a medium effect and point eight six for a large effect");
  })();
  FIGURES["social-neuroscience-brain-social-behavior"] = [
    { section: "Key ideas", caption: "Three systems studied in social neuroscience; the regions also serve non-social functions.", svg: socialMap },
    { section: "Worked examples", caption: "Typical sample sizes give low power for small and medium effects.", svg: smallN },
  ];

  const biasVar = (() => {
    const c = chart({ x: [1, 10], y: [0, 1.1], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ xlabel: "model complexity", ylabel: "error", origin: false, xticks: [], yticks: [] }) +
      c.curve((x) => 0.95 * Math.exp(-0.35 * (x - 1)) + 0.03, "fg-a", { from: 1, to: 10 }) + c.curve((x) => 0.2 + 0.7 * Math.exp(-0.7 * (x - 1)) + 0.012 * Math.pow(x - 1, 2.2), "fg-b", { from: 1, to: 10 }) +
      c.line(4.6, 0, 4.6, 0.5, "fg-grid", true) +
      c.text(9.8, 0.27, "training error keeps falling", label("fg-ta", "end", 11)) + c.text(6.0, 0.95, "test error: falls, then rises (overfitting)", label("fg-tb", "end", 11)) + c.text(4.7, 0.62, "best complexity", label("fg-tm", "start", 10)),
      "Two curves against model complexity: training error that keeps falling, and test error that falls and then rises again after the best intermediate complexity, showing overfitting");
  })();
  const ppvTree = (() => {
    const box = (x, y, w, h, t, d, cls) => rect(x, y, w, h, cls, 8) + text(x + w / 2, y + 20, t, label("fg-t", "middle", 11)) + text(x + w / 2, y + 35, d, label("fg-tm", "middle", 10));
    return FG.svg(
      text(280, 16, "A risk model at a 1% base rate (sensitivity .80, specificity .90)", label("fg-ta", "middle", 12)) +
      box(190, 28, 180, 44, "1,000 people", "", "fg-fill-d") + line(250, 72, 120, 96, "fg-ink") + line(310, 72, 440, 96, "fg-ink") +
      box(30, 96, 180, 44, "10 will have the outcome", "", "fg-fill-b") + box(350, 96, 180, 44, "990 will not", "", "fg-fill-a") +
      line(120, 140, 70, 164, "fg-ink") + line(120, 140, 170, 164, "fg-ink") + line(440, 140, 390, 164, "fg-ink") + line(440, 140, 490, 164, "fg-ink") +
      box(10, 164, 120, 44, "8 flagged", "true positives", "fg-fill-c") + box(150, 164, 120, 44, "2 missed", "", "fg-fill-b") + box(330, 164, 120, 44, "99 flagged", "false alarms", "fg-fill-b") + box(470, 164, 80, 44, "891", "not flagged", "fg-fill-a") +
      text(280, 232, "Of 107 people flagged, only 8 are true cases: about 7.5%.", label("fg-tb", "middle", 12)),
      "A tree of one thousand people at a one percent base rate: ten have the outcome of whom eight are flagged, and nine hundred ninety do not, of whom ninety nine are flagged, so only about seven and a half percent of those flagged are true cases", { w: 560, h: 244 });
  })();
  FIGURES["machine-learning-psychology-prediction-interpretation"] = [
    { section: "Key ideas", caption: "The bias-variance trade-off: flexible models fit the training data ever better but can predict new data worse.", svg: biasVar },
    { section: "Worked examples", caption: "Why a good model can still give many false alarms when the outcome is rare.", svg: ppvTree },
  ];
})();
