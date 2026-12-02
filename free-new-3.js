// Free-response questions for guides added after the first library (batch 3).

Object.assign(FREE_RESPONSE, {
  "graph-search-bfs-dfs": [
    fr(
      "Prove that breadth-first search computes, for every vertex reachable from the start $s$, the length of a shortest path (fewest edges) from $s$.",
      "Let $d(v)$ be the true shortest-path distance and $\\text{dist}(v)$ the value BFS assigns. First, $\\text{dist}(v)\\ge d(v)$: BFS assigns $\\text{dist}(v)=\\text{dist}(u)+1$ when it discovers $v$ from $u$, so $\\text{dist}(v)$ is the length of an actual path from $s$ to $v$ and cannot be shorter than the shortest one.",
      "Second, $\\text{dist}(v)\\le d(v)$, by induction on $d(v)$. If $d(v)=0$, then $v=s$. If $d(v)=k+1$, take a shortest path and let $u$ be the vertex before $v$ on it, so $d(u)=k$. By induction $\\text{dist}(u)=k$. When $u$ is dequeued, $v$ is either already discovered, with a value no greater than $k+1$ because queue order gives nondecreasing distances, or it is discovered now with $\\text{dist}(v)=k+1$.",
      "Hence $\\text{dist}(v)=d(v)$ for every reachable vertex. The key fact is that BFS removes vertices from the queue in nondecreasing order of distance.",
    ),
    fr(
      "Explain why BFS takes $O(V+E)$ time with an adjacency list but $O(V^2)$ time with an adjacency matrix. For which graphs does the difference matter most?",
      "With an adjacency list, each vertex is enqueued once and, when it is dequeued, we scan its list of neighbors. Over the whole search, each edge appears in two lists (undirected), so the total scanning work is $O(E)$ and the vertex work is $O(V)$, giving $O(V+E)$.",
      "With an adjacency matrix, finding the neighbors of a vertex means scanning an entire row of $V$ entries, even if it has few neighbors. Doing this for all $V$ vertices costs $V\\cdot V=O(V^2)$.",
      "The difference matters most for **sparse** graphs, where $E$ is about proportional to $V$: lists give roughly $O(V)$ while the matrix stays $O(V^2)$. For **dense** graphs, $E\\approx V^2$, both are $O(V^2)$, and a matrix gives constant-time edge lookups.",
    ),
  ],
  "dynamic-programming": [
    fr(
      "For coins $\\{1,3,4\\}$ build the table of the minimum number of coins for every amount from $0$ to $6$, show the recurrence you use, and explain why greedy fails for amount $6$.",
      "The recurrence is $\\text{best}(0)=0$ and $\\text{best}(a)=1+\\min\\{\\text{best}(a-c):c\\in\\{1,3,4\\},\\ c\\le a\\}$.",
      "Filling in: $\\text{best}(1)=1+\\text{best}(0)=1$; $\\text{best}(2)=1+\\text{best}(1)=2$; $\\text{best}(3)=\\min(1+\\text{best}(2),1+\\text{best}(0))=1$; $\\text{best}(4)=\\min(1+\\text{best}(3),1+\\text{best}(1),1+\\text{best}(0))=1$; $\\text{best}(5)=\\min(1+\\text{best}(4),1+\\text{best}(2),1+\\text{best}(1))=2$; $\\text{best}(6)=\\min(1+\\text{best}(5),1+\\text{best}(3),1+\\text{best}(2))=\\min(3,2,3)=2$.",
      "So the table is $0,1,2,1,1,2,2$ for amounts $0$ to $6$. Greedy takes the largest coin first, $4$, leaving $2=1+1$, for $3$ coins in all, but $3+3$ uses only $2$. Greedy commits to a coin without checking what remains; DP tries every first coin.",
    ),
    fr(
      "Prove that the number of paths from the top-left to the bottom-right corner of an $m\\times n$ grid of steps (moving only right or down, $m$ steps down and $n$ steps right) is $\\binom{m+n}{m}$, using the dynamic-programming recurrence.",
      "Let $P(i,j)$ be the number of paths to the point $i$ steps down and $j$ steps right. Any path to $(i,j)$ with $i,j\\ge1$ arrives either from above $(i-1,j)$ or from the left $(i,j-1)$, so $P(i,j)=P(i-1,j)+P(i,j-1)$.",
      "On the edges there is exactly one path, so $P(i,0)=P(0,j)=1$.",
      "The binomial coefficients $B(i,j)=\\binom{i+j}{i}$ satisfy the same relations: $B(i,0)=B(0,j)=1$ and Pascal's rule gives $\\binom{i+j}{i}=\\binom{i+j-1}{i-1}+\\binom{i+j-1}{i}$. Since both sequences have the same initial values and recurrence, they agree everywhere by induction, so $P(m,n)=\\binom{m+n}{m}$. (Equivalently, a path is a choice of which $m$ of the $m+n$ steps go down.)",
    ),
  ],
  "finite-automata": [
    fr(
      "Use the pumping lemma to prove that the language $L$ of strings over $\\{a,b\\}$ with equally many $a$s and $b$s is not regular.",
      "Suppose $L$ is regular with pumping length $p$. Consider $s=a^pb^p\\in L$, which has length at least $p$.",
      "By the lemma, $s=xyz$ with $|xy|\\le p$ and $|y|\\ge1$. Since the first $p$ symbols are all $a$s, $y$ consists only of $a$s, say $y=a^k$ with $k\\ge1$.",
      "Pumping up with $i=2$ gives $xy^2z=a^{p+k}b^p$, which has more $a$s than $b$s, so it is not in $L$. This contradicts the pumping lemma, so $L$ is not regular.",
    ),
    fr(
      "Design a DFA over $\\{0,1\\}$ that accepts exactly the strings with no two consecutive $1$s. Give its states and transitions, and explain why each state is needed.",
      "Use three states: $A$ (start; the last symbol was not a $1$, or no symbols yet), $B$ (the last symbol was a $1$ and no violation has occurred), and $D$ (a dead state, after two consecutive $1$s). Accepting states are $A$ and $B$.",
      "Transitions: from $A$, reading $0$ stays in $A$ and reading $1$ goes to $B$. From $B$, reading $0$ goes to $A$ and reading $1$ goes to $D$. From $D$, every symbol stays in $D$.",
      "Each state remembers the one thing that matters: whether the last symbol was a $1$ ($A$ versus $B$) and whether a violation has already happened ($D$). Once in $D$, no continuation can fix the string, so it must be rejecting forever. Examples: $0101\\to A,B,A,B$ accepted; $0110\\to A,B,D,D$ rejected.",
    ),
  ],
  "t-tests": [
    fr(
      "Derive the formula for the $95\\%$ confidence interval for a mean, $\\bar x\\pm t^*\\frac s{\\sqrt n}$, from the fact that $T=\\frac{\\bar x-\\mu}{s/\\sqrt n}$ has a $t$ distribution with $n-1$ degrees of freedom.",
      "Let $t^*$ be the number such that $P(-t^*\\le T\\le t^*)=0.95$ for the $t$ distribution with $n-1$ degrees of freedom (for $4$ d.f., $t^*=2.776$).",
      "Then $P\\left(-t^*\\le\\frac{\\bar x-\\mu}{s/\\sqrt n}\\le t^*\\right)=0.95$. Multiply through by $\\frac s{\\sqrt n}>0$: $-t^*\\frac s{\\sqrt n}\\le\\bar x-\\mu\\le t^*\\frac s{\\sqrt n}$.",
      "Rearranging for $\\mu$ gives $\\bar x-t^*\\frac s{\\sqrt n}\\le\\mu\\le\\bar x+t^*\\frac s{\\sqrt n}$. The random interval $\\bar x\\pm t^*\\frac s{\\sqrt n}$ therefore contains the fixed unknown $\\mu$ with probability $0.95$, which is the definition of a $95\\%$ confidence interval.",
    ),
    fr(
      "Five patients have blood pressure before and after a treatment: before $80,92,75,88,95$ and after $85,96,79,90,99$. Carry out a paired $t$-test, and then explain why an independent two-sample test on the same numbers reaches a different conclusion.",
      "The differences (after minus before) are $5,4,4,2,4$, with mean $3.8$ and squared deviations $1.44,0.04,0.04,3.24,0.04$, summing to $4.8$. So $s^2=\\frac{4.8}4=1.2$, $s=1.095$, and the standard error is $\\frac{1.095}{\\sqrt5}=0.490$. Then $t=\\frac{3.8}{0.490}=7.76$ with $4$ d.f., giving $p\\approx0.0015$: strong evidence of a change.",
      "For an independent test, the groups have means $86$ and $89.8$ with standard deviations about $8.3$ and $8.1$. The standard error of the difference is $\\sqrt{\\frac{69.5}5+\\frac{65.7}5}\\approx5.2$, so $t\\approx\\frac{3.8}{5.2}=0.73$, which is not significant.",
      "The paired test works with the differences, which are very consistent ($2$ to $5$), because it removes the large differences between patients. The independent test treats those differences between patients as noise, hiding the small, consistent treatment effect. Pairing greatly increases power when the pairs are strongly correlated.",
    ),
  ],
  "consumer-choice": [
    fr(
      "A consumer has the utility function $U=x^{0.3}y^{0.7}$, income $\\$200$, and faces prices $p_x=\\$4$ and $p_y=\\$5$. Find the optimal bundle by setting $MRS=\\frac{p_x}{p_y}$, and check your answer against the budget.",
      "$MU_x=0.3x^{-0.7}y^{0.7}$ and $MU_y=0.7x^{0.3}y^{-0.3}$, so $MRS=\\frac{MU_x}{MU_y}=\\frac{0.3\\,y}{0.7\\,x}$.",
      "Set it equal to the price ratio $\\frac45$: $\\frac{0.3y}{0.7x}=\\frac45$, so $y=\\frac{0.7\\cdot4}{0.3\\cdot5}x=\\frac{2.8}{1.5}x\\approx1.867x$.",
      "Substitute into the budget $4x+5y=200$: $4x+5(1.867x)=13.33x=200$, so $x=15$ and $y=28$. Check: $4(15)+5(28)=60+140=200$ ✓. This matches the Cobb-Douglas shares: $0.3\\cdot200/4=15$ and $0.7\\cdot200/5=28$.",
    ),
    fr(
      "At a certain bundle a consumer's marginal rate of substitution is $MRS=4$ (she would give up $4$ units of $y$ for one more unit of $x$), but the market price ratio is $\\frac{p_x}{p_y}=2$. Explain what she should do and why this leads, eventually, to $MRS=\\frac{p_x}{p_y}$.",
      "The $MRS$ is her personal exchange rate: she values one unit of $x$ as much as $4$ units of $y$. The market, however, only asks her to give up $2$ units of $y$ to get a unit of $x$.",
      "She gains by trading: giving up $2$ units of $y$ to buy one more $x$ leaves her with something she values at $4$ units of $y$, a net gain equivalent to $2$ units. So she should buy more $x$ and less $y$.",
      "As she consumes more $x$, its marginal utility falls and that of $y$ rises (diminishing marginal utility), so her $MRS=\\frac{MU_x}{MU_y}$ falls. She keeps trading until it drops to $2$, at which point there is no further gain, which is the tangency condition.",
    ),
  ],
  "civil-war-reconstruction": [
    fr(
      "Some people argue that the Civil War was fought over \"states' rights\" rather than slavery. Write a short evidence-based response that evaluates this claim.",
      "A strong answer takes a position: slavery was the central cause, and states' rights were mostly an argument used to defend it. It then supports this with specific evidence rather than assertion.",
      "Evidence: the secession declarations of states such as Mississippi and Texas named the defense of slavery as the reason for leaving. Alexander Stephens, the Confederate vice president, said in $1861$ that the new government rested on the premise that Black people were not equal to whites. Before the war, Southern leaders demanded stronger federal enforcement of slavery (the Fugitive Slave Act of $1850$), which is the opposite of a consistent states' rights position.",
      "It should also address the counterargument: Southerners did talk about states' rights and the Union's power over them, and not every soldier fought to defend slavery. But the specific right in dispute was the right to hold and expand slavery. A balanced answer separates the motives of individual soldiers from the causes for which the Confederacy was founded.",
    ),
    fr(
      "Explain why Reconstruction ended in $1877$ and describe two of its consequences for Black Americans over the following decades.",
      "Several things weakened Reconstruction. White paramilitary groups such as the Ku Klux Klan used violence to suppress Black voting and Republican governments in the South. Northern voters grew tired of the effort and were preoccupied with economic problems, especially after the Panic of $1873$. Court decisions limited the reach of the $14$th and $15$th Amendments.",
      "The disputed presidential election of $1876$ was settled by the Compromise of $1877$: Rutherford B. Hayes became president and agreed to withdraw the remaining federal troops from the South. That left Southern Black citizens without federal protection.",
      "Consequences: Southern states used poll taxes, literacy tests and violence to take away most Black voting rights by the $1890$s, and they built the segregation system known as Jim Crow, backed by *Plessy v. Ferguson* ($1896$). Many Black farmers were also trapped in sharecropping and debt. Federal protection of these rights did not return until the civil rights movement and laws of the $1950$s and $1960$s.",
    ),
  ],
});
