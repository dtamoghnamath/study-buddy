// Free-response questions for guides added after the first library (batch 64: computer science, research, quantum and theoretical computer science).

(() => {
  Object.assign(FREE_RESPONSE, {
    "quantum-algorithms-grover-shor-period-finding-bqp": [
      fr(
        "(a) For $N=16$ the Grover success probabilities after $0,1,2,3,4$ iterations are $0.0625$, $0.473$, $0.908$, $0.961$, $0.582$. What is the best number of iterations and what does the formula give? (b) Compare queries for $N=10^6$ classically and with Grover. (c) What does measuring the Bell state $\\frac1{\\sqrt2}(|00\\rangle+|11\\rangle)$ give? (d) Why can't a quantum computer simply \"try all answers at once\"?",
        "**(a)** Three iterations: $\\lfloor\\frac\\pi4\\sqrt{16}\\rfloor=\\lfloor3.14\\rfloor=3$, with success probability $0.961$; the fourth iteration overshoots and lowers it to $0.582$.",
        "**(b)** Classically about $\\frac N2=500{,}000$ queries on average; Grover needs about $\\frac\\pi4\\sqrt{10^6}\\approx785$.",
        "**(c)** $00$ or $11$ with probability $\\frac12$ each, never $01$ or $10$: perfectly correlated random bits (entanglement).",
        "**(d)** A superposition holds amplitudes for all inputs, but a measurement returns only one outcome, with probability given by the squared amplitude. To learn something useful the algorithm must use interference to cancel the amplitudes of wrong answers and amplify the right one, which is possible only for problems with suitable structure.",
      ),
      fr(
        "(a) Run the period-finding post-processing for $N=21$ with $a=2$, then with $a=5$. (b) Estimate Shor's gate count for a $1024$-bit modulus using $n^3$. (c) How many gates does the QFT on $20$ qubits need compared with the classical FFT on $2^{20}$ points? (d) Why is $\\mathsf{NP}\\subseteq\\mathsf{BQP}$ not expected?",
        "**(a)** For $a=2$: $2^x\\bmod21=2,4,8,16,11,1$, period $r=6$; $2^3=8$, and $\\gcd(8-1,21)=7$, $\\gcd(8+1,21)=3$: the factors are $7$ and $3$. For $a=5$: $5^x\\bmod21=5,4,20,16,17,1$, also $r=6$, but $5^3\\equiv20\\equiv-1\\pmod{21}$, so $\\gcd(5^3\\pm1,21)$ gives only trivial factors: this choice of $a$ fails and the algorithm picks another.",
        "**(b)** $n^3=1024^3\\approx1.07\\times10^9$ gates (logical, before error-correction overhead).",
        "**(c)** The QFT needs $O(n^2)=400$ gates, whereas the classical FFT needs $O(n2^n)=20\\cdot2^{20}\\approx2.1\\times10^7$ operations.",
        "**(d)** The $\\Omega(\\sqrt N)$ query lower bound for unstructured search shows that, relative to an oracle, quantum computers cannot solve $\\mathsf{NP}$-complete search problems in polynomial time; Shor's speedup uses special algebraic structure (periodicity) that general $\\mathsf{NP}$ problems lack.",
      ),
    ],
    "fine-grained-complexity-seth-3sum-apsp-orthogonal-vectors": [
      fr(
        "(a) List the zero-sum triples of $[-9,-3,-1,2,4,5,7]$ and say how the two-pointer algorithm finds them. (b) Find the orthogonal pairs between $A=\\{101,011\\}$ and $B=\\{010,110\\}$. (c) How many cells does edit distance need for two strings of length $10^6$, and for $k=1000$ errors with a banded algorithm? (d) Floyd-Warshall on $1000$ vertices?",
        "**(a)** $(-9,2,7)$, $(-9,4,5)$ and $(-3,-1,4)$. After sorting, for each $a_i$ two pointers $l=i+1$, $r=n$ move inward: if the sum is negative increase $l$, if positive decrease $r$, and record a hit at zero; each $i$ takes $O(n)$.",
        "**(b)** $101\\cdot010=0$ is orthogonal; $101\\cdot110=1$, $011\\cdot010=1$ and $011\\cdot110=1$ are not. The only orthogonal pair is $(101,010)$.",
        "**(c)** The full dynamic program has $10^{12}$ cells; a band of width $k=1000$ needs about $nk=10^9$ cells but works only when the number of edits is at most $k$.",
        "**(d)** About $n^3=10^9$ operations; the APSP hypothesis says that no $O(n^{3-\\varepsilon})$ algorithm exists.",
      ),
      fr(
        "(a) Describe the reduction from CNF-SAT with $n=60$ variables to OV and give the sizes. (b) Show that an $N^{1.9}$ algorithm for OV would refute SETH. (c) Why is a conditional lower bound not a proof? (d) Why must a fine-grained reduction avoid polynomial blow-up?",
        "**(a)** Split the $60$ variables into two halves of $30$. Each of the $2^{30}\\approx10^9$ assignments $\\alpha$ of the first half gives a vector $u_\\alpha$ with $u_\\alpha[j]=0$ iff $\\alpha$ satisfies clause $j$ (similarly $v_\\beta$ for the second half). The formula is satisfiable iff some pair has $u_\\alpha\\cdot v_\\beta=0$. So $N=2^{30}$ vectors per side of dimension $m$ (the number of clauses), and $N^2=2^{60}$ pairs.",
        "**(b)** An algorithm running in $N^{1.9}\\text{poly}(m)$ decides satisfiability in $(2^{n/2})^{1.9}\\text{poly}=2^{0.95n}\\text{poly}$, i.e. $2^{(1-\\varepsilon)n}$ with $\\varepsilon=0.05$, which is faster than SETH allows.",
        "**(c)** It holds only if the hypothesis (SETH, 3SUM or APSP) is true; the hypotheses are believed because of decades of failed attempts, but they are unproved.",
        "**(d)** If the reduction made the instance polynomially larger (size $n^2$ from size $n$), then an $n^{1.9}$ algorithm for the target problem would take $n^{3.8}$ on the source, giving no contradiction; fine-grained reductions may lose only $n^{o(1)}$ factors so that exponents transfer.",
      ),
    ],
    "property-testing-sublinear-algorithms-linearity-sortedness-graphs": [
      fr(
        "(a) How many BLR queries give $99\\%$ confidence against $0.05$-far functions (using rejection probability $\\geq\\varepsilon$)? (b) For $n=2^{20}$ and $\\varepsilon=0.05$ how many queries does the sortedness tester use? (c) A bipartiteness tester samples $8$ vertices of $G(n,\\frac12)$: what is the acceptance probability? (d) How many samples test uniformity of a die with $10^4$ faces up to $\\varepsilon=0.1$?",
        "**(a)** $k=\\lceil\\ln100/0.05\\rceil=93$ repetitions of $3$ queries: $279$ queries, independent of the table size.",
        "**(b)** $93$ random indices times $\\log_2n=20$ queries per binary search: about $1860$ queries instead of $10^6$.",
        "**(c)** About $0.009$ in simulation (a random graph is far from bipartite), so it is rejected with probability $99.1\\%$; a bipartite graph is always accepted.",
        "**(d)** About $\\frac{\\sqrt n}{\\varepsilon^2}=\\frac{100}{0.01}=10^4$ samples.",
      ),
      fr(
        "(a) Define $\\varepsilon$-far and explain the gap in a tester's guarantee. (b) Prove that BLR rejects with probability at least the distance to linearity. (c) Why do the indices where binary search succeeds form an increasing sequence? (d) Describe the idea of a lower bound via Yao's principle.",
        "**(a)** An object is $\\varepsilon$-far from a property if more than an $\\varepsilon$ fraction of its entries must change to satisfy it. A tester must accept objects with the property and reject $\\varepsilon$-far ones (each with probability $\\geq\\frac23$); objects in between may be accepted or rejected.",
        "**(b)** With $F=(-1)^f$, $\\Pr[\\text{accept}]=\\frac12+\\frac12\\sum_S\\hat F(S)^3\\leq\\frac12+\\frac12\\max_S\\hat F(S)\\sum_S\\hat F(S)^2=\\frac12+\\frac12\\max_S\\hat F(S)$ (Parseval), and $\\max_S\\hat F(S)=1-2\\,\\text{dist}(f,\\text{linear})$. Hence $\\Pr[\\text{accept}]\\leq1-\\text{dist}$, i.e. rejection probability $\\geq\\text{dist}(f,\\text{linear})$.",
        "**(c)** If binary search succeeds for both $i<j$, the two searches follow the same path until the midpoint separates them, and at the split point $a_i<a_{\\text{mid}}<a_j$ or equal, so $a_i<a_j$; hence the successful indices are increasing, and the others must number at least $\\varepsilon n$ when the array is $\\varepsilon$-far from sorted.",
        "**(d)** Build a distribution over objects with the property and a distribution over $\\varepsilon$-far objects whose answers on any few queried positions look identical; then no tester with that many queries can distinguish them, proving the lower bound.",
      ),
    ],
    "pseudorandomness-prgs-derandomization-expanders-extractors": [
      fr(
        "(a) Verify pairwise independence of $h(x)=ax+b\\bmod11$ at $(x,y)=(3,8)$ and give the seed length. (b) Pairwise independent indicators with $q=\\frac12$, $n=10^4$: bound $\\Pr[|X-5000|\\geq500]$. (c) With $n=100$ random bits per sample, $t=50$ steps on a $16$-regular expander: how many random bits does the walk use compared with independent samples? (d) Extract from $n=2000$ bits with min-entropy $1000$ at $\\varepsilon=2^{-64}$.",
        "**(a)** The map $(a,b)\\mapsto(3a+b,8a+b)\\bmod11$ is a bijection of $\\mathbb Z_{11}^2$ (determinant $3-8\\neq0$), so each of the $121$ output pairs occurs once: $(h(3),h(8))$ is uniform. The seed is $2\\log_211\\approx6.9$ bits.",
        "**(b)** $\\text{Var}(X)=nq(1-q)=2500$ exactly as for independent variables, so Chebyshev gives $\\Pr[|X-5000|\\geq500]\\leq\\frac{2500}{500^2}=0.01$.",
        "**(c)** The walk needs $n+t\\log_216=100+50\\cdot4=300$ bits; independent samples would need $100\\cdot51=5100$ bits.",
        "**(d)** $m=k-2\\log\\frac1\\varepsilon=1000-128=872$ nearly uniform bits.",
      ),
      fr(
        "(a) Explain how a PRG with seed $O(\\log n)$ yields $\\mathsf{BPP}=\\mathsf P$. (b) State the expander mixing lemma and evaluate it for the Paley graph on $13$ vertices ($d=6$, $\\lambda d=2.303$) with $|S|=4$, $|T|=5$. (c) Why do hardness assumptions give PRGs? (d) Distinguish cryptographic from derandomization PRGs.",
        "**(a)** Run the randomized algorithm with each of the $2^{O(\\log n)}=\\text{poly}(n)$ outputs of the PRG (as its random string) and take the majority vote. Since no efficient test (the algorithm) distinguishes the PRG's output from truly random bits, the majority equals the algorithm's answer; the total time is polynomial and deterministic.",
        "**(b)** $|e(S,T)-\\frac{d|S||T|}n|\\leq\\lambda d\\sqrt{|S||T|}$. Here the expected number of edges is $\\frac{6\\cdot4\\cdot5}{13}=9.23$ and the deviation is at most $2.303\\sqrt{20}=10.3$: the edge count is within $10.3$ of $9.23$, as in a random graph.",
        "**(c)** A function that is hard to compute on average is unpredictable to small circuits; evaluating it on carefully chosen overlapping subsets of the seed (a design) gives output bits that no small circuit can predict from the preceding ones, which implies pseudorandomness (Nisan-Wigderson).",
        "**(d)** A cryptographic PRG must be efficiently computable and fool **all** polynomial-time adversaries (equivalent to one-way functions); a derandomization PRG fools a fixed circuit class (such as size-$n$ circuits) and may take time $2^{O(d)}$, since all seeds will be enumerated anyway.",
      ),
    ],
  });
})();
