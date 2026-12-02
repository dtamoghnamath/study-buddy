// Free-response questions for guides added after the first library (batch 82: mathematics, undergraduate, Discrete mathematics).

(() => {
  Object.assign(FREE_RESPONSE, {
    "recurrence-relations-linear-constant-coefficients-characteristic-roots-solving": [
      fr(
        "(a) Solve $a_n=5a_{n-1}-6a_{n-2}$ with $a_0=1$, $a_1=4$. (b) Verify $a_2$ and $a_3$. (c) Which term dominates for large $n$?",
        "**(a)** The characteristic equation $r^2-5r+6=0$ has roots $2$ and $3$, so $a_n=A2^n+B3^n$ with $A+B=1$, $2A+3B=4$, giving $A=-1$, $B=2$ and $a_n=2\\cdot3^n-2^n$.",
        "**(b)** From the recurrence, $a_2=5\\cdot4-6\\cdot1=14$ and $a_3=5\\cdot14-6\\cdot4=46$; the formula gives $18-4=14$ and $54-8=46$.",
        "**(c)** The root $3$ dominates, so $a_n$ grows like $2\\cdot3^n$.",
      ),
      fr(
        "(a) Solve $a_n=4a_{n-1}-4a_{n-2}$ with $a_0=1$, $a_1=0$. (b) Solve $a_n=3a_{n-1}+2^n$ with $a_0=1$. (c) Find a recurrence for the number $f_n$ of domino tilings of a $2\\times n$ board.",
        "**(a)** The double root $r=2$ gives $a_n=(A+Bn)2^n$ with $A=1$ and $2(1+B)=0$, so $a_n=(1-n)2^n$.",
        "**(b)** Try the particular solution $C2^n$: $2C=3C+2$ gives $C=-2$. Then $a_n=A3^n-2^{n+1}$ with $A-2=1$, so $a_n=3^{n+1}-2^{n+1}$.",
        "**(c)** If the last column is a vertical domino, $f_{n-1}$ tilings remain; otherwise the last two columns hold two stacked horizontal dominoes, leaving $f_{n-2}$. So $f_n=f_{n-1}+f_{n-2}$ with $f_1=1$, $f_2=2$.",
      ),
    ],
    "generating-functions-ordinary-power-series-counting-solving-recurrences": [
      fr(
        "(a) Use a generating function to count the nonnegative solutions of $x_1+x_2+x_3=10$. (b) Count those with every $x_i\\le4$. (c) How many ways can two dice sum to $7$?",
        "**(a)** The coefficient of $x^{10}$ in $(1-x)^{-3}$ is $\\binom{12}2=66$.",
        "**(b)** $(1+x+\\cdots+x^4)^3=(1-x^5)^3(1-x)^{-3}$, so the coefficient is $\\binom{12}2-3\\binom72+3\\binom22=66-63+3=6$.",
        "**(c)** The coefficient of $x^7$ in $(x+\\cdots+x^6)^2$ is $6$.",
      ),
      fr(
        "(a) Derive the generating function of the Fibonacci numbers. (b) Use it to obtain Binet's formula. (c) Show the Catalan numbers satisfy $c_n=\\sum c_kc_{n-1-k}$ and compute $c_4$.",
        "**(a)** From $F_n=F_{n-1}+F_{n-2}$ we get $F(x)-x=xF(x)+x^2F(x)$, so $F(x)=\\frac x{1-x-x^2}$.",
        "**(b)** Partial fractions give $\\frac1{\\sqrt5}\\left(\\frac1{1-\\varphi x}-\\frac1{1-\\psi x}\\right)$, so $F_n=\\frac{\\varphi^n-\\psi^n}{\\sqrt5}$.",
        "**(c)** $C(x)=1+xC(x)^2$ gives $c_n=\\sum_{k=0}^{n-1}c_kc_{n-1-k}$, so $c_4=c_0c_3+c_1c_2+c_2c_1+c_3c_0=5+2+2+5=14$.",
      ),
    ],
    "inclusion-exclusion-principle-derangements-sieve-surjections-euler-totient": [
      fr(
        "(a) State inclusion-exclusion for three sets. (b) How many of $1,\\ldots,100$ are divisible by none of $2,3,5$? (c) Why is each element of the union counted exactly once?",
        "**(a)** $|A\\cup B\\cup C|=|A|+|B|+|C|-|A\\cap B|-|A\\cap C|-|B\\cap C|+|A\\cap B\\cap C|$.",
        "**(b)** The union has $50+33+20-16-10-6+3=74$ elements, so $100-74=26$ numbers are divisible by none.",
        "**(c)** An element in exactly $k$ sets is counted $\\binom k1-\\binom k2+\\cdots=1-\\sum_{j=0}^k(-1)^j\\binom kj=1$ times.",
      ),
      fr(
        "(a) Derive the formula for the number $D_n$ of derangements and compute $D_4$. (b) Count the onto functions from a $5$-element set to a $3$-element set. (c) Compute $\\varphi(30)$.",
        "**(a)** Let $A_i$ be permutations fixing $i$; any $j$ of them intersect in $(n-j)!$ permutations, so $D_n=\\sum(-1)^j\\binom nj(n-j)!=n!\\sum\\frac{(-1)^j}{j!}$. For $n=4$: $24-24+12-4+1=9$.",
        "**(b)** $3^5-3\\cdot2^5+3\\cdot1^5=243-96+3=150$.",
        "**(c)** $\\varphi(30)=30\\cdot\\frac12\\cdot\\frac23\\cdot\\frac45=8$.",
      ),
    ],
    "combinatorial-identities-pascal-vandermonde-double-counting-catalan-numbers": [
      fr(
        "(a) Give a combinatorial proof of Pascal's rule. (b) Prove $\\sum k\\binom nk=n2^{n-1}$ by double counting and check $n=5$. (c) Use Vandermonde's identity to evaluate $\\sum\\binom4k^2$.",
        "**(a)** Choose $k$ people from $n$ and single out one person: that person is in the committee ($\\binom{n-1}{k-1}$ ways) or not ($\\binom{n-1}k$), so $\\binom nk=\\binom{n-1}{k-1}+\\binom{n-1}k$.",
        "**(b)** Count (committee, chair) pairs two ways: $\\sum k\\binom nk$ by committee size, or pick the chair first ($n$ ways) and any subset of the rest ($2^{n-1}$). For $n=5$, both give $80$.",
        "**(c)** With $m=n=r=4$ and $\\binom4{4-k}=\\binom4k$: $\\sum\\binom4k^2=\\binom84=70$.",
      ),
      fr(
        "(a) Compute the number of arrangements of MISSISSIPPI. (b) Count the positive integer solutions of $x_1+x_2+x_3=10$. (c) Show $C_4=14$ using $C_n=\\binom{2n}n-\\binom{2n}{n+1}$.",
        "**(a)** $\\frac{11!}{1!4!4!2!}=34650$.",
        "**(b)** Stars and bars with positive parts: $\\binom{9}{2}=36$.",
        "**(c)** $\\binom84-\\binom85=70-56=14$, which equals $\\frac15\\binom84$.",
      ),
    ],
    "boolean-algebra-laws-normal-forms-karnaugh-maps-nand-universality": [
      fr(
        "(a) Prove the absorption law $a+ab=a$ algebraically. (b) Prove the consensus theorem $ab+\\bar ac+bc=ab+\\bar ac$. (c) Verify De Morgan's law $\\overline{ab}=\\bar a+\\bar b$ with a truth table.",
        "**(a)** $a+ab=a\\cdot1+a\\cdot b=a(1+b)=a$.",
        "**(b)** $bc=abc+\\bar abc$; the first term is absorbed by $ab$ and the second by $\\bar ac$, so $bc$ adds nothing.",
        "**(c)** For $(a,b)=(0,0),(0,1),(1,0),(1,1)$, both $\\overline{ab}$ and $\\bar a+\\bar b$ equal $1,1,1,0$.",
      ),
      fr(
        "(a) Find the DNF of the majority function of $a,b,c$ and simplify it. (b) Show how NAND alone builds NOT, AND and OR. (c) How many Boolean functions are there of $4$ variables?",
        "**(a)** The DNF is $\\bar abc+a\\bar bc+ab\\bar c+abc$. Using $abc$ three times, $\\bar abc+abc=bc$, $a\\bar bc+abc=ac$ and $ab\\bar c+abc=ab$, so the function is $ab+ac+bc$.",
        "**(b)** $\\bar a=\\text{NAND}(a,a)$; $ab=\\text{NAND}(\\text{NAND}(a,b),\\text{NAND}(a,b))$; $a+b=\\text{NAND}(\\text{NAND}(a,a),\\text{NAND}(b,b))$.",
        "**(c)** $2^{2^4}=2^{16}=65536$.",
      ),
    ],
  });
})();
