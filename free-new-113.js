// Free-response questions for guides added after the first library (batch 113: mathematics, graduate, logic and set theory).

(() => {
  Object.assign(FREE_RESPONSE, {
    "first-order-logic-syntax-semantics-proof-systems-soundness-and-godels-completeness-theorem": [
      fr(
        "(a) Is $\\forall x\\exists y\\,R(x,y)\\to\\exists y\\forall x\\,R(x,y)$ valid? Explain. (b) State soundness and completeness. (c) Why does compactness follow from completeness?",
        "**(a)** Not valid: in $(\\mathbb N,<)$ every $x$ has a larger $y$, but no single $y$ exceeds all $x$. The converse implication is valid.",
        "**(b)** Soundness: $\\Gamma\\vdash\\varphi$ implies $\\Gamma\\models\\varphi$. Completeness (Godel): $\\Gamma\\models\\varphi$ implies $\\Gamma\\vdash\\varphi$.",
        "**(c)** A derivation of $\\bot$ from $\\Gamma$ is finite and uses only finitely many premises, so if every finite subset has a model, $\\Gamma$ cannot prove $\\bot$ and therefore has a model.",
      ),
      fr(
        "(a) Unify $P(x,f(y))$ and $P(g(z),f(a))$. (b) Refute $\\{p\\to q,p,\\neg q\\}$ with a tableau. (c) Is first-order validity decidable?",
        "**(a)** The most general unifier is $\\{x\\mapsto g(z),\\,y\\mapsto a\\}$.",
        "**(b)** The implication splits into branches $\\neg p$ and $q$; the first clashes with $p$ and the second with $\\neg q$, so both close and the set is unsatisfiable.",
        "**(c)** No: validity is semi-decidable (list all derivations) but undecidable by Church and Turing (1936).",
      ),
    ],
    "compactness-lowenheim-skolem-theorems-nonstandard-models-ultraproducts-and-the-tarski-vaught-test": [
      fr(
        "(a) Build a nonstandard model of arithmetic using compactness. (b) Show finiteness is not first-order expressible. (c) What does it mean that $\\mathbb Q\\equiv\\mathbb R$ as ordered sets?",
        "**(a)** Add a constant $c$ and the sentences $c>\\underline n$ for all $n$ to $\\mathrm{Th}(\\mathbb N)$; each finite subset is satisfied in $\\mathbb N$, so the whole set has a model containing an element above every standard number.",
        "**(b)** If a set of sentences defined the finite structures, adding \"at least $n$ elements\" for all $n$ would be finitely satisfiable, giving an infinite model of it.",
        "**(c)** They satisfy exactly the same first-order sentences (both are dense linear orders without endpoints), although they are not isomorphic since they have different cardinalities.",
      ),
      fr(
        "(a) State the two Lowenheim-Skolem theorems. (b) Explain Skolem's paradox. (c) Why does an ultraproduct of $\\mathbb F_p$ over a nonprincipal ultrafilter have characteristic $0$?",
        "**(a)** Downward: every structure has an elementary substructure of size at most $|L|+\\aleph_0$ containing any given small set. Upward: a theory with an infinite model has models of every cardinality at least $|L|+\\aleph_0$.",
        "**(b)** A countable model of ZFC thinks $\\mathbb R$ is uncountable because it contains no bijection from $\\omega$ onto it; the bijection exists only outside the model, so \"uncountable\" is relative.",
        "**(c)** For each $m$, $1+\\dots+1\\ne0$ ($m$ ones) holds in $\\mathbb F_p$ for all $p>m$, a cofinite set of indices, which lies in a nonprincipal ultrafilter; by Los it holds in the ultraproduct.",
      ),
    ],
    "godels-incompleteness-theorems-arithmetization-diagonal-lemma-rosser-tarski-and-consistency-strength": [
      fr(
        "(a) Compute the Godel number of $0=0$ with codes $0\\mapsto1$, $=\\mapsto2$. (b) State the first incompleteness theorem. (c) Why is the Godel sentence true?",
        "**(a)** The code sequence is $(1,2,1)$ so the number is $2^1\\cdot3^2\\cdot5^1=90$.",
        "**(b)** For any consistent, effectively axiomatized theory containing enough arithmetic there is a sentence $G$ that the theory neither proves nor refutes (for $\\omega$-consistent theories; Rosser removes that assumption).",
        "**(c)** $G$ says \"$G$ is not provable in $T$\". If $T$ is consistent then $T$ does not prove $G$, which is exactly what $G$ asserts, so $G$ is true in $\\mathbb N$.",
      ),
      fr(
        "(a) State the second theorem and Lob's theorem. (b) Compute the Goodstein sequence starting at $3$ and the first terms for $4$. (c) What is $\\varepsilon_0$'s role?",
        "**(a)** A consistent theory $T$ of this kind does not prove $\\mathrm{Con}(T)$; Lob: if $T\\vdash\\mathrm{Prov}(\\ulcorner\\varphi\\urcorner)\\to\\varphi$ then $T\\vdash\\varphi$.",
        "**(b)** For $3$: $3,3,3,2,1,0$. For $4$: $4,26,41,60,83,109,\\dots$, rising for an enormous number of steps before reaching $0$.",
        "**(c)** It is the proof-theoretic ordinal of Peano arithmetic: Gentzen proved $\\mathrm{Con}(\\mathsf{PA})$ by transfinite induction up to $\\varepsilon_0$, and Goodstein termination (provable in ZFC, not in PA) follows from well-ordering below $\\varepsilon_0$.",
      ),
    ],
    "computability-theory-turing-machines-the-halting-problem-rice-theorem-busy-beaver-and-the-turing-degrees": [
      fr(
        "(a) Prove the halting problem is undecidable. (b) Simulate the 2-state busy beaver $A0\\to1RB$, $A1\\to1LB$, $B0\\to1LA$, $B1\\to1RH$. (c) Why is $\\overline K$ not r.e.?",
        "**(a)** If $h$ decided halting, define $d(e)$ to loop when $h(e,e)=1$ and halt otherwise; then $d(d)$ halts iff it does not halt.",
        "**(b)** The machine halts after $6$ steps with $4$ ones in a row (cells $-2,-1,0,1$).",
        "**(c)** If both $K$ and $\\overline K$ were r.e., running both enumerations in parallel would decide membership in $K$, contradicting (a).",
      ),
      fr(
        "(a) State Rice's theorem and give an example. (b) Why is the busy beaver function not computable? (c) Name two undecidable problems from mathematics.",
        "**(a)** Every nontrivial semantic property of programs is undecidable; for example whether two programs compute the same function.",
        "**(b)** If $S(n)$ were computable one could run any $n$-state machine for $S(n)$ steps to decide whether it halts, solving the halting problem for blank-tape machines.",
        "**(c)** Hilbert's tenth problem (Matiyasevich) and the word problem for finitely presented groups (Novikov-Boone); also validity in first-order logic.",
      ),
    ],
    "axiomatic-set-theory-zfc-axioms-russell-paradox-cumulative-hierarchy-foundation-and-the-axiom-of-choice": [
      fr(
        "(a) Derive Russell's paradox and explain how Separation avoids it. (b) Write $3$ as a von Neumann set. (c) How many elements does $V_5$ have?",
        "**(a)** $R=\\{x:x\\notin x\\}$ gives $R\\in R\\iff R\\notin R$. Separation only forms $\\{x\\in A:x\\notin x\\}$ inside an existing set, which is never an element of $A$, so there is no set of all sets.",
        "**(b)** $3=\\{0,1,2\\}=\\{\\emptyset,\\{\\emptyset\\},\\{\\emptyset,\\{\\emptyset\\}\\}\\}$, a set with $3$ elements.",
        "**(c)** $|V_{n+1}|=2^{|V_n|}$, so $|V_5|=2^{16}=65536$.",
      ),
      fr(
        "(a) State the axiom of choice and two equivalent forms. (b) Show Zorn's lemma gives bases. (c) What does Foundation exclude?",
        "**(a)** Every family of nonempty sets has a choice function; equivalent: Zorn's lemma and the well-ordering theorem.",
        "**(b)** Chains of independent sets have unions as upper bounds, so a maximal independent set exists; if it did not span, adding a vector outside its span would contradict maximality.",
        "**(c)** It excludes $x\\in x$ and infinite descending membership chains, since $\\{x\\}$ would have no $\\in$-minimal element.",
      ),
    ],
    "ordinals-and-cardinals-transfinite-induction-ordinal-arithmetic-cantor-theorem-aleph-numbers-and-cofinality": [
      fr(
        "(a) Compute $1+\\omega$, $\\omega+1$, $2\\cdot\\omega$, $\\omega\\cdot2$ and $(\\omega+1)\\cdot2$. (b) Prove Cantor's theorem. (c) What is $\\mathrm{cf}(\\aleph_\\omega)$?",
        "**(a)** $1+\\omega=\\omega$, $\\omega+1>\\omega$, $2\\cdot\\omega=\\omega$, $\\omega\\cdot2=\\omega+\\omega$, $(\\omega+1)\\cdot2=\\omega\\cdot2+1$.",
        "**(b)** For $f:A\\to\\mathcal P(A)$ let $D=\\{a:a\\notin f(a)\\}$; if $D=f(d)$ then $d\\in D\\iff d\\notin D$, so $f$ is not onto.",
        "**(c)** $\\mathrm{cf}(\\aleph_\\omega)=\\omega$, since it is the supremum of $\\aleph_0,\\aleph_1,\\dots$; so $\\aleph_\\omega$ is singular.",
      ),
      fr(
        "(a) Show $\\mathbb N\\times\\mathbb N$ is countable with an explicit pairing. (b) Why can $2^{\\aleph_0}$ not equal $\\aleph_\\omega$? (c) State the continuum hypothesis and its status.",
        "**(a)** $(a,b)\\mapsto\\frac{(a+b)(a+b+1)}2+b$ is a bijection; for example $(2,1)\\mapsto7$.",
        "**(b)** Konig's theorem gives $\\mathrm{cf}(2^{\\aleph_0})>\\aleph_0$, but $\\mathrm{cf}(\\aleph_\\omega)=\\omega$.",
        "**(c)** CH says $2^{\\aleph_0}=\\aleph_1$; it is independent of ZFC (Godel 1938, Cohen 1963).",
      ),
    ],
    "forcing-and-the-continuum-hypothesis-constructible-universe-cohen-forcing-generic-filters-and-independence-results": [
      fr(
        "(a) Show a Cohen real is not in the ground model. (b) Why does a generic filter exist for a countable model? (c) What does ccc give?",
        "**(a)** For each ground-model $h:\\omega\\to2$ the set $\\{p:\\exists n\\ p(n)\\ne h(n)\\}$ is dense, so the generic meets it and $f_G\\ne h$.",
        "**(b)** There are only countably many dense sets; build a descending sequence of conditions meeting each in turn and take the filter it generates.",
        "**(c)** It makes all antichains countable, which preserves cardinals and cofinalities, so $\\aleph_2$ stays $\\aleph_2$ in the extension.",
      ),
      fr(
        "(a) Explain how forcing gives $\\neg$CH. (b) Explain why CH holds in $L$. (c) What does independence of CH mean?",
        "**(a)** Force with finite partial functions on $\\omega_2\\times\\omega$ over a model of GCH: the generic adds $\\aleph_2$ distinct reals, and ccc keeps $\\aleph_2$, so $2^{\\aleph_0}=\\aleph_2$.",
        "**(b)** Every real of $L$ lies in some countable $L_\\gamma$ (collapse of a countable elementary submodel), so $L_{\\omega_1}$ contains all reals and has size $\\aleph_1$.",
        "**(c)** ZFC proves neither CH nor its negation, assuming ZFC is consistent; it does not say CH lacks a truth value.",
      ),
    ],
    "model-theory-definable-sets-quantifier-elimination-ehrenfeucht-fraisse-games-ax-grothendieck-and-o-minimality": [
      fr(
        "(a) Eliminate the quantifier in $\\exists y\\,(x^2+y^2=1)$ over $\\mathbb R$. (b) Eliminate it in $\\exists x\\,(a<x<b)$ in a dense order. (c) Why is $\\mathbb Z$ not definable in $\\mathbb R$?",
        "**(a)** $y^2=1-x^2$ is solvable iff $1-x^2\\ge0$, so the formula is equivalent to $x^2\\le1$.",
        "**(b)** It is equivalent to $a<b$, by density.",
        "**(c)** Definable subsets of $\\mathbb R$ are finite unions of points and intervals (o-minimality), but $\\mathbb Z$ is infinite and discrete.",
      ),
      fr(
        "(a) Outline the proof of Ax-Grothendieck. (b) What can Ehrenfeucht-Fraisse games show? (c) State o-minimality.",
        "**(a)** Over each $\\overline{\\mathbb F_p}$ injective polynomial maps are surjective by pigeonhole on finite subfields; this first-order statement transfers to $\\mathbb C$ by completeness of $\\mathrm{ACF}_0$ and compactness.",
        "**(b)** The duplicator wins $n$ rounds iff the structures agree on sentences of quantifier rank $n$; linear orders of size at least $2^n-1$ are indistinguishable, so \"even size\" is not first-order.",
        "**(c)** Every definable subset of the line is a finite union of points and intervals; the real field is o-minimal (Tarski).",
      ),
    ],
  });
})();
