// Built-in topics (Computer Science, graduate, batch 6: programming language theory): the untyped
// lambda calculus, type theory (Curry-Howard, System F), formal semantics, program verification.
(() => {
  const { chart, text, line, arrow, rect, circle, poly } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const GRAD_NOTE = "Graduate-level guide. Definitions and theorems are standard; for full proofs and more examples, use a textbook alongside it.";

  TOPICS.push(
    {
      id: "untyped-lambda-calculus-reduction-confluence-fixed-points",
      subject: "Computer Science",
      stage: "Graduate",
      review: GRAD_NOTE,
      title: "The Untyped Lambda Calculus: Reduction, Confluence and Fixed Points",
      keywords: ["beta reduction and alpha conversion", "church rosser theorem and confluence", "normal order versus applicative order evaluation", "y combinator and recursion in lambda terms", "church encodings of booleans numerals and pairs", "de bruijn indices and capture avoiding substitution", "ski combinators and combinatory logic", "omega term and nontermination", "what is beta reduction", "how does the y combinator work", "is the lambda calculus turing complete"],
      intro: [
        "The **lambda calculus**, invented by Alonzo Church in the 1930s, is the smallest programming language that can compute everything computable. It has only three kinds of terms: **variables** $x$, **abstractions** $\\lambda x.\\,M$ (an anonymous function with parameter $x$ and body $M$) and **applications** $M\\,N$ (apply the function $M$ to the argument $N$). Everything else (numbers, booleans, data structures, recursion, loops) is **encoded** with functions. It is the foundation of functional languages and of the theory of programming languages, because its simplicity makes it possible to prove deep theorems about computation.",
        "Computation is the single rule of **$\\beta$-reduction**: $(\\lambda x.\\,M)\\,N\\to M[x:=N]$, replacing the parameter by the argument in the body, taking care that free variables of $N$ are not accidentally captured by binders (which is why we also have **$\\alpha$-conversion**, the renaming of bound variables: $\\lambda x.\\,x$ and $\\lambda y.\\,y$ are the same function). A term with no further $\\beta$-redex is in **normal form**, the \"answer\". Some terms never reach one: $\\Omega=(\\lambda x.\\,x\\,x)(\\lambda x.\\,x\\,x)$ reduces to itself forever.",
        "Two big questions follow. Is the answer **unique** whatever order we reduce in? The **Church-Rosser theorem** says yes: reduction is **confluent**. And is the calculus really as powerful as other models of computation? Yes: it can express every computable function, as shown by Church and Turing (the lambda-definable functions are the Turing-computable ones), and recursion comes for free by **fixed-point combinators** such as the $Y$ combinator.",
      ],
      key: [
        "**Syntax:** $M::=x\\mid\\lambda x.M\\mid M\\,M$; application associates to the left ($f\\,x\\,y=(f\\,x)\\,y$), an abstraction extends as far right as possible.",
        "**Free and bound variables:** in $\\lambda x.\\,x\\,y$ the variable $x$ is bound and $y$ is free. **Substitution** $M[x:=N]$ must avoid capture: rename bound variables first (**$\\alpha$-conversion**).",
        "**$\\beta$-reduction:** $(\\lambda x.M)N\\to M[x:=N]$. **$\\eta$-conversion:** $\\lambda x.\\,M\\,x=M$ if $x\\notin FV(M)$.",
        "**Church-Rosser (confluence):** if $M\\to^*N_1$ and $M\\to^*N_2$ then some $P$ has $N_1\\to^*P$ and $N_2\\to^*P$. So a **normal form, if it exists, is unique** (up to $\\alpha$).",
        "**Strategies:** **normal order** (leftmost-outermost redex first) finds a normal form whenever one exists; **applicative order / call-by-value** (evaluate arguments first) may loop on terms that have one.",
        "**Church encodings:** $\\underline n=\\lambda f.\\lambda x.\\,f^n\\,x$; true $=\\lambda a.\\lambda b.\\,a$, false $=\\lambda a.\\lambda b.\\,b$; $\\text{succ}=\\lambda n.\\lambda f.\\lambda x.\\,f\\,(n\\,f\\,x)$; $\\text{add}=\\lambda m.\\lambda n.\\lambda f.\\lambda x.\\,m\\,f\\,(n\\,f\\,x)$.",
        "**Fixed points:** $Y=\\lambda f.(\\lambda x.\\,f\\,(x\\,x))(\\lambda x.\\,f\\,(x\\,x))$ satisfies $Y\\,F=_\\beta F\\,(Y\\,F)$, which gives recursion; under call-by-value use the delayed variant $Z$.",
      ],
      theory: [
        "**Why confluence holds.** Reduction can be done in many orders and some redexes duplicate others, so confluence is not obvious. The proof by **Tait and Martin-Löf** defines **parallel reduction** $\\Rightarrow$ (reduce any set of disjoint redexes at once, including inside the copies) and shows that it has the **diamond property**: if $M\\Rightarrow N_1$ and $M\\Rightarrow N_2$ then some $P$ has both $N_i\\Rightarrow P$. Since $\\to^*$ is the transitive closure of $\\Rightarrow$, a tiling argument gives confluence for $\\to^*$. Consequences: normal forms are unique, and two terms are $\\beta$-equal iff they reduce to a common term.",
        "**Which strategy to use.** The **standardization theorem** says that if a term has a normal form, then normal-order reduction (always the leftmost-outermost redex) reaches it. For $(\\lambda x.\\lambda y.\\,x)\\,I\\,\\Omega$ normal order discards $\\Omega$ without evaluating it and gives $I$, whereas call-by-value first tries to evaluate the argument $\\Omega$ and never terminates. The price of normal order is duplication of work: $(\\lambda x.\\,x\\,x)(\\text{expensive})$ evaluates the argument twice, which real languages avoid by **call-by-need** (lazy evaluation with sharing, as in Haskell).",
        "**Recursion without names.** There is no recursive definition mechanism, yet $Y\\,F$ unfolds forever: $Y\\,F\\to F\\,(Y\\,F)\\to F\\,(F\\,(Y\\,F))\\ldots$. If $F=\\lambda f.\\lambda n.\\,\\text{if }n=0\\text{ then }1\\text{ else }n\\cdot f\\,(n-1)$, then $Y\\,F$ is the factorial function: each call to $f$ regenerates the function by applying $Y$ again. In a call-by-value setting, $Y$ loops because the argument $x\\,x$ is evaluated eagerly; the **$Z$ combinator** wraps it in a lambda ($\\lambda v.\\,x\\,x\\,v$) to delay evaluation.",
        "**What the calculus tells us.** It shows that functions alone are enough for computation (the Church-Turing thesis in its lambda form), that **nontermination is unavoidable** in any language that is powerful enough (the halting problem for lambda terms, and whether a term has a normal form, is undecidable), and that **equality of programs** ($M=N$ as functions) is undecidable too (Scott-Curry). Typed variants (next guide) restore termination by giving up expressive power.",
      ],
      proofs: [
        "**Church numerals in action.** Using $\\text{add}=\\lambda m.\\lambda n.\\lambda f.\\lambda x.\\,m\\,f\\,(n\\,f\\,x)$, the term $\\text{add}\\,\\underline2\\,\\underline3$ reduces (normal order) to $\\lambda f.\\lambda x.\\,f\\,(f\\,(f\\,(f\\,(f\\,x))))=\\underline5$ in $6$ steps. With $\\text{mul}=\\lambda m.\\lambda n.\\lambda f.\\,m\\,(n\\,f)$ the term $\\text{mul}\\,\\underline2\\,\\underline3$ reaches $\\underline6$ in $7$ steps. With $\\text{exp}=\\lambda m.\\lambda n.\\,n\\,m$ the term $\\text{exp}\\,\\underline2\\,\\underline3$ reaches $\\underline8=2^3$ in $16$ steps. Successor of $\\underline2$ takes one step to $\\lambda f.\\lambda x.\\,f\\,(\\underline2\\,f\\,x)$, which normalizes to $\\underline3$ in $3$ steps in total.",
        "**Booleans and conditionals.** With $\\text{true}=\\lambda a.\\lambda b.\\,a$ and $\\text{false}=\\lambda a.\\lambda b.\\,b$, the conditional is just application: $\\text{if}\\,c\\,t\\,e=c\\,t\\,e$. Define $\\text{and}=\\lambda p.\\lambda q.\\,p\\,q\\,p$: then $\\text{and}\\,\\text{true}\\,\\text{false}\\to^*\\text{false}$ in $4$ steps (the first argument selects the second, and $\\text{and}\\,\\text{false}\\,q\\to^*\\text{false}$ without even looking at $q$).",
        "**Strategy matters.** $K\\,I\\,\\Omega$ with $K=\\lambda x.\\lambda y.\\,x$ and $I=\\lambda x.\\,x$: normal order contracts the outer redexes first, $(\\lambda x.\\lambda y.\\,x)\\,I\\,\\Omega\\to(\\lambda y.\\,I)\\,\\Omega\\to I$, normal form in $2$ steps. Call-by-value would evaluate $\\Omega\\to\\Omega\\to\\cdots$ forever before ever applying $K$. This is why a lazy language can define infinite lists and short-circuit operators, and why eager languages need explicit conditional forms.",
        "**The combinators S, K, I.** With $S=\\lambda x.\\lambda y.\\lambda z.\\,x\\,z\\,(y\\,z)$ and $K=\\lambda x.\\lambda y.\\,x$, the term $S\\,K\\,K\\,a\\to^*a$ in $5$ steps, so $S\\,K\\,K=I$. In fact $S$ and $K$ alone can express every lambda term (**combinatory completeness**) with no variables at all, which shows that bound variables are a convenience rather than a necessity. Abstraction elimination turns $\\lambda x.\\,M$ into combinators: $\\lambda x.\\,x=I$, $\\lambda x.\\,M=K\\,M$ if $x\\notin FV(M)$, $\\lambda x.\\,M\\,N=S\\,(\\lambda x.M)(\\lambda x.N)$.",
        "**Fixed-point trace.** Let $F=\\lambda f.\\lambda n.\\,\\text{if }n=0\\text{ then }1\\text{ else }n\\cdot f\\,(n-1)$. Then $(Y\\,F)\\,3\\to F\\,(Y\\,F)\\,3\\to3\\cdot(Y\\,F)\\,2\\to3\\cdot2\\cdot(Y\\,F)\\,1\\to3\\cdot2\\cdot1\\cdot(Y\\,F)\\,0\\to3\\cdot2\\cdot1\\cdot1=6$. The same computation with the call-by-value $Z$ combinator in Python gives $\\text{fact}(3)=6$ and $\\text{fact}(5)=120$: the function never refers to its own name, yet recurses.",
        "**Capture-avoiding substitution.** Naive substitution is wrong: in $(\\lambda x.\\lambda y.\\,x)\\,y$ replacing $x$ by $y$ in $\\lambda y.\\,x$ would give $\\lambda y.\\,y$, the **identity** function, but the intended result is a function that returns the free variable $y$ (a constant function). The correct step first renames the bound variable: $\\lambda y'.\\,x[x:=y]=\\lambda y'.\\,y$. **De Bruijn indices** remove names altogether: $\\lambda x.\\lambda y.\\,x$ becomes $\\lambda\\lambda\\,2$ (the index counts the binders between a variable and its binder), so $\\alpha$-equivalent terms are literally equal.",
      ],
      example: [
        "**Functional languages.** Haskell, ML, Scheme and the functional core of Python, JavaScript, Rust and Swift are lambda calculus with added data types and types; closures are exactly lambda terms with their environment, and $\\beta$-reduction is function call.",
        "**Compilers and proof assistants.** Intermediate representations in compilers (continuation-passing style, A-normal form) are restricted lambda terms; proof assistants such as Coq and Lean represent proofs and programs as typed lambda terms.",
        "**Theory of computation.** The equivalence of the lambda-definable, Turing-computable and recursive functions gave the evidence for the Church-Turing thesis, and Church's 1936 result that equality of lambda terms is undecidable was the first undecidability theorem for a natural problem.",
      ],
      mistakes: [
        "Substituting without avoiding variable capture.",
        "Assuming every term has a normal form: $\\Omega$ does not.",
        "Confusing **confluence** (the normal form is unique if it exists) with **termination** (it always exists).",
        "Using $Y$ unchanged in a call-by-value language, where it loops.",
        "Reading $f\\,x\\,y$ as $f\\,(x\\,y)$: application associates to the left.",
      ],
      formulas: [
        "$(\\lambda x.M)N\\to M[x:=N]$; $\\lambda x.M x=M$ ($\\eta$)",
        "$\\underline n=\\lambda f.\\lambda x.f^nx$; $\\text{add}=\\lambda mnfx.\\,mf(nfx)$; $\\text{mul}=\\lambda mnf.\\,m(nf)$",
        "$\\text{true}=\\lambda ab.a$, $\\text{false}=\\lambda ab.b$",
        "$Y\\,F=_\\beta F\\,(Y\\,F)$",
        "Church-Rosser: $\\to^*$ has the diamond property",
      ],
      deep: {
        intro: [
          "**Domain theory and denotational semantics.** To give the untyped lambda calculus a mathematical meaning we need a set $D$ with $D\\cong[D\\to D]$, impossible with ordinary sets by cardinality. Dana Scott's solution (1969) uses **complete partial orders** and **continuous** functions: $D_\\infty$ is built as a limit of approximations, and the term $Y$ denotes the **least fixed point** of a continuous function, the limit of $\\bot\\sqsubseteq f(\\bot)\\sqsubseteq f(f(\\bot))\\sqsubseteq\\cdots$.",
          "**Böhm trees and solvability.** Terms like $\\Omega$ are all \"equally undefined\": a term is **unsolvable** if it can never be made to produce a value however it is applied. Identifying all unsolvable terms gives a consistent theory (the Böhm tree theory), whereas identifying $\\Omega$ with the identity would make every term equal.",
          "**Sharing, optimal reduction and the cost model.** Naive $\\beta$-reduction can duplicate work exponentially. **Call-by-need** shares arguments; Lévy's **optimal reduction** avoids duplicating redexes at all, and the number of $\\beta$-steps is now known to be a **reasonable** cost measure (Accattoli and Dal Lago): lambda calculus simulates Turing machines with polynomial overhead.",
        ],
        key: [
          "**Scott domains:** $D\\cong[D\\to D]$; $Y$ is the least fixed point.",
          "**Unsolvable terms** (like $\\Omega$) can be consistently identified.",
          "**Cost model:** $\\beta$-steps are a reasonable measure of time.",
        ],
        example: [
          "**Kleene iteration.** For $F=\\lambda f.\\lambda n.\\,\\text{if }n=0\\text{ then }1\\text{ else }n\\cdot f(n-1)$, the approximations $F(\\bot)$, $F(F(\\bot))$, $\\ldots$ are defined on $\\{0\\}$, $\\{0,1\\}$, $\\{0,1,2\\}$, and their limit is the factorial function on all natural numbers.",
          "**Duplication.** The term $(\\lambda x.\\,x\\,x)\\,(\\lambda y.\\,E)$ with an expensive $E$ computes $E$ twice under naive reduction but once with sharing.",
          "**Solvability.** $\\lambda x.\\,x\\,\\Omega$ is solvable (apply it to $K\\,I$: $K\\,I\\,\\Omega\\to I$) even though it contains $\\Omega$.",
        ],
        mistakes: [
          "Assuming sets suffice for the semantics of untyped lambda terms.",
          "Equating all non-normalizing terms: some, like $\\lambda x.x\\Omega$, still behave usefully.",
          "Counting the cost of lambda evaluation by term size instead of by steps with sharing.",
        ],
        formulas: [
          "$D\\cong[D\\to D]$ (Scott)",
          "$Y\\,F=\\bigsqcup_kF^k(\\bot)$",
          "unsolvable: no sequence of arguments reduces the term to a head normal form",
        ],
      },
      quiz: [
        mc("Basics", "A lambda term is one of", "a variable, an abstraction or an application", ["only a number", "a loop or a branch", "an assignment"], "Just three constructs."),
        mc("Basics", "The only computation rule is", "$\\beta$-reduction: $(\\lambda x.M)N\\to M[x:=N]$", ["$\\lambda x.M\\to x$", "$x\\to\\lambda x.x$", "$MN\\to NM$"], "Function application."),
        mc("Key ideas", "The Church-Rosser theorem says that", "normal forms are unique when they exist", ["every term has a normal form", "reduction always terminates", "all terms are equal"], "Confluence, not termination."),
        mc("Key ideas", "Normal-order reduction", "finds a normal form whenever one exists", ["never terminates", "evaluates arguments first", "is call-by-value"], "Leftmost-outermost redex first."),
        mc("Worked examples", "$\\text{add}\\,\\underline2\\,\\underline3$ reduces to", "$\\underline5$", ["$\\underline6$", "$\\underline2$", "$\\Omega$"], "In $6$ normal-order steps."),
        mc("Worked examples", "$K\\,I\\,\\Omega$ under normal order gives", "$I$ in two steps", ["$\\Omega$", "a loop", "$K$"], "$\\Omega$ is discarded unevaluated."),
        mc("Worked examples", "$S\\,K\\,K\\,a$ reduces to", "$a$ (so $S\\,K\\,K=I$)", ["$K$", "$S$", "$\\Omega$"], "In $5$ steps.", true),
        mc("Theory and proofs", "The Church-Rosser proof uses", "parallel reduction, which has the diamond property", ["induction on the length of the term only", "the halting problem", "types"], "Tait and Martin-Löf."),
        mc("Theory and proofs", "$Y\\,F$ behaves like", "$F\\,(Y\\,F)$, giving recursion without names", ["$F$ alone", "a constant", "$\\Omega$ always"], "A fixed point of $F$."),
        mc("Theory and proofs", "The delayed $Z$ combinator is used", "in call-by-value languages", ["only in lazy languages", "never", "for numbers only"], "The extra lambda delays $x\\,x$.", true),
        mc("Common mistakes", "Naive substitution of $y$ for $x$ in $\\lambda y.\\,x$", "captures the free $y$ and changes the meaning", ["is always correct", "gives $x$", "is not needed"], "Rename the bound $y$ first."),
        mc("Common mistakes", "$\\Omega=(\\lambda x.xx)(\\lambda x.xx)$", "has no normal form", ["is the number zero", "is a value", "reduces to $I$"], "It reduces to itself."),
        mc("Common mistakes", "Confluence means", "all reduction paths can be completed to a common term", ["every term terminates", "reduction is deterministic", "terms have no free variables"], "It does not imply termination.", true),
        mc("Quick reference", "In de Bruijn notation $\\lambda x.\\lambda y.\\,x$ is", "$\\lambda\\lambda\\,2$", ["$\\lambda\\lambda\\,1$", "$\\lambda\\,2$", "$2\\,\\lambda\\lambda$"], "The index counts binders up to the variable's binder."),
        mc("Quick reference", "The Church numeral $\\underline n$ is", "$\\lambda f.\\lambda x.\\,f^n\\,x$", ["$\\lambda x.x$", "$\\lambda f.f$", "$n\\,n$"], "Apply $f$ $n$ times."),
      ],
    },
    {
      id: "type-theory-curry-howard-system-f-dependent-types",
      subject: "Computer Science",
      stage: "Graduate",
      review: GRAD_NOTE,
      title: "Type Theory: Curry-Howard, System F, Parametricity and Dependent Types",
      keywords: ["curry howard correspondence propositions as types", "simply typed lambda calculus strong normalization", "system f polymorphic lambda calculus", "parametricity and free theorems", "dependent types and the calculus of constructions", "proofs as programs in coq agda and lean", "church encodings in system f", "type inference undecidable for system f", "what is the curry howard isomorphism", "why can't the y combinator be typed", "how do dependent types prove programs correct"],
      intro: [
        "A type system classifies terms and rules out ill-formed programs; **type theory** studies these systems as mathematical objects. Its central discovery is the **Curry-Howard correspondence**: **types are propositions** and **programs are proofs**. A function of type $A\\to B$ is a proof of the implication \"if $A$ then $B$\", a pair of type $A\\times B$ is a proof of \"$A$ and $B$\", and checking that a program has a type is checking a proof. Normalizing the program corresponds to simplifying the proof. This identity of logic and computation underlies proof assistants (Coq, Agda, Lean) and the design of modern typed languages.",
        "The **simply typed lambda calculus** (STLC) adds to the lambda calculus types $A::=\\iota\\mid A\\to A$ and a typing relation $\\Gamma\\vdash M:A$. It is **strongly normalizing**: every well-typed term reaches a normal form by every reduction order. A price is paid: $\\Omega$, the $Y$ combinator and in fact every non-terminating term are untypable, so STLC cannot express all computable functions. **System F** (Girard, Reynolds) adds **polymorphism** with quantifiers $\\forall\\alpha.\\,A$ and is much more expressive (it can encode the natural numbers, lists and all functions provably total in second-order arithmetic) while still being strongly normalizing.",
        "**Dependent types** go further by letting types **depend on values**: $\\text{Vec}\\,A\\,n$ is the type of lists of length exactly $n$, and a function can have the type $\\Pi(n:\\mathbb N).\\ \\text{Vec}\\,A\\,n\\to\\text{Vec}\\,A\\,(n+1)$. Now the type of a program can state its full specification (a sorted list, a verified compiler), and a type checker proves it. This is the logic of the Calculus of Constructions, behind Coq and Lean, and of verified software such as the CompCert C compiler.",
      ],
      key: [
        "**STLC typing:** $\\dfrac{x:A\\in\\Gamma}{\\Gamma\\vdash x:A}$; $\\dfrac{\\Gamma,x:A\\vdash M:B}{\\Gamma\\vdash\\lambda x.M:A\\to B}$; $\\dfrac{\\Gamma\\vdash M:A\\to B\\quad\\Gamma\\vdash N:A}{\\Gamma\\vdash M\\,N:B}$.",
        "**Strong normalization (Tait):** every well-typed STLC term terminates; proved by **logical relations** (reducibility candidates), since a direct induction on the term fails. Hence STLC is not Turing complete.",
        "**Curry-Howard:** $A\\to B$ implication; $A\\times B$ conjunction; $A+B$ disjunction; unit type $\\top$ true; empty type $\\bot$ false; $\\forall\\alpha.A$ universal quantification; $\\beta$-reduction is cut elimination (proof normalization).",
        "**System F:** types $A::=\\alpha\\mid A\\to A\\mid\\forall\\alpha.A$; terms $\\Lambda\\alpha.M$ (type abstraction) and $M\\,[A]$ (type application). Church encodings are typed: $\\text{Bool}=\\forall\\alpha.\\alpha\\to\\alpha\\to\\alpha$, $\\text{Nat}=\\forall\\alpha.(\\alpha\\to\\alpha)\\to\\alpha\\to\\alpha$.",
        "**Type inference:** decidable for Hindley-Milner (prenex polymorphism, used in ML and Haskell 98) but **undecidable for System F** (Wells, 1994), so System F terms need type annotations.",
        "**Parametricity (Reynolds, Wadler):** a polymorphic function cannot inspect values of the abstract type, so its behavior is uniform, and its type alone yields **free theorems**: for $f:\\forall\\alpha.[\\alpha]\\to[\\alpha]$ we have $\\text{map}\\,g\\circ f=f\\circ\\text{map}\\,g$.",
        "**Dependent types:** $\\Pi x:A.\\,B(x)$ (dependent function) and $\\Sigma x:A.\\,B(x)$ (dependent pair); the type checker must decide **equality of types**, which involves evaluating terms inside types.",
      ],
      theory: [
        "**Why types and proofs coincide.** An intuitionistic natural deduction proof of $A\\to B$ assumes $A$ and derives $B$: this is exactly the typing rule for $\\lambda x.M$. Modus ponens is application. A proof with a detour (introducing an implication and immediately eliminating it) is a $\\beta$-redex, and removing the detour is $\\beta$-reduction. So **normalization theorems** for the calculus are **consistency theorems** for the logic: if there were a closed term of type $\\bot$ the logic would prove everything, and strong normalization shows that a closed normal term of type $\\bot$ cannot exist (there are no introduction rules for $\\bot$).",
        "**What is provable and what is not.** Every intuitionistic tautology has a closed term (a program), and only those do: $A\\to B\\to A$ is inhabited by $\\lambda x.\\lambda y.\\,x$ (the $K$ combinator), $(A\\to B\\to C)\\to(A\\to B)\\to A\\to C$ by $S$. **Peirce's law** $((A\\to B)\\to A)\\to A$ and the law of excluded middle $A+\\lnot A$ have **no** closed term: they are classical, not intuitionistic. Adding the control operator **call/cc** (with type exactly Peirce's law) makes the logic classical, which is the Curry-Howard reading of continuations.",
        "**Polymorphism and parametricity.** A function of type $\\forall\\alpha.\\alpha\\to\\alpha$ must return its argument, since it knows nothing about $\\alpha$: the only such term is the identity. A function $\\forall\\alpha.\\alpha\\to\\alpha\\to\\alpha$ can only return its first or its second argument: two inhabitants (the Church booleans). Wadler's **\"Theorems for free\"** turns the type into a theorem about every inhabitant: relational interpretation of types says related inputs give related outputs. The theorem fails for functions that are not fully parametric, such as a sort that compares elements (it needs an extra ordering argument, which appears in its type).",
        "**Dependent types, equality and the cost.** In a dependently typed language the type checker evaluates programs while checking types: $\\text{Vec}\\,A\\,(2+2)$ and $\\text{Vec}\\,A\\,4$ are equal because $2+2$ reduces to $4$. A well-typed head function $\\text{head}:\\Pi n.\\,\\text{Vec}\\,A\\,(n+1)\\to A$ cannot be applied to an empty vector, so the runtime error is ruled out statically. The price is that writing programs becomes writing proofs, termination must be shown (non-terminating terms would make the logic inconsistent, so all functions must be provably total), and type checking can be as expensive as running programs. Girard's paradox shows the system becomes inconsistent if $\\text{Type}:\\text{Type}$, so types are arranged in a **hierarchy of universes**.",
      ],
      proofs: [
        "**Typing the K and S combinators.** $K=\\lambda x.\\lambda y.\\,x$: from $x:A,y:B\\vdash x:A$ we get $x:A\\vdash\\lambda y.x:B\\to A$ and $\\vdash K:A\\to B\\to A$. For $S=\\lambda x.\\lambda y.\\lambda z.\\,x\\,z\\,(y\\,z)$ take $x:A\\to B\\to C$, $y:A\\to B$, $z:A$: then $y\\,z:B$, $x\\,z:B\\to C$ and $x\\,z\\,(y\\,z):C$, so $S:(A\\to B\\to C)\\to(A\\to B)\\to A\\to C$. Read as logic these are the axioms of intuitionistic implication; every theorem of the implicational fragment is a combination of them.",
        "**Why $\\Omega$ and $Y$ do not type.** The self-application $x\\,x$ would need $x:A$ and $x:A\\to B$ at the same time, so $A=A\\to B$, an **infinite type** that does not exist in STLC (the occurs check fails). Since $\\Omega$ is built from $x\\,x$, it is untypable; the same holds for $Y$. For recursion typed languages add a primitive **fix** with $\\text{fix}:(A\\to A)\\to A$, which breaks strong normalization and, as a proof, would prove any proposition (take $A=\\bot$ and $F=\\lambda x.\\,x$): so **proof assistants forbid unrestricted general recursion**.",
        "**Church booleans and naturals typed in System F.** $\\text{true}=\\Lambda\\alpha.\\lambda a:\\alpha.\\lambda b:\\alpha.\\,a$ and $\\text{false}=\\Lambda\\alpha.\\lambda a.\\lambda b.\\,b$ both have type $\\forall\\alpha.\\alpha\\to\\alpha\\to\\alpha$, and by parametricity they are the **only two** closed inhabitants (the type has exactly $2$ elements, like $\\text{Bool}$). The type $\\forall\\alpha.(\\alpha\\to\\alpha)\\to\\alpha\\to\\alpha$ has one inhabitant $\\underline n$ for each natural number $n$: countably many, matching $\\mathbb N$. Counting inhabitants for ordinary types: $\\text{Bool}\\times\\text{Bool}$ has $4$, $\\text{Bool}+\\text{Bool}$ has $4$, $\\text{Bool}\\to\\text{Bool}$ has $2^2=4$ and $\\text{Bool}\\to\\text{Bool}\\to\\text{Bool}$ has $2^4=16$.",
        "**A free theorem checked.** Any $f:\\forall\\alpha.[\\alpha]\\to[\\alpha]$ satisfies $\\text{map}\\,g\\,(f\\,xs)=f\\,(\\text{map}\\,g\\,xs)$. Take $f=\\text{reverse}$, $xs=[3,1,2]$, $g=(+10)$: $\\text{map}\\,g\\,(f\\,xs)=[12,11,13]=f\\,(\\text{map}\\,g\\,xs)$. A function that inspects the elements, such as $\\text{sort}$, does not have this type (it needs $\\text{Ord}\\,\\alpha$) and the equation fails: with $g=\\text{negate}$, $\\text{map}\\,g\\,(\\text{sort}\\,xs)=[-1,-2,-3]$ but $\\text{sort}\\,(\\text{map}\\,g\\,xs)=[-3,-2,-1]$.",
        "**A length-indexed vector.** In a dependently typed language (here in Lean-like syntax):\n```text\nVec A 0       = Nil\nVec A (n + 1) = Cons A (Vec A n)\nhead : Vec A (n + 1) -> A\nappend : Vec A m -> Vec A n -> Vec A (m + n)\n```\nThe call `head Nil` is rejected because `0` is not of the form `n + 1`; `append` guarantees that the output length is the sum of the input lengths; a program that dropped an element would not type-check. The proof obligations are discharged by the type checker, and for complex properties by tactics and by the programmer.",
        "**Strong normalization, in outline.** Direct induction on terms fails because substitution makes terms bigger. Tait's method defines for each type a set of **reducible** terms: at base type, the strongly normalizing terms; at $A\\to B$, those $M$ such that $M\\,N$ is reducible for every reducible $N$. One proves that every reducible term is strongly normalizing and every well-typed term, with variables replaced by reducible terms, is reducible, by induction on the typing derivation. For System F the definition quantifies over all sets of terms (**reducibility candidates**), which is why its normalization is not provable in first-order arithmetic.",
      ],
      example: [
        "**Rust and Haskell.** Rust's ownership types and Haskell's type classes, GADTs and type families use fragments of these ideas; parametricity is why `fn id<T>(x: T) -> T` can only return its argument.",
        "**Verified software.** CompCert (a C compiler proved correct in Coq) and the Four Colour Theorem and Feit-Thompson formalizations use dependent type theory; the seL4 microkernel and the CakeML compiler were verified in the related Isabelle/HOL and HOL4 proof assistants, which are based on simple type theory.",
        "**Lean and mathematics.** The Lean `mathlib` library formalizes a large part of undergraduate and research mathematics as dependently typed code; proofs are programs checked by a small kernel.",
      ],
      mistakes: [
        "Believing that STLC can write all programs: it cannot express non-terminating or even general recursive functions.",
        "Reading \"proposition as type\" as a metaphor: there is a precise isomorphism between derivations and terms.",
        "Assuming classical laws (excluded middle, Peirce's law) hold in a constructive type theory.",
        "Allowing unrestricted recursion in a proof assistant, which makes every proposition provable.",
        "Expecting type inference for System F or for dependent types to be automatic.",
      ],
      formulas: [
        "$\\Gamma,x:A\\vdash M:B\\Rightarrow\\Gamma\\vdash\\lambda x.M:A\\to B$",
        "$K:A\\to B\\to A$; $S:(A\\to B\\to C)\\to(A\\to B)\\to A\\to C$",
        "$\\text{Bool}=\\forall\\alpha.\\alpha\\to\\alpha\\to\\alpha$ (2 inhabitants); $\\text{Nat}=\\forall\\alpha.(\\alpha\\to\\alpha)\\to\\alpha\\to\\alpha$",
        "free theorem for $f:\\forall\\alpha.[\\alpha]\\to[\\alpha]$: $\\text{map}\\,g\\circ f=f\\circ\\text{map}\\,g$",
        "$\\Pi x{:}A.B(x)$ and $\\Sigma x{:}A.B(x)$",
      ],
      deep: {
        intro: [
          "**The lambda cube.** Barendregt's cube organizes type systems by three independent features added to STLC: polymorphism (terms depending on types, System F), type operators (types depending on types, $F_\\omega$) and dependent types (types depending on terms, $\\lambda P$). All three together give the **Calculus of Constructions** ($\\lambda C$), the core of Coq. All eight systems of the cube are strongly normalizing.",
          "**Martin-Löf type theory and homotopy type theory.** Martin-Löf's intuitionistic type theory has identity types $a=_Ab$ whose proofs are paths; **homotopy type theory** reads types as spaces and equalities as paths and adds Voevodsky's **univalence axiom** (equivalent types are equal), making it a foundation of mathematics suited to formalization, with a computational interpretation in **cubical type theory**.",
          "**Linear and substructural types, effects.** Linear logic corresponds to types that must be used exactly once (resources, memory), as in Rust's ownership and in session types for communication protocols; **graded** and **effect** type systems track what a program may do (state, exceptions, probability) in its type.",
        ],
        key: [
          "**Lambda cube:** three axes of abstraction, eight systems.",
          "**Univalence:** equivalent types are equal.",
          "**Linear types:** each resource is used exactly once.",
        ],
        example: [
          "**Linear use.** A file handle of linear type must be closed exactly once: forgetting to close or closing twice is a type error.",
          "**Universes.** $\\text{Nat}:\\text{Type}_0$, $\\text{Type}_0:\\text{Type}_1$, and so on; a type that quantifies over $\\text{Type}_0$ lives in $\\text{Type}_1$, avoiding Girard's paradox.",
          "**Session types.** A protocol type $!\\text{Int}.?\\text{Bool}.\\text{end}$ says \"send an integer, then receive a boolean, then stop\"; a program that sends two integers is rejected.",
        ],
        mistakes: [
          "Treating $\\text{Type}:\\text{Type}$ as harmless.",
          "Thinking linear types are only about performance rather than about protocol correctness.",
          "Confusing the lambda cube's strong normalization with the decidability of type checking in every system.",
        ],
        formulas: [
          "$\\lambda C=$ polymorphism + type operators + dependent types",
          "linear function $A\\multimap B$: uses its argument exactly once",
          "univalence: $(A\\simeq B)\\simeq(A=B)$",
        ],
      },
      quiz: [
        mc("Basics", "The Curry-Howard correspondence identifies", "types with propositions and programs with proofs", ["types with values", "proofs with tests", "programs with machines"], "A precise isomorphism."),
        mc("Basics", "Every well-typed term of the simply typed lambda calculus", "terminates (strong normalization)", ["has an infinite reduction", "is a number", "uses polymorphism"], "So STLC is not Turing complete."),
        mc("Key ideas", "The type of the $K$ combinator $\\lambda x.\\lambda y.x$ is", "$A\\to B\\to A$", ["$A\\to A$", "$(A\\to B)\\to A$", "$B\\to A\\to A$"], "Read as the axiom $A\\supset(B\\supset A)$."),
        mc("Key ideas", "Type inference for System F is", "undecidable", ["trivial", "linear time", "the same as Hindley-Milner"], "Wells, 1994."),
        mc("Worked examples", "The number of closed terms of type $\\forall\\alpha.\\alpha\\to\\alpha\\to\\alpha$ is", "$2$", ["$1$", "$\\infty$", "$0$"], "The Church booleans."),
        mc("Worked examples", "For $f=\\text{reverse}$, $xs=[3,1,2]$, $g=(+10)$ we get $\\text{map}\\,g\\,(f\\,xs)=$", "$[12,11,13]$", ["$[13,11,12]$", "$[3,1,2]$", "$[2,1,3]$"], "The free theorem holds."),
        mc("Worked examples", "$\\text{head}:\\text{Vec}\\,A\\,(n+1)\\to A$ rejects the call `head Nil` because", "the length $0$ is not of the form $n+1$", ["Nil is a number", "head is lazy", "A is undefined"], "A dependent type.", true),
        mc("Theory and proofs", "$\\Omega$ is untypable in STLC because", "$x\\,x$ would need the infinite type $A=A\\to B$", ["it is too short", "it uses booleans", "it has no variables"], "The occurs check fails."),
        mc("Theory and proofs", "Peirce's law $((A\\to B)\\to A)\\to A$ is", "not provable intuitionistically (but typable with call/cc)", ["provable by $K$", "provable by $S$", "false in every logic"], "It is classical."),
        mc("Theory and proofs", "Unrestricted recursion in a proof assistant would", "make every proposition provable (inconsistent logic)", ["speed up proofs", "be harmless", "remove types"], "$\\text{fix}$ gives a term of type $\\bot$.", true),
        mc("Common mistakes", "Classical principles such as excluded middle in constructive type theory", "are not provable in general", ["are always provable", "are definitions", "are types"], "They have no closed term."),
        mc("Common mistakes", "A function $\\forall\\alpha.\\alpha\\to\\alpha$ can", "only return its argument", ["return a constant of any type", "sort a list", "inspect $\\alpha$"], "It knows nothing about $\\alpha$."),
        mc("Common mistakes", "Girard's paradox shows that $\\text{Type}:\\text{Type}$", "makes the system inconsistent", ["is required", "is faster", "is harmless"], "Hence the universe hierarchy.", true),
        mc("Quick reference", "In Curry-Howard, $\\beta$-reduction corresponds to", "proof normalization (cut elimination)", ["proof search", "parsing", "type checking"], "Removing detours."),
        mc("Quick reference", "The Calculus of Constructions combines", "polymorphism, type operators and dependent types", ["only polymorphism", "only dependent types", "no types"], "The top of the lambda cube."),
      ],
    },
    {
      id: "formal-semantics-operational-denotational-fixed-points-imp",
      subject: "Computer Science",
      stage: "Graduate",
      review: GRAD_NOTE,
      title: "Formal Semantics: Operational and Denotational Meaning of a Small Language",
      keywords: ["small step and big step operational semantics", "denotational semantics and least fixed point of while", "structural operational semantics inference rules", "imp language semantics", "program equivalence and contextual equivalence", "kleene fixed point theorem and domain theory", "adequacy of denotational semantics", "what is the semantics of a programming language", "how to define the meaning of a while loop", "stuck states and determinism in semantics"],
      intro: [
        "A programming language needs a **meaning**. English descriptions and compilers are ambiguous or accidental: two compilers disagree on the same program, and a bug in one becomes \"the language\". **Formal semantics** gives the meaning of programs as a mathematical definition that can be reasoned about, so that one can prove a compiler correct, show that two programs are equivalent, or prove that a type system rules out crashes.",
        "There are three main styles. **Operational semantics** describes how a program **runs**, as steps of an abstract machine, with inference rules: \"if this premise holds then this step is allowed\". **Denotational semantics** maps each program to a **mathematical object**, such as a partial function from states to states, built compositionally from the meanings of its parts, so that the meaning of a loop is a **fixed point**. **Axiomatic semantics** (Hoare logic, next guide) gives the meaning as what can be **proved** about the program's behavior. A good theory proves that these agree.",
        "We study them on a tiny imperative language, **IMP**: arithmetic expressions with variables, boolean expressions, and commands $c::=\\texttt{skip}\\mid x:=e\\mid c_1;c_2\\mid\\texttt{if }b\\texttt{ then }c_1\\texttt{ else }c_2\\mid\\texttt{while }b\\texttt{ do }c$. A **state** $\\sigma$ maps variables to integers. The small size is deliberate: every feature of real languages (procedures, objects, exceptions, concurrency) adds rules but not new ideas.",
      ],
      key: [
        "**Big-step (natural) semantics:** $\\langle c,\\sigma\\rangle\\Downarrow\\sigma'$ means that $c$ started in $\\sigma$ terminates in $\\sigma'$; one rule per construct, composing the results of the sub-commands.",
        "**Small-step (structural operational) semantics:** $\\langle c,\\sigma\\rangle\\to\\langle c',\\sigma'\\rangle$ is one step; execution is a chain $\\to^*$ ending in $\\langle\\texttt{skip},\\sigma'\\rangle$ or going on forever or **getting stuck**. It describes divergence and interleaving of concurrent programs.",
        "**Key rules:** $\\langle x:=e,\\sigma\\rangle\\to\\langle\\texttt{skip},\\sigma[x\\mapsto\\llbracket e\\rrbracket\\sigma]\\rangle$; $\\langle\\texttt{skip};c,\\sigma\\rangle\\to\\langle c,\\sigma\\rangle$; $\\langle\\texttt{while }b\\texttt{ do }c,\\sigma\\rangle\\to\\langle\\texttt{if }b\\texttt{ then }(c;\\texttt{while }b\\texttt{ do }c)\\texttt{ else skip},\\sigma\\rangle$.",
        "**Denotational semantics:** $\\llbracket c\\rrbracket:\\Sigma\\rightharpoonup\\Sigma$ (a **partial** function: undefined means divergence); $\\llbracket c_1;c_2\\rrbracket=\\llbracket c_2\\rrbracket\\circ\\llbracket c_1\\rrbracket$; $\\llbracket\\texttt{while }b\\texttt{ do }c\\rrbracket=\\text{fix}(F)$ where $F(\\varphi)(\\sigma)=\\varphi(\\llbracket c\\rrbracket\\sigma)$ if $b$ holds and $\\sigma$ otherwise.",
        "**Kleene's fixed-point theorem:** for a continuous $F$ on a complete partial order, $\\text{fix}(F)=\\bigsqcup_kF^k(\\bot)$, the limit of the approximations $\\bot,F(\\bot),F(F(\\bot)),\\ldots$; $F^k(\\bot)$ is defined on the states where the loop finishes within $k$ iterations.",
        "**Adequacy:** $\\langle c,\\sigma\\rangle\\Downarrow\\sigma'$ iff $\\llbracket c\\rrbracket\\sigma=\\sigma'$ iff $\\langle c,\\sigma\\rangle\\to^*\\langle\\texttt{skip},\\sigma'\\rangle$: the three definitions agree (for deterministic IMP).",
        "**Program equivalence:** $c_1\\equiv c_2$ if $\\llbracket c_1\\rrbracket=\\llbracket c_2\\rrbracket$, or in a language with contexts, if no context $C[\\cdot]$ can distinguish them (**contextual equivalence**).",
      ],
      theory: [
        "**Why we need small steps as well as big steps.** A big-step judgment relates a program only to its **final** state, so a program that loops forever has **no** derivation, and the semantics cannot distinguish divergence from getting stuck (an error such as an unbound variable). Small-step semantics is **fine-grained**: an infinite chain of steps is non-termination, a configuration with no step that is not a value is a stuck (erroneous) state, and a concurrent language is described by interleaving the steps of its threads. The type-safety theorems of the previous guide (progress and preservation) are statements about small-step semantics.",
        "**Compositionality and induction.** A denotational semantics is **compositional**: the meaning of a phrase depends only on the meanings of its parts. This lets us prove properties by **structural induction** on the syntax and replace a program fragment by an equivalent one anywhere (congruence). Operational semantics are proved correct by **rule induction** (induction on the derivation of a judgment). Both techniques are used for compiler correctness: the meaning of the source program equals the meaning of the compiled code.",
        "**Why fixed points.** The equation $W=\\texttt{if }b\\texttt{ then }(c;W)\\texttt{ else skip}$ for a loop $W$ is **recursive**: $W$ is defined in terms of itself. Its denotation must be a function $\\varphi$ with $\\varphi=F(\\varphi)$, a **fixed point** of $F$. There may be many fixed points; the right one is the **least** one in the information order (the function defined on as few states as possible, agreeing with all other fixed points where it is defined), because a loop terminates only when it can be shown to. Domain theory (Scott) provides the setting in which $F$ is continuous and the least fixed point exists and equals $\\bigsqcup_kF^k(\\bot)$.",
        "**Contextual equivalence is the right notion.** Two program fragments are interchangeable only if **no** surrounding program can tell them apart by observing its result. For IMP with a denotational semantics, equal denotations suffice. For richer languages (higher-order functions, state, concurrency) the denotational model must be **fully abstract** (equal exactly when contextually equivalent), a hard problem solved for PCF by game semantics. Equivalences justify compiler optimizations: constant folding, dead-code elimination and loop transformations are all equivalences.",
      ],
      proofs: [
        "**A small-step run of factorial.** Program $P$: `y := 1; while x > 0 do (y := y * x; x := x - 1)`. Starting with $x=3$: assignment to $y$ takes $1$ step, then $\\texttt{skip};\\ldots$ takes $1$, so the loop is reached after $2$ steps. Each loop iteration uses $6$ steps: unfolding the while into an if ($1$), the conditional test ($1$), the assignment $y:=y*x$ ($1$), dropping `skip;` ($1$), the assignment $x:=x-1$ ($1$), dropping `skip;` ($1$). After $3$ iterations the final unfolding and test take $2$ more steps. Total $4+6x=22$ steps for $x=3$ and the final state is $y=6$, $x=0$. For $x=0,1,2,3,4,5$ the counts are $4,10,16,22,28,34$ with $y=1,1,2,6,24,120$.",
        "**A big-step derivation.** For `x := 2; y := x * 3` from the empty state: the first command gives $\\sigma_1=[x\\mapsto2]$ by the assignment rule ($\\llbracket2\\rrbracket=2$); the second gives $\\sigma_2=[x\\mapsto2,y\\mapsto6]$ because $\\llbracket x*3\\rrbracket\\sigma_1=6$. The sequencing rule combines $\\langle x:=2,\\sigma_0\\rangle\\Downarrow\\sigma_1$ and $\\langle y:=x*3,\\sigma_1\\rangle\\Downarrow\\sigma_2$ to give $\\langle x:=2;y:=x*3,\\sigma_0\\rangle\\Downarrow\\sigma_2$. The derivation is a tree whose leaves are the axioms; a diverging program has no finite derivation tree.",
        "**Kleene approximations of a loop.** For `while x < 3 do x := x + 1` let $F(\\varphi)(\\sigma)=\\varphi(\\sigma[x\\mapsto x+1])$ if $\\sigma(x)<3$ and $\\sigma$ otherwise. $F^0(\\bot)=\\bot$ is defined nowhere. $F^1(\\bot)$ is defined on states with $x\\geq3$ (the loop exits at once); $F^2(\\bot)$ on $x\\geq2$; $F^3(\\bot)$ on $x\\geq1$; $F^4(\\bot)$ on $x\\geq0$; in general $F^k(\\bot)$ is defined when $x\\geq4-k$. The limit is defined on **all** integers, and equals $x\\mapsto\\max(x,3)$. The approximations grow monotonically: each step adds the states from which the loop finishes in one more iteration.",
        "**The least fixed point of a diverging loop.** For `while true do skip` the functional is $F(\\varphi)=\\varphi$, every function is a fixed point, and the least one is $\\bot$, the **nowhere defined** function: the loop never terminates from any state. The same denotation arises for `while x >= 0 do x := x + 1` from any $x\\geq0$ (undefined there), while it terminates immediately for $x<0$ (defined, equal to the input). The least fixed point is exactly the semantics we want.",
        "**Equivalences and non-equivalences.** `x := x+1; x := x+1` $\\equiv$ `x := x+2` (both map $\\sigma$ to $\\sigma[x\\mapsto\\sigma(x)+2]$) and `x := 1; y := 2` $\\equiv$ `y := 2; x := 1` (independent variables). But `x := y; y := x` is **not** equivalent to `y := x; x := y`: from $x=1,y=2$ the first gives $x=2,y=2$ and the second $x=1,y=1$. Also `if b then c else c` $\\equiv$ `c` holds in IMP because evaluating $b$ cannot fail or diverge or have side effects; with side-effecting or possibly diverging tests it would be false.",
        "**Adequacy by induction.** To show $\\langle c,\\sigma\\rangle\\Downarrow\\sigma'$ implies $\\llbracket c\\rrbracket\\sigma=\\sigma'$ use induction on the derivation: for each rule the denotation satisfies the same equation. The rule for the loop uses $\\llbracket W\\rrbracket=F(\\llbracket W\\rrbracket)$. The converse direction is harder and uses the approximations: if $\\llbracket W\\rrbracket\\sigma=\\sigma'$ then $F^k(\\bot)\\sigma=\\sigma'$ for some $k$ (by continuity), and by induction on $k$ there is a big-step derivation of $\\langle W,\\sigma\\rangle\\Downarrow\\sigma'$.",
      ],
      example: [
        "**Compiler verification.** CompCert proves that for every source program the compiled code has the same observable behavior: the semantics of the compiler's source, intermediate and target languages are given operationally and connected by simulation proofs.",
        "**Standards and specifications.** The WebAssembly specification is a formal small-step semantics, and mechanized semantics exist for C (CompCert, Cerberus), JavaScript (JSCert), ML (the Definition of Standard ML) and the Rust core language, used to find ambiguities and prove safety.",
        "**Optimizations and refactorings.** A compiler may replace `x := y * 2` by a shift only if the two are semantically equivalent in every context; tools for refactoring and program equivalence checking rely on such definitions.",
      ],
      mistakes: [
        "Treating the semantics of a loop as a finite unfolding: it is a limit (least fixed point) of approximations.",
        "Using big-step semantics to reason about non-termination, concurrency or stuck states, where small-step is needed.",
        "Choosing a fixed point that is not least: that would give meaning to non-terminating loops.",
        "Claiming two programs are equivalent because they give the same answers on some tests; equivalence must hold in every context or state.",
        "Forgetting side effects and evaluation order in the expression language when stating equivalences.",
      ],
      formulas: [
        "$\\langle x:=e,\\sigma\\rangle\\to\\langle\\texttt{skip},\\sigma[x\\mapsto\\llbracket e\\rrbracket\\sigma]\\rangle$",
        "$\\llbracket c_1;c_2\\rrbracket=\\llbracket c_2\\rrbracket\\circ\\llbracket c_1\\rrbracket$",
        "$\\llbracket\\texttt{while }b\\texttt{ do }c\\rrbracket=\\text{fix}\\,F=\\bigsqcup_kF^k(\\bot)$",
        "$\\langle c,\\sigma\\rangle\\Downarrow\\sigma'\\iff\\llbracket c\\rrbracket\\sigma=\\sigma'\\iff\\langle c,\\sigma\\rangle\\to^*\\langle\\texttt{skip},\\sigma'\\rangle$",
        "factorial program: $4+6x$ small steps",
      ],
      deep: {
        intro: [
          "**Concurrency and interleaving.** For parallel composition $c_1\\parallel c_2$ the small-step rules allow either side to move, so the set of behaviors is all interleavings; denotational models need **powerdomains** (sets of outcomes) or **traces**, and **process calculi** (CCS, the $\\pi$-calculus) are defined by labelled transition systems with **bisimulation** as the equivalence: two processes are bisimilar if each step of one can be matched by the other.",
          "**Full abstraction and game semantics.** Plotkin showed that the standard denotational model of the language PCF (typed lambda calculus with arithmetic and recursion) is not fully abstract: it contains elements that no program can define (the \"parallel or\"). Game semantics (Abramsky, Jagadeesan, Malacaria; Hyland and Ong) models programs as strategies in games between program and context and gives fully abstract models.",
          "**Mechanized semantics.** Semantics of real languages are now formalized in proof assistants (K framework, Lem, Coq, Isabelle) and executed as interpreters, so that the specification can be tested against implementations and used for verified compilers, the seL4 kernel and the CHERI hardware capability model.",
        ],
        key: [
          "**Bisimulation:** equivalence by step-matching.",
          "**Full abstraction:** denotational equality $=$ contextual equivalence; games achieve it for PCF.",
          "**Mechanized semantics:** executable specifications in proof assistants.",
        ],
        example: [
          "**Bisimilar processes.** $a.(b+c)$ and $a.b+a.c$ have the same traces but are **not** bisimilar: after $a$ the first can still choose $b$ or $c$, the second has committed.",
          "**Parallel or.** The function that returns true if either argument is true, even if the other diverges, is in the standard model of PCF but is not definable by any sequential program.",
          "**Interleavings.** Two threads of two steps each can be interleaved in $\\binom42=6$ ways, so a naive operational exploration grows combinatorially.",
        ],
        mistakes: [
          "Assuming trace equivalence is enough for processes with choices.",
          "Believing that a standard denotational model is automatically fully abstract.",
          "Ignoring the combinatorial growth of interleavings when testing concurrent code.",
        ],
        formulas: [
          "bisimulation: matching steps in both directions",
          "$k$ threads of $n$ steps each: $\\frac{(kn)!}{(n!)^k}$ interleavings",
          "full abstraction: $\\llbracket M\\rrbracket=\\llbracket N\\rrbracket\\iff M\\simeq_{ctx}N$",
        ],
      },
      quiz: [
        mc("Basics", "Operational semantics defines the meaning of a program by", "rules describing how it executes", ["its source text length", "a compiler", "tests"], "Steps of an abstract machine."),
        mc("Basics", "A denotational semantics maps a command to", "a (partial) function from states to states", ["a string", "a machine", "a proof"], "Divergence is undefined."),
        mc("Key ideas", "The small-step relation can express that a program", "diverges (an infinite chain of steps) or is stuck", ["has a long name", "is typed", "is compiled"], "Big-step cannot distinguish them."),
        mc("Key ideas", "The meaning of a while loop in denotational semantics is", "the least fixed point of a functional", ["the greatest fixed point", "an unfolding to depth ten", "undefined"], "The limit of $F^k(\\bot)$."),
        mc("Worked examples", "The factorial program takes how many small steps for $x=3$?", "$22$", ["$6$", "$3$", "$100$"], "$4+6x$."),
        mc("Worked examples", "For `while x<3 do x:=x+1`, $F^2(\\bot)$ is defined on states with", "$x\\geq2$", ["$x\\geq3$", "$x\\geq0$", "all $x$"], "Loops that finish in at most $2$ iterations."),
        mc("Worked examples", "`x:=y; y:=x` versus `y:=x; x:=y` are", "not equivalent", ["equivalent", "both infinite", "both skip"], "From $x=1,y=2$ they differ.", true),
        mc("Theory and proofs", "`while true do skip` denotes", "the nowhere defined function $\\bot$", ["the identity", "skip", "any function"], "The least fixed point."),
        mc("Theory and proofs", "Adequacy states that", "operational and denotational semantics agree", ["the compiler is fast", "all programs terminate", "types are sound"], "Same final states."),
        mc("Theory and proofs", "Proofs about operational semantics derivations use", "rule induction", ["no induction", "only testing", "a debugger"], "Induction on the derivation."),
        mc("Common mistakes", "Using big-step semantics for non-termination is a problem because", "a diverging program has no derivation, so it cannot be told from an error", ["it is too short", "it needs types", "it needs a state"], "No finite derivation tree exists.", true),
        mc("Common mistakes", "A fixed point that is not the least would", "give meaning to loops that never terminate", ["be more precise", "be required", "equal $\\bot$"], "Wrongly defined results."),
        mc("Common mistakes", "Two programs that agree on a few test inputs are", "not necessarily equivalent", ["equivalent", "identical", "compiled equally"], "Equivalence must hold for all states or contexts."),
        mc("Quick reference", "$\\llbracket c_1;c_2\\rrbracket$ equals", "$\\llbracket c_2\\rrbracket\\circ\\llbracket c_1\\rrbracket$", ["$\\llbracket c_1\\rrbracket\\circ\\llbracket c_2\\rrbracket$", "$\\llbracket c_1\\rrbracket+\\llbracket c_2\\rrbracket$", "$\\bot$"], "Run $c_1$ then $c_2$."),
        mc("Quick reference", "Bisimulation equates processes whose", "steps can be matched in both directions", ["traces are equal", "names are equal", "sizes are equal"], "A finer notion than trace equivalence."),
      ],
    },
    {
      id: "program-verification-hoare-logic-invariants-model-checking-abstract-interpretation",
      subject: "Computer Science",
      stage: "Graduate",
      review: GRAD_NOTE,
      title: "Program Verification: Hoare Logic, Invariants, Model Checking and Abstract Interpretation",
      keywords: ["hoare logic triples and weakest precondition", "loop invariants and termination variants", "separation logic and the frame rule", "model checking and state explosion", "abstract interpretation and widening", "verification condition generation and smt solvers", "soundness and completeness of program analysis", "safety and liveness properties of programs", "how do you prove a program correct", "what is a loop invariant", "rice theorem and undecidable program properties"],
      intro: [
        "Testing shows the **presence** of bugs, never their absence: a program with $2^{64}$ inputs cannot be tested on all of them. **Program verification** aims at **proofs** that a program meets a specification for **every** input and every execution. The central difficulty is that, by **Rice's theorem**, every non-trivial semantic property of programs (does it terminate, does it ever divide by zero) is undecidable, so no tool can be perfect. Verification tools therefore choose: be **sound** but incomplete (never miss a real bug, sometimes report false alarms, as abstract interpretation does), or exact on a restricted class (finite-state systems, as model checkers are), or interactive (the user supplies the key ideas, such as loop invariants, and a machine checks the rest).",
        "**Hoare logic** (1969) is the classic proof system. A **Hoare triple** $\\{P\\}\\;c\\;\\{Q\\}$ says: if the **precondition** $P$ holds before the command $c$ and $c$ terminates, then the **postcondition** $Q$ holds afterwards (**partial correctness**; adding termination gives **total correctness**). There is one proof rule for each construct. The only creative step is the **loop invariant**, a property that holds on entry and is preserved by each iteration, so that it holds on exit together with the negated loop condition.",
        "Modern practice combines these ideas with automation. **Weakest preconditions** turn a triple into a logical formula (a **verification condition**) that an **SMT solver** (Z3, CVC5) can often prove automatically; **separation logic** reasons about pointers and heap memory; **model checking** explores all states of a finite model and returns a **counterexample trace** when a property fails; and **abstract interpretation** computes sound over-approximations of what a program can do. Together they are used in industry (Amazon, Microsoft, Meta, Airbus) to find bugs and prove absence of runtime errors.",
      ],
      key: [
        "**Hoare rules:** assignment $\\{Q[x:=e]\\}\\,x:=e\\,\\{Q\\}$; sequence $\\dfrac{\\{P\\}c_1\\{R\\}\\ \\{R\\}c_2\\{Q\\}}{\\{P\\}c_1;c_2\\{Q\\}}$; conditional; **consequence** (strengthen the precondition, weaken the postcondition); **while**: $\\dfrac{\\{I\\land b\\}\\,c\\,\\{I\\}}{\\{I\\}\\,\\texttt{while }b\\,c\\,\\{I\\land\\lnot b\\}}$.",
        "**Loop invariant $I$:** holds before the loop, is preserved by the body when the condition is true, and together with $\\lnot b$ implies the postcondition. **Variant:** an integer expression that decreases and stays $\\geq0$, which proves termination (total correctness).",
        "**Weakest precondition:** $wp(c,Q)$ is the weakest $P$ with $\\{P\\}c\\{Q\\}$; $wp(x:=e,Q)=Q[x:=e]$, $wp(c_1;c_2,Q)=wp(c_1,wp(c_2,Q))$. Hoare logic is **sound and relatively complete** (Cook).",
        "**Separation logic:** the assertion $P*Q$ says the heap splits into disjoint parts satisfying $P$ and $Q$; the **frame rule** $\\dfrac{\\{P\\}c\\{Q\\}}{\\{P*R\\}c\\{Q*R\\}}$ lets us ignore memory that $c$ does not touch, which makes proofs about pointers local.",
        "**Model checking:** build the transition system of a finite-state model and check temporal properties: **safety** (\"nothing bad ever happens\", $\\mathbf{AG}\\,\\lnot\\text{bad}$) and **liveness** (\"something good eventually happens\", $\\mathbf{AF}$); counterexamples are traces. The cost is the **state explosion**: $n$ components multiply the state count.",
        "**Abstract interpretation (Cousot):** execute the program on an **abstract domain** (signs, intervals, polyhedra) with a **widening** operator to force convergence in loops; the result soundly over-approximates all concrete behaviors.",
        "**Rice's theorem:** every non-trivial property of the function a program computes is undecidable, so verification is necessarily approximate, interactive or restricted.",
      ],
      theory: [
        "**Why loops need invariants.** A loop runs an unknown number of times, so the proof cannot follow the execution. Instead we find a property $I$ that every iteration **preserves** (an inductive argument: it holds at the start, and if it holds before an iteration it holds after), and from $I\\land\\lnot b$ at exit we derive what we want. Choosing $I$ is the heart of the proof and is the part automation finds hard: it must be **strong enough** to imply the postcondition at exit but **weak enough** to hold at entry and be preserved. Tools infer simple invariants (bounds, equalities) and ask the user for the rest.",
        "**Soundness versus completeness of an analysis.** A **sound** analysis never says \"safe\" for an unsafe program; a **complete** one never raises a false alarm. Rice's theorem forbids both together for interesting properties. Abstract interpretation is sound by construction (the abstract domain over-approximates) but may report **false positives** because the abstraction loses information; testing and bug finding are the opposite, finding real bugs with no false alarms but no guarantee. Choosing the abstraction trades **precision** against **speed**: intervals are fast and coarse, polyhedra precise and expensive.",
        "**State explosion and what to do.** A system of $n$ processes, each with $k$ local states, has up to $k^n$ global states. Remedies: **symbolic model checking** (represent sets of states as binary decision diagrams or SAT formulas, verifying systems with $10^{20}$ states and more), **partial-order reduction** (interleavings that differ only in the order of independent steps give the same result, so explore one), **abstraction** and **counterexample-guided refinement** (CEGAR: abstract, check, and if the counterexample is spurious refine the abstraction), and **bounded model checking** (unroll the program $k$ steps and ask a SAT/SMT solver for a violation).",
        "**Safety versus liveness.** A **safety** property is violated by a finite prefix of an execution (a bad state is reached), so a counterexample is a finite trace and the property can be checked by reachability; mutual exclusion and absence of null dereferences are safety properties. A **liveness** property (every request is eventually served) can only be violated by an **infinite** execution, so its counterexamples are lassos (a prefix followed by a cycle) and fairness assumptions are needed. Hoare logic proves safety; termination needs variants; temporal logics (LTL, CTL) express both.",
      ],
      proofs: [
        "**Verifying a summation loop.** Program: `s := 0; i := 0; while i < n do (i := i + 1; s := s + i)`, with precondition $n\\geq0$ and postcondition $s=\\frac{n(n+1)}2$. Invariant $I:\\ s=\\frac{i(i+1)}2\\land0\\leq i\\leq n$. **Entry:** $s=0=\\frac{0\\cdot1}2$ and $0\\leq0\\leq n$ hold. **Preserved:** if $I$ holds and $i<n$, then after $i':=i+1$ and $s':=s+i'$ we have $s'=\\frac{i(i+1)}2+(i+1)=\\frac{(i+1)(i+2)}2=\\frac{i'(i'+1)}2$ and $i'\\leq n$. **Exit:** $I\\land i\\geq n$ gives $i=n$ and so $s=\\frac{n(n+1)}2$. **Termination:** the variant $n-i$ is a nonnegative integer that decreases by $1$ each iteration. A run check for $n=0,1,5,10$ gives sums $0,1,15,55$ and the invariant holds after every iteration.",
        "**Weakest preconditions.** $wp(x:=x+1,\\ x>0)=(x+1>0)=(x\\geq0)$. For `t := x; x := y; y := t` with postcondition $x=b\\land y=a$: $wp(y:=t,\\ x=b\\land y=a)=(x=b\\land t=a)$; then $wp(x:=y,\\ \\cdot)=(y=b\\land t=a)$; then $wp(t:=x,\\ \\cdot)=(y=b\\land x=a)$. So $\\{x=a\\land y=b\\}$ swap $\\{x=b\\land y=a\\}$ is valid: the weakest precondition is exactly $x=a\\land y=b$. A verifier computes these formulas mechanically and passes them to an SMT solver.",
        "**A buggy invariant fails the check.** For the same loop with the invariant $s=\\frac{i(i-1)}2$, entry holds ($0=0$) but preservation fails: after the step $s'=\\frac{i(i-1)}2+i+1$ while $\\frac{i'(i'-1)}2=\\frac{(i+1)i}2$; these differ by $1$. The failed verification condition pinpoints the mistake. Similarly with the correct invariant but without $i\\leq n$, the exit condition $i\\geq n$ would not give $i=n$.",
        "**Model checking a naive lock.** Each of $2$ processes loops: (0) read the flag, proceeding only if it is $0$; (1) set the flag to $1$; (2) critical section; (3) reset the flag. Breadth-first search of the global states $(\\text{pc}_1,\\text{pc}_2,\\text{flag})$ finds $24$ reachable states and a state with both processes in the critical section, **reachable in $4$ steps**: both read $0$, then both set the flag and enter. The trace is $(0,0,0)\\to(1,0,0)\\to(1,1,0)\\to(2,1,1)\\to(2,2,1)$: the check and the set are not atomic. With an **atomic test-and-set** (steps 0 and 1 merged) only $5$ states are reachable and no state has both inside.",
        "**State explosion in numbers.** The naive lock has $24$, $112$ and $480$ reachable states for $2$, $3$ and $4$ processes, about $4\\times$ per process, so $20$ processes would need $\\sim10^{13}$ states, beyond explicit search; the atomic version has $5$, $7$, $9$ states, linear in the number of processes. Symbolic representations with BDDs routinely handle $10^{20}$ states when the structure is regular, and bounded model checking finds the $4$-step bug above with a SAT query over $4$ copies of the transition relation.",
        "**Interval analysis with widening.** Analyze `i := 0; while i < 100 do i := i + 1`. At the loop head the interval for $i$ is $[0,0]$, then $[0,1]$, $[0,2]$, ... never stabilizing quickly, so **widening** jumps to $[0,+\\infty)$ after two iterations. The body's guard $i<100$ restricts to $[0,99]$ and the loop exit has $[0,+\\infty)\\cap[100,\\infty)=[100,+\\infty)$: sound but imprecise. A **narrowing** pass recomputes with the guard, giving the loop head $[0,100]$ and the exit exactly $[100,100]$. The analysis proves that no array index is out of range if the array has size $\\geq101$, in time linear in the program, though it could not prove properties that depend on relations between variables.",
      ],
      example: [
        "**Industrial verification.** Airbus uses abstract interpretation (Astrée) to prove the absence of runtime errors in flight control software; Amazon proves properties of its cloud protocols (TLA+, model checking of distributed algorithms) and Microsoft's SLAM/Static Driver Verifier found driver bugs.",
        "**Verified systems.** seL4 (a microkernel proved functionally correct in Isabelle/HOL), CompCert (compiler), and verified cryptographic libraries (HACL*, used in Firefox and Linux) use deductive verification with machine-checked proofs.",
        "**Everyday tools.** Rust's borrow checker is a lightweight ownership analysis based on separation logic ideas; static analyzers (Infer from Meta, the Clang analyzer) and SMT-based tools (Dafny, Frama-C, Viper) are used to check contracts and find null dereferences and memory leaks.",
      ],
      mistakes: [
        "Choosing an invariant that is too weak to imply the postcondition, or too strong to hold at entry or to be preserved.",
        "Proving partial correctness and calling it total correctness: termination needs a variant.",
        "Assuming that a verified program is correct in the real world: the proof is relative to the specification, the semantics and the assumptions about hardware and the environment.",
        "Ignoring false positives of a sound analysis, or treating the absence of a warning from an unsound tool as a guarantee.",
        "Running model checking on a model that omits behaviors (such as non-atomic steps), which makes the verified property false for the real system.",
      ],
      formulas: [
        "$\\{Q[x:=e]\\}\\ x:=e\\ \\{Q\\}$",
        "while: $\\{I\\land b\\}c\\{I\\}\\ \\Rightarrow\\ \\{I\\}\\,\\texttt{while }b\\,c\\,\\{I\\land\\lnot b\\}$",
        "$wp(c_1;c_2,Q)=wp(c_1,wp(c_2,Q))$",
        "frame rule: $\\{P\\}c\\{Q\\}\\Rightarrow\\{P*R\\}c\\{Q*R\\}$",
        "global states $\\leq k^n$ for $n$ components with $k$ local states",
      ],
      deep: {
        intro: [
          "**Temporal logics.** **LTL** reasons about single executions (linear time): $\\mathbf G\\,p$ (always), $\\mathbf F\\,p$ (eventually), $p\\,\\mathbf U\\,q$ (until). **CTL** quantifies over the branching tree of executions: $\\mathbf{AG}$, $\\mathbf{EF}$, $\\mathbf{AF}$. Model checking CTL is polynomial in the model size, LTL is $\\mathsf{PSPACE}$-complete; the **$\\mu$-calculus** subsumes both with fixed points, which connects model checking back to denotational semantics.",
          "**Refinement types and SMT-based languages.** **Liquid types** and tools like Dafny, F*, Why3 and Liquid Haskell let the programmer annotate functions with logical contracts (pre and postconditions, invariants) that are discharged automatically by SMT solvers, giving a smooth path from types to full proofs.",
          "**Concurrent and probabilistic verification.** **Rely-guarantee** reasoning and concurrent separation logic (Iris) handle threads sharing memory; probabilistic model checkers (PRISM) verify properties such as \"the protocol fails with probability below $10^{-6}$\"; relational Hoare logics prove that a program is **non-interfering** (secure) or that two programs are equivalent.",
        ],
        key: [
          "**LTL, CTL, $\\mu$-calculus:** temporal properties; CTL model checking is polynomial.",
          "**Dafny, Why3, F*:** SMT-backed contract verification.",
          "**Iris, PRISM:** concurrency and probabilistic verification.",
        ],
        example: [
          "**LTL.** $\\mathbf G(\\text{request}\\to\\mathbf F\\,\\text{grant})$ says every request is eventually granted; the naive lock satisfies $\\mathbf G\\,\\lnot(\\text{both in CS})$ only after the fix.",
          "**CTL.** $\\mathbf{AG}\\,\\mathbf{EF}\\,\\text{reset}$ says that from every reachable state a reset remains possible; it is checked by a backward fixed-point computation over the state graph.",
          "**Probabilistic.** For a protocol that retries with success probability $0.9$ per attempt, the probability of failing $5$ times in a row is $10^{-5}$; a probabilistic model checker computes such bounds exactly.",
        ],
        mistakes: [
          "Expressing a liveness property without fairness assumptions: unfair schedulers make it false.",
          "Confusing LTL (linear executions) and CTL (branching) and their expressive power.",
          "Treating a probabilistic guarantee as absolute.",
        ],
        formulas: [
          "LTL: $\\mathbf G$, $\\mathbf F$, $\\mathbf X$, $\\mathbf U$; CTL: path quantifiers $\\mathbf A$, $\\mathbf E$",
          "CTL model checking $O(|M|\\cdot|\\varphi|)$; LTL $\\mathsf{PSPACE}$-complete",
          "$\\mathbf{AG}\\,p=\\lnot\\mathbf{EF}\\,\\lnot p$",
        ],
      },
      quiz: [
        mc("Basics", "A Hoare triple $\\{P\\}\\,c\\,\\{Q\\}$ means that if $P$ holds before $c$ and $c$ terminates then", "$Q$ holds afterwards", ["$P$ holds forever", "$c$ is fast", "$Q$ holds before"], "Partial correctness."),
        mc("Basics", "Rice's theorem implies that", "non-trivial semantic properties of programs are undecidable", ["all programs terminate", "testing is complete", "verification is easy"], "Hence approximate or interactive tools."),
        mc("Key ideas", "A loop invariant must hold", "before the loop and after every iteration", ["only at exit", "never", "only at the first iteration"], "It is preserved by the body."),
        mc("Key ideas", "A variant (ranking function) is used to prove", "termination", ["partial correctness", "type safety", "speed"], "It decreases and stays nonnegative."),
        mc("Worked examples", "For the summation loop the invariant is", "$s=i(i+1)/2\\ \\land\\ 0\\leq i\\leq n$", ["$s=n$", "$i=0$", "$s=i$"], "Preserved by adding $i+1$."),
        mc("Worked examples", "The weakest precondition of $x:=x+1$ for the postcondition $x>0$ is", "$x\\geq0$", ["$x>0$", "$x<0$", "$x=1$"], "$x+1>0$."),
        mc("Worked examples", "The naive lock model has a mutual-exclusion violation reachable in", "$4$ steps", ["$1$ step", "$100$ steps", "never"], "Both read $0$, then both set and enter.", true),
        mc("Theory and proofs", "The consequence rule allows us to", "strengthen the precondition and weaken the postcondition", ["change the program", "skip the proof", "weaken the precondition only"], "Any stronger $P'$ implying $P$ works."),
        mc("Theory and proofs", "Widening in abstract interpretation", "forces loop analysis to converge, possibly losing precision", ["makes it exact", "removes the loop", "runs the program"], "Jump to $[0,\\infty)$."),
        mc("Theory and proofs", "The frame rule of separation logic lets us", "ignore memory not touched by the command", ["change the heap", "avoid the invariant", "prove termination"], "Local reasoning.", true),
        mc("Common mistakes", "A proof of partial correctness does not show", "that the program terminates", ["the postcondition", "the invariant", "the types"], "Add a variant."),
        mc("Common mistakes", "A sound static analysis may", "raise false alarms but never misses a real error of the kind it checks", ["miss real errors", "run the program", "be complete"], "Over-approximation."),
        mc("Common mistakes", "A verified program can still fail in practice if", "the specification or the assumptions about the environment are wrong", ["the proof was machine checked", "it uses loops", "it is short"], "Proofs are relative to the spec.", true),
        mc("Quick reference", "State explosion refers to", "the growth of the number of global states with the number of components", ["a hardware failure", "a stack overflow", "a type error"], "Up to $k^n$."),
        mc("Quick reference", "A safety property is violated by", "a finite prefix of an execution", ["only an infinite execution", "no execution", "a compiler"], "A bad state is reached."),
      ],
    },
  );

  // ---- Lambda calculus: the diamond of confluence; reduction step counts. ----
  const diamond = (() => {
    const node = (x, y, str, cls) => rect(x - 70, y - 16, 140, 32, cls, 6) + text(x, y + 5, str, label("fg-t", "middle", 11));
    let inner = node(240, 30, "(λx.x x)((λy.y) z)", "fg-fill-a");
    inner += arrow(190, 46, 130, 82, "fg-ink") + arrow(290, 46, 350, 82, "fg-ink");
    inner += node(110, 100, "((λy.y) z)((λy.y) z)", "fg-fill-b") + node(370, 100, "(λx.x x) z", "fg-fill-b");
    inner += text(60, 70, "outer redex", label("fg-tm", "middle", 10)) + text(430, 70, "inner redex", label("fg-tm", "middle", 10));
    inner += arrow(130, 118, 200, 152, "fg-ink") + arrow(350, 118, 280, 152, "fg-ink");
    inner += node(240, 172, "z z", "fg-fill-c");
    inner += text(240, 206, "Church-Rosser: two different reduction orders meet in a common term", label("fg-tc", "middle", 12));
    inner += text(240, 226, "(the left path first duplicates the argument and then reduces both copies)", label("fg-tm", "middle", 10));
    return FG.svg(inner, "A diamond showing confluence: the term lambda x dot x x applied to the redex lambda y dot y applied to z can reduce either the outer or the inner redex first, and both paths reach the same term z z", { w: 480, h: 240 });
  })();
  const steps = (() => {
    const c = chart({ x: [0, 5], y: [0, 19], pad: { l: 40, r: 16, t: 24, b: 56 } });
    const bars = [["succ 2", 3], ["add 2 3", 6], ["mul 2 3", 7], ["exp 2 3", 16]];
    let inner = c.axes({ ylabel: "normal-order beta steps", origin: false, yticks: [[5], [10], [15]] });
    bars.forEach(([name, v], i) => {
      inner += c.rect(i + 0.6, 0, i + 1.4, v, i === 3 ? "fg-fill-b" : "fg-fill-a") + c.text(i + 1, v + 1, String(v), label("fg-t", "middle", 12));
      inner += FG.text(c.X(i + 1), c.h - 36, name, { cls: "fg-tm", size: 11, anchor: "middle" });
    });
    inner += FG.text(c.X(2.5), c.h - 14, "results: 3, 5, 6 and 8 (Church numerals)", { cls: "fg-tc", size: 11, anchor: "middle" });
    return c.wrap(inner, "Bar chart of the number of beta reduction steps in normal order to compute with Church numerals: successor of 2 takes 3 steps and gives 3, addition of 2 and 3 takes 6 steps and gives 5, multiplication takes 7 steps and gives 6, and exponentiation 2 to the 3 takes 16 steps and gives 8");
  })();
  FIGURES["untyped-lambda-calculus-reduction-confluence-fixed-points"] = [
    { section: "Key ideas", caption: "Confluence: different reduction orders reach the same normal form.", svg: diamond },
    { section: "Worked examples", caption: "Arithmetic with Church numerals: reduction steps and results.", svg: steps },
  ];

  // ---- Type theory: the Curry-Howard table; counting inhabitants. ----
  const howard = (() => {
    const rows = [["type", "proposition", "program"], ["A → B", "A implies B", "function"], ["A × B", "A and B", "pair"], ["A + B", "A or B", "tagged choice"], ["unit", "true", "()"], ["empty type", "false", "no value"], ["∀α. A", "for all types α", "generic function"], ["β-reduction", "proof simplification", "running the program"]];
    let inner = "";
    rows.forEach((r, i) => {
      const y = 12 + i * 27;
      inner += rect(20, y, 440, 24, i === 0 ? "fg-fill-d" : i % 2 ? "fg-fill-a" : "fg-box", 4);
      r.forEach((v, j) => { inner += text([34, 160, 300][j], y + 17, v, label(i === 0 ? "fg-ta" : "fg-t", "start", 11)); });
    });
    return FG.svg(inner, "A table of the Curry-Howard correspondence relating types, propositions and programs: function types correspond to implication, pair types to conjunction, sum types to disjunction, unit to true, the empty type to false, polymorphic types to universal quantification, and beta reduction to proof simplification", { w: 480, h: 236 });
  })();
  const inhabitants = (() => {
    const c = chart({ x: [0, 7], y: [0, 18], pad: { l: 40, r: 16, t: 24, b: 66 } });
    const bars = [["∀a.a→a", 1], ["∀a.a→a→a", 2], ["Bool×Bool", 4], ["Bool+Bool", 4], ["Bool→Bool", 4], ["Bool→Bool→Bool", 16]];
    let inner = c.axes({ ylabel: "closed inhabitants", origin: false, yticks: [[4], [8], [16]] });
    bars.forEach(([name, v], i) => {
      inner += c.rect(i + 0.6, 0, i + 1.4, v, i < 2 ? "fg-fill-c" : "fg-fill-a") + c.text(i + 1, v + 1, String(v), label("fg-t", "middle", 12));
      inner += FG.text(c.X(i + 1), c.h - 44 + (i % 2) * 14, name, { cls: "fg-tm", size: 9, anchor: "middle" });
    });
    inner += FG.text(c.X(3.5), c.h - 8, "by parametricity the first two types have only the identity and the two Church booleans", { cls: "fg-tc", size: 10, anchor: "middle" });
    return c.wrap(inner, "Bar chart of the number of inhabitants of types: the polymorphic type a to a has 1, a to a to a has 2, Bool times Bool has 4, Bool plus Bool has 4, Bool to Bool has 4 and Bool to Bool to Bool has 16");
  })();
  FIGURES["type-theory-curry-howard-system-f-dependent-types"] = [
    { section: "Key ideas", caption: "Curry-Howard: types are propositions, programs are proofs.", svg: howard },
    { section: "Worked examples", caption: "Counting inhabitants of types (polymorphic types have very few).", svg: inhabitants },
  ];

  // ---- Semantics: three styles; Kleene approximations of a loop. ----
  const styles = (() => {
    const box = (x, title, line1, line2, cls) => rect(x, 20, 140, 90, cls, 8) + text(x + 70, 44, title, label("fg-t", "middle", 13)) + text(x + 70, 68, line1, label("fg-tm", "middle", 10)) + text(x + 70, 84, line2, label("fg-tm", "middle", 10));
    let inner = box(10, "operational", "how it runs:", "<c,σ> → <c',σ'>", "fg-fill-a") + box(170, "denotational", "what it denotes:", "[[c]] : state → state", "fg-fill-b") + box(330, "axiomatic", "what can be proved:", "{P} c {Q}", "fg-fill-c");
    inner += arrow(150, 66, 168, 66, "fg-ink") + arrow(310, 66, 328, 66, "fg-ink");
    inner += text(240, 150, "adequacy: the definitions agree on every program", label("fg-tc", "middle", 12));
    inner += text(240, 174, "while loop = least fixed point of a functional", label("fg-tm", "middle", 11));
    return FG.svg(inner, "Three styles of formal semantics, operational (how a program runs), denotational (what it denotes as a function) and axiomatic (what can be proved), which agree on every program", { w: 480, h: 190 });
  })();
  const kleene = (() => {
    const xs = [-1, 0, 1, 2, 3, 4];
    let inner = text(240, 16, "while x < 3 do x := x + 1:   F^k(⊥) is defined where the loop ends in k iterations", label("fg-ta", "middle", 12));
    xs.forEach((x, i) => { inner += text(140 + i * 50, 42, "x=" + x, label("fg-tm", "middle", 11)); });
    for (let k = 0; k <= 4; k++) {
      const y = 52 + k * 32;
      inner += text(60, y + 20, "F^" + k + "(⊥)", label("fg-t", "end", 12));
      xs.forEach((x, i) => { inner += rect(118 + i * 50, y, 44, 26, k > 0 && x >= 4 - k ? "fg-fill-c" : "fg-box", 4) + (k > 0 && x >= 4 - k ? text(140 + i * 50, y + 18, "✓", label("fg-tc", "middle", 13)) : ""); });
    }
    inner += text(240, 232, "limit: defined for all x (result max(x, 3)); each step adds one more iteration", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A grid of the Kleene approximations of the loop while x less than 3: the approximation F to the k is defined for x at least 4 minus k, so the defined region grows by one state at each step and the limit is defined everywhere", { w: 480, h: 246 });
  })();
  FIGURES["formal-semantics-operational-denotational-fixed-points-imp"] = [
    { section: "Key ideas", caption: "Three ways to define meaning, and the theorem that they agree.", svg: styles },
    { section: "Worked examples", caption: "A loop's meaning is the limit of ever better approximations.", svg: kleene },
  ];

  // ---- Verification: the invariant picture; the naive-lock counterexample. ----
  const invariant = (() => {
    const node = (x, y, w, str, cls) => rect(x - w / 2, y - 20, w, 40, cls, 8) + text(x, y + 5, str, label("fg-t", "middle", 11));
    let inner = node(60, 70, 92, "precondition", "fg-fill-a") + node(190, 70, 92, "invariant I", "fg-fill-b") + node(320, 70, 92, "I and not b", "fg-fill-c") + node(430, 70, 84, "postcondition", "fg-fill-a");
    inner += arrow(106, 70, 144, 70, "fg-ink") + arrow(236, 70, 274, 70, "fg-ink") + arrow(366, 70, 388, 70, "fg-ink");
    inner += `<path d="M190 50 V22 H260 V50" class="fg-ink" fill="none"/>` + text(225, 14, "body keeps I (if b holds)", label("fg-tb", "middle", 11));
    inner += text(240, 128, "sum loop: I is  s = i(i+1)/2  and  0 ≤ i ≤ n", label("fg-t", "middle", 12));
    inner += text(240, 150, "entry: s = 0 = 0·1/2     step: s + (i+1) = (i+1)(i+2)/2     exit: i = n", label("fg-tm", "middle", 11));
    inner += text(240, 174, "variant n - i decreases by 1 each time: termination", label("fg-tc", "middle", 11));
    return FG.svg(inner, "The loop invariant argument: the precondition implies the invariant I, the body preserves I whenever the loop condition b holds, and at exit I together with not b implies the postcondition; the example invariant is s equals i times i plus one over two", { w: 480, h: 190 });
  })();
  const lockTrace = (() => {
    const st = (x, str, cls) => rect(x - 40, 52, 80, 40, cls, 6) + text(x, 70, str, label("fg-t", "middle", 11));
    const pts = [[50, "(0,0) f=0"], [145, "(1,0) f=0"], [240, "(1,1) f=0"], [335, "(2,1) f=1"], [430, "(2,2) f=1"]];
    let inner = text(240, 18, "naive lock: check and set are separate steps", label("fg-ta", "middle", 13));
    pts.forEach(([x, s], i) => { inner += st(x, s, i === 4 ? "fg-fill-b" : "fg-fill-a"); });
    [[90, "P1 reads 0"], [185, "P2 reads 0"], [280, "P1 sets flag"], [375, "P2 sets flag"]].forEach(([x, s], i) => {
      inner += arrow(x - 2, 72, x + 12, 72, "fg-ink");
      inner += text(x + 5, i % 2 ? 112 : 44, s, label("fg-tm", "middle", 10));
    });
    inner += text(472, 112, "both in the critical section!", label("fg-tb", "end", 11));
    inner += text(240, 146, "state = (pc of P1, pc of P2) and flag;  2 processes: 24 reachable states, bug in 4 steps", label("fg-t", "middle", 11));
    inner += text(240, 168, "naive: 24, 112, 480 states for 2, 3, 4 processes;  atomic test-and-set: 5, 7, 9 and no bug", label("fg-tc", "middle", 11));
    return FG.svg(inner, "A counterexample trace found by model checking a naive lock: both processes read the flag as zero, then both set it and enter the critical section after four steps; the naive protocol has 24, 112 and 480 reachable states for two, three and four processes", { w: 480, h: 184 });
  })();
  FIGURES["program-verification-hoare-logic-invariants-model-checking-abstract-interpretation"] = [
    { section: "Key ideas", caption: "A loop invariant carries the proof across any number of iterations.", svg: invariant },
    { section: "Worked examples", caption: "Model checking finds a 4-step mutual-exclusion violation.", svg: lockTrace },
  ];
})();
