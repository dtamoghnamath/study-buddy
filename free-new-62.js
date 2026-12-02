// Free-response questions for guides added after the first library (batch 62: computer science, graduate, programming language theory).

(() => {
  Object.assign(FREE_RESPONSE, {
    "untyped-lambda-calculus-reduction-confluence-fixed-points": [
      fr(
        "(a) Reduce $(\\lambda x.\\lambda y.\\,x)\\,a\\,b$ and count the steps. (b) Compare normal-order and call-by-value evaluation of $K\\,I\\,\\Omega$. (c) Why is naive substitution of $y$ for $x$ in $\\lambda y.\\,x$ wrong? (d) Write $\\lambda x.\\lambda y.\\lambda z.\\,x\\,z\\,(y\\,z)$ with de Bruijn indices.",
        "**(a)** $(\\lambda x.\\lambda y.\\,x)\\,a\\,b\\to(\\lambda y.\\,a)\\,b\\to a$: $2$ steps.",
        "**(b)** Normal order contracts the outermost redexes: $K\\,I\\,\\Omega\\to(\\lambda y.\\,I)\\,\\Omega\\to I$ in $2$ steps, never touching $\\Omega$. Call-by-value must first evaluate the argument $\\Omega$, which reduces to itself forever, so it never terminates.",
        "**(c)** Substituting under the binder gives $\\lambda y.\\,y$ (the identity): the free $y$ of the argument is **captured** by the binder $\\lambda y$. The correct result renames first: $\\lambda y'.\\,y$, a constant function returning the free $y$.",
        "**(d)** $\\lambda\\lambda\\lambda\\;3\\;1\\;(2\\;1)$: inside three binders $x$ is the third enclosing binder (index $3$), $z$ the first ($1$) and $y$ the second ($2$).",
      ),
      fr(
        "(a) State the Church-Rosser theorem and one consequence. (b) Trace $(Y\\,F)\\,3$ for the factorial functional $F$. (c) Show that $S\\,K\\,K=I$ by reducing $S\\,K\\,K\\,a$. (d) Why does $Y$ loop in a call-by-value language and how does $Z$ fix it?",
        "**(a)** If $M\\to^*N_1$ and $M\\to^*N_2$ then there is $P$ with $N_1\\to^*P$ and $N_2\\to^*P$ (confluence). Consequence: normal forms are unique up to renaming of bound variables, so the result of a computation does not depend on the reduction order.",
        "**(b)** $(Y\\,F)\\,3\\to F\\,(Y\\,F)\\,3\\to3\\cdot(Y\\,F)\\,2\\to3\\cdot2\\cdot(Y\\,F)\\,1\\to3\\cdot2\\cdot1\\cdot(Y\\,F)\\,0\\to3\\cdot2\\cdot1\\cdot1=6$: each unfolding regenerates the recursive function.",
        "**(c)** $S\\,K\\,K\\,a=(\\lambda x.\\lambda y.\\lambda z.\\,x\\,z\\,(y\\,z))\\,K\\,K\\,a\\to K\\,a\\,(K\\,a)\\to a$ (since $K\\,a\\,b\\to a$ for any $b$), so $S\\,K\\,K\\,a\\to^*a$ for all $a$: $S\\,K\\,K$ behaves as the identity.",
        "**(d)** $Y\\,F$ unfolds to $F\\,(Y\\,F)$ and a call-by-value strategy first evaluates the argument $Y\\,F$ again, forever. $Z$ replaces the self-application $x\\,x$ by the delayed $\\lambda v.\\,x\\,x\\,v$, a value that is only unfolded when applied, so evaluation proceeds one call at a time.",
      ),
    ],
    "type-theory-curry-howard-system-f-dependent-types": [
      fr(
        "(a) Derive the type of $S=\\lambda x.\\lambda y.\\lambda z.\\,x\\,z\\,(y\\,z)$. (b) Why is $\\lambda x.\\,x\\,x$ untypable in STLC? (c) How many closed terms are there of type $\\text{Bool}\\to\\text{Bool}\\to\\text{Bool}$ in a language with two booleans, and of $\\forall\\alpha.\\alpha\\to\\alpha\\to\\alpha$? (d) What does the Curry-Howard reading say about $((A\\to B)\\to A)\\to A$?",
        "**(a)** With $x:A\\to B\\to C$, $y:A\\to B$, $z:A$: $y\\,z:B$, $x\\,z:B\\to C$, $x\\,z\\,(y\\,z):C$. Abstracting gives $S:(A\\to B\\to C)\\to(A\\to B)\\to A\\to C$.",
        "**(b)** Applying $x$ to itself requires $x:A$ and $x:A\\to B$, hence $A=A\\to B$, an infinite type that does not exist; the occurs check of type inference fails.",
        "**(c)** A function from two booleans to a boolean is determined by its $4$ input pairs, each with $2$ outputs: $2^4=16$ functions. The polymorphic type $\\forall\\alpha.\\alpha\\to\\alpha\\to\\alpha$ has only $2$ inhabitants (return the first or the second argument), the Church booleans.",
        "**(d)** It is Peirce's law, a classical tautology with no closed term in intuitionistic type theory; a language with the control operator call/cc gives it a term, which corresponds to adding classical reasoning.",
      ),
      fr(
        "(a) State the free theorem for $f:\\forall\\alpha.[\\alpha]\\to[\\alpha]$ and check it for $f=\\text{reverse}$, $xs=[1,2,3]$, $g=(\\times2)$. (b) Why does it fail for $\\text{sort}$? (c) Explain how a dependent type rules out `head Nil`. (d) Why would unrestricted recursion make a proof assistant inconsistent?",
        "**(a)** $\\text{map}\\,g\\,(f\\,xs)=f\\,(\\text{map}\\,g\\,xs)$. Here $\\text{map}\\,g\\,(\\text{reverse}\\,[1,2,3])=[6,4,2]$ and $\\text{reverse}\\,(\\text{map}\\,g\\,[1,2,3])=\\text{reverse}\\,[2,4,6]=[6,4,2]$: equal.",
        "**(b)** $\\text{sort}$ inspects the elements (it needs an ordering), so it does not have the fully polymorphic type. For $g=\\text{negate}$ and $xs=[3,1,2]$: $\\text{map}\\,g\\,(\\text{sort}\\,xs)=[-1,-2,-3]$ but $\\text{sort}\\,(\\text{map}\\,g\\,xs)=[-3,-2,-1]$.",
        "**(c)** With $\\text{head}:\\text{Vec}\\,A\\,(n+1)\\to A$, applying it to `Nil : Vec A 0` requires $0=n+1$, which has no solution, so the term is ill-typed and rejected statically; no runtime error is possible.",
        "**(d)** A general fixed-point operator $\\text{fix}:(A\\to A)\\to A$ gives a term of **every** type $A$ (including the empty type $\\bot$) by $\\text{fix}\\,(\\lambda x.\\,x)$, so every proposition would have a \"proof\" and the logic would be inconsistent. Proof assistants therefore require provable termination.",
      ),
    ],
    "formal-semantics-operational-denotational-fixed-points-imp": [
      fr(
        "(a) Give the number of small steps and the final state of the factorial program for $x=4$. (b) Compute $F^k(\\bot)$ for `while x > 0 do x := x - 1` and the limit. (c) Are `while false do c` and `skip` equivalent? (d) Why is big-step semantics poor for non-termination?",
        "**(a)** $4+6x=28$ small steps, ending with $y=24$, $x=0$.",
        "**(b)** $F(\\varphi)(\\sigma)=\\varphi(\\sigma[x\\mapsto x-1])$ if $x>0$, else $\\sigma$. $F^k(\\bot)$ is defined for $x\\leq k-1$ (states that finish within $k$ iterations: all $x\\leq0$ finish at once, $x=1$ needs one iteration, and so on). The limit is defined for every integer and equals $x\\mapsto\\min(x,0)$.",
        "**(c)** Yes: the guard is false in every state, so the loop exits immediately with the state unchanged, and both commands denote the identity function.",
        "**(d)** A big-step judgment $\\langle c,\\sigma\\rangle\\Downarrow\\sigma'$ needs a finite derivation; a diverging program has none, so it looks the same as a program that is merely stuck or erroneous. Small-step semantics represents divergence as an infinite chain of steps and errors as stuck states.",
      ),
      fr(
        "(a) Are `x := 1; y := x + 1` and `x := 1; y := 2` equivalent? And `x := y; y := x` with `y := x; x := y`? (b) Why is the least fixed point the right denotation of a loop? (c) How many interleavings do $2$ threads of $3$ steps have, and $3$ threads of $2$ steps? (d) Distinguish $a.(b+c)$ from $a.b+a.c$.",
        "**(a)** The first pair is equivalent: after `x := 1` we know $x+1=2$, so both leave $x=1,y=2$. The second pair is not: from $x=1,y=2$ the first gives $x=2,y=2$, the second $x=1,y=1$.",
        "**(b)** The loop equation $\\varphi=F(\\varphi)$ may have several solutions, e.g. for `while true do skip` every function is a fixed point. The **least** one is defined only where the loop provably terminates (the limit of $F^k(\\bot)$); a larger fixed point would assign results to computations that never finish.",
        "**(c)** $\\binom63=20$ interleavings for two threads of three steps and $\\frac{6!}{(2!)^3}=90$ for three threads of two steps.",
        "**(d)** Both have the same traces ($ab$ and $ac$), but after $a$ the first process can still choose $b$ or $c$ while the second has already committed; they are not bisimilar, so a context that offers only $b$ after $a$ distinguishes them (the second may deadlock).",
      ),
    ],
    "program-verification-hoare-logic-invariants-model-checking-abstract-interpretation": [
      fr(
        "(a) Show $\\{x\\geq0\\}\\;y:=x+1\\;\\{y>0\\}$ using weakest preconditions. (b) Find an invariant and a variant for `r := 1; i := 0; while i < n do (r := r * 2; i := i + 1)` with postcondition $r=2^n$ and precondition $n\\geq0$. (c) Why must the invariant be neither too weak nor too strong? (d) What does Rice's theorem imply for verification tools?",
        "**(a)** $wp(y:=x+1,\\ y>0)=(x+1>0)$, equivalent to $x\\geq0$ for integers, which is implied by the precondition: the triple is valid.",
        "**(b)** Invariant $r=2^i\\land0\\leq i\\leq n$: it holds at entry ($1=2^0$); if it holds and $i<n$ then after the body $r'=2r=2^{i+1}=2^{i'}$ and $i'\\leq n$; at exit $i\\geq n$ gives $i=n$ and $r=2^n$. Variant $n-i$ decreases by $1$ and stays nonnegative: the loop terminates.",
        "**(c)** Too weak: at exit $I\\land\\lnot b$ does not imply the postcondition. Too strong: it fails to hold on entry or is not preserved by the body. The invariant must satisfy all three verification conditions at once.",
        "**(d)** Every non-trivial semantic property is undecidable, so no tool can decide correctness for all programs. Tools are therefore sound but approximate (abstract interpretation, with false alarms), exact for restricted systems (finite-state model checking) or interactive (the user supplies invariants).",
      ),
      fr(
        "(a) For the naive lock, how many reachable states are there for $2$ processes and how long is the shortest trace to a mutual-exclusion violation? How does atomic test-and-set change it? (b) Run interval analysis with widening and narrowing on `x := 0; while x < 10 do x := x + 2` and give the exit interval; what is lost? (c) Distinguish safety from liveness counterexamples. (d) What does the frame rule give?",
        "**(a)** $24$ reachable states; the shortest violating trace has $4$ steps (both processes read the flag as $0$, then both set it and enter). With an atomic test-and-set only $5$ states are reachable and no violation exists.",
        "**(b)** At the loop head widening gives $[0,+\\infty)$; the guard restricts to $[0,9]$, the body gives $[2,11]$, and narrowing yields the head $[0,11]$. The exit applies $x\\geq10$: $[10,11]$. The true exit value is exactly $10$; the interval domain loses the fact that $x$ is even.",
        "**(c)** A safety property (nothing bad happens) is violated by a **finite** prefix, so counterexamples are finite traces to a bad state. A liveness property (something good eventually happens) is violated only by an **infinite** execution, so counterexamples are lassos (prefix plus a cycle), and fairness assumptions are needed.",
        "**(d)** If $\\{P\\}c\\{Q\\}$ holds then $\\{P*R\\}c\\{Q*R\\}$: the memory described by $R$ that $c$ does not touch stays unchanged, so proofs about pointer programs can be local.",
      ),
    ],
  });
})();
