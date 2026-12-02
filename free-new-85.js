// Free-response questions for guides added after the first library (batch 85: mathematics, undergraduate, Introductory abstract algebra).

(() => {
  Object.assign(FREE_RESPONSE, {
    "groups-axioms-examples-cyclic-dihedral-symmetric-orders-of-elements": [
      fr(
        "(a) State the group axioms. (b) Show that $(\\mathbb Z,\\cdot)$ is not a group. (c) Prove that the identity and inverses in a group are unique.",
        "**(a)** Closure; associativity; an identity $e$ with $ea=ae=a$; and an inverse $a^{-1}$ for every $a$ with $aa^{-1}=a^{-1}a=e$.",
        "**(b)** There is no integer $x$ with $2x=1$, so $2$ has no inverse (and $0$ has none either).",
        "**(c)** If $e,e'$ are identities, $e=ee'=e'$. If $b,c$ are inverses of $a$, then $b=b(ac)=(ba)c=c$.",
      ),
      fr(
        "(a) Find the orders of all elements of $\\mathbb Z/12$ and the generators. (b) Show $(\\mathbb Z/8)^\\times$ and $(\\mathbb Z/10)^\\times$ are not isomorphic. (c) Show $S_3$ is not abelian and find the orders of its elements.",
        "**(a)** The orders of $0,\\ldots,11$ are $1,12,6,4,3,12,2,12,3,4,6,12$; the generators are $1,5,7,11$.",
        "**(b)** In $(\\mathbb Z/8)^\\times=\\{1,3,5,7\\}$ every non-identity element squares to $1$ (no element of order $4$). In $(\\mathbb Z/10)^\\times=\\{1,3,7,9\\}$, $3$ has order $4$ ($3,9,7,1$). Isomorphisms preserve element orders.",
        "**(c)** $(12)(23)=(123)$ but $(23)(12)=(132)$. The orders are $1$ for $e$, $2$ for the three transpositions and $3$ for the two $3$-cycles.",
      ),
    ],
    "subgroups-cosets-lagrange-theorem-normal-subgroups-index-quotients": [
      fr(
        "(a) State the subgroup test. (b) List the subgroups of $\\mathbb Z/12$. (c) State and prove Lagrange's theorem.",
        "**(a)** A nonempty $H\\subseteq G$ is a subgroup iff $ab^{-1}\\in H$ for all $a,b\\in H$.",
        "**(b)** One for each divisor of $12$: of orders $1,2,3,4,6,12$, namely $\\{0\\}$, $\\langle6\\rangle$, $\\langle4\\rangle$, $\\langle3\\rangle$, $\\langle2\\rangle$ and $\\mathbb Z/12$.",
        "**(c)** $|H|$ divides $|G|$. Each left coset $gH$ has $|H|$ elements (the map $h\\mapsto gh$ is a bijection), and two cosets are equal or disjoint, so the cosets partition $G$ into $[G:H]$ pieces of size $|H|$, giving $|G|=[G:H]|H|$.",
      ),
      fr(
        "(a) For $H=\\{e,(12)\\}\\le S_3$ compute the left cosets and the right coset $H(13)$. Is $H$ normal? (b) Use Lagrange to prove a group of prime order is cyclic and to prove Fermat's little theorem. (c) Why does $A_4$ have no subgroup of order $6$?",
        "**(a)** The left cosets are $H$, $(13)H=\\{(13),(123)\\}$ and $(23)H=\\{(23),(132)\\}$, but $H(13)=\\{(13),(132)\\}\\ne(13)H$. So $H$ is not normal.",
        "**(b)** For $g\\ne e$ in a group of prime order $p$, $\\operatorname{ord}(g)\\mid p$ and $\\ne1$, so $g$ generates. In $(\\mathbb Z/p)^\\times$ of order $p-1$, $a^{p-1}=1$ since the order of $a$ divides $p-1$.",
        "**(c)** A subgroup of order $6$ would have index $2$, hence be normal and contain the square of every element. Each of the eight $3$-cycles $g$ equals $(g^{-1})^2$, so all eight would be in a set of six elements, a contradiction.",
      ),
    ],
    "rings-fields-integral-domains-zero-divisors-units-ideals-finite-fields": [
      fr(
        "(a) Find the units and zero divisors of $\\mathbb Z/6$ and $\\mathbb Z/12$. (b) For which $n$ is $\\mathbb Z/n$ a field and why? (c) Prove a finite integral domain is a field.",
        "**(a)** $\\mathbb Z/6$: units $1,5$; zero divisors $2,3,4$. $\\mathbb Z/12$: units $1,5,7,11$ (those coprime to $12$); the zero divisors are the other nonzero elements $2,3,4,6,8,9,10$.",
        "**(b)** Exactly when $n$ is prime: then $\\gcd(a,n)=1$ gives $ax\\equiv1$ by Bezout; if $n=ab$ with $1<a,b<n$ then $ab=0$ gives zero divisors.",
        "**(c)** For $a\\ne0$, $x\\mapsto ax$ is injective (since $ax=ay\\Rightarrow a(x-y)=0\\Rightarrow x=y$), hence surjective on the finite set, so $ab=1$ for some $b$.",
      ),
      fr(
        "(a) Construct the field with $4$ elements and show every nonzero element has an inverse. (b) Why is $\\mathbb Z/4$ not a field? (c) Factor $5$ in the Gaussian integers.",
        "**(a)** $\\mathbb F_4=\\mathbb F_2[x]/(x^2+x+1)=\\{0,1,x,x+1\\}$ with $x^2=x+1$. Then $x(x+1)=x^2+x=1$, so $x^{-1}=x+1$, and $1\\cdot1=1$.",
        "**(b)** $2\\cdot2=0$ in $\\mathbb Z/4$, so $2$ is a zero divisor and has no inverse.",
        "**(c)** $5=(2+i)(2-i)$, with each factor of norm $5$, a prime of $\\mathbb Z$, so the factors are irreducible in $\\mathbb Z[i]$.",
      ),
    ],
    "polynomial-rings-division-algorithm-irreducibles-eisenstein-quotient-fields": [
      fr(
        "(a) State the division algorithm for polynomials over a field. (b) Divide $x^3-2x^2-x+2$ by $x-2$ and factor completely. (c) Why does a degree-$n$ polynomial over a field have at most $n$ roots?",
        "**(a)** For $g\\ne0$, there are unique $q,r$ with $f=qg+r$ and $\\deg r<\\deg g$.",
        "**(b)** $x^3-2x^2-x+2=(x-2)(x^2-1)=(x-2)(x-1)(x+1)$, with remainder $0$ since $f(2)=0$.",
        "**(c)** Each root $a$ gives a factor $x-a$ (factor theorem), and degrees add under multiplication in an integral domain.",
      ),
      fr(
        "(a) Decide whether $x^2+1$ is irreducible over $\\mathbb R$, $\\mathbb C$, $\\mathbb F_2$, $\\mathbb F_3$ and $\\mathbb F_5$. (b) Construct a field with $25$ elements. (c) Apply Eisenstein's criterion to $x^3+2x+2$.",
        "**(a)** Irreducible over $\\mathbb R$; $(x-i)(x+i)$ over $\\mathbb C$; $(x+1)^2$ over $\\mathbb F_2$; irreducible over $\\mathbb F_3$ (no root); $(x-2)(x+2)$ over $\\mathbb F_5$ since $2^2+1=5\\equiv0$.",
        "**(b)** $x^2+2$ has no root in $\\mathbb F_5$ ($-2\\equiv3$ is not a square), so it is irreducible and $\\mathbb F_5[x]/(x^2+2)$ is a field with $5^2=25$ elements.",
        "**(c)** With $p=2$: $2$ divides $0,2,2$, $2\\nmid1$, and $4\\nmid2$, so the polynomial is irreducible over $\\mathbb Q$.",
      ),
    ],
    "homomorphisms-kernels-isomorphism-theorems-quotient-groups-and-rings": [
      fr(
        "(a) Define a homomorphism and prove its kernel is a normal subgroup. (b) Find the kernel of $\\operatorname{sign}:S_3\\to\\{\\pm1\\}$. (c) State the first isomorphism theorem and apply it to this map.",
        "**(a)** $\\varphi(ab)=\\varphi(a)\\varphi(b)$. For $k\\in\\ker\\varphi$, $\\varphi(gkg^{-1})=\\varphi(g)e\\varphi(g)^{-1}=e$, so $gkg^{-1}\\in\\ker\\varphi$.",
        "**(b)** $A_3=\\{e,(123),(132)\\}$.",
        "**(c)** $G/\\ker\\varphi\\cong\\operatorname{im}\\varphi$. Here $S_3/A_3\\cong\\{\\pm1\\}$ (order $6/3=2$).",
      ),
      fr(
        "(a) Show $a\\mapsto a\\bmod4$ from $\\mathbb Z/12$ to $\\mathbb Z/4$ is a homomorphism and find its kernel and cosets. (b) Show $\\mathbb Z/6\\cong\\mathbb Z/2\\times\\mathbb Z/3$. (c) Show $\\mathbb Z/4\\not\\cong V_4$ and $\\mathbb Z/6\\not\\cong S_3$.",
        "**(a)** $(a+b)\\bmod4=(a\\bmod4+b\\bmod4)\\bmod4$. The kernel is $\\{0,4,8\\}$ and the cosets are $\\{0,4,8\\},\\{1,5,9\\},\\{2,6,10\\},\\{3,7,11\\}$.",
        "**(b)** $a\\mapsto(a\\bmod2,a\\bmod3)$ is a homomorphism sending $0,\\ldots,5$ to six distinct pairs, so it is bijective.",
        "**(c)** $\\mathbb Z/4$ has an element of order $4$ and $V_4$ does not. $\\mathbb Z/6$ is abelian and $S_3$ is not.",
      ),
    ],
  });
})();
