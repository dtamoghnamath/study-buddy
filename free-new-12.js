// Free-response questions for guides added after the first library (batch 12: psychology, undergraduate, personality).

Object.assign(FREE_RESPONSE, {
  "big-five-personality-traits": [
    fr(
      "Describe what the Roberts and DelVecchio meta-analysis found about the stability of personality traits across the lifespan, and explain how this is compatible with the maturity principle.",
      "Rank-order stability, the correlation between trait scores measured years apart, was about $.31$ in childhood, $.54$ in the college years, $.64$ around age $30$ and a plateau of about $.74$ between ages $50$ and $70$. So people keep their position relative to others more and more as they age, but even in middle age the correlation is well below $1$.",
      "The maturity principle is about **mean-level change**, the average shift of the group. Roberts, Walton and Viechtbauer found that on average people become more conscientious, agreeable and emotionally stable from young adulthood into middle age. Both can be true together: everyone can shift upward by a similar amount, which leaves the ordering of people mostly unchanged and so keeps the rank-order correlation high.",
      "Both findings argue against the idea that traits are fixed in childhood, and also against the idea that they change at random. Traits are fairly stable and change in a systematic way.",
    ),
    fr(
      "A company wants to use a Big Five questionnaire to choose between job applicants. Give two reasons why this might be useful and two reasons for caution, using what you know about prediction and measurement.",
      "Useful: conscientiousness has been found to predict job performance across many occupations (Barrick and Mount, 1991), and personality has been found to predict outcomes such as occupational attainment at a level comparable to some other predictors. A questionnaire is quick and cheap to give to many applicants and can add information to an interview.",
      "Caution: the effects are modest, typically correlations of about $.1$ to $.3$, so $r^2$ is only about $1\\%$ to $9\\%$ of the variation. That makes a score a weak basis for deciding about one person even if it helps on average across many hires.",
      "Caution: applicants have a strong incentive to answer so as to look good (faking, social desirability), and questionnaire items can be understood differently across cultures or groups. A fair procedure would combine the score with other evidence and would check that it predicts performance in that company.",
    ),
  ],
  "psychodynamic-theories-evidence": [
    fr(
      "Evaluate Freud's theory using the criterion of falsifiability. Name one idea that is hard to test and one that has generated testable predictions.",
      "A theory is falsifiable if some possible observation would show it wrong. Karl Popper argued that psychoanalysis often explained every outcome: if a person acts aggressively, it is displaced hostility, and if the person acts kindly, it is reaction formation. A theory that can explain anything predicts nothing, so it cannot be tested.",
      "Hard to test: the claim that adult personality is determined by fixation at a psychosexual stage, because the stage, the conflict and the later behavior are all interpreted after the fact and no outcome is ruled out.",
      "Testable: the idea that pushing a thought away has costs. Wegner's white bear study found that people who tried to suppress a thought later thought about it more than people who had not tried. Research on defense mechanisms in development (Cramer) also made predictions that could fail, such as which defenses should be more common at which ages.",
      "So the fair conclusion is not that the whole theory is right or wrong. Parts that can be stated as risky predictions can be tested and sometimes supported, while others fall outside science.",
    ),
    fr(
      "Explain how the cognitive unconscious studied in modern psychology differs from Freud's unconscious, and why the Loftus and Pickrell study matters for recovered memories in therapy.",
      "Freud's unconscious is a store of repressed wishes and conflicts that push for expression and cause symptoms. The cognitive unconscious is mostly fast, automatic processing, such as implicit memory and priming, that works outside awareness and that people cannot report on (Nisbett and Wilson). It is not driven by hidden wishes, and it is the ordinary way the mind works.",
      "Loftus and Pickrell used accounts from relatives to tell adults that they had been lost in a shopping mall as a child, which had not happened. About a quarter of the participants came to remember the event and added details. This shows that people can build vivid false memories after suggestion.",
      "For therapy, it means that a memory that emerges after the therapist suggests it may not be reliable evidence that a real event was repressed. It does not show that all recovered memories are false, and real abuse does occur, but it shows that the feeling of remembering is not enough on its own, and that therapists should avoid leading questions.",
    ),
  ],
  "trait-versus-situation-debate": [
    fr(
      "A single behavior correlates only about $.30$ with a trait score. Explain why this does not mean that traits are useless, using aggregation and the Spearman-Brown formula.",
      "One observation of behavior, such as whether a child cheats on one test, is a noisy sample affected by the specific situation and by chance. A correlation of $.30$ between a trait score and one behavior reflects that noise, and it explains only $r^2 = .09$, or $9\\%$, of the variation in that one behavior.",
      "If we average behavior across many occasions, the noise cancels while the stable component remains. The Spearman-Brown formula gives the reliability of an average of $k$ occasions as $\\dfrac{kr}{1 + (k-1)r}$. With $r = .30$ and $k = 10$, it is $\\dfrac{3}{3.7} \\approx .81$.",
      "Epstein's study of daily records found the same pattern: single days correlated weakly but averages across many days correlated strongly. So traits are good predictors of what a person does on average and weak predictors of any single act. That is also how we use them in everyday life, such as expecting a friend to be generally reliable.",
    ),
    fr(
      "Describe the if-then signature idea from Shoda, Mischel and Wright's summer camp study and explain how it helps resolve the person-situation debate.",
      "Children at a summer camp were observed for several weeks in different kinds of situations, such as being teased by a peer or warned by an adult. Children differed in their average aggression, and also showed a stable pattern of when they were aggressive. One child could be more aggressive when warned by an adult than when teased by a peer, and another child the reverse, even with the same average.",
      "This helps resolve the debate because it shows that variation across situations is not just random noise or a sign that personality does not exist. The pattern of variation is itself consistent and characteristic of the person, an **if-then signature**. Both the person (the signature) and the situation (which situation occurs) matter, and they interact.",
      "It also connects with Fleeson's finding that within-person behavior varies widely while each person's average stays stable. Together these suggest that a complete description of personality includes both the average level and the pattern of variation.",
    ),
  ],
  "intelligence-testing-iq": [
    fr(
      "Explain what the Flynn effect is and why it shows that environment affects IQ scores, even though twin studies find substantial heritability.",
      "The Flynn effect is the rise in average test scores, about $3$ IQ points per decade, found in many countries through much of the twentieth century. People today score higher than people did on the same test several decades ago.",
      "Gene frequencies cannot change this quickly in a whole population, so the rise must be caused by environmental changes, such as more schooling, better nutrition and health, smaller families and more familiarity with abstract, test-like thinking. The Norwegian study of Bratsberg and Rogeberg (2018) found that scores later fell for later-born cohorts, and that this appeared within families, which again points to environmental causes.",
      "There is no contradiction with heritability. Heritability describes how much of the variation among people **within a population at one time** is associated with genetic differences. It says nothing about whether the average can change, and a trait can be highly heritable while the environment changes the average, as height has risen with better nutrition.",
    ),
    fr(
      "Describe how heritability of IQ changes with age and give one possible explanation. Then explain why a high within-group heritability does not show that a difference between two groups is genetic.",
      "Combined twin studies (Haworth and colleagues, 2010) estimate heritability of about $41\\%$ at age $9$, $55\\%$ at age $12$ and $66\\%$ at age $17$, and in adulthood it is often higher. One explanation is that as people grow up they have more freedom to select and create environments that fit their genetic tendencies, so genes matter more, while the shared family environment matters less.",
      "Heritability is a statement about variation within a particular population in a particular range of environments. Imagine two fields planted from seed with the same genetic variation. Within each field, differences in height may be almost entirely genetic, but if one field has poor soil, the difference **between** the fields is environmental.",
      "In the same way, even if IQ is highly heritable within each of two groups, the difference between the group averages could be caused by differences in their environments. High within-group heritability alone therefore does not show a genetic cause for a group difference, and the Flynn effect shows that environment can change average scores by many points.",
    ),
  ],
});
