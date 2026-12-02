// Free-response questions for guides added after the first library (batch 83: mathematics, undergraduate, Elementary number theory).

(() => {
  Object.assign(FREE_RESPONSE, {
    "chinese-remainder-theorem-simultaneous-congruences-construction-noncoprime-moduli": [
      fr(
        "(a) State the Chinese Remainder Theorem. (b) Solve $x\\equiv2\\pmod3$, $x\\equiv3\\pmod5$, $x\\equiv2\\pmod7$. (c) Why is the solution unique only modulo $105$?",
        "**(a)** If $m_1,\\ldots,m_k$ are pairwise coprime, the system $x\\equiv a_i\\pmod{m_i}$ has a solution, and it is unique modulo $M=m_1\\cdots m_k$.",
        "**(b)** $M=105$, $M_i=35,21,15$ with inverses $y_i=2,1,1$. $x=2\\cdot35\\cdot2+3\\cdot21\\cdot1+2\\cdot15\\cdot1=233\\equiv23\\pmod{105}$.",
        "**(c)** Two solutions differ by a number divisible by $3$, $5$ and $7$, hence by their product $105$ (they are coprime); adding $105$ to a solution gives another.",
      ),
      fr(
        "(a) Solve $x\\equiv4\\pmod6$, $x\\equiv10\\pmod{15}$. (b) Show $x\\equiv1\\pmod4$, $x\\equiv2\\pmod6$ has no solution. (c) How many solutions has $x^2\\equiv1\\pmod{105}$?",
        "**(a)** Both congruences give $1$ modulo $3$, so a solution exists, unique modulo $\\operatorname{lcm}(6,15)=30$: $x=4+6t$, $6t\\equiv6\\pmod{15}$ gives $t\\equiv1\\pmod5$, so $x\\equiv10\\pmod{30}$.",
        "**(b)** The first forces $x$ odd and the second forces $x$ even, a contradiction (they disagree modulo $\\gcd=2$).",
        "**(c)** By the CRT, $x\\equiv\\pm1$ modulo each of $3,5,7$, so $2^3=8$ solutions: $1,29,34,41,64,71,76,104$.",
      ),
    ],
    "fermats-little-theorem-eulers-theorem-orders-primitive-roots-fast-exponentiation": [
      fr(
        "(a) State Fermat's little theorem and Euler's theorem. (b) Compute $2^{100}\\bmod13$. (c) Find the last digit of $7^{2023}$.",
        "**(a)** If $p$ is prime and $p\\nmid a$, then $a^{p-1}\\equiv1\\pmod p$. If $\\gcd(a,n)=1$, then $a^{\\varphi(n)}\\equiv1\\pmod n$.",
        "**(b)** $2^{12}\\equiv1$ and $100=8\\cdot12+4$, so $2^{100}\\equiv2^4=16\\equiv3\\pmod{13}$.",
        "**(c)** $\\varphi(10)=4$ and $2023\\equiv3\\pmod4$, so $7^{2023}\\equiv7^3=343\\equiv3\\pmod{10}$: the last digit is $3$.",
      ),
      fr(
        "(a) Prove Fermat's little theorem. (b) Find the order of each element modulo $7$ and the primitive roots. (c) Why does $2^{340}\\equiv1\\pmod{341}$ not prove $341$ is prime?",
        "**(a)** The numbers $a,2a,\\ldots,(p-1)a$ are distinct and nonzero modulo $p$, hence a rearrangement of $1,\\ldots,p-1$. Multiplying, $a^{p-1}(p-1)!\\equiv(p-1)!$, and cancelling $(p-1)!$ gives $a^{p-1}\\equiv1$.",
        "**(b)** The orders of $1,\\ldots,6$ are $1,3,6,3,6,2$. The primitive roots (order $6$) are $3$ and $5$.",
        "**(c)** $341=11\\cdot31$ is composite, yet $2^{340}\\equiv1\\pmod{341}$ (a pseudoprime to base $2$). Other bases such as $3$ ($3^{340}\\equiv56$) expose it; the test can only prove compositeness.",
      ),
    ],
    "quadratic-residues-legendre-symbol-eulers-criterion-quadratic-reciprocity": [
      fr(
        "(a) List the quadratic residues modulo $13$. (b) State Euler's criterion and use it to decide whether $3$ is a square modulo $7$. (c) Why are exactly half of the nonzero residues squares?",
        "**(a)** $\\{1,3,4,9,10,12\\}$, from $1^2,\\ldots,6^2\\equiv1,4,9,3,12,10$.",
        "**(b)** $\\left(\\frac ap\\right)\\equiv a^{(p-1)/2}\\pmod p$. For $a=3$, $p=7$: $3^3=27\\equiv-1$, so $3$ is not a square modulo $7$.",
        "**(c)** $x^2\\equiv y^2$ iff $x\\equiv\\pm y$, so $x$ and $p-x$ give the same square and there are $\\frac{p-1}2$ distinct nonzero squares.",
      ),
      fr(
        "(a) State quadratic reciprocity. (b) Decide whether $5$ is a square modulo $29$ and find its roots. (c) How many solutions has $x^2\\equiv1\\pmod{15}$ and what are they?",
        "**(a)** For distinct odd primes $p,q$: $\\left(\\frac pq\\right)\\left(\\frac qp\\right)=(-1)^{\\frac{p-1}2\\cdot\\frac{q-1}2}$.",
        "**(b)** $29\\equiv1\\pmod4$, so $\\left(\\frac5{29}\\right)=\\left(\\frac{29}5\\right)=\\left(\\frac45\\right)=1$. The roots are $11$ and $18$ ($11^2=121=4\\cdot29+5$).",
        "**(c)** Four: by the CRT, $\\pm1$ modulo $3$ and $\\pm1$ modulo $5$ give $1,4,11,14$.",
      ),
    ],
    "diophantine-equations-linear-pythagorean-triples-sums-of-squares-pell-descent": [
      fr(
        "(a) Solve $12x+18y=30$ in integers. (b) How many nonnegative solutions does $3x+5y=100$ have? (c) What is the largest amount that cannot be formed from coins of $3$ and $5$?",
        "**(a)** $\\gcd=6\\mid30$. A solution is $(-5,5)$, so all solutions are $x=-5+3t$, $y=5-2t$.",
        "**(b)** $y\\equiv2\\pmod3$ with $0\\le y\\le20$ gives $y=2,5,8,11,14,17,20$: seven solutions.",
        "**(c)** $3\\cdot5-3-5=7$.",
      ),
      fr(
        "(a) Generate four primitive Pythagorean triples. (b) Show $x^2+y^2=2023$ has no integer solution. (c) Find three solutions of $x^2-2y^2=1$.",
        "**(a)** $(m,n)=(2,1),(3,2),(4,1),(4,3)$ give $(3,4,5),(5,12,13),(15,8,17),(7,24,25)$.",
        "**(b)** Squares are $0$ or $1$ modulo $4$, so $x^2+y^2\\in\\{0,1,2\\}\\pmod4$, but $2023\\equiv3\\pmod4$.",
        "**(c)** $(3,2),(17,12),(99,70)$, each from the previous by multiplying by $3+2\\sqrt2$; for instance $17^2-2\\cdot12^2=289-288=1$.",
      ),
    ],
    "rsa-cryptography-key-generation-correctness-crt-decryption-attacks-padding": [
      fr(
        "(a) Describe RSA key generation. (b) For $p=61$, $q=53$, $e=17$ find $n$, $\\varphi(n)$ and verify $d=2753$. (c) Encrypt $m=65$ and say how to decrypt.",
        "**(a)** Choose primes $p,q$; $n=pq$; $\\varphi=(p-1)(q-1)$; $e$ coprime to $\\varphi$; $d\\equiv e^{-1}\\pmod\\varphi$. Public key $(n,e)$, private key $d$.",
        "**(b)** $n=3233$, $\\varphi=60\\cdot52=3120$, and $17\\cdot2753=46801=15\\cdot3120+1$, so $ed\\equiv1\\pmod{\\varphi}$.",
        "**(c)** $c=65^{17}\\bmod3233=2790$. Decrypt with $m=2790^{2753}\\bmod3233=65$.",
      ),
      fr(
        "(a) Prove RSA decryption works when $\\gcd(m,n)=1$. (b) Explain why textbook RSA needs padding. (c) How can Fermat's method factor $3233$?",
        "**(a)** $ed=1+k\\varphi(n)$, so $m^{ed}=m\\cdot(m^{\\varphi(n)})^k\\equiv m\\cdot1=m\\pmod n$ by Euler's theorem.",
        "**(b)** Textbook RSA is deterministic (equal messages give equal ciphertexts) and malleable, and with a small $e$ a short message is recovered by an integer root. Padding such as OAEP adds randomness and structure.",
        "**(c)** $57^2-3233=16=4^2$, so $3233=(57-4)(57+4)=53\\cdot61$; this works because $p$ and $q$ are close.",
      ),
    ],
  });
})();
