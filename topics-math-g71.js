// Built-in topics (Mathematics, graduate, Logic and set theory, part 1): first-order logic and completeness.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "first-order-logic-syntax-semantics-proof-systems-soundness-and-godels-completeness-theorem",
      subject: "Mathematics",
      stage: "Graduate",
      title: "First-Order Logic: Syntax, Semantics, Proof Systems, Soundness and Godel's Completeness Theorem",
      keywords: ["first order logic and structures", "godel completeness theorem", "soundness and completeness of proof systems", "henkin construction and maximal consistent theories", "semantic consequence versus provability", "prenex normal form and skolemization", "resolution and unification", "semantic tableaux", "church turing undecidability of validity", "satisfaction and tarski truth definition", "natural deduction and hilbert systems", "herbrand theorem", "propositional logic decidability and truth tables", "language signature and interpretation of quantifiers"],
      intro: [
        "**First-order logic** is the formal language in which almost all of mathematics is written. A **signature** lists constant, function and relation symbols (for groups: $e,\\cdot,{}^{-1}$; for ordered sets: $<$); **formulas** are built from atomic formulas with $\\neg,\\wedge,\\vee,\\to,\\forall,\\exists$ where quantifiers range over the elements of a **structure** $\\mathcal M$ (a set with interpretations of the symbols). Tarski's definition of **satisfaction** $\\mathcal M\\models\\varphi[a]$ makes meaning precise, and $\\Gamma\\models\\varphi$ (semantic consequence) says $\\varphi$ is true in every model of $\\Gamma$.",
        "A **proof system** (Hilbert axioms, natural deduction, sequent calculus, tableaux, resolution) defines $\\Gamma\\vdash\\varphi$ by finite syntactic derivations. **Soundness** ($\\vdash$ implies $\\models$) is a routine induction; **Godel's completeness theorem** (1929) is the deep converse: if $\\Gamma\\models\\varphi$ then $\\Gamma\\vdash\\varphi$. Together they say that the infinite, semantic notion of truth in all models is captured by finite, mechanical derivations, which is why mathematics can be formalized at all.",
        "This guide sets up syntax and semantics with examples, proves soundness and the Henkin proof of completeness in outline, derives its consequences (compactness, semi-decidability of validity and its undecidability by Church and Turing), and shows the working tools: prenex form, Skolemization, unification and resolution, and semantic tableaux.",
      ],
      key: [
        "**Structures and truth.** In $(\\mathbb N,<)$ the sentence $\\forall x\\exists y\\,(x<y)$ is true; in a finite linear order it is false. The sentence $\\exists x\\forall y\\,(x\\le y)$ is true in $(\\mathbb N,\\le)$ but false in $(\\mathbb Z,\\le)$. A **theory** is a set of sentences; a **model** of $T$ is a structure making all of $T$ true. Group axioms: $\\forall x\\,(x\\cdot e=x)$, $\\forall x\\,(x\\cdot x^{-1}=e)$, $\\forall x\\forall y\\forall z\\,((xy)z=x(yz))$.",
        "**Validity and consequence.** $\\varphi$ is **valid** if true in all structures under all assignments. $\\forall x\\,P(x)\\to\\exists x\\,P(x)$ is valid (domains are nonempty); $\\exists x\\forall y\\,R(x,y)\\to\\forall y\\exists x\\,R(x,y)$ is valid but its converse is not (take $R(x,y)$ to mean $x\\ne y$ on a $2$-element set: every $y$ differs from some $x$, but no single $x$ differs from every $y$, including itself).",
        "**Proof systems.** A natural deduction derivation applies rules such as $\\to$-introduction, $\\forall$-elimination ($\\forall x\\varphi\\vdash\\varphi[t/x]$) and $\\exists$-elimination. Every rule is sound: if the premises hold in a model so does the conclusion. A derivation uses finitely many premises, a fact responsible for compactness.",
        "**Completeness (Godel 1929/30).** $\\Gamma\\vdash\\varphi$ iff $\\Gamma\\models\\varphi$. Equivalent form: a **consistent** theory (one that does not prove $\\bot$) has a model. Henkin's proof (1949) builds the model from the syntax itself: extend $T$ to a maximal consistent theory with witnesses for every existential sentence, and take as the domain the closed terms modulo provable equality.",
        "**Compactness and Lowenheim-Skolem as corollaries.** A derivation is finite, so if $\\Gamma\\models\\varphi$ then some finite $\\Gamma_0\\models\\varphi$. A theory with arbitrarily large finite models has an infinite model; every consistent theory in a countable language has a countable model (the Henkin model is countable).",
        "**Normal forms.** Every formula is equivalent to a **prenex** one $Q_1x_1\\dots Q_nx_n\\,\\psi$ with $\\psi$ quantifier-free. **Skolemization** replaces $\\forall x\\exists y\\,\\psi(x,y)$ by $\\forall x\\,\\psi(x,f(x))$ with a new function symbol: the result is equisatisfiable (not equivalent). Herbrand's theorem reduces validity of a universal sentence to propositional unsatisfiability of finitely many ground instances.",
        "**Unification and resolution.** To resolve clauses one needs a most general unifier: $\\{P(x,f(y)),P(g(z),f(a))\\}$ is unified by $\\sigma=\\{x\\mapsto g(z),y\\mapsto a\\}$. Robinson's resolution rule with unification is sound and refutation-complete, and is the basis of Prolog and automated theorem provers.",
        "**Decidability.** Propositional logic is decidable by truth tables ($2^n$ rows for $n$ variables: $1024$ for $10$). First-order validity is **semi-decidable** (enumerate all derivations, so a valid sentence is eventually found) but **undecidable** (Church 1936, Turing 1936): no algorithm decides validity, even for a language with one binary relation symbol. Monadic first-order logic, and the theories of $(\\mathbb R,+,\\cdot,<)$ and of Presburger arithmetic, are decidable.",
        "**Second-order contrast.** Second-order logic can pin down $\\mathbb N$ and $\\mathbb R$ up to isomorphism but has no complete proof system and fails compactness; first-order logic trades expressive power for completeness, compactness and Lowenheim-Skolem, a trade characterized by Lindstrom's theorem (no proper extension of first-order logic has both compactness and downward Lowenheim-Skolem).",
      ],
      theory: [
        "**Soundness.** By induction on derivations: each axiom is valid and each rule preserves truth in every structure $\\mathcal M$ under every assignment $s$. The only delicate rules are those with quantifiers: $\\forall$-introduction requires that the variable not occur free in the open assumptions (so the assignment can vary freely), and $\\exists$-elimination requires a fresh variable. A violation of these side conditions would, for instance, prove $P(x)\\to\\forall xP(x)$, which is false in a two-element model.",
        "**Henkin's proof of completeness: idea.** Suppose $T$ is consistent. (1) Add a countable set of new **witness constants** $c_\\varphi$ and the Henkin axioms $\\exists x\\varphi\\to\\varphi(c_\\varphi)$; the expanded theory remains consistent. (2) Extend it by Lindenbaum's lemma to a **maximal consistent** $T^*$ (for every $\\sigma$ either $\\sigma$ or $\\neg\\sigma$). (3) Define a structure whose elements are the closed terms modulo $t\\sim s$ iff $t=s\\in T^*$, with $R(t_1,\\dots)$ true iff the atomic sentence belongs to $T^*$. (4) By induction on formulas, $\\mathcal M\\models\\sigma$ iff $\\sigma\\in T^*$; witnesses make the $\\exists$ step work.",
        "**Lindenbaum's lemma.** Every consistent set extends to a maximal consistent one. For countable languages enumerate the sentences $\\sigma_0,\\sigma_1,\\dots$ and add $\\sigma_n$ if the result is consistent, else add $\\neg\\sigma_n$ (one of the two is consistent); the union is consistent because a contradiction would use finitely many sentences. In general uncountable languages one uses Zorn's lemma, and compactness for uncountable languages is equivalent to the Boolean prime ideal theorem, weaker than choice.",
        "**Semi-decidability and undecidability.** The set of theorems of a recursively axiomatized theory is recursively enumerable, because derivations are finite objects that can be listed. By completeness the valid sentences are r.e. Church's theorem: the set of valid sentences is not recursive; the proof reduces the halting problem to validity by encoding the computation of a Turing machine as a first-order sentence $\\varphi_M$ so that $M$ halts iff $\\varphi_M\\to\\text{Halts}$ is valid.",
        "**Herbrand and Skolem.** A prenex universal sentence $\\forall\\bar x\\,\\psi(\\bar x)$ is unsatisfiable iff some finite conjunction of ground instances $\\psi(\\bar t)$ over the Herbrand universe is propositionally unsatisfiable (via compactness). This transfers first-order refutation to propositional reasoning and underlies SAT-based provers; resolution refutations are searches for such an instance set.",
        "**Cut elimination and proof theory.** Gentzen showed that any sequent derivation can be transformed into a **cut-free** one, so every provable sentence has a proof using only subformulas of the sentence (the subformula property). This gives a syntactic proof of consistency of pure logic and, applied to arithmetic with transfinite induction up to $\\varepsilon_0$, of Peano arithmetic. Proof size can grow non-elementarily (a tower of exponentials) under cut elimination.",
      ],
      proofs: [
        "**A valid and a non-valid quantifier swap.** $\\forall x\\exists y\\,R(x,y)\\to\\exists y\\forall x\\,R(x,y)$ is not valid: in $(\\mathbb N,<)$ the hypothesis holds ($\\forall x\\exists y\\,x<y$) but no $y$ is larger than all $x$, so the conclusion fails. The reverse implication $\\exists y\\forall x\\,R(x,y)\\to\\forall x\\exists y\\,R(x,y)$ is valid: if $y_0$ works for all $x$ then for each $x$ take $y=y_0$ ✓. Likewise $\\exists x\\,(P(x)\\wedge Q(x))\\to\\exists xP(x)\\wedge\\exists xQ(x)$ is valid but the converse fails in a two-element model with $P=\\{a\\}$, $Q=\\{b\\}$.",
        "**Soundness of $\\forall$-introduction.** Suppose $\\Gamma\\vdash\\varphi(x)$ where $x$ is not free in any member of $\\Gamma$. Take any model $\\mathcal M\\models\\Gamma$ and any element $a$. Since $x$ is not free in $\\Gamma$, changing the value of $x$ to $a$ does not affect satisfaction of $\\Gamma$, so by the induction hypothesis $\\mathcal M\\models\\varphi[x\\mapsto a]$. As $a$ is arbitrary, $\\mathcal M\\models\\forall x\\varphi$ ✓. With $x$ free in $\\Gamma$ (say $\\Gamma=\\{P(x)\\}$) the step would derive $P(x)\\vdash\\forall xP(x)$, which fails in $\\{a,b\\}$ with $P=\\{a\\}$ and $x\\mapsto a$.",
        "**Unification example.** Unify $P(x,f(y),z)$ with $P(g(w),f(a),h(x))$: $x\\mapsto g(w)$; $f(y)$ against $f(a)$ gives $y\\mapsto a$; $z\\mapsto h(x)=h(g(w))$ after substitution. The most general unifier is $\\{x\\mapsto g(w),\\,y\\mapsto a,\\,z\\mapsto h(g(w))\\}$ ✓. The occurs check rejects $x$ versus $f(x)$ (no finite term solves $x=f(x)$). Resolve $\\{\\neg P(x,f(y)),Q(x)\\}$ with $\\{P(g(z),f(a))\\}$ using that unifier to get $\\{Q(g(z))\\}$.",
        "**Tableau refutation.** To show $\\{p\\to q,\\,p\\}\\models q$ refute $\\{p\\to q,p,\\neg q\\}$: the implication splits the tableau into the branches $\\neg p$ (closed with $p$) and $q$ (closed with $\\neg q$); both branches close, so the set is unsatisfiable and the consequence holds ✓. The same method for quantifiers instantiates $\\forall$ with every closed term and $\\exists$ with a fresh constant, and a systematic procedure finds a closed tableau iff the set is unsatisfiable (completeness).",
        "**Lindenbaum and the Henkin step.** Let $T$ be consistent and $\\exists x\\varphi(x)\\in T^*$ with $T^*$ maximal consistent containing the Henkin axiom $\\exists x\\varphi\\to\\varphi(c)$. By closure under modus ponens, $\\varphi(c)\\in T^*$. So in the term model $[c]$ witnesses $\\exists x\\varphi$ ✓. The $\\forall$ case follows from $\\neg\\exists\\neg$, using maximality: $\\forall x\\varphi\\in T^*$ iff $\\varphi(t)\\in T^*$ for all closed $t$ (if some $\\varphi(t)\\notin T^*$ then $\\neg\\varphi(t)\\in T^*$ and $\\exists x\\neg\\varphi$ would hold, contradicting consistency with $\\forall x\\varphi$).",
        "**Compactness from completeness.** Suppose every finite subset of $\\Gamma$ has a model but $\\Gamma$ has none. Then $\\Gamma\\models\\bot$, so $\\Gamma\\vdash\\bot$ by completeness. The derivation is finite and uses only $\\Gamma_0\\subseteq\\Gamma$ finite, so $\\Gamma_0\\vdash\\bot$, hence by soundness $\\Gamma_0$ has no model, a contradiction ✓. Example: $\\{\\exists_{\\ge n}\\}$ stating \"at least $n$ elements\" for all $n$ has a model (an infinite set) although no finite structure satisfies all of them.",
      ],
      example: [
        "**Software verification and automated reasoning.** SMT solvers and provers (Z3, Vampire, Lean's tactics) decide fragments of first-order logic with resolution, superposition and decision procedures for linear arithmetic and arrays; program specifications are first-order formulas, and verifying that code meets its specification is reduced to checking validity of verification conditions.",
        "**Databases and logic programming.** Relational queries (SQL's core) are first-order formulas evaluated in finite structures; Prolog programs are Horn clauses run by SLD resolution with unification; the undecidability of first-order validity is why recursive queries and constraint languages restrict the formula shapes (Datalog, description logics for the semantic web).",
        "**Mathematical foundations.** Completeness is what lets a mathematician identify \"provable from the axioms\" with \"true in every model of the axioms\": independence of the parallel postulate (shown by a model, hyperbolic geometry) means non-provability, and conversely a proof of consistency is a construction of a model.",
      ],
      mistakes: [
        "Confusing $\\models$ and $\\vdash$: one is truth in all structures, the other derivability; they coincide in first-order logic only because of the completeness theorem, and fail to coincide for second-order logic with full semantics.",
        "Believing completeness for first-order logic contradicts Godel's incompleteness: completeness is about logic (valid sentences are provable); incompleteness is about theories like arithmetic (some true sentences are not provable from a fixed axiom set).",
        "Reading $\\forall x\\exists y\\,R$ as $\\exists y\\forall x\\,R$: the order of quantifiers matters ($\\forall x\\exists y\\,x<y$ is true in $\\mathbb N$, $\\exists y\\forall x\\,x<y$ is false).",
        "Treating Skolemization as an equivalence: $\\forall x\\exists y\\,\\psi$ and $\\forall x\\,\\psi(x,f(x))$ are equisatisfiable, but the second has a new symbol and implies the first, not conversely.",
        "Saying first-order validity is decidable because propositional validity is: truth tables work only for finitely many propositional variables; for quantified formulas there are infinitely many structures to check, and Church-Turing shows no algorithm exists.",
      ],
      formulas: [
        "$\\Gamma\\vdash\\varphi\\Rightarrow\\Gamma\\models\\varphi$ (soundness); $\\Gamma\\models\\varphi\\Rightarrow\\Gamma\\vdash\\varphi$ (completeness); equivalently consistent $\\Leftrightarrow$ has a model",
        "compactness: $\\Gamma$ has a model iff every finite subset does; countable language and consistent $\\Rightarrow$ countable model",
        "Skolemization $\\forall x\\exists y\\,\\psi(x,y)\\ \\rightsquigarrow\\ \\forall x\\,\\psi(x,f(x))$; Herbrand: unsatisfiable iff finitely many ground instances are",
        "validity: r.e. but not recursive (Church 1936); propositional: $2^n$ truth table rows; unification $\\{P(x,f(y)),P(g(z),f(a))\\}\\mapsto\\{x\\mapsto g(z),y\\mapsto a\\}$",
      ],
      deep: {
        intro: [
          "**Lindstrom's theorem and abstract model theory.** A **logic** in the abstract sense is a collection of sentences with a satisfaction relation closed under the usual operations. Lindstrom (1969) proved that first-order logic is the strongest logic satisfying both compactness and the downward Lowenheim-Skolem theorem, which makes precise why first-order logic occupies a privileged place. Stronger logics lose a property: second-order logic has neither; infinitary logic $L_{\\omega_1\\omega}$ has a Lowenheim-Skolem theorem and a completeness theorem (Karp) but not compactness; logics with the quantifier \"there exist uncountably many\" are axiomatizable (Keisler) but not compact.",
          "**Reverse mathematics and the strength of completeness.** The completeness theorem for countable languages is provable in the weak system $\\mathsf{WKL}_0$ and is in fact equivalent to weak Konig's lemma over $\\mathsf{RCA}_0$ (Friedman, Simpson): it needs a nonrecursive set, since there is a consistent decidable theory with no computable model (Kleene). Computable model theory measures how effectively Henkin's construction can be carried out, and shows a consistent decidable theory always has a model computable in $\\emptyset'$ (Hilbert-Bernays).",
        ],
        key: [
          "**Lindstrom.** First-order logic is maximal among compact logics with downward Lowenheim-Skolem.",
          "**Reverse mathematics.** Completeness for countable languages is equivalent to weak Konig's lemma.",
          "**Hilbert-Bernays.** A consistent decidable theory has a model computable from the halting set.",
        ],
        example: [
          "**Weak Konig's lemma in action.** The consistent completions of a theory form an infinite binary tree of finite approximations (sentence $\\sigma_n$ in or out); a path through it is a complete theory, which is the engine of Lindenbaum's lemma. The tree can be computable with no computable path, which is why Henkin models need not be computable.",
          "**Cut elimination blow-up.** Eliminating cuts from a proof of length $n$ can produce a cut-free proof of length a tower of exponentials $2^{2^{\\cdot^{\\cdot^{2}}}}$ of height $n$ (Statman, Orevkov); cut-free proofs therefore exist but can be astronomically longer than proofs with lemmas, which is why mathematics uses lemmas.",
          "**Decidable fragments.** Tarski proved the first-order theory of $(\\mathbb R,+,\\cdot,0,1,<)$ is decidable by quantifier elimination (the cylindrical algebraic decomposition of Collins runs in doubly exponential time in the number of variables), while Presburger arithmetic is decidable with complexity $2^{2^{cn}}$ lower and $2^{2^{2^{cn}}}$ upper bound.",
        ],
        mistakes: [
          "Assuming a decidable theory has a computable model: completeness proofs are not effective; one can have a decidable consistent theory whose every model is non-computable in the sense of the natural presentations.",
          "Thinking Lindstrom's theorem forbids all stronger logics: it forbids only ones with both compactness and downward Lowenheim-Skolem; stronger logics (infinitary, second-order) exist and are useful, at the cost of one of those properties.",
          "Using cut elimination to claim all proofs are short: eliminating cuts can lengthen proofs hugely; the subformula property is a structural gain, not a size gain.",
        ],
        formulas: [
          "Lindstrom: first-order logic $=$ strongest logic with compactness and downward L-S; Karp: $L_{\\omega_1\\omega}$ has a complete proof system",
          "cut elimination: tower of exponentials of height $n$; Tarski: theory of $(\\mathbb R,+,\\cdot,<)$ decidable (cylindrical decomposition, doubly exponential)",
          "completeness for countable languages $\\equiv\\mathsf{WKL}_0$ over $\\mathsf{RCA}_0$",
        ],
      },
      quiz: [
        mc("Basics", "A model of a theory $T$ is", "a structure in which all sentences of $T$ are true", ["a proof of $T$", "a formula", "a finite set"], "Interpretation making $T$ true."),
        mc("Basics", "Soundness of a proof system means", "every provable sentence is valid", ["every valid sentence is provable", "proofs are short", "proofs are unique"], "$\\vdash$ implies $\\models$."),
        mc("Key ideas", "Godel's completeness theorem says", "$\\Gamma\\models\\varphi$ implies $\\Gamma\\vdash\\varphi$", ["every true arithmetic sentence is provable", "validity is decidable", "every theory is complete"], "Semantic consequence is derivable."),
        mc("Key ideas", "Skolemization produces a formula that is", "equisatisfiable with the original", ["logically equivalent", "always valid", "propositional"], "A new function symbol is added."),
        mc("Worked examples", "$\\forall x\\exists y\\,x<y$ in $(\\mathbb N,<)$ is", "true, while $\\exists y\\forall x\\,x<y$ is false", ["false, and the other true", "both true", "both false"], "Quantifier order matters."),
        mc("Worked examples", "The most general unifier of $P(x,f(y))$ and $P(g(z),f(a))$ is", "$\\{x\\mapsto g(z),y\\mapsto a\\}$", ["$\\{x\\mapsto a\\}$", "none exists", "$\\{z\\mapsto x\\}$"], "Match arguments termwise."),
        mc("Worked examples", "A truth table for $10$ propositional variables has", "$1024$ rows", ["$100$ rows", "$10$ rows", "$20$ rows"], "$2^{10}$."),
        mc("Theory and proofs", "Henkin's construction builds a model from", "closed terms modulo provable equality", ["an infinite tree of models", "the real numbers", "ultrafilters only"], "Syntactic model with witness constants."),
        mc("Theory and proofs", "Compactness follows from completeness because derivations are", "finite", ["short", "unique", "constructive"], "Only finitely many premises are used."),
        mc("Theory and proofs", "First-order validity is", "semi-decidable but undecidable", ["decidable", "not even semi-decidable", "decidable for one relation symbol"], "Church-Turing 1936."),
        mc("Common mistakes", "Completeness of first-order logic contradicts Godel's incompleteness theorem", "false: they concern logic versus a particular axiom system", ["true", "true for second-order", "true for arithmetic only"], "Different notions.", true),
        mc("Common mistakes", "$\\vdash$ and $\\models$ are the same notion by definition", "false: they coincide by the completeness theorem", ["true", "true for second-order logic", "true for sentences only"], "Syntax versus semantics."),
        mc("Common mistakes", "First-order validity can be decided by checking finitely many structures", "false: there are infinitely many structures and no algorithm", ["true", "true if finite", "true for $\\forall$-sentences"], "Church's theorem."),
        mc("Quick reference", "Lindstrom's theorem characterizes first-order logic by", "compactness plus downward Lowenheim-Skolem", ["decidability", "finiteness", "completeness only"], "Strongest such logic."),
        mc("Quick reference", "A consistent theory in a countable language has", "a countable model", ["only finite models", "no model", "an uncountable model only"], "The Henkin model is countable."),
      ],
    },
  );

  // ---- Figures: soundness and completeness link semantics to proofs; a closed tableau. ----
  const link = (() => {
    let inner = text(240, 14, "Two notions of consequence, one theorem", label("fg-ta", "middle", 11));
    inner += rect(30, 50, 160, 70, "fg-fill-a", 6) + rect(290, 50, 160, 70, "fg-fill-b", 6);
    inner += text(110, 76, "Γ ⊨ φ", label("fg-t", "middle", 16)) + text(110, 98, "true in every model", label("fg-tm", "middle", 10));
    inner += text(370, 76, "Γ ⊢ φ", label("fg-t", "middle", 16)) + text(370, 98, "has a finite derivation", label("fg-tm", "middle", 10));
    inner += arrow(290, 70, 192, 70, "fg-b") + arrow(192, 102, 290, 102, "fg-c");
    inner += text(240, 62, "soundness", label("fg-tb", "middle", 11)) + text(240, 122, "completeness (Gödel)", label("fg-tc", "middle", 11));
    inner += text(240, 150, "compactness: a finite derivation uses finitely many premises", label("fg-tm", "middle", 10));
    inner += text(240, 166, "consistent theory ⇔ has a model", label("fg-ta", "middle", 10));
    return FG.svg(inner, "Two boxes, semantic consequence on the left and provability on the right, joined by an orange arrow labelled soundness pointing left and a green arrow labelled completeness pointing right", { w: 480, h: 176 });
  })();
  const tableau = (() => {
    let inner = text(240, 14, "Tableau refuting {p → q, p, ¬q}: both branches close", label("fg-ta", "middle", 11));
    inner += text(240, 38, "p → q", label("fg-t", "middle", 13)) + text(240, 56, "p", label("fg-t", "middle", 13)) + text(240, 74, "¬q", label("fg-t", "middle", 13));
    inner += line(240, 80, 150, 108, "fg-a") + line(240, 80, 330, 108, "fg-a");
    inner += text(150, 124, "¬p", label("fg-t", "middle", 13)) + text(330, 124, "q", label("fg-t", "middle", 13));
    inner += text(150, 144, "✗ clashes with p", label("fg-tb", "middle", 11)) + text(330, 144, "✗ clashes with ¬q", label("fg-tb", "middle", 11));
    inner += text(240, 168, "no model exists, so {p → q, p} ⊨ q", label("fg-tc", "middle", 11));
    return FG.svg(inner, "A semantic tableau with the three formulas p implies q, p and not q at the top, splitting into two branches not p and q, each marked closed because of a clash", { w: 480, h: 176 });
  })();
  FIGURES["first-order-logic-syntax-semantics-proof-systems-soundness-and-godels-completeness-theorem"] = [
    { section: "Key ideas", caption: "Soundness and completeness identify truth in all models with derivability.", svg: link },
    { section: "Worked examples", caption: "A closed tableau proves a consequence by refuting its negation.", svg: tableau },
  ];
})();
