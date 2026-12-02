// Built-in topics (Mathematics, undergraduate, Elementary number theory, part 1): the Chinese Remainder Theorem;
// Fermat's little theorem and Euler's theorem; quadratic residues.
(() => {
  const { text, arrow, circle, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "chinese-remainder-theorem-simultaneous-congruences-construction-noncoprime-moduli",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "The Chinese Remainder Theorem: Simultaneous Congruences, Construction and Non-Coprime Moduli",
      keywords: ["chinese remainder theorem for coprime moduli", "solving simultaneous congruences", "simultaneous congruences", "systems of congruences", "solve simultaneous congruences", "system of linear congruences", "crt construction with modular inverses", "x congruent to 2 mod 3 and 3 mod 5", "congruences with non coprime moduli", "ring isomorphism z mod mn", "counting solutions of x squared congruent 1 mod n", "sun tzu remainder problem", "chinese remainder theorem speedup", "garner's algorithm", "garners algorithm"],
      intro: [
        "A general who wants to count soldiers has them line up in rows of $3$, then rows of $5$, then rows of $7$, and writes down only the leftovers. Can the leftovers alone determine the number? The **Chinese Remainder Theorem** (CRT) says yes: when the row lengths share no common factor, the leftovers determine the count uniquely up to the product of the lengths.",
        "In modern terms, a system of congruences with pairwise coprime moduli always has exactly one solution modulo the product. This lets you split a big modular problem into several small ones, solve each separately, and combine the answers, which is how fast implementations of RSA and big-integer arithmetic work.",
        "This guide states the theorem, gives the standard construction with modular inverses, treats moduli that are not coprime, and explains the ring-theoretic meaning and its uses.",
      ],
      key: [
        "**The theorem.** If $m_1,\\ldots,m_k$ are pairwise coprime and $M=m_1\\cdots m_k$, then for any $a_1,\\ldots,a_k$ the system $x\\equiv a_i\\pmod{m_i}$ has a solution, unique modulo $M$.",
        "**Sun Tzu's problem.** $x\\equiv2\\pmod3$, $x\\equiv3\\pmod5$, $x\\equiv2\\pmod7$ has the unique solution $x\\equiv23\\pmod{105}$.",
        "**The construction.** Let $M_i=M/m_i$ and $y_i\\equiv M_i^{-1}\\pmod{m_i}$. Then $x=\\sum a_iM_iy_i$ is a solution. For Sun Tzu's problem $M_i=35,21,15$ and $y_i=2,1,1$, so $x=2\\cdot35\\cdot2+3\\cdot21\\cdot1+2\\cdot15\\cdot1=233\\equiv23\\pmod{105}$.",
        "**Two congruences by substitution.** For $x\\equiv2\\pmod3$ and $x\\equiv3\\pmod5$, write $x=3+5t$; then $3+5t\\equiv2\\pmod3$ gives $2t\\equiv2$, so $t\\equiv1\\pmod3$ and $x\\equiv8\\pmod{15}$.",
        "**Moduli that are not coprime.** A system $x\\equiv a\\pmod m$, $x\\equiv b\\pmod n$ is solvable exactly when $a\\equiv b\\pmod{\\gcd(m,n)}$, and then the solution is unique modulo $\\operatorname{lcm}(m,n)$. For $x\\equiv4\\pmod6$ and $x\\equiv10\\pmod{15}$ (both $\\equiv1\\pmod3$): $x\\equiv10\\pmod{30}$. For $x\\equiv1\\pmod4$ and $x\\equiv2\\pmod6$: no solution, since $1\\not\\equiv2\\pmod2$.",
        "**The ring picture.** The map $x\\mapsto(x\\bmod m_1,\\ldots,x\\bmod m_k)$ is a bijection from $\\mathbb Z/M$ to $\\mathbb Z/m_1\\times\\cdots\\times\\mathbb Z/m_k$ that respects addition and multiplication. Calculations can be done in each coordinate separately.",
        "**Counting solutions.** The equation $x^2\\equiv1\\pmod{105}$ becomes $x\\equiv\\pm1$ modulo each of $3,5,7$, giving $2\\cdot2\\cdot2=8$ solutions: $1,29,34,41,64,71,76,104$. Also $\\varphi(mn)=\\varphi(m)\\varphi(n)$ for coprime $m,n$.",
      ],
      theory: [
        "**Why a solution exists.** In the construction, $M_iy_i\\equiv1\\pmod{m_i}$ and $M_iy_i\\equiv0\\pmod{m_j}$ for $j\\ne i$ (since $m_j\\mid M_i$). So $x=\\sum a_iM_iy_i$ is $\\equiv a_i$ modulo $m_i$. The inverse $y_i$ exists because $M_i$ is coprime to $m_i$.",
        "**Why it is unique modulo $M$.** If $x$ and $x'$ are both solutions, then each $m_i$ divides $x-x'$. Since the $m_i$ are pairwise coprime, their product $M$ divides $x-x'$.",
        "**Why the gcd condition is needed.** If $x\\equiv a\\pmod m$ and $x\\equiv b\\pmod n$, then $x\\equiv a$ and $x\\equiv b$ modulo $d=\\gcd(m,n)$, which forces $a\\equiv b\\pmod d$. Conversely, when this holds, write $x=a+mt$ and solve $mt\\equiv b-a\\pmod n$, which is solvable exactly when $d\\mid b-a$.",
        "**Units and counting.** Because $\\mathbb Z/M\\cong\\prod\\mathbb Z/m_i$ as rings, the invertible elements correspond too, so $\\varphi(M)=\\prod\\varphi(m_i)$. For $15$: $\\varphi(15)=2\\cdot4=8$.",
      ],
      proofs: [
        "**Checking Sun Tzu's answer.** $23=3\\cdot7+2$, $23=5\\cdot4+3$, $23=7\\cdot3+2$: the remainders are $2,3,2$. Another solution would differ by a multiple of $105$, so $128$ and $-82$ also work but are the same class.",
        "**Verifying the inverses.** $35\\equiv2\\pmod3$ and $2\\cdot2=4\\equiv1$, so $y_1=2$. $21\\equiv1\\pmod5$ so $y_2=1$. $15\\equiv1\\pmod7$ so $y_3=1$.",
        "**A non-coprime system.** For $x\\equiv4\\pmod6$ and $x\\equiv10\\pmod{15}$: $x=4+6t$ and $4+6t\\equiv10\\pmod{15}$ gives $6t\\equiv6$, i.e. $2t\\equiv2\\pmod5$, so $t\\equiv1\\pmod5$ and $x=10+30s$. Check: $10=6+4$ and $10\\bmod15=10$.",
        "**An inconsistent system.** If $x\\equiv1\\pmod4$ then $x$ is odd, but $x\\equiv2\\pmod6$ forces $x$ even. No $x$ can satisfy both.",
        "**Solving $x^2\\equiv1\\pmod{105}$.** The solutions are determined by the signs modulo $3,5,7$. For example, the sign choice $(+,-,-)$ means $x\\equiv1\\pmod3$, $x\\equiv-1\\pmod5$, $x\\equiv-1\\pmod7$, giving $x=34$, and indeed $34^2=1156=11\\cdot105+1$.",
        "**Componentwise arithmetic.** $23\\leftrightarrow(2,3,2)$ and $5\\leftrightarrow(2,0,5)$. Multiplying coordinate by coordinate gives $(4,0,10)\\equiv(1,0,3)$, which corresponds to $x=10$. Indeed $23\\cdot5=115\\equiv10\\pmod{105}$.",
      ],
      example: [
        "**Fast RSA decryption.** The private-key computation modulo $n=pq$ is done separately modulo $p$ and modulo $q$ with exponents half as large, then combined with the CRT; this is about four times faster and is used in almost every implementation.",
        "**Calendars and cycles.** Events that repeat every $7$ days and every $28$ days align according to the CRT; planetary conjunctions and rotas with several periods are the same structure.",
        "**Big-integer computation.** A large number can be represented by its residues modulo several small primes, arithmetic done on the small residues, and the answer recovered by the CRT (Garner's algorithm).",
      ],
      mistakes: [
        "Applying the theorem when the moduli are not pairwise coprime without checking the gcd condition.",
        "Forgetting that the solution is unique only modulo the product $M$ (or the lcm), not as a single number.",
        "Using $M_i^{-1}$ modulo $M$ instead of modulo $m_i$.",
        "Assuming a non-coprime system always has a solution, or that the answer is modulo the product rather than the lcm.",
        "Combining congruences one at a time but forgetting to update the modulus to the lcm after each step.",
      ],
      formulas: [
        "$x\\equiv a_i\\pmod{m_i}$, $m_i$ pairwise coprime $\\Rightarrow$ unique $x\\bmod M$",
        "$x=\\sum a_iM_iy_i,\\ M_i=M/m_i,\\ M_iy_i\\equiv1\\pmod{m_i}$",
        "non-coprime: solvable iff $a\\equiv b\\pmod{\\gcd(m,n)}$; modulus $\\operatorname{lcm}(m,n)$",
        "$\\mathbb Z/M\\cong\\prod\\mathbb Z/m_i$",
        "$\\varphi(mn)=\\varphi(m)\\varphi(n)$ for coprime $m,n$",
      ],
      deep: {
        intro: [
          "**Garner's algorithm.** To recover $x$ from residues, compute it in mixed radix form $x=c_1+c_2m_1+c_3m_1m_2+\\cdots$ one coefficient at a time. It avoids large intermediate numbers and is the standard way to implement the CRT in software.",
          "**CRT in polynomial rings.** The same theorem holds for polynomials with pairwise coprime moduli; it underlies Lagrange interpolation, where $f(x)\\equiv y_i\\pmod{x-x_i}$ determines $f$ modulo $\\prod(x-x_i)$.",
          "**Secret sharing.** Mignotte's and Asmuth-Bloom's schemes share a secret as residues modulo several pairwise coprime numbers; any $t$ shares reconstruct it by the CRT, while fewer reveal almost nothing.",
        ],
        key: [
          "**Garner's algorithm** builds the answer in mixed radix.",
          "**Polynomial CRT** gives Lagrange interpolation.",
          "**Secret sharing** uses residues as shares.",
        ],
        example: [
          "**Mixed radix.** For moduli $3,5,7$: $23=2+2\\cdot3+1\\cdot15$, so the coefficients are $c_1=2$, $c_2=2$, $c_3=1$.",
          "**Interpolation.** A quadratic through three points is its residue modulo $(x-x_1)(x-x_2)(x-x_3)$.",
          "**Shares.** A secret split into residues modulo $3,5,7$ needs all three shares to pin down a number below $105$.",
        ],
        mistakes: [
          "Using non-coprime moduli in a secret sharing scheme.",
          "Forgetting that interpolation needs distinct points.",
          "Believing fewer shares than the threshold are completely useless without checking the scheme.",
        ],
        formulas: [
          "$x=c_1+c_2m_1+c_3m_1m_2+\\cdots$",
          "$f\\equiv y_i\\pmod{x-x_i}$",
          "$t$ shares reconstruct the secret",
        ],
      },
      quiz: [
        mc("Basics", "The Chinese Remainder Theorem needs the moduli to be", "pairwise coprime", ["all prime", "all equal", "all even"], "Their product is then the modulus of the answer."),
        mc("Basics", "The solution of $x\\equiv2\\pmod3$, $x\\equiv3\\pmod5$, $x\\equiv2\\pmod7$ is", "$x\\equiv23\\pmod{105}$", ["$x\\equiv7\\pmod{105}$", "$x\\equiv23\\pmod{15}$", "$x\\equiv8\\pmod{105}$"], "Sun Tzu's problem."),
        mc("Key ideas", "The solution is unique modulo", "the product $m_1\\cdots m_k$", ["the sum of the moduli", "the largest modulus", "the smallest modulus"], "Differences are divisible by every $m_i$."),
        mc("Key ideas", "In the construction, $y_i$ is the inverse of $M_i$ modulo", "$m_i$", ["$M$", "$m_j$ for $j\\ne i$", "$\\varphi(M)$"], "$M_iy_i\\equiv1\\pmod{m_i}$."),
        mc("Worked examples", "$x\\equiv2\\pmod3$ and $x\\equiv3\\pmod5$ give", "$x\\equiv8\\pmod{15}$", ["$x\\equiv5\\pmod{15}$", "$x\\equiv13\\pmod{15}$", "$x\\equiv6\\pmod{15}$"], "$8=3\\cdot2+2=5+3$."),
        mc("Worked examples", "$x\\equiv1\\pmod4$ and $x\\equiv2\\pmod6$ have", "no solution", ["one solution mod $24$", "a solution mod $12$", "two solutions"], "They disagree modulo $\\gcd=2$."),
        mc("Worked examples", "How many solutions does $x^2\\equiv1\\pmod{105}$ have?", "$8$", ["$2$", "$4$", "$105$"], "$2^3$: a sign for each prime.", true),
        mc("Theory and proofs", "A system with non-coprime moduli $m,n$ is solvable iff", "$a\\equiv b\\pmod{\\gcd(m,n)}$", ["$a=b$", "$\\gcd(m,n)=1$", "$m\\mid n$"], "The two conditions must agree on the common part."),
        mc("Theory and proofs", "For coprime $m,n$, the ring $\\mathbb Z/mn$ is isomorphic to", "$\\mathbb Z/m\\times\\mathbb Z/n$", ["$\\mathbb Z/(m+n)$", "$\\mathbb Z/\\gcd(m,n)$", "$\\mathbb Z/m\\cdot\\mathbb Z/n$ as a set only"], "Addition and multiplication are componentwise."),
        mc("Theory and proofs", "$\\varphi(15)$ equals", "$\\varphi(3)\\varphi(5)=8$", ["$\\varphi(3)+\\varphi(5)=6$", "$15$", "$14$"], "Multiplicativity.", true),
        mc("Common mistakes", "For a system with non-coprime moduli, the solution is unique modulo", "the least common multiple", ["the product", "the gcd", "the larger modulus"], "$\\operatorname{lcm}(6,15)=30$."),
        mc("Common mistakes", "Taking $M_i^{-1}$ modulo $M$ instead of $m_i$ gives", "the wrong values $y_i$", ["the same answer", "a faster method", "no solution"], "It is the inverse modulo $m_i$ that matters."),
        mc("Common mistakes", "Is every system of two congruences solvable?", "No, only if the residues agree modulo the gcd of the moduli", ["Yes always", "Only for prime moduli", "Only for equal moduli"], "$x\\equiv1\\pmod4$, $x\\equiv2\\pmod6$ fails.", true),
        mc("Quick reference", "RSA decryption is sped up by", "computing modulo $p$ and $q$ separately and combining with the CRT", ["using a smaller key", "skipping the exponent", "using Fermat's theorem only"], "About four times faster."),
        mc("Quick reference", "$23\\cdot5\\bmod105$, computed componentwise via residues $(2,3,2)\\cdot(2,0,5)$, equals", "$10$", ["$115$", "$5$", "$25$"], "$(1,0,3)\\leftrightarrow10$."),
      ],
    },
    {
      id: "fermats-little-theorem-eulers-theorem-orders-primitive-roots-fast-exponentiation",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Fermat's Little Theorem and Euler's Theorem: Orders, Primitive Roots and Fast Exponentiation",
      keywords: ["fermat's little theorem proof", "fermats little theorem proof", "euler's theorem and the totient", "eulers theorem and the totient", "computing large powers modulo n", "modular exponentiation by repeated squaring", "eulers theorem", "order of an element mod n", "multiplicative order of an element", "primitive roots modulo a prime", "fermat primality test and pseudoprimes", "carmichael numbers", "wilson's theorem", "wilsons theorem"],
      intro: [
        "How do you compute $2^{100}\\bmod13$ without a calculator, or find the last digit of $7^{2023}$? Powers modulo $n$ cycle, and **Fermat's little theorem** and **Euler's theorem** tell you exactly when the cycle closes: if $a$ is coprime to $n$, then $a^{\\varphi(n)}\\equiv1\\pmod n$.",
        "This single fact shrinks huge exponents, defines the **order** of an element and **primitive roots** (elements whose powers hit every unit), supports the Fermat primality test, and is the reason RSA decryption works.",
        "This guide gives the theorems with proof, the technique for big exponents, orders and primitive roots, pseudoprimes, and Wilson's theorem.",
      ],
      key: [
        "**Fermat's little theorem.** If $p$ is prime and $p\\nmid a$, then $a^{p-1}\\equiv1\\pmod p$. Equivalently $a^p\\equiv a\\pmod p$ for every $a$.",
        "**Euler's theorem.** If $\\gcd(a,n)=1$, then $a^{\\varphi(n)}\\equiv1\\pmod n$. For example $5^4=625\\equiv1\\pmod{12}$ since $\\varphi(12)=4$.",
        "**Reducing exponents.** $2^{100}\\bmod13$: $2^{12}\\equiv1$ and $100=8\\cdot12+4$, so $2^{100}\\equiv2^4=16\\equiv3$. Also $3^{200}\\bmod7$: $3^6\\equiv1$, $200\\equiv2\\pmod6$, so $9\\equiv2$. And $7^{2023}\\bmod10$: $\\varphi(10)=4$, $2023\\equiv3\\pmod4$, so $7^3=343\\equiv3$, the last digit.",
        "**Fast exponentiation.** Compute $a^k$ by repeated squaring and multiplying by $a$ for each $1$ bit of $k$. For $3^{13}\\bmod17$ with $13=1101_2$: $3,9,81\\equiv13,13^2\\equiv16$ are $3^1,3^2,3^4,3^8$, and $16\\cdot13\\cdot3=624\\equiv12$.",
        "**Order.** The order of $a$ modulo $n$ is the least $k\\ge1$ with $a^k\\equiv1$; it divides $\\varphi(n)$. Modulo $7$ the orders of $1,\\ldots,6$ are $1,3,6,3,6,2$.",
        "**Primitive roots.** A primitive root modulo a prime $p$ has order $p-1$, so its powers give all nonzero residues. Modulo $7$ they are $3$ and $5$; modulo $11$ they are $2,6,7,8$. There are exactly $\\varphi(p-1)$ of them.",
        "**Primality tests.** If $a^{n-1}\\not\\equiv1\\pmod n$ for some $a$ coprime to $n$, then $n$ is composite. The converse can fail: $341=11\\cdot31$ satisfies $2^{340}\\equiv1\\pmod{341}$ (a pseudoprime to base $2$) but $3^{340}\\equiv56$, which exposes it. The Carmichael number $561=3\\cdot11\\cdot17$ fools every base coprime to it.",
        "**Wilson's theorem.** $p$ is prime iff $(p-1)!\\equiv-1\\pmod p$. For $p=7$: $720\\equiv6\\equiv-1$.",
      ],
      theory: [
        "**Proof of Fermat's theorem.** The numbers $a,2a,\\ldots,(p-1)a$ are nonzero modulo $p$ and distinct (if $ia\\equiv ja$ then $i\\equiv j$ since $a$ is invertible), so they are a rearrangement of $1,\\ldots,p-1$. Multiplying them all, $a^{p-1}(p-1)!\\equiv(p-1)!$, and cancelling the invertible $(p-1)!$ gives $a^{p-1}\\equiv1$.",
        "**Proof of Euler's theorem.** The same argument works with the $\\varphi(n)$ residues coprime to $n$: multiplying each by $a$ permutes them, so $a^{\\varphi(n)}\\prod r\\equiv\\prod r$, and the product of units is invertible.",
        "**Why the order divides $\\varphi(n)$.** If $a^k\\equiv1$ and $a^{\\varphi(n)}\\equiv1$, then $a^{\\gcd(k,\\varphi(n))}\\equiv1$ (write the gcd as a combination), so the least such exponent divides every exponent that gives $1$. Lagrange's theorem for the unit group says the same.",
        "**Why repeated squaring is fast.** An exponent with $b$ bits needs $b$ squarings and at most $b$ multiplications, so about $2\\log_2k$ operations instead of $k$. Exponents with hundreds of digits are routine, which makes RSA practical.",
      ],
      proofs: [
        "**A power of $2$ modulo $13$.** The powers of $2$ modulo $13$ are $2,4,8,3,6,12,11,9,5,10,7,1$, with period $12$. So $2^{100}=2^{12\\cdot8+4}\\equiv2^4\\equiv3$.",
        "**The permutation in the proof.** For $p=7$, $a=3$: $3,6,9,12,15,18$ reduce to $3,6,2,5,1,4$, a rearrangement of $1,\\ldots,6$. Multiplying, $3^6\\cdot6!\\equiv6!$, so $3^6\\equiv1\\pmod7$.",
        "**Orders modulo $7$.** $2^3=8\\equiv1$ (order $3$); $3,3^2,\\ldots=3,2,6,4,5,1$ (order $6$, a primitive root); $6=-1$ has order $2$. Each order divides $\\varphi(7)=6$, and the primitive roots $3,5$ number $\\varphi(6)=2$.",
        "**A last digit.** $7^1,7^2,7^3,7^4=7,9,3,1$ (mod $10$), period $4$. $2023=4\\cdot505+3$, so the last digit of $7^{2023}$ is that of $7^3=343$, namely $3$.",
        "**A pseudoprime.** $341=11\\cdot31$ is composite, yet $2^{340}\\equiv1\\pmod{341}$ (because $2^{10}\\equiv1\\pmod{11}$ and $2^{5}\\equiv1\\pmod{31}$, and both $10$ and $5$ divide $340$). With base $3$ the test gives $3^{340}\\equiv56\\ne1$ and reveals that $341$ is composite.",
        "**Wilson check.** $(7-1)!=720=102\\cdot7+6\\equiv-1\\pmod7$. For the composite $6$, $5!=120\\equiv0\\pmod6$, so the congruence fails.",
      ],
      example: [
        "**RSA.** Decryption works because $m^{ed}=m^{1+k\\varphi(n)}\\equiv m\\pmod n$ by Euler's theorem; the guide on RSA shows the details.",
        "**Primality testing.** Probabilistic tests (Fermat, Miller-Rabin) used to generate cryptographic primes rely on $a^{n-1}\\equiv1$ failing for composites, with Miller-Rabin avoiding the Carmichael loophole.",
        "**Hashing and pseudo-random numbers.** Multiplicative generators $x_{k+1}=gx_k\\bmod p$ with $g$ a primitive root visit all nonzero residues before repeating, the maximal period $p-1$.",
      ],
      mistakes: [
        "Applying Fermat's theorem when $p\\mid a$, or Euler's theorem when $\\gcd(a,n)\\ne1$; then $a$ has no inverse and the result is false (for example $2^4\\not\\equiv1\\pmod{8}$).",
        "Reducing the base but also reducing the exponent modulo $n$ instead of modulo $\\varphi(n)$ (or $p-1$).",
        "Taking $a^{n-1}\\equiv1\\pmod n$ as proof that $n$ is prime. It only excludes primality when it fails.",
        "Confusing $\\varphi(n)$ with the order: $\\varphi(n)$ is only a multiple of the order.",
        "Using $\\varphi(p^2)=p^2-1$; the correct value is $p(p-1)$.",
      ],
      formulas: [
        "$p\\nmid a\\Rightarrow a^{p-1}\\equiv1\\pmod p$; $a^p\\equiv a$",
        "$\\gcd(a,n)=1\\Rightarrow a^{\\varphi(n)}\\equiv1\\pmod n$",
        "$a^k\\bmod n=a^{k\\bmod\\varphi(n)}\\bmod n$ (for $\\gcd(a,n)=1$)",
        "order of $a$ divides $\\varphi(n)$; $\\varphi(p-1)$ primitive roots modulo $p$",
        "$(p-1)!\\equiv-1\\pmod p\\iff p$ prime",
      ],
      deep: {
        intro: [
          "**Miller-Rabin.** Write $n-1=2^sd$ with $d$ odd. For a prime $n$ and any base $a$, either $a^d\\equiv1$ or $a^{2^rd}\\equiv-1$ for some $r<s$. A composite $n$ passes for at most a quarter of bases, so a few random bases make the error negligible, avoiding the Carmichael problem.",
          "**Carmichael's function.** The exponent of the unit group $(\\mathbb Z/n)^\\times$ is $\\lambda(n)$, the lcm of $p_i^{k}$-type orders; for $n=pq$ it is $\\operatorname{lcm}(p-1,q-1)$, which can be smaller than $\\varphi(n)$. Then $a^{\\lambda(n)}\\equiv1$ for all units, a sharper version of Euler's theorem.",
          "**The discrete logarithm.** If $g$ is a primitive root modulo $p$, every nonzero residue is $g^k$; finding $k$ from $g^k$ is the discrete logarithm problem, believed hard, and is the basis of Diffie-Hellman key exchange.",
        ],
        key: [
          "**Miller-Rabin** is a strong, fast probabilistic primality test.",
          "**Carmichael's $\\lambda$** is a smaller exponent than $\\varphi$.",
          "**Discrete logarithm** is easy to compute forward, hard to invert.",
        ],
        example: [
          "**$n=61\\cdot53$.** $\\lambda=\\operatorname{lcm}(60,52)=780$, smaller than $\\varphi=3120$.",
          "**Primitive root.** $3^k\\bmod17$ for $k=1,\\ldots,16$ takes every nonzero value once.",
          "**Easy forward.** $3^{13}\\equiv12\\pmod{17}$ is quick; recovering $13$ from $12$ is a search.",
        ],
        mistakes: [
          "Using only the Fermat test for cryptographic prime generation.",
          "Assuming $\\lambda(n)=\\varphi(n)$ in general.",
          "Treating the discrete logarithm as easy because exponentiation is.",
        ],
        formulas: [
          "$n-1=2^sd$: $a^d\\equiv1$ or $a^{2^rd}\\equiv-1$",
          "$\\lambda(pq)=\\operatorname{lcm}(p-1,q-1)$",
          "$g^k\\equiv h\\pmod p$: find $k$",
        ],
      },
      quiz: [
        mc("Basics", "Fermat's little theorem says that for a prime $p\\nmid a$,", "$a^{p-1}\\equiv1\\pmod p$", ["$a^p\\equiv1\\pmod p$", "$a^{p+1}\\equiv1\\pmod p$", "$a\\equiv1\\pmod p$"], "The exponent is $p-1$."),
        mc("Basics", "Euler's theorem states that $\\gcd(a,n)=1$ implies", "$a^{\\varphi(n)}\\equiv1\\pmod n$", ["$a^n\\equiv1\\pmod n$", "$a^{n-1}\\equiv1\\pmod n$ always", "$a\\equiv\\varphi(n)$"], "A generalization of Fermat's theorem."),
        mc("Key ideas", "$2^{100}\\bmod13$ equals", "$3$", ["$1$", "$2$", "$4$"], "$2^{12}\\equiv1$ and $2^4=16\\equiv3$."),
        mc("Key ideas", "The last digit of $7^{2023}$ is", "$3$", ["$7$", "$1$", "$9$"], "$\\varphi(10)=4$ and $7^3=343$."),
        mc("Worked examples", "The order of $2$ modulo $7$ is", "$3$", ["$2$", "$6$", "$7$"], "$2^3=8\\equiv1$."),
        mc("Worked examples", "A primitive root modulo $7$ is", "$3$", ["$2$", "$6$", "$1$"], "$3$ has order $6$."),
        mc("Worked examples", "$3^{13}\\bmod17$ equals", "$12$", ["$3$", "$13$", "$16$"], "$16\\cdot13\\cdot3=624\\equiv12$.", true),
        mc("Theory and proofs", "The proof of Fermat's theorem uses that $a,2a,\\ldots,(p-1)a$", "are a rearrangement of $1,\\ldots,p-1$ modulo $p$", ["are all equal", "are all divisible by $p$", "form an arithmetic sequence mod $p$ only"], "Multiplication by $a$ permutes the residues."),
        mc("Theory and proofs", "The order of $a$ modulo $n$ always divides", "$\\varphi(n)$", ["$n$", "$a$", "$n-1$ only"], "Lagrange's theorem."),
        mc("Theory and proofs", "Repeated squaring computes $a^k$ with about", "$\\log_2k$ steps", ["$k$ steps", "$k^2$ steps", "$\\sqrt k$ steps"], "One squaring per bit.", true),
        mc("Common mistakes", "$341=11\\cdot31$ satisfies $2^{340}\\equiv1\\pmod{341}$, so it is", "composite despite passing the base-$2$ test", ["prime", "a primitive root", "a Carmichael number"], "A pseudoprime."),
        mc("Common mistakes", "In $a^k\\bmod n$ with $\\gcd(a,n)=1$, the exponent can be reduced modulo", "$\\varphi(n)$ (or the order of $a$)", ["$n$", "$a$", "$n-1$ always"], "Because $a^{\\varphi(n)}\\equiv1$."),
        mc("Common mistakes", "Euler's theorem fails for $\\gcd(a,n)>1$, for example", "$2^4\\not\\equiv1\\pmod8$", ["$3^4\\not\\equiv1\\pmod8$", "$5^4\\not\\equiv1\\pmod{12}$", "$1^4\\not\\equiv1\\pmod8$"], "$16\\equiv0\\pmod8$.", true),
        mc("Quick reference", "Wilson's theorem: $(p-1)!\\equiv$", "$-1\\pmod p$ when $p$ is prime", ["$1\\pmod p$", "$0\\pmod p$", "$p\\pmod p$ only"], "$720\\equiv-1\\pmod7$."),
        mc("Quick reference", "The number of primitive roots modulo a prime $p$ is", "$\\varphi(p-1)$", ["$p-1$", "$\\varphi(p)$", "$p/2$"], "Modulo $7$: $\\varphi(6)=2$."),
      ],
    },
    {
      id: "quadratic-residues-legendre-symbol-eulers-criterion-quadratic-reciprocity",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Quadratic Residues: The Legendre Symbol, Euler's Criterion and Quadratic Reciprocity",
      keywords: ["quadratic residues modulo a prime", "legendre symbol", "euler's criterion", "eulers criterion", "quadratic reciprocity", "square roots modulo a prime", "which numbers are squares mod p", "when is 2 a quadratic residue", "jacobi symbol", "solutions of x squared congruent a mod n", "quadratic non residue", "square roots mod p"],
      intro: [
        "Which numbers are perfect squares in modular arithmetic? Modulo $7$ the squares of $1,\\ldots,6$ are $1,4,2,2,4,1$, so only $1,2,4$ appear: these are the **quadratic residues**, and $3,5,6$ are non-residues. Exactly half of the nonzero residues modulo an odd prime are squares.",
        "A single symbol, the **Legendre symbol** $\\left(\\frac ap\\right)$, records whether $a$ is a square modulo $p$, and **Euler's criterion** computes it by one exponentiation. The deep part is **quadratic reciprocity**, a law relating the answers for $p$ and $q$ that lets you decide squareness by flipping and reducing, like the Euclidean algorithm.",
        "This guide covers the definitions, the criterion, the reciprocity law with the supplements, finding square roots, and what changes for composite moduli.",
      ],
      key: [
        "**Definition.** For an odd prime $p$ and $p\\nmid a$, $a$ is a quadratic residue (QR) modulo $p$ if $x^2\\equiv a\\pmod p$ has a solution, and a non-residue otherwise. Modulo $13$ the QRs are $\\{1,3,4,9,10,12\\}$.",
        "**Half are squares.** There are exactly $\\frac{p-1}2$ residues and $\\frac{p-1}2$ non-residues among $1,\\ldots,p-1$. Modulo $7$: residues $\\{1,2,4\\}$; modulo $11$: $\\{1,3,4,5,9\\}$.",
        "**The Legendre symbol.** $\\left(\\frac ap\\right)=1$ for a QR, $-1$ for a non-residue, $0$ if $p\\mid a$. It is multiplicative: $\\left(\\frac{ab}p\\right)=\\left(\\frac ap\\right)\\left(\\frac bp\\right)$.",
        "**Euler's criterion.** $\\left(\\frac ap\\right)\\equiv a^{(p-1)/2}\\pmod p$. For $p=7$: $2^3=8\\equiv1$, so $2$ is a QR, and $3^3=27\\equiv-1$, so $3$ is not.",
        "**Supplements.** $\\left(\\frac{-1}p\\right)=(-1)^{(p-1)/2}$, so $-1$ is a QR iff $p\\equiv1\\pmod4$. $\\left(\\frac2p\\right)=1$ iff $p\\equiv\\pm1\\pmod8$: the primes $7,17,23,31,41$ among the first few.",
        "**Quadratic reciprocity.** For distinct odd primes $p,q$: $\\left(\\frac pq\\right)\\left(\\frac qp\\right)=(-1)^{\\frac{p-1}2\\cdot\\frac{q-1}2}$. If either prime is $\\equiv1\\pmod4$ the two symbols are equal; if both are $\\equiv3\\pmod4$ they are opposite.",
        "**Example.** Is $5$ a square modulo $29$? Since $29\\equiv1\\pmod4$, $\\left(\\frac5{29}\\right)=\\left(\\frac{29}5\\right)=\\left(\\frac45\\right)=1$, and indeed $11^2=121\\equiv5\\pmod{29}$.",
        "**Square roots.** If $p\\equiv3\\pmod4$ and $a$ is a QR, then $x=a^{(p+1)/4}$ is a root. For $a=2$, $p=7$: $x=2^2=4$, and $4^2=16\\equiv2$; the roots are $\\pm4$, i.e. $3$ and $4$.",
        "**Composite moduli.** For $n=pq$, $x^2\\equiv a\\pmod n$ has $4$ solutions when $a$ is a QR modulo both primes (by the CRT, two roots for each prime), $0$ otherwise. For example $x^2\\equiv1\\pmod{15}$ has the four roots $1,4,11,14$.",
      ],
      theory: [
        "**Why exactly half.** $x^2\\equiv y^2\\pmod p$ iff $p\\mid(x-y)(x+y)$ iff $x\\equiv\\pm y$. So the squares of $1,\\ldots,p-1$ pair up, $x$ and $p-x$ giving the same value, and there are $\\frac{p-1}2$ distinct squares.",
        "**Proof of Euler's criterion.** Let $g$ be a primitive root, so $a\\equiv g^k$. Then $a$ is a square iff $k$ is even (squares are the even powers). And $a^{(p-1)/2}=g^{k(p-1)/2}=(g^{(p-1)/2})^k=(-1)^k$, since $g^{(p-1)/2}$ is a square root of $1$ other than $1$, namely $-1$.",
        "**Why reciprocity is useful.** It turns $\\left(\\frac pq\\right)$ into $\\left(\\frac qp\\right)$ with the smaller number reduced, like the Euclidean algorithm. So deciding whether $a$ is a QR modulo $p$ takes about $\\log p$ steps and no square roots, even for huge numbers.",
        "**The Jacobi symbol.** For odd $n=p_1\\cdots p_k$, $\\left(\\frac an\\right)=\\prod\\left(\\frac a{p_i}\\right)$. It obeys the same reciprocity law and is computed without factoring $n$, but $\\left(\\frac an\\right)=1$ does not guarantee that $a$ is a square modulo $n$ when $n$ is composite.",
      ],
      proofs: [
        "**Residues modulo 13.** $1^2,\\ldots,6^2=1,4,9,16,25,36\\equiv1,4,9,3,12,10$. These six values, $\\{1,3,4,9,10,12\\}$, are the QRs; $7^2,\\ldots,12^2$ repeat them in reverse.",
        "**Euler's criterion modulo 7.** $\\left(\\frac27\\right)\\equiv2^3=8\\equiv1$ and $\\left(\\frac37\\right)\\equiv3^3=27\\equiv6\\equiv-1$. Indeed $3^2=9\\equiv2$ so $2$ is a QR, while $x^2\\equiv3\\pmod7$ has no solution.",
        "**Supplements.** $\\left(\\frac{-1}{13}\\right)=1$: $5^2=25\\equiv-1$. $\\left(\\frac{-1}7\\right)=-1$: $\\{1,2,4\\}$ does not contain $6$. $\\left(\\frac2{17}\\right)=1$: $6^2=36\\equiv2$. $\\left(\\frac2{11}\\right)=-1$ since $11\\equiv3\\pmod8$.",
        "**Reciprocity example.** $\\left(\\frac37\\right)\\left(\\frac73\\right)=(-1)^{1\\cdot3}=-1$. With $\\left(\\frac73\\right)=\\left(\\frac13\\right)=1$ we get $\\left(\\frac37\\right)=-1$, agreeing with Euler's criterion above.",
        "**Is 5 a square mod 29?** The roots of $x^2\\equiv5\\pmod{29}$ are $11$ and $18$ (since $11^2=121=4\\cdot29+5$ and $18=29-11$).",
        "**A composite modulus.** $x^2\\equiv1\\pmod{15}$: modulo $3$ the roots are $\\pm1$ and modulo $5$ they are $\\pm1$, so by the CRT the four solutions are $(\\pm1,\\pm1)\\mapsto1,4,11,14$ ($4^2=16$, $11^2=121=8\\cdot15+1$).",
      ],
      example: [
        "**Cryptography.** The Rabin cryptosystem encrypts by squaring modulo $pq$; decryption needs square roots modulo $p$ and $q$, combined by the CRT, which is hard without the factorization.",
        "**Primality testing.** The Solovay-Strassen test compares $a^{(n-1)/2}$ with the Jacobi symbol $\\left(\\frac an\\right)$; composites fail for at least half of the bases.",
        "**Sums of squares.** A prime $p$ is a sum of two squares iff $-1$ is a QR modulo $p$ iff $p\\equiv1\\pmod4$ (or $p=2$), as in the next guide.",
      ],
      mistakes: [
        "Believing $\\left(\\frac ap\\right)=1$ means $a=x^2$ as integers; it means a square only modulo $p$.",
        "Applying Euler's criterion with the wrong exponent: it is $\\frac{p-1}2$, not $p-1$.",
        "Forgetting the sign $(-1)^{\\frac{p-1}2\\cdot\\frac{q-1}2}$ in reciprocity, or flipping when both primes are $\\equiv1\\pmod4$ (no sign change then).",
        "Assuming $\\left(\\frac an\\right)=1$ for the Jacobi symbol implies $a$ is a square modulo a composite $n$.",
        "Using $a^{(p+1)/4}$ for square roots when $p\\equiv1\\pmod4$; the shortcut is only valid for $p\\equiv3\\pmod4$.",
      ],
      formulas: [
        "$\\left(\\frac ap\\right)\\equiv a^{(p-1)/2}\\pmod p$",
        "$\\left(\\frac{ab}p\\right)=\\left(\\frac ap\\right)\\left(\\frac bp\\right)$",
        "$\\left(\\frac{-1}p\\right)=(-1)^{(p-1)/2}$; $\\left(\\frac2p\\right)=1\\iff p\\equiv\\pm1\\pmod8$",
        "$\\left(\\frac pq\\right)\\left(\\frac qp\\right)=(-1)^{\\frac{p-1}2\\cdot\\frac{q-1}2}$",
        "$p\\equiv3\\pmod4$: $\\sqrt a=\\pm a^{(p+1)/4}$",
      ],
      deep: {
        intro: [
          "**Counting solutions of $x^2\\equiv a$.** Modulo an odd prime $p$ there are $1+\\left(\\frac ap\\right)$ solutions: $2$, $0$ or $1$ (when $a\\equiv0$). Modulo $p^k$ the count for a unit $a$ is $2$ or $0$ by Hensel lifting.",
          "**Tonelli-Shanks.** For $p\\equiv1\\pmod4$ the exponent shortcut fails, but the Tonelli-Shanks algorithm finds a square root modulo $p$ in expected polynomial time, using a known non-residue.",
          "**Gauss's lemma and the supplements.** Gauss's lemma expresses $\\left(\\frac ap\\right)$ by counting residues in $\\{a,2a,\\ldots\\frac{p-1}2a\\}$ that land above $\\frac p2$. It gives the rule for $\\left(\\frac2p\\right)$ and is the main step of Gauss's proof of reciprocity.",
        ],
        key: [
          "**Number of roots** is $1+\\left(\\frac ap\\right)$.",
          "**Tonelli-Shanks** computes square roots when $p\\equiv1\\pmod4$.",
          "**Gauss's lemma** counts residues above $p/2$.",
        ],
        example: [
          "**Counts.** Modulo $13$, $x^2\\equiv3$ has $2$ solutions and $x^2\\equiv2$ has $0$.",
          "**Shortcut fails.** For $p=13\\equiv1\\pmod4$, $\\frac{p+1}4=3.5$ is not an integer, so the formula $a^{(p+1)/4}$ does not apply.",
          "**Gauss for 2.** For $p=7$, $2,4,6$: only $4,6>3.5$, so there are $2$ above, an even number, giving $\\left(\\frac27\\right)=1$.",
        ],
        mistakes: [
          "Counting only one root; roots come in pairs $\\pm x$.",
          "Using the $p\\equiv3\\pmod4$ formula for every prime.",
          "Misapplying Gauss's lemma by counting residues above $p$ instead of above $p/2$.",
        ],
        formulas: [
          "number of roots of $x^2\\equiv a$: $1+\\left(\\frac ap\\right)$",
          "Tonelli-Shanks for $p\\equiv1\\pmod4$",
          "Gauss: $\\left(\\frac ap\\right)=(-1)^\\mu$",
        ],
      },
      quiz: [
        mc("Basics", "A quadratic residue modulo $p$ is a nonzero residue that", "is a square modulo $p$", ["is a prime", "is less than $p/2$", "is divisible by $p$"], "$x^2\\equiv a$ is solvable."),
        mc("Basics", "The quadratic residues modulo $7$ are", "$\\{1,2,4\\}$", ["$\\{1,3,5\\}$", "$\\{1,2,3\\}$", "$\\{2,4,6\\}$"], "$1,4,9,16,25,36\\equiv1,4,2,2,4,1$."),
        mc("Key ideas", "Euler's criterion says $\\left(\\frac ap\\right)\\equiv$", "$a^{(p-1)/2}\\pmod p$", ["$a^{p-1}$", "$a^{p+1}$", "$a^2$"], "The result is $\\pm1$."),
        mc("Key ideas", "How many quadratic residues are there among $1,\\ldots,p-1$?", "$\\frac{p-1}2$", ["$p-1$", "$\\frac p2$", "$p-2$"], "Squares pair $x$ and $p-x$."),
        mc("Worked examples", "$\\left(\\frac37\\right)$ equals", "$-1$", ["$1$", "$0$", "$3$"], "$3^3=27\\equiv-1$."),
        mc("Worked examples", "Is $5$ a square modulo $29$?", "Yes, $11^2\\equiv5$", ["No", "Only modulo $5$", "Yes, but no root exists"], "$121=4\\cdot29+5$."),
        mc("Worked examples", "$x^2\\equiv1\\pmod{15}$ has how many solutions?", "$4$", ["$2$", "$1$", "$15$"], "$1,4,11,14$.", true),
        mc("Theory and proofs", "Euler's criterion is proved by writing $a=g^k$ with $g$ a primitive root; $a$ is a square iff", "$k$ is even", ["$k$ is odd", "$k<p/2$", "$k$ is prime"], "Squares are the even powers of $g$."),
        mc("Theory and proofs", "$-1$ is a quadratic residue modulo $p$ iff", "$p\\equiv1\\pmod4$", ["$p\\equiv3\\pmod4$", "$p\\equiv\\pm1\\pmod8$", "$p$ is odd"], "$\\left(\\frac{-1}p\\right)=(-1)^{(p-1)/2}$."),
        mc("Theory and proofs", "2 is a quadratic residue modulo $p$ iff", "$p\\equiv\\pm1\\pmod8$", ["$p\\equiv1\\pmod4$", "$p\\equiv3\\pmod4$", "$p>2$"], "$7,17,23,31$.", true),
        mc("Common mistakes", "If both primes are $\\equiv3\\pmod4$, quadratic reciprocity gives", "$\\left(\\frac pq\\right)=-\\left(\\frac qp\\right)$", ["$\\left(\\frac pq\\right)=\\left(\\frac qp\\right)$", "both equal $0$", "no relation"], "The sign is $(-1)^{\\text{odd}\\cdot\\text{odd}}=-1$."),
        mc("Common mistakes", "For the Jacobi symbol with composite $n$, $\\left(\\frac an\\right)=1$", "does not guarantee that $a$ is a square mod $n$", ["guarantees a square", "means $a$ is prime", "means $n$ is prime"], "Two non-residues can multiply to $+1$."),
        mc("Common mistakes", "The shortcut $\\sqrt a=\\pm a^{(p+1)/4}$ works for", "$p\\equiv3\\pmod4$", ["$p\\equiv1\\pmod4$", "all primes", "$p=2$ only"], "$\\frac{p+1}4$ must be an integer.", true),
        mc("Quick reference", "$\\left(\\frac{-1}{13}\\right)$ equals", "$1$", ["$-1$", "$0$", "$13$"], "$13\\equiv1\\pmod4$; $5^2=25\\equiv-1$."),
        mc("Quick reference", "The roots of $x^2\\equiv2\\pmod7$ are", "$3$ and $4$", ["$1$ and $6$", "$2$ and $5$", "$2$ only"], "$9\\equiv2$ and $16\\equiv2$."),
      ],
    },
  );

  // ---- CRT: the 3-by-5 grid; Sun Tzu's construction. ----
  const crtGrid = (() => {
    const cells = [[0, 6, 12, 3, 9], [10, 1, 7, 13, 4], [5, 11, 2, 8, 14]]; const x0 = 100; const y0 = 50; const cw = 44; const ch = 30;
    let inner = text(240, 14, "each pair (x mod 3, x mod 5) is hit by exactly one x mod 15", label("fg-ta", "middle", 12));
    for (let j = 0; j < 5; j++) inner += text(x0 + j * cw + cw / 2, y0 - 8, `${j}`, label("fg-tm", "middle", 11));
    inner += text(x0 - 6, y0 - 8, "mod 5:", label("fg-tm", "end", 10));
    cells.forEach((row, i) => {
      inner += text(x0 - 14, y0 + i * ch + ch / 2 + 4, `${i}  (mod 3)`, label("fg-tm", "end", 10));
      row.forEach((v, j) => {
        const hot = i === 2 && j === 3;
        inner += rect(x0 + j * cw, y0 + i * ch, cw, ch, hot ? "fg-fill-b" : "fg-fill-a", 0) + rect(x0 + j * cw, y0 + i * ch, cw, ch, hot ? "fg-b" : "fg-a", 0) + text(x0 + j * cw + cw / 2, y0 + i * ch + ch / 2 + 5, String(v), label(hot ? "fg-tb" : "fg-ta", "middle", 13));
      });
    });
    inner += text(240, 154, "x = 8: 8 mod 3 = 2 and 8 mod 5 = 3", label("fg-tb", "middle", 11));
    inner += text(240, 171, "every cell 0 to 14 appears once: Z/15 matches Z/3 times Z/5", label("fg-t", "middle", 10));
    return FG.svg(inner, "A 3 by 5 grid whose rows are the residues modulo 3 and whose columns are the residues modulo 5, filled with the numbers 0 to 14, each appearing exactly once; the cell for residue 2 modulo 3 and 3 modulo 5 contains 8, highlighted, showing that a pair of residues determines a unique number modulo 15", { w: 480, h: 176 });
  })();
  const sunTzu = (() => {
    let inner = text(240, 14, "Sun Tzu: x = 2 (mod 3), 3 (mod 5), 2 (mod 7)", label("fg-ta", "middle", 12));
    const parts = [["2 . 35 . 2", "= 140", "fg-ta"], ["3 . 21 . 1", "= 63", "fg-tb"], ["2 . 15 . 1", "= 30", "fg-tc"]];
    parts.forEach(([a, b, c], i) => {
      const x = 28 + i * 108;
      inner += rect(x, 34, 98, 52, i === 0 ? "fg-fill-a" : i === 1 ? "fg-fill-b" : "fg-fill-c", 6) + text(x + 49, 56, a, label(c, "middle", 12)) + text(x + 49, 76, b, label(c, "middle", 13));
      if (i < 2) inner += text(x + 103, 64, "+", label("fg-t", "middle", 16));
    });
    inner += text(372, 64, "= 233", label("fg-t", "start", 14));
    inner += text(240, 112, "233 = 2 . 105 + 23", label("fg-t", "middle", 13)) + text(240, 136, "x = 23 (mod 105)", label("fg-tc", "middle", 15));
    inner += text(240, 160, "M_i = 35, 21, 15 and inverses y_i = 2, 1, 1", label("fg-tm", "middle", 11));
    return FG.svg(inner, "The construction of the Chinese Remainder Theorem solution for x congruent to 2 mod 3, 3 mod 5 and 2 mod 7: the three terms 2 times 35 times 2 equals 140, 3 times 21 times 1 equals 63 and 2 times 15 times 1 equals 30 sum to 233, which is 23 modulo 105", { w: 480, h: 176 });
  })();
  FIGURES["chinese-remainder-theorem-simultaneous-congruences-construction-noncoprime-moduli"] = [
    { section: "Key ideas", caption: "Every pair of remainders occurs exactly once among 0 to 14, so a pair determines the number.", svg: crtGrid },
    { section: "Worked examples", caption: "Each term is correct modulo its own modulus and vanishes modulo the other two.", svg: sunTzu },
  ];

  // ---- Fermat/Euler: the cycle of powers of 3 mod 7; the period of powers of 2 mod 13. ----
  const powerCycle = (() => {
    const cx = 130; const cy = 98; const R = 56; const vals = [3, 2, 6, 4, 5, 1];
    let inner = text(240, 14, "powers of 3 modulo 7 visit every nonzero residue", label("fg-ta", "middle", 12));
    const pts = vals.map((_, i) => { const t = -Math.PI / 2 + (i * 2 * Math.PI) / 6; return [cx + R * Math.cos(t), cy + R * Math.sin(t)]; });
    vals.forEach((v, i) => {
      const [x, y] = pts[i]; const [x2, y2] = pts[(i + 1) % 6];
      const dx = x2 - x; const dy = y2 - y; const len = Math.hypot(dx, dy);
      inner += arrow(x + (dx / len) * 14, y + (dy / len) * 14, x2 - (dx / len) * 14, y2 - (dy / len) * 14, "fg-a");
    });
    vals.forEach((v, i) => {
      const [x, y] = pts[i];
      inner += circle(x, y, 13, i === 5 ? "fg-fill-c" : "fg-fill-a") + text(x, y + 5, String(v), label(i === 5 ? "fg-tc" : "fg-ta", "middle", 13));
      const lx = x - (x - cx) * 0.55; const ly = y - (y - cy) * 0.55 + 4;
      inner += text(lx, ly, `3^${i + 1}`, label("fg-tm", "middle", 10));
    });
    inner += text(370, 56, "3^6 = 729 = 1 mod 7", label("fg-tc", "middle", 12)) + text(370, 80, "order of 3 is 6", label("fg-t", "middle", 12)) + text(370, 104, "so 3 is a primitive root", label("fg-ta", "middle", 12)) + text(370, 132, "Fermat: a^(p-1) = 1", label("fg-t", "middle", 12));
    return FG.svg(inner, "A cycle of six circles showing the powers of 3 modulo 7 in order: 3, 2, 6, 4, 5, 1, and then back to 3; the order of 3 is 6 so 3 is a primitive root modulo 7, consistent with Fermat's little theorem a to the p minus 1 equals 1", { w: 480, h: 176 });
  })();
  const periodTwelve = (() => {
    const vals = [2, 4, 8, 3, 6, 12, 11, 9, 5, 10, 7, 1]; const x0 = 22; const dx = 37;
    let inner = text(240, 14, "powers of 2 modulo 13 repeat every 12 steps", label("fg-ta", "middle", 12));
    vals.forEach((v, i) => {
      const hot = i === 3;
      inner += rect(x0 + i * dx, 38, 33, 28, hot ? "fg-fill-b" : "fg-fill-a", 4) + text(x0 + i * dx + 16.5, 57, String(v), label(hot ? "fg-tb" : "fg-ta", "middle", 12)) + text(x0 + i * dx + 16.5, 80, `2^${i + 1}`, label("fg-tm", "middle", 9));
    });
    inner += text(240, 112, "100 = 8 . 12 + 4", label("fg-t", "middle", 14)) + text(240, 134, "2^100 = (2^12)^8 . 2^4 = 1 . 16 = 3 (mod 13)", label("fg-tb", "middle", 13));
    inner += text(240, 158, "after 2^12 = 1 the list starts over, so only 100 mod 12 matters", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A row of twelve boxes with the values of 2 to the k modulo 13 for k from 1 to 12: 2, 4, 8, 3, 6, 12, 11, 9, 5, 10, 7, 1, which then repeat; because 100 equals 8 times 12 plus 4, 2 to the 100 is the same as 2 to the 4, which is 3 modulo 13", { w: 480, h: 176 });
  })();
  FIGURES["fermats-little-theorem-eulers-theorem-orders-primitive-roots-fast-exponentiation"] = [
    { section: "Key ideas", caption: "A primitive root's powers go once around a cycle through all nonzero residues.", svg: powerCycle },
    { section: "Worked examples", caption: "Once a power equals 1 the list repeats, so a huge exponent reduces to its remainder.", svg: periodTwelve },
  ];

  // ---- Quadratic residues: the squares mod 13; the reciprocity chain for (5/29). ----
  const squaresMod13 = (() => {
    const x0 = 24; const dx = 37;
    const qr = new Set([1, 3, 4, 9, 10, 12]);
    let inner = text(240, 14, "squares modulo 13: the residues 1, 3, 4, 9, 10, 12", label("fg-ta", "middle", 12));
    for (let r = 1; r <= 12; r++) {
      const i = r - 1; const is = qr.has(r);
      inner += rect(x0 + i * dx, 38, 33, 28, is ? "fg-fill-a" : "fg-box", 4) + rect(x0 + i * dx, 38, 33, 28, is ? "fg-a" : "fg-ink", 4) + text(x0 + i * dx + 16.5, 57, String(r), label(is ? "fg-ta" : "fg-tm", "middle", 13));
    }
    ["k:", "k^2 mod 13:"].forEach((l, i) => { inner += text(96, 100 + i * 20, l, label("fg-tm", "end", 11)); });
    [1, 2, 3, 4, 5, 6].forEach((k, j) => { inner += text(114 + j * 36, 100, String(k), label("fg-t", "middle", 12)) + text(114 + j * 36, 120, String((k * k) % 13), label("fg-ta", "middle", 12)); });
    inner += text(398, 96, "6 residues, 6 non-residues", label("fg-t", "middle", 11)) + text(398, 116, "(-1/13) = 1: 5^2 = -1", label("fg-tc", "middle", 11));
    inner += text(240, 156, "k and 13 - k give the same square, so only half the residues are squares", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A strip of the residues 1 to 12 modulo 13 with the quadratic residues 1, 3, 4, 9, 10 and 12 filled in and the non-residues empty, above a table of k and k squared modulo 13 for k from 1 to 6 giving 1, 4, 9, 3, 12, 10; exactly half of the nonzero residues are squares", { w: 480, h: 176 });
  })();
  const reciprocityChain = (() => {
    let inner = text(240, 14, "Is 5 a square modulo 29?", label("fg-ta", "middle", 12));
    const boxes = [["(5/29)", "fg-ta", "fg-fill-a"], ["(29/5)", "fg-tb", "fg-fill-b"], ["(4/5)", "fg-tc", "fg-fill-c"], ["1", "fg-tc", "fg-fill-c"]];
    boxes.forEach(([t, c, f], i) => {
      const x = 26 + i * 112;
      inner += rect(x, 44, 84, 30, f, 6) + text(x + 42, 64, t, label(c, "middle", 14));
      if (i < 3) inner += arrow(x + 88, 59, x + 108, 59, "fg-ink");
    });
    inner += text(132, 92, "reciprocity", label("fg-t", "middle", 10)) + text(132, 104, "(29 = 1 mod 4)", label("fg-tm", "middle", 9)) + text(244, 92, "reduce", label("fg-t", "middle", 10)) + text(244, 104, "29 = 4 mod 5", label("fg-tm", "middle", 9)) + text(356, 92, "4 = 2^2", label("fg-t", "middle", 10)) + text(356, 104, "is a square", label("fg-tm", "middle", 9));
    inner += text(240, 134, "check: 11^2 = 121 = 4 . 29 + 5, so x = 11 and x = 18 are the roots", label("fg-tc", "middle", 12));
    inner += text(240, 158, "reciprocity + reduction works like the Euclidean algorithm", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A chain of four boxes: the Legendre symbol 5 over 29 equals 29 over 5 by quadratic reciprocity since 29 is 1 mod 4, which equals 4 over 5 by reducing 29 modulo 5, which equals 1 because 4 is a square; so 5 is a square modulo 29, confirmed by 11 squared equal to 121 which is 5 modulo 29", { w: 480, h: 176 });
  })();
  FIGURES["quadratic-residues-legendre-symbol-eulers-criterion-quadratic-reciprocity"] = [
    { section: "Key ideas", caption: "Only six of the twelve nonzero residues modulo 13 are squares, because k and 13 - k give the same square.", svg: squaresMod13 },
    { section: "Worked examples", caption: "Flip with reciprocity, reduce, and the answer appears without finding a square root.", svg: reciprocityChain },
  ];
})();
