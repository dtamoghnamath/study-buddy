// Built-in topics (Mathematics, undergraduate, Mathematical modeling, part 2): game theory basics;
// dimensional analysis.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "game-theory-basics-normal-form-mixed-strategies-zero-sum-minimax-cournot-evolutionary-stability",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Game Theory Basics: Normal-Form Games, Mixed Strategies, Zero-Sum Minimax, Cournot Competition and Evolutionary Stability",
      keywords: ["mixed strategy equilibrium indifference principle", "zero sum game minimax theorem 2 by 2", "saddle point of a payoff matrix", "cournot duopoly equilibrium", "hawk dove game evolutionarily stable strategy", "iterated prisoners dilemma tit for tat", "battle of the sexes mixed equilibrium", "matching pennies and rock paper scissors", "best response and strategic form games", "elimination of dominated strategies", "von neumann minimax theorem", "evolutionarily stable strategy"],
      intro: [
        "**Game theory** is the mathematics of strategic interaction: situations where the result for each person depends on the choices of everyone. Pricing against a competitor, bidding at an auction, deciding whether to cooperate, and animals competing for territory are all games. A game is described by its **players**, the **strategies** each can choose, and the **payoffs** for every combination of choices.",
        "The central solution concept is the **Nash equilibrium**: a combination of strategies from which no player can gain by changing their own choice alone. Equilibria need not exist in pure strategies, but they always exist if players may **randomize** (mixed strategies). In the special case of **zero-sum** games, von Neumann's **minimax theorem** gives a clean answer: a value, and optimal (possibly mixed) strategies for both sides.",
        "This guide sets up games in matrix form, finds best responses and equilibria, computes mixed strategies by the indifference principle, solves a zero-sum game, analyzes a market with two firms (Cournot), and shows how equilibria arise from evolution without any conscious choice.",
      ],
      key: [
        "**Normal form.** A two-player game is a table: rows are Player 1's strategies, columns Player 2's, and each cell lists the pair of payoffs. A **best response** is a strategy that maximizes a player's payoff given what the opponent does.",
        "**Dominance.** A strategy is **dominated** if another one does at least as well against everything the opponent might do (strictly better against at least one choice). Rational players avoid dominated strategies, and removing them step by step can solve a game.",
        "**Nash equilibrium.** A profile in which each strategy is a best response to the others. In the Prisoner's Dilemma with payoffs $(3,3),(0,5),(5,0),(1,1)$ for (Cooperate, Defect) pairs, mutual defection $(1,1)$ is the unique equilibrium even though mutual cooperation $(3,3)$ is better for both.",
        "**Mixed strategies and indifference.** In Battle of the Sexes (payoffs $(2,1)$ if both choose Opera, $(1,2)$ if both choose Football, $0$ otherwise), besides two pure equilibria there is a mixed one: each player randomizes so the **other** is indifferent. Player 1 plays Opera with probability $2/3$, Player 2 plays Football with probability $2/3$, and each gets expected payoff $2/3$.",
        "**Zero-sum games.** One player's gain is the other's loss. For payoff matrix $A=\\begin{pmatrix}3&-1\\\\-2&1\\end{pmatrix}$ to the row player there is no saddle point, so the row player mixes: play row 1 with probability $3/7$, and the **value of the game** is $1/7$. Minimax theorem: $\\max_x\\min_y x^TAy=\\min_y\\max_x x^TAy$.",
        "**Cournot competition.** Two firms choose quantities $q_1,q_2$; price is $100-q_1-q_2$ with no costs. Each firm's best response is $q_i=(100-q_j)/2$. The Nash equilibrium is $q_1=q_2=100/3$, price $33.3$, profit $1111$ each, total $2222$. A monopolist would produce $50$ for profit $2500$: competition lowers profits and benefits consumers.",
        "**Repeated games.** In the repeated Prisoner's Dilemma, cooperation can be sustained by strategies such as **tit for tat** (cooperate first, then copy the opponent) if the players care enough about the future: the threat of losing future cooperation outweighs the one-time gain from defecting.",
        "**Evolutionary stability.** In the Hawk-Dove game (prize $V=4$, injury cost $C=6$) the stable population mix has a fraction $V/C=2/3$ hawks. A strategy is an **evolutionarily stable strategy** (ESS) if a population using it cannot be invaded by a small group of mutants.",
      ],
      theory: [
        "**Existence (Nash).** Every finite game has a Nash equilibrium in mixed strategies. The proof applies a fixed-point theorem (Brouwer or Kakutani) to the best-response map on the compact convex set of mixed strategy profiles.",
        "**The indifference principle.** In a mixed equilibrium every pure strategy used with positive probability must give the same expected payoff, otherwise the player would move probability to the better one. So you find your opponent's mixture by making **you** indifferent, and your own by making **them** indifferent.",
        "**The minimax theorem.** For a matrix game, $\\max_{x}\\min_{y}x^TAy=\\min_{y}\\max_{x}x^TAy=v$ where $x,y$ range over mixed strategies. It follows from linear programming duality: the row player's problem and the column player's problem are a primal-dual pair. Hence the value is unique and equilibria are interchangeable, which is false for general games.",
        "**Evolutionary stability.** A strategy $s^*$ is an ESS if for any mutant $s\\ne s^*$, either $u(s^*,s^*)>u(s,s^*)$, or they are equal and $u(s^*,s)>u(s,s)$. Every ESS is a Nash equilibrium; in the Hawk-Dove game the mixed ESS makes hawk and dove payoffs equal, so neither can spread.",
        "**Why repeated play changes things.** In a one-shot dilemma defection dominates. With discount factor $\\delta$ per round, a player who follows a grim-trigger strategy (cooperate until the other defects, then defect forever) compares $3/(1-\\delta)$ from cooperating to $5+\\delta/(1-\\delta)$ from defecting once; cooperation is stable when $\\delta\\ge1/2$ for these payoffs.",
      ],
      proofs: [
        "**Prisoner's Dilemma.** Whatever the other does, Defect gives more: against Cooperate, $5>3$; against Defect, $1>0$. So Defect is strictly dominant for both players and $(1,1)$ is the unique equilibrium, although $(3,3)$ is better for both (not Pareto optimal).",
        "**Battle of the Sexes, mixed equilibrium.** Let Player 2 choose Football with probability $q$. Player 1's expected payoff from Opera is $2(1-q)$ and from Football is $1\\cdot q$. Indifference: $2-2q=q$, so $q=2/3$. By symmetry Player 1 plays Opera with probability $p$ such that Player 2's payoffs match: Opera gives $1\\cdot p$, Football gives $2(1-p)$, so $p=2/3$. Each player then gets $2/3$, worse than either pure equilibrium.",
        "**Zero-sum 2x2.** For $A=\\begin{pmatrix}3&-1\\\\-2&1\\end{pmatrix}$ the row minima are $-1$ and $-2$ (maximin $-1$) and the column maxima are $3$ and $1$ (minimax $1$): no saddle point. Row mixture $(x,1-x)$ equalizes the columns: $3x-2(1-x)=-x+(1-x)$, so $5x-2=1-2x$ and $x=3/7$. Value $=3\\cdot\\frac37-2\\cdot\\frac47=\\frac17$.",
        "**Cournot.** Firm $1$ maximizes $q_1(100-q_1-q_2)$; the derivative $100-2q_1-q_2=0$ gives $q_1=(100-q_2)/2$. Symmetry: $q=100/3$. Price $100-200/3=33.3$; profit $33.3\\cdot33.3=1111$. A monopoly maximizing $q(100-q)$ chooses $q=50$ with profit $2500$. If the firms split the monopoly output they would earn $1250$ each, so each is tempted to cheat by producing more (a Prisoner's Dilemma).",
        "**Hawk-Dove.** Payoffs: Hawk vs Hawk $(V-C)/2=-1$, Hawk vs Dove $V=4$, Dove vs Hawk $0$, Dove vs Dove $V/2=2$. With fraction $p$ of hawks: Hawk earns $-p+4(1-p)=4-5p$; Dove earns $2(1-p)$. Equal when $4-5p=2-2p$, so $p=2/3$, and each earns $2/3$ at the mix.",
        "**Dominance elimination.** Let the row player choose among $T,M,B$ against columns $L,R$, with row payoffs $T:(1,3)$, $M:(2,2)$, $B:(0,1)$. Row $B$ is strictly dominated by $M$ ($0<2$ and $1<2$), so a rational row player never uses it and it can be deleted. $T$ and $M$ remain: $M$ is better against $L$ and $T$ is better against $R$, so neither dominates the other.",
      ],
      example: [
        "**Pricing and auctions.** Duopoly models (Cournot quantities, Bertrand prices) explain why competition lowers prices, and auction theory shows how bidding rules change what people bid.",
        "**Security and sports.** Penalty kicks and security patrols are zero-sum-like: the best mix is unpredictable, chosen so the opponent is indifferent among their options.",
        "**Biology and social norms.** Hawk-Dove explains why animals use ritualized displays rather than fighting; repeated games explain how cooperation and reputation persist without a central enforcer.",
      ],
      mistakes: [
        "Thinking a Nash equilibrium is the best outcome for the group. The Prisoner's Dilemma shows it can be worse for everyone.",
        "Choosing your mixed strategy to make yourself indifferent; it should make the **opponent** indifferent.",
        "Expecting every game to have a pure equilibrium (matching pennies has none).",
        "Forgetting to check all four cells, or all best responses, when searching for pure equilibria.",
        "Applying the minimax theorem to non-zero-sum games, where maximin and equilibrium payoffs can differ.",
      ],
      formulas: [
        "best response $B_i(s_{-i})=\\arg\\max_{s_i}u_i(s_i,s_{-i})$",
        "Nash: $u_i(s^*_i,s^*_{-i})\\ge u_i(s_i,s^*_{-i})$ for all $i,s_i$",
        "mixed indifference: payoffs equal for every strategy in the support",
        "zero-sum: $v=\\max_x\\min_y x^TAy=\\min_y\\max_x x^TAy$",
        "$2\\times2$ value: $\\dfrac{ad-bc}{a+d-b-c}$ when there is no saddle point",
        "Cournot: $q_i=(a-q_j)/2$; Hawk-Dove ESS: fraction $V/C$ hawks",
      ],
      deep: {
        intro: [
          "**Computing equilibria.** Finding a Nash equilibrium of a general two-player game is **PPAD-complete**; for zero-sum games it is a linear program, solvable in polynomial time.",
          "**Correlated equilibrium and mechanism design.** A traffic light is a correlated equilibrium: a public signal tells drivers what to do and no one wants to deviate. Mechanism design runs the logic backwards, building rules (such as auctions) so that equilibrium behavior gives a desired outcome.",
          "**Cooperative games.** When players can bind themselves to agreements, the question becomes how to split the gains: the Shapley value gives each player their average marginal contribution over all orderings.",
        ],
        key: [
          "**Complexity:** Nash is PPAD-complete in general, a linear program for zero-sum games.",
          "**Correlated equilibria and mechanism design** use signals and rules.",
          "**Shapley value** splits gains by average marginal contribution.",
        ],
        example: [
          "**Traffic light.** Both drivers obey since the signal is a best response if the other does.",
          "**Second-price auction.** Bidding your true value is a dominant strategy.",
          "**Glove game.** One left glove and two right gloves, each pair worth $1$: Shapley values are $2/3$ for the left-glove owner and $1/6$ for each right-glove owner.",
        ],
        mistakes: [
          "Assuming equilibria are easy to compute for every game.",
          "Ignoring the information a signal gives.",
          "Splitting gains equally without checking marginal contributions.",
        ],
        formulas: [
          "Shapley: $\\varphi_i=\\frac1{n!}\\sum_{\\pi}[v(P_i^\\pi\\cup i)-v(P_i^\\pi)]$",
          "second-price auction: bid $=$ value is dominant",
          "correlated equilibrium: obeying the signal is a best response",
        ],
      },
      quiz: [
        mc("Basics", "A Nash equilibrium is a strategy profile in which", "no player can gain by changing only their own strategy", ["everyone gets the maximum payoff", "all players choose the same strategy", "no player randomizes"], "Each strategy is a best response."),
        mc("Basics", "A dominated strategy is one that", "another strategy always does at least as well as, and sometimes better than", ["is never played", "gives the largest payoff", "is mixed"], "Rational players avoid it."),
        mc("Key ideas", "In the Prisoner's Dilemma with payoffs $3,0,5,1$, the unique Nash equilibrium is", "both defect", ["both cooperate", "one of each", "a mixed strategy"], "Defect is strictly dominant."),
        mc("Key ideas", "In Cournot duopoly with price $100-q_1-q_2$ and no costs, each firm produces at equilibrium", "$100/3\\approx33.3$", ["$50$", "$25$", "$100$"], "$q=(100-q)/2$."),
        mc("Worked examples", "In Battle of the Sexes (payoffs $(2,1),(1,2)$, else $0$), Player 1's equilibrium probability of Opera is", "$2/3$", ["$1/2$", "$1/3$", "$1$"], "It makes Player 2 indifferent."),
        mc("Worked examples", "The value of the zero-sum game with matrix $\\begin{pmatrix}3&-1\\\\-2&1\\end{pmatrix}$ is", "$1/7$", ["$0$", "$1$", "$-1/2$"], "The row mixture is $(3/7,4/7)$."),
        mc("Worked examples", "In Hawk-Dove with $V=4$, $C=6$, the stable fraction of hawks is", "$2/3$", ["$1/2$", "$1/3$", "$4$"], "$V/C$.", true),
        mc("Theory and proofs", "In a mixed equilibrium, each pure strategy used with positive probability must", "give the same expected payoff", ["give the maximum payoff of the game", "be dominated", "be played equally often"], "Otherwise the player would shift weight."),
        mc("Theory and proofs", "The minimax theorem follows from", "linear programming duality", ["the intermediate value theorem", "induction", "the pigeonhole principle"], "The two players' problems are dual."),
        mc("Theory and proofs", "Every ESS is", "a Nash equilibrium", ["a dominant strategy", "a pure strategy", "a zero-sum value"], "Mutants must not do better.", true),
        mc("Common mistakes", "To find your equilibrium mixture in a $2\\times2$ game, you choose probabilities that make", "your opponent indifferent between their strategies", ["yourself indifferent", "all payoffs zero", "the game symmetric"], "The indifference principle."),
        mc("Common mistakes", "Matching pennies has", "no pure equilibrium, only a mixed one", ["two pure equilibria", "a dominant strategy", "no equilibrium at all"], "Each player mixes $50/50$.", true),
        mc("Common mistakes", "A Nash equilibrium", "can be worse for all players than another outcome", ["is always Pareto optimal", "is always unique", "requires cooperation"], "The Prisoner's Dilemma."),
        mc("Quick reference", "In a zero-sum game, the sum of the two players' payoffs is", "$0$ in every outcome", ["$1$", "maximal", "positive"], "One's gain is the other's loss."),
        mc("Quick reference", "Tit for tat in a repeated dilemma means", "cooperate first, then copy the opponent's last move", ["always defect", "always cooperate", "choose at random"], "Rewards cooperation and punishes defection."),
      ],
    },
    {
      id: "dimensional-analysis-units-buckingham-pi-scaling-laws-nondimensionalization-estimation",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Dimensional Analysis: Units, the Buckingham Pi Theorem, Scaling Laws, Nondimensionalization and Estimation",
      keywords: ["buckingham pi theorem", "dimensionless groups", "pendulum period by dimensional analysis", "nondimensionalization of a differential equation", "reynolds number", "taylor trinity explosion estimate", "square cube law scaling", "kepler third law scaling argument", "fermi estimation", "dimensional homogeneity", "units and dimensions of physical quantities", "similarity and scale models in engineering", "method of dimensional analysis"],
      intro: [
        "**Dimensional analysis** uses one simple fact: an equation that describes the physical world must make sense **whatever units we use**. You cannot add meters to seconds, and a law written in meters and kilograms must still be true if it is written in feet and pounds. This single requirement is surprisingly powerful. It can check formulas, find how one quantity depends on others, and even predict the size of an atomic bomb from a photograph.",
        "The key tools are the **dimensions** of a quantity (length $L$, mass $M$, time $T$, and so on), **dimensionless groups** (combinations in which all dimensions cancel), the **Buckingham Pi theorem** (a relationship among $n$ quantities with $k$ independent dimensions can be rewritten using only $n-k$ dimensionless groups), and **scaling**: how a quantity changes when the size of a system changes.",
        "This guide covers dimensions and unit checks, the Pi theorem with the pendulum and the drag force, the Reynolds number and scale models, nondimensionalizing a differential equation, scaling laws (square-cube law, Kepler's law), and order-of-magnitude estimation.",
      ],
      key: [
        "**Dimensions and homogeneity.** The dimension of a quantity is written in terms of base dimensions: velocity $LT^{-1}$, force $MLT^{-2}$, energy $ML^2T^{-2}$. Every term in a valid equation has the **same** dimension, and arguments of functions such as $\\sin$, $\\exp$, $\\ln$ must be dimensionless.",
        "**Sanity checks.** The formula $d=\\frac12at^2$ has dimension $(LT^{-2})T^2=L$ ✓. A claimed $T=2\\pi\\sqrt{g/L}$ has dimension $\\sqrt{LT^{-2}/L}=T^{-1}$ ✗: the correct pendulum period is $T=2\\pi\\sqrt{L/g}$.",
        "**Buckingham Pi theorem.** If a relationship involves $n$ quantities whose dimensions are built from $k$ independent base dimensions, it can be expressed as a relation among $n-k$ dimensionless groups $\\Pi_1,\\dots,\\Pi_{n-k}$. Fewer variables means less to measure and simpler formulas.",
        "**The pendulum.** The period $T$ might depend on length $\\ell$, mass $m$, gravity $g$ and amplitude $\\theta_0$. Only $\\ell/g$ has the dimension of $T^2$, and mass cannot appear (nothing else has mass), so $T=C(\\theta_0)\\sqrt{\\ell/g}$. Dimensional analysis alone gives the form; one measurement gives $C$: for small swings $C=2\\pi$, so $\\ell=1$ m gives $T\\approx2.01$ s and $\\ell=0.25$ m gives $1.00$ s.",
        "**Drag and the Reynolds number.** Drag force $F$ on a body of size $L$ in a fluid of density $\\rho$ and viscosity $\\mu$ moving at speed $v$: $n=5$ variables, $k=3$ dimensions, so $2$ groups: $\\dfrac F{\\rho v^2L^2}=f(\\mathrm{Re})$ with $\\mathrm{Re}=\\dfrac{\\rho vL}{\\mu}$. Water at $1$ m/s in a $5$ cm pipe has $\\mathrm{Re}=5\\times10^4$, well into the turbulent regime.",
        "**Scale models.** Two flows with the **same** dimensionless groups behave alike, even if the sizes differ. That is why engineers test airplane models in wind tunnels, matching Reynolds (and Mach) numbers rather than size.",
        "**Nondimensionalization of an equation.** Choose a natural scale for each variable. For the logistic equation $P'=rP(1-P/K)$, let $u=P/K$ and $\\tau=rt$: the equation becomes $u'=u(1-u)$, which has **no parameters**. Every logistic model is the same curve, stretched. For a spring $mx''+kx=0$ the natural time scale is $\\sqrt{m/k}$.",
        "**Scaling laws.** If a creature is enlarged by a factor $s$, area grows like $s^2$ and volume (mass) like $s^3$. Strength goes with cross-section ($s^2$) but weight with $s^3$, so larger animals are relatively weaker; heat loss goes with surface area, which is why small animals eat more per kilogram. **Kepler:** orbital period $T^2\\propto r^3$: Mars at $1.524$ times Earth's distance has $T=687$ days.",
        "**Estimation.** G. I. Taylor estimated the 1945 Trinity explosion from a photograph: blast radius $r=140$ m at $t=0.025$ s. Only $E$, $\\rho$, $r$, $t$ matter, giving $E\\sim\\rho r^5/t^2=1.2\\cdot140^5/0.025^2\\approx1.0\\times10^{14}$ J, about $25$ kilotons of TNT (the true yield was about $21$ kt).",
      ],
      theory: [
        "**Why homogeneity holds.** Physical laws do not depend on the choice of unit. If we rescale length by $\\lambda$, mass by $\\mu$, time by $\\tau$, a valid law must remain valid. This forces every term to scale in the same way, i.e. to have the same dimension.",
        "**Proof idea of the Pi theorem.** Write $f(q_1,\\dots,q_n)=0$ with $q_i$ having dimension vectors in $\\mathbb R^k$ (exponents of $M,L,T,\\dots$). A product $\\prod q_i^{a_i}$ is dimensionless exactly when $\\sum a_i\\mathbf d_i=\\mathbf0$, a linear system of $k$ equations in $n$ unknowns with a solution space of dimension $n-k$ (if the dimension matrix has full rank). Choose $n-k$ independent solutions as the groups $\\Pi_j$. Because the law is unit-independent, it can depend on the quantities only through these groups.",
        "**Limits of the method.** Dimensional analysis cannot determine dimensionless constants (the $2\\pi$ in the pendulum), cannot see through a missing variable, and gives wrong answers if you include irrelevant variables (the result is just less informative) or omit a relevant one (the result is wrong). The skill is in choosing the variables.",
        "**Nondimensionalization and small parameters.** After scaling, dimensionless groups measure the **relative size of terms**. A small group means a term can be neglected in the first approximation (perturbation methods). A large Reynolds number means inertia dominates viscosity; a small one means viscous (creeping) flow.",
        "**Allometric scaling.** A quantity that scales as $y=cx^b$ appears as a straight line with slope $b$ on a log-log plot. Geometry predicts $b=2/3$ for surface-to-mass, but metabolic rate follows Kleiber's law with $b\\approx3/4$, an example of data refining a simple scaling argument.",
      ],
      proofs: [
        "**Pendulum by dimensions.** Seek $T=C\\,\\ell^ag^bm^c$. Dimensions: $T^1=L^a(LT^{-2})^bM^c$ gives $c=0$ (no mass on the left), $T$: $-2b=1$ so $b=-\\frac12$, $L$: $a+b=0$ so $a=\\frac12$. So $T=C\\sqrt{\\ell/g}$. With $C=2\\pi$ and $g=9.81$: $\\ell=1$ gives $2.006$ s; quartering the length halves the period to $1.003$ s.",
        "**Pi theorem for drag.** Variables $F\\,(MLT^{-2})$, $\\rho\\,(ML^{-3})$, $v\\,(LT^{-1})$, $L\\,(L)$, $\\mu\\,(ML^{-1}T^{-1})$: $5-3=2$ groups. Take $\\Pi_1=F/(\\rho v^2L^2)$: dimension $MLT^{-2}/(ML^{-3}L^2T^{-2}L^2)=1$ ✓. $\\Pi_2=\\rho vL/\\mu$: $(ML^{-3})(LT^{-1})(L)/(ML^{-1}T^{-1})=1$ ✓.",
        "**Reynolds number.** For water $\\rho/\\mu=1/\\nu=10^6$ s/m², so $\\mathrm{Re}=10^6\\cdot1\\cdot0.05=5\\times10^4$.",
        "**Nondimensionalizing logistic growth.** With $P=Ku$, $t=\\tau/r$: $\\frac{dP}{dt}=Kr\\frac{du}{d\\tau}$ and $rP(1-P/K)=rKu(1-u)$. Dividing by $rK$: $\\frac{du}{d\\tau}=u(1-u)$. Both parameters are absorbed into the scales.",
        "**Taylor's estimate.** $E\\sim\\rho r^5t^{-2}$ has dimension $(ML^{-3})L^5T^{-2}=ML^2T^{-2}$ ✓. Numerically $1.2\\cdot(140)^5=1.2\\cdot5.378\\times10^{10}=6.45\\times10^{10}$; divide by $0.025^2=6.25\\times10^{-4}$: $1.03\\times10^{14}$ J. One kiloton is $4.184\\times10^{12}$ J, so $E\\approx24.7$ kt.",
        "**Kepler's third law by scaling.** Gravity gives $T^2\\propto r^3/(GM)$ by dimensions ($GM$ has dimension $L^3T^{-2}$). Earth: $r=1$ AU, $T=365.25$ days. Mars at $r=1.524$ AU: $T=365.25\\cdot1.524^{1.5}=687$ days ✓.",
        "**Square-cube law.** Double every length: area $\\times4$, volume and weight $\\times8$. A bone's strength $\\propto$ cross-section $\\times4$ while the load $\\times8$: stress doubles. Giants must have proportionally thicker legs.",
      ],
      example: [
        "**Engineering.** Wind tunnels, ship tanks and wave basins test small models at matching dimensionless numbers (Reynolds, Froude, Mach) and scale the results up.",
        "**Biology.** Allometric scaling explains why mice have fast heartbeats and elephants slow ones, why insects can lift many times their weight, and why there are no ant-sized elephants or elephant-sized ants.",
        "**Estimation.** Fermi problems (how many piano tuners are in a city?) use rough factors and powers of ten; dimensional analysis supplies the formula's shape, and estimation supplies the numbers.",
      ],
      mistakes: [
        "Forgetting that exponents, logarithms and trigonometric functions need dimensionless arguments.",
        "Including a variable that is irrelevant, or leaving out one that matters, then trusting the result.",
        "Expecting dimensional analysis to supply pure constants like $2\\pi$ or $\\frac12$; those need a calculation or an experiment.",
        "Mixing units (centimeters with meters, hours with seconds) when computing a dimensionless number.",
        "Scaling only one dimension: shrinking a model keeps shape only if all lengths scale by the same factor.",
      ],
      formulas: [
        "valid equation: every term has the same dimension",
        "Buckingham Pi: $n$ variables, $k$ dimensions $\\Rightarrow n-k$ groups",
        "pendulum: $T=C\\sqrt{\\ell/g}$ ($C=2\\pi$ for small swings)",
        "$\\mathrm{Re}=\\rho vL/\\mu$; drag coefficient $F/(\\rho v^2L^2)$",
        "scaling: area $\\propto s^2$, volume $\\propto s^3$; Kepler $T^2\\propto r^3$",
        "Taylor: $E\\sim\\rho r^5/t^2$",
      ],
      deep: {
        intro: [
          "**Many dimensionless groups.** Fluid mechanics has the Reynolds, Mach, Froude, Prandtl and Strouhal numbers, each comparing two effects (inertia/viscosity, speed/sound speed, inertia/gravity). A model must match the groups that matter for the phenomenon.",
          "**Self-similarity.** Taylor's blast wave and many diffusion problems have solutions that depend on position and time only through a combination like $x/\\sqrt{Dt}$ or $r/t^{2/5}$; this turns a partial differential equation into an ordinary one.",
          "**Singular perturbations.** When a dimensionless group is small but multiplies the highest derivative, ignoring it changes the nature of the problem, producing boundary layers where the solution changes rapidly.",
        ],
        key: [
          "**Many groups:** each compares two physical effects.",
          "**Self-similarity** reduces PDEs to ODEs.",
          "**Boundary layers** arise when a small parameter multiplies the highest derivative.",
        ],
        example: [
          "**Froude number.** $\\mathrm{Fr}=v/\\sqrt{gL}$ governs ship waves; a hull's speed is limited near $\\mathrm{Fr}\\approx0.4$.",
          "**Heat diffusion.** The temperature depends on $x^2/(Dt)$, so the diffusion distance grows like $\\sqrt{Dt}$.",
          "**Boundary layer.** In $\\epsilon y''+y'+y=0$ with small $\\epsilon$, the solution has a thin layer of width $\\epsilon$ near a boundary.",
        ],
        mistakes: [
          "Matching only one dimensionless number when several matter.",
          "Neglecting a small group multiplying the highest derivative.",
          "Assuming diffusion distance grows linearly in time.",
        ],
        formulas: [
          "$\\mathrm{Fr}=v/\\sqrt{gL}$; $\\mathrm{Ma}=v/c$",
          "diffusion: $x\\sim\\sqrt{Dt}$",
          "boundary layer thickness $\\sim\\epsilon$",
        ],
      },
      quiz: [
        mc("Basics", "In a valid physical equation, all terms must have", "the same dimension", ["the same value", "dimension $1$", "different units"], "Dimensional homogeneity."),
        mc("Basics", "The dimension of force is", "$MLT^{-2}$", ["$ML^2T^{-2}$", "$MLT^{-1}$", "$ML^{-1}T^{-2}$"], "Mass times acceleration."),
        mc("Key ideas", "The Buckingham Pi theorem says that $n$ variables with $k$ independent dimensions give", "$n-k$ dimensionless groups", ["$n+k$ groups", "$k$ groups", "$nk$ groups"], "The solutions of a linear system."),
        mc("Key ideas", "By dimensional analysis, a pendulum's period does not depend on", "its mass", ["its length", "gravity", "the units"], "Nothing else has mass."),
        mc("Worked examples", "For a $1$ m pendulum with $g=9.81$, $T=2\\pi\\sqrt{\\ell/g}$ is about", "$2.0$ s", ["$1.0$ s", "$6.3$ s", "$0.5$ s"], "$2\\pi\\cdot0.319$."),
        mc("Worked examples", "Water at $1$ m/s in a pipe of diameter $5$ cm has Reynolds number about", "$5\\times10^4$", ["$50$", "$5\\times10^{8}$", "$5$"], "$vD/\\nu=0.05/10^{-6}$."),
        mc("Worked examples", "Taylor's estimate of an explosion yield used", "$E\\sim\\rho r^5/t^2$", ["$E\\sim\\rho r^2t$", "$E\\sim r/t$", "$E\\sim\\rho r^3t^2$"], "It has the dimension of energy.", true),
        mc("Theory and proofs", "Nondimensionalizing the logistic equation with $u=P/K$ and $\\tau=rt$ gives", "$u'=u(1-u)$", ["$u'=ru(1-u)$", "$u'=u/K$", "$u'=-u$"], "All parameters are absorbed."),
        mc("Theory and proofs", "Dimensional analysis cannot determine", "dimensionless constants such as $2\\pi$", ["the form of a relationship", "the units of an answer", "whether an equation is consistent"], "They require calculation or experiment."),
        mc("Theory and proofs", "Two flows with the same dimensionless groups", "behave similarly even at different sizes", ["are identical in every detail", "have the same velocity", "need the same fluid"], "The basis of scale models.", true),
        mc("Common mistakes", "In an equation, the argument of $\\sin$ or $\\exp$ must be", "dimensionless", ["in meters", "an integer", "positive"], "Otherwise the series would add unlike dimensions."),
        mc("Common mistakes", "If you forget a relevant variable in a dimensional analysis, the result is", "wrong or misleading", ["still correct", "dimensionless", "automatically fixed"], "The skill is choosing variables.", true),
        mc("Common mistakes", "If a creature is doubled in every length, its weight grows by a factor of", "$8$", ["$2$", "$4$", "$16$"], "Volume scales as $s^3$."),
        mc("Quick reference", "Kepler's third law in scaling form is", "$T^2\\propto r^3$", ["$T\\propto r$", "$T^2\\propto r^2$", "$T\\propto r^3$"], "Mars: $687$ days."),
        mc("Quick reference", "The Reynolds number compares", "inertial forces to viscous forces", ["gravity to pressure", "speed to sound", "heat to mass"], "$\\rho vL/\\mu$."),
      ],
    },
  );

  // ---- Game theory: the Battle of the Sexes best-response lines; Cournot best responses. ----
  const brFigure = (() => {
    const ox = 60; const oy = 140; const s = 100;
    let inner = text(240, 14, "Battle of the Sexes: best-response curves cross three times", label("fg-ta", "middle", 12));
    inner += line(ox, oy, ox + s + 14, oy, "fg-axis") + line(ox, oy, ox, oy - s - 12, "fg-axis");
    inner += text(ox - 6, oy + 4, "0", label("fg-tm", "end", 10)) + text(ox - 6, oy - s + 4, "1", label("fg-tm", "end", 10)) + text(ox, oy + 14, "0", label("fg-tm", "middle", 10)) + text(ox + s, oy + 14, "1", label("fg-tm", "middle", 10));
    inner += path(`M${ox},${oy} L${ox + s / 3},${oy} L${ox + s / 3},${oy - s} L${ox + s},${oy - s}`, "fg-a");
    inner += path(`M${ox},${oy} L${ox},${oy - s * (2 / 3)} L${ox + s},${oy - s * (2 / 3)} L${ox + s},${oy - s}`, "fg-b");
    inner += circle(ox + s / 3, oy - s * (2 / 3), 5, "fg-fill-c") + circle(ox, oy, 4, "fg-fill-d") + circle(ox + s, oy - s, 4, "fg-fill-d");
    inner += text(ox + s / 2, oy + 28, "q: chance Player 2 picks Opera", label("fg-tm", "middle", 10)) + text(ox + s / 3 + 8, oy - s * (2 / 3) + 16, "mixed", label("fg-tc", "start", 10));
    inner += text(ox + 8, 32, "p: chance Player 1 picks Opera", label("fg-tm", "start", 10));
    inner += text(390, 56, "blue: Player 1's best", label("fg-ta", "middle", 10)) + text(390, 70, "response to q", label("fg-ta", "middle", 10)) + text(390, 98, "orange: Player 2's best", label("fg-tb", "middle", 10)) + text(390, 112, "response to p", label("fg-tb", "middle", 10)) + text(390, 138, "mixed point: p = 2/3, q = 1/3", label("fg-t", "middle", 10));
    return FG.svg(inner, "A unit square with Player 2's probability q of choosing Opera on the horizontal axis and Player 1's probability p on the vertical axis: Player 1's best response jumps from 0 to 1 at q equal one third, and Player 2's jumps from 0 to 1 at p equal two thirds; the curves cross at the origin, at the top right corner and at the mixed point q one third, p two thirds", { w: 480, h: 176 });
  })();
  const cournotFigure = (() => {
    const ox = 56; const oy = 142; const sc = 1.2;
    let inner = text(240, 14, "Cournot duopoly: best-response lines", label("fg-ta", "middle", 12));
    inner += line(ox, oy, ox + 100 * sc + 10, oy, "fg-axis") + line(ox, oy, ox, oy - 100 * sc * 0.9 - 6, "fg-axis");
    inner += line(ox, oy - 50 * sc * 0.9, ox + 100 * sc, oy, "fg-b") + line(ox + 50 * sc, oy, ox, oy - 100 * sc * 0.9, "fg-a");
    inner += circle(ox + (100 / 3) * sc, oy - (100 / 3) * sc * 0.9, 5, "fg-fill-c") + text(ox + (100 / 3) * sc + 10, oy - (100 / 3) * sc * 0.9 + 4, "(33.3, 33.3)", label("fg-tc", "start", 10));
    inner += circle(ox + 50 * sc, oy, 4, "fg-fill-d") + text(ox + 50 * sc, oy + 14, "50", label("fg-tm", "middle", 10)) + text(ox + 100 * sc, oy + 14, "100", label("fg-tm", "middle", 10)) + text(ox + 50 * sc, oy + 28, "firm 1 output", label("fg-tm", "middle", 10));
    inner += text(ox - 6, oy - 50 * sc * 0.9 + 4, "50", label("fg-tm", "end", 10));
    inner += text(390, 52, "q1 = (100 - q2)/2", label("fg-ta", "middle", 10)) + text(390, 76, "q2 = (100 - q1)/2", label("fg-tb", "middle", 10)) + text(390, 104, "profit 1111 each", label("fg-t", "middle", 10)) + text(390, 120, "monopoly: 2500 total", label("fg-t", "middle", 10));
    return FG.svg(inner, "A graph of two straight best-response lines for the output quantities of two firms, crossing at the equilibrium point where each firm produces 33.3 units, below the monopoly output of 50 for a single firm", { w: 480, h: 176 });
  })();
  FIGURES["game-theory-basics-normal-form-mixed-strategies-zero-sum-minimax-cournot-evolutionary-stability"] = [
    { section: "Key ideas", caption: "Equilibria are where the two best-response curves cross: two pure points and one mixed point.", svg: brFigure },
    { section: "Worked examples", caption: "In Cournot competition each firm's best response falls as the other produces more.", svg: cournotFigure },
  ];

  // ---- Dimensional analysis: pendulum period against length; log-log scaling lines. ----
  const pendulumFigure = (() => {
    const ox = 50; const oy = 140; const sx = 250; const sy = 52;
    const T = (l) => 2 * Math.PI * Math.sqrt(l / 9.81);
    let d = "";
    for (let l = 0; l <= 1.0001; l += 0.02) { d += `${l === 0 ? "M" : "L"}${FG.n(ox + l * sx)},${FG.n(oy - T(l) * sy)} `; }
    let inner = text(240, 14, "pendulum: T = 2 pi sqrt(length / g)", label("fg-ta", "middle", 12));
    inner += line(ox, oy, ox + sx + 6, oy, "fg-axis") + line(ox, oy, ox, 24, "fg-axis");
    inner += path(d, "fg-a");
    inner += circle(ox + 0.25 * sx, oy - T(0.25) * sy, 4, "fg-fill-b") + text(ox + 0.25 * sx + 8, oy - T(0.25) * sy + 14, "0.25 m: 1.00 s", label("fg-tb", "start", 10));
    inner += circle(ox + 1.0 * sx, oy - T(1) * sy, 4, "fg-fill-b") + text(ox + 1.0 * sx - 6, oy - T(1) * sy - 8, "1 m: 2.01 s", label("fg-tb", "end", 10));
    inner += text(ox + sx / 2, oy + 28, "length (m)", label("fg-tm", "middle", 10)) + text(ox, oy + 14, "0", label("fg-tm", "middle", 10)) + text(ox + sx, oy + 14, "1", label("fg-tm", "middle", 10));
    inner += text(405, 56, "quarter the length", label("fg-t", "middle", 10)) + text(405, 72, "halves the period", label("fg-t", "middle", 10)) + text(405, 100, "mass never appears", label("fg-tc", "middle", 10));
    return FG.svg(inner, "A curve of the period of a pendulum against its length from 0 to 1 metre following 2 pi times the square root of length over g: 1.00 second at 0.25 metres and 2.01 seconds at 1 metre, so quartering the length halves the period", { w: 480, h: 176 });
  })();
  const scalingFigure = (() => {
    const ox = 60; const oy = 138;
    let inner = text(240, 14, "doubling every length: area x4, volume x8", label("fg-ta", "middle", 12));
    inner += rect(ox, oy - 30, 30, 30, "fg-fill-a", 2) + rect(ox + 110, oy - 60, 60, 60, "fg-fill-b", 2);
    inner += text(ox + 15, oy + 14, "side 1", label("fg-tm", "middle", 10)) + text(ox + 140, oy + 14, "side 2", label("fg-tm", "middle", 10));
    inner += text(ox + 15, oy - 38, "area 1", label("fg-ta", "middle", 10)) + text(ox + 140, oy - 68, "area 4", label("fg-tb", "middle", 10));
    inner += arrow(ox + 44, oy - 18, ox + 100, oy - 30, "fg-a");
    inner += text(330, 54, "strength ~ cross-section: x4", label("fg-ta", "middle", 11)) + text(330, 76, "weight ~ volume: x8", label("fg-tb", "middle", 11)) + text(330, 106, "stress on legs doubles", label("fg-t", "middle", 11)) + text(330, 126, "so giants need thicker legs", label("fg-tc", "middle", 10));
    return FG.svg(inner, "A small square and a square with twice the side length: the area grows by a factor of 4 while the volume of a corresponding cube grows by a factor of 8, so strength, which follows area, falls behind weight, which follows volume", { w: 480, h: 176 });
  })();
  FIGURES["dimensional-analysis-units-buckingham-pi-scaling-laws-nondimensionalization-estimation"] = [
    { section: "Key ideas", caption: "Dimensions alone force the square-root form; one measurement fixes the constant.", svg: pendulumFigure },
    { section: "Worked examples", caption: "Strength grows with area but weight with volume, so bigger animals are relatively weaker.", svg: scalingFigure },
  ];
})();
