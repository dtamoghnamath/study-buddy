// Built-in topics (Mathematics, undergraduate, Mathematical modeling, part 1): population and epidemic models;
// Markov chains.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "population-models-logistic-growth-harvesting-leslie-matrices-lotka-volterra-sir-epidemics",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Population Models: Logistic Growth, Harvesting, Leslie Matrices, Lotka-Volterra and SIR Epidemics",
      keywords: ["lotka volterra equations worked example", "sir model basic reproduction number", "herd immunity threshold 1 minus 1 over r0", "leslie matrix age structured population", "logistic map period doubling", "maximum sustainable yield harvesting model", "allee effect population model", "doubling time of exponential growth", "equilibrium and stability of a population model", "final size of an epidemic", "compartment models in epidemiology", "discrete time population model", "population dynamics differential equations"],
      intro: [
        "A **population model** is a short mathematical description of how a quantity that grows, shrinks or competes changes in time: animals in a forest, bacteria in a dish, people infected with a virus, fish in a fishery. The aim is not to predict every individual but to capture the **mechanism**, a few assumptions about births, deaths and interaction, and then ask what the mathematics says about long-term behavior.",
        "The same handful of ideas recur. **Growth** proportional to size gives exponential curves; **crowding** adds a ceiling (logistic growth); **harvesting** removes a fraction or a fixed amount; **age structure** is handled by matrices; **interaction** between species gives coupled equations (predator and prey); and **infection** spreads as susceptible people meet infected ones (the SIR model).",
        "This guide builds each model from its assumptions, finds the equilibria and their stability, works a numerical example for each, and shows what a model can and cannot tell you.",
      ],
      key: [
        "**Exponential growth.** If the growth rate is proportional to size, $P'=rP$, then $P(t)=P_0e^{rt}$. The **doubling time** is $\\ln2/r$: at $r=3\\%$ per year it is $\\ln2/0.03\\approx23.1$ years. The model has no ceiling, so it is only good while resources are plentiful.",
        "**Logistic growth.** $P'=rP\\left(1-\\frac PK\\right)$ with **carrying capacity** $K$. Equilibria are $P=0$ (unstable) and $P=K$ (stable). The solution is $P(t)=\\dfrac K{1+\\left(\\frac K{P_0}-1\\right)e^{-rt}}$, an S-curve whose growth is fastest at $P=K/2$.",
        "**Worked logistic example.** With $K=1000$, $r=0.5$, $P_0=10$: $P(t)=\\dfrac{1000}{1+99e^{-0.5t}}$, giving $P(5)\\approx110$, $P(10)\\approx600$, $P(14)\\approx917$. The inflection (half of $K$) occurs at $t=\\ln99/0.5\\approx9.19$.",
        "**Harvesting.** With a constant harvest $h$: $P'=rP(1-P/K)-h$. The largest sustainable harvest is $h_{\\max}=rK/4$, taken at $P=K/2$. With $r=0.5$, $K=1000$ this is $125$. For $h=100$ there are two equilibria, $723.6$ (stable) and $276.4$ (unstable); for $h>125$ there are none and the population collapses.",
        "**Discrete-time growth.** The logistic map $x_{n+1}=rx_n(1-x_n)$ is simple but rich: for $r=2.5$ it settles at $0.6$; at $r=3.2$ it alternates between $0.513$ and $0.7995$ (a 2-cycle); at $r=3.5$ it has a 4-cycle; at $r=3.9$ it is chaotic. A discrete model can behave very differently from its continuous cousin.",
        "**Age structure (Leslie matrix).** Divide the population into age classes with fertilities in the top row and survival rates below the diagonal: $\\mathbf n_{t+1}=L\\mathbf n_t$. The long-run growth factor is the dominant eigenvalue $\\lambda$ and the stable age distribution is its eigenvector. For $L=\\begin{pmatrix}0&2&1\\\\0.5&0&0\\\\0&0.4&0\\end{pmatrix}$, $\\lambda\\approx1.088$ and the distribution is about $(0.614,0.282,0.104)$.",
        "**Predator and prey (Lotka-Volterra).** $x'=ax-bxy$ (prey) and $y'=-cy+dxy$ (predators). The nonzero equilibrium is $(c/d,\\,a/b)$. Solutions are closed cycles, with predators lagging prey. For $a=1,b=0.1,c=1.5,d=0.075$ the equilibrium is $(20,10)$ and small oscillations have period $\\approx2\\pi/\\sqrt{ac}\\approx5.13$.",
        "**SIR epidemic.** With susceptible $S$, infected $I$, recovered $R$ (fractions): $S'=-\\beta SI$, $I'=\\beta SI-\\gamma I$, $R'=\\gamma I$. The **basic reproduction number** is $R_0=\\beta/\\gamma$: the number of people one case infects in a fully susceptible population. The epidemic grows if $R_0S>1$.",
        "**What $R_0$ tells you.** Herd immunity needs a fraction $1-1/R_0$ immune ($67\\%$ when $R_0=3$). The peak infected fraction is $1-\\frac{1+\\ln R_0}{R_0}\\approx30\\%$ for $R_0=3$, and the final fraction ever infected solves $r=1-e^{-R_0r}$, giving about $94\\%$ if nothing is done.",
      ],
      theory: [
        "**Equilibria and stability.** For $x'=f(x)$, an equilibrium $x^*$ satisfies $f(x^*)=0$; it is stable if $f'(x^*)<0$ and unstable if $f'(x^*)>0$. For the logistic equation $f'(0)=r>0$ (unstable) and $f'(K)=-r<0$ (stable). For a discrete map $x_{n+1}=g(x_n)$ the test is $|g'(x^*)|<1$.",
        "**Solving the logistic equation.** Separate variables and use partial fractions: $\\int\\frac{dP}{P(1-P/K)}=\\int r\\,dt$ gives $\\ln\\frac P{K-P}=rt+C$, which rearranges to the S-curve formula above. Since $P'=rP(1-P/K)$ is a parabola in $P$ with maximum at $P=K/2$, the growth is fastest at half the carrying capacity.",
        "**Why Lotka-Volterra orbits close.** Divide $dy/dx=\\frac{y(-c+dx)}{x(a-by)}$ and separate: $\\frac{a-by}{y}\\,dy=\\frac{-c+dx}{x}\\,dx$, which integrates to the conserved quantity $H=dx-c\\ln x+by-a\\ln y$. Level sets of $H$ are closed curves around the equilibrium, so populations cycle forever. The model is structurally unstable: small realistic changes (like crowding) turn the cycles into spirals.",
        "**Perron-Frobenius for Leslie matrices.** A nonnegative primitive matrix has a positive dominant eigenvalue $\\lambda$ with a positive eigenvector, and $\\mathbf n_t/\\lambda^t$ converges to a multiple of it. So the population eventually grows (or declines) by the factor $\\lambda$ per step with a fixed age shape; $\\lambda>1$ is growth, $\\lambda<1$ extinction. The net reproductive rate $R_0=\\sum_a\\ell_am_a$ (fertility times survival to age $a$) crosses $1$ exactly when $\\lambda$ does.",
        "**The SIR invariant.** From $dI/dS=-1+\\frac1{R_0S}$ we get $I+S-\\frac1{R_0}\\ln S=$ constant. The epidemic peaks when $S=1/R_0$ (where $I'=0$), and at the end $I=0$, giving the final size equation $\\ln\\frac{S_0}{S_\\infty}=R_0(1-S_\\infty)$ for $S_0\\approx1$.",
      ],
      proofs: [
        "**Doubling time.** $2P_0=P_0e^{rt}$ gives $t=\\ln2/r$. At $r=0.03$: $0.6931/0.03=23.1$. (The 'rule of 70' is $70/r\\%$.)",
        "**Logistic values.** $P(5)=1000/(1+99e^{-2.5})=1000/(1+99\\cdot0.0821)=1000/9.13\\approx109.6$. $P(10)=1000/(1+99e^{-5})=1000/(1+0.667)=599.9$. $P(14)=1000/(1+99e^{-7})=1000/1.0903=917.2$. The curve reaches $500$ when $99e^{-0.5t}=1$, i.e. $t=\\ln99/0.5=9.19$.",
        "**Harvesting equilibria.** Solve $0.5P(1-P/1000)=100$: $0.5P-P^2/2000=100$, so $P^2-1000P+200000=0$ and $P=\\frac{1000\\pm\\sqrt{10^6-8\\cdot10^5}}2=500\\pm223.6$, i.e. $723.6$ and $276.4$. The larger is stable. If $P$ falls below $276.4$ the harvest exceeds growth and the stock goes extinct. At $h=125$ the two coincide at $500$ (a saddle-node bifurcation).",
        "**The 2-cycle.** For $r=3.2$ the fixed point is $1-1/r=0.6875$ with $g'=2-r=-1.2$, so $|g'|>1$ and it is unstable. Iterating from $0.2$ settles into $0.5130\\to0.7995\\to0.5130\\to\\cdots$. Period doubling continues (period $4$ at $r=3.5$) until chaos near $r\\approx3.57$.",
        "**Leslie matrix check.** Starting from $(1,1,1)$ and iterating $L$ repeatedly, the successive ratios converge to $\\lambda=1.088$ and the normalized vector to $(0.614,0.282,0.104)$. Check the eigen-equation on the first coordinate: $0\\cdot0.614+2\\cdot0.282+1\\cdot0.104=0.668=1.088\\cdot0.614$.",
        "**SIR with $R_0=3$.** Herd immunity: $1-1/3=0.667$. Peak: $I_{\\max}=1-\\frac{1+\\ln3}{3}=1-\\frac{2.0986}3=0.300$. Final size: iterate $r=1-e^{-3r}$ from $0.5$: it converges to $0.9405$.",
        "**Lotka-Volterra equilibrium.** $x'=0$ means $y=a/b=1/0.1=10$ and $y'=0$ means $x=c/d=1.5/0.075=20$. Linearizing gives eigenvalues $\\pm i\\sqrt{ac}=\\pm1.22i$, so small cycles have period $2\\pi/1.22=5.13$.",
      ],
      example: [
        "**Fisheries.** A fish stock follows logistic growth with harvesting. Fishing at the maximum sustainable yield $rK/4$ is a knife edge: any extra pressure, or a bad year, drops the stock below the unstable equilibrium and the fishery collapses. This is why quotas aim well below the maximum.",
        "**Conservation and forestry.** Leslie models show which life stage matters most: for long-lived species, adult survival usually has a far larger effect on $\\lambda$ than fertility, so protecting adults beats protecting eggs.",
        "**Public health.** The SIR model gives the vaccination target $1-1/R_0$ and explains why an epidemic burns out before everyone is infected (when susceptibles drop below $1/R_0$). Its limits are as informative: real epidemics have latency, age structure and changing behavior.",
      ],
      mistakes: [
        "Using exponential growth far outside its range; any real population meets a limit, and the logistic model is the simplest way to build one in.",
        "Confusing the carrying capacity $K$ (where growth stops) with the point of fastest growth, which is $K/2$.",
        "Thinking $R_0>1$ means everyone gets infected. The epidemic stops when $S<1/R_0$, and the final size solves $r=1-e^{-R_0r}$.",
        "Reading Lotka-Volterra cycles as a forecast. The closed orbits come from the model's simplifications and are not robust.",
        "Treating a discrete-time model as just a coarse sampling of a continuous one: the logistic map can be chaotic where the logistic differential equation is always a smooth S-curve.",
      ],
      formulas: [
        "$P'=rP\\Rightarrow P=P_0e^{rt}$; doubling time $\\ln2/r$",
        "$P'=rP(1-P/K)$; $P=\\dfrac K{1+(K/P_0-1)e^{-rt}}$; max growth at $K/2$",
        "harvest: $P'=rP(1-P/K)-h$; $h_{\\max}=rK/4$",
        "$x_{n+1}=rx_n(1-x_n)$; fixed point $1-1/r$, stable if $|2-r|<1$",
        "Lotka-Volterra: equilibrium $(c/d,a/b)$; $H=dx-c\\ln x+by-a\\ln y$ conserved",
        "SIR: $R_0=\\beta/\\gamma$; herd immunity $1-1/R_0$; $I_{\\max}=1-\\frac{1+\\ln R_0}{R_0}$",
      ],
      deep: {
        intro: [
          "**Allee effects.** At low density some species cannot find mates or defend themselves, so growth rate is negative below a threshold $A$. The model $P'=rP\\left(\\frac PA-1\\right)\\left(1-\\frac PK\\right)$ has a stable $0$, an unstable threshold $A$ and a stable $K$: a small population can go extinct even with no harvesting.",
          "**Competition and mutualism.** Two species with logistic growth and competition terms have four possible outcomes (either wins, coexistence, or a winner depending on the start); coexistence needs each species to limit itself more than it limits the other.",
          "**Delays and stochasticity.** Delay equations (a maturation lag) can oscillate even for one species, and in small populations random births and deaths can cause extinction that a deterministic model would never show.",
        ],
        key: [
          "**Allee effect:** an unstable threshold below which the population dies out.",
          "**Competition:** coexistence needs stronger self-limitation than cross-limitation.",
          "**Delays and noise:** can produce oscillations and extinction missing from ODEs.",
        ],
        example: [
          "**Allee threshold.** With $r=1$, $A=100$, $K=1000$ a population of $80$ declines to $0$ while one of $150$ grows to $1000$.",
          "**Competition.** Two species with equal $K$ and weak cross-competition coexist at a stable equilibrium; strong cross-competition gives a winner-take-all outcome depending on the initial ratio.",
          "**Delay.** A logistic equation with a delay $\\tau$ becomes oscillatory when $r\\tau>\\pi/2$.",
        ],
        mistakes: [
          "Assuming a small population always grows.",
          "Expecting two competitors with identical needs to coexist.",
          "Ignoring randomness in very small populations.",
        ],
        formulas: [
          "Allee: $P'=rP(P/A-1)(1-P/K)$",
          "competition: $x'=r_1x(1-\\frac{x+\\alpha y}{K_1})$, similarly $y'$",
          "delay logistic: $P'(t)=rP(t)(1-P(t-\\tau)/K)$",
        ],
      },
      quiz: [
        mc("Basics", "In exponential growth $P'=rP$, the population doubles every", "$\\ln2/r$ time units", ["$2/r$ time units", "$r\\ln2$ time units", "$1/r$ time units"], "Solve $2=e^{rt}$."),
        mc("Basics", "In the logistic model the carrying capacity $K$ is", "the stable equilibrium the population approaches", ["the starting size", "the point of fastest growth", "an unstable equilibrium"], "Growth stops there."),
        mc("Key ideas", "For $P'=rP(1-P/K)$, growth is fastest when", "$P=K/2$", ["$P=K$", "$P=0$", "$P=2K$"], "The parabola $rP(1-P/K)$ peaks at $K/2$."),
        mc("Key ideas", "With $r=0.5$ and $K=1000$, the maximum sustainable constant harvest is", "$125$", ["$500$", "$250$", "$1000$"], "$rK/4$."),
        mc("Worked examples", "With $K=1000$, $r=0.5$, $P_0=10$, the population at $t=10$ is about", "$600$", ["$100$", "$900$", "$1000$"], "$1000/(1+99e^{-5})$."),
        mc("Worked examples", "At $3\\%$ growth per year the doubling time is about", "$23$ years", ["$33$ years", "$12$ years", "$70$ years"], "$\\ln2/0.03$."),
        mc("Worked examples", "The Lotka-Volterra system $x'=x-0.1xy$, $y'=-1.5y+0.075xy$ has the nonzero equilibrium", "$(20,10)$", ["$(10,20)$", "$(15,10)$", "$(1,1.5)$"], "$x=c/d$, $y=a/b$.", true),
        mc("Theory and proofs", "An equilibrium of $x'=f(x)$ is stable when", "$f'(x^*)<0$", ["$f'(x^*)>0$", "$f(x^*)\\ne0$", "$f''(x^*)=0$"], "Nearby solutions move toward it."),
        mc("Theory and proofs", "The long-run growth factor of a Leslie model is", "the dominant eigenvalue of the Leslie matrix", ["the trace", "the largest fertility", "the determinant"], "Perron-Frobenius."),
        mc("Theory and proofs", "Lotka-Volterra solutions are closed cycles because", "the quantity $dx-c\\ln x+by-a\\ln y$ is conserved", ["energy is lost", "the system is linear", "predators never die"], "Level sets are closed curves.", true),
        mc("Common mistakes", "In the SIR model with $R_0=3$ the fraction of people who must be immune for herd immunity is", "$2/3$", ["$1/3$", "$3$", "$1/2$"], "$1-1/R_0$."),
        mc("Common mistakes", "If $R_0>1$, the epidemic", "grows at first and ends when susceptibles fall below $1/R_0$", ["infects everyone", "never grows", "peaks immediately"], "It burns out before reaching everyone.", true),
        mc("Common mistakes", "The discrete logistic map $x_{n+1}=rx_n(1-x_n)$ with $r=3.9$ is", "chaotic", ["a smooth S-curve", "constant", "decreasing to $0$"], "Unlike the continuous logistic equation."),
        mc("Quick reference", "Harvesting above $rK/4$ in a logistic model leads to", "collapse of the population", ["a larger stable stock", "oscillations", "exponential growth"], "No equilibrium remains."),
        mc("Quick reference", "In a Leslie matrix, the entries below the diagonal are", "survival probabilities from one age class to the next", ["fertilities", "death rates only", "eigenvalues"], "Fertilities are in the top row."),
      ],
    },
    {
      id: "markov-chains-transition-matrices-stationary-distributions-absorption-gamblers-ruin-pagerank",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Markov Chains: Transition Matrices, Stationary Distributions, Absorption, Gambler's Ruin and PageRank",
      keywords: ["markov chain transition matrix worked example", "stationary distribution of a markov chain", "absorbing markov chain fundamental matrix", "gamblers ruin probability", "gambler's ruin", "pagerank algorithm damping factor", "expected return time 1 over pi", "irreducible and aperiodic markov chain", "random walk on a graph stationary distribution", "n-step transition probabilities p to the n", "detailed balance reversible chain", "first step analysis"],
      intro: [
        "A **Markov chain** is a process that moves between a set of **states** where the next state depends only on the **current** state, not on how it got there. Weather that depends only on today, a board game piece moving by dice, a customer switching between brands, a web surfer clicking links: all can be modeled this way.",
        "All of the behavior is captured by a **transition matrix** $P$ whose entry $P_{ij}$ is the probability of going from state $i$ to state $j$. Matrix powers give multi-step probabilities, a left eigenvector gives the **long-run fractions of time** in each state, and a small linear system gives the probability and the expected time of absorption.",
        "This guide covers the matrix language, the stationary distribution and when a chain converges to it, absorbing chains with the gambler's ruin problem, and the PageRank idea behind web search.",
      ],
      key: [
        "**Transition matrix.** $P_{ij}=\\Pr(X_{n+1}=j\\mid X_n=i)$; every row sums to $1$. If $\\boldsymbol\\mu_n$ is the row vector of state probabilities at time $n$, then $\\boldsymbol\\mu_{n+1}=\\boldsymbol\\mu_nP$ and $\\boldsymbol\\mu_n=\\boldsymbol\\mu_0P^n$.",
        "**Example.** Weather with Sunny and Rainy: $P=\\begin{pmatrix}0.9&0.1\\\\0.5&0.5\\end{pmatrix}$. Two steps: $P^2=\\begin{pmatrix}0.86&0.14\\\\0.70&0.30\\end{pmatrix}$, so a sunny day is followed two days later by another sunny day with probability $0.86$. After three days from sunny, the chance of sun is $0.844$.",
        "**Stationary distribution.** A row vector $\\boldsymbol\\pi$ with $\\boldsymbol\\pi P=\\boldsymbol\\pi$, $\\sum\\pi_i=1$. For the weather chain: $\\pi_S=0.9\\pi_S+0.5\\pi_R$ gives $\\pi=(5/6,\\,1/6)$. It is a left eigenvector of $P$ with eigenvalue $1$.",
        "**Convergence.** If the chain is **irreducible** (every state reachable from every other) and **aperiodic** (no forced cycling), then $\\mu_n\\to\\boldsymbol\\pi$ from any start. Here $P^{30}$ already has both rows equal to $(0.8333,0.1667)$.",
        "**Return times.** The long-run fraction of time in state $i$ is $\\pi_i$, and the expected time to return to $i$ is $1/\\pi_i$: a rainy day recurs every $6$ days on average.",
        "**Random walk on a graph.** Moving to a uniformly random neighbor gives $\\pi_i\\propto\\deg(i)$. For the walk on three points with $P=\\begin{pmatrix}0.5&0.5&0\\\\0.25&0.5&0.25\\\\0&0.5&0.5\\end{pmatrix}$ the stationary vector is $(0.25,0.5,0.25)$.",
        "**Absorbing chains.** A state is absorbing if it never leaves. Write $P=\\begin{pmatrix}Q&R\\\\0&I\\end{pmatrix}$. The **fundamental matrix** $N=(I-Q)^{-1}$ has entries equal to the expected number of visits to each transient state; its row sums are the expected times to absorption, and $NR$ gives absorption probabilities.",
        "**Gambler's ruin.** Bet one dollar per round, win with probability $p$, start with $i$ dollars and stop at $0$ or $N$. For $p=\\frac12$: $\\Pr(\\text{reach }N)=i/N$ and the expected duration is $i(N-i)$. For $p\\ne\\frac12$ with $r=q/p$: $\\Pr(\\text{reach }N)=\\dfrac{1-r^i}{1-r^N}$. With $p=0.4$, $N=5$, $i=3$ this is $0.360$.",
        "**PageRank.** A surfer follows a random link with probability $d=0.85$ and jumps to a random page with probability $0.15$. The stationary distribution of this chain ranks pages: the more (and the more important) pages that link to you, the higher your rank.",
      ],
      theory: [
        "**Why $\\boldsymbol\\mu_n=\\boldsymbol\\mu_0P^n$.** By the law of total probability, $\\Pr(X_{n+1}=j)=\\sum_i\\Pr(X_n=i)P_{ij}$, which is a vector-matrix product. Repeating gives powers. The same argument shows that the $(i,j)$ entry of $P^n$ is the $n$-step transition probability (the Chapman-Kolmogorov equations $P^{m+n}=P^mP^n$).",
        "**Existence and uniqueness of $\\boldsymbol\\pi$.** A stochastic matrix has eigenvalue $1$ (the all-ones column vector is a right eigenvector). For an irreducible finite chain the left eigenvector is unique and positive (Perron-Frobenius). If the chain is also aperiodic, every other eigenvalue has modulus below $1$, so $P^n$ converges to the matrix with every row equal to $\\boldsymbol\\pi$, and the rate is governed by the second-largest eigenvalue modulus. For the weather chain the eigenvalues are $1$ and $0.4$, which explains the quick convergence.",
        "**Detailed balance.** If $\\pi_iP_{ij}=\\pi_jP_{ji}$ for all $i,j$, then $\\boldsymbol\\pi$ is stationary (sum over $i$) and the chain is **reversible**. Random walks on graphs satisfy it with $\\pi_i\\propto\\deg(i)$, which is the easiest way to find $\\boldsymbol\\pi$.",
        "**First-step analysis.** To find absorption probabilities or expected times, condition on the first move. If $h_i$ is the probability of eventually reaching $N$ from $i$, then $h_i=ph_{i+1}+qh_{i-1}$ with $h_0=0$, $h_N=1$. For $p=\\frac12$ the solutions are linear, so $h_i=i/N$; for $p\\ne\\frac12$ they are combinations of $1$ and $r^i$. For expected duration, $d_i=1+pd_{i+1}+qd_{i-1}$ with $d_0=d_N=0$.",
        "**Why $N=(I-Q)^{-1}$.** The expected number of visits to $j$ starting from $i$ is $\\sum_{n\\ge0}(Q^n)_{ij}$, and since $Q^n\\to0$ for transient states, the geometric series of matrices sums to $(I-Q)^{-1}$.",
      ],
      proofs: [
        "**Two-step weather.** $P^2_{SS}=0.9\\cdot0.9+0.1\\cdot0.5=0.86$; $P^2_{SR}=0.9\\cdot0.1+0.1\\cdot0.5=0.14$; $P^2_{RS}=0.5\\cdot0.9+0.5\\cdot0.5=0.70$; $P^2_{RR}=0.5\\cdot0.1+0.5\\cdot0.5=0.30$. Each row sums to $1$. Three steps from Sunny: $(0.86,0.14)P=(0.774+0.07,\\,0.086+0.07)=(0.844,0.156)$.",
        "**The stationary vector.** Solve $\\pi_R=0.1\\pi_S+0.5\\pi_R$, so $0.5\\pi_R=0.1\\pi_S$, $\\pi_S=5\\pi_R$. With $\\pi_S+\\pi_R=1$: $\\pi=(5/6,1/6)=(0.8333,0.1667)$. The expected return time to Rainy is $1/\\pi_R=6$ days.",
        "**Detailed balance for the 3-point walk.** $\\pi_1P_{12}=0.25\\cdot0.5=0.125$ and $\\pi_2P_{21}=0.5\\cdot0.25=0.125$; $\\pi_2P_{23}=0.5\\cdot0.25=0.125$ and $\\pi_3P_{32}=0.25\\cdot0.5=0.125$. Balanced, so $(0.25,0.5,0.25)$ is stationary.",
        "**Gambler's ruin ($p=0.4$, $N=5$, $i=3$).** $r=q/p=1.5$. $\\Pr(\\text{reach }5)=\\dfrac{1-1.5^3}{1-1.5^5}=\\dfrac{-2.375}{-6.594}=0.360$. The expected duration $d_i=\\frac i{q-p}-\\frac N{q-p}\\cdot\\frac{1-r^i}{1-r^N}=15-25\\cdot0.360=5.995\\approx6.0$ rounds. Both agree with solving the linear system by iteration.",
        "**Fair absorbing chain.** For $N=4$ and transient states $1,2,3$: $Q=\\begin{pmatrix}0&\\frac12&0\\\\\\frac12&0&\\frac12\\\\0&\\frac12&0\\end{pmatrix}$, $N=(I-Q)^{-1}=\\begin{pmatrix}1.5&1&0.5\\\\1&2&1\\\\0.5&1&1.5\\end{pmatrix}$. Row sums $3,4,3$ equal $i(4-i)$, the expected durations. Starting at $1$, the probability of absorbing at $4$ is $\\frac14$.",
        "**PageRank on three pages.** Page $1$ links to $2$ and $3$, page $2$ links to $3$, page $3$ links to $1$. With $d=0.85$ the ranks solve $r_1=0.05+0.85r_3$, $r_2=0.05+0.425r_1$, $r_3=0.05+0.425r_1+0.85r_2$. Iterating gives $(0.388,0.215,0.397)$, summing to $1$. Page $3$ is highest because it receives links from both others.",
      ],
      example: [
        "**Web search.** PageRank treats the web as a Markov chain and ranks pages by stationary probability. The random jump (damping) guarantees irreducibility and aperiodicity, so the iteration converges quickly.",
        "**Queues, inventory and weather.** Many systems are modeled as chains whose stationary distribution gives long-run quantities such as the average queue length or the fraction of days out of stock.",
        "**Sampling (MCMC).** Designing a chain whose stationary distribution is a target distribution, using detailed balance, lets us sample from distributions that are hard to sample directly.",
      ],
      mistakes: [
        "Multiplying in the wrong order. With row vectors it is $\\boldsymbol\\mu P$, not $P\\boldsymbol\\mu$, and $\\boldsymbol\\pi$ is a left eigenvector.",
        "Forgetting that rows of $P$ must sum to $1$ (columns need not).",
        "Assuming convergence to $\\boldsymbol\\pi$ always happens. A chain that alternates between two states with probability $1$ has a stationary vector $(\\frac12,\\frac12)$ but never converges.",
        "Mixing up the absorption probability formula for fair and unfair games; $i/N$ holds only when $p=\\frac12$.",
        "Treating the Markov property as 'no memory of anything': the future depends on the present state, which may itself encode a lot of history.",
      ],
      formulas: [
        "$\\boldsymbol\\mu_{n}=\\boldsymbol\\mu_0P^n$; $P^{m+n}=P^mP^n$",
        "$\\boldsymbol\\pi P=\\boldsymbol\\pi$, $\\sum\\pi_i=1$; detailed balance $\\pi_iP_{ij}=\\pi_jP_{ji}$",
        "expected return time to $i$: $1/\\pi_i$",
        "absorbing: $N=(I-Q)^{-1}$, times $=N\\mathbf1$, probabilities $=NR$",
        "gambler's ruin: $\\frac iN$ if $p=\\frac12$; else $\\frac{1-r^i}{1-r^N}$ with $r=q/p$",
        "PageRank: $\\mathbf r=\\frac{1-d}n\\mathbf1+d\\,\\mathbf rP$",
      ],
      deep: {
        intro: [
          "**Mixing time.** How many steps until the chain is close to $\\boldsymbol\\pi$? It is controlled by the **spectral gap** $1-|\\lambda_2|$: for a card shuffle, about $\\frac32\\log_2 52\\approx$ a handful of riffle shuffles suffice, but a poor shuffle needs many.",
          "**Hidden Markov models.** The states are not observed directly; we see noisy outputs and infer the state sequence (speech recognition, gene finding) with the forward and Viterbi algorithms.",
          "**Continuous time.** A continuous-time chain replaces $P$ by a rate matrix $Q$ with $\\boldsymbol\\pi Q=0$, used for queues, chemical reactions and epidemics.",
        ],
        key: [
          "**Spectral gap** controls the speed of convergence.",
          "**Hidden Markov models** infer hidden states from observed outputs.",
          "**Continuous-time chains** use a generator matrix $Q$.",
        ],
        example: [
          "**Weather chain.** The second eigenvalue $0.4$ means the distance to $\\boldsymbol\\pi$ shrinks by a factor $0.4$ every step.",
          "**Speech recognition.** Hidden states are phonemes; observations are acoustic features.",
          "**Queue.** An M/M/1 queue with arrival rate $\\lambda$ and service rate $\\mu$ has stationary distribution geometric with ratio $\\lambda/\\mu$.",
        ],
        mistakes: [
          "Ignoring the spectral gap when asking how long to wait.",
          "Treating hidden states as observed.",
          "Using the discrete-time equation $\\boldsymbol\\pi P=\\boldsymbol\\pi$ for a rate matrix.",
        ],
        formulas: [
          "$\\|\\mu_n-\\pi\\|\\lesssim C|\\lambda_2|^n$",
          "continuous time: $\\boldsymbol\\pi Q=0$",
          "M/M/1: $\\pi_k=(1-\\rho)\\rho^k$, $\\rho=\\lambda/\\mu<1$",
        ],
      },
      quiz: [
        mc("Basics", "The Markov property says that the next state depends on", "only the current state", ["the entire past", "only the first state", "nothing"], "Memoryless transitions."),
        mc("Basics", "Each row of a transition matrix", "sums to $1$", ["sums to $0$", "is an eigenvector", "has equal entries"], "From any state, something must happen next."),
        mc("Key ideas", "If the state distribution is the row vector $\\boldsymbol\\mu$, the next distribution is", "$\\boldsymbol\\mu P$", ["$P\\boldsymbol\\mu$", "$\\boldsymbol\\mu^2$", "$P^{-1}\\boldsymbol\\mu$"], "Row vector times matrix."),
        mc("Key ideas", "The stationary distribution of $P$ is", "a left eigenvector with eigenvalue $1$", ["a right eigenvector with eigenvalue $0$", "the first row", "the diagonal"], "$\\boldsymbol\\pi P=\\boldsymbol\\pi$."),
        mc("Worked examples", "For $P=\\begin{pmatrix}0.9&0.1\\\\0.5&0.5\\end{pmatrix}$ the stationary distribution is", "$(5/6,\\,1/6)$", ["$(0.5,0.5)$", "$(0.9,0.1)$", "$(1/6,\\,5/6)$"], "$\\pi_S=5\\pi_R$."),
        mc("Worked examples", "In that chain, after starting sunny, the probability of sun two days later is", "$0.86$", ["$0.81$", "$0.90$", "$0.70$"], "$0.9\\cdot0.9+0.1\\cdot0.5$."),
        mc("Worked examples", "Fair gambler's ruin with $N=4$ starting with $1$ dollar reaches $4$ dollars with probability", "$1/4$", ["$1/2$", "$3/4$", "$1/3$"], "$i/N$.", true),
        mc("Theory and proofs", "An irreducible, aperiodic finite chain", "converges to its stationary distribution from any start", ["always alternates", "has no stationary vector", "has several stationary vectors"], "Perron-Frobenius."),
        mc("Theory and proofs", "The expected number of visits to transient states is given by", "$(I-Q)^{-1}$", ["$Q^2$", "$(I+Q)$", "$QR$"], "Sum of the series $\\sum Q^n$."),
        mc("Theory and proofs", "If $\\pi_iP_{ij}=\\pi_jP_{ji}$ for all $i,j$, then", "$\\boldsymbol\\pi$ is stationary", ["the chain is absorbing", "$\\boldsymbol\\pi$ is uniform", "the chain is periodic"], "Detailed balance.", true),
        mc("Common mistakes", "The expected return time to a state with stationary probability $\\pi_i=1/6$ is", "$6$", ["$1/6$", "$36$", "$3$"], "$1/\\pi_i$."),
        mc("Common mistakes", "A chain alternating $A\\to B\\to A\\to B$ with probability $1$", "does not converge to its stationary vector", ["converges quickly", "has no stationary vector", "is absorbing"], "It is periodic.", true),
        mc("Common mistakes", "The formula $\\Pr(\\text{win})=i/N$ in gambler's ruin holds when", "$p=\\frac12$", ["$p>\\frac12$", "$p<\\frac12$", "for any $p$"], "A fair game."),
        mc("Quick reference", "The damping factor in PageRank ensures", "the chain is irreducible and aperiodic", ["all pages are equal", "no links are used", "the matrix is symmetric"], "Random jumps connect everything."),
        mc("Quick reference", "In a random walk on a graph, the stationary probability of a vertex is proportional to its", "degree", ["distance to the center", "label", "number of triangles"], "Detailed balance."),
      ],
    },
  );

  // ---- Population models: logistic curve with harvesting; the SIR epidemic curve. ----
  const logisticFigure = (() => {
    const ox = 50; const oy = 140; const sx = 18; const sy = 0.1;
    const P = (t) => 1000 / (1 + 99 * Math.exp(-0.5 * t));
    let d = "";
    for (let t = 0; t <= 20; t += 0.5) { d += `${t === 0 ? "M" : "L"}${FG.n(ox + t * sx)},${FG.n(oy - P(t) * sy)} `; }
    let inner = text(240, 14, "logistic growth: K = 1000, r = 0.5, P0 = 10", label("fg-ta", "middle", 12));
    inner += line(ox, oy, ox + 20 * sx + 6, oy, "fg-axis") + line(ox, oy, ox, 24, "fg-axis");
    inner += line(ox, oy - 1000 * sy, ox + 20 * sx, oy - 1000 * sy, "fg-c", true) + text(ox + 20 * sx + 4, oy - 1000 * sy + 4, "K", label("fg-tc", "start", 11));
    inner += line(ox, oy - 500 * sy, ox + 9.19 * sx, oy - 500 * sy, "fg-axis", true) + line(ox + 9.19 * sx, oy - 500 * sy, ox + 9.19 * sx, oy, "fg-axis", true);
    inner += path(d, "fg-a") + circle(ox + 9.19 * sx, oy - 500 * sy, 4, "fg-fill-b");
    inner += text(ox + 9.19 * sx, oy + 14, "9.2", label("fg-tm", "middle", 10)) + text(ox - 6, oy - 500 * sy + 4, "K/2", label("fg-tm", "end", 10)) + text(ox + 10 * sx, oy + 28, "time t", label("fg-tm", "middle", 10));
    inner += text(430, 70, "fastest growth", label("fg-tb", "middle", 11)) + text(430, 86, "at P = K/2", label("fg-tb", "middle", 11)) + text(430, 112, "P(10) = 600", label("fg-t", "middle", 10));
    return FG.svg(inner, "An S-shaped logistic curve starting at 10, passing through half of the carrying capacity 1000 at time about 9.2 where growth is fastest, and levelling off at 1000 by time 20", { w: 480, h: 176 });
  })();
  const sirFigure = (() => {
    const ox = 50; const oy = 140; const sx = 1.3; const sy = 110;
    const R0 = 3; const gamma = 0.1; const beta = R0 * gamma; const dt = 0.1;
    let S = 0.999; let I = 0.001; let t = 0;
    const sPts = []; const iPts = [];
    for (let k = 0; k <= 3200; k += 1) {
      if (k % 10 === 0) { sPts.push([ox + t * sx, oy - S * sy]); iPts.push([ox + t * sx, oy - I * sy]); }
      const dS = -beta * S * I; const dI = beta * S * I - gamma * I; S += dS * dt; I += dI * dt; t += dt;
    }
    const toPath = (pts) => pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${FG.n(x)},${FG.n(y)}`).join(" ");
    let inner = text(240, 14, "SIR epidemic with R0 = 3", label("fg-ta", "middle", 12));
    inner += line(ox, oy, ox + 160 * sx + 6, oy, "fg-axis") + line(ox, oy, ox, 24, "fg-axis");
    inner += path(toPath(sPts.filter(([x]) => x <= ox + 160 * sx)), "fg-a") + path(toPath(iPts.filter(([x]) => x <= ox + 160 * sx)), "fg-b");
    inner += line(ox, oy - (1 / 3) * sy, ox + 160 * sx, oy - (1 / 3) * sy, "fg-axis", true) + text(ox - 6, oy - (1 / 3) * sy + 4, "1/R0", label("fg-tm", "end", 10));
    inner += text(ox + 18 * sx, oy - 0.97 * sy - 4, "susceptible S", label("fg-ta", "start", 10)) + text(ox + 62 * sx, oy - 0.32 * sy - 14, "infected I", label("fg-tb", "start", 10)) + text(ox + 80 * sx, oy + 14, "time (days)", label("fg-tm", "middle", 10));
    inner += text(400, 56, "peak I = 30%", label("fg-tb", "middle", 11)) + text(400, 72, "when S = 1/R0", label("fg-tb", "middle", 11)) + text(400, 98, "final S = 6%", label("fg-t", "middle", 10)) + text(400, 114, "(94% infected)", label("fg-t", "middle", 10));
    return FG.svg(inner, "Curves of a simulated SIR epidemic with basic reproduction number 3: the susceptible fraction falls from nearly 1 to about 6 percent while the infected fraction rises to a peak near 30 percent when the susceptible fraction equals one third, then declines back to zero", { w: 480, h: 176 });
  })();
  FIGURES["population-models-logistic-growth-harvesting-leslie-matrices-lotka-volterra-sir-epidemics"] = [
    { section: "Key ideas", caption: "Growth starts exponentially, is fastest at half the carrying capacity, then levels off.", svg: logisticFigure },
    { section: "Worked examples", caption: "The epidemic peaks when susceptibles fall to 1/R0, then dies out leaving a few people never infected.", svg: sirFigure },
  ];

  // ---- Markov chains: the two-state weather chain; the gambler's ruin ladder. ----
  const weatherFigure = (() => {
    let inner = text(240, 14, "weather chain and its stationary distribution", label("fg-ta", "middle", 12));
    inner += circle(110, 90, 30, "fg-fill-a") + text(110, 95, "Sunny", label("fg-ta", "middle", 13)) + circle(250, 90, 30, "fg-fill-b") + text(250, 95, "Rainy", label("fg-tb", "middle", 13));
    inner += arrow(140, 78, 220, 78, "fg-a") + text(180, 70, "0.1", label("fg-tb", "middle", 11));
    inner += arrow(220, 102, 140, 102, "fg-a") + text(180, 120, "0.5", label("fg-tb", "middle", 11));
    inner += path("M96,62 C70,20 130,20 106,60", "fg-a") + text(100, 32, "0.9", label("fg-ta", "middle", 11));
    inner += path("M236,62 C210,20 270,20 246,60", "fg-b") + text(240, 32, "0.5", label("fg-tb", "middle", 11));
    inner += text(110, 150, "long run: 5/6", label("fg-ta", "middle", 11)) + text(250, 150, "long run: 1/6", label("fg-tb", "middle", 11));
    inner += text(400, 56, "P squared:", label("fg-t", "middle", 11)) + text(400, 76, "0.86  0.14", label("fg-ta", "middle", 11)) + text(400, 94, "0.70  0.30", label("fg-ta", "middle", 11)) + text(400, 124, "return to Rainy", label("fg-t", "middle", 10)) + text(400, 140, "every 6 days", label("fg-t", "middle", 10));
    return FG.svg(inner, "A two-state diagram with Sunny and Rainy: from Sunny the chain stays with probability 0.9 and moves to Rainy with 0.1; from Rainy it stays with 0.5 and moves to Sunny with 0.5; the long-run fractions are 5 over 6 sunny and 1 over 6 rainy; the two-step matrix is 0.86, 0.14 over 0.70, 0.30", { w: 480, h: 176 });
  })();
  const ruinFigure = (() => {
    const ox = 56; const oy = 130; const sx = 56;
    const fair = [0, 0.2, 0.4, 0.6, 0.8, 1]; const unfair = [0, 0.0758, 0.1896, 0.3602, 0.6161, 1];
    let inner = text(240, 14, "gambler's ruin, N = 5: chance of reaching 5 from i", label("fg-ta", "middle", 12));
    inner += line(ox - 6, oy, ox + 5 * sx + 6, oy, "fg-axis") + line(ox, oy, ox, 28, "fg-axis");
    const pl = (arr) => arr.map((v, i) => `${i === 0 ? "M" : "L"}${FG.n(ox + i * sx)},${FG.n(oy - v * 100)}`).join(" ");
    inner += path(pl(fair), "fg-a") + path(pl(unfair), "fg-b");
    fair.forEach((v, i) => { inner += text(ox + i * sx, oy + 14, String(i), label("fg-tm", "middle", 10)); });
    inner += circle(ox + 3 * sx, oy - 36.02, 4, "fg-fill-b") + text(ox + 3 * sx + 8, oy - 40, "0.360", label("fg-tb", "start", 10)) + circle(ox + 3 * sx, oy - 60, 4, "fg-fill-a") + text(ox + 3 * sx - 8, oy - 66, "0.6", label("fg-ta", "end", 10));
    inner += text(ox + 2.5 * sx, oy + 28, "starting money i", label("fg-tm", "middle", 10));
    inner += text(410, 60, "fair game (p = 0.5)", label("fg-ta", "middle", 10)) + text(410, 76, "straight line i/N", label("fg-ta", "middle", 10)) + text(410, 104, "p = 0.4", label("fg-tb", "middle", 10)) + text(410, 120, "bends far below", label("fg-tb", "middle", 10));
    return FG.svg(inner, "A graph of the probability of reaching 5 dollars before going broke against the starting amount from 0 to 5: for a fair game it is the straight line 0, 0.2, 0.4, 0.6, 0.8, 1; for a game won with probability 0.4 it bends below the line to 0.076, 0.190, 0.360, 0.616", { w: 480, h: 176 });
  })();
  FIGURES["markov-chains-transition-matrices-stationary-distributions-absorption-gamblers-ruin-pagerank"] = [
    { section: "Key ideas", caption: "Each arrow is a transition probability; the long-run fractions come from the stationary distribution.", svg: weatherFigure },
    { section: "Worked examples", caption: "A slightly unfair game makes reaching the target far less likely than the fair line.", svg: ruinFigure },
  ];
})();
