// Built-in topics (Computer Science, research, batch 5: algorithmic game theory and mechanism
// design): price of anarchy, auction and mechanism design, computational social choice.
(() => {
  const { chart, text, line, arrow, rect, circle, poly } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const RESEARCH_NOTE = "Research-level guide. It covers the standard definitions and the best-known results only, and the field is much larger than one guide. Check anything you rely on against a textbook or survey.";

  TOPICS.push(
    {
      id: "price-of-anarchy-selfish-routing-braess-smoothness-potential-games",
      subject: "Computer Science",
      stage: "Research",
      review: RESEARCH_NOTE,
      title: "Price of Anarchy: Selfish Routing, Braess's Paradox, Smoothness and Potential Games",
      keywords: ["price of anarchy and price of stability", "selfish routing and wardrop equilibrium", "braess paradox adding a road makes traffic slower", "pigou example and the 4 over 3 bound", "smoothness framework for price of anarchy bounds", "congestion games and rosenthal potential", "best response dynamics converge in potential games", "efficiency loss of equilibria in networks", "how bad is selfish behavior in a network", "equilibrium versus social optimum", "algorithmic game theory", "efficiency of equilibria"],
      intro: [
        "When many agents each pursue their own interest (drivers choosing routes, firms choosing prices, packets choosing paths, users choosing servers), the outcome is an **equilibrium**, not what a planner would choose. Equilibria can be **inefficient**: in the prisoner's dilemma both players defect and both are worse off. **Algorithmic game theory** quantifies this inefficiency in settings of computer science. The **price of anarchy** (PoA) of a game is the ratio between the cost of the **worst** equilibrium and the cost of the **social optimum** (the best outcome a central planner could impose): $\\text{PoA}=\\frac{\\max_{\\text{equilibrium }s}\\text{cost}(s)}{\\min_s\\text{cost}(s)}\\geq1$. The **price of stability** (PoS) compares the **best** equilibrium with the optimum.",
        "The founding example is **selfish routing** (Koutsoupias and Papadimitriou, 1999; Roughgarden and Tardos, 2002). Drivers choose routes through a road network whose edges have **congestion-dependent delays**; each driver minimizes their own travel time, so at equilibrium all used routes have equal time (Wardrop equilibrium). A surprising theorem says that for networks with **linear** delays the inefficiency is at most **$\\frac43$**, whatever the network: selfish routing costs at most $33\\%$ more than the optimal coordinated routing. For polynomial or arbitrary delay functions the bound grows, and **Braess's paradox** shows that adding capacity can make everyone worse off.",
        "The tools are general. **Potential games** (Rosenthal) guarantee that equilibria exist and that simple dynamics find them. The **smoothness** framework (Roughgarden) proves price-of-anarchy bounds by a local inequality that extends automatically from pure equilibria to mixed, correlated and coarse correlated equilibria and to the outcomes of no-regret learning. These results are used to design networks, pricing, congestion charges and market rules, and to understand when selfish behavior is harmless and when intervention is needed.",
      ],
      key: [
        "**PoA and PoS:** worst and best equilibrium cost over optimal cost, for minimization games; for welfare maximization the ratio is inverted.",
        "**Non-atomic routing game:** a continuum of infinitesimal drivers; **Wardrop equilibrium:** every used path has the minimum latency; total cost $C(f)=\\sum_ef_e\\,\\ell_e(f_e)$.",
        "**Pigou's example:** two parallel links with delays $\\ell_1(x)=x$ and $\\ell_2(x)=1$ and total flow $1$: at equilibrium all traffic uses link $1$ (cost $1$); the optimum splits $\\frac12,\\frac12$ with cost $\\frac34$; $\\text{PoA}=\\frac43$.",
        "**Roughgarden-Tardos theorem:** for non-atomic selfish routing with affine delays the PoA is at most $\\frac43$; for polynomials of degree $p$ it is $\\Theta(p/\\ln p)$; **a bicriteria bound:** the cost of an equilibrium with demand $r$ is at most the optimum cost with demand $2r$.",
        "**Braess's paradox:** adding a link can increase the equilibrium travel time for all drivers.",
        "**Congestion games and potentials:** each player picks a set of resources with cost depending on the load; the **Rosenthal potential** $\\Phi(s)=\\sum_e\\sum_{i=1}^{x_e(s)}c_e(i)$ decreases strictly whenever a player improves, so **best-response dynamics converge** to a pure Nash equilibrium.",
        "**Smoothness:** a cost-minimization game is $(\\lambda,\\mu)$-smooth if $\\sum_ic_i(s_i^*,s_{-i})\\leq\\lambda\\,\\text{cost}(s^*)+\\mu\\,\\text{cost}(s)$ for all outcomes $s,s^*$; then PoA $\\leq\\frac\\lambda{1-\\mu}$ (also for mixed, correlated and no-regret outcomes); atomic congestion games with affine costs are $(\\frac53,\\frac13)$-smooth, giving $\\frac52$.",
      ],
      theory: [
        "**Why equilibrium can be inefficient: externalities.** A driver choosing a congested road considers only the delay to themselves, not the extra delay their presence imposes on everyone else already on the road. The **marginal social cost** of a unit of flow on an edge is $\\frac d{dx}(x\\,\\ell(x))=\\ell(x)+x\\ell'(x)$, higher than the private cost $\\ell(x)$ by the externality $x\\ell'(x)$. An optimal flow equalizes **marginal** costs across used paths, an equilibrium equalizes **average** costs, and the two differ unless delays are constant. This also shows the remedy: **marginal-cost (Pigouvian) tolls** $\\tau_e=x_e\\ell_e'(x_e)$ make selfish drivers internalize the externality, so that the equilibrium **is** the optimum.",
        "**The $\\frac43$ bound and why linear is easy.** For the worst case the inefficiency is attained by Pigou's example: it suffices to consider networks of two parallel links with one constant (the worst instance for any affine delay can be reduced to it). In general the PoA of a class of delay functions is determined by the worst **Pigou-like** two-link instance: $\\sup\\frac{r\\ell(r)}{\\max_{x\\leq r}[x\\ell(x)+(r-x)\\ell(r)]}$ (Correa, Schulz and Stier-Moses; Roughgarden). For polynomials of degree $p$, the worst Pigou instance has $\\ell(x)=x^p$ against a constant link; its PoA grows with $p$, and for delays with sharp thresholds (queueing delays $\\frac1{c-x}$) it is unbounded: congestion that explodes near capacity makes selfish behavior arbitrarily bad.",
        "**Smoothness and robust price of anarchy.** To bound the PoA one needs, at an equilibrium $s$, to compare its cost to the optimum $s^*$. At a Nash equilibrium $s$ no player gains by switching to $s_i^*$: $c_i(s)\\leq c_i(s_i^*,s_{-i})$; summing over players and applying the smoothness inequality gives $\\text{cost}(s)\\leq\\lambda\\,\\text{cost}(s^*)+\\mu\\,\\text{cost}(s)$, i.e. $\\text{cost}(s)\\leq\\frac\\lambda{1-\\mu}\\text{cost}(s^*)$. The proof uses only the deviation to $s_i^*$, so the same bound holds when players follow **no-regret** dynamics (their average cost is at most the cost of a fixed deviation plus vanishing regret). This **robustness** is why smoothness bounds are used for auctions, markets and routing without assuming that players find a Nash equilibrium.",
        "**Potential games, dynamics and the cost of finding equilibria.** In a potential game improvement steps cannot cycle, so best-response dynamics terminates; for congestion games finding an equilibrium is $\\mathsf{PLS}$-complete (as hard as local search), so no polynomial algorithm is known even though existence is guaranteed, and the number of improvement steps can be exponential in the worst case. Approximate equilibria and bounded-rationality dynamics are studied instead. The PoS (best equilibrium versus optimum) is at most the harmonic number $H_n\\approx\\ln n$ in network design games with fair cost sharing, since the potential approximates the cost, while the PoA there is $n$: stability and anarchy can differ greatly.",
      ],
      proofs: [
        "**Pigou's example.** One unit of traffic chooses between a link with delay $x$ (the fraction using it) and a link with constant delay $1$. At equilibrium every driver uses the first link: its delay is at most $1$, so no one gains by switching; the average cost is $1$. A planner who sends $x$ on the first link and $1-x$ on the second has total cost $x\\cdot x+(1-x)\\cdot1=x^2-x+1$, minimized at $x=\\frac12$ with value $\\frac34$. So $\\text{PoA}=\\frac1{3/4}=\\frac43$. A toll of $\\tau=x\\ell'(x)=\\frac12$ on the first link at $x=\\frac12$ makes the first link cost $\\frac12+\\frac12=1$ and the second $1$: drivers split evenly voluntarily.",
        "**Polynomial delays.** With $\\ell_1(x)=x^p$ against $\\ell_2=1$, the equilibrium cost is $1$ and the optimum minimizes $x^{p+1}+1-x$ at $x=(p+1)^{-1/p}$. The ratios are: $p=1$: $\\frac1{0.75}=1.33$; $p=2$: $x=0.577$, cost $0.615$, PoA $1.63$; $p=4$: $x=0.669$, cost $0.465$, PoA $2.15$; $p=8$: PoA $3.08$; $p=16$: PoA $4.73$. The PoA grows roughly like $\\frac p{\\ln p}$: steeper delay functions (sharper congestion) make selfish routing worse.",
        "**Braess's paradox in numbers.** $4000$ drivers travel from $s$ to $t$. Route $s\\to a\\to t$ has a congestible edge $s\\to a$ with delay $\\frac x{100}$ minutes (for $x$ drivers) and a fixed edge $a\\to t$ of $45$ minutes; route $s\\to b\\to t$ has a fixed edge $s\\to b$ of $45$ and a congestible edge $b\\to t$ of delay $\\frac x{100}$. By symmetry $2000$ take each route: time $\\frac{2000}{100}+45=\\mathbf{65}$ minutes. Now add a free link $a\\to b$ (delay $0$). Route $s\\to a\\to b\\to t$ costs $\\frac x{100}+0+\\frac y{100}$, and with all $4000$ drivers on it the time is $40+0+40=\\mathbf{80}$ minutes; a driver who deviates to $s\\to a\\to t$ would take $40+45=85$, to $s\\to b\\to t$ also $85$. So $80$ is an equilibrium: everyone is **$15$ minutes slower** ($23\\%$) because a new road was built.",
        "**Potential argument.** In a congestion game with loads $x_e$ and costs $c_e(x)$, a player moving from resource set $S$ to $S'$ changes the potential $\\Phi=\\sum_e\\sum_{i=1}^{x_e}c_e(i)$ by exactly the change in that player's own cost: the resources leaving remove terms $c_e(x_e)$ (the player's cost there) and the resources joined add terms $c_e(x_e+1)$ (the player's new cost). So an improving move decreases $\\Phi$ strictly. Since $\\Phi$ takes finitely many values, improvement dynamics cannot cycle. Example: two players, link A with cost $x$ and link B constant $2$: the profile $(A,A)$ has $\\Phi=(1+2)=3$ and each player pays $2$; $(A,B)$ has $\\Phi=1+2=3$.",
        "**A small atomic game.** Two players choose between link A (cost $x$ for load $x$) and link B (constant cost $2$). The profiles: $(A,A)$ costs $2+2=4$ in total, $(A,B)$ and $(B,A)$ cost $1+2=3$. In $(A,A)$ a deviator moves to B and pays $2$, the same as now, so it is a (weak) Nash equilibrium: worst equilibrium cost $4$, optimum $3$, PoA $=\\frac43$. With three players the enumeration gives PoA $1.2$. For affine atomic congestion games the exact worst-case PoA is $\\frac52$, matching the smoothness bound $\\frac{5/3}{1-1/3}$.",
        "**Smoothness for affine congestion games.** For affine costs $c_e(x)=a_ex+b_e$ the inequality $y(z+1)\\leq\\frac53y^2+\\frac13z^2$ holds for all non-negative integers $y,z$ (check: $y=z=1$: $2\\leq2$). Summing over resources with $z=$ the load in $s$ and $y=$ the load in $s^*$ gives $\\sum_ic_i(s_i^*,s_{-i})\\leq\\frac53\\text{cost}(s^*)+\\frac13\\text{cost}(s)$: the game is $(\\frac53,\\frac13)$-smooth, so the PoA is at most $\\frac{5/3}{1-1/3}=\\frac52$, even for mixed and correlated equilibria and the outcome of no-regret learning.",
      ],
      example: [
        "**Road pricing and network design.** Congestion charges approximate marginal-cost tolls; transport planners use equilibrium models (traffic assignment) to predict the effects of closing or opening roads (reports from Seoul and New York that closing roads did not worsen traffic are often cited as Braess-type effects).",
        "**Internet routing and load balancing.** Selfish packet routing, peering decisions between networks and user choice among servers are modeled as routing and congestion games; the bicriteria bound says that modest overprovisioning (twice the capacity) makes selfish routing as good as optimal.",
        "**Markets and auctions.** The robust PoA of simultaneous and sequential auctions, of sponsored search and of ride-sharing markets is bounded with smoothness arguments; the same method analyzes the efficiency of decentralized resource allocation.",
      ],
      mistakes: [
        "Equating equilibrium with optimum: individually rational choices can be collectively bad.",
        "Assuming adding capacity always improves equilibrium outcomes (Braess).",
        "Quoting $\\frac43$ for any network: the bound is for affine delays and non-atomic traffic; atomic games and nonlinear delays have larger PoA.",
        "Confusing price of anarchy (worst equilibrium) with price of stability (best equilibrium).",
        "Ignoring that finding an equilibrium may be computationally hard even where one exists.",
      ],
      formulas: [
        "$\\text{PoA}=\\frac{\\max_{\\text{eq}}\\text{cost}}{\\text{OPT}}$; $\\text{PoS}=\\frac{\\min_{\\text{eq}}\\text{cost}}{\\text{OPT}}$",
        "marginal-cost toll: $\\tau_e=x_e\\ell_e'(x_e)$",
        "Pigou: $\\text{PoA}=\\frac43$ for affine delays; degree $p$: $\\Theta(p/\\ln p)$",
        "smoothness: $\\sum_ic_i(s_i^*,s_{-i})\\leq\\lambda\\,\\text{cost}(s^*)+\\mu\\,\\text{cost}(s)$ $\\Rightarrow$ PoA $\\leq\\frac\\lambda{1-\\mu}$",
        "Rosenthal potential $\\Phi=\\sum_e\\sum_{i=1}^{x_e}c_e(i)$",
      ],
      deep: {
        intro: [
          "**Network design, cost sharing and the price of stability.** In network design games each player buys a path and shares the cost of edges equally with the players on them; the potential is the harmonic sum, which gives price of stability $H_n$ while the PoA is $n$. The **undirected case** has better bounds, and whether the PoS is $O(1)$ remains an open problem (Bilò et al. show constant bounds for special classes).",
          "**Learning in games and the outcome of dynamics.** Beyond equilibria, the **price of total anarchy** bounds the cost of outcomes reached by no-regret learning (Blum, Hajiaghayi, Ligett and Roth), and the smoothness framework gives the same bound as for Nash; **best-response** and **replicator** dynamics can cycle or fail to converge in general games, and the **Lyapunov** argument for potential games fails in zero-sum and bimatching games where equilibria are still found by no-regret methods.",
          "**Computational complexity of equilibria.** Computing a Nash equilibrium of a two-player game is $\\mathsf{PPAD}$-complete (Daskalakis, Goldberg and Papadimitriou; Chen and Deng), so unlikely to be in $\\mathsf P$, though **correlated equilibria** are computable in polynomial time; congestion-game equilibria are $\\mathsf{PLS}$-complete. The hardness shapes what predictions game-theoretic models can make: if equilibria are hard to find, agents may never reach them.",
        ],
        key: [
          "**Network design games:** PoS $H_n$, PoA $n$.",
          "**Price of total anarchy:** smoothness covers no-regret outcomes.",
          "**PPAD- and PLS-completeness** of equilibrium computation.",
        ],
        example: [
          "**Cost sharing.** Two players share a link of cost $1$ or use private links of cost $0.6$ each: sharing costs $0.5$ each (better), but if the other player uses the private link, joining the shared link costs $1>0.6$, so both using private links is also an equilibrium with total cost $1.2$ against $1$: the PoA is $1.2$.",
          "**Learning dynamics.** Two players using Hedge in an atomic routing game with affine costs achieve average cost at most $\\frac52$ times optimal after enough rounds, whatever the convergence of the actual play.",
          "**Complexity.** An $n\\times n$ bimatrix game requires the Lemke-Howson algorithm, exponential in the worst case; the PPAD-completeness shows no general polynomial algorithm is expected.",
        ],
        mistakes: [
          "Assuming dynamics converge to equilibrium in games that are not potential games.",
          "Treating PPAD-hardness as NP-hardness: the two classes differ in their relation to existence guarantees.",
          "Applying smoothness bounds to games that are not smooth.",
        ],
        formulas: [
          "network design (cost sharing): PoS $\\leq H_n$, PoA $=n$",
          "bimatrix Nash: $\\mathsf{PPAD}$-complete; correlated equilibrium: polynomial by LP",
          "no-regret outcome average cost $\\leq\\frac\\lambda{1-\\mu}\\text{OPT}$ (price of total anarchy)",
        ],
      },
      quiz: [
        mc("Basics", "The price of anarchy is the ratio of the cost of", "the worst equilibrium to the social optimum", ["the best equilibrium to the optimum", "the optimum to zero", "two equilibria"], "At least $1$."),
        mc("Basics", "In Braess's paradox, adding a free road", "can make everyone's equilibrium travel time longer", ["always shortens trips", "has no effect", "cancels traffic"], "$65\\to80$ minutes in the example."),
        mc("Key ideas", "For non-atomic selfish routing with affine delays the price of anarchy is at most", "$4/3$", ["$2$", "$5/2$", "$1$"], "Roughgarden and Tardos."),
        mc("Key ideas", "A Rosenthal potential function shows that", "best-response dynamics in congestion games converge to a pure equilibrium", ["equilibria do not exist", "the optimum is unique", "cost is zero"], "It decreases with each improvement."),
        mc("Worked examples", "In Pigou's example the optimum cost is", "$3/4$ (equilibrium cost $1$)", ["$1/2$", "$1$", "$2$"], "$\\frac12\\cdot\\frac12+\\frac12$."),
        mc("Worked examples", "In the Braess example the equilibrium time rises from", "$65$ to $80$ minutes", ["$45$ to $65$", "$80$ to $65$", "$40$ to $85$"], "$15$ minutes slower."),
        mc("Worked examples", "For delay $x^4$ against a constant link, the PoA is about", "$2.15$", ["$1.33$", "$1$", "$10$"], "Rises like $p/\\ln p$.", true),
        mc("Theory and proofs", "A marginal-cost toll makes selfish drivers", "internalize the congestion they cause, so equilibrium equals the optimum", ["leave the network", "ignore prices", "split randomly"], "$\\tau_e=x_e\\ell_e'(x_e)$."),
        mc("Theory and proofs", "Smoothness bounds the PoA by $\\lambda/(1-\\mu)$ and also applies to", "outcomes of no-regret learning", ["only pure equilibria", "only two-player games", "no other outcomes"], "Robust PoA."),
        mc("Theory and proofs", "Finding a pure equilibrium of a congestion game is", "$\\mathsf{PLS}$-complete although one exists", ["easy", "impossible", "$\\mathsf{NP}$-hard to even state"], "As hard as local search.", true),
        mc("Common mistakes", "The bound $4/3$ applies to", "affine delays and non-atomic traffic, not to all networks", ["all games", "all delays", "atomic games"], "Atomic affine: $5/2$."),
        mc("Common mistakes", "Price of stability compares", "the best equilibrium with the optimum", ["the worst equilibrium", "two optima", "equilibria with zero"], "Often much smaller than the PoA."),
        mc("Common mistakes", "Adding capacity to a congested network", "can worsen equilibrium (Braess), so it must be analyzed with equilibrium models", ["always helps", "never matters", "always hurts"], "Selfish rerouting.", true),
        mc("Quick reference", "Computing a Nash equilibrium of a two-player game is", "$\\mathsf{PPAD}$-complete", ["in $\\mathsf P$", "undecidable", "$\\mathsf{NP}$-complete"], "Daskalakis, Goldberg, Papadimitriou."),
        mc("Quick reference", "The bicriteria theorem says an equilibrium with demand $r$ costs at most", "the optimum with demand $2r$", ["twice the optimum with demand $r$", "the optimum with demand $r/2$", "zero"], "Overprovisioning fixes selfish routing."),
      ],
    },
    {
      id: "auction-and-mechanism-design-vickrey-vcg-myerson-revenue-sponsored-search",
      subject: "Computer Science",
      stage: "Research",
      review: RESEARCH_NOTE,
      title: "Auction and Mechanism Design: Vickrey, VCG, Myerson and Sponsored Search",
      keywords: ["mechanism design and incentive compatibility", "vickrey second price auction truthful bidding", "vcg mechanism and clarke pivot payments", "myerson optimal auction virtual values and reserve price", "revenue equivalence theorem", "revelation principle", "generalized second price auction sponsored search", "bulow klemperer theorem more bidders versus reserve", "myerson satterthwaite impossibility of efficient trade", "combinatorial auctions and spectrum auctions", "how do you design rules so that people report honestly", "vickrey auction", "vcg", "vcg mechanism", "first price auction", "auction theory"],
      intro: [
        "**Mechanism design** is the engineering side of game theory: instead of analyzing the equilibria of a given game, we **design the game** (the rules, allocations and payments) so that when self-interested participants play their best strategies, the outcome has a desired property, such as **efficiency**, **revenue** or fairness. The participants hold **private information** (how much they value an item, what a task costs them) that the designer needs but cannot observe, and they will misreport it if that pays. A mechanism is **incentive compatible** (**truthful**) if reporting honestly is the best strategy for every participant, whatever the others do.",
        "The classic setting is the **auction**. A seller has an item; bidders have private values. In a **first-price** auction the winner pays their bid, so bidders **shade** their bids below their values, and the equilibrium is complicated. In a **second-price (Vickrey) auction** the winner pays the second-highest bid, and **bidding your true value is a dominant strategy**: no bidder can ever gain by lying, whatever the others do. This idea generalizes to the **VCG mechanism** for arbitrary allocation problems (each participant pays the harm they impose on others) and to **Myerson's optimal auction**, which maximizes the seller's expected revenue by using \"virtual values\" and a reserve price.",
        "Algorithmic mechanism design adds computation: the allocation must be computable in polynomial time, which conflicts with truthfulness for hard problems such as combinatorial auctions. The ideas are used everywhere: online **ad auctions** (generalized second price, billions of auctions per day), **spectrum auctions** that raised hundreds of billions of dollars, **matching markets**, cloud pricing, procurement and blockchain transaction fees.",
      ],
      key: [
        "**Setting:** $n$ agents with private values $v_i$; an allocation rule $x(b)$ and payment rule $p(b)$ based on reported bids $b$; utility $u_i=v_ix_i-p_i$ (quasi-linear).",
        "**Dominant-strategy incentive compatibility (DSIC):** $v_ix_i(v_i,b_{-i})-p_i(v_i,b_{-i})\\geq v_ix_i(b_i,b_{-i})-p_i(b_i,b_{-i})$ for all $v_i,b_i,b_{-i}$; **individual rationality:** $u_i\\geq0$ for truthful agents.",
        "**Vickrey auction:** the highest bidder wins and pays the **second-highest bid**; truthful bidding is a dominant strategy and the item goes to the bidder with the highest value (**efficient**).",
        "**Myerson's lemma (single parameter):** an allocation rule is implementable by a DSIC mechanism iff it is **monotone** (a higher bid never lowers the allocation), and then the payment is $p_i(b)=b_ix_i(b)-\\int_0^{b_i}x_i(z,b_{-i})dz$.",
        "**VCG mechanism:** choose the allocation maximizing the reported **social welfare**; charge each agent the **externality** (Clarke pivot): $p_i=\\max_{x}\\sum_{j\\neq i}b_j(x)-\\sum_{j\\neq i}b_j(x^*)$; it is DSIC, efficient and individually rational.",
        "**Optimal auction (Myerson):** with values $v_i\\sim F_i$, the **virtual value** $\\varphi_i(v)=v-\\frac{1-F_i(v)}{f_i(v)}$; the revenue-maximizing DSIC auction awards the item to the bidder with the highest **non-negative virtual value**; for $n$ i.i.d. $U[0,1]$ bidders this is a Vickrey auction with reserve price $\\frac12$.",
        "**Revenue equivalence:** with i.i.d. values, any auction in which the highest-value bidder wins and a bidder of value zero pays nothing yields the same expected revenue (first-price, second-price, all-pay): for $n$ bidders with $U[0,1]$ values, $\\frac{n-1}{n+1}$.",
        "**Impossibilities:** **Myerson-Satterthwaite** (no mechanism for bilateral trade is simultaneously efficient, truthful, individually rational and budget-balanced); **Roberts' theorem** (DSIC with unrestricted preferences essentially requires affine-maximizer mechanisms such as VCG).",
      ],
      theory: [
        "**Why the second-price rule is truthful.** Let $t$ be the highest competing bid. If you bid your value $v$: if $v>t$ you win and pay $t$, getting $v-t>0$; if $v<t$ you lose and get $0$. Any other bid $b$ changes the outcome only if it crosses $t$: bidding $b>t>v$ wins at price $t$ and yields $v-t<0$ (a loss); bidding $b<t<v$ loses a profitable win. The price you pay **does not depend on your own bid**, only whether you win does, so you cannot gain by misreporting. This separation of the allocation from the price is the essence of every DSIC mechanism, formalized by Myerson's payment formula: the price is the threshold bid at which you start winning.",
        "**The revelation principle.** Any outcome that can be obtained in some equilibrium of **any** mechanism (however complicated) can be obtained by a **direct truthful** mechanism, in which agents report their private information and the mechanism plays the equilibrium strategies on their behalf. So the designer can restrict attention to truthful direct mechanisms when characterizing what is achievable; the first-price auction is a particular indirect implementation of a Bayesian incentive compatible direct mechanism. The principle says nothing about what is practical: truthful mechanisms may be complicated, may require agents to trust the designer's computation, or may be weaker in practice (collusion, communication).",
        "**Optimal auctions, reserve prices and the role of competition.** A seller facing one bidder with value $U[0,1]$ should post a price $p$ maximizing $p(1-p)$, i.e. $p=\\frac12$, earning $\\frac14$: the seller gives up efficiency (trades only when $v\\geq\\frac12$) to extract more from high-value bidders. With $n$ bidders the optimal auction is a second-price auction with the same reserve $\\frac12$, which raises revenue over no reserve. The **Bulow-Klemperer theorem** shows that **competition is worth more than clever pricing**: a plain Vickrey auction with $n+1$ i.i.d. bidders earns more than the optimal auction with $n$ bidders, so recruiting one more bidder beats optimizing the reserve price.",
        "**Computation, complexity and combinatorial auctions.** When bidders want **bundles** of items (spectrum licenses, airport slots, delivery routes), valuations have $2^m-1$ numbers for $m$ items, and **winner determination** (choosing the welfare-maximizing allocation, which VCG needs) is $\\mathsf{NP}$-hard. Practical designs use restricted bidding languages, iterative **ascending-clock** auctions that elicit information gradually, approximate mechanisms that are truthful but not exactly efficient, and heuristics. VCG also has known weaknesses in this setting: low revenue (possibly zero even with competition), vulnerability to **collusion** and to **false-name bids** (one bidder posing as several), and the fact that computing the pivot payments requires solving $n+1$ hard problems.",
      ],
      proofs: [
        "**Vickrey truthfulness, exhaustively checked.** Bidders with integer values in $\\{0,\\ldots,9\\}$ face two competing bids in $\\{0,\\ldots,9\\}$ each (with ties split equally). For every value $v$, every pair of opponent bids and every alternative bid $b$, the truthful bid $b=v$ gives utility at least as high as $b$: **no profitable deviation exists in any of the $1000$ cases** (checked by enumeration). Example: $v=7$, top rival bid $t=5$: truth wins and pays $5$ for utility $2$; bidding $4$ loses (utility $0$); bidding $9$ wins at price $5$ (utility $2$, same): lying never beats truth.",
        "**First-price auction equilibrium.** Two bidders with values uniform on $[0,1]$. Suppose the opponent bids $b'=\\frac{v'}2$. A bidder of value $v$ who bids $b$ wins when $\\frac{v'}2<b$, i.e. with probability $2b$ (for $b\\leq\\frac12$), and gets $v-b$ if she wins: expected utility $(v-b)\\cdot2b$, maximized at $b=\\frac v2$ (a numerical check: for $v=0.4$ the best bid is $0.2$, for $v=0.8$ it is $0.4$). So $b(v)=\\frac v2$ is an equilibrium: bidders shade by half. The winner pays half her value, the expected payment is $\\mathbb E[\\frac{\\max(v_1,v_2)}2]=\\frac12\\cdot\\frac23=\\frac13$.",
        "**Revenue equivalence in simulation.** For values i.i.d. uniform on $[0,1]$ the expected revenue of the second-price auction is $\\mathbb E[\\text{second highest value}]=\\frac{n-1}{n+1}$: $\\frac13$ for $n=2$, $\\frac12$ for $n=3$ and $\\frac35$ for $n=4$ (simulations with $2\\times10^5$ auctions give $0.333$, $0.501$ and $0.601$). The first-price auction at its equilibrium (bids $\\frac{n-1}nv$) gives the same: **the format does not matter for expected revenue**, only the allocation rule (highest value wins) and the payment of the lowest type.",
        "**Optimal reserve price.** For $U[0,1]$ values $F(v)=v$, $f=1$ and the virtual value is $\\varphi(v)=v-\\frac{1-v}1=2v-1$, which is non-negative exactly when $v\\geq\\frac12$: the optimal reserve is $r=\\frac12$. With $n=2$ bidders, a Vickrey auction with reserve $\\frac12$ earns $\\frac5{12}=0.4167$ against $\\frac13$ without: a $25\\%$ gain (the seller sometimes does not sell, but earns more when she does). With $n=3$ the revenue is $0.531$ versus $0.5$, with $n=4$ it is $0.613$ versus $0.6$: the benefit of the reserve falls as competition grows.",
        "**Bulow-Klemperer in numbers.** Two bidders with the optimal reserve earn $0.4167$; three bidders in a plain Vickrey auction earn $0.5$: **one extra bidder is worth more than the optimal reserve** ($0.5>0.4167$). Four bidders without reserve earn $0.6$, more than three bidders with the optimal reserve ($0.531$). So a seller should spend effort on attracting bidders before spending it on fine-tuning rules.",
        "**VCG with two identical items.** Three bidders with unit demand bid $10$, $8$ and $5$ for two identical items. VCG gives the items to the top two. Bidder 1 pays the harm to others: without bidder 1 the items would go to bidders 2 and 3 with total value $13$; with bidder 1 present they get $8$ (bidder 2 gets an item): the externality is $13-8=5$. Bidder 2 pays $(10+5)-10=5$ as well. Both pay $\\mathbf5$ (the highest losing bid), the total revenue is $10$ and the efficient allocation is reached; bidding truthfully is dominant. If bidder 3 had bid $9$ instead, the two winners would pay $9$ each.",
        "**Sponsored search: GSP versus VCG.** Three advertisers bid $4$, $3$ and $1$ per click for two slots with click-through rates $0.1$ and $0.05$. In the **generalized second-price** auction each advertiser pays the next bid per click: advertiser 1 pays $3$ per click, i.e. $0.3$ per impression, and advertiser 2 pays $1$ per click, $0.05$ per impression. In **VCG** advertiser 1 pays the externality $(0.1-0.05)\\cdot3+(0.05-0)\\cdot1=0.2$ per impression and advertiser 2 pays $0.05\\cdot1=0.05$. GSP revenue exceeds VCG here ($0.35$ versus $0.25$ per impression), and truthful bidding is **not** dominant in GSP (advertiser 1 may gain by bidding lower to pay less), although GSP has an equilibrium with the same allocation and payments as VCG (Edelman, Ostrovsky and Schwarz; Varian).",
      ],
      example: [
        "**Online advertising.** Every web search or page view triggers an auction among advertisers (generalized second-price variants with quality scores, increasingly first-price auctions in programmatic display); designing reserve prices, bid shading algorithms and auto-bidders is a central industrial application of mechanism design and online learning.",
        "**Spectrum and government auctions.** Simultaneous ascending-clock auctions (FCC) allocate wireless licenses; the incentive auction reallocated TV spectrum with a procurement stage and a forward auction; auctions price carbon permits, treasury bonds and electricity.",
        "**Blockchains and cloud markets.** Transaction fee mechanisms (Ethereum's EIP-1559 fixes a base fee to give truthful-ish bids), MEV auctions for block building, and spot markets for cloud instances use auction design; school choice and kidney exchange use matching mechanisms in the same spirit.",
      ],
      mistakes: [
        "Believing that truthful bidding is optimal in a first-price auction (it is optimal in second-price auctions).",
        "Ignoring the difference between dominant-strategy truthfulness (robust, no beliefs needed) and Bayesian truthfulness (requires knowing the prior).",
        "Assuming VCG is the answer for revenue: it maximizes welfare, not revenue, and can have very low revenue.",
        "Setting reserve prices without a model of the value distribution, or forgetting that too high a reserve loses sales.",
        "Overlooking collusion, false-name bids and budget constraints, which break the clean theory.",
      ],
      formulas: [
        "DSIC payment (Myerson): $p_i(b)=b_ix_i(b)-\\int_0^{b_i}x_i(z,b_{-i})dz$",
        "VCG payment: $p_i=\\max_x\\sum_{j\\neq i}b_j(x)-\\sum_{j\\neq i}b_j(x^*)$",
        "virtual value $\\varphi(v)=v-\\frac{1-F(v)}{f(v)}$; optimal reserve $\\varphi(r)=0$",
        "i.i.d. $U[0,1]$, $n$ bidders: revenue $\\frac{n-1}{n+1}$; with reserve $\\frac12$ and $n=2$: $\\frac5{12}$",
        "first-price equilibrium (uniform): $b(v)=\\frac{n-1}nv$",
      ],
      deep: {
        intro: [
          "**Beyond the single item: multi-parameter mechanism design.** For several items, Myerson's characterization does not extend; **optimal multi-item auctions** are complex (Daskalakis, Deckelbaum and Tzamos, Giannakopoulos) and may require randomization or menus of lotteries; simple mechanisms (selling items separately, bundling) achieve constant-factor approximations of the optimum (Hart and Nisan; Babaioff et al.). **Prior-independent** and **robust** mechanisms (Bulow-Klemperer type results, sample-based reserves) avoid assuming the seller knows the distributions.",
          "**Learning-based and automated mechanism design.** The seller can learn good reserve prices or auction parameters from past bids: **sample complexity** bounds show $O(\\frac1{\\varepsilon^2})$ samples suffice for near-optimal reserves in many settings; **deep learning** (RegretNet) represents auctions by neural networks trained to maximize revenue subject to approximate incentive compatibility; **online learning** of reserves handles non-stationary bidders and strategic bidders who adapt to the learner.",
          "**Approximate and computationally efficient truthful mechanisms.** For $\\mathsf{NP}$-hard allocation problems, **maximal-in-range** and **monotone** approximation algorithms with threshold payments give truthful mechanisms with provable approximation ratios (e.g. $O(\\sqrt m)$ for combinatorial auctions with general valuations, matching the hardness of approximation); there are separations between what is possible with and without truthfulness (Dobzinski and Nisan; Dughmi and Vondrák for submodular valuations under communication and computation constraints).",
        ],
        key: [
          "**Multi-item optimal auctions:** complex; simple mechanisms are approximately optimal.",
          "**Learning reserves and RegretNet:** data-driven design.",
          "**Truthful approximation:** $O(\\sqrt m)$ for general combinatorial valuations.",
        ],
        example: [
          "**Selling separately versus bundling.** For two items with independent values $U[0,1]$, selling each item with a posted price of $\\frac12$ earns $2\\cdot\\frac14=0.5$; a grand bundle at price $0.82$ earns about $0.54$: bundling can beat separate sales when values are independent and demand is spread.",
          "**Reserve from samples.** With $100$ past winning bids the empirical revenue-maximizing price is within a few percent of the optimal reserve for regular distributions.",
          "**Monotone allocation.** Greedy algorithms for knapsack-type allocation are monotone in bids, so with threshold payments they become truthful mechanisms: the threshold is the smallest bid at which the agent still wins.",
        ],
        mistakes: [
          "Assuming the single-item optimal auction generalizes simply to multiple items.",
          "Training an auction network without enforcing incentive compatibility constraints, which yields untruthful, exploitable rules.",
          "Believing computational hardness precludes all good truthful mechanisms: approximations exist for many problems.",
        ],
        formulas: [
          "monotone allocation + threshold payments $\\Rightarrow$ DSIC",
          "combinatorial auctions, general valuations: $O(\\sqrt m)$ approximation (truthful)",
          "bundling threshold price maximizes $p\\cdot\\Pr[\\text{sum of values}\\geq p]$",
        ],
      },
      quiz: [
        mc("Basics", "In a Vickrey auction the winner pays", "the second-highest bid", ["her own bid", "nothing", "the average bid"], "So the price does not depend on her bid."),
        mc("Basics", "A mechanism is incentive compatible if", "reporting honestly is a best strategy for every participant", ["bids are public", "prices are fixed", "there is a reserve"], "No gain from misreporting."),
        mc("Key ideas", "In a second-price auction bidding one's true value is", "a dominant strategy", ["never optimal", "optimal only with a reserve", "optimal only for two bidders"], "Whatever the others bid."),
        mc("Key ideas", "The VCG payment of an agent equals", "the externality (harm) that agent imposes on the others", ["her bid", "zero", "the average value"], "Clarke pivot rule."),
        mc("Worked examples", "In the first-price auction with two uniform bidders the equilibrium bid is", "$v/2$", ["$v$", "$2v$", "$0$"], "Bidders shade by half."),
        mc("Worked examples", "Two bidders $U[0,1]$ with the optimal reserve $1/2$ yield expected revenue", "$5/12\\approx0.417$ (versus $1/3$)", ["$1/3$", "$1/2$", "$1$"], "A $25\\%$ gain."),
        mc("Worked examples", "In VCG for two items with bids $10,8,5$ each winner pays", "$5$", ["$10$ and $8$", "$0$", "$13$"], "The highest losing bid."),
        mc("Theory and proofs", "Revenue equivalence says that with i.i.d. values these auction formats give", "the same expected revenue", ["different revenue", "zero revenue", "infinite revenue"], "First-price, second-price, all-pay."),
        mc("Theory and proofs", "The optimal reserve price solves", "$\\varphi(r)=0$ (zero virtual value)", ["$r=0$", "$r=1$", "$F(r)=1$"], "For $U[0,1]$, $r=\\frac12$."),
        mc("Theory and proofs", "The Bulow-Klemperer theorem says that", "one extra bidder is worth more than the optimal reserve price", ["reserves are useless", "bidders do not matter", "VCG maximizes revenue"], "$0.5>0.417$ in the example.", true),
        mc("Common mistakes", "In the first-price auction truthful bidding", "is not optimal; bidders shade their bids", ["is dominant", "is required", "is optimal for all values"], "It would give zero utility."),
        mc("Common mistakes", "VCG maximizes", "social welfare, not revenue", ["seller revenue", "bidder payments", "the number of bids"], "Revenue can be very low."),
        mc("Common mistakes", "In the generalized second-price auction truthful bidding", "is not a dominant strategy", ["is dominant", "is impossible", "is required"], "But an equilibrium reproduces VCG outcomes.", true),
        mc("Quick reference", "Myerson-Satterthwaite says that bilateral trade cannot be", "efficient, truthful, individually rational and budget balanced at once", ["efficient", "truthful", "profitable"], "Information rents."),
        mc("Quick reference", "Winner determination in combinatorial auctions is", "$\\mathsf{NP}$-hard", ["linear time", "trivial", "undecidable"], "VCG needs it $n+1$ times."),
      ],
    },
    {
      id: "computational-social-choice-voting-rules-arrow-manipulation-complexity",
      subject: "Computer Science",
      stage: "Research",
      review: RESEARCH_NOTE,
      title: "Computational Social Choice: Voting Rules, Arrow, Manipulation and Complexity",
      keywords: ["voting rules plurality borda condorcet and instant runoff", "arrow impossibility theorem", "gibbard satterthwaite theorem and strategic voting", "condorcet paradox and majority cycles", "kemeny rule and computational complexity of winner determination", "complexity of manipulation and bribery in elections", "stable matching and the gale shapley algorithm", "fair division envy freeness and cut and choose", "participatory budgeting and proportional representation", "how should a group aggregate individual preferences", "why is there no perfect voting system", "arrows theorem", "cake cutting", "borda count", "ranked choice voting", "instant runoff voting", "voting systems"],
      intro: [
        "**Social choice theory** studies how to aggregate the preferences of many individuals into a collective decision: electing a representative, ranking candidates, choosing a policy, allocating resources fairly. **Computational social choice** adds the question of **algorithms and complexity**: how hard is it to compute the winner of a voting rule? How hard is it for a voter or coalition to **manipulate** the outcome by voting insincerely, or for an outside party to **bribe** or **control** an election? How can large groups (and artificial agents) make joint decisions with guarantees of fairness and proportionality?",
        "The classical part of the subject is a collection of **impossibility theorems**. There is no perfect voting rule: **Arrow's theorem** (1951) says that no ranking rule for three or more candidates satisfies a small set of natural fairness conditions simultaneously, and the **Gibbard-Satterthwaite theorem** says that every reasonable voting rule is **manipulable**: some voter can sometimes gain by lying about their preferences. Different rules (plurality, Borda, instant runoff, Condorcet-consistent methods) can pick **different winners** for the same ballots, so the choice of rule is a substantive decision.",
        "The computational part asks whether hardness can act as a barrier to manipulation (if manipulation is $\\mathsf{NP}$-hard, perhaps it is rarely feasible), characterizes which rules have polynomial-time winner determination (plurality, Borda, STV) and which are $\\mathsf{NP}$-hard (Kemeny, Dodgson), and extends to **matching markets** (stable matching), **fair division** (envy-free allocations, cake cutting), **committee elections** (proportional representation) and **participatory budgeting**, with applications from public decision-making to recommender systems, crowdsourcing, multi-agent systems and rank aggregation in search.",
      ],
      key: [
        "**Profile:** each of $n$ voters submits a strict ranking of $m$ candidates; a **voting rule** maps profiles to a winner (or ranking).",
        "**Plurality:** the candidate ranked first by most voters wins. **Borda:** a candidate gets $m-1$ points for first place, $m-2$ for second, ... ; highest total wins. **Instant runoff (IRV/STV):** repeatedly eliminate the candidate with the fewest first places, transferring votes.",
        "**Condorcet winner:** a candidate who beats every other in head-to-head majority votes; it need not exist (**Condorcet paradox**: majority preferences can be cyclic); **Condorcet-consistent** rules always elect it when it exists (Copeland, Kemeny, Schulze, minimax).",
        "**Kemeny rule:** choose the ranking that minimizes the total number of pairwise disagreements with the voters' rankings; computing it is $\\mathsf{NP}$-hard even for $4$ voters.",
        "**Arrow's theorem:** with $\\geq3$ candidates, no social welfare function (ranking rule) satisfies unanimity (Pareto), independence of irrelevant alternatives and non-dictatorship.",
        "**Gibbard-Satterthwaite:** every onto, non-dictatorial voting rule for $\\geq3$ candidates is manipulable by some voter in some profile.",
        "**Stable matching:** the **Gale-Shapley deferred acceptance** algorithm finds a matching with no blocking pair in $O(n^2)$ time; the proposing side gets its best stable partners and the other side its worst.",
        "**Fair division:** **envy-free** (no one prefers another's share), **proportional** (each gets at least $\\frac1n$ by own value), **equitable**; **cut-and-choose** is envy-free for two agents; envy-free divisible division always exists for any number of agents (Stromquist, Su); indivisible goods may need relaxations (EF1, maximin share).",
      ],
      theory: [
        "**No rule is perfect: what Arrow and Gibbard-Satterthwaite say.** Majority rule is attractive for two alternatives but with three the Condorcet paradox appears: voters ranking $A\\succ B\\succ C$, $B\\succ C\\succ A$ and $C\\succ A\\succ B$ produce $A$ beats $B$, $B$ beats $C$ and $C$ beats $A$, each by $2$ votes to $1$, a cycle. Arrow's theorem shows that this is not a defect of majority rule alone: any rule that always produces a consistent ranking while respecting unanimity and independence of irrelevant alternatives must be a dictatorship. The Gibbard-Satterthwaite theorem is the strategic counterpart: every non-dictatorial rule with three or more possible winners invites insincere voting (plurality voters desert hopeless candidates; Borda is manipulated by burying rivals). The consequences are not that voting is hopeless but that every rule makes trade-offs, so one chooses the rule by the properties that matter for the application.",
        "**Rules disagree, and each fails in a different way.** Plurality ignores everything except first choices and suffers from vote splitting; Borda uses full rankings but is sensitive to irrelevant candidates and to strategic burying; IRV is non-monotonic (ranking a candidate higher can make them lose); Condorcet methods respect pairwise majorities but can be complex and may not have a winner without a tie-breaking rule; approval and score voting are simple but need calibrated voters. The comparison is done by **axioms** (monotonicity, consistency, participation, Condorcet consistency, proportionality), by **distance and consensus** notions (a winner is the candidate closest to a consensus state), by **statistical** or **epistemic** models (the **maximum likelihood** view treats rankings as noisy views of a true ranking: Kemeny is the maximum likelihood estimator under the Mallows model) and by simulation under random preference models.",
        "**Complexity as a shield and its limits.** Many rules have polynomial winner determination (plurality, Borda, Copeland, STV), but some natural rules are hard: Kemeny and Dodgson winner determination are $\\mathsf{NP}$-hard (even $\\Theta^p_2$-complete), though practical solvers use integer programming and fixed-parameter algorithms for moderate sizes. **Manipulation** by a single voter is easy for most rules, but is $\\mathsf{NP}$-hard for coalitions under Borda and for single voters under STV (Bartholdi, Orlin); **bribery** and **control** (adding or deleting voters or candidates) can be hard. However hardness is a **worst-case** notion: for random elections, manipulation is often easy on average (frequently correct heuristics), and quantitative versions of Gibbard-Satterthwaite show that for rules with enough candidates almost every profile has a manipulation that can be found efficiently. So computational hardness gives only a weak barrier, and robust design needs other tools (restricted preferences, randomization, mechanisms with incentive guarantees).",
        "**Matching, fair division and proportionality.** In matching markets (students and schools, doctors and hospitals, kidney exchange) the goal is **stability**: no pair prefers each other to their assigned partners. Gale and Shapley's deferred acceptance always finds a stable matching and is **strategyproof for the proposing side**, a property used in residency matching and school choice. In **fair division** the basic questions concern existence and computation: envy-free cake cutting for $n\\geq3$ agents needs complex protocols (and, for many agents, unbounded or very large numbers of queries), indivisible goods may require relaxed fairness (**envy-free up to one good, EF1**, which is always achievable by the round-robin or envy-cycle algorithms), and **proportional representation** in multi-winner elections is analyzed by rules such as Chamberlin-Courant and the method of equal shares, which guarantee that groups of voters of size $\\frac kn$ get representation proportional to their size.",
      ],
      proofs: [
        "**One profile, several winners.** $100$ voters: $35$ rank $A\\succ B\\succ C$, $25$ rank $B\\succ C\\succ A$ and $40$ rank $C\\succ B\\succ A$. **Plurality**: first places $A=35$, $B=25$, $C=40$: **$C$** wins. **Borda** (2, 1, 0 points): $A=35\\cdot2=70$, $B=35\\cdot1+25\\cdot2+40\\cdot1=125$, $C=25\\cdot1+40\\cdot2=105$: **$B$** wins. **Instant runoff**: $B$ has the fewest first places ($25$) and is eliminated, his $25$ voters transfer to $C$, giving $C$ $65$ and $A$ $35$: **$C$** wins. **Head-to-head**: $B$ beats $A$ $65$ to $35$ and $B$ beats $C$ $60$ to $40$, so $B$ is the **Condorcet winner** (and the Kemeny ranking is $B\\succ C\\succ A$ with $110$ disagreements). Plurality and IRV elect $C$ although a majority prefers $B$ to $C$ ($60$ voters) and $B$ to $A$ ($65$ voters).",
        "**The Condorcet paradox, counted.** With three voters and three candidates, among the $6^3=216$ possible profiles, $12$ have a majority cycle: the probability is $\\frac{12}{216}=5.6\\%$. As the electorate grows under the **impartial culture** assumption (every ranking equally likely), simulation gives $8.3\\%$ for $11$ voters, $8.7\\%$ for $101$ and $8.7\\%$ for $1001$, approaching the limit $\\approx8.77\\%$: about one election in eleven would have no Condorcet winner with three candidates if preferences were random; with more candidates the probability rises quickly (it tends to $1$ as $m$ grows), although real electorates have more structure (single-peaked preferences guarantee a Condorcet winner).",
        "**A manipulation of Borda.** Suppose $A$ is the voter's favorite, $B$ second, $C$ third, and the sincere Borda totals from the others lead to a tie between $B$ and $A$, with $B$ winning the tie. The voter can **bury** $B$ by ranking him last: $A\\succ C\\succ B$ instead of $A\\succ B\\succ C$. This lowers $B$'s total by $1$ and raises $C$'s by $1$, so $A$ beats $B$ and wins, an outcome the voter prefers. The Gibbard-Satterthwaite theorem says that a manipulation of this kind exists for every reasonable rule; what changes between rules is how often and how hard it is to find.",
        "**Gale-Shapley on a small market.** Three men and three women. Men's preferences: $m_1$: $w_1\\succ w_2\\succ w_3$; $m_2$: $w_1\\succ w_3\\succ w_2$; $m_3$: $w_2\\succ w_1\\succ w_3$. Women: $w_1$: $m_2\\succ m_3\\succ m_1$; $w_2$: $m_1\\succ m_2\\succ m_3$; $w_3$: $m_1\\succ m_2\\succ m_3$. With men proposing: $m_1$ proposes to $w_1$ (tentatively accepted); $m_2$ proposes to $w_1$, who prefers $m_2$ and rejects $m_1$; $m_3$ proposes to $w_2$ (accepted); $m_1$ proposes to $w_2$, who prefers $m_1$ and rejects $m_3$; $m_3$ proposes to $w_1$, who keeps $m_2$ and rejects him; $m_3$ proposes to $w_3$ (accepted). The result is $\\{m_1w_2,\\ m_2w_1,\\ m_3w_3\\}$: no blocking pair exists, and it was found with at most $n^2=9$ proposals (here $6$).",
        "**Kemeny and the size of the search space.** The Kemeny ranking minimizes the sum over voters of the number of pairs ranked differently (the Kendall tau distance). For $m=3$ candidates there are $3!=6$ rankings to test; for $m=5$ there are $120$; for $m=10$ there are $3{,}628{,}800$, and in general $m!$, so exhaustive search is hopeless for large $m$ and $\\mathsf{NP}$-hardness explains why no polynomial algorithm is expected. In practice integer programming over pairwise-order variables with transitivity constraints (about $m^3$ constraints) solves instances with dozens of candidates, and $2$-approximation algorithms exist (picking the best voter ranking).",
        "**Cut-and-choose and EF1.** Two agents divide a cake: agent $1$ cuts it into two pieces she values equally ($50\\%$ each) and agent $2$ chooses the piece he prefers (worth at least $50\\%$ to him): neither envies the other. For indivisible goods, **round-robin** (agents pick in turn the item they like best) gives EF1: agent $i$ picks before $j$'s next pick in every round after the first, so $i$ values each of her picks at least as much as the item $j$ picks right after it; removing $j$'s first item eliminates any envy. Complete envy-freeness may be impossible (one good and two agents), but EF1 always holds.",
      ],
      example: [
        "**Elections and ballots.** Plurality is used in the UK and US federal elections, IRV in Australia and in some US cities, STV for multi-winner elections in Ireland and Malta, approval voting in some organizations; ranked-choice reforms are debated using exactly the axioms and examples of this guide.",
        "**Matching markets.** The National Resident Matching Program, school choice systems (New York City, Boston) and kidney exchanges use deferred acceptance or top-trading-cycles mechanisms designed with computational and incentive properties in mind (Roth and Shapley received the 2012 Nobel prize in economics for this work).",
        "**Rank aggregation and crowdsourcing.** Meta-search engines and recommender systems combine rankings from many sources using Kemeny-like or Borda-like rules; crowdsourcing platforms aggregate annotators' labels with maximum likelihood models of noisy rankings; participatory budgeting (Madrid, New York, Paris) uses approval ballots with the method of equal shares or greedy rules.",
      ],
      mistakes: [
        "Assuming plurality results reflect majority preferences: vote splitting can elect a candidate most voters rank low.",
        "Believing a Condorcet winner always exists, or that cyclic majorities are rare in all settings.",
        "Treating $\\mathsf{NP}$-hardness of manipulation as protection in practice: it is a worst-case statement and typical instances are often easy.",
        "Comparing voting rules by a single axiom: each rule satisfies some desirable properties and violates others.",
        "Forgetting strategic behavior: sincere-voting results do not predict outcomes when voters respond to the rule.",
      ],
      formulas: [
        "Borda score $=\\sum_{\\text{voters}}(m-\\text{rank})$; Condorcet winner beats all others pairwise",
        "Kemeny: $\\min_\\pi\\sum_v d_{\\text{KT}}(\\pi,\\pi_v)$ over $m!$ rankings",
        "Arrow: unanimity + IIA + universal domain $\\Rightarrow$ dictatorship ($m\\geq3$)",
        "Gale-Shapley: $O(n^2)$ proposals; proposer-optimal stable matching",
        "cycle probability (impartial culture, $m=3$, $n\\to\\infty$) $\\approx8.77\\%$",
      ],
      deep: {
        intro: [
          "**Multiwinner voting and proportionality.** Choosing a committee of $k$ candidates raises new axioms: **justified representation** (every group of $\\frac nk$ voters with a common approved candidate gets at least one representative), **proportional justified representation** and the **core**. The **method of equal shares** achieves proportionality in participatory budgeting with provable guarantees, and Chamberlin-Courant and Monroe rules are $\\mathsf{NP}$-hard to compute but have good approximation algorithms.",
          "**Restricted domains, voting in dynamic and large-scale settings.** If preferences are **single-peaked** (along a left-right axis) majority voting has a Condorcet winner (the median voter), strategyproof rules exist (the median rule), and many hard problems become polynomial; recognizing such structure is itself an algorithmic problem. **Liquid democracy**, **voting with uncertainty** (incomplete or probabilistic ballots), **iterative and online voting** and **learning voting rules from data** are active areas.",
          "**Fairness and AI.** Social choice axioms guide **AI alignment from human feedback** (aggregating preferences of different annotators: a Borda- or Bradley-Terry aggregation encodes a social choice rule), **multi-agent coordination** and **fair machine learning**; results show that RLHF reward aggregation is subject to Arrow-type impossibilities, so designers must choose which tradeoffs to accept. **Participatory and deliberative** approaches (sortition, citizens' assemblies) combine aggregation with deliberation.",
        ],
        key: [
          "**Justified representation, core:** committee proportionality; equal shares.",
          "**Single-peaked preferences:** median voter; easy and strategyproof.",
          "**Social choice for AI:** aggregating feedback faces Arrow-type limits.",
        ],
        example: [
          "**Median voter.** Voters with ideal points $2,3,5,8,9$ on a line: the median is $5$; any proposal other than $5$ loses to $5$ by $3$ votes to $2$ at least, and no voter can gain by misreporting under the median rule.",
          "**Justified representation.** In a $10$-seat council with $100$ voters, any group of $10$ voters that approves a common candidate must get at least one approved representative.",
          "**RLHF aggregation.** If three annotator groups have cyclic preferences over responses $A\\succ B$, $B\\succ C$, $C\\succ A$, no single reward model can reproduce all majority comparisons: the cycle must be resolved by an aggregation rule.",
        ],
        mistakes: [
          "Assuming single-peakedness holds without testing it on the data.",
          "Evaluating committee rules only by total satisfaction, ignoring minority representation.",
          "Treating aggregated annotator preferences as ground truth without noting the aggregation rule's properties.",
        ],
        formulas: [
          "median voter: single-peaked preferences $\\Rightarrow$ Condorcet winner exists",
          "justified representation: group size $\\geq n/k$ with a common candidate gets $\\geq1$ representative",
          "round-robin gives EF1 for additive valuations",
        ],
      },
      quiz: [
        mc("Basics", "A Condorcet winner is a candidate who", "beats every other candidate in a head-to-head majority vote", ["has most first places", "has the highest Borda score", "is chosen at random"], "It may not exist."),
        mc("Basics", "Arrow's theorem says that with at least three candidates", "no ranking rule satisfies unanimity, IIA and non-dictatorship together", ["majority voting always works", "plurality is perfect", "every rule is manipulable"], "Hence no perfect rule."),
        mc("Key ideas", "The Gibbard-Satterthwaite theorem says that every reasonable voting rule is", "manipulable by some voter in some profile", ["strategyproof", "dictatorial", "unfair to nobody"], "Insincere voting can pay."),
        mc("Key ideas", "The Kemeny rule is", "$\\mathsf{NP}$-hard to compute", ["linear time", "impossible", "equal to plurality"], "Even for $4$ voters."),
        mc("Worked examples", "In the $100$-voter profile plurality elects", "$C$ (while Borda and the Condorcet winner are $B$)", ["$A$", "$B$", "no one"], "$C$ has $40$ first places."),
        mc("Worked examples", "The probability of a majority cycle among three voters and three candidates is", "$12/216\\approx5.6\\%$", ["$0$", "$50\\%$", "$20\\%$"], "Grows to about $8.8\\%$ for large electorates."),
        mc("Worked examples", "In the Gale-Shapley example $m_1$ ends up matched to", "$w_2$", ["$w_1$", "$w_3$", "no one"], "$\\{m_1w_2,m_2w_1,m_3w_3\\}$.", true),
        mc("Theory and proofs", "Burying a rival in Borda means", "ranking the rival last to lower his total", ["ranking him first", "abstaining", "voting randomly"], "A standard manipulation."),
        mc("Theory and proofs", "NP-hardness of manipulation is a weak barrier because it is", "a worst-case notion; typical instances are often easy", ["average case", "proven for all rules", "irrelevant"], "Heuristics succeed."),
        mc("Theory and proofs", "Single-peaked preferences guarantee", "a Condorcet winner (the median voter's choice)", ["a cycle", "a dictator", "ties"], "And strategyproof median rules.", true),
        mc("Common mistakes", "Plurality can elect a candidate whom most voters", "rank low (vote splitting)", ["rank first", "rank second", "never vote for"], "As in the profile."),
        mc("Common mistakes", "A Condorcet winner always exists", "is false: majority cycles can occur", ["is true", "is true for three voters", "is proven"], "Condorcet paradox."),
        mc("Common mistakes", "Comparing voting rules by a single axiom", "ignores that each rule trades properties off", ["is complete", "is required", "identifies the best rule"], "Arrow-type trade-offs.", true),
        mc("Quick reference", "Round-robin picking gives allocations that are", "envy-free up to one good (EF1) for additive valuations", ["always envy-free", "random", "dictatorial"], "For indivisible goods."),
        mc("Quick reference", "Deferred acceptance is strategyproof for", "the proposing side", ["the receiving side", "nobody", "the market designer"], "Used in school and residency matching."),
      ],
    },
  );

  // ---- Price of anarchy: Pigou's cost curve; Braess's network. ----
  const pigou = (() => {
    const c = chart({ x: [0, 1.05], y: [0.6, 1.15], pad: { l: 50, r: 16, t: 24, b: 44 } });
    let inner = c.axes({ xlabel: "fraction of drivers on the congestible link", ylabel: "average cost", origin: false, xticks: [[0], [0.25], [0.5], [0.75], [1]], yticks: [[0.75], [1]] });
    inner += c.curve((x) => x * x - x + 1, "fg-a", { from: 0, to: 1, steps: 100 });
    inner += c.point(0.5, 0.75, "fg-dot", 5.5) + c.text(0.5, 0.67, "optimum: split 1/2, cost 3/4", label("fg-tc", "middle", 11));
    inner += c.point(1, 1, "fg-dot", 5.5) + c.text(1.04, 1.05, "equilibrium: everyone on link 1, cost 1", label("fg-tb", "end", 11));
    inner += c.text(0.12, 0.74, "delays: link 1 = x, link 2 = 1;  PoA = 1 / 0.75 = 4/3", label("fg-tm", "start", 11));
    return c.wrap(inner, "Chart of the average cost in Pigou's example as a function of the fraction of drivers on the congestible link: the cost is x squared minus x plus 1, minimum 0.75 at one half (the optimum) and 1 at fraction one (the equilibrium), so the price of anarchy is four thirds");
  })();
  const braess = (() => {
    const P = { s: [60, 105], a: [200, 40], b: [200, 170], t: [340, 105] };
    let inner = text(240, 14, "Braess's paradox: 4000 drivers", label("fg-ta", "middle", 13));
    const edge = (u, v, str, cls, dash) => {
      const [x1, y1] = P[u]; const [x2, y2] = P[v];
      const dx = x2 - x1; const dy = y2 - y1; const len = Math.hypot(dx, dy);
      return (dash ? line(x1 + (dx / len) * 18, y1 + (dy / len) * 18, x2 - (dx / len) * 18, y2 - (dy / len) * 18, cls, true) : arrow(x1 + (dx / len) * 18, y1 + (dy / len) * 18, x2 - (dx / len) * 20, y2 - (dy / len) * 20, cls)) + text((x1 + x2) / 2 + (u === "a" && v === "b" ? 16 : 0), (y1 + y2) / 2 + (u === "s" ? -8 : u === "a" && v === "t" ? -8 : 14), str, label("fg-t", "middle", 11));
    };
    inner += edge("s", "a", "x/100", "fg-ink") + edge("a", "t", "45", "fg-ink") + edge("s", "b", "45", "fg-ink") + edge("b", "t", "x/100", "fg-ink") + edge("a", "b", "0 (new)", "fg-b", true);
    Object.entries(P).forEach(([n, [x, y]]) => { inner += circle(x, y, 16, n === "s" || n === "t" ? "fg-fill-c" : "fg-fill-a") + text(x, y + 4, n, label("fg-t", "middle", 12)); });
    inner += text(400, 70, "before: 2000 + 2000", label("fg-ta", "middle", 11)) + text(400, 88, "each route 20 + 45", label("fg-t", "middle", 11)) + text(400, 108, "= 65 min", label("fg-ta", "middle", 13));
    inner += text(400, 140, "after: all 4000 via a→b", label("fg-tb", "middle", 11)) + text(400, 158, "40 + 0 + 40", label("fg-t", "middle", 11)) + text(400, 178, "= 80 min (+15)", label("fg-tb", "middle", 13));
    inner += text(240, 210, "deviating to s→a→t or s→b→t would take 85: 80 is an equilibrium", label("fg-tm", "middle", 11));
    return FG.svg(inner, "Braess's paradox: four thousand drivers travel from s to t; before adding the free link from a to b every route takes 65 minutes, after adding it everyone uses the path through a and b and the trip takes 80 minutes, which is an equilibrium because the alternatives take 85 minutes", { w: 480, h: 226 });
  })();
  FIGURES["price-of-anarchy-selfish-routing-braess-smoothness-potential-games"] = [
    { section: "Key ideas", caption: "Pigou's example: equilibrium costs 4/3 of the optimum.", svg: pigou },
    { section: "Worked examples", caption: "Braess's paradox: a free road raises everyone's trip from 65 to 80 minutes.", svg: braess },
  ];

  // ---- Auctions: revenue with and without a reserve; GSP versus VCG. ----
  const revenue = (() => {
    const c = chart({ x: [0, 4], y: [0, 0.75], pad: { l: 46, r: 16, t: 24, b: 56 } });
    const noRes = [0.333, 0.5, 0.6]; const res = [0.417, 0.531, 0.613];
    let inner = c.axes({ ylabel: "expected revenue", origin: false, yticks: [[0.2], [0.4], [0.6]] });
    noRes.forEach((v, i) => {
      inner += c.rect(i + 0.55, 0, i + 1.0, v, "fg-fill-a") + c.rect(i + 1.0, 0, i + 1.45, res[i], "fg-fill-c");
      inner += c.text(i + 0.78, v + 0.04, String(v), label("fg-t", "middle", 10)) + c.text(i + 1.23, res[i] + 0.04, String(res[i]), label("fg-t", "middle", 10));
      inner += FG.text(c.X(i + 1), c.h - 34, (i + 2) + " bidders", { cls: "fg-tm", size: 11, anchor: "middle" });
    });
    inner += c.text(0.1, 0.7, "blue: Vickrey, no reserve (n-1)/(n+1)", label("fg-ta", "start", 10)) + c.text(0.1, 0.64, "green: reserve 1/2", label("fg-tc", "start", 10));
    inner += FG.text(c.X(2), c.h - 12, "values uniform on [0,1]; one extra bidder beats the optimal reserve", { cls: "fg-tm", size: 10, anchor: "middle" });
    return c.wrap(inner, "Bar chart of the expected revenue of a second-price auction with uniform values: 0.333, 0.5 and 0.6 for two, three and four bidders without a reserve, and 0.417, 0.531 and 0.613 with the optimal reserve of one half; three bidders without a reserve earn more than two bidders with one");
  })();
  const gsp = (() => {
    const c = chart({ x: [0, 4], y: [0, 0.38], pad: { l: 50, r: 16, t: 24, b: 56 } });
    const vcg = [0.2, 0.05]; const gspv = [0.3, 0.05];
    let inner = c.axes({ ylabel: "payment per impression", origin: false, yticks: [[0.1], [0.2], [0.3]] });
    [0, 1].forEach((i) => {
      inner += c.rect(i * 1.6 + 0.6, 0, i * 1.6 + 1.2, vcg[i], "fg-fill-a") + c.rect(i * 1.6 + 1.2, 0, i * 1.6 + 1.8, gspv[i], "fg-fill-b");
      inner += c.text(i * 1.6 + 0.9, vcg[i] + 0.03, String(vcg[i]), label("fg-t", "middle", 11)) + c.text(i * 1.6 + 1.5, gspv[i] + 0.03, String(gspv[i]), label("fg-t", "middle", 11));
      inner += FG.text(c.X(i * 1.6 + 1.2), c.h - 34, "slot " + (i + 1) + " (bid " + [4, 3][i] + ")", { cls: "fg-tm", size: 11, anchor: "middle" });
    });
    inner += c.text(3.95, 0.36, "blue: VCG   orange: GSP", label("fg-tm", "end", 11));
    inner += FG.text(c.X(2), c.h - 12, "bids 4, 3, 1 per click; click rates 0.1 and 0.05", { cls: "fg-tc", size: 11, anchor: "middle" });
    return c.wrap(inner, "Bar chart of payments per impression in sponsored search with bids 4, 3 and 1 and click rates 0.1 and 0.05: the top slot pays 0.2 under VCG and 0.3 under the generalized second price auction, the second slot pays 0.05 under both");
  })();
  FIGURES["auction-and-mechanism-design-vickrey-vcg-myerson-revenue-sponsored-search"] = [
    { section: "Key ideas", caption: "Competition beats rule tuning: one more bidder outweighs the optimal reserve.", svg: revenue },
    { section: "Worked examples", caption: "GSP charges the top slot more than VCG in this example.", svg: gsp },
  ];

  // ---- Social choice: one profile, four rules; the Condorcet cycle. ----
  const rules = (() => {
    const rows = [["rule", "computation", "winner"], ["plurality", "A 35, B 25, C 40", "C"], ["Borda", "A 70, B 125, C 105", "B"], ["instant runoff", "B out (25); C 65 vs A 35", "C"], ["Condorcet", "B beats A 65-35, C 60-40", "B"], ["Kemeny", "B > C > A (110 disagreements)", "B"]];
    let inner = text(240, 14, "35 voters A>B>C   25 voters B>C>A   40 voters C>B>A", label("fg-ta", "middle", 12));
    rows.forEach((r, i) => {
      const y = 24 + i * 30;
      inner += rect(10, y, 460, 26, i === 0 ? "fg-fill-d" : r[2] === "B" ? "fg-fill-c" : "fg-fill-b", 4);
      r.forEach((v, j) => { inner += text([20, 130, 430][j], y + 18, v, label(i === 0 ? "fg-ta" : j === 2 ? "fg-tc" : "fg-t", j === 2 ? "middle" : "start", 11)); });
    });
    inner += text(240, 218, "four rules, two different winners; most voters prefer B to C", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A table of how rules rank one profile of 100 voters: plurality and instant runoff elect C, while Borda, the Condorcet criterion and Kemeny elect B", { w: 480, h: 230 });
  })();
  const cycle = (() => {
    const P = { A: [240, 40], B: [120, 160], C: [360, 160] };
    let inner = text(240, 14, "Condorcet cycle: 3 voters A>B>C, B>C>A, C>A>B", label("fg-ta", "middle", 12));
    const e = (u, v, str, dx, dy) => { const [x1, y1] = P[u]; const [x2, y2] = P[v]; const l = Math.hypot(x2 - x1, y2 - y1); return arrow(x1 + (x2 - x1) / l * 22, y1 + (y2 - y1) / l * 22, x2 - (x2 - x1) / l * 24, y2 - (y2 - y1) / l * 24, "fg-b") + text((x1 + x2) / 2 + dx, (y1 + y2) / 2 + dy, str, label("fg-t", "middle", 11)); };
    inner += e("A", "B", "A beats B 2:1", -52, -4) + e("B", "C", "B beats C 2:1", 0, 18) + e("C", "A", "C beats A 2:1", 52, -4);
    Object.entries(P).forEach(([n, [x, y]]) => { inner += circle(x, y, 20, "fg-fill-a") + text(x, y + 5, n, label("fg-t", "middle", 14)); });
    inner += text(240, 196, "3 voters, 3 candidates: 12 of 216 profiles cycle (5.6%)", label("fg-tc", "middle", 11));
    inner += text(240, 214, "many voters, random preferences: about 8.8% cycle", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A cycle of majority preferences: A beats B, B beats C and C beats A, each by two votes to one; with three voters and three candidates twelve of 216 profiles have such a cycle, about 5.6 percent, and about 8.8 percent for large random electorates", { w: 480, h: 226 });
  })();
  FIGURES["computational-social-choice-voting-rules-arrow-manipulation-complexity"] = [
    { section: "Key ideas", caption: "The same ballots, different winners under different rules.", svg: rules },
    { section: "Worked examples", caption: "The Condorcet paradox: majority preference can be cyclic.", svg: cycle },
  ];
})();
