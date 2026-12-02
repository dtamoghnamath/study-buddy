// Free-response questions for guides added after the first library (batch 15: psychology, undergraduate, research methods).

Object.assign(FREE_RESPONSE, {
  "experimental-design-factorial-counterbalancing": [
    fr(
      "In a $2 \\times 2$ experiment, test scores were $80$ (rested, no caffeine), $82$ (rested, caffeine), $60$ (sleep-deprived, no caffeine) and $72$ (sleep-deprived, caffeine). Calculate the two main effects, describe the interaction and say why it is misleading to report only the main effect of caffeine.",
      "The marginal mean for rested people is $(80 + 82)/2 = 81$ and for sleep-deprived people $(60 + 72)/2 = 66$, so the main effect of sleep is $15$ points. The marginal mean without caffeine is $(80 + 60)/2 = 70$ and with caffeine $(82 + 72)/2 = 77$, so the main effect of caffeine is $7$ points.",
      "Caffeine raises scores by only $2$ points when people are rested ($82 - 80$) but by $12$ points when they are sleep-deprived ($72 - 60$). Because the effect of one variable depends on the level of the other, there is an **interaction**, which shows up as non-parallel lines in a plot of the cell means.",
      "Reporting only the average caffeine effect of $7$ points would suggest a uniform benefit, which is wrong for both groups: it overstates the benefit for rested people and understates it for sleep-deprived people. When an interaction is present it should be described first, because it shows when and for whom caffeine matters.",
    ),
    fr(
      "A researcher compares two teaching methods using a within-subjects design in which each student learns one chapter by each method. Explain two problems with this design and how counterbalancing and a change of design could address them.",
      "First, **order effects**: students may do better on the second chapter because they have practiced, or worse because they are tired. If every student used method A first, order would be confounded with method. Counterbalancing, in which half the students use A first and half B first (or a Latin square for more conditions), spreads order effects across both methods so they do not favor one.",
      "Second, **carryover effects**: learning a strategy under method A may change how the student learns under method B, which counterbalancing cannot remove. Also, different chapters may differ in difficulty, so chapter should be counterbalanced against method too.",
      "A **between-subjects** design, in which students are randomly assigned to one method, avoids carryover and order effects, at the cost of needing more students, because individual differences add noise. A teaching method cannot be unlearned, so a between-subjects design is often the better choice here.",
    ),
  ],
  "statistics-psychology-significance-power": [
    fr(
      "Two groups of $25$ have means $52$ and $48$ and standard deviations of $10$. The $t$ test gives $p \\approx .16$. Explain why it would be wrong to conclude that there is no difference, and use the effect size and interval to give a better summary.",
      "A non-significant result only means the data are not surprising enough under the null hypothesis. It does not show that the null is true. Here the difference is $4$ points, the standard error of the difference is $\\sqrt{100/25 + 100/25} \\approx 2.83$, and $t = 4/2.83 \\approx 1.41$, which falls short of the critical value of about $2.01$ for $48$ degrees of freedom.",
      "The effect size is $d = 4/10 = 0.4$, a small-to-medium effect that would be important in many applied settings. The $95\\%$ confidence interval for the difference is about $4 \\pm 2.01 \\times 2.83$, from about $-1.7$ to $9.7$. It includes zero, but it also includes substantial positive differences, so the data are consistent with no effect and with a fairly large one.",
      "The study is underpowered: detecting $d = 0.4$ with power $.80$ needs about $100$ participants per group. The best summary is that the estimate is imprecise and that a larger study is needed, not that the groups are the same.",
    ),
    fr(
      "A lab tests $20$ unrelated outcome measures and finds one with $p < .05$. Explain why this is weak evidence, what a Bonferroni correction would do and what practice would prevent the problem.",
      "If all $20$ null hypotheses are true and each test uses $\\alpha = .05$, the chance of at least one false positive is $1 - .95^{20} \\approx .64$. Finding one significant result among $20$ is therefore what one would expect from chance alone about two times in three, so it is weak evidence of a real effect.",
      "A Bonferroni correction divides $\\alpha$ by the number of tests: $.05/20 = .0025$ per test. Then the overall chance of a false positive stays near $.05$. The cost is lower power for each test, so real effects are harder to detect.",
      "Preventing the problem means stating the main hypothesis and the analysis in advance (preregistration), reporting all measures that were tested, and replicating the finding in a new sample. Simmons, Nelson and Simonsohn showed that flexible analysis choices can push false-positive rates well above $60\\%$.",
    ),
  ],
  "survey-methods-sampling-measurement": [
    fr(
      "The Literary Digest poll had about $2.4$ million replies in 1936 yet predicted the wrong winner, while Gallup's much smaller sample got it right. Explain what this shows about sample size and sampling method.",
      "The Digest mailed ballots to people from telephone directories, car registrations and club lists. During the Depression these lists over-represented wealthier people, who were less likely to support Roosevelt, so the **sampling frame** left out much of the population (coverage error). Also only about a quarter of those mailed replied, and if the people who replied differed from those who did not, nonresponse added more bias.",
      "A large sample reduces random sampling error but does nothing for these biases, which push the estimate the same way however many replies arrive. Gallup used a quota sample designed to match the population on key characteristics, and although it was smaller, it was more representative.",
      "The lesson is that the **quality** of the sampling method matters more than the quantity of responses. A random sample of about a thousand has a margin of error of roughly $\\pm 3$ points, while a huge biased sample can be wrong by much more with no warning.",
    ),
    fr(
      "In Loftus and Palmer's study, speed estimates were higher when the question used the verb \"smashed\" than \"contacted\". Explain what this shows about survey measurement and give two ways to write better questions.",
      "Students who watched the same film estimated about $40.8$ mph when asked about cars that \"smashed\" into each other and about $31.8$ mph when asked about cars that \"contacted\" each other. The wording of the question changed the answer. This shows that the question is part of the measurement: the response reflects the participant's memory and the way the question frames it.",
      "To write better questions, use neutral wording instead of loaded or leading words (for example, \"how fast were the cars going when they hit?\" is more neutral than a vivid verb, or use an open question), and ask about one thing at a time, avoiding double-barreled questions such as \"Was the teacher clear and fair?\".",
      "Other practices are to offer balanced response options, to pretest questions with cognitive interviews to check how people interpret them, and to remember that numeric scales provide cues, as Schwarz found with the $0$ to $10$ versus $-5$ to $+5$ scales.",
    ),
  ],
  "threats-to-validity-internal-external-construct": [
    fr(
      "After a record number of traffic deaths in Connecticut in 1955, a crackdown on speeding was introduced and deaths fell the next year. Explain why this does not show that the crackdown worked, and describe a design that would give better evidence.",
      "The record high in 1955 was an unusual year, partly because of chance. Extreme values tend to be followed by values closer to the average even with no intervention, which is **regression to the mean**. A fall in deaths after an extreme year is therefore expected, whatever the policy. Other threats, such as **history** (weather, economy, new cars) and **maturation** or trends, could also contribute.",
      "A better design uses a **comparison group** and a long run of data. Campbell and Ross compared Connecticut with neighboring states and looked at a long series of years before and after the policy (an interrupted time series). The decline in Connecticut was not clearly larger than normal year-to-year variation, so the evidence for the crackdown was weak.",
      "The general point is that a before-and-after comparison with a single group is weak evidence. Comparison groups, several pretest measurements and, when possible, random assignment help to rule out regression, history and maturation.",
    ),
    fr(
      "Distinguish internal validity from external validity using the example of a laboratory experiment on memory that uses only psychology undergraduates from one university. Which validity is the study strongest and weakest on, and how could the weaknesses be addressed?",
      "**Internal validity** is whether the manipulated variable caused the difference in memory within the study. A well-run laboratory experiment with random assignment, standard procedures and blinding can be strong on this, because many alternative explanations are controlled.",
      "**External validity** is whether the finding applies to other people, settings and times. Undergraduates at one university are a narrow, mostly WEIRD (Western, educated, industrialized, rich and democratic) sample, and a laboratory word-list task is far from everyday remembering, so the study is weak here. Henrich, Heine and Norenzayan found that WEIRD samples are sometimes unusual compared with other populations.",
      "To address this, researchers can replicate with different groups of participants, such as older adults and other cultures, test in more realistic settings and use varied materials. Large replication efforts such as Many Labs show which effects survive across samples. Construct validity, whether the task really measures the kind of memory the theory is about, should also be checked.",
    ),
  ],
});
