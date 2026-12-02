// Built-in topics (Computer Science, research, batch 1: quantum and theoretical computer science):
// quantum algorithms, fine-grained complexity, property testing, pseudorandomness.
(() => {
  const { chart, text, line, arrow, rect, circle, poly } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const RESEARCH_NOTE = "Research-level guide. It covers the standard definitions and the best-known results only, and the field is much larger than one guide. Check anything you rely on against a textbook or survey.";

  TOPICS.push(
    {
      id: "quantum-algorithms-grover-shor-period-finding-bqp",
      subject: "Computer Science",
      stage: "Research",
      review: RESEARCH_NOTE,
      title: "Quantum Algorithms: Interference, Grover Search, Shor's Algorithm and BQP",
      keywords: ["quantum algorithms and quantum circuits", "grover search quadratic speedup", "shor algorithm period finding and quantum fourier transform", "bqp quantum complexity class", "deutsch jozsa algorithm and oracle separation", "quantum amplitude amplification", "quantum error correction and threshold theorem", "bqp versus np and what quantum computers cannot do", "how does a quantum computer break rsa", "what is a qubit and superposition in computing", "quantum supremacy and fault tolerant quantum computing", "shor algorithm", "shors algorithm", "bqp", "quantum complexity class"],
      intro: [
        "A **quantum computer** stores information in **qubits**. A qubit's state is a unit vector $\\alpha|0\\rangle+\\beta|1\\rangle$ in $\\mathbb C^2$ with $|\\alpha|^2+|\\beta|^2=1$; measuring it gives $0$ with probability $|\\alpha|^2$ and $1$ with probability $|\\beta|^2$ (the **Born rule**) and collapses the state. A register of $n$ qubits lives in $\\mathbb C^{2^n}$: its state assigns a complex **amplitude** to each of the $2^n$ bit strings, and computation is a sequence of **unitary** (norm-preserving, reversible) operations on this vector, followed by a measurement. The exponential size of the state space is the source of both the power and the difficulty of quantum computing.",
        "The power does **not** come from trying all inputs at once and reading all answers: a measurement returns only one bit string, with probability given by the squared amplitude. It comes from **interference**. Amplitudes are complex numbers that can cancel or reinforce, so a clever algorithm arranges the computation so that wrong answers' amplitudes **cancel** and the right answer's amplitude is **amplified**. Every quantum algorithm is a way of engineering interference: **Deutsch-Jozsa**, **Simon**, **Grover** (search in $O(\\sqrt N)$ queries) and **Shor** (factoring in polynomial time, via the quantum Fourier transform and period finding).",
        "Complexity theory captures this with the class $\\mathsf{BQP}$ (bounded-error quantum polynomial time). We know $\\mathsf P\\subseteq\\mathsf{BPP}\\subseteq\\mathsf{BQP}\\subseteq\\mathsf{PP}\\subseteq\\mathsf{PSPACE}$; factoring and discrete logarithm are in $\\mathsf{BQP}$ but are not known to be in $\\mathsf{BPP}$, and it is widely believed that $\\mathsf{NP}\\not\\subseteq\\mathsf{BQP}$: quantum computers are not expected to solve $\\mathsf{NP}$-complete problems efficiently. Building large fault-tolerant quantum computers remains an open engineering challenge; the theory of algorithms is far ahead of the hardware.",
      ],
      key: [
        "**State and measurement:** $|\\psi\\rangle=\\sum_x\\alpha_x|x\\rangle$ with $\\sum|\\alpha_x|^2=1$; measuring in the computational basis gives $x$ with probability $|\\alpha_x|^2$. **Gates** are unitary matrices: Hadamard $H=\\frac1{\\sqrt2}\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}$, Pauli $X,Z$, phase gates and the two-qubit CNOT; $\\{H,T,\\text{CNOT}\\}$ is a universal set.",
        "**Entanglement:** a state of two qubits that is not a product, such as the Bell state $\\frac1{\\sqrt2}(|00\\rangle+|11\\rangle)$, whose two measurement outcomes are perfectly correlated. **No-cloning:** an unknown quantum state cannot be copied.",
        "**Oracle (query) model:** the input is a black-box function $f$ accessed by the unitary $U_f|x\\rangle|b\\rangle=|x\\rangle|b\\oplus f(x)\\rangle$; query complexity is the number of oracle calls. Quantum query lower bounds are proved by the polynomial and adversary methods.",
        "**Deutsch-Jozsa:** decides whether $f:\\{0,1\\}^n\\to\\{0,1\\}$ is constant or balanced with **one** query (classically a deterministic algorithm needs $2^{n-1}+1$).",
        "**Grover search:** finds a marked item among $N$ with $O(\\sqrt N)$ queries by repeated **amplitude amplification**; $\\lfloor\\frac\\pi4\\sqrt N\\rfloor$ iterations are optimal, and the $\\Omega(\\sqrt N)$ lower bound (Bennett, Bernstein, Brassard, Vazirani) shows the quadratic speedup is the best possible for unstructured search.",
        "**Shor's algorithm:** factors an $n$-bit integer in $O(n^3)$ gates by finding the **period** $r$ of $a^x\\bmod N$ with the **quantum Fourier transform**, then $\\gcd(a^{r/2}\\pm1,N)$.",
        "**Error correction and fault tolerance:** quantum states are fragile (decoherence); **quantum error-correcting codes** encode one logical qubit in many physical qubits, and the **threshold theorem** says that if physical error rates are below a threshold (about $10^{-2}$ for the surface code) arbitrarily long computations are possible with polylogarithmic overhead.",
      ],
      theory: [
        "**Why interference, not parallelism.** Applying $H^{\\otimes n}$ to $|0\\ldots0\\rangle$ gives the uniform superposition $\\frac1{\\sqrt N}\\sum_x|x\\rangle$ of all $N=2^n$ strings, and a single call to $U_f$ evaluates $f$ on all of them **in superposition**. But the state then holds $\\sum_x\\frac1{\\sqrt N}|x\\rangle|f(x)\\rangle$, from which a measurement extracts only one random pair. To obtain **global** information (is $f$ constant? what is the period of $f$?) the algorithm applies a second transform that makes the amplitudes of the unwanted outcomes interfere destructively. Algorithms exist only for problems with the right **structure** (hidden periodicity, symmetry, or amplitude amplification), and a random-looking problem such as unstructured search gets only a quadratic speedup.",
        "**Grover as a rotation.** Let $|w\\rangle$ be the marked item and $|s\\rangle$ the uniform state, with $\\sin\\theta=\\langle w|s\\rangle=\\frac1{\\sqrt N}$. The oracle reflects the state about the axis orthogonal to $|w\\rangle$, and the diffusion operator reflects it about $|s\\rangle$; two reflections compose to a **rotation by $2\\theta$** in the plane spanned by $|w\\rangle$ and $|s\\rangle$. After $k$ iterations the angle to the unmarked axis is $(2k+1)\\theta$ and the success probability is $\\sin^2((2k+1)\\theta)$, which approaches $1$ when $(2k+1)\\theta\\approx\\frac\\pi2$, i.e. $k\\approx\\frac\\pi4\\sqrt N$. Continuing past this point **rotates away** from the answer, so one must stop at the right time.",
        "**Why Shor's algorithm works.** Factoring reduces to finding the order $r$ of a random $a$ modulo $N$: if $r$ is even and $a^{r/2}\\not\\equiv-1$, then $\\gcd(a^{r/2}\\pm1,N)$ gives a nontrivial factor (this succeeds with probability at least $\\frac12$ for random $a$). The quantum part: prepare $\\sum_x|x\\rangle|a^x\\bmod N\\rangle$, measure the second register (leaving a superposition over $x$ spaced $r$ apart), and apply the **quantum Fourier transform** over $\\mathbb Z_Q$ ($Q\\geq N^2$) to the first. The amplitudes interfere so that only multiples of $Q/r$ survive; measuring gives $y\\approx\\frac{jQ}{r}$, and the **continued fraction** expansion of $\\frac yQ$ recovers $r$. The QFT on $n$ qubits needs only $O(n^2)$ gates, whereas the classical fast Fourier transform on $2^n$ points needs $O(n2^n)$.",
        "**Limits and the practical picture.** Quantum computers give exponential speedups only for special problems (factoring, discrete logarithm, simulating quantum systems, some linear algebra and hidden-subgroup problems), a quadratic one for search and many brute-force problems, and **no** known speedup for $\\mathsf{NP}$-complete problems in general: relative to a random oracle, $\\mathsf{NP}\\not\\subseteq\\mathsf{BQP}$ (the Grover lower bound). The largest barrier is engineering: logical qubits need thousands of noisy physical qubits and error rates must stay below threshold. Estimates for breaking RSA-2048 are on the order of $2\\times10^7$ noisy physical qubits running for hours, far beyond current devices, which motivates the move to **post-quantum cryptography** now.",
      ],
      proofs: [
        "**A Bell state, step by step.** Start from $|00\\rangle$. Apply $H$ to the first qubit: $\\frac1{\\sqrt2}(|00\\rangle+|10\\rangle)$. Apply CNOT with the first qubit as control: $\\frac1{\\sqrt2}(|00\\rangle+|11\\rangle)$. Measuring gives $00$ or $11$ with probability $\\frac12$ each, never $01$ or $10$: the two bits are perfectly correlated though each alone is uniformly random. A single qubit measured after $H|0\\rangle$ gives $0$ or $1$ with probability $\\left(\\frac1{\\sqrt2}\\right)^2=\\frac12$.",
        "**Deutsch-Jozsa with $n=2$.** After $H^{\\otimes2}$, one query and $H^{\\otimes2}$ again, the amplitude of $|y\\rangle$ is $\\frac14\\sum_x(-1)^{f(x)+x\\cdot y}$. If $f\\equiv0$ then the amplitude of $|00\\rangle$ is $1$ (all terms add) and all others $0$: the outcome $00$ with probability $1$. If $f$ is the parity $x_1\\oplus x_2$ (balanced), the terms cancel for $y=00$ and the amplitude of $|11\\rangle$ is $1$: the outcome is $11$ with probability $1$. So one measurement decides: all-zeros means constant, anything else means balanced. A classical deterministic algorithm needs $2^{n-1}+1=3$ queries for $n=2$ in the worst case, and the gap grows exponentially.",
        "**Grover probabilities.** For $N=8$ with one marked item: the success probability after $k=0,1,2,3,4$ iterations is $0.125$, $0.781$, $0.945$, $0.330$, $0.012$, i.e. $\\sin^2((2k+1)\\theta)$ with $\\theta=\\arcsin\\frac1{\\sqrt8}$. The optimum is $k=2=\\lfloor\\frac\\pi4\\sqrt8\\rfloor$; one more iteration overshoots and the probability collapses. For $N=4$ a single iteration gives probability exactly $1$. For $N=2^{20}\\approx10^6$ the optimum is $\\frac\\pi4\\sqrt{2^{20}}=804$ iterations, against an average of $\\frac N2=524{,}288$ classical queries.",
        "**Period finding for $N=15$, $a=7$.** The sequence $7^x\\bmod15$ is $1,7,4,13,1,7,4,13,\\ldots$ with period $r=4$. With $Q=16$ and the second register measured as $1$, the first register holds $x\\in\\{0,4,8,12\\}$ in equal superposition. The QFT amplitude of $|y\\rangle$ is $\\frac1{\\sqrt{16\\cdot4}}\\sum_{x\\in\\{0,4,8,12\\}}e^{2\\pi ixy/16}$, which equals $\\frac12$ when $y\\in\\{0,4,8,12\\}$ (the four terms add) and $0$ otherwise (they cancel): each of the four outcomes has probability $\\frac14$ (a classical simulation confirms it). The outcome $y=4$ gives $\\frac yQ=\\frac14$, so $r=4$ and $\\gcd(7^2-1,15)=\\gcd(48,15)=3$, $\\gcd(7^2+1,15)=\\gcd(50,15)=5$: $15=3\\cdot5$. The outcome $y=8$ gives $\\frac12$ and the incorrect period $2$ (since $7^2=49\\equiv4\\neq1$), and $y=0$ is uninformative: the run is repeated, and a constant number of repetitions suffices.",
        "**Resources for factoring.** The best classical algorithm, the number field sieve, takes about $\\exp\\left(\\left(\\frac{64}9\\right)^{1/3}(\\ln N)^{1/3}(\\ln\\ln N)^{2/3}\\right)\\approx2^{117}$ operations for a $2048$-bit modulus, which is infeasible. Shor's algorithm needs $O(n^3)$ gates, about $n^3=8.6\\times10^9$ for $n=2048$ (the real counts including error correction are larger by a large factor): a polynomial against a subexponential gap, so a sufficiently large fault-tolerant quantum computer would break RSA and elliptic-curve cryptography.",
      ],
      example: [
        "**Quantum simulation.** Simulating molecules and materials is exponentially hard classically (the state space of $n$ electrons is exponential) and natural for quantum computers (Feynman's original motivation); chemistry and materials science are expected to be the first useful applications.",
        "**Cryptographic migration.** Standards bodies selected post-quantum signature and key-exchange schemes because of Shor's algorithm, and symmetric keys are doubled (AES-256) because of Grover's quadratic speedup.",
        "**Quantum advantage experiments.** Random circuit sampling experiments on superconducting devices performed a sampling task that is hard to simulate classically; such demonstrations are not yet useful computations but test the hardware and the complexity-theoretic arguments for hardness.",
      ],
      mistakes: [
        "Saying a quantum computer \"tries all possibilities at once\": it holds a superposition but a measurement returns one outcome; speedups require interference.",
        "Expecting a speedup for every problem: unstructured search is only quadratically faster, and $\\mathsf{NP}$-complete problems are not believed to be in $\\mathsf{BQP}$.",
        "Running Grover's algorithm for too many iterations: the success probability oscillates and can fall back to near zero.",
        "Forgetting the classical parts of Shor's algorithm (choosing $a$, continued fractions, the final gcd) and that it can fail and need repetition.",
        "Confusing the number of qubits with computational power: error-corrected logical qubits, gate fidelity and circuit depth matter as much.",
      ],
      formulas: [
        "$|\\psi\\rangle=\\sum_x\\alpha_x|x\\rangle$, $\\Pr[x]=|\\alpha_x|^2$; $H|0\\rangle=\\frac1{\\sqrt2}(|0\\rangle+|1\\rangle)$",
        "Grover: success probability $\\sin^2((2k+1)\\theta)$, $\\sin\\theta=1/\\sqrt N$; optimum $k\\approx\\frac\\pi4\\sqrt N$",
        "Deutsch-Jozsa amplitude of $|y\\rangle$: $\\frac1N\\sum_x(-1)^{f(x)+x\\cdot y}$",
        "Shor: find $r$ with $a^r\\equiv1\\pmod N$; factors $\\gcd(a^{r/2}\\pm1,N)$; $O(n^3)$ gates",
        "$\\mathsf P\\subseteq\\mathsf{BPP}\\subseteq\\mathsf{BQP}\\subseteq\\mathsf{PP}\\subseteq\\mathsf{PSPACE}$",
      ],
      deep: {
        intro: [
          "**Hidden subgroup and Simon's problem.** Simon's problem (find a hidden $s$ with $f(x)=f(x\\oplus s)$) needs $\\Omega(2^{n/2})$ classical queries but $O(n)$ quantum queries; Shor's algorithm generalizes it to the **hidden subgroup problem** over abelian groups. The non-abelian case (graph isomorphism, lattice problems) remains open and is the main hope for further exponential speedups.",
          "**Quantum walks, linear algebra and the HHL algorithm.** Quantum walks give polynomial speedups for element distinctness and formula evaluation. The HHL algorithm solves sparse linear systems in time polylogarithmic in the dimension but outputs only a quantum state, and \"dequantization\" results (Tang) showed that several proposed exponential speedups for machine learning tasks vanish against well-designed classical sampling algorithms.",
          "**Complexity-theoretic evidence.** Raz and Tal gave an oracle relative to which $\\mathsf{BQP}\\not\\subseteq\\mathsf{PH}$, evidence that quantum computers can do things beyond the polynomial hierarchy; interactive proofs with quantum provers give $\\mathsf{MIP}^*=\\mathsf{RE}$; **quantum PCP** and **quantum advantage** conjectures are active areas. $\\mathsf{BQP}=\\mathsf{P}$ would imply surprising classical algorithms, but is not ruled out by current knowledge.",
        ],
        key: [
          "**Hidden subgroup problem:** Simon and Shor are abelian cases.",
          "**Dequantization:** classical algorithms matching some quantum learning speedups.",
          "**Raz-Tal:** an oracle separating $\\mathsf{BQP}$ from $\\mathsf{PH}$.",
        ],
        example: [
          "**Simon's problem.** For $n=40$ a classical algorithm needs about $2^{20}\\approx10^6$ queries to find a collision, a quantum algorithm about $40$ (plus classical linear algebra over $\\mathbb F_2$).",
          "**Element distinctness.** Finding whether $N=10^6$ numbers contain a repeat takes $N$ classical steps but $O(N^{2/3})=10^4$ quantum queries by a quantum walk.",
          "**Dequantization.** Tang's algorithm for recommendation systems samples from low-rank matrices in time polylogarithmic in the dimension on classical hardware, removing the claimed exponential quantum advantage.",
        ],
        mistakes: [
          "Treating a quantum linear-system output as a classical solution vector: reading all entries costs time linear in the dimension.",
          "Believing every quantum machine-learning speedup survives classical comparison.",
          "Assuming oracle separations prove unconditional separations.",
        ],
        formulas: [
          "Simon: $O(n)$ quantum queries versus $\\Omega(2^{n/2})$ classical",
          "element distinctness: $\\Theta(N^{2/3})$ quantum queries",
          "$\\mathsf{MIP}^*=\\mathsf{RE}$",
        ],
      },
      quiz: [
        mc("Basics", "Measuring a qubit in state $\\alpha|0\\rangle+\\beta|1\\rangle$ gives $1$ with probability", "$|\\beta|^2$", ["$\\beta$", "$\\frac12$ always", "$|\\alpha|^2$"], "The Born rule."),
        mc("Basics", "The key mechanism behind quantum speedups is", "interference of amplitudes", ["trying all answers and reading them all", "faster clocks", "bigger memory only"], "Wrong amplitudes cancel, right ones add."),
        mc("Key ideas", "Grover's algorithm finds a marked item among $N$ with about", "$\\sqrt N$ queries", ["$\\log N$ queries", "$N$ queries", "$1$ query"], "A quadratic speedup, which is optimal."),
        mc("Key ideas", "Shor's algorithm reduces factoring to", "finding the period of $a^x\\bmod N$", ["sorting", "SAT", "graph coloring"], "Using the quantum Fourier transform."),
        mc("Worked examples", "For $N=8$ the best number of Grover iterations is", "$2$ (success probability $0.945$)", ["$4$", "$8$", "$1$ (probability $1$)"], "$\\lfloor\\frac\\pi4\\sqrt8\\rfloor=2$."),
        mc("Worked examples", "Measuring the Bell state $\\frac1{\\sqrt2}(|00\\rangle+|11\\rangle)$ gives", "$00$ or $11$, each with probability $\\frac12$", ["$01$ or $10$", "always $00$", "all four equally"], "Perfect correlation."),
        mc("Worked examples", "For $N=15$, $a=7$ the period is", "$4$, giving factors $3$ and $5$", ["$2$", "$15$", "$7$"], "$7^4=2401\\equiv1\\pmod{15}$.", true),
        mc("Theory and proofs", "Grover's iteration acts as", "a rotation by $2\\theta$ in a plane, so too many iterations overshoot", ["a measurement", "a copy of the state", "a classical loop"], "Success probability $\\sin^2((2k+1)\\theta)$."),
        mc("Theory and proofs", "Shor's algorithm extracts the period from the first register using", "the quantum Fourier transform and continued fractions", ["Grover search", "classical sorting", "a lookup table"], "Peaks at multiples of $Q/r$."),
        mc("Theory and proofs", "The $\\Omega(\\sqrt N)$ lower bound for unstructured search implies that", "quantum computers cannot solve $\\mathsf{NP}$-complete problems by blind search in polynomial time", ["Grover is wrong", "factoring is hard", "$\\mathsf P=\\mathsf{NP}$"], "Relative to a random oracle.", true),
        mc("Common mistakes", "\"A quantum computer tries all inputs at once and outputs all answers\" is", "wrong: a measurement returns one outcome", ["correct", "true only for Grover", "true for Shor"], "Speedups need interference."),
        mc("Common mistakes", "Running Grover's algorithm much longer than $\\frac\\pi4\\sqrt N$ iterations", "makes the success probability fall again", ["makes it certain", "has no effect", "doubles speed"], "It rotates past the target."),
        mc("Common mistakes", "A large number of noisy physical qubits", "does not by itself give a powerful computer without error correction", ["is always enough", "breaks RSA immediately", "makes the problem easy"], "Logical qubits need many physical ones.", true),
        mc("Quick reference", "Factoring is in", "$\\mathsf{BQP}$ (by Shor's algorithm)", ["$\\mathsf P$ (known)", "$\\mathsf{NP}$-complete", "nothing"], "Not known to be in $\\mathsf{BPP}$."),
        mc("Quick reference", "The quantum Fourier transform on $n$ qubits needs about", "$O(n^2)$ gates", ["$O(2^n)$ gates", "$O(n)$ gates only", "$O(\\log n)$ gates"], "Versus $O(n2^n)$ for the classical FFT."),
      ],
    },
    {
      id: "fine-grained-complexity-seth-3sum-apsp-orthogonal-vectors",
      subject: "Computer Science",
      stage: "Research",
      review: RESEARCH_NOTE,
      title: "Fine-Grained Complexity: SETH, 3SUM, APSP and Orthogonal Vectors",
      keywords: ["fine grained complexity and conditional lower bounds", "strong exponential time hypothesis seth", "3sum hypothesis and 3sum hard problems", "all pairs shortest paths cubic hypothesis", "orthogonal vectors problem and reduction from sat", "edit distance quadratic lower bound under seth", "fine grained reductions between problems", "why is edit distance not solvable in subquadratic time", "polynomial time is not enough conditional hardness", "edit distance lower bound", "strong exponential time hypothesis"],
      intro: [
        "Classical complexity theory sorts problems into coarse classes: $\\mathsf P$ (polynomial time) versus $\\mathsf{NP}$-hard (probably not). But for real data the exponent matters enormously: an $O(n^2)$ algorithm on $10^6$ items takes $10^{12}$ steps, hours of computation, while $O(n^{1.5})$ takes $10^9$. Many fundamental problems have had the **same polynomial running time** for decades: edit distance and longest common subsequence in $O(n^2)$, all-pairs shortest paths in $O(n^3)$, the 3SUM problem in $O(n^2)$. **Fine-grained complexity** asks whether these exponents are **optimal**, and since we cannot prove such lower bounds unconditionally, it proves **conditional** ones.",
        "The method is a web of **fine-grained reductions**. If a problem $A$ requires $n^{c}$ time under some **hypothesis** and $A$ reduces to $B$ in a way that preserves the exponent, then $B$ requires $n^c$ time too: a faster algorithm for $B$ would refute the hypothesis. The central hypotheses are the **Strong Exponential Time Hypothesis** (SETH: $k$-SAT needs $2^{(1-\\varepsilon_k)n}$ time with $\\varepsilon_k\\to0$), the **3SUM hypothesis** (no $O(n^{2-\\varepsilon})$ algorithm) and the **APSP hypothesis** (no $O(n^{3-\\varepsilon})$ algorithm). They are believed because decades of effort by strong researchers have produced no improvement beyond logarithmic factors.",
        "The result is a **map** of polynomial-time problems into hardness classes: edit distance, longest common subsequence and Fréchet distance are $n^2$-hard under SETH; collinearity-type geometric problems are $n^2$-hard under 3SUM; and a large family of graph problems are equivalent to APSP and to each other, so that a truly subcubic algorithm for any one yields one for all.",
      ],
      key: [
        "**ETH and SETH:** ETH says $3$-SAT needs $2^{\\delta n}$ time for some $\\delta>0$; SETH says that for every $\\varepsilon>0$ there is $k$ such that $k$-SAT cannot be solved in $O(2^{(1-\\varepsilon)n})$ (so brute force $2^n$ is essentially optimal).",
        "**3SUM:** given $n$ numbers, are there $a,b,c$ with $a+b+c=0$? Solvable in $O(n^2)$ (sort, then two pointers); the **3SUM hypothesis** says no $O(n^{2-\\varepsilon})$ algorithm exists (on $O(\\log n)$-bit integers).",
        "**APSP:** all-pairs shortest paths in weighted graphs in $O(n^3)$ (Floyd-Warshall); best known is $n^3/2^{\\Omega(\\sqrt{\\log n})}$; the **APSP hypothesis** says no $O(n^{3-\\varepsilon})$ algorithm exists. Equivalent problems: min-plus matrix product, negative triangle, minimum-weight cycle, radius.",
        "**Orthogonal Vectors (OV):** given two sets $A,B$ of $N$ Boolean vectors in $d$ dimensions, is there $a\\in A,b\\in B$ with $a\\cdot b=0$? Brute force is $O(N^2d)$; **SETH implies** no $O(N^{2-\\varepsilon}\\text{poly}(d))$ algorithm for $d=\\omega(\\log N)$ (Williams 2005).",
        "**Fine-grained reduction $A\\leq_{(a,b)}B$:** an algorithm for $B$ in time $O(n^{b-\\varepsilon})$ would give one for $A$ in $O(n^{a-\\delta})$; exponents are preserved, unlike in $\\mathsf{NP}$-completeness reductions where any polynomial overhead is allowed.",
        "**Consequences under SETH:** edit distance and LCS need $n^{2-o(1)}$ time (Backurs-Indyk 2015; Bringmann-Künnemann), as do Fréchet distance, dynamic time warping, and many string, graph and dynamic problems; under OMv (online matrix-vector multiplication) many dynamic data-structure lower bounds follow.",
        "**Why it matters:** it explains why decades of algorithmic effort failed to beat $n^2$ for edit distance, and tells practitioners to use heuristics, approximations (banded alignments, seed-and-extend) and special-case structure instead.",
      ],
      theory: [
        "**Why not just $\\mathsf P\\neq\\mathsf{NP}$?** All the problems above are in $\\mathsf P$, so $\\mathsf{NP}$-hardness says nothing; and unconditional lower bounds for explicit problems in $\\mathsf P$ above linear time are essentially unknown in general models (the best known lower bound for a problem in $\\mathsf{NP}$ on general circuits is linear), so the only way to explain why we cannot find faster algorithms is to assume a **hypothesis** about one problem and transfer it. This is the same logic as $\\mathsf{NP}$-completeness, but with a **finer ruler**: the reduction must preserve running time, not just polynomiality.",
        "**Why SETH is the right hypothesis.** The fastest known algorithms for $k$-SAT take $2^{(1-c/k)n}$ time, approaching $2^n$ as $k$ grows; for CNF-SAT with unbounded clause width nothing better than $2^{n(1-o(1))}$ is known, despite great interest. SETH is a **quantitative** strengthening of $\\mathsf P\\neq\\mathsf{NP}$: it implies it, and it is the natural statement that brute force is essentially optimal. Refuting SETH would also give faster algorithms for many problems (and circuit lower bounds), so it is a strong claim in either direction; some researchers doubt it, and it is a hypothesis, not a theorem.",
        "**The 3SUM and APSP worlds.** For 3SUM-hard problems (such as deciding whether $n$ points in the plane contain three collinear points, or finding a triangle of minimum area, or Gajentaan and Overmars's original geometric base problems) any subquadratic algorithm would give one for 3SUM. For APSP, Vassilevska Williams and Williams showed that dozens of graph problems (negative triangle, replacement paths, minimum weight cycle, radius, betweenness centrality) are all **subcubic equivalent** to APSP. The two hypotheses seem independent of each other and of SETH: different problems fall in different classes.",
        "**Beyond lower bounds.** The methods have also led to **new algorithms**: the techniques used for hardness (polynomial method, fast matrix multiplication, probabilistic polynomials) gave the first truly subquadratic algorithms for OV in small dimension and faster APSP in the real RAM model. Fine-grained complexity thus plays the role for $\\mathsf P$ that $\\mathsf{NP}$-completeness plays for exponential time: it organizes problems into classes by their best possible exponents, and the gaps indicate where to look for faster algorithms or better lower bounds.",
      ],
      proofs: [
        "**3SUM in $O(n^2)$.** Sort the array; for each $i$, keep two pointers $l=i+1$ and $r=n$ and move them according to whether $a_i+a_l+a_r$ is below or above $0$. Each $i$ takes $O(n)$ steps, so $O(n^2)$ in total. For $n=200$ random integers the inner loop ran $18{,}696$ steps, against the bound $n^2=40{,}000$ and the $n^3=8\\times10^6$ of the naive triple loop. The hypothesis says that for large $n$ nothing like $n^{1.9}$ is possible; the best known improvements save only polylogarithmic factors ($n^2(\\log\\log n)^{O(1)}/\\log^2n$).",
        "**CNF-SAT reduces to Orthogonal Vectors.** Take a formula with $n$ variables and $m$ clauses. Split the variables into two halves of $n/2$ variables. For each of the $2^{n/2}$ assignments $\\alpha$ of the first half build a vector $u_\\alpha\\in\\{0,1\\}^m$ with $u_\\alpha[j]=0$ if $\\alpha$ **satisfies** clause $j$ and $1$ otherwise; similarly $v_\\beta$ for the second half. Then $\\alpha\\cup\\beta$ satisfies all clauses iff for every clause $j$ at least one of $u_\\alpha[j],v_\\beta[j]$ is $0$, i.e. iff $u_\\alpha\\cdot v_\\beta=0$. So the formula is satisfiable iff there is an orthogonal pair. A toy check with $n=6$ variables and $5$ clauses gives $8$ vectors on each side and agrees with brute force (satisfiable); the unsatisfiable formula $(x_1)\\land(\\lnot x_1)$ gives no orthogonal pair.",
        "**The consequence for OV.** The reduction creates $N=2^{n/2}$ vectors of dimension $m=O(n)$ per side in time $O(2^{n/2}\\cdot m)$. If OV had an algorithm in time $N^{2-\\varepsilon}\\text{poly}(m)$, then SAT would be solved in time $(2^{n/2})^{2-\\varepsilon}\\text{poly}(n)=2^{(1-\\varepsilon/2)n}\\text{poly}(n)$, **refuting SETH**. For $n=40$: $N=2^{20}\\approx10^6$ vectors per side and $N^2=2^{40}\\approx10^{12}$ pairs, exactly the brute-force $2^{40}$ cost of SAT: no gain, and any real gain would break the hypothesis.",
        "**From OV to edit distance (idea).** For vectors $a\\in A$ and $b\\in B$ one builds strings $X(a)$ and $Y(b)$ from per-coordinate gadgets such that the edit distance between the concatenations is smaller by a fixed amount **exactly when** some pair is orthogonal: coordinate gadgets cost less when at least one of the two bits is $0$. Strings of total length $n=O(N\\,d)$ are produced in near-linear time, so an $O(n^{2-\\varepsilon})$ edit distance algorithm would solve OV in $N^{2-\\varepsilon}\\text{poly}(d)$ and break SETH. This explains why the textbook dynamic program with $O(n^2)$ cells (for two genomes of length $10^6$: $10^{12}$ cells) has stood for 50 years.",
        "**APSP equivalence in one step.** Negative triangle (is there a triangle of negative total weight?) reduces to computing a min-plus product and back: to test all triangles, compute $C=A\\star A$ with $C_{ij}=\\min_k(A_{ik}+A_{kj})$ and check whether some $C_{ij}+A_{ji}<0$. Conversely, an $O(n^{3-\\varepsilon})$ negative triangle algorithm can be used with binary search and sampling to compute APSP in subcubic time. So all of them stand or fall together: for $n=1000$ vertices Floyd-Warshall takes about $10^9$ operations and a truly subcubic algorithm would change this exponent.",
        "**Exponent bookkeeping in a reduction.** Suppose $A$ needs $n^2$ and there is a reduction that turns an instance of size $n$ of $A$ into $O(\\log n)$ instances of $B$ of size $n$ (with overhead $O(n)$). Then an algorithm for $B$ in time $T(n)=n^{1.9}$ would give $A$ in time $O(n^{1.9}\\log n+n)=O(n^{2-\\delta})$ for some $\\delta>0$, contradicting the hypothesis for $A$. The reduction must not blow up the size polynomially (a size $n^2$ output would make $n^{1.9}$ useless) and may lose only $n^{o(1)}$ factors: this strictness is what separates fine-grained from classical reductions.",
      ],
      example: [
        "**Bioinformatics.** Aligning two chromosomes by edit distance costs $\\sim10^{16}$ steps for $10^8$ bases; tools therefore use heuristics (BLAST's seeds, banded dynamic programming when the number of edits $k$ is small, giving $O(nk)$) and the fine-grained results explain why an exact subquadratic algorithm should not be expected for arbitrary inputs.",
        "**Graph analytics.** Computing all shortest-path distances in a $10^4$-node road network takes $10^{12}$ operations by Floyd-Warshall; practical systems exploit structure (planar or low-treewidth graphs, contraction hierarchies) rather than the general problem, which the APSP hypothesis says is stuck at cubic time.",
        "**Dynamic data structures.** Under OMv, maintaining the answer to many graph queries (reachability, matching size) under edge updates cannot beat roughly $\\sqrt n$ per update, so engineers accept amortized or approximate answers.",
      ],
      mistakes: [
        "Calling a conditional lower bound a proof: it holds only if the hypothesis is true.",
        "Treating SETH as a consequence of $\\mathsf P\\neq\\mathsf{NP}$: it is a stronger statement and is not known to follow from it.",
        "Assuming all hypotheses are equivalent: 3SUM, APSP and SETH define different families, and no reductions between them are known.",
        "Applying a lower bound for the worst case to inputs with special structure (small alphabet, few edits, low treewidth) where faster algorithms exist.",
        "Using reductions that blow up the instance size by a polynomial, which destroys the exponent.",
      ],
      formulas: [
        "SETH: $\\forall\\varepsilon>0\\ \\exists k$: $k$-SAT not in $O(2^{(1-\\varepsilon)n})$",
        "CNF-SAT $\\to$ OV: $N=2^{n/2}$ vectors per side, OV in $N^{2-\\varepsilon}\\Rightarrow$ SAT in $2^{(1-\\varepsilon/2)n}$",
        "3SUM: $O(n^2)$ upper bound; hypothesis: no $O(n^{2-\\varepsilon})$",
        "APSP: $O(n^3)$ (Floyd-Warshall); hypothesis: no $O(n^{3-\\varepsilon})$",
        "edit distance/LCS: $O(n^2)$ and $n^{2-o(1)}$ lower bound under SETH",
      ],
      deep: {
        intro: [
          "**Parameterized and approximate versions.** Many hardness results come with **tight** parameterized lower bounds: under SETH, dominating set on graphs of treewidth $t$ needs $(3-\\varepsilon)^tn^{O(1)}$ time (Lokshtanov, Marx and Saurabh), and independent set $(2-\\varepsilon)^t$. **Hardness of approximation in $\\mathsf P$** (Abboud, Rubinstein, Williams et al.) shows that even approximating some problems (diameter within a factor $<\\frac32$ in sparse graphs) needs near-quadratic time.",
          "**Counting and the polynomial method.** Algorithms use algebraic tools: **fast matrix multiplication** ($O(n^{2.37})$) accelerates triangle finding and OV in small dimension; the **polynomial method** (Razborov-Smolensky polynomials, Williams's circuit satisfiability algorithms) gives $n^{2-1/O(\\log c)}$ OV for dimension $c\\log n$, and the same idea proves circuit lower bounds ($\\mathsf{NEXP}\\not\\subseteq\\mathsf{ACC}^0$).",
          "**Meta-complexity.** Natural-proofs-style barriers and the relation between fine-grained hypotheses and circuit lower bounds suggest that refuting SETH would have consequences in complexity theory; the field now studies **equivalence classes** of problems under fine-grained reductions in the way $\\mathsf{NP}$-completeness once did.",
        ],
        key: [
          "**Tight treewidth bounds:** $(3-\\varepsilon)^t$ for dominating set under SETH.",
          "**Polynomial method:** algorithms for OV and circuit lower bounds.",
          "**Approximation hardness in $\\mathsf P$:** diameter within $<\\frac32$.",
        ],
        example: [
          "**Treewidth.** A graph of treewidth $t=20$: a $3^{20}n=3.5\\times10^9n$ dynamic program for dominating set is optimal up to the base of the exponent; a $(2.9)^t$ algorithm would refute SETH.",
          "**OV in small dimension.** For $d=c\\log N$ the polynomial method gives $N^{2-1/O(\\log c)}$, subquadratic but with a rapidly vanishing saving as $c$ grows.",
          "**Diameter.** Computing the exact diameter of a sparse graph with $m=10^6$ edges needs $\\approx m^2=10^{12}$ steps under SETH, so practical tools estimate it by BFS from a few vertices.",
        ],
        mistakes: [
          "Expecting that tight lower bounds forbid all practical speedups: structure and approximation still help.",
          "Confusing treewidth-parameterized bounds with plain polynomial ones.",
          "Believing SETH-based bounds hold for restricted input families without checking the reduction's instances.",
        ],
        formulas: [
          "dominating set: $(3-\\varepsilon)^tn^{O(1)}$ impossible under SETH",
          "OV with $d=c\\log N$: $N^{2-1/O(\\log c)}$ upper bound",
          "diameter: no $(\\frac32-\\varepsilon)$-approximation in $m^{2-\\delta}$ time under SETH",
        ],
      },
      quiz: [
        mc("Basics", "Fine-grained complexity is mainly about", "the exact exponents of polynomial-time algorithms", ["undecidable problems", "hardware speeds", "memory chips"], "Is $O(n^2)$ optimal?"),
        mc("Basics", "The 3SUM problem asks whether", "three numbers in a set sum to zero", ["two numbers sum to zero", "a set is sorted", "a graph is connected"], "Solvable in $O(n^2)$."),
        mc("Key ideas", "SETH says that $k$-SAT cannot be solved much faster than", "$2^n$ (brute force) for large $k$", ["$n^2$", "$n\\log n$", "$n^k$"], "$2^{(1-\\varepsilon)n}$ is impossible."),
        mc("Key ideas", "A fine-grained reduction must preserve", "the running-time exponent (no polynomial blow-up)", ["only polynomiality", "only correctness of answers", "nothing"], "Unlike $\\mathsf{NP}$-completeness reductions."),
        mc("Worked examples", "The two-pointer 3SUM algorithm on $n=200$ numbers used about", "$18{,}696$ steps, well below $n^3$", ["$8{,}000{,}000$ steps", "$200$ steps", "$10^{12}$ steps"], "Near the $n^2=40{,}000$ bound."),
        mc("Worked examples", "Reducing a CNF-SAT formula with $n=40$ variables to OV creates how many vectors per side?", "$2^{20}\\approx10^6$", ["$40$", "$2^{40}$", "$20$"], "Half of the assignments each."),
        mc("Worked examples", "A pair of vectors $u_\\alpha,v_\\beta$ is orthogonal exactly when", "the combined assignment satisfies every clause", ["the formula has no variables", "$\\alpha=\\beta$", "the clauses are false"], "Each coordinate has a $0$ on one side.", true),
        mc("Theory and proofs", "An $O(N^{2-\\varepsilon})$ algorithm for OV would", "refute SETH", ["prove $\\mathsf P=\\mathsf{NP}$", "be impossible by sorting", "have no consequence"], "SAT in $2^{(1-\\varepsilon/2)n}$."),
        mc("Theory and proofs", "All of negative triangle, min-plus product and APSP are", "subcubic equivalent to each other", ["unrelated", "solved in linear time", "undecidable"], "A truly subcubic algorithm for one gives it for all."),
        mc("Theory and proofs", "Edit distance has an $n^{2-o(1)}$ lower bound", "assuming SETH", ["unconditionally", "assuming $\\mathsf P=\\mathsf{NP}$", "only on a quantum computer"], "Backurs and Indyk, 2015.", true),
        mc("Common mistakes", "A conditional lower bound is", "valid only if the hypothesis holds", ["an unconditional theorem", "a refutation", "a randomized algorithm"], "It is evidence, not proof."),
        mc("Common mistakes", "SETH is", "a stronger assumption than $\\mathsf P\\neq\\mathsf{NP}$", ["equivalent to $\\mathsf P=\\mathsf{NP}$", "proved", "weaker than ETH"], "A quantitative version."),
        mc("Common mistakes", "Edit distance on strings with only $k$ differences can be computed in", "$O(nk)$ time, so the quadratic bound is for worst-case inputs", ["$O(2^k)$ only", "no better than $n^2$ ever", "$O(1)$"], "Banded dynamic programming.", true),
        mc("Quick reference", "Floyd-Warshall computes all-pairs shortest paths in", "$O(n^3)$ time", ["$O(n)$", "$O(n^2)$", "$O(2^n)$"], "The APSP hypothesis says this is essentially optimal."),
        mc("Quick reference", "Under SETH dominating set with treewidth $t$ needs about", "$(3-\\varepsilon)^t$ time at best", ["$2^t$ is possible", "polynomial time", "$t!$"], "Lokshtanov, Marx and Saurabh."),
      ],
    },
    {
      id: "property-testing-sublinear-algorithms-linearity-sortedness-graphs",
      subject: "Computer Science",
      stage: "Research",
      review: RESEARCH_NOTE,
      title: "Property Testing: Sublinear Algorithms for Linearity, Sortedness and Graphs",
      keywords: ["property testing and epsilon far from a property", "blum luby rubinfeld linearity test", "testing sortedness with binary search queries", "graph property testing in the dense model", "triangle removal lemma and testing triangle freeness", "sublinear time algorithms and query complexity", "one sided error testers and lower bounds by yao principle", "testing monotonicity of functions", "how can you check a huge object by looking at a tiny part of it"],
      intro: [
        "Some data sets are too large to read: the web graph, a genome collection, a table with $10^{12}$ entries. **Property testing** asks for algorithms that decide, after looking at only a **tiny random part** of the input, whether it has a given property or is **far** from having it. A **tester** for a property $\\mathcal P$ is given query access to an object (a function, an array, a graph) and a distance parameter $\\varepsilon$. It must **accept** (with probability $\\geq\\frac23$) if the object has the property, and **reject** (with probability $\\geq\\frac23$) if it is **$\\varepsilon$-far** from every object with the property, meaning that more than an $\\varepsilon$ fraction of the input would have to be changed to obtain it. For inputs in the gap in between, either answer is allowed.",
        "This relaxation is what makes **sublinear** (even constant!) query complexity possible: an exact decision would need to read the entire input, since a single changed entry can destroy the property, but detecting objects that are **globally** far from the property needs only a sample. The surprising theorem-level phenomenon is that for many natural properties the number of queries depends **only on $\\varepsilon$**, not on the size of the input: testing whether a function $f:\\{0,1\\}^n\\to\\{0,1\\}$ (a table of $2^n$ entries) is linear takes $O(1/\\varepsilon)$ queries for every $n$.",
        "Property testing connects to many areas. The linearity test of **Blum, Luby and Rubinfeld** is the seed of the **PCP theorem** and hardness of approximation; graph testing led to the **regularity lemma** and **removal lemmas** of extremal combinatorics; and testers underlie fast approximate algorithms, data quality checks, program checking and the verification of massive data.",
      ],
      key: [
        "**$\\varepsilon$-far:** $\\text{dist}(x,\\mathcal P)=\\min_{y\\in\\mathcal P}\\frac{|\\{i:x_i\\neq y_i\\}|}{n}>\\varepsilon$ (relative Hamming distance for functions and arrays; fraction of edges to change for dense graphs).",
        "**Tester guarantees:** completeness (accept if in $\\mathcal P$) and soundness (reject if $\\varepsilon$-far), each with probability $\\geq\\frac23$; **one-sided error** testers always accept objects in $\\mathcal P$. **Query complexity** is the number of entries read; **non-adaptive** testers choose all queries in advance.",
        "**BLR linearity test:** pick random $x,y$; query $f(x),f(y),f(x\\oplus y)$; reject iff $f(x)\\oplus f(y)\\neq f(x\\oplus y)$. If $f$ is $\\varepsilon$-far from linear, the test rejects with probability at least $\\min(\\frac29,\\varepsilon)$ (at least $\\varepsilon$ for small $\\varepsilon$), so $O(1/\\varepsilon)$ repetitions suffice; $3$ queries per repetition.",
        "**Sortedness (monotone array):** pick a random index $i$, **binary search** for the value $a_i$, and reject if the search does not end at $i$; an array $\\varepsilon$-far from sorted fails for at least an $\\varepsilon$ fraction of indices, so $O(\\frac{\\log n}\\varepsilon)$ queries suffice, and $\\Omega(\\log n)$ are necessary.",
        "**Dense graph model:** a graph on $n$ vertices (adjacency matrix queries); $\\varepsilon$-far means more than $\\varepsilon n^2$ edge insertions or deletions are needed. **Bipartiteness** is testable with $\\text{poly}(1/\\varepsilon)$ queries independent of $n$ (sample a small set of vertices and check the induced subgraph); **triangle-freeness** is testable with a number of queries depending only on $\\varepsilon$ (via the removal lemma), though possibly of tower or super-polynomial size.",
        "**Testing versus learning versus exact decision:** exact decision needs $\\Omega(n)$ queries; testing needs $f(\\varepsilon)$ or $O(\\log n)$; **testing a property is often easier than learning an object of that class**.",
        "**Lower bounds** come from **Yao's principle**: exhibit two input distributions, one over objects with the property and one over objects far from it, that no few-query algorithm can tell apart.",
      ],
      theory: [
        "**Why a random sample suffices.** The key is that being $\\varepsilon$-far implies a **dense** collection of violations: an object that is far from the property must contain many \"witnesses\" of the failure, so a random small sample is likely to hit one. For linearity, if $f$ is $\\varepsilon$-far from every linear function then at least a constant times $\\varepsilon$ of the triples $(x,y,x\\oplus y)$ violate $f(x)\\oplus f(y)=f(x\\oplus y)$. The proof of this robustness statement is the heart of the BLR theorem, and it is **local-to-global**: if almost all triples satisfy the local constraint then the function is close to a globally structured (linear) function. Such local-to-global principles also drive PCPs, low-degree testing and error-correcting codes with local testability.",
        "**The BLR proof via Fourier analysis.** Write $F(x)=(-1)^{f(x)}$. The probability that the test accepts is $\\frac12+\\frac12\\sum_S\\hat F(S)^3$, where $\\hat F(S)$ are the Fourier coefficients (correlations with the linear functions $\\chi_S$). Since $\\sum_S\\hat F(S)^2=1$, we get $\\sum_S\\hat F(S)^3\\leq\\max_S\\hat F(S)$, so acceptance probability $\\leq\\frac12+\\frac12\\max_S\\hat F(S)$; and $\\max_S\\hat F(S)=1-2\\,\\text{dist}(f,\\text{linear})$. Hence rejection probability is at least $\\text{dist}(f,\\text{linear})$. This is the neat argument that rejection probability is at least the distance to linearity.",
        "**Graph testing and regularity.** In the dense model, Alon, Fischer, Newman and Shapira showed that **every** graph property that is testable with a number of queries independent of $n$ is essentially characterized through Szemerédi's **regularity lemma**: the graph can be partitioned into a bounded number of parts such that most pairs of parts behave like random bipartite graphs, and a tester can sample the \"reduced graph\". The price is that the number of parts, and so the query complexity, can be of tower type $2\\uparrow\\uparrow(1/\\varepsilon)$ for general properties; for triangle-freeness Fox's bound is a tower-type and the lower bound is superpolynomial (via Behrend's construction).",
        "**Different models and limits.** In the **bounded-degree** model (adjacency lists) connectivity-type properties are testable with queries independent of $n$, but bipartiteness needs $\\Omega(\\sqrt n)$ queries; in the **general** model sublinear algorithms for graph parameters (average degree, number of edges, minimum spanning tree weight, matching size) use random sampling and local exploration. Testers can also be **tolerant** (accept objects close to the property, reject those far) and distribution testing (is this unknown distribution uniform? requires $\\Theta(\\sqrt n/\\varepsilon^2)$ samples).",
      ],
      proofs: [
        "**BLR in numbers.** A function on $\\{0,1\\}^{12}$ (a table of $4096$ entries) is a linear function with a fraction $\\varepsilon$ of its entries flipped at random. Simulating the three-query test $2\\times10^5$ times gives rejection probabilities $0.057$ for $\\varepsilon=0.02$, $0.136$ for $\\varepsilon=0.05$ and $0.243$ for $\\varepsilon=0.1$: about $3\\varepsilon$ (each of the three queried positions can be corrupted), always above the guaranteed $\\varepsilon$. A linear function is never rejected (one-sided error).",
        "**Repetitions needed.** To reject an $\\varepsilon=0.1$-far function with probability $0.99$, repeat the test $k$ times so that $(1-\\varepsilon)^k\\leq0.01$ (using the guaranteed rejection probability $\\varepsilon$): $k=\\lceil\\ln100/0.1\\rceil=47$ repetitions, i.e. $3\\cdot47=141$ queries, whether the table has $2^{12}$ or $2^{100}$ entries. For $\\varepsilon=0.01$ the cost is $10$ times larger, $1410$ queries: the dependence is on $\\varepsilon$ only.",
        "**The Fourier argument.** For $F=(-1)^f$, $\\Pr[\\text{accept}]=\\frac12+\\frac12\\mathbb E_{x,y}[F(x)F(y)F(x\\oplus y)]=\\frac12+\\frac12\\sum_S\\hat F(S)^3$. If $f$ is $\\varepsilon$-far from every linear function then $\\max_S\\hat F(S)=1-2\\,\\text{dist}\\leq1-2\\varepsilon$ because $\\hat F(S)=1-2\\Pr[f\\neq\\chi_S]$. Parseval gives $\\sum\\hat F(S)^3\\leq\\max_S\\hat F(S)\\cdot\\sum\\hat F(S)^2=\\max_S\\hat F(S)\\leq1-2\\varepsilon$, so $\\Pr[\\text{accept}]\\leq1-\\varepsilon$: the test rejects with probability at least $\\varepsilon$.",
        "**Sortedness test, simulated.** An array of $n=1024$ sorted values with $50$ random swaps has distance to sortedness $0.097$ (computed by the longest increasing subsequence: $1-\\frac{\\text{LIS}}n$). Binary search for the value at a random index fails for $34\\%$ of the indices, well above $\\varepsilon$. Why: the indices where binary search **succeeds** form an increasing subsequence (if $i<j$ both succeed then $a_i<a_j$, since the searches follow the same path until they split), so the failing indices are at least a $\\varepsilon$ fraction. Cost: $O(\\log n)$ per sample and $O(1/\\varepsilon)$ samples: for $n=10^9$ and $\\varepsilon=0.1$ about $47\\cdot30=1410$ queries instead of $10^9$.",
        "**Bipartiteness sampling.** Sample $k$ vertices uniformly and look at the subgraph they induce; accept iff it is bipartite. A bipartite graph is always accepted (an induced subgraph of a bipartite graph is bipartite): one-sided error. A random graph $G(n,\\frac12)$ is far from bipartite (about $\\frac14$ of the pairs would have to change). Simulation of the induced subgraph on $k=4,6,8,10,12$ sampled vertices: acceptance probability $0.64$, $0.15$, $0.009$, $0.0003$, $0$: a sample of about $10$ vertices (reading $45$ adjacency entries) already rejects with probability $99.97\\%$ regardless of $n$.",
        "**A lower-bound idea (Yao).** To show that testing sortedness needs $\\Omega(\\log n)$ queries, build a hard distribution: take the array split into blocks and, in the \"far\" case, make a $\\varepsilon$ fraction of positions form decreasing pairs at **hidden scales** $\\ell=1,2,4,\\ldots,n$; to find a violated pair the algorithm must guess the scale among $\\log n$ choices, and each query reveals little about it, so $\\Omega(\\log n)$ queries are needed. In general: if the distributions over \"yes\" and \"far\" instances look identical on any $q$ queried positions, no $q$-query tester can distinguish them.",
      ],
      example: [
        "**PCPs and hardness of approximation.** The BLR test is the core of the Hadamard-code PCP: a proof is a table of a linear function (the Hadamard encoding of an assignment), and the verifier spot-checks linearity and consistency with $O(1)$ queries.",
        "**Data quality and program checking.** A database can estimate whether a column is sorted, a relation is functional (a key) or a table obeys a constraint by sampling; Blum's program checkers verify the output of a computation by random spot checks.",
        "**Massive graph analysis.** Testing whether a social graph is far from being triangle-free or bipartite, estimating the number of edges or the average degree in time sublinear in the graph size, and distribution tests (is a stream of events uniform?) with $\\sqrt n$ samples.",
      ],
      mistakes: [
        "Reading \"testing\" as exact decision: a tester may err on objects that are close to, but not in, the property.",
        "Forgetting that the guarantees depend on the distance $\\varepsilon$: as $\\varepsilon\\to0$ the number of queries grows.",
        "Assuming every property is testable with a constant number of queries: many (such as bipartiteness in the bounded-degree model, or $3$-colorability to within constants in the dense model with polynomial bounds) are not, or require huge queries.",
        "Using the same random sample for repetitions that must be independent.",
        "Confusing distance measures (Hamming fraction versus fraction of edges versus statistical distance) across models.",
      ],
      formulas: [
        "tester: accept if $x\\in\\mathcal P$, reject if $\\text{dist}(x,\\mathcal P)>\\varepsilon$, each w.p. $\\geq\\frac23$",
        "BLR: reject iff $f(x)\\oplus f(y)\\neq f(x\\oplus y)$; $\\Pr[\\text{reject}]\\geq\\text{dist}(f,\\text{linear})$; $O(1/\\varepsilon)$ repetitions",
        "$\\Pr[\\text{accept}]=\\frac12+\\frac12\\sum_S\\hat F(S)^3$",
        "sortedness: $O(\\frac{\\log n}\\varepsilon)$ queries, $\\Omega(\\log n)$ needed",
        "uniformity testing of a distribution on $n$ elements: $\\Theta(\\sqrt n/\\varepsilon^2)$ samples",
      ],
      deep: {
        intro: [
          "**Low-degree testing and PCPs.** Testing whether a function $\\mathbb F_q^m\\to\\mathbb F_q$ is a polynomial of total degree $\\leq d$ by checking its restriction to random lines (the **low-degree test**, Rubinfeld and Sudan) is the algebraic engine of the PCP theorem. Locally testable codes extend the idea: codes whose codewords can be verified with a constant number of queries, the ingredient behind Dinur's combinatorial PCP and high-rate locally testable codes (Dinur et al. 2022).",
          "**Distribution testing and sampling.** Testing properties of unknown distributions (uniform, identical to a known one, independent, monotone) from samples has near-tight bounds ($\\sqrt n$ for uniformity) and gives the sample complexity of statistical hypothesis testing, linking to differential privacy and communication complexity.",
          "**Sublinear algorithms for graphs and the removal lemma.** The **triangle removal lemma** says an $n$-vertex graph with $o(n^3)$ triangles can be made triangle-free by removing $o(n^2)$ edges; it implies Roth's theorem on arithmetic progressions and drives tower-type testers. Sparse-graph testing, the **tolerant testing** of graph parameters, and the use of **local computation algorithms** answer queries about a huge graph's solution (a maximal independent set) from a small neighborhood.",
        ],
        key: [
          "**Low-degree and locally testable codes** underlie PCPs.",
          "**Uniformity testing:** $\\Theta(\\sqrt n/\\varepsilon^2)$ samples.",
          "**Removal lemma:** implies Roth's theorem and graph testers.",
        ],
        example: [
          "**Uniformity.** To test whether a die with $n=10^6$ faces is fair up to $\\varepsilon=0.1$ in total variation, about $\\sqrt n/\\varepsilon^2=10^5$ rolls suffice, far fewer than $n$ (but still many).",
          "**Low-degree test.** To test a degree-$10$ polynomial over a field of size $10^6$ in $4$ variables, query a random line ($11$ points to define the degree-$10$ restriction plus checks), a constant number of queries independent of the $10^{24}$-point domain.",
          "**Roth from removal.** The triangle removal lemma implies that dense subsets of $\\{1,\\ldots,N\\}$ contain $3$-term arithmetic progressions, by building a tripartite graph whose triangles correspond to progressions.",
        ],
        mistakes: [
          "Assuming sampling-based testers apply to adversarially ordered or non-random access models.",
          "Thinking the removal lemma gives polynomial bounds: the dependence is tower-type or at best superpolynomial.",
          "Ignoring the cost of generating independent random queries in practical systems.",
        ],
        formulas: [
          "uniformity: $\\Theta(\\sqrt n/\\varepsilon^2)$ samples",
          "removal lemma: $o(n^3)$ triangles $\\Rightarrow$ remove $o(n^2)$ edges",
          "low-degree test: random lines, $O(d)$ queries per line",
        ],
      },
      quiz: [
        mc("Basics", "A property tester must reject objects that are", "$\\varepsilon$-far from every object with the property", ["slightly different", "in the property", "empty"], "More than an $\\varepsilon$ fraction would have to change."),
        mc("Basics", "The query complexity of the BLR linearity test depends on", "$\\varepsilon$ but not on the size of the table", ["$n$ only", "$2^n$", "the field size"], "$O(1/\\varepsilon)$ repetitions."),
        mc("Key ideas", "The BLR test checks", "$f(x)\\oplus f(y)=f(x\\oplus y)$ for random $x,y$", ["that $f$ is sorted", "that $f$ is zero", "that $f$ is symmetric"], "Three queries per repetition."),
        mc("Key ideas", "The sortedness tester runs binary search for the value at", "a random index, and rejects if it does not find that index", ["the first index only", "every index", "the maximum"], "$O(\\log n)$ queries per sample."),
        mc("Worked examples", "In the simulation a function with $10\\%$ of its entries flipped is rejected by one BLR round with probability about", "$0.24$ (about $3\\varepsilon$)", ["$0.001$", "$1$", "$0.1$ exactly"], "Above the guaranteed $\\varepsilon$."),
        mc("Worked examples", "Rejecting a $0.1$-far function with probability $0.99$ needs about how many queries (guaranteed bound)?", "$141$", ["$14$", "$2^{100}$", "$10^6$"], "$47$ repetitions of $3$ queries."),
        mc("Worked examples", "Sampling $10$ vertices of a random graph $G(n,\\frac12)$ gives an induced subgraph that is bipartite with probability about", "$0.0003$", ["$0.5$", "$1$", "$0.1$"], "So the tester almost surely rejects.", true),
        mc("Theory and proofs", "The Fourier proof shows that the rejection probability is at least", "the distance to the nearest linear function", ["$\\frac12$", "$0$", "$2^{-n}$"], "Acceptance $\\leq\\frac12+\\frac12\\max_S\\hat F(S)$."),
        mc("Theory and proofs", "Indices where binary search succeeds form", "an increasing subsequence", ["a decreasing sequence", "a random set", "the whole array"], "So failing indices are at least an $\\varepsilon$ fraction."),
        mc("Theory and proofs", "Lower bounds for testers are usually proved by", "Yao's principle with two hard input distributions", ["induction on $n$", "Fourier analysis only", "dynamic programming"], "Indistinguishable on few queries."),
        mc("Common mistakes", "A tester guarantees nothing for objects that are", "close to but not in the property (inside the gap)", ["in the property", "far from the property", "random"], "Either answer is allowed."),
        mc("Common mistakes", "Testing and exactly deciding a property differ because exact deciding", "needs to read essentially the whole input", ["is faster", "needs no randomness", "is easier"], "A single changed entry matters."),
        mc("Common mistakes", "Triangle-freeness testers rely on the removal lemma, whose bounds are", "tower-type or superpolynomial in $1/\\varepsilon$", ["linear in $1/\\varepsilon$", "constant", "logarithmic"], "So the tester is far from practical for small $\\varepsilon$.", true),
        mc("Quick reference", "Uniformity testing of a distribution over $n$ elements needs about", "$\\sqrt n/\\varepsilon^2$ samples", ["$n$ samples", "$\\log n$ samples", "$1$ sample"], "Sublinear in the domain."),
        mc("Quick reference", "The BLR test is the seed of", "the PCP theorem and locally testable codes", ["quicksort", "RSA", "the FFT"], "Spot-checking an encoded proof."),
      ],
    },
    {
      id: "pseudorandomness-prgs-derandomization-expanders-extractors",
      subject: "Computer Science",
      stage: "Research",
      review: RESEARCH_NOTE,
      title: "Pseudorandomness: Generators, Derandomization, Expanders and Extractors",
      keywords: ["pseudorandom generator fooling efficient tests", "hardness versus randomness and bpp equals p", "nisan wigderson generator", "expander graphs and the expander mixing lemma", "randomness extractors and min entropy", "k wise independent hash functions", "small bias spaces and limited independence", "random walks on expanders for error reduction", "derandomization of randomized algorithms", "how much randomness do algorithms really need", "leftover hash lemma", "hardness vs randomness", "k wise independence", "bpp equals p"],
      intro: [
        "Randomness is a resource: randomized algorithms such as primality testing, polynomial identity testing and Monte Carlo methods use random bits, and real computers have only imperfect sources of them (timing noise, hardware events, a few bits of seed). **Pseudorandomness** is the theory of how little true randomness is really needed and of objects that **look random** to every algorithm of a given kind without being random. A string is pseudorandom if no efficient test can distinguish it from a uniformly random string, even though it was generated deterministically from a short random **seed**.",
        "A **pseudorandom generator** (PRG) $G:\\{0,1\\}^d\\to\\{0,1\\}^n$ with $d\\ll n$ **$\\varepsilon$-fools** a class of tests $\\mathcal C$ if for every test $T\\in\\mathcal C$, $|\\Pr[T(G(U_d))=1]-\\Pr[T(U_n)=1]|\\leq\\varepsilon$. In cryptography the tests are all polynomial-time algorithms and the generator must be efficient; in **derandomization** the generator may take longer than the tests (it only needs to run in time $2^{O(d)}$ so that all seeds can be enumerated), and the central question is whether randomness helps efficient computation at all: is $\\mathsf{BPP}=\\mathsf P$?",
        "The theory has four pillars. **Hardness versus randomness**: if there are hard functions then PRGs exist and $\\mathsf{BPP}=\\mathsf P$ (Nisan-Wigderson; Impagliazzo-Wigderson). **Limited independence**: hash functions and small sample spaces that are random only in a restricted sense. **Expander graphs**: sparse graphs that behave like random graphs and let one reuse randomness along a random walk. **Extractors**: algorithms that convert the weak, biased randomness of real sources into nearly uniform bits.",
      ],
      key: [
        "**PRG:** $G:\\{0,1\\}^d\\to\\{0,1\\}^n$ is $\\varepsilon$-pseudorandom against circuits of size $s$ if no such circuit distinguishes $G(U_d)$ from $U_n$ with advantage $>\\varepsilon$. **Seed length** $d$; stretch $n/d$.",
        "**Hardness versus randomness:** if some function in $\\mathsf E=\\mathsf{DTIME}(2^{O(n)})$ requires circuits of size $2^{\\Omega(n)}$, then there is a PRG with seed length $O(\\log n)$ fooling size-$n$ circuits and hence $\\mathsf{BPP}=\\mathsf P$ (Impagliazzo-Wigderson 1997).",
        "**Nisan-Wigderson generator:** take a hard function $f$ and combinatorial designs (sets $S_1,\\dots,S_n\\subset[d]$ with small pairwise intersections); output $f(x|_{S_1}),\\dots,f(x|_{S_n})$; unpredictability of $f$ implies pseudorandomness of the output.",
        "**$k$-wise independence:** a family of functions where any $k$ outputs are uniform and independent; pairwise independent hashes $h_{a,b}(x)=ax+b\\bmod p$ need only $2\\log p$ seed bits and suffice for Chebyshev-type analyses, universal hashing and derandomized algorithms.",
        "**Expanders:** a $d$-regular graph on $n$ vertices with normalized second eigenvalue $\\lambda<1$ (spectral gap $1-\\lambda$). **Expander mixing lemma:** $\\left|e(S,T)-\\frac{d|S||T|}n\\right|\\leq\\lambda d\\sqrt{|S||T|}$. Ramanujan graphs achieve $\\lambda\\approx\\frac{2\\sqrt{d-1}}d$.",
        "**Random walk on an expander:** starting from a uniformly random vertex, the probability that a $t$-step walk stays in a set of density $\\mu$ is at most about $(\\mu+\\lambda(1-\\mu))^t$; this gives error reduction for $\\mathsf{RP}$ and $\\mathsf{BPP}$ algorithms with $n+O(t)$ random bits instead of $tn$.",
        "**Extractors:** a (seeded) extractor $\\text{Ext}:\\{0,1\\}^n\\times\\{0,1\\}^d\\to\\{0,1\\}^m$ outputs bits $\\varepsilon$-close to uniform from any source with min-entropy $\\geq k$ (every string has probability $\\leq2^{-k}$), given a short uniform seed; the **leftover hash lemma** gives $m=k-2\\log\\frac1\\varepsilon$ from pairwise independent hashing.",
      ],
      theory: [
        "**Why derandomization is plausible.** A randomized algorithm using $r$ random bits can be run on all $2^r$ strings and take the majority, which costs exponential time. If a PRG with seed $d=O(\\log n)$ fools the algorithm, then enumerating all $2^d=\\text{poly}(n)$ seeds and taking the majority gives a deterministic polynomial-time algorithm. So $\\mathsf{BPP}=\\mathsf P$ follows from good PRGs, which in turn follow from **hard functions**: one that cannot be computed by small circuits is a source of unpredictability that can be turned into pseudorandomness. This is **\"hardness versus randomness\"**: either some problem is hard, in which case randomness can be removed from efficient algorithms, or all of $\\mathsf E$ is easy, which would collapse many complexity classes. Impagliazzo and Kabanets showed that derandomizing even polynomial identity testing **implies circuit lower bounds**: the connection is two-way.",
        "**Limited independence suffices more often than expected.** Many analyses use only pairwise independence (variance of a sum of indicators, Chebyshev) rather than full independence. A pairwise independent family can be sampled with $2\\log p$ random bits where the full-independence analogue needs $p\\log p$, so algorithms that need only second moments (hashing into buckets, the Johnson-Lindenstrauss lemma with $k$-wise independent signs, streaming sketches) can be derandomized into a small space of hash functions. Higher moments need $k$-wise independence with $k\\log p$ bits; **small-bias spaces** fool all linear tests with seed $O(\\log(n/\\varepsilon))$.",
        "**Expanders as randomness recyclers.** A walk on a constant-degree expander from a uniform start vertex visits vertices that are individually uniform and, although strongly correlated, hit any large set with the right frequency (Chernoff-type bounds for walks). Using $n$ bits to choose the start and $\\log d$ bits per step, the walk gives $t$ nearly independent-looking samples with $n+t\\log d$ bits instead of $tn$. Expanders are also at the heart of **Reingold's theorem** ($\\mathsf{SL}=\\mathsf L$: undirected connectivity in logarithmic space, a derandomization of the random walk using expander products), of good error-correcting codes, and of networks and data structures.",
        "**Extractors and imperfect randomness.** Physical sources (timing jitter, keystrokes, mouse movement) are biased and correlated, so one models them as **weak sources** with min-entropy $k$ and extracts nearly uniform bits with a seeded extractor, then uses them as a cryptographic seed or algorithm randomness. Extractors have a neat equivalence with **list-decodable error-correcting codes** and with expander-like graphs (**dispersers**), and **two-source extractors** extract from two independent weak sources without any seed (Chattopadhyay-Zuckerman 2016 achieved this for logarithmic min-entropy). Deterministic extraction from a single weak source is impossible without extra structure.",
      ],
      proofs: [
        "**Pairwise independence, checked.** For a prime $p=7$ and the family $h_{a,b}(x)=ax+b\\bmod7$ with $(a,b)$ uniform over the $49$ pairs, fix $x=2,y=5$. The map $(a,b)\\mapsto(h(2),h(5))$ is a bijection onto $\\mathbb Z_7^2$ (it is a linear system with determinant $x-y\\neq0$): all $49$ output pairs occur exactly once, so $(h(x),h(y))$ is uniform on $\\mathbb Z_7^2$. Thus any two distinct inputs are mapped independently and uniformly, with only $2\\log_27=5.6$ bits of randomness. For $p\\approx10^9$ this is $60$ random bits instead of the $10^9\\cdot30$ bits that a fully random function on $10^9$ inputs would need.",
        "**Chebyshev with pairwise independence.** Let $X=\\sum_{i=1}^n X_i$ be a sum of pairwise independent indicator variables with $\\Pr[X_i=1]=q$. Then $\\text{Var}(X)=nq(1-q)$ exactly as for independent variables, so $\\Pr[|X-nq|\\geq\\tau]\\leq\\frac{nq(1-q)}{\\tau^2}$. A randomized algorithm whose analysis uses only this can be run with a pairwise independent sample space of size $O(n^2)$ (or even $O(n)$ for appropriate fields) and therefore derandomized by trying every point of the space.",
        "**An expander, computed.** The Paley graph on $\\mathbb Z_{13}$ joins $i$ and $j$ when $i-j$ is a nonzero square modulo $13$ (the squares are $\\{1,3,4,9,10,12\\}$): a $6$-regular graph on $13$ vertices. Its adjacency eigenvalues besides $6$ are $\\frac{-1\\pm\\sqrt{13}}2=1.303$ and $-2.303$, so the normalized second eigenvalue is $\\lambda=\\frac{2.303}6=0.384$. A numerical power iteration returns the same $2.3028$. A random $6$-regular graph would have about $\\frac{2\\sqrt5}6=0.75$ (for large $n$), so this small graph is a good expander.",
        "**The expander mixing lemma, checked.** For $2000$ random vertex subsets $S,T$ of this graph, the deviation $|e(S,T)-\\frac{6|S||T|}{13}|$ never exceeded $0.47$ times the bound $2.303\\sqrt{|S||T|}$: the number of edges between any two sets is close to what a random graph would have. This is what makes expanders behave randomly with respect to every pair of sets, and it follows from expanding $\\mathbb 1_S$ and $\\mathbb 1_T$ in the eigenbasis: the constant eigenvector gives the main term $\\frac{d|S||T|}n$ and all other eigenvalues are at most $\\lambda d$ in absolute value.",
        "**Walks that stay in a bad set.** Let $B$ be a set of $7$ of the $13$ vertices (density $\\mu=0.54$). The exact probability that a walk started at a uniform vertex of the graph stays in $B$ for $t$ steps is $0.209$ for $t=2$, $0.0515$ for $t=5$, $0.00497$ for $t=10$ and $4.6\\times10^{-5}$ for $t=20$, below the bound $(\\mu+\\lambda(1-\\mu))^t=0.512,0.188,0.035,0.0012$ and close to the value $\\mu^{t+1}=0.0011$ for $t=10$ of fully independent samples. The walk needs $\\log_213+t\\log_26=3.7+2.6t$ random bits against $3.7(t+1)$ for independent sampling; for large graphs ($n$-bit vertices) the saving is a factor of about $\\frac nt$.",
        "**Leftover hash lemma in numbers.** A source gives $n=1000$ bits with min-entropy $k=500$ (an adversary guesses it with probability at most $2^{-500}$). With a pairwise independent hash (seed about $2n$ bits) one can extract $m=k-2\\log\\frac1\\varepsilon$ bits within statistical distance $\\varepsilon$ of uniform: for $\\varepsilon=2^{-40}$, $m=500-80=420$ bits. The $80$ lost bits are the price of the security margin; the extracted $420$ bits are suitable as a key. A small-bias space for $n=10^6$ bits with bias $\\varepsilon=0.01$ needs only a seed of $2\\log_2(n/\\varepsilon)\\approx53$ bits.",
      ],
      example: [
        "**Random number generators in practice.** Operating systems collect entropy from hardware events and run an extractor/PRG (a hash or a stream cipher) to produce the random bytes used by cryptography; correct seeding is a real-world security issue.",
        "**Derandomized algorithms.** Deterministic primality testing (AKS) and Reingold's log-space connectivity are derandomizations of randomized algorithms; polynomial identity testing is the main problem for which randomized algorithms are known but deterministic ones are not.",
        "**Hashing and sketching.** Count-min sketches, Bloom filters and locality-sensitive hashing use pairwise or $k$-wise independent hash families whose analysis needs only limited independence, which makes them small and fast.",
      ],
      mistakes: [
        "Confusing a cryptographic PRG (fools all polynomial-time tests, must be efficient) with a derandomization PRG (fools a fixed class, may run in exponential time in the seed).",
        "Thinking pairwise independence implies full independence: three-wise or higher statistics can be far from random.",
        "Treating $\\mathsf{BPP}=\\mathsf P$ as proved: it follows from plausible hardness assumptions, but is open unconditionally.",
        "Feeding raw entropy directly into a cryptographic algorithm without an extractor: weak sources are biased and correlated.",
        "Using an expander walk's samples as if independent beyond the guarantees of the walk lemma.",
      ],
      formulas: [
        "PRG: $|\\Pr[T(G(U_d))=1]-\\Pr[T(U_n)=1]|\\leq\\varepsilon$ for all $T\\in\\mathcal C$",
        "pairwise independent hash: $h_{a,b}(x)=ax+b\\bmod p$, seed $2\\log p$ bits",
        "expander mixing: $|e(S,T)-\\frac{d|S||T|}n|\\leq\\lambda d\\sqrt{|S||T|}$",
        "walk stays in $B$ for $t$ steps: $\\lesssim(\\mu+\\lambda(1-\\mu))^t$",
        "leftover hash lemma: $m=k-2\\log\\frac1\\varepsilon$ extractable bits",
      ],
      deep: {
        intro: [
          "**Pseudorandomness against restricted classes.** Unconditionally, we know PRGs for weak models: **Nisan's generator** for space-bounded computation with seed $O(\\log^2n)$ (used to show $\\mathsf{RL}\\subseteq\\mathsf{SPACE}(\\log^2n)$), generators for $\\mathsf{AC}^0$ (seed $\\text{polylog}$ by Nisan and by Braverman's theorem that polylog-wise independence fools $\\mathsf{AC}^0$), for halfspaces and polynomial threshold functions, and for read-once branching programs (the best known seed is near $O(\\log^{3/2}n)$ by Saks-Zhou and later work).",
          "**Condensers, dispersers and the zoo of explicit objects.** **Dispersers**, **condensers**, **samplers**, list-decodable codes, **Ramsey graphs** and **randomness extractors** are all different views of the same expanding-graph structure; explicit optimal constructions exist for many (the Lubotzky-Phillips-Sarnak Ramanujan graphs, the Guruswami-Umans-Vadhan extractors) and are a major achievement of explicit combinatorial constructions.",
          "**Pseudorandomness and cryptography, and the limits.** One-way functions imply PRGs against polynomial-time adversaries (Håstad, Impagliazzo, Levin, Luby), and conversely, so cryptographic pseudorandomness is **equivalent** to one-way functions. Barriers such as natural proofs show that the hardness needed for derandomization is hard to prove: proving circuit lower bounds and derandomizing $\\mathsf{BPP}$ are intertwined problems.",
        ],
        key: [
          "**Nisan's PRG:** seed $O(\\log^2n)$ for space-bounded computation.",
          "**Ramanujan graphs, GUV extractors:** optimal explicit constructions.",
          "**One-way functions $\\Leftrightarrow$ cryptographic PRGs.**",
        ],
        example: [
          "**Nisan's generator.** A random walk of length $n^3$ on a branching program of width $n$ and length $n^3$ is fooled by seed $O(\\log^2n)$: for $n=100$ about $45$ bits.",
          "**Polylog independence and $\\mathsf{AC}^0$.** A depth-$d$ circuit of size $m$ is fooled by $(\\log m)^{O(d^2)}$-wise independent bits, a seed of polylogarithmic length.",
          "**Dispersers and Ramsey graphs.** An explicit graph on $2^n$ vertices with no clique or independent set of size $2^{n^{o(1)}}$ (a Ramsey graph) comes from a two-source disperser.",
        ],
        mistakes: [
          "Assuming explicit constructions match random objects in all parameters (many are still open).",
          "Confusing equivalence of PRGs and one-way functions (cryptographic setting) with derandomization hardness assumptions (circuit lower bounds).",
          "Ignoring that limited-independence PRGs fool only specific classes.",
        ],
        formulas: [
          "Nisan: seed $O(\\log^2n)$ for space-$S$ machines with $S=O(\\log n)$",
          "polylog$(m)$-wise independence fools $\\mathsf{AC}^0$ circuits of size $m$",
          "OWF $\\Leftrightarrow$ PRG (polynomial-time adversaries)",
        ],
      },
      quiz: [
        mc("Basics", "A pseudorandom generator stretches", "a short random seed into a long string that looks random to a class of tests", ["a long string into a short one", "no randomness", "a hash into a key"], "$G:\\{0,1\\}^d\\to\\{0,1\\}^n$."),
        mc("Basics", "Derandomization asks whether", "randomness is really needed for efficient computation ($\\mathsf{BPP}=\\mathsf P$?)", ["computers can be random", "$\\mathsf P=\\mathsf{NP}$", "keys can be short"], "Via PRGs with logarithmic seed."),
        mc("Key ideas", "A pairwise independent hash $h(x)=ax+b\\bmod p$ needs about", "$2\\log p$ random bits", ["$p\\log p$ bits", "$1$ bit", "$p$ bits"], "Versus a fully random function."),
        mc("Key ideas", "The expander mixing lemma says that the edges between sets $S,T$ are close to", "$d|S||T|/n$, what a random graph would give", ["$0$", "$|S|+|T|$", "$d^2$"], "Error $\\lambda d\\sqrt{|S||T|}$."),
        mc("Worked examples", "For $p=7$ the $49$ choices of $(a,b)$ map $(x,y)=(2,5)$ onto pairs", "uniformly: each of the $49$ pairs occurs exactly once", ["only $7$ pairs", "never", "randomly"], "A bijection."),
        mc("Worked examples", "The Paley graph on $\\mathbb Z_{13}$ has normalized second eigenvalue about", "$0.38$", ["$0.99$", "$0$", "$1$"], "$2.303/6$."),
        mc("Worked examples", "From $n=1000$ bits with min-entropy $500$ and $\\varepsilon=2^{-40}$ one can extract about", "$420$ bits", ["$1000$ bits", "$500$ bits", "$80$ bits"], "$k-2\\log(1/\\varepsilon)$.", true),
        mc("Theory and proofs", "To derandomize with a PRG of seed length $O(\\log n)$ we", "run the algorithm on all polynomially many seeds and take the majority", ["use one seed", "add a random bit", "use a quantum computer"], "$2^{O(\\log n)}=\\text{poly}(n)$."),
        mc("Theory and proofs", "The hardness-versus-randomness theorem needs a function in $\\mathsf E$ that", "requires exponential-size circuits", ["is easy", "is in $\\mathsf P$", "is random"], "Impagliazzo-Wigderson."),
        mc("Theory and proofs", "A walk on an expander reuses randomness because", "consecutive vertices need only $\\log d$ new bits yet visit sets with nearly random frequency", ["it is deterministic", "all vertices are equal", "the graph is complete"], "Chernoff-type bounds for walks.", true),
        mc("Common mistakes", "Pairwise independence", "does not imply three-wise or full independence", ["implies full independence", "is the same as uniform", "needs no seed"], "Higher moments may differ."),
        mc("Common mistakes", "Using raw physical entropy as a key without an extractor is risky because", "it is biased and correlated", ["it is too long", "it is encrypted", "it is public"], "Extract first."),
        mc("Common mistakes", "$\\mathsf{BPP}=\\mathsf P$ is", "implied by plausible hardness assumptions but not proved", ["proved", "disproved", "equivalent to $\\mathsf P=\\mathsf{NP}$"], "Open unconditionally.", true),
        mc("Quick reference", "Reingold's theorem shows that undirected connectivity is in", "logarithmic space ($\\mathsf{SL}=\\mathsf L$)", ["$\\mathsf{NP}$-complete", "$\\mathsf{PSPACE}$ only", "linear space only"], "A derandomized random walk."),
        mc("Quick reference", "Nisan's generator fools space-bounded computation with seed", "$O(\\log^2n)$", ["$O(1)$", "$O(n)$", "$O(\\log\\log n)$"], "Giving $\\mathsf{RL}\\subseteq\\mathsf{SPACE}(\\log^2n)$."),
      ],
    },
  );

  // ---- Quantum algorithms: Grover probabilities; Shor period finding. ----
  const groverBars = (() => {
    const c = chart({ x: [0, 6], y: [0, 1.15], pad: { l: 46, r: 16, t: 24, b: 56 } });
    const vals = [0.125, 0.781, 0.945, 0.330, 0.012];
    let inner = c.axes({ ylabel: "P(measure the marked item)", origin: false, yticks: [[0.5], [1]] });
    vals.forEach((v, k) => {
      inner += c.rect(k + 0.6, 0, k + 1.4, v, k === 2 ? "fg-fill-c" : "fg-fill-a") + c.text(k + 1, v + 0.06, String(v), label("fg-t", "middle", 12));
      inner += FG.text(c.X(k + 1), c.h - 36, "k = " + k, { cls: "fg-tm", size: 11, anchor: "middle" });
    });
    inner += FG.text(c.X(3), c.h - 12, "Grover, N = 8: stop at k = 2 (sin²((2k+1)θ)); more iterations overshoot", { cls: "fg-tc", size: 11, anchor: "middle" });
    return c.wrap(inner, "Bar chart of the success probability of Grover's algorithm with eight items after 0 to 4 iterations: 0.125, 0.781, 0.945, 0.330 and 0.012; the best is two iterations and further iterations overshoot");
  })();
  const shor = (() => {
    let inner = text(240, 16, "Shor on N = 15 with a = 7 and Q = 16", label("fg-ta", "middle", 13));
    inner += text(24, 44, "7^x mod 15:", label("fg-tm", "start", 11));
    [1, 7, 4, 13, 1, 7, 4, 13].forEach((v, i) => { inner += rect(100 + i * 44, 30, 40, 22, i % 4 === 0 ? "fg-fill-b" : "fg-fill-a", 4) + text(120 + i * 44, 45, String(v), label("fg-t", "middle", 12)); });
    inner += text(24, 80, "period r = 4: x in {0, 4, 8, 12} give the value 1", label("fg-t", "start", 11));
    inner += text(24, 104, "measure y after the QFT:", label("fg-tm", "start", 11));
    const base = 190; const x0 = 40;
    for (let y = 0; y < 16; y++) {
      const peak = y % 4 === 0;
      inner += rect(x0 + y * 26, base - (peak ? 60 : 1), 20, peak ? 60 : 1, peak ? "fg-fill-c" : "fg-box", 2);
      inner += text(x0 + y * 26 + 10, base + 14, String(y), label("fg-tm", "middle", 10));
      if (peak) inner += text(x0 + y * 26 + 10, base - 66, "0.25", label("fg-tc", "middle", 10));
    }
    inner += text(240, 226, "y = 4 gives 4/16 = 1/4, so r = 4;  gcd(7²-1, 15) = 3 and gcd(7²+1, 15) = 5", label("fg-t", "middle", 11));
    return FG.svg(inner, "Shor's algorithm for N equals 15 and a equals 7: the sequence of powers 1,7,4,13 repeats with period 4, and after the quantum Fourier transform the measurement outcomes are y equal 0, 4, 8 and 12 with probability one quarter each; the outcome 4 gives r equals 4 and the factors 3 and 5", { w: 480, h: 240 });
  })();
  FIGURES["quantum-algorithms-grover-shor-period-finding-bqp"] = [
    { section: "Key ideas", caption: "Grover search: the success probability rises, then overshoots.", svg: groverBars },
    { section: "Worked examples", caption: "Period finding: interference leaves only multiples of Q/r.", svg: shor },
  ];

  // ---- Fine-grained complexity: the map of hypotheses; SAT to OV. ----
  const hypoMap = (() => {
    const box = (x, y, w, str, cls) => rect(x - w / 2, y - 15, w, 30, cls, 6) + text(x, y + 5, str, label("fg-t", "middle", 11));
    let inner = text(240, 14, "conditional lower bounds: hypotheses and what follows", label("fg-ta", "middle", 12));
    inner += box(70, 50, 120, "SETH", "fg-fill-b") + box(240, 50, 120, "3SUM hypothesis", "fg-fill-b") + box(410, 50, 120, "APSP hypothesis", "fg-fill-b");
    inner += arrow(70, 66, 70, 96, "fg-ink") + arrow(240, 66, 240, 96, "fg-ink") + arrow(410, 66, 410, 96, "fg-ink");
    inner += box(70, 112, 120, "Orthogonal Vectors", "fg-fill-a") + box(240, 112, 120, "3SUM-hard problems", "fg-fill-a") + box(410, 112, 120, "negative triangle", "fg-fill-a");
    inner += arrow(70, 128, 70, 158, "fg-ink") + arrow(240, 128, 240, 158, "fg-ink") + arrow(410, 128, 410, 158, "fg-ink");
    inner += box(70, 174, 130, "edit distance, LCS", "fg-fill-c") + box(240, 174, 130, "collinear points", "fg-fill-c") + box(410, 174, 130, "min-plus product", "fg-fill-c");
    inner += text(70, 206, "n^2 lower bound", label("fg-tc", "middle", 10)) + text(240, 206, "n^2 lower bound", label("fg-tc", "middle", 10)) + text(410, 206, "n^3 lower bound", label("fg-tc", "middle", 10));
    return FG.svg(inner, "A map of fine-grained complexity: SETH implies hardness of Orthogonal Vectors and then edit distance and longest common subsequence, the 3SUM hypothesis gives quadratic lower bounds for geometric problems such as collinear points, and the APSP hypothesis gives cubic lower bounds for negative triangle and min-plus product", { w: 480, h: 220 });
  })();
  const satToOv = (() => {
    let inner = text(240, 16, "CNF-SAT with n = 40 variables and m clauses", label("fg-ta", "middle", 13));
    inner += rect(30, 30, 420, 30, "fg-fill-a", 6) + text(240, 50, "split the variables: first 20 | last 20", label("fg-t", "middle", 12));
    inner += arrow(120, 62, 120, 88, "fg-ink") + arrow(360, 62, 360, 88, "fg-ink");
    inner += rect(30, 90, 180, 46, "fg-fill-b", 6) + text(120, 110, "2^20 vectors u_α in {0,1}^m", label("fg-t", "middle", 11)) + text(120, 126, "u_α[j] = 0 iff α satisfies clause j", label("fg-tm", "middle", 10));
    inner += rect(270, 90, 180, 46, "fg-fill-b", 6) + text(360, 110, "2^20 vectors v_β in {0,1}^m", label("fg-t", "middle", 11)) + text(360, 126, "v_β[j] = 0 iff β satisfies clause j", label("fg-tm", "middle", 10));
    inner += text(240, 162, "satisfiable  ⇔  some pair has u_α · v_β = 0", label("fg-tc", "middle", 13));
    inner += text(240, 186, "N = 2^20 ≈ 10^6 per side: N² = 2^40 pairs = brute force", label("fg-t", "middle", 11));
    inner += text(240, 206, "an N^(2-ε) algorithm for OV would give SAT in 2^((1-ε/2)n): refutes SETH", label("fg-tb", "middle", 11));
    return FG.svg(inner, "The reduction from CNF-SAT to Orthogonal Vectors: split the variables into two halves, make one vector for each assignment of each half, and the formula is satisfiable exactly when some pair of vectors is orthogonal; a faster algorithm for orthogonal vectors would refute the strong exponential time hypothesis", { w: 480, h: 220 });
  })();
  FIGURES["fine-grained-complexity-seth-3sum-apsp-orthogonal-vectors"] = [
    { section: "Key ideas", caption: "Three hypotheses organize the polynomial-time problems.", svg: hypoMap },
    { section: "Worked examples", caption: "SAT reduces to Orthogonal Vectors by splitting the variables.", svg: satToOv },
  ];

  // ---- Property testing: the BLR test; rejection probability against distance. ----
  const blr = (() => {
    let inner = text(240, 16, "BLR linearity test: three queries", label("fg-ta", "middle", 13));
    [[100, "x"], [240, "y"], [380, "x ⊕ y"]].forEach(([cx, s]) => { inner += circle(cx, 62, 24, "fg-fill-a") + text(cx, 67, s, label("fg-t", "middle", 13)); inner += arrow(cx, 88, cx, 112, "fg-ink"); inner += rect(cx - 46, 114, 92, 30, "fg-fill-b", 6) + text(cx, 134, "f(" + s + ")", label("fg-t", "middle", 12)); });
    inner += text(240, 176, "accept iff  f(x) ⊕ f(y) = f(x ⊕ y)", label("fg-t", "middle", 13));
    inner += text(240, 198, "linear functions always pass;  ε-far functions fail with probability ≥ ε", label("fg-tc", "middle", 11));
    inner += text(240, 218, "O(1/ε) repetitions: independent of the table size 2^n", label("fg-tm", "middle", 11));
    return FG.svg(inner, "The Blum-Luby-Rubinfeld linearity test: pick random x and y, query f at x, y and x xor y, and accept if f(x) xor f(y) equals f(x xor y); linear functions always pass and functions far from linear fail with probability at least epsilon", { w: 480, h: 230 });
  })();
  const blrRates = (() => {
    const c = chart({ x: [0, 0.12], y: [0, 0.3], pad: { l: 50, r: 16, t: 24, b: 44 } });
    let inner = c.axes({ xlabel: "fraction ε of entries corrupted", ylabel: "P(test rejects)", origin: false, xticks: [[0, "0"], [0.02, "2%"], [0.05, "5%"], [0.1, "10%"]], yticks: [[0.1], [0.2], [0.3]] });
    inner += c.line(0, 0, 0.12, 0.12, "fg-c", true) + c.text(0.1, 0.095, "guaranteed ≥ ε", label("fg-tc", "start", 10));
    const data = [[0.02, 0.057], [0.05, 0.136], [0.1, 0.243]];
    for (let i = 0; i < data.length - 1; i++) inner += c.line(data[i][0], data[i][1], data[i + 1][0], data[i + 1][1], "fg-a");
    inner += c.line(0, 0, data[0][0], data[0][1], "fg-a");
    data.forEach(([e, r]) => { inner += c.point(e, r, "fg-dot", 4.5) + c.text(e + 0.003, r + 0.015, String(r), label("fg-tb", "start", 11)); });
    inner += c.text(0.002, 0.27, "simulation: about 3ε", label("fg-ta", "start", 11));
    return c.wrap(inner, "Chart of the rejection probability of the BLR test against the fraction of corrupted entries: simulated values 0.057 at two percent, 0.136 at five percent and 0.243 at ten percent, all above the guaranteed line equal to epsilon");
  })();
  FIGURES["property-testing-sublinear-algorithms-linearity-sortedness-graphs"] = [
    { section: "Key ideas", caption: "Three queries test whether a huge table is linear.", svg: blr },
    { section: "Worked examples", caption: "Simulated rejection rates are about 3ε, above the guarantee.", svg: blrRates },
  ];

  // ---- Pseudorandomness: PRG picture; walks on an expander. ----
  const prg = (() => {
    let inner = text(240, 16, "a pseudorandom generator", label("fg-ta", "middle", 13));
    inner += rect(30, 50, 110, 40, "fg-fill-a", 6) + text(85, 74, "seed: d bits", label("fg-t", "middle", 12)) + text(85, 44, "truly random", label("fg-tm", "middle", 10));
    inner += arrow(142, 70, 188, 70, "fg-ink") + rect(190, 50, 100, 40, "fg-fill-b", 6) + text(240, 74, "G", label("fg-t", "middle", 15));
    inner += arrow(292, 70, 338, 70, "fg-ink") + rect(340, 50, 120, 40, "fg-fill-c", 6) + text(400, 74, "n bits, n >> d", label("fg-t", "middle", 12)) + text(400, 44, "looks random", label("fg-tm", "middle", 10));
    inner += text(240, 122, "no test in the class tells G(seed) from n truly random bits (advantage ≤ ε)", label("fg-t", "middle", 11));
    inner += text(240, 146, "derandomization: d = O(log n)  →  try all 2^d = poly(n) seeds, take the majority", label("fg-tc", "middle", 11));
    inner += text(240, 170, "hardness vs randomness: a function needing exponential-size circuits gives such a G", label("fg-tb", "middle", 11));
    inner += text(240, 194, "cryptographic PRGs ⇔ one-way functions", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A pseudorandom generator expands a short truly random seed of d bits into n bits that look random to a class of tests; with a logarithmic seed one can try all seeds and derandomize an algorithm, and hard functions give such generators", { w: 480, h: 206 });
  })();
  const walk = (() => {
    const c = chart({ x: [0, 21], y: [-5.9, 0.3], pad: { l: 50, r: 16, t: 24, b: 40 } });
    const ts = [1, 2, 5, 10, 20];
    const exact = [0.3333, 0.2094, 0.05146, 0.00497, 0.0000463];
    const bound = [0.7156, 0.5121, 0.1876, 0.03521, 0.001240];
    const indep = [0.2899, 0.1561, 0.02437, 0.001103, 0.00000226];
    const series = (v, cls) => { let s = ""; for (let i = 0; i < ts.length - 1; i++) s += c.line(ts[i], Math.log10(v[i]), ts[i + 1], Math.log10(v[i + 1]), cls); ts.forEach((t, i) => { s += c.point(t, Math.log10(v[i]), "fg-dot", 3.5); }); return s; };
    let inner = c.axes({ xlabel: "walk length t", ylabel: "log10 P(walk stays in B)", origin: false, xticks: [[0], [5], [10], [15], [20]], yticks: [[0], [-2], [-4]] });
    inner += series(bound, "fg-b") + series(exact, "fg-a") + series(indep, "fg-c");
    inner += c.text(4, -0.3, "bound (μ+λ(1-μ))^t", label("fg-tb", "start", 10)) + c.text(12.5, -2.1, "exact walk on the Paley graph", label("fg-ta", "start", 10)) + c.text(11, -3.8, "independent samples μ^(t+1)", label("fg-tc", "start", 10));
    return c.wrap(inner, "Chart on a logarithmic scale of the probability that a random walk on the 13-vertex Paley expander stays inside a set of density 0.54 for t steps: the exact values lie below the expander walk bound and close to the values for fully independent samples");
  })();
  FIGURES["pseudorandomness-prgs-derandomization-expanders-extractors"] = [
    { section: "Key ideas", caption: "A PRG turns a short seed into many bits that fool a class of tests.", svg: prg },
    { section: "Worked examples", caption: "A walk on an expander behaves almost like independent samples.", svg: walk },
  ];
})();
