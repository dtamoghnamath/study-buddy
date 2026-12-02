// Free-response questions for guides added after the first library (batch 68: computer science, research, algorithmic game theory and mechanism design).

(() => {
  Object.assign(FREE_RESPONSE, {
    "price-of-anarchy-selfish-routing-braess-smoothness-potential-games": [
      fr(
        "(a) For Pigou's example (delays $x$ and $1$, total flow $1$) compute the equilibrium, the optimum and the price of anarchy, and the toll that makes the equilibrium optimal. (b) For $\\ell_1(x)=x^2$ against a constant link of delay $1$, find the optimum and PoA. (c) State the bicriteria theorem. (d) Why does a potential function guarantee convergence of best-response dynamics?",
        "**(a)** At equilibrium all drivers use link $1$ (delay $\\leq1$): cost $1$. The optimum minimizes $x^2+(1-x)=x^2-x+1$ at $x=\\frac12$: cost $\\frac34$. $\\text{PoA}=\\frac43$. The marginal-cost toll $\\tau=x\\ell'(x)=\\frac12$ on link $1$ makes both links cost $1$ at the split $\\frac12,\\frac12$, so drivers split voluntarily.",
        "**(b)** The optimum minimizes $x^3+1-x$: $x=3^{-1/2}=0.577$ with cost $0.615$; the equilibrium cost is $1$; $\\text{PoA}=1.63$.",
        "**(c)** The cost of a selfish-routing equilibrium with demand $r$ is at most the cost of an optimal flow with demand $2r$ (equivalently, doubling the capacity makes equilibrium at least as good as the optimum of the original network).",
        "**(d)** In a congestion game a player's improvement lowers the Rosenthal potential by exactly the decrease in that player's own cost, so the potential strictly decreases with every improving move; it takes finitely many values, so the dynamics cannot cycle and ends in a pure Nash equilibrium.",
      ),
      fr(
        "(a) In the Braess network with $4000$ drivers (edges $s\\to a$ and $b\\to t$ with delay $x/100$, edges $a\\to t$ and $s\\to b$ with delay $45$), compute the equilibrium time without and with a free link $a\\to b$. (b) Why is $80$ an equilibrium? (c) Show the smoothness inequality $y(z+1)\\leq\\frac53y^2+\\frac13z^2$ at $(y,z)=(1,2)$ and $(2,1)$ and the resulting PoA. (d) What is the price of stability?",
        "**(a)** Without the link: $2000$ drivers per route, time $\\frac{2000}{100}+45=65$ minutes. With it everyone takes $s\\to a\\to b\\to t$: $40+0+40=80$ minutes.",
        "**(b)** A driver switching to $s\\to a\\to t$ takes $\\frac{4000}{100}+45=85$ minutes (and $s\\to b\\to t$ also $85$), more than $80$, so no one gains by deviating even though everyone would be better off at $65$.",
        "**(c)** $(1,2)$: $1\\cdot3=3\\leq\\frac53+\\frac43=3$ (equality). $(2,1)$: $2\\cdot2=4\\leq\\frac{20}3+\\frac13=7$. So affine congestion games are $(\\frac53,\\frac13)$-smooth and $\\text{PoA}\\leq\\frac{5/3}{1-1/3}=\\frac52$.",
        "**(d)** The price of stability is the ratio of the cost of the **best** equilibrium to the optimum (at most $H_n\\approx\\ln n$ in cost-sharing network design games, whose PoA is $n$); it measures how bad the best stable outcome can be.",
      ),
    ],
    "auction-and-mechanism-design-vickrey-vcg-myerson-revenue-sponsored-search": [
      fr(
        "(a) In a second-price auction a bidder has value $7$ and the highest rival bid is $5$. Compare bidding $7$, $4$ and $9$. (b) Two bidders with uniform values: why is $b=v/2$ an equilibrium of the first-price auction and what is the expected revenue? (c) Optimal reserve for $U[0,1]$ values. (d) State the Bulow-Klemperer theorem with numbers.",
        "**(a)** Bidding $7$: win at price $5$, utility $2$. Bidding $4$: lose, utility $0$. Bidding $9$: win at price $5$, utility $2$. Truth is never worse, and the price does not depend on the bid.",
        "**(b)** If the rival bids $v'/2$, a bid $b\\leq\\frac12$ wins with probability $2b$, giving utility $(v-b)2b$, maximized at $b=\\frac v2$. The winner pays half her value, so the expected revenue is $\\frac12\\mathbb E[\\max(v_1,v_2)]=\\frac12\\cdot\\frac23=\\frac13$, equal to the second-price revenue (revenue equivalence).",
        "**(c)** The virtual value is $\\varphi(v)=v-\\frac{1-v}{1}=2v-1$, zero at $r=\\frac12$; a second-price auction with this reserve maximizes revenue.",
        "**(d)** An auction with $n+1$ bidders and no reserve earns more than the optimal auction with $n$ bidders: three bidders without a reserve earn $0.5$ against $0.417$ for two bidders with the optimal reserve.",
      ),
      fr(
        "(a) VCG: two identical items, bids $12$, $9$, $6$, $4$ (unit demand). Allocation and payments. (b) Sponsored search with bids $5$, $4$, $2$ per click and click rates $0.2$ and $0.1$: payments per impression under GSP and VCG. (c) Explain the revelation principle. (d) Why does VCG struggle in combinatorial auctions?",
        "**(a)** The two highest bidders ($12$ and $9$) win. Each pays the externality: the highest losing bid $6$. Revenue $12$, efficient allocation, truthful bidding dominant.",
        "**(b)** GSP: slot $1$ pays $4\\cdot0.2=0.8$, slot $2$ pays $2\\cdot0.1=0.2$. VCG: slot $1$ pays $(0.2-0.1)\\cdot4+(0.1-0)\\cdot2=0.6$; slot $2$ pays $0.1\\cdot2=0.2$. GSP charges the top slot more ($0.8$ versus $0.6$) and is not truthful.",
        "**(c)** Any outcome achievable at an equilibrium of some mechanism can be achieved by a direct truthful mechanism where agents report their types and the mechanism simulates their equilibrium play; so the search for good mechanisms can be limited to truthful direct ones.",
        "**(d)** Efficient allocation (winner determination) is $\\mathsf{NP}$-hard and VCG needs it $n+1$ times; VCG revenue can be very low, and it is vulnerable to collusion and false-name bids.",
      ),
    ],
    "computational-social-choice-voting-rules-arrow-manipulation-complexity": [
      fr(
        "$60$ voters rank $A\\succ B\\succ C$, $50$ rank $B\\succ C\\succ A$, $45$ rank $C\\succ B\\succ A$. (a) Plurality winner. (b) Borda winner. (c) Instant-runoff winner. (d) Is there a Condorcet winner?",
        "**(a)** First places: $A=60$, $B=50$, $C=45$: **$A$** wins.",
        "**(b)** Borda (2, 1, 0): $A=120$, $B=60\\cdot1+50\\cdot2+45\\cdot1=205$, $C=50\\cdot1+45\\cdot2=140$: **$B$** wins.",
        "**(c)** $C$ has the fewest first places ($45$) and is eliminated; his voters transfer to $B$: $B=95$, $A=60$: **$B$** wins.",
        "**(d)** $B$ beats $A$ ($95$ to $60$) and $B$ beats $C$ ($60+50=110$ to $45$): **$B$ is the Condorcet winner**; plurality elected $A$ although $95$ of $155$ voters prefer $B$ to $A$.",
      ),
      fr(
        "(a) Show the Condorcet paradox with three voters. (b) State Arrow's theorem and Gibbard-Satterthwaite in one sentence each. (c) Run deferred acceptance for $m_1:w_1\\succ w_2$, $m_2:w_1\\succ w_2$, $w_1:m_2\\succ m_1$, $w_2:m_1\\succ m_2$. (d) Why is $\\mathsf{NP}$-hardness of manipulation not a safe barrier?",
        "**(a)** Voters $A\\succ B\\succ C$, $B\\succ C\\succ A$, $C\\succ A\\succ B$: $A$ beats $B$, $B$ beats $C$ and $C$ beats $A$, each $2$ to $1$: majority preference is cyclic and there is no Condorcet winner.",
        "**(b)** Arrow: with at least three candidates no ranking rule satisfies unanimity, independence of irrelevant alternatives and non-dictatorship. Gibbard-Satterthwaite: every onto, non-dictatorial voting rule for at least three candidates can be manipulated by some voter in some profile.",
        "**(c)** $m_1$ and $m_2$ both propose to $w_1$; she keeps $m_2$ and rejects $m_1$; $m_1$ proposes to $w_2$, who accepts. The matching is $\\{m_2w_1,m_1w_2\\}$ and is stable (no blocking pair).",
        "**(d)** Hardness is a worst-case property; typical elections are often easy to manipulate with heuristics, and quantitative versions of the theorem show manipulations exist and can be found efficiently for most profiles of rules with many candidates.",
      ),
    ],
  });
})();
