// Built-in topics (Mathematics, undergraduate, Elementary number theory, part 2): Diophantine equations; RSA cryptography.
(() => {
  const { text, line, arrow, circle, rect, poly } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "diophantine-equations-linear-pythagorean-triples-sums-of-squares-pell-descent",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Diophantine Equations: Linear Solutions, Pythagorean Triples, Sums of Squares and Pell's Equation",
      keywords: ["diophantine equations", "diophantine equation", "general solution of ax plus by equals c", "pythagorean triples parametrization", "generating primitive pythagorean triples", "sum of two squares theorem", "pell's equation", "pells equation", "method of infinite descent", "modular obstruction to integer solutions", "frobenius coin problem", "fermat's last theorem", "fermats last theorem"],
      intro: [
        "A **Diophantine equation** asks for **integer** (or whole-number) solutions of a polynomial equation: $12x+18y=30$, $x^2+y^2=z^2$, $x^2-2y^2=1$. Unlike ordinary algebra, the question is not just whether solutions exist but which whole numbers work, and sometimes whether there are any at all.",
        "A handful of tools handle most of the classic cases: the Euclidean algorithm for linear equations, a parametrization of Pythagorean triples, congruences to show that no solution exists, the structure of sums of two squares, and infinite descent. Pell's equation shows that infinitely many solutions can be generated from one.",
        "This guide solves linear Diophantine equations completely, parametrizes Pythagorean triples, characterizes sums of two squares, introduces Pell's equation, and shows how to prove that an equation has no solutions.",
      ],
      key: [
        "**Linear equations.** $ax+by=c$ has an integer solution iff $\\gcd(a,b)\\mid c$. If $(x_0,y_0)$ is one solution, all are $x=x_0+\\frac b dt$, $y=y_0-\\frac adt$ with $d=\\gcd(a,b)$ and $t\\in\\mathbb Z$. For $12x+18y=30$: $d=6$, one solution is $(-5,5)$, and all are $x=-5+3t$, $y=5-2t$.",
        "**Nonnegative solutions.** $3x+5y=100$ has the $7$ nonnegative solutions $(30,2),(25,5),(20,8),(15,11),(10,14),(5,17),(0,20)$.",
        "**The coin problem.** For coprime $a,b$, every integer above $ab-a-b$ is $ax+by$ with $x,y\\ge0$, and $ab-a-b$ is not. For $3$ and $5$: the amounts $1,2,4,7$ cannot be made, and $7=15-3-5$ is the largest.",
        "**Pythagorean triples.** Every primitive solution of $x^2+y^2=z^2$ (with $x,y$ coprime, $y$ even) is $x=m^2-n^2$, $y=2mn$, $z=m^2+n^2$ with $m>n$ coprime and of opposite parity: $(2,1)\\to(3,4,5)$, $(3,2)\\to(5,12,13)$, $(4,1)\\to(15,8,17)$, $(4,3)\\to(7,24,25)$.",
        "**Sums of two squares.** A positive integer is a sum of two squares iff every prime $\\equiv3\\pmod4$ divides it to an even power. So $5=1+4$, $13=4+9$, $65=1+64=16+49$, but $3,7,21$ are not.",
        "**Congruence obstructions.** Squares are $0$ or $1$ modulo $4$, so $x^2+y^2\\equiv3\\pmod4$ is impossible; any integer $4k+3$ is not a sum of two squares. Checking an equation modulo a small number is the fastest way to show there are no solutions.",
        "**Pell's equation.** $x^2-dy^2=1$ with $d$ not a perfect square has infinitely many solutions. For $d=2$: $(3,2),(17,12),(99,70),(577,408)$, each obtained from the last by multiplying $x+y\\sqrt2$ by $3+2\\sqrt2$.",
        "**Infinite descent.** Assume a solution exists, produce a strictly smaller one, and repeat forever; since positive integers cannot decrease forever, no solution exists. Fermat proved $x^4+y^4=z^2$ has no positive solutions this way.",
        "**Fermat's last theorem.** For $n\\ge3$ the equation $x^n+y^n=z^n$ has no positive integer solutions (proved by Wiles in $1995$), in sharp contrast with the infinitely many Pythagorean triples for $n=2$.",
      ],
      theory: [
        "**Why the gcd condition.** Since $d$ divides $ax+by$ for all integers $x,y$, a solution requires $d\\mid c$. Conversely Bezout's identity gives $ax_1+by_1=d$, and multiplying by $\\frac cd$ produces a solution.",
        "**Why all solutions have that form.** If $(x,y)$ and $(x_0,y_0)$ are solutions, then $a(x-x_0)=-b(y-y_0)$. Dividing by $d$, $\\frac ad(x-x_0)=-\\frac bd(y-y_0)$ with coprime coefficients, so $\\frac bd$ divides $x-x_0$, which gives $x-x_0=\\frac bdt$.",
        "**Why the triple formula works.** For a primitive triple, $x$ and $z$ are odd and $y$ is even, so $y^2=(z-x)(z+x)$ with both factors even. Writing $z+x=2a$, $z-x=2b$ with $a,b$ coprime, $\\left(\\frac y2\\right)^2=ab$ forces $a=m^2$, $b=n^2$, giving $x=m^2-n^2$, $z=m^2+n^2$, $y=2mn$.",
        "**Why sums of two squares work multiplicatively.** The identity $(a^2+b^2)(c^2+d^2)=(ac-bd)^2+(ad+bc)^2$ shows products of sums of two squares are sums of two squares, so only primes need checking; a prime is a sum of two squares iff it is $2$ or $\\equiv1\\pmod4$ (equivalent to $-1$ being a quadratic residue).",
      ],
      proofs: [
        "**The linear example.** $\\gcd(12,18)=6$ divides $30$. Bezout: $12\\cdot(-1)+18\\cdot1=6$, so multiply by $5$: $12\\cdot(-5)+18\\cdot5=-60+90=30$. General solution $x=-5+3t$, $y=5-2t$: for $t=2$, $(1,1)$: $12+18=30$.",
        "**Counting nonnegative solutions.** $3x+5y=100$ needs $5y\\equiv100\\equiv1\\pmod3$, so $2y\\equiv1$, $y\\equiv2\\pmod3$. So $y=2,5,8,11,14,17,20$ and $x=\\frac{100-5y}3=30,25,\\ldots,0$: seven solutions.",
        "**Triples from $(m,n)$.** $(m,n)=(4,3)$: $x=16-9=7$, $y=24$, $z=25$ and $49+576=625$. For $(2,1)$: $3,4,5$ with $9+16=25$.",
        "**Sums of two squares.** $65=5\\cdot13$ with $5=1+4$ and $13=4+9$; the identity gives $(1\\cdot2-2\\cdot3)^2+(1\\cdot3+2\\cdot2)^2=16+49$ and $(1\\cdot2+2\\cdot3)^2+(1\\cdot3-2\\cdot2)^2=64+1$. The number $21=3\\cdot7$ has the primes $3,7\\equiv3\\pmod4$ to odd powers and is not a sum of two squares.",
        "**A modular obstruction.** $x^2+y^2=2023$ has no solution since $2023\\equiv3\\pmod4$ and squares are $0$ or $1$ modulo $4$.",
        "**Pell's equation.** $3^2-2\\cdot2^2=1$. Multiplying $(3+2\\sqrt2)^2=17+12\\sqrt2$ gives $17^2-2\\cdot12^2=289-288=1$, and $(3+2\\sqrt2)^3=99+70\\sqrt2$ gives $99^2-2\\cdot70^2=9801-9800=1$. Next: $577^2-2\\cdot408^2=1$.",
      ],
      example: [
        "**Scheduling and change-making.** Finding nonnegative whole-number solutions of $ax+by=c$ answers whether an amount can be paid with two coin values, or a time filled with two task lengths.",
        "**Geometry and construction.** Pythagorean triples give right triangles with whole-number sides, used for squaring corners ($3$-$4$-$5$) and by ancient surveyors.",
        "**Approximating square roots.** The solutions of Pell's equation $x^2-2y^2=1$ give fractions $\\frac xy$ extremely close to $\\sqrt2$: $\\frac{99}{70}=1.41428\\ldots$.",
      ],
      mistakes: [
        "Looking for general solutions with real numbers instead of restricting to integers, or forgetting the divisibility test $\\gcd(a,b)\\mid c$ first.",
        "Giving only one particular solution of a linear equation instead of the whole family.",
        "Forgetting to impose the nonnegativity conditions when counting practical solutions.",
        "Writing the triple formula with $m<n$, or with $m,n$ both odd (which yields a non-primitive triple).",
        "Trying to show no solution exists by trial and error instead of a congruence argument.",
      ],
      formulas: [
        "$ax+by=c$ solvable iff $\\gcd(a,b)\\mid c$; $x=x_0+\\frac bdt$, $y=y_0-\\frac adt$",
        "coins $a,b$ coprime: largest impossible $=ab-a-b$",
        "$(m^2-n^2,\\ 2mn,\\ m^2+n^2)$",
        "$(a^2+b^2)(c^2+d^2)=(ac-bd)^2+(ad+bc)^2$",
        "$x^2-dy^2=1$: $(x+y\\sqrt d)(x_1+y_1\\sqrt d)$",
      ],
      deep: {
        intro: [
          "**Rational points on the circle.** Solutions of $x^2+y^2=1$ in rationals are $\\left(\\frac{1-t^2}{1+t^2},\\frac{2t}{1+t^2}\\right)$ for rational $t$, obtained by drawing a line of slope $t$ through $(-1,0)$. Clearing denominators with $t=\\frac nm$ gives the triple formula.",
          "**Continued fractions and Pell.** The fundamental solution of $x^2-dy^2=1$ comes from the continued fraction of $\\sqrt d$. For $\\sqrt2=[1;2,2,2,\\ldots]$, the convergents $\\frac11,\\frac32,\\frac75,\\frac{17}{12},\\frac{41}{29},\\ldots$ include $\\frac32$ and $\\frac{17}{12}$, the Pell solutions.",
          "**Hilbert's tenth problem.** There is no algorithm that decides whether an arbitrary Diophantine equation has an integer solution (Matiyasevich, $1970$). So no method can solve all of them; the classical tools work case by case.",
        ],
        key: [
          "**Rational points** on the circle give the triple formula.",
          "**Continued fractions** produce Pell solutions.",
          "**Hilbert's tenth problem** is unsolvable by algorithm.",
        ],
        example: [
          "**Slope $\\frac12$.** $t=\\frac12$ gives the point $\\left(\\frac35,\\frac45\\right)$, the $3$-$4$-$5$ triangle.",
          "**Convergents.** $\\frac{17}{12}=1.41667$ against $\\sqrt2=1.41421$.",
          "**No algorithm.** There is no program that, given any polynomial equation, always correctly answers whether it has an integer solution.",
        ],
        mistakes: [
          "Expecting the convergents of every irrational to solve Pell's equation.",
          "Taking Hilbert's tenth problem to mean that individual equations cannot be solved.",
          "Forgetting that rational points on the circle correspond to triples only after clearing denominators.",
        ],
        formulas: [
          "$\\left(\\frac{1-t^2}{1+t^2},\\frac{2t}{1+t^2}\\right)$",
          "$\\sqrt2=[1;\\overline2]$",
          "no general algorithm (Matiyasevich)",
        ],
      },
      quiz: [
        mc("Basics", "A Diophantine equation asks for", "integer solutions", ["real solutions only", "complex solutions", "positive reals"], "Whole-number solutions."),
        mc("Basics", "$ax+by=c$ has integer solutions iff", "$\\gcd(a,b)\\mid c$", ["$a\\mid c$", "$a+b\\mid c$", "$c>a+b$"], "$d$ divides $ax+by$."),
        mc("Key ideas", "A particular solution of $12x+18y=30$ is", "$(-5,5)$", ["$(1,3)$", "$(2,2)$", "$(5,5)$"], "$-60+90=30$."),
        mc("Key ideas", "Every primitive Pythagorean triple has the form", "$(m^2-n^2,2mn,m^2+n^2)$", ["$(m,n,m+n)$", "$(m^2,n^2,mn)$", "$(2m,2n,m+n)$"], "With $m>n$ coprime and opposite parity."),
        mc("Worked examples", "The number of nonnegative solutions of $3x+5y=100$ is", "$7$", ["$6$", "$20$", "$33$"], "$y\\equiv2\\pmod3$, $y\\le20$."),
        mc("Worked examples", "The triple from $(m,n)=(4,3)$ is", "$(7,24,25)$", ["$(5,12,13)$", "$(3,4,5)$", "$(15,8,17)$"], "$16-9$, $24$, $16+9$."),
        mc("Worked examples", "The largest amount that cannot be formed from coins of $3$ and $5$ is", "$7$", ["$4$", "$8$", "$15$"], "$ab-a-b=15-8$.", true),
        mc("Theory and proofs", "Squares modulo $4$ are", "$0$ or $1$", ["$0,1,2$", "$1,2,3$", "$2$ or $3$"], "$0,1,4,9\\equiv0,1,0,1$."),
        mc("Theory and proofs", "Which of these is a sum of two squares?", "$65$", ["$21$", "$3$", "$2023$"], "$1+64$ and $16+49$."),
        mc("Theory and proofs", "A prime $p$ is a sum of two squares iff", "$p=2$ or $p\\equiv1\\pmod4$", ["$p\\equiv3\\pmod4$", "$p>5$", "$p\\equiv1\\pmod3$"], "Equivalent to $-1$ being a quadratic residue.", true),
        mc("Common mistakes", "The solutions of a linear Diophantine equation form", "an infinite family indexed by an integer $t$", ["a single solution", "exactly two solutions", "no solutions always"], "$x=x_0+\\frac bdt$."),
        mc("Common mistakes", "To show $x^2+y^2=2023$ has no integer solutions, you can", "reduce modulo $4$", ["try $x=1,2,3$", "factor $2023$", "use the quadratic formula"], "$2023\\equiv3$, but sums of squares are $0,1,2$."),
        mc("Common mistakes", "In the triple formula, $m$ and $n$ should be", "coprime and of opposite parity", ["both odd", "both even", "equal"], "Otherwise the triple is not primitive.", true),
        mc("Quick reference", "$(3,2)$ solves Pell's equation", "$x^2-2y^2=1$", ["$x^2+y^2=13$ only", "$x^2-3y^2=1$", "$x^2-y^2=1$ with $y=2$ only"], "$9-8=1$."),
        mc("Quick reference", "Fermat's last theorem says $x^n+y^n=z^n$ has no positive integer solutions for", "$n\\ge3$", ["$n=2$", "$n\\ge1$", "$n=1$"], "Proved by Wiles."),
      ],
    },
    {
      id: "rsa-cryptography-key-generation-correctness-crt-decryption-attacks-padding",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "RSA Cryptography: Key Generation, Correctness, CRT Decryption, Attacks and Padding",
      keywords: ["rsa algorithm worked example with small primes", "rsa key generation public and private exponent", "rsa correctness proof via euler's theorem", "rsa correctness proof via eulers theorem", "chinese remainder theorem speedup of rsa decryption", "textbook rsa attacks and padding", "rsa digital signature with the private exponent", "factoring n breaks rsa", "fermat factorization of rsa modulus", "rsa with p 61 and q 53", "why rsa needs random padding", "rsa example", "rsa worked example", "rsa signature", "rsa padding oaep", "oaep padding"],
      intro: [
        "**RSA** is a public-key cryptosystem: anyone can encrypt a message using a **public key**, but only the holder of the **private key** can decrypt. It rests on a simple asymmetry of number theory: multiplying two large primes is easy, but factoring their product is believed to be very hard.",
        "Everything you have seen in this field comes together in RSA: modular arithmetic and inverses (Euclid), Euler's theorem (correctness), repeated squaring (speed), and the Chinese Remainder Theorem (faster decryption).",
        "This guide walks through key generation with real numbers, proves that decryption works, shows the CRT speedup, explains digital signatures, and describes why the plain textbook version is insecure without padding.",
      ],
      key: [
        "**Key generation.** Choose two distinct large primes $p,q$. Let $n=pq$ and $\\varphi(n)=(p-1)(q-1)$. Choose $e$ coprime to $\\varphi(n)$ and let $d\\equiv e^{-1}\\pmod{\\varphi(n)}$ (found with the extended Euclidean algorithm). The public key is $(n,e)$; the private key is $d$.",
        "**Encryption and decryption.** For a message $m<n$: $c=m^e\\bmod n$ and $m=c^d\\bmod n$.",
        "**A worked example.** $p=61$, $q=53$: $n=3233$, $\\varphi=60\\cdot52=3120$. Take $e=17$; then $d=2753$ since $17\\cdot2753=46801=15\\cdot3120+1$. The message $m=65$ encrypts to $c=65^{17}\\bmod3233=2790$, and $2790^{2753}\\bmod3233=65$.",
        "**A tiny example by hand.** $p=5$, $q=11$: $n=55$, $\\varphi=40$, $e=3$, $d=27$ (since $3\\cdot27=81=2\\cdot40+1$). For $m=7$: $c=7^3=343\\equiv13$, and $13^{27}\\equiv7\\pmod{55}$.",
        "**Why it works.** Since $ed=1+k\\varphi(n)$, Euler's theorem gives $m^{ed}=m\\cdot(m^{\\varphi(n)})^k\\equiv m\\pmod n$ when $\\gcd(m,n)=1$.",
        "**Speed.** Exponentiation by repeated squaring needs about $\\log_2d$ squarings: $d=2753$ has $12$ bits, and $65^{17}$ with $17=10001_2$ needs only $4$ squarings and $1$ multiplication.",
        "**CRT decryption.** Compute $m_1=c^{d\\bmod(p-1)}\\bmod p$ and $m_2=c^{d\\bmod(q-1)}\\bmod q$, then combine. With $d_p=53$, $d_q=49$, $q^{-1}\\bmod p=38$: $m_1=4$, $m_2=12$, $h=38(4-12)\\bmod61=1$ and $m=m_2+hq=12+53=65$. This is about four times faster.",
        "**Signatures.** To sign, compute $s=m^d\\bmod n$; anyone can check that $s^e\\bmod n=m$. In the tiny example $7^{27}\\equiv28$ and $28^3\\equiv7\\pmod{55}$. In practice one signs a hash of the message.",
        "**Security.** An attacker who can factor $n$ can compute $\\varphi(n)$ and $d$. Real keys use $2048$-bit or longer moduli. Factoring is the best known attack, but Shor's quantum algorithm would break RSA on a large quantum computer.",
      ],
      theory: [
        "**Correctness for all messages.** The case $\\gcd(m,n)>1$ is rare but still works. If $p\\mid m$, then $m^{ed}\\equiv0\\equiv m\\pmod p$. If $p\\nmid m$, Fermat gives $m^{p-1}\\equiv1$, and $ed\\equiv1\\pmod{p-1}$, so $m^{ed}\\equiv m\\pmod p$. The same holds modulo $q$, and the CRT combines these into $m^{ed}\\equiv m\\pmod{pq}$.",
        "**Why $d$ is hard to find without $p,q$.** Knowing $\\varphi(n)$ is equivalent to factoring $n$: $p$ and $q$ are the roots of $x^2-(n-\\varphi(n)+1)x+n=0$. So the private exponent is as hard to find as the factorization (the RSA problem, recovering $m$ from $c$ without $d$, is believed equally hard but is not proved to be).",
        "**A smaller private exponent.** Because $m^{\\lambda}\\equiv1$ for $\\lambda=\\operatorname{lcm}(p-1,q-1)$, one may use $d\\equiv e^{-1}\\pmod\\lambda$. For $n=3233$, $\\lambda=780$ and $d=413$ also decrypts: $2790^{413}\\equiv65$.",
        "**Why plain RSA is deterministic and malleable.** Encrypting the same message always gives the same ciphertext, so guesses can be tested, and $(c\\cdot r^e)$ decrypts to $m\\cdot r$, so ciphertexts can be altered meaningfully. Padding schemes add randomness and structure to prevent this.",
      ],
      proofs: [
        "**Computing $d$.** Extended Euclid for $17$ and $3120$: $3120=183\\cdot17+9$, $17=1\\cdot9+8$, $9=1\\cdot8+1$, and back-substituting gives $d=2753$; check $17\\cdot2753=46801=15\\cdot3120+1$.",
        "**Encrypting by repeated squaring.** For $65^{17}\\bmod3233$ with $17=10001_2$: square four times and multiply by $65$ once, reducing modulo $3233$ each time, giving $2790$.",
        "**The tiny example.** $13^{27}\\bmod55$: modulo $5$, $13\\equiv3$ and $3^{27}\\equiv3^{3}=27\\equiv2$ (as $3^4\\equiv1$); modulo $11$, $13\\equiv2$ and $2^{27}\\equiv2^{7}=128\\equiv7$ (as $2^{10}\\equiv1$). The CRT gives $x\\equiv2\\pmod5$, $x\\equiv7\\pmod{11}$, so $x=7$.",
        "**CRT decryption in detail.** $c=2790$. Modulo $61$: $2790\\equiv45$ and $45^{53}\\equiv4$. Modulo $53$: $2790\\equiv34$ and $34^{49}\\equiv12$. Then $h=38\\cdot(4-12)\\bmod61=-304\\bmod61=1$, so $m=12+1\\cdot53=65$.",
        "**Fermat factorization.** If $p$ and $q$ are close, $n=a^2-b^2$ with $a=\\frac{p+q}2$: for $n=3233$, $a=57$ gives $57^2-3233=16=4^2$, so $n=(57-4)(57+4)=53\\cdot61$. This is why the two primes must not be close together.",
        "**A small exponent attack.** With $e=3$ and no padding, a short message with $m^3<n$ is not reduced: $c=m^3$ as an integer, and the attacker recovers $m$ by an integer cube root. For $m=3$ and $n=55$, $c=27$ and $\\sqrt[3]{27}=3$.",
      ],
      example: [
        "**HTTPS and email.** RSA (or elliptic-curve methods) authenticates servers and exchanges the symmetric keys that encrypt the actual traffic; RSA is too slow for bulk data.",
        "**Digital signatures.** Software updates, certificates and legal documents are signed with a private key and verified with the public key, proving who produced them and that the content has not changed.",
        "**Key sizes.** A $2048$-bit modulus has about $617$ decimal digits; factoring it with the best known classical algorithm (the number field sieve) is far beyond current computing power.",
      ],
      mistakes: [
        "Using plain 'textbook' RSA without padding; it is deterministic and vulnerable to small-exponent and chosen-ciphertext attacks. Real systems use OAEP for encryption and PSS for signatures.",
        "Choosing primes that are too small, too close together, or reused across keys.",
        "Encrypting a message larger than $n$; it is reduced and cannot be recovered.",
        "Keeping $\\varphi(n)$ or $p,q$ after key generation, which gives away the private key.",
        "Computing $m^e$ as an integer before reducing; use modular reduction after every multiplication.",
      ],
      formulas: [
        "$n=pq$, $\\varphi(n)=(p-1)(q-1)$, $ed\\equiv1\\pmod{\\varphi(n)}$",
        "$c=m^e\\bmod n$, $m=c^d\\bmod n$",
        "$m^{ed}=m^{1+k\\varphi}\\equiv m$",
        "CRT: $m=m_2+q\\left(q^{-1}(m_1-m_2)\\bmod p\\right)$",
        "signature $s=m^d$, verification $s^e\\equiv m$",
      ],
      deep: {
        intro: [
          "**OAEP padding.** Optimal Asymmetric Encryption Padding mixes the message with fresh randomness through two rounds of hashing before encryption, so equal messages encrypt differently and structured attacks fail. Decryption checks the structure and rejects altered ciphertexts.",
          "**Timing and fault attacks.** The time taken, or a computation error in the CRT step, can leak the private key. If a fault corrupts only the computation modulo $p$, then $\\gcd(s_{\\text{bad}}^e-m,n)$ reveals $q$. Implementations must be constant-time and check results.",
          "**Quantum threat.** Shor's algorithm factors $n$ in polynomial time on a quantum computer, which would break RSA. Post-quantum cryptography uses problems (lattices, hash-based signatures) with no known quantum shortcut.",
        ],
        key: [
          "**OAEP** randomizes and structures plaintexts.",
          "**Fault attacks** on the CRT step can reveal a factor.",
          "**Shor's algorithm** would break RSA.",
        ],
        example: [
          "**Randomized.** Two OAEP encryptions of the same message look unrelated.",
          "**Fault.** A bad $m_1$ with correct $m_2$ makes $m_{\\text{bad}}\\equiv m\\pmod q$ but not mod $p$, so $\\gcd(m_{\\text{bad}}^e-c,n)=q$.",
          "**Migration.** Standards bodies now select lattice-based schemes to replace RSA for long-term security.",
        ],
        mistakes: [
          "Implementing RSA from scratch for real use instead of a vetted library.",
          "Ignoring side channels because the mathematics is secure.",
          "Treating quantum-resistant as meaning provably secure.",
        ],
        formulas: [
          "$\\gcd(s_{\\text{bad}}^e-m,n)=q$ after a one-sided fault",
          "Shor: factoring in polynomial time on a quantum computer",
          "OAEP: random seed plus two hash rounds",
        ],
      },
      quiz: [
        mc("Basics", "In RSA the public key consists of", "$(n,e)$", ["$(p,q)$", "$d$ only", "$\\varphi(n)$"], "Everything else stays private."),
        mc("Basics", "RSA decryption computes", "$m=c^d\\bmod n$", ["$m=c^e\\bmod n$", "$m=c/d$", "$m=c+d$"], "The private exponent undoes encryption."),
        mc("Key ideas", "The private exponent $d$ satisfies", "$ed\\equiv1\\pmod{\\varphi(n)}$", ["$ed=n$", "$d=e^2$", "$d=\\varphi(n)-e$ always"], "Found by the extended Euclidean algorithm."),
        mc("Key ideas", "In the example $p=61$, $q=53$, the modulus $n$ is", "$3233$", ["$114$", "$3120$", "$2753$"], "$61\\cdot53$."),
        mc("Worked examples", "With $n=55$, $e=3$, $d=27$, the message $7$ encrypts to", "$13$", ["$7$", "$21$", "$343$"], "$343=6\\cdot55+13$."),
        mc("Worked examples", "In the CRT decryption, $m=m_2+hq$ with $m_2=12$, $h=1$, $q=53$ gives", "$65$", ["$12$", "$53$", "$41$"], "$12+53$."),
        mc("Worked examples", "$n=3233$ is factored quickly by Fermat's method because", "$57^2-3233=16=4^2$", ["it is even", "it is a perfect square", "$57$ divides $n$"], "$n=(57-4)(57+4)$.", true),
        mc("Theory and proofs", "Decryption works because", "$m^{ed}=m^{1+k\\varphi(n)}\\equiv m$ by Euler's theorem", ["$d$ is random", "$e$ and $d$ are equal", "$n$ is even"], "$ed\\equiv1\\pmod{\\varphi(n)}$."),
        mc("Theory and proofs", "Knowing $\\varphi(n)$ for $n=pq$ lets an attacker", "recover $p$ and $q$ and hence $d$", ["nothing useful", "only encrypt", "only verify signatures"], "$p,q$ are roots of $x^2-(n-\\varphi+1)x+n$."),
        mc("Theory and proofs", "A signature on $m$ is", "$s=m^d\\bmod n$, verified by $s^e\\equiv m$", ["$s=m^e$", "$s=m+d$", "$s=m/d$"], "Only the private key holder can compute $s$.", true),
        mc("Common mistakes", "Textbook RSA without padding is insecure because it is", "deterministic and malleable", ["too slow", "too long", "based on a hard problem"], "Equal messages give equal ciphertexts."),
        mc("Common mistakes", "With $e=3$ and no padding, a very short message can be recovered by", "taking an ordinary integer cube root of $c$", ["factoring $n$", "guessing $d$", "reducing mod $\\varphi$"], "$m^3<n$ so there is no reduction."),
        mc("Common mistakes", "The two primes $p,q$ should not be too close because", "Fermat's method then factors $n$ quickly", ["they must differ in sign", "$\\varphi(n)$ becomes $0$", "$e$ becomes even"], "$n=a^2-b^2$ with small $b$.", true),
        mc("Quick reference", "RSA decryption is sped up about four-fold by", "the Chinese Remainder Theorem", ["Fermat's last theorem", "Wilson's theorem", "quadratic reciprocity"], "Work modulo $p$ and $q$ with half-size exponents."),
        mc("Quick reference", "The best known classical attack on RSA keys is", "factoring $n$", ["guessing $e$", "inverting $\\varphi$", "differentiating $n$"], "The number field sieve."),
      ],
    },
  );

  // ---- Diophantine: the lattice points on 12x + 18y = 30; two Pythagorean triangles. ----
  const latticeLine = (() => {
    const ox = 190; const oy = 100; const s = 14;
    const P = (x, y) => [ox + x * s, oy - y * s];
    let inner = text(240, 14, "12x + 18y = 30 has integer solutions on a line", label("fg-ta", "middle", 12));
    for (let gx = -7; gx <= 6; gx++) inner += line(...P(gx, -2.2), ...P(gx, 5.4), "fg-axis");
    for (let gy = -2; gy <= 5; gy++) inner += line(...P(-7.4, gy), ...P(6.4, gy), "fg-axis");
    inner += line(...P(-5.7, 5.467), ...P(5.6, -2.067), "fg-a");
    [[-5, 5], [-2, 3], [1, 1], [4, -1]].forEach(([x, y]) => { inner += circle(...P(x, y), 5, "fg-solid-b"); });
    inner += text(P(-5, 5)[0] + 8, P(-5, 5)[1] - 6, "(-5, 5)", label("fg-tb", "start", 10)) + text(P(1, 1)[0] + 8, P(1, 1)[1] - 6, "(1, 1)", label("fg-tb", "start", 10)) + text(P(4, -1)[0] + 6, P(4, -1)[1] - 6, "(4, -1)", label("fg-tb", "start", 10));
    inner += text(404, 56, "gcd = 6 divides 30", label("fg-t", "middle", 11)) + text(404, 78, "x = -5 + 3t", label("fg-ta", "middle", 12)) + text(404, 98, "y = 5 - 2t", label("fg-ta", "middle", 12)) + text(404, 126, "a lattice point every", label("fg-tm", "middle", 10)) + text(404, 140, "3 across and 2 down", label("fg-tm", "middle", 10));
    return FG.svg(inner, "A grid with the line 12x plus 18y equals 30 drawn through the integer lattice points minus 5 comma 5, minus 2 comma 3, 1 comma 1 and 4 comma minus 1; the general integer solution is x equals minus 5 plus 3t and y equals 5 minus 2t, a lattice point every 3 steps across and 2 steps down", { w: 480, h: 176 });
  })();
  const triples = (() => {
    const tri = (x0, y0, a, b, k, cls, fill) => poly([[x0, y0], [x0 + a * k, y0], [x0, y0 - b * k]], fill) + poly([[x0, y0], [x0 + a * k, y0], [x0, y0 - b * k]], cls);
    let inner = text(240, 14, "triples (m^2 - n^2, 2mn, m^2 + n^2)", label("fg-ta", "middle", 12));
    inner += tri(40, 120, 3, 4, 18, "fg-a", "fg-fill-a") + text(40 + 27, 134, "3", label("fg-t", "middle", 11)) + text(30, 84, "4", label("fg-t", "end", 11)) + text(80, 78, "5", label("fg-tb", "start", 11));
    inner += tri(150, 120, 5, 12, 7, "fg-c", "fg-fill-c") + text(150 + 17, 134, "5", label("fg-t", "middle", 11)) + text(140, 82, "12", label("fg-t", "end", 11)) + text(190, 74, "13", label("fg-tb", "start", 11));
    inner += text(280, 52, "(m, n) = (2, 1): 3, 4, 5", label("fg-t", "start", 11)) + text(280, 74, "(m, n) = (3, 2): 5, 12, 13", label("fg-t", "start", 11)) + text(280, 96, "(m, n) = (4, 1): 15, 8, 17", label("fg-t", "start", 11)) + text(280, 118, "(m, n) = (4, 3): 7, 24, 25", label("fg-t", "start", 11));
    inner += text(280, 144, "m, n coprime, opposite parity", label("fg-tc", "start", 11));
    return FG.svg(inner, "Two right triangles drawn to scale, with sides 3, 4, 5 and 5, 12, 13, beside a list of the primitive Pythagorean triples produced by the pairs m, n equal to 2 1, 3 2, 4 1 and 4 3: 3 4 5, 5 12 13, 15 8 17 and 7 24 25, with m and n coprime and of opposite parity", { w: 480, h: 176 });
  })();
  FIGURES["diophantine-equations-linear-pythagorean-triples-sums-of-squares-pell-descent"] = [
    { section: "Key ideas", caption: "The integer solutions of a linear Diophantine equation are the lattice points on one straight line, equally spaced.", svg: latticeLine },
    { section: "Worked examples", caption: "Every pair (m, n) of coprime numbers of opposite parity produces a right triangle with whole-number sides.", svg: triples },
  ];

  // ---- RSA: the key and message flow; the CRT decryption steps. ----
  const rsaFlow = (() => {
    let inner = text(240, 14, "RSA with p = 61, q = 53", label("fg-ta", "middle", 12));
    inner += rect(16, 30, 220, 62, "fg-fill-a", 6) + text(126, 48, "keys", label("fg-ta", "middle", 12)) + text(126, 65, "n = 3233, phi = 3120", label("fg-t", "middle", 11)) + text(126, 83, "e = 17 (public), d = 2753 (private)", label("fg-t", "middle", 10));
    inner += rect(256, 30, 208, 62, "fg-fill-c", 6) + text(360, 48, "check", label("fg-tc", "middle", 12)) + text(360, 65, "17 . 2753 = 46801", label("fg-t", "middle", 11)) + text(360, 83, "= 15 . 3120 + 1", label("fg-t", "middle", 11));
    inner += rect(16, 112, 110, 34, "fg-fill-b", 6) + text(71, 134, "m = 65", label("fg-tb", "middle", 14));
    inner += arrow(130, 129, 176, 129, "fg-ink") + text(153, 121, "m^17", label("fg-t", "middle", 10));
    inner += rect(180, 112, 110, 34, "fg-fill-b", 6) + text(235, 134, "c = 2790", label("fg-tb", "middle", 14));
    inner += arrow(294, 129, 340, 129, "fg-ink") + text(317, 121, "c^2753", label("fg-t", "middle", 10));
    inner += rect(344, 112, 110, 34, "fg-fill-c", 6) + text(399, 134, "m = 65", label("fg-tc", "middle", 14));
    inner += text(240, 166, "everything mod 3233; only the key holder knows d", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A flow for RSA with primes 61 and 53: keys n equals 3233, phi equals 3120, public exponent 17, private exponent 2753, verified because 17 times 2753 equals 15 times 3120 plus 1; the message 65 is raised to the 17th power to give the ciphertext 2790, which is raised to the 2753rd power to recover 65, all modulo 3233", { w: 480, h: 176 });
  })();
  const crtDecrypt = (() => {
    let inner = text(240, 14, "CRT decryption of c = 2790", label("fg-ta", "middle", 12));
    inner += rect(20, 34, 200, 38, "fg-fill-a", 6) + text(120, 52, "mod p = 61: d_p = 53", label("fg-t", "middle", 11)) + text(120, 67, "m1 = 45^53 = 4", label("fg-ta", "middle", 12));
    inner += rect(260, 34, 200, 38, "fg-fill-b", 6) + text(360, 52, "mod q = 53: d_q = 49", label("fg-t", "middle", 11)) + text(360, 67, "m2 = 34^49 = 12", label("fg-tb", "middle", 12));
    inner += arrow(120, 74, 200, 100, "fg-ink") + arrow(360, 74, 280, 100, "fg-ink");
    inner += rect(150, 100, 180, 32, "fg-fill-c", 6) + text(240, 116, "h = 38 (m1 - m2) mod 61 = 1", label("fg-t", "middle", 11)) + text(240, 128, "q inverse mod p = 38", label("fg-tm", "middle", 9));
    inner += text(240, 152, "m = m2 + h q = 12 + 53 = 65", label("fg-tc", "middle", 14));
    inner += text(240, 168, "two half-size exponentiations instead of one full-size one", label("fg-tm", "middle", 10));
    return FG.svg(inner, "The Chinese Remainder Theorem speedup for RSA decryption of 2790: compute m1 equals 4 modulo 61 and m2 equals 12 modulo 53 with smaller exponents 53 and 49, combine with h equal to 38 times m1 minus m2 modulo 61 equal to 1, and get m equal to 12 plus 53 equal to 65", { w: 480, h: 176 });
  })();
  FIGURES["rsa-cryptography-key-generation-correctness-crt-decryption-attacks-padding"] = [
    { section: "Key ideas", caption: "Encrypt with the public exponent, decrypt with the private one: the message comes back.", svg: rsaFlow },
    { section: "Worked examples", caption: "Working modulo each prime separately uses half-size exponents and the CRT puts the answers together.", svg: crtDecrypt },
  ];
})();
