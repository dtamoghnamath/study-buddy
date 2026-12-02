// Free-response questions for guides added after the first library (batch 75: mathematics, high school, discrete mathematics and contest math).

(() => {
  Object.assign(FREE_RESPONSE, {
    "mathematical-induction-proofs-sums-divisibility-inequalities": [
      fr(
        "(a) Prove by induction that $1+2+\\cdots+n=\\frac{n(n+1)}2$. (b) Prove by induction that $3$ divides $4^n-1$ for all $n\\ge1$. (c) Why is the base case necessary? Give a false statement whose inductive step works.",
        "**(a)** Base: $1=\\frac{1\\cdot2}2$. Step: assuming the formula for $k$, $\\frac{k(k+1)}2+(k+1)=\\frac{(k+1)(k+2)}2$, which is the formula for $k+1$.",
        "**(b)** Base: $4-1=3$. Step: if $4^k-1=3m$ then $4^{k+1}-1=4(3m+1)-1=12m+3=3(4m+1)$.",
        "**(c)** Without a base case nothing starts the chain. The statement $n=n+1$ has a valid step (add $1$ to both sides of $k=k+1$) but is false for every $n$.",
      ),
      fr(
        "(a) Show that the Tower of Hanoi with $n$ disks takes $2^n-1$ moves and compute the case $n=10$. (b) Prove $2^n>n^2$ for all $n\\ge5$ and say why the base case is $5$. (c) Explain the flaw in the argument that all horses are the same color.",
        "**(a)** For $n=1$ one move. To move $k+1$ disks: move $k$ aside ($2^k-1$), move the largest ($1$), move $k$ back ($2^k-1$): $2^{k+1}-1$. For $n=10$ that is $1023$ moves.",
        "**(b)** Base $2^5=32>25$. Step: $2^{k+1}>2k^2=k^2+k^2\\ge k^2+2k+1=(k+1)^2$ when $k\\ge3$. The base is $5$ because the statement fails at $n=2,3,4$ ($4=4$, $8<9$, $16=16$).",
        "**(c)** The step from $1$ horse to $2$ horses fails: the two groups of $k=1$ horses do not overlap, so no common horse forces the colors to match. A step must work for every $k$ from the base case on.",
      ),
    ],
    "pigeonhole-principle-generalized-applications-remainders": [
      fr(
        "(a) State the pigeonhole principle and use it to show that among $13$ people two share a birth month. (b) How many people guarantee that at least $9$ share a birth month? (c) Why does the principle not tell you who shares?",
        "**(a)** If more than $n$ objects go into $n$ boxes, some box holds two. $13$ people, $12$ months.",
        "**(b)** Some month has at least $\\lceil\\frac m{12}\\rceil$ people; we need $\\lceil\\frac m{12}\\rceil\\ge9$, which first happens at $m=97$ ($\\lceil\\frac{97}{12}\\rceil=9$), while $96$ people could have exactly $8$ in each month.",
        "**(c)** The proof is by contradiction (if every box had at most one object there would be at most $n$ objects). It shows existence only; it does not locate the crowded box.",
      ),
      fr(
        "(a) Show that among any $5$ integers two have a difference divisible by $4$. (b) Show that $5$ points in a $2\\times2$ square include two at distance at most $\\sqrt2$. (c) Show that among any $51$ numbers chosen from $1,\\ldots,100$ one divides another.",
        "**(a)** There are four remainders mod $4$ and five numbers, so two share a remainder and their difference is a multiple of $4$.",
        "**(b)** Split into four unit squares; two points share a unit square, and two points in a unit square are at most its diagonal $\\sqrt2$ apart.",
        "**(c)** Write each number as $2^a\\cdot m$ with $m$ odd. There are $50$ odd values of $m$ below $100$, so two chosen numbers share the same $m$; the one with the smaller power of $2$ divides the other.",
      ),
    ],
    "divisibility-gcd-euclidean-algorithm-bezout-modular-arithmetic": [
      fr(
        "(a) Use the Euclidean algorithm to find $\\gcd(252,198)$ and $\\text{lcm}(252,198)$. (b) Write the gcd as $252x+198y$. (c) Does $252x+198y=10$ have integer solutions? Does $252x+198y=36$?",
        "**(a)** $252=1\\cdot198+54$, $198=3\\cdot54+36$, $54=1\\cdot36+18$, $36=2\\cdot18$: $\\gcd=18$; $\\text{lcm}=\\frac{252\\cdot198}{18}=2772$.",
        "**(b)** Back-substituting: $18=54-36=4\\cdot252-5\\cdot198$ (check $1008-990=18$).",
        "**(c)** Solvable exactly when $18$ divides the right side. $10$ is not a multiple of $18$, so no; $36=2\\cdot18$, so yes: $x=8$, $y=-10$.",
      ),
      fr(
        "(a) Find the last digit of $7^{100}$. (b) Find $7^{-1}\\pmod{26}$ and explain why $6^{-1}\\pmod9$ does not exist. (c) Use $10\\equiv1\\pmod9$ to explain the divisibility rule for $9$ and decide whether $9\\mid4572$.",
        "**(a)** Last digits of $7^n$ repeat $7,9,3,1$ with period $4$; $100$ is a multiple of $4$, so the digit is $1$.",
        "**(b)** $7\\cdot15=105=4\\cdot26+1$, so $7^{-1}\\equiv15$. $\\gcd(6,9)=3\\neq1$: every $6x$ is a multiple of $3$ and never $\\equiv1\\pmod9$.",
        "**(c)** Each $10^k\\equiv1\\pmod9$, so a number is congruent to its digit sum. $4+5+7+2=18$ is divisible by $9$, hence $9\\mid4572$.",
      ),
    ],
    "am-gm-inequality-optimization-cauchy-schwarz-contest-inequalities": [
      fr(
        "(a) Prove $\\frac{a+b}2\\ge\\sqrt{ab}$ for $a,b\\ge0$ and state when equality holds. (b) Find the minimum of $x+\\frac4x$ for $x>0$. (c) Find the largest value of $x(10-x)$.",
        "**(a)** $(\\sqrt a-\\sqrt b)^2\\ge0$ expands to $a+b\\ge2\\sqrt{ab}$. Equality holds exactly when $a=b$.",
        "**(b)** $x+\\frac4x\\ge2\\sqrt{4}=4$, with equality when $x=\\frac4x$, so $x=2$; the minimum is $4$.",
        "**(c)** $x(10-x)\\le\\left(\\frac{10}2\\right)^2=25$, attained at $x=5$.",
      ),
      fr(
        "(a) You drive $40$ mph for half the distance and $60$ mph for the other half. Find the average speed and compare it with the arithmetic and geometric means. (b) Verify the Cauchy-Schwarz inequality for $(1,2)$ and $(3,4)$. (c) Why must you check that equality is attainable when using AM-GM for a minimum?",
        "**(a)** Average speed $=\\frac{2\\cdot40\\cdot60}{100}=48$ mph (harmonic mean). AM $=50$, GM $=\\sqrt{2400}\\approx48.99$: $48<48.99<50$.",
        "**(b)** $(1^2+2^2)(3^2+4^2)=125\\ge(3+8)^2=121$; the difference is $(1\\cdot4-2\\cdot3)^2=4$.",
        "**(c)** The inequality only gives a lower bound; it is the minimum only if some $x$ makes the bound an equality (here $x=2$). Otherwise the bound may never be reached.",
      ),
    ],
    "binary-and-number-bases-conversion-arithmetic-hexadecimal": [
      fr(
        "(a) Convert $1011_2$ and $\\text{2F}_{16}$ to decimal. (b) Convert $100$ to binary using repeated division and to hexadecimal. (c) Add $1011_2+110_2$ and check in decimal.",
        "**(a)** $8+2+1=11$; $2\\cdot16+15=47$.",
        "**(b)** Remainders $0,0,1,0,0,1,1$ read bottom to top give $1100100_2$ ($64+32+4$). In hex $100=6\\cdot16+4=64_{16}$.",
        "**(c)** $1011_2+110_2=10001_2$. Check: $11+6=17=16+1$.",
      ),
      fr(
        "(a) How many values can $8$ bits represent, and what is the color #FF8800 in decimal red, green, blue values? (b) Why does $0.1$ repeat in binary but $\\frac18$ does not? (c) In $8$-bit two's complement find the representation of $-5$ and explain why addition still works.",
        "**(a)** $2^8=256$ values. #FF8800: red $255$, green $136$, blue $0$ (orange).",
        "**(b)** A fraction terminates in base $b$ only when its denominator has no prime factor outside those of $b$. $\\frac18=\\frac1{2^3}$ terminates in base $2$; $\\frac1{10}$ has the factor $5$, so it repeats.",
        "**(c)** $-5=256-5=251=11111011_2$ (flip $00000101$ and add $1$). Since $x$ and $x-256$ are equal mod $256$, adding $5+251=256$ leaves $0$ once the ninth bit is dropped.",
      ),
    ],
  });
})();
