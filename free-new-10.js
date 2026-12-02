// Free-response questions for guides added after the first library (batch 10: psychology, undergraduate, part 1).

Object.assign(FREE_RESPONSE, {
  "attention-selection": [
    fr(
      "Compare Broadbent's filter model and Treisman's attenuation model. Describe one finding from dichotic listening that each explains, and one finding that favors attenuation.",
      "Broadbent proposed that a filter, set by physical features such as voice or location, lets one channel through to meaning analysis and blocks the rest completely. Treisman proposed that the unattended channel is turned down rather than blocked, so strong or primed items can still reach awareness.",
      "Cherry found that shadowing participants could report almost nothing about the meaning of the unattended ear but did notice physical changes such as a switch of speaker's sex. That fits both models, especially Broadbent's.",
      "Moray found that about a third of participants noticed their own name in the unattended ear, and Treisman found people sometimes followed a message into the wrong ear when the two were swapped mid-sentence. Complete blocking cannot explain these meaning-based breakthroughs, so they favor attenuation (or late selection).",
    ),
    fr(
      "Explain why the invisible gorilla result does not show that observers are careless. What does it show about the relationship between attention and awareness, and how would you test whether the result depends on the task?",
      "Roughly half of observers missed an unexpected, clearly visible gorilla while counting passes. If it were carelessness, the results would not be so consistent across many different groups, including trained observers. The task was demanding by design, and the participants were doing what they were told.",
      "It shows that awareness of an object depends on whether attention is directed at it or at features that match what is being sought. Observers following the white team were less likely to see a black gorilla than a white one, which shows that similarity to the attended target matters.",
      "To test dependence on the task, vary the difficulty (the number of passes or players) or the similarity of the gorilla to the attended team, and compare the percentage who notice it. Load theory predicts more missing with higher load and with greater similarity to the attended items. The test needs random assignment to conditions and a large sample.",
    ),
  ],
  "perception-gestalt-signal-detection": [
    fr(
      "Derive the formula $d'=z(H)-z(F)$ from the signal detection model, and show using numbers that two observers with different hit rates can have the same sensitivity.",
      "Assume the internal response to noise is normal with mean $0$ and standard deviation $1$, and the response to signal plus noise is normal with mean $d'$ and standard deviation $1$. The observer says yes when the response exceeds a criterion $c$.",
      "Then the false-alarm rate is $F=P(X>c)$ for noise, so $c=z(1-F)$ in the sense that $c=-z(F)$ when $z$ is the inverse of the cumulative distribution. The hit rate is $H=P(X>c)$ for signal plus noise, so $c-d'=-z(H)$. Subtracting gives $d'=z(H)-z(F)$.",
      "Example: an observer with $H=0.84$ and $F=0.16$ has $d'=0.99-(-0.99)\\approx2.0$. A more cautious observer with $H=0.69$ and $F=0.07$ has $d'=0.50-(-1.48)\\approx2.0$. The hit rates differ but the sensitivity is the same: only the criterion moved.",
    ),
    fr(
      "Explain how the McGurk effect and the finding that objects in inappropriate scenes are identified more slowly each illustrate that perception is not a passive recording of the stimulus.",
      "In the McGurk effect, the audio is /ba/ but the lips form /ga/. Listeners usually report hearing /da/, a fusion not present in either input. The percept comes from combining sources of information, and closing the eyes changes what is heard.",
      "In scene studies, a fire hydrant on a desk is recognized less accurately and more slowly than a hydrant on a street. The object's image is the same, so the difference comes from knowledge about what belongs in a scene, which operates top-down.",
      "Both show that the percept depends on more than the signal at a single sense organ. Perception integrates multiple senses and prior knowledge to select the most probable interpretation, which in Bayesian terms combines likelihood and prior. This is why the system is robust but can be misled when assumptions fail.",
    ),
  ],
  "language-thought-acquisition": [
    fr(
      "Describe the Saffran, Aslin and Newport statistical learning experiment and explain what it shows about the nativist claim that the input is too poor to learn language from.",
      "Eight-month-old infants heard two minutes of a continuous stream of nonsense syllables. Within a three-syllable word each syllable predicted the next perfectly, but across word boundaries the transitions were less predictable. Afterward infants listened longer to part-words, which spanned a boundary, than to words, which indicates they had noticed the difference.",
      "This shows that infants can extract structure from speech using simple statistics, after very brief exposure and with no reward or instruction. One argument for innate knowledge was that a learner could not discover such structure from input alone.",
      "It does not show that language is learned entirely from statistics: word segmentation is only one part of language, and grammar is much harder. But it weakens the poverty-of-the-stimulus claim for this component and shows that learning mechanisms are powerful. A fair conclusion is that both biases and learning are involved.",
    ),
    fr(
      "Evaluate the claim that the language you speak determines how you think, using the Russian blues experiment and the verbal interference result.",
      "The strong claim, that language determines thought, predicts that speakers could not distinguish categories their language lacks. This is false: English speakers can tell light blue from dark blue, and infants and animals distinguish colors without language.",
      "Winawer and colleagues found that Russian speakers discriminated two blues faster when they fell on opposite sides of the goluboy-siniy boundary than when they fell on the same side, and English speakers showed no such effect. This is a weak effect of language on a perceptual judgment.",
      "When participants repeated digits (verbal interference) the Russian advantage disappeared, but a spatial interference task did not remove it. This suggests that language-based coding was being used online during the task, not that it permanently changed perception. So the evidence supports a weak, context-dependent influence and not determination.",
    ),
  ],
  "judgment-decision-prospect-theory": [
    fr(
      "In the Linda problem about $85\\%$ of people rank \"bank teller and feminist\" as more probable than \"bank teller\". Show why this violates probability theory, and explain which heuristic is likely responsible.",
      "Let $A$ be \"Linda is a bank teller\" and $B$ be \"Linda is a feminist\". Then \"bank teller and feminist\" is the event $A\\cap B$, which is a subset of $A$.",
      "Since every outcome in $A\\cap B$ is also in $A$, $P(A\\cap B)\\le P(A)$. Ranking the conjunction as more probable is therefore impossible, whatever the description of Linda says.",
      "The representativeness heuristic judges probability by how well a case fits a prototype. Linda's description fits a feminist better than a bank teller, and the conjunction fits better still, so it seems more likely. Adding detail makes a story more representative but less probable. Asking people to estimate frequencies (\"out of $100$ people like Linda, how many...\") reduces the error.",
    ),
    fr(
      "Using prospect theory with $v(x)=x^{0.88}$ for gains and $v(x)=-2.25(-x)^{0.88}$ for losses, decide whether a person would accept a $50$-$50$ gamble to win $100$ or lose $60$, and explain what this says about loss aversion.",
      "Gains: $v(100)=100^{0.88}\\approx57.5$. Losses: $v(-60)=-2.25\\times60^{0.88}$, and $60^{0.88}\\approx36.7$, so $v(-60)\\approx-82.6$.",
      "The value of the gamble is $0.5(57.5)+0.5(-82.6)\\approx-12.5$, which is negative, so a prospect-theory decision maker would typically refuse, even though the expected monetary value is $0.5(100)-0.5(60)=+20$.",
      "This illustrates loss aversion: a loss is weighted about $2.25$ times as much as an equal gain, so people often need to win about $2.5$ times what they might lose before accepting a $50$-$50$ gamble. It explains why many reject favorable small bets that classical expected-value theory says they should take.",
    ),
  ],
  "problem-solving-insight-expertise": [
    fr(
      "Derive the minimum number of moves $T(n)$ for the Tower of Hanoi with $n$ disks, and use it to explain why novices cannot solve it by trial and error for large $n$.",
      "To move the largest disk, all $n-1$ smaller disks must first be on the spare peg. Moving them takes $T(n-1)$ moves. Then one move places the largest disk on the target peg, and the $n-1$ disks must be moved back on top, taking another $T(n-1)$ moves.",
      "This gives $T(n)=2T(n-1)+1$ with $T(1)=1$. Solving by induction: if $T(n-1)=2^{n-1}-1$, then $T(n)=2(2^{n-1}-1)+1=2^{n}-1$. So $T(3)=7$, $T(6)=63$, $T(10)=1023$.",
      "Each added disk doubles the number of required moves, and the number of possible move sequences grows even faster, so random or blind search quickly becomes hopeless. People succeed by creating subgoals (move the top $n-1$ disks out of the way), which is the recursive structure of the solution and an example of means-ends analysis.",
    ),
    fr(
      "Explain why chess masters recalled real positions much better than novices but did no better on random positions, and what this implies about the nature of expertise.",
      "In Chase and Simon's study, positions were shown for five seconds. Masters reconstructed positions from real games far more accurately than novices, but their advantage vanished for randomly arranged pieces.",
      "If masters had a generally better memory, they would also recall random positions better. Instead their advantage depends on the position making sense. They have thousands of stored patterns (chunks), such as common arrangements around a castled king, and a real position can be coded as a few chunks, while a random one cannot.",
      "This implies that expertise is largely domain-specific knowledge, which changes what the person perceives and remembers, not general intelligence or memory capacity. It also helps explain why expertise takes years of practice, and why experts' skill does not transfer to unrelated tasks.",
    ),
  ],
  "cognitive-development-theory-of-mind": [
    fr(
      "Describe the Sally-Anne false belief task and explain what a child must understand to pass it. Why was the result for autistic children, compared with children with Down syndrome, considered important?",
      "Sally places a marble in her basket and leaves. Anne moves it to her box. The child is asked where Sally will look for it. The correct answer is the basket, where Sally believes it is.",
      "To pass, the child must understand that beliefs can differ from reality and that people act on what they believe. The child must therefore separate their own knowledge (it is in the box) from Sally's mental state. Most children do this by about age $4$ to $5$.",
      "Baron-Cohen, Leslie and Frith found that about $85\\%$ of typically developing children and about $85\\%$ of children with Down syndrome passed, but only about $20\\%$ of autistic children. Because the groups were matched on mental age, the autistic children's difficulty could not be explained simply by general intellectual disability, suggesting a more specific difficulty with theory of mind. Later work shows variation and a role for language.",
    ),
    fr(
      "A researcher claims that an infant who looks longer at an impossible event \"understands object permanence\". Evaluate this claim and suggest an alternative explanation and a way to test it.",
      "In violation-of-expectation studies, $5$-month-olds look longer when a screen appears to pass through a hidden box. If looking time reflects surprise, the infants expect the box to continue to exist and block the screen.",
      "However, looking longer shows only that the infant discriminates the events or finds one more interesting. An alternative explanation is that the impossible display differs in low-level perceptual features, such as how far the screen rotates, which attract attention without any understanding of objects.",
      "A test is to include control conditions in which the perceptual difference is the same but the event is not impossible, and to check whether looking times follow the conceptual structure or the perceptual one. Converging evidence from other methods, such as reaching or tracking gaze, would also help show whether the early knowledge is conceptual.",
    ),
  ],
});
