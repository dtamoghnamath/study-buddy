// Free-response questions for guides added after the first library (batch 28: statistics, high school, expected value).

Object.assign(FREE_RESPONSE, {
  "expected-value-fair-games": [
    fr(
      "An American roulette wheel has $38$ slots, of which $18$ are red. Find the expected net winnings of a one-dollar bet on red, and explain what this number means, what it does not mean, and why a casino can be sure of making a profit even though many players win on any given night.",
      "A one-dollar bet on red wins $+1$ with probability $\\frac{18}{38}$ and loses $1$ with probability $\\frac{20}{38}$. The expected net winnings are $E=1\\cdot\\frac{18}{38}-1\\cdot\\frac{20}{38}=-\\frac{2}{38}\\approx-0.0526$ dollars, a loss of about $5.3$ cents per dollar bet.",
      "**What it means:** over a very long series of bets, the average result per bet gets close to $-0.053$ dollars, so the player loses about $5$ cents for each dollar bet in the long run. **What it does not mean:** that any single bet loses $5$ cents (a single bet either wins $1$ dollar or loses $1$ dollar), that the player must lose, or that a loss is due after a win. Each spin is independent of the previous spins, so past results do not change the chances.",
      "A casino takes a huge number of bets, so the law of large numbers applies strongly: its average profit per dollar bet is very close to $5.3$ cents. Many individual players win on a given night, because with a small number of bets the results are very variable, but the casino's result summed over thousands of bets is predictable. For a single player, a short run of luck can produce a profit, but with more and more bets the average winnings per bet drift toward $-0.053$ dollars.",
    ),
    fr(
      "(a) Find the expected total of two fair dice using linearity of expectation. (b) In the hat-check problem, $n$ people leave their hats and receive them back at random. Show that the expected number who receive their own hat is $1$ for every $n$. (c) Explain why linearity works here although the events are not independent.",
      "**(a)** The expected value of one fair die is $\\frac{1+2+3+4+5+6}{6}=3.5$. By linearity, the expected total of two dice is $E(X+Y)=E(X)+E(Y)=3.5+3.5=7$. This agrees with the symmetric distribution of the total, which is centered on $7$.",
      "**(b)** Let $I_k=1$ if person $k$ gets their own hat and $0$ otherwise. Person $k$ is equally likely to receive any of the $n$ hats, so $P(I_k=1)=\\frac1n$ and $E(I_k)=\\frac1n$. The number of correct hats is $I_1+\\dots+I_n$, so by linearity its expected value is $n\\cdot\\frac1n=1$. This is the same whether there are $3$ people or $3000$.",
      "**(c)** The events \"person $1$ gets their own hat\" and \"person $2$ gets their own hat\" are **not** independent, because if person $1$ takes person $2$'s hat, person $2$ cannot get their own. But the rule $E(X+Y)=E(X)+E(Y)$ only uses the fact that the expected value is a weighted sum over outcomes, $\\sum_\\omega(X(\\omega)+Y(\\omega))P(\\omega)$, which splits into two sums regardless of any relationship between $X$ and $Y$. Independence is needed for the variance of a sum, but not for its expected value.",
    ),
  ],
});
