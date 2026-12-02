// Built-in topic (Statistics, high school, batch 4: probability): expected value.
(() => {
  const { chart, text, line, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push({
    id: "expected-value-fair-games",
    subject: "Statistics",
    stage: "High school",
    title: "Expected Value: Long-Run Averages, Fair Games and Decisions",
    keywords: ["expected value of a game", "fair game and expected payoff", "mean of a discrete probability distribution", "weighted average of outcomes", "linearity of expectation", "expected number of successes", "roulette expected loss", "raffle and lottery payoffs", "insurance and expected loss", "long run average of repeated trials", "hat check problem", "decisions using expected value"],
    intro: [
      "A **random variable** is a number that depends on chance, such as the roll of a die or the winnings from a game. Its **expected value** $E(X)$ is the average value we would see if the chance process were repeated many, many times.",
      "To compute it, multiply each possible value by its probability and add: $E(X)=\\sum x\\cdot P(x)$. It is a **weighted average**, where the weights are the probabilities.",
      "Expected value is used to judge games, bets, insurance and other decisions made under uncertainty. A game is **fair** if its expected winnings are $0$.",
    ],
    key: [
      "**Probability distribution:** a table of the possible values of $X$ and their probabilities, which add to $1$.",
      "**Expected value:** $E(X)=\\sum x\\,P(X=x)$, also written $\\mu$ or the **mean** of the distribution.",
      "**Long-run meaning:** the average of the results of many repetitions gets close to $E(X)$. It does **not** predict a single outcome, and need not be a possible value (the expected roll of a die is $3.5$).",
      "**Linearity:** $E(X+Y)=E(X)+E(Y)$ and $E(aX+b)=aE(X)+b$, whether or not $X$ and $Y$ are independent.",
      "**Fair game:** one whose expected net winnings are $0$. A game with negative expected winnings favors the house.",
    ],
    theory: [
      "**Why a weighted average.** If $X$ takes the value $x$ a fraction $P(x)$ of the time, then over $N$ trials the total is about $\\sum x\\cdot NP(x)$, so the average per trial is $\\sum x\\,P(x)$.",
      "**The law of large numbers.** As the number of repetitions grows, the average of the results gets closer and closer to $E(X)$. After a few trials the average may be far from $E(X)$, so a short run of luck says little.",
      "**Indicator variables.** For an event $A$, let $I=1$ if $A$ happens and $0$ otherwise. Then $E(I)=1\\cdot P(A)+0\\cdot(1-P(A))=P(A)$. Adding indicators and using linearity gives the expected number of times events happen, even when they are dependent.",
      "**What expected value leaves out.** It ignores how much the results vary, so two bets with the same expected value can differ greatly in risk. People buy insurance although it has a negative expected value, because it protects against a loss they could not afford.",
    ],
    proofs: [
      "**Expected value of a constant times $X$ plus a constant.** $E(aX+b)=\\sum(ax+b)P(x)=a\\sum xP(x)+b\\sum P(x)=aE(X)+b$, since $\\sum P(x)=1$.",
      "**Expected value of a sum.** Let outcomes $\\omega$ have probabilities $P(\\omega)$. Then $E(X+Y)=\\sum_\\omega(X(\\omega)+Y(\\omega))P(\\omega)=\\sum_\\omega X(\\omega)P(\\omega)+\\sum_\\omega Y(\\omega)P(\\omega)=E(X)+E(Y)$. No independence is needed.",
      "**Expected value of a fair die.** $E(X)=\\frac{1+2+3+4+5+6}{6}=\\frac{21}{6}=3.5$. By linearity the expected total of two dice is $3.5+3.5=7$.",
      "**Expected number of successes in $n$ trials.** Let $I_k=1$ if trial $k$ succeeds, so $E(I_k)=p$. The number of successes is $I_1+\\dots+I_n$, so its expected value is $np$.",
      "**The hat-check problem.** $n$ people leave their hats and receive them back at random. Let $I_k=1$ if person $k$ gets their own hat, so $E(I_k)=\\frac1n$. The expected number of correct hats is $n\\cdot\\frac1n=1$, whatever $n$ is.",
      "**Why averages settle down (weak law).** For $n$ independent trials with mean $\\mu$ and variance $\\sigma^2$, the average $\\bar X$ has $E(\\bar X)=\\mu$ and variance $\\frac{\\sigma^2}{n}$. Chebyshev's inequality gives $P(|\\bar X-\\mu|\\geq\\varepsilon)\\leq\\frac{\\sigma^2}{n\\varepsilon^2}$, which tends to $0$ as $n$ grows.",
    ],
    example: [
      "**A die.** Let $X$ be the roll of a fair die. Each value has probability $\\frac16$, so $E(X)=3.5$, which is not a number that can be rolled.",
      "**Roulette.** An American roulette wheel has $38$ slots, of which $18$ are red. A one-dollar bet on red wins $+1$ with probability $\\frac{18}{38}$ and loses $1$ with probability $\\frac{20}{38}$. So $E=1\\cdot\\frac{18}{38}-1\\cdot\\frac{20}{38}=-\\frac{2}{38}\\approx-0.0526$, a loss of about $5.3$ cents per dollar bet, in the long run.",
      "**A raffle.** $1000$ tickets are sold at $5$ dollars each and the single prize is $3000$ dollars. The expected prize per ticket is $\\frac{3000}{1000}=3$ dollars, so the expected net gain is $3-5=-2$ dollars per ticket.",
      "**A game.** Pay $1.50$ to roll a die and win $6$ dollars only if it shows a $6$. The expected winnings are $6\\cdot\\frac16=1$, so the expected net is $1-1.50=-0.50$. The game is not fair.",
      "**Insurance.** A car worth $20{,}000$ dollars has a $0.002$ chance of being a total loss in a year. The expected loss is $20{,}000\\times0.002=40$ dollars. An insurer charging $150$ dollars expects to earn $110$ dollars per policy before costs.",
    ],
    mistakes: [
      "Thinking that the expected value is the **most likely** outcome, or that it must be a value the variable can take.",
      "Expecting the **average of a few trials** to equal $E(X)$ (a short run of luck is not a trend).",
      "Believing in the **gambler's fallacy**: after a run of losses, a win is not \"due\".",
      "**Adding probabilities** instead of multiplying each value by its probability.",
      "Judging a decision **only by expected value** when the risk of a large loss matters.",
    ],
    formulas: [
      "$E(X)=\\sum x\\,P(X=x)$",
      "$E(aX+b)=aE(X)+b$",
      "$E(X+Y)=E(X)+E(Y)$",
      "expected number of successes in $n$ trials $=np$",
      "fair game: $E(\\text{net winnings})=0$",
    ],
    deep: {
      intro: [
        "**Variance and risk.** The variance $\\text{Var}(X)=E\\big[(X-\\mu)^2\\big]=E(X^2)-\\mu^2$ measures how spread out the results are. Two bets with the same expected value can have very different variances.",
        "**The St. Petersburg game.** A fair coin is tossed until the first head, and you win $2^k$ dollars if it appears on toss $k$. Each term of $\\sum2^k\\cdot\\frac1{2^k}$ equals $1$, so the expected winnings are infinite, yet few people would pay much to play. This shows that expected value is not the whole story of how we value risky bets.",
        "**Utility.** Economists suggest that people maximize the expected value of the **usefulness** of money, which grows more slowly than the amount, and this explains why people avoid large risks.",
      ],
      key: [
        "**Variance:** $\\text{Var}(X)=E(X^2)-[E(X)]^2$.",
        "**Risk-averse:** preferring a sure amount to a gamble with the same expected value.",
        "**Utility:** the value a person assigns to an amount of money, which usually increases at a decreasing rate.",
      ],
      example: [
        "**Variance of a die.** $E(X^2)=\\frac{1+4+9+16+25+36}{6}=\\frac{91}{6}\\approx15.17$ and $\\mu^2=12.25$, so $\\text{Var}=15.17-12.25\\approx2.92$.",
        "**Same mean, different risk.** Bet $A$ pays $50$ dollars for sure. Bet $B$ pays $0$ or $100$ dollars with equal chances. Both have $E=50$, but $B$ is riskier.",
        "**St. Petersburg.** The first terms of the expected winnings are $1+1+1+\\cdots$, which never stops growing.",
      ],
      mistakes: [
        "Treating two bets with the same expected value as equally good for everyone.",
        "Forgetting to subtract the cost to play when finding **net** winnings.",
        "Applying the law of large numbers to a **single** play of a game.",
      ],
      formulas: [
        "$\\text{Var}(X)=E\\big[(X-\\mu)^2\\big]=E(X^2)-\\mu^2$",
        "net winnings $=$ prize $-$ cost",
        "$E\\big(g(X)\\big)=\\sum g(x)\\,P(x)$",
      ],
    },
    quiz: [
      mc("Basics", "The expected value of a fair die roll is", "$3.5$", ["$3$", "$4$", "$6$"], "$\\frac{1+2+3+4+5+6}{6}$."),
      mc("Basics", "A fair game is one in which the expected net winnings are", "$0$", ["$1$", "positive", "negative"], "Neither side expects to gain."),
      mc("Key ideas", "The expected value is best described as", "the long-run average of many repetitions", ["the most likely outcome", "the largest possible value", "a value that must be possible"], "It need not be a possible outcome."),
      mc("Key ideas", "$E(X+Y)=$", "$E(X)+E(Y)$", ["$E(X)E(Y)$", "$E(X)-E(Y)$", "$\\frac{E(X)}{E(Y)}$"], "Linearity holds even for dependent variables."),
      mc("Worked examples", "A one-dollar bet on red in American roulette ($18$ red of $38$ slots) has expected value about", "$-0.053$ dollars", ["$+0.053$ dollars", "$0$ dollars", "$-0.5$ dollars"], "$\\frac{18-20}{38}$."),
      mc("Worked examples", "A raffle sells $1000$ tickets at $5$ dollars with one $3000$-dollar prize. The expected net per ticket is", "$-2$ dollars", ["$+2$ dollars", "$-5$ dollars", "$0$ dollars"], "$3-5$."),
      mc("Worked examples", "You pay $1.50$ to roll a die and win $6$ dollars only on a $6$. The expected net is", "$-0.50$ dollars", ["$+0.50$ dollars", "$-1.50$ dollars", "$+1$ dollar"], "$1-1.50$.", true),
      mc("Theory and proofs", "$E(aX+b)=$", "$aE(X)+b$", ["$aE(X)$", "$E(X)+ab$", "$a+bE(X)$"], "From $\\sum(ax+b)P(x)$."),
      mc("Theory and proofs", "The expected number of successes in $n$ trials with success probability $p$ is", "$np$", ["$n+p$", "$p^n$", "$\\frac{n}{p}$"], "A sum of $n$ indicators, each with mean $p$."),
      mc("Theory and proofs", "In the hat-check problem with $n$ people, the expected number of people who get their own hat is", "$1$", ["$n$", "$\\frac1n$", "$0$"], "$n\\cdot\\frac1n$ for any $n$.", true),
      mc("Common mistakes", "After five losses in a row at a fair game, the next play is", "no more likely to win than before", ["certain to win", "more likely to win", "certain to lose"], "The gambler's fallacy."),
      mc("Common mistakes", "A person plays a game with negative expected value once and wins. This", "does not contradict the expected value", ["proves the expected value is wrong", "means the game is fair", "makes the expected value positive"], "It describes the long run."),
      mc("Common mistakes", "Two bets with the same expected value are", "not necessarily equally risky", ["identical in every way", "equally good for everyone", "both fair"], "They can have different variances.", true),
      mc("Quick reference", "$E(X)=$", "$\\sum x\\,P(x)$", ["$\\sum P(x)$", "$\\sum x$", "$\\prod x\\,P(x)$"], "A weighted average."),
      mc("Quick reference", "The probabilities in a distribution add to", "$1$", ["$0$", "$100$", "$E(X)$"], "Something must happen."),
    ],
  });

  // =========================== Diagrams ===========================
  const balance = (() => {
    const c = chart({ x: [0, 7], y: [0, 0.3], pad: { l: 52, r: 16, t: 28, b: 56 } });
    return c.wrap(c.axes({ xlabel: "value of the roll", ylabel: "probability", origin: false, xticks: [[1], [2], [3], [4], [5], [6]], yticks: [[0.1], [0.2]] }) +
      [1, 2, 3, 4, 5, 6].map((v) => c.rect(v - 0.38, 0, v + 0.38, 1 / 6, "fg-fill-a") + c.text(v, 1 / 6 + 0.015, "1/6", label("fg-t", "middle", 11))).join("") +
      c.line(3.5, 0, 3.5, 0.26, "fg-b", true) + c.text(3.5, 0.28, "balance point: E(X) = 3.5", label("fg-tb", "middle", 12)) + c.text(3.5, -0.04, "▲", label("fg-tb", "middle", 14)),
      "A bar chart of the probabilities of the six faces of a fair die, each one sixth, with a dashed line at the balance point three point five, which is the expected value");
  })();
  const running = (() => {
    const c = chart({ x: [0, 300], y: [-0.7, 0.7], pad: { l: 52, r: 16, t: 28, b: 44 } });
    let seed = 12345;
    const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
    let total = 0;
    const pts = [];
    for (let n = 1; n <= 300; n++) { total += rnd() < 18 / 38 ? 1 : -1; if (n >= 8) pts.push([n, total / n]); }
    let segs = "";
    for (let i = 0; i < pts.length - 1; i++) segs += c.line(pts[i][0], Math.max(-0.7, Math.min(0.7, pts[i][1])), pts[i + 1][0], Math.max(-0.7, Math.min(0.7, pts[i + 1][1])), "fg-a");
    return c.wrap(c.axes({ xlabel: "number of one-dollar bets on red", ylabel: "average net winnings per bet", origin: false, xticks: [[50], [100], [150], [200], [250], [300]], yticks: [[-0.5], [0], [0.5]] }) +
      c.line(0, 0, 300, 0, "fg-grid", true) + c.line(0, -0.0526, 300, -0.0526, "fg-b", true) + segs +
      c.text(298, -0.17, "long-run value: -0.053", label("fg-tb", "end", 11)) + c.text(298, 0.58, "one simulated run (illustrative)", label("fg-tm", "end", 10)),
      "A line chart of the running average of net winnings from repeated one dollar bets on red in roulette from one simulation: it varies at first and then settles near the long run value of minus point zero five three");
  })();
  FIGURES["expected-value-fair-games"] = [
    { section: "Key ideas", caption: "The expected value of a distribution is its balance point.", svg: balance },
    { section: "Worked examples", caption: "The average winnings per bet settles near the expected value as the number of bets grows (one simulated run).", svg: running },
  ];
})();
