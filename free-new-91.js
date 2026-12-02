// Free-response questions for guides added after the first library (batch 91: mathematics, undergraduate, Mathematical modeling).

(() => {
  Object.assign(FREE_RESPONSE, {
    "population-models-logistic-growth-harvesting-leslie-matrices-lotka-volterra-sir-epidemics": [
      fr(
        "A fish stock follows $P'=0.5P(1-P/1000)-h$. (a) What is the largest sustainable constant harvest $h$? (b) For $h=100$ find the equilibria and say which is stable. (c) What happens if the stock is pushed below the smaller equilibrium?",
        "**(a)** Growth $0.5P(1-P/1000)$ is largest at $P=500$, where it equals $0.5\\cdot500\\cdot0.5=125$. So $h_{\\max}=rK/4=125$.",
        "**(b)** Solve $0.5P-P^2/2000=100$, i.e. $P^2-1000P+200000=0$: $P=500\\pm223.6$, so $723.6$ and $276.4$. At the larger one growth falls below harvest if $P$ rises, and exceeds it if $P$ falls, so it is stable; the smaller one is unstable.",
        "**(c)** Below $276.4$ the harvest exceeds the natural growth, so the stock keeps declining until it is extinct: a fishery collapse.",
      ),
      fr(
        "In an SIR epidemic $R_0=3$. (a) What fraction must be immune for herd immunity? (b) At what susceptible fraction does the epidemic peak, and what is the peak infected fraction? (c) Why does the epidemic end before everyone is infected?",
        "**(a)** $1-1/R_0=2/3\\approx67\\%$.",
        "**(b)** The infected count peaks when $I'=0$, i.e. $\\beta S=\\gamma$, so $S=1/R_0=1/3$. Using $I+S-\\frac1{R_0}\\ln S=$ const from $I\\approx0,S\\approx1$: $I_{\\max}=1-\\frac{1+\\ln3}{3}\\approx0.30$.",
        "**(c)** Once $S<1/R_0$ each infected person infects fewer than one other, so $I$ decreases. By then many people have recovered and are immune, and the epidemic dies out with about $6\\%$ never infected (the solution of $r=1-e^{-3r}$ is $0.94$).",
      ),
    ],
    "markov-chains-transition-matrices-stationary-distributions-absorption-gamblers-ruin-pagerank": [
      fr(
        "Weather follows $P=\\begin{pmatrix}0.9&0.1\\\\0.5&0.5\\end{pmatrix}$ (Sunny, Rainy). (a) If today is sunny, what is the chance that it is sunny in two days? (b) Find the stationary distribution. (c) How often does rain return, on average?",
        "**(a)** $P^2_{SS}=0.9\\cdot0.9+0.1\\cdot0.5=0.86$.",
        "**(b)** Solve $\\pi=\\pi P$: $\\pi_R=0.1\\pi_S+0.5\\pi_R$ gives $\\pi_S=5\\pi_R$; with $\\pi_S+\\pi_R=1$, $\\pi=(5/6,1/6)$.",
        "**(c)** The expected return time is $1/\\pi_R=6$, so rain recurs every $6$ days on average.",
      ),
      fr(
        "A gambler bets one dollar per round and wins each round with probability $0.4$, starting with $3$ dollars and stopping at $0$ or $5$ dollars. (a) Set up the equation for the probability $h_i$ of reaching $5$ dollars. (b) Find $h_3$. (c) Compare with the fair game.",
        "**(a)** Condition on the first round: $h_i=0.4h_{i+1}+0.6h_{i-1}$ with $h_0=0$ and $h_5=1$.",
        "**(b)** With $r=q/p=1.5$ the solution is $h_i=\\dfrac{1-r^i}{1-r^5}$, so $h_3=\\dfrac{1-3.375}{1-7.594}=0.360$.",
        "**(c)** In a fair game $h_3=3/5=0.6$. The small house edge cuts the chance of reaching the goal from $60\\%$ to $36\\%$, because the ruin side has far more weight than the goal side.",
      ),
    ],
    "game-theory-basics-normal-form-mixed-strategies-zero-sum-minimax-cournot-evolutionary-stability": [
      fr(
        "(a) Find the Nash equilibrium of the Prisoner's Dilemma with payoffs $3$ (both cooperate), $5$ (defect against cooperator), $0$ (cooperate against defector), $1$ (both defect). (b) Why is it not the best outcome? (c) Why can repeated play change the result?",
        "**(a)** Defect is strictly better against either choice ($5>3$ and $1>0$), so mutual defection is the unique equilibrium, with payoffs $(1,1)$.",
        "**(b)** Mutual cooperation gives $(3,3)$, better for both players, but neither can reach it alone because each would be tempted to defect.",
        "**(c)** In repeated play a future punishment, such as defecting forever after a defection, can outweigh the one-time gain of $5-3=2$: with discount factor $\\delta\\ge1/2$ cooperation is an equilibrium, as in tit for tat.",
      ),
      fr(
        "Two firms choose quantities, and the price is $100-q_1-q_2$ with no costs. (a) Find each firm's best response. (b) Find the Cournot equilibrium and each firm's profit. (c) Compare with a monopoly.",
        "**(a)** Firm $1$ maximizes $q_1(100-q_1-q_2)$; setting the derivative to zero, $q_1=(100-q_2)/2$, and symmetrically for firm $2$.",
        "**(b)** Solving both: $q_1=q_2=100/3\\approx33.3$, price $33.3$, profit $33.3^2=1111$ each (total $2222$).",
        "**(c)** A monopolist maximizing $q(100-q)$ produces $50$ at price $50$ for profit $2500$. Splitting that output would earn $1250$ each, but each firm gains by producing more, so competition ends at the lower profits: a dilemma for the firms and a benefit for consumers.",
      ),
    ],
    "dimensional-analysis-units-buckingham-pi-scaling-laws-nondimensionalization-estimation": [
      fr(
        "A pendulum has period $T$, length $\\ell$, mass $m$ and gravitational acceleration $g$. (a) Use dimensions to find the form of $T$. (b) What does the method not tell you? (c) A $1$ m pendulum swings in $2.0$ s. What is the period of a $0.25$ m one?",
        "**(a)** Try $T=C\\ell^ag^bm^c$. Mass appears only on the right, so $c=0$. Time: $-2b=1$, $b=-\\frac12$. Length: $a+b=0$, $a=\\frac12$. So $T=C\\sqrt{\\ell/g}$.",
        "**(b)** The dimensionless constant $C$ (it is $2\\pi$ for small swings) and any dependence on dimensionless variables such as the amplitude angle; those need calculation or measurement.",
        "**(c)** $T\\propto\\sqrt\\ell$, so quartering the length halves the period: $1.0$ s.",
      ),
      fr(
        "(a) State the Buckingham Pi theorem and apply it to drag force $F$ on a body of size $L$ moving at speed $v$ in a fluid of density $\\rho$ and viscosity $\\mu$. (b) What is the Reynolds number for water at $1$ m/s in a $5$ cm pipe ($\\nu=10^{-6}$ m²/s)? (c) Why can a wind-tunnel model predict a full-size aircraft?",
        "**(a)** A relation among $n$ variables with $k$ independent dimensions reduces to a relation among $n-k$ dimensionless groups. Here $n=5$, $k=3$, so $2$ groups: $F/(\\rho v^2L^2)=f(\\mathrm{Re})$ with $\\mathrm{Re}=\\rho vL/\\mu$.",
        "**(b)** $\\mathrm{Re}=vD/\\nu=1\\cdot0.05/10^{-6}=5\\times10^4$, so the flow is turbulent.",
        "**(c)** The behavior depends only on the dimensionless groups, so a small model with the same Reynolds (and Mach) numbers has the same dimensionless drag coefficient, and the full-size forces follow by rescaling.",
      ),
    ],
  });
})();
