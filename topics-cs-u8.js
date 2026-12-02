// Built-in topics (Computer Science, undergraduate, batch 8: theory of computation): regular
// expressions, context-free grammars, Turing machines, decidability and the halting problem.
(() => {
  const { chart, text, line, arrow, rect, circle } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const block = (language, ...lines) => "```" + language + "\n" + lines.join("\n") + "\n```";
  const python = (...lines) => block("python", ...lines);
  const plain = (...lines) => block("text", ...lines);

  TOPICS.push(
    {
      id: "regular-expressions-thompson-construction-matching",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "Regular Expressions: Syntax, Thompson's Construction and Matching",
      keywords: ["regex syntax and matching", "how regular expressions are compiled to automata", "thompson's construction nfa from a regex", "catastrophic backtracking in regex", "regex star plus and question mark", "regex backreferences are not regular", "dfa state explosion for a regex", "regex character classes and anchors", "redos regular expression denial of service", "kleene star and union and concatenation", "what is a regex", "how do regexes work", "what is regex", "what is redos", "how does regex matching work", "what is thompsons construction"],
      intro: [
        "A **regular expression** (regex) is a compact pattern that describes a set of strings. The theory defines it with three operations: **union** ($a|b$: either), **concatenation** ($ab$: one after the other) and **Kleene star** ($a^*$: zero or more repetitions), starting from single symbols, the empty string $\\varepsilon$ and the empty set. The languages described by such expressions are exactly the **regular languages**, those recognized by finite automata.",
        "Practical regex libraries add conveniences: `+` (one or more), `?` (optional), character classes `[a-z]`, the wildcard `.`, anchors `^` and `$`, bounded repetition `{2,5}` and groups. All of these can be rewritten with the three basic operations. A few features, notably **backreferences**, go beyond regular languages, and with them matching becomes a harder problem.",
        "The central practical question is how to **match** a regex against a string efficiently. The theory gives a clean answer (convert to an automaton and run it in linear time), while many popular libraries use a **backtracking** search that can take exponential time on unlucky inputs.",
      ],
      key: [
        "**Syntax:** `ab` concatenation, `a|b` union, `a*` star, `a+` $=aa^*$, `a?` $=(a|\\varepsilon)$, `[abc]` $=a|b|c$, `.` any symbol, `a{2,3}` $=aa|aaa$. Precedence from highest: star, concatenation, union.",
        "**Thompson's construction:** builds an NFA with $\\varepsilon$-moves from a regex by induction on its structure: one small NFA for a symbol, and a fixed way to combine two NFAs for union, concatenation and star. The NFA has at most about $2m$ states for a regex of size $m$.",
        "**NFA simulation:** keep the **set** of states the NFA could be in and update it for each input character. Cost $O(mn)$ for a regex of size $m$ and a string of length $n$: **linear in the input**.",
        "**DFA conversion:** the subset construction gives a DFA that matches in $O(n)$ with $O(1)$ work per character, but the DFA can have **exponentially more states** than the NFA.",
        "**Backtracking matchers** (Perl, Python, Java, JavaScript) try alternatives one at a time and back up on failure. Patterns such as `(a+)+b` on a long string of `a`s with no `b` take **exponential time**.",
        "**Non-regular features:** a backreference like `(a*)b\\1` matches $a^nba^n$, which no finite automaton can recognize. Lookaheads and named groups are convenient but are handled differently from pure regexes.",
      ],
      theory: [
        "**Kleene's theorem.** A language is regular if and only if it is described by a regex, if and only if a DFA recognizes it, if and only if an NFA does. The proof has two directions: **regex to NFA** by Thompson's construction, and **DFA to regex** by **state elimination** (repeatedly removing a state and replacing transitions by regexes on the edges that bypass it).",
        "**Why backtracking blows up.** A backtracking matcher explores a tree of choices. For nested quantifiers like $(a^+)^+$ the same substring can be split among the groups in many ways, and when the overall match fails the matcher tries them all. The number of ways to split $n$ letters into groups is $2^{n-1}$. This is the basis of **ReDoS** (regular-expression denial of service): a short crafted input makes a server spend minutes on one request.",
        "**Linear-time engines.** Matchers based on NFA simulation or on lazily built DFAs (Thompson's own `grep`, RE2, Rust's `regex`, Go's `regexp`) guarantee time linear in the input. They deliberately omit backreferences, which are NP-hard to match in general.",
        "**State explosion.** The NFA for \"the $n$-th symbol from the end is $a$\" has $n+1$ states, but any DFA needs $2^n$ states, since it must remember the last $n$ symbols. So converting to a DFA ahead of time can be impractical, and lazy construction (building only the DFA states actually reached) is used.",
      ],
      proofs: [
        "**Writing and testing regexes.** A pattern for decimal numbers is `-?(0|[1-9][0-9]*)(\\.[0-9]+)?`. In Python:\n" + python("import re", "pattern = r'-?(0|[1-9][0-9]*)(\\.[0-9]+)?'", "print(bool(re.fullmatch(pattern, '-12.50')))   # True", "print(bool(re.fullmatch(pattern, '012')))      # False: no leading zero", "print(bool(re.fullmatch(r'(a|b)*abb', 'babb')))  # True: ends in abb") + "The strings accepted by `(a|b)*abb` are those over $\\{a,b\\}$ ending in `abb`; for example `abb`, `aabb` and `babb`, but not `abab`.",
        "**Thompson's construction by induction.** For a single symbol $a$, an NFA with a start state, an accepting state and one edge labeled $a$. For **concatenation** $RS$: connect the accepting state of $R$'s NFA to the start of $S$'s with an $\\varepsilon$-edge. For **union** $R|S$: a new start state with $\\varepsilon$-edges to both NFAs, and both accepting states with $\\varepsilon$-edges to a new accepting state. For **star** $R^*$: a new start and accept state, $\\varepsilon$-edges that let the machine skip $R$ or loop back through it. Each rule adds at most $2$ states, so the NFA has at most $2m$ states for a regex with $m$ symbols and operators.",
        "**Simulating the NFA.** For `(a|b)*abb` on `babb`, track the set of possible states. Reading `b` keeps the machine in the loop; reading `a` can either stay in the loop or start matching `abb`. After `b`, `a`, `b`, `b` the set contains the accepting state, so the string matches. Each input character updates a set of at most $m$ states in $O(m)$ time, so the whole match takes $O(mn)$, with **no backtracking**.",
        "**Catastrophic backtracking.** Match `(a+)+b` against $a^n$ (no `b`). The inner and outer `+` can split the $a$'s into groups in $2^{n-1}$ ways (each of the $n-1$ gaps between letters is either a boundary or not), and the matcher tries every one before giving up. A counting version of the algorithm makes exactly $2^{n-1}$ attempts: $n=12$ gives $2048$, $n=24$ about $8\\times10^6$ (about $0.3$ s in Python's `re`) and $n=30$ about $5\\times10^8$ (tens of seconds). Each extra `a` doubles the time. An NFA simulation of the same pattern needs about $5n$ steps: $150$ for $n=30$.",
        "**State explosion.** Let $L_n$ be the strings over $\\{a,b\\}$ whose $n$-th symbol from the end is $a$, described by $(a|b)^*a(a|b)^{n-1}$. An NFA guesses when the relevant $a$ occurs and then counts $n-1$ more symbols: $n+1$ states. A DFA cannot guess, so it must remember the last $n$ symbols, and two strings that differ in any of the last $n$ positions need different states: $2^n$ states. For $n=10$ that is $1024$ versus $11$; for $n=30$, over a billion versus $31$.",
        "**Backreferences leave the regular languages.** The pattern `(a*)b\\1` matches a string only if the text after `b` repeats the $a$'s before it: exactly $\\{a^nba^n\\}$. By the pumping lemma this is not regular: any DFA with $p$ states, reading $a^pba^p$, must repeat a state while reading the first block, so pumping that block gives $a^{p+k}ba^p$, not in the language. In Python, `re.fullmatch(r'(a*)b\\1', 'aabaa')` is a match and `'aaba'` is not.",
        "**From DFA to regex (state elimination).** A DFA with states $s$ (start), $m$ (middle) and $f$ (accepting), edges $s\\xrightarrow{a}m$, $m\\xrightarrow{b}m$, $m\\xrightarrow{a}f$: eliminating $m$ replaces the path through it by one edge labeled $ab^*a$ from $s$ to $f$. The language is $ab^*a$. Each elimination can square the size of the expression, so the resulting regex can be exponentially larger than the automaton.",
      ],
      example: [
        "**Validating input.** A form checks a US ZIP code with `[0-9]{5}(-[0-9]{4})?`: five digits optionally followed by a hyphen and four more. The same regex compiles to a small automaton and runs in time linear in the input.",
        "**Searching logs.** `grep -E 'ERROR|FATAL' app.log` scans each line once with a linear-time engine, no matter how many alternatives are listed.",
        "**A ReDoS incident.** A web firewall used a regex with nested quantifiers on user input; a $30$-character crafted string pinned a CPU core for tens of seconds and took the site down. Rewriting the pattern without ambiguity, or using a linear-time engine, fixed it.",
      ],
      mistakes: [
        "Using a regex for tasks beyond regular languages, such as matching nested parentheses or HTML tags to arbitrary depth.",
        "Writing nested quantifiers with overlapping choices (`(a+)+`, `(a|aa)+`, `(.*)*`) in a backtracking engine.",
        "Forgetting anchors: `match` may succeed on a prefix when the intent was to match the whole string (use `fullmatch` or `^...$`).",
        "Forgetting to escape special characters such as `.` (any character) when a literal dot is meant.",
        "Assuming every regex library runs in linear time.",
        "Confusing greedy (`.*`) and lazy (`.*?`) quantifiers, which can match very different spans.",
      ],
      formulas: [
        "$a^+=aa^*$; $a?=(a|\\varepsilon)$; $[abc]=a|b|c$",
        "Thompson NFA: $\\leq2m$ states; simulation $O(mn)$",
        "backtracking on $(a^+)^+b$ with input $a^n$: $2^{n-1}$ attempts",
        "NFA with $n+1$ states can need a DFA with $2^n$ states",
        "the backreference pattern `(a*)b\\1` matches $\\{a^nba^n\\}$: not regular",
      ],
      deep: {
        intro: [
          "**Brzozowski derivatives.** The derivative of a regex $R$ by a symbol $c$ is a regex for the strings $w$ such that $cw\\in L(R)$. Matching a string is then repeated differentiation, and the distinct derivatives (up to simplification) are the states of a DFA built **on demand**, which gives a clean implementation of lazy DFA matching.",
          "**Extended regexes and complexity.** Matching with backreferences is NP-complete. Adding **intersection and complement** (still regular) can make the regex exponentially shorter than the equivalent plain regex, though matching stays linear. Regular expression **equivalence** (do two regexes describe the same language?) is PSPACE-complete.",
          "**Practical engines.** RE2 and Rust's `regex` combine a lazily built DFA, an NFA fallback and literal prefix optimizations, keeping the worst case linear while being fast on typical patterns. Some engines add **timeouts** to backtracking matchers as a defense against ReDoS.",
        ],
        key: [
          "**Derivative:** the regex for what remains after reading a symbol.",
          "**Complexity:** backreferences NP-complete; equivalence PSPACE-complete.",
          "**RE2-style engines:** linear worst case, no backreferences.",
        ],
        example: [
          "**Derivative.** For $R=ab^*$ the derivative by $a$ is $b^*$ (what may follow an initial $a$), and by $b$ it is $\\emptyset$.",
          "**Equivalence.** Deciding whether $(a|b)^*$ and $(a^*b^*)^*$ describe the same language can be done by converting both to minimal DFAs and comparing them (they do: both are all strings over $\\{a,b\\}$).",
          "**Timeouts.** A server limits each regex match to $100$ ms, so a pathological input costs at most that much, rather than minutes.",
        ],
        mistakes: [
          "Assuming equivalent regexes have equal size; sizes can differ by an exponential factor.",
          "Relying on timeouts alone instead of fixing ambiguous patterns.",
          "Using lookaheads or backreferences in user-supplied patterns without limits.",
        ],
        formulas: [
          "$\\partial_c(ab^*)$: by $a$ gives $b^*$; by $b$ gives $\\emptyset$",
          "backreference matching: NP-complete",
          "regex equivalence: PSPACE-complete",
        ],
      },
      quiz: [
        mc("Basics", "The three basic regular-expression operations are", "union, concatenation and Kleene star", ["sum, product and power", "read, write and execute", "match, split and replace"], "Everything else is shorthand."),
        mc("Basics", "The expression `a+` is shorthand for", "$aa^*$", ["$a|\\varepsilon$", "$a^*a^*$ only", "$(a|a)$"], "One or more."),
        mc("Key ideas", "Matching by NFA simulation takes time", "$O(mn)$, linear in the input length", ["exponential in $n$", "$O(2^m)$ always", "$O(1)$"], "Track the set of states."),
        mc("Key ideas", "A backreference such as `(a*)b\\1` matches", "$a^nba^n$, which is not a regular language", ["only $a^n$", "any string", "only the empty string"], "A finite automaton cannot count."),
        mc("Worked examples", "Which string matches `(a|b)*abb`?", "`babb`", ["`abab`", "`bab`", "`abba`"], "It must end in abb."),
        mc("Worked examples", "How many ways can $n$ letters be split into non-empty groups?", "$2^{n-1}$", ["$n^2$", "$n!$", "$2n$"], "Each gap is a boundary or not."),
        mc("Worked examples", "An NFA for \"the $10$th symbol from the end is $a$\" has $11$ states, but a DFA needs", "$2^{10}=1024$ states", ["$11$ states", "$100$ states", "$10$ states"], "It must remember the last $10$ symbols.", true),
        mc("Theory and proofs", "Kleene's theorem says regular expressions, DFAs and NFAs", "all describe the same class of languages", ["describe different classes", "describe only finite languages", "need a stack"], "Regex to NFA by Thompson; DFA to regex by elimination."),
        mc("Theory and proofs", "ReDoS attacks exploit", "exponential-time backtracking on crafted input", ["weak passwords", "unencrypted traffic", "SQL injection"], "A short string can stall a server."),
        mc("Theory and proofs", "Linear-time regex engines such as RE2 omit", "backreferences", ["the star operator", "character classes", "anchors"], "Matching them is NP-hard.", true),
        mc("Common mistakes", "Matching nested parentheses of arbitrary depth with a regex is impossible because", "the language is not regular", ["regexes are too slow", "parentheses are special", "regexes have no groups"], "It needs unbounded counting."),
        mc("Common mistakes", "Which pattern is most dangerous in a backtracking engine?", "`(a+)+b` on a long run of `a`", ["`a+b`", "`[a-z]{3}`", "`^abc$`"], "Nested quantifiers with overlap."),
        mc("Common mistakes", "To match a literal dot you must write", "`\\.`", ["`.`", "`*`", "`[.]` only in theory"], "Unescaped, `.` is a wildcard.", true),
        mc("Quick reference", "Thompson's construction yields an NFA with about how many states for a regex of size $m$?", "at most $2m$", ["$2^m$", "$m^2$", "$m!$"], "Each rule adds at most two states."),
        mc("Quick reference", "In regex precedence, the highest is", "star", ["union", "concatenation", "anchors"], "Then concatenation, then union."),
      ],
    },
    {
      id: "context-free-grammars-parsing-cyk-pushdown",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "Context-Free Grammars: Derivations, Ambiguity and Parsing",
      keywords: ["context free grammar", "parse tree and derivation", "ambiguous grammar", "chomsky normal form", "cyk parsing algorithm", "pushdown automaton", "pumping lemma for context free languages", "bnf grammar for a programming language", "balanced parentheses grammar", "left recursion and operator precedence in grammars", "what is a context free grammar", "what is a parse tree", "what is an ambiguous grammar", "what is a pushdown automaton", "how does cyk work", "what is a grammar in computer science"],
      intro: [
        "Regular languages cannot count: no finite automaton recognizes balanced parentheses. A **context-free grammar** (CFG) is a more powerful notation that can. It consists of **variables** (nonterminals), **terminals** (the alphabet), **rules** $A\\to\\alpha$ that say a variable may be replaced by a string of variables and terminals, and a **start variable** $S$. The language of the grammar is the set of terminal strings derivable from $S$.",
        "A **derivation** applies rules step by step, and the result can be drawn as a **parse tree** showing the structure of the string. Context-free grammars describe the **syntax** of programming languages, arithmetic expressions and natural-language fragments; every programming language manual contains a grammar in **BNF** (Backus-Naur form), and a **parser** turns program text into a parse tree.",
        "The machines equivalent to context-free grammars are **pushdown automata**: finite automata with a **stack**, whose unbounded memory is just enough to match nested structure but not to compare several unrelated counts.",
      ],
      key: [
        "**Grammar for $\\{a^nb^n\\}$:** $S\\to aSb\\mid\\varepsilon$. **Balanced parentheses:** $S\\to(S)S\\mid\\varepsilon$. **Palindromes:** $S\\to aSa\\mid bSb\\mid a\\mid b\\mid\\varepsilon$.",
        "**Derivation and parse tree:** a leftmost derivation always expands the leftmost variable. Each parse tree corresponds to exactly one leftmost derivation.",
        "**Ambiguity:** a grammar is **ambiguous** if some string has two different parse trees. The grammar $E\\to E+E\\mid E*E\\mid\\text{id}$ is ambiguous for $\\text{id}+\\text{id}*\\text{id}$. Layering the grammar ($E\\to E+T\\mid T$, $T\\to T*F\\mid F$, $F\\to(E)\\mid\\text{id}$) fixes the precedence of $*$ over $+$ and the left associativity.",
        "**Chomsky normal form (CNF):** every rule is $A\\to BC$ (two variables) or $A\\to a$ (one terminal); every CFG can be converted to CNF. A string of length $n$ then has a derivation of exactly $2n-1$ steps.",
        "**CYK algorithm:** decides whether a CNF grammar generates a string $w$ of length $n$ by dynamic programming over substrings, in $O(n^3|G|)$ time.",
        "**Pushdown automata (PDA):** an NFA with a stack. A language is context-free if and only if some PDA accepts it. **Pumping lemma** for CFLs: sufficiently long strings can be \"pumped\" in two places simultaneously; it shows $\\{a^nb^nc^n\\}$ is not context-free.",
      ],
      theory: [
        "**Hierarchy.** Regular $\\subset$ context-free $\\subset$ context-sensitive $\\subset$ recursively enumerable (the **Chomsky hierarchy**), each recognized by a more powerful machine: finite automaton, pushdown automaton, linear-bounded automaton, Turing machine. The first inclusion is proper: $\\{a^nb^n\\}$ is context-free but not regular.",
        "**Closure.** Context-free languages are closed under union, concatenation and star, but **not** under intersection or complement. For example, $\\{a^nb^nc^m\\}$ and $\\{a^mb^nc^n\\}$ are context-free but their intersection $\\{a^nb^nc^n\\}$ is not.",
        "**Parsing in practice.** The cubic CYK algorithm is too slow for programs, so languages are designed with **deterministic** subclasses of CFGs that parse in linear time: **LL(1)** (top-down, predictive) and **LR(1)** (bottom-up, used by yacc/bison). Left-recursive rules such as $E\\to E+T$ suit bottom-up parsers but must be rewritten for top-down ones to avoid infinite recursion.",
        "**Ambiguity matters.** An ambiguous grammar gives a program two meanings, so languages are specified with unambiguous grammars (or with precedence rules added to resolve conflicts). It is **undecidable** whether an arbitrary context-free grammar is ambiguous. Some context-free languages are **inherently ambiguous**: every grammar for them is ambiguous.",
      ],
      proofs: [
        "**A derivation.** With $S\\to aSb\\mid\\varepsilon$, the string $aaabbb$ has the derivation $S\\Rightarrow aSb\\Rightarrow aaSbb\\Rightarrow aaaSbbb\\Rightarrow aaabbb$: apply the first rule three times and the second once. The grammar generates $\\{a^nb^n:n\\geq0\\}$: by induction, every string derived has the form $a^nb^n$, and any $a^nb^n$ is derived by applying $S\\to aSb$ $n$ times and then $S\\to\\varepsilon$.",
        "**Ambiguity.** With $E\\to E+E\\mid E*E\\mid\\text{id}$ the string $\\text{id}+\\text{id}*\\text{id}$ has two parse trees: $\\text{id}+(\\text{id}*\\text{id})$ and $(\\text{id}+\\text{id})*\\text{id}$. For values $2+3*4$ these give $14$ and $20$. The number of parse trees for $k+1$ operands joined by $k$ operators is the Catalan number $C_k$: $1,2,5,14$ for $k=1,2,3,4$. The layered grammar has a single tree for every string, giving $*$ precedence over $+$ and making both operators left-associative.",
        "**Counting balanced strings.** The grammar $S\\to(S)S\\mid\\varepsilon$ generates exactly the balanced parenthesis strings, and the number of such strings of length $2n$ is the Catalan number $C_n=\\frac{1}{n+1}\\binom{2n}{n}$: $1,1,2,5,14,42,132$ for $n=0,\\dots,6$. For $n=3$ the five strings are `((()))`, `(()())`, `(())()`, `()(())`, `()()()`. A finite automaton cannot recognize them because the number of unmatched `(` is unbounded.",
        "**The CYK algorithm.** Take the CNF grammar $S\\to AB\\mid AC$, $C\\to SB$, $A\\to a$, $B\\to b$ for $\\{a^nb^n:n\\geq1\\}$ and the string $aabb$. Fill a table $T[i,j]$ with the variables that derive the substring from position $i$ to $j$. Length $1$: $A,A,B,B$. Length $2$: $ab$ (positions $2,3$) is $AB$, so $T[2,3]=\\{S\\}$; $aa$ and $bb$ give nothing. Length $3$: $abb$ (positions $2$ to $4$) is $S\\,B$ with $T[2,3]=S$ and $T[4,4]=B$, so $C$ derives it. Length $4$: $a\\cdot abb$ is $A\\,C$, so $S\\in T[1,4]$. The string is accepted. For $aab$ and $abab$ the top cell does not contain $S$, so they are rejected.\n" + python("def cyk(word, rules, terminals):", "    n = len(word)", "    table = [[set() for _ in range(n)] for _ in range(n)]", "    for i, ch in enumerate(word):", "        table[i][i] = {v for v, t in terminals if t == ch}", "    for length in range(2, n + 1):", "        for i in range(n - length + 1):", "            j = i + length - 1", "            for k in range(i, j):", "                for v, (x, y) in rules:", "                    if x in table[i][k] and y in table[k + 1][j]:", "                        table[i][j].add(v)", "    return 'S' in table[0][n - 1]"),
        "**Why CYK is cubic.** There are $O(n^2)$ cells and each is filled by trying $O(n)$ split points against $|G|$ rules: $O(n^3|G|)$. For a program of $10^5$ tokens that would be $10^{15}$ operations, which is why real compilers use deterministic LL or LR parsers, which run in $O(n)$.",
        "**A PDA for $a^nb^n$.** Push an `A` for each `a` read; on seeing a `b`, pop one `A` for each `b`; accept if the stack is empty exactly when the input ends. The stack counts $n$ without bound, which a finite automaton cannot do. The reverse conversion (grammar to PDA) simulates the derivation: the stack holds the pending symbols, and the PDA guesses which rule to apply.",
        "**Why $\\{a^nb^nc^n\\}$ is not context-free.** Suppose it were, with pumping length $p$. Take $a^pb^pc^p$, which splits as $uvxyz$ with $|vxy|\\leq p$ and $|vy|\\geq1$. Since $vxy$ is shorter than $p$, it cannot contain all three letters, so pumping to $uv^2xy^2z$ increases the counts of at most two letters but not the third, leaving the language. A stack can compare two counts but, after popping the first, cannot compare a third.",
      ],
      example: [
        "**Programming language syntax.** The statement grammar of a C-like language includes rules such as `stmt → if ( expr ) stmt else stmt`, `expr → expr + term | term`. A parser built from it turns `if (x > 0) y = 1; else y = 2;` into a parse tree that the compiler then analyzes.",
        "**The dangling else.** In `if a then if b then s1 else s2` the `else` could attach to either `if`: an ambiguity that languages resolve by a rule (attach to the nearest `if`) or by requiring braces.",
        "**Natural language.** A toy grammar $S\\to NP\\,VP$, $NP\\to\\text{Det}\\,N$, $VP\\to V\\,NP$ generates \"the cat chased the mouse\"; the sentence \"I saw the man with the telescope\" has two parse trees, a famous structural ambiguity.",
      ],
      mistakes: [
        "Using a regex to parse nested structure such as HTML or JSON; these require at least a context-free grammar.",
        "Writing an ambiguous expression grammar and being surprised that a parser generator reports conflicts.",
        "Using a left-recursive rule with a top-down (LL) parser, causing infinite recursion.",
        "Assuming context-free languages are closed under intersection and complement.",
        "Confusing the derivation order (leftmost versus rightmost) with the parse tree: different derivations can give the same tree.",
      ],
      formulas: [
        "$\\{a^nb^n\\}$: $S\\to aSb\\mid\\varepsilon$; balanced parentheses: $S\\to(S)S\\mid\\varepsilon$",
        "CNF: $A\\to BC$ or $A\\to a$; derivation length $2n-1$ for a string of length $n$",
        "CYK: $O(n^3|G|)$ time",
        "balanced strings of length $2n$: $C_n=\\frac{1}{n+1}\\binom{2n}{n}$",
        "$\\{a^nb^nc^n\\}$ is not context-free; CFLs are not closed under intersection or complement",
      ],
      deep: {
        intro: [
          "**Earley and GLR parsing.** The **Earley** algorithm parses **any** CFG in $O(n^3)$ time in general, $O(n^2)$ for unambiguous grammars and $O(n)$ for many deterministic ones, which makes it practical for natural language and for tools that must accept arbitrary grammars. **GLR** parsers extend LR parsing to handle ambiguity by exploring all choices in parallel.",
          "**Valiant's theorem.** Context-free recognition can be reduced to Boolean matrix multiplication, so CYK-style parsing runs in the time of fast matrix multiplication, below $O(n^3)$ asymptotically (though not practical).",
          "**Probabilistic grammars.** A **probabilistic CFG** attaches a probability to each rule; the probabilities of a tree's rules multiply, so the parser can choose the most likely parse of an ambiguous sentence. This was a foundation of statistical natural language parsing before neural methods.",
        ],
        key: [
          "**Earley parsing:** any CFG in $O(n^3)$, faster for nicer grammars.",
          "**Valiant:** parsing reduces to matrix multiplication.",
          "**PCFG:** rule probabilities choose the most likely parse.",
        ],
        example: [
          "**PCFG.** If the rule $VP\\to V\\,NP\\,PP$ has probability $0.2$ and $NP\\to NP\\,PP$ has $0.1$, the attachment of a prepositional phrase is decided by comparing the products of rule probabilities in the two trees.",
          "**Earley.** A language server accepts a grammar given at run time and parses code in all the languages it supports without generating a new parser each time.",
          "**Comparison.** For $n=1000$ tokens, a cubic algorithm uses about $10^9$ steps; a linear parser uses about $10^3$.",
        ],
        mistakes: [
          "Assuming general parsers are as fast as deterministic ones.",
          "Believing probabilistic parsing removes ambiguity; it only ranks the parses.",
          "Using exponentially many parse trees explicitly instead of a packed parse forest.",
        ],
        formulas: [
          "Earley: $O(n^3)$ worst case, $O(n^2)$ unambiguous, $O(n)$ for deterministic grammars",
          "tree probability $=\\prod$ rule probabilities",
          "packed parse forest: polynomial size for exponentially many trees",
        ],
      },
      quiz: [
        mc("Basics", "A context-free grammar consists of", "variables, terminals, rules and a start variable", ["states and transitions", "a tape and a head", "only terminals"], "The language is what $S$ can derive."),
        mc("Basics", "The grammar $S\\to aSb\\mid\\varepsilon$ generates", "$\\{a^nb^n:n\\geq0\\}$", ["all strings of $a$ and $b$", "$\\{a^n\\}$", "the empty language"], "Each use adds one $a$ and one $b$."),
        mc("Key ideas", "A grammar is ambiguous if", "some string has two different parse trees", ["it has no start symbol", "it uses recursion", "it has many rules"], "Like $\\text{id}+\\text{id}*\\text{id}$."),
        mc("Key ideas", "In Chomsky normal form every rule has the form", "$A\\to BC$ or $A\\to a$", ["$A\\to\\varepsilon$ only", "$A\\to BCD$", "$A\\to ab$"], "Two variables or one terminal."),
        mc("Worked examples", "The number of balanced parenthesis strings of length $6$ is", "$5$", ["$3$", "$8$", "$20$"], "The Catalan number $C_3$."),
        mc("Worked examples", "CYK on the grammar for $a^nb^n$ accepts", "$aabb$ but not $abab$", ["$abab$ only", "neither", "both"], "The top cell contains $S$ only for $aabb$."),
        mc("Worked examples", "A derivation of a string of length $n$ in CNF takes", "$2n-1$ steps", ["$n$ steps", "$n^2$ steps", "$2^n$ steps"], "$n-1$ binary rules and $n$ terminal rules.", true),
        mc("Theory and proofs", "The CYK algorithm runs in time", "$O(n^3|G|)$", ["$O(n)$", "$O(n\\log n)$", "$O(2^n)$"], "Cells times split points times rules."),
        mc("Theory and proofs", "$\\{a^nb^nc^n\\}$ is not context-free because", "a stack can compare two counts but not three", ["it is too long", "it is regular", "it has no grammar"], "Shown by the pumping lemma."),
        mc("Theory and proofs", "Context-free languages are not closed under", "intersection", ["union", "concatenation", "star"], "$\\{a^nb^nc^n\\}$ is an intersection of two CFLs.", true),
        mc("Common mistakes", "Parsing nested HTML with a regular expression fails because", "nesting needs a stack, beyond regular languages", ["HTML is too short", "regexes cannot match letters", "HTML has no tags"], "Unbounded nesting."),
        mc("Common mistakes", "A left-recursive rule like $E\\to E+T$ causes trouble for", "top-down (LL) parsers, which would recurse forever", ["bottom-up (LR) parsers", "CYK", "all parsers equally"], "Rewrite it for LL."),
        mc("Common mistakes", "Real compilers use LL or LR parsers rather than CYK because", "they run in linear time", ["they are simpler to prove", "they accept ambiguous grammars", "they need no grammar"], "$O(n)$ versus $O(n^3)$.", true),
        mc("Quick reference", "A language is context-free if and only if it is accepted by", "a pushdown automaton", ["a finite automaton", "a linear-bounded automaton only", "a calculator"], "An NFA with a stack."),
        mc("Quick reference", "The dangling-else problem is an example of", "grammar ambiguity", ["left recursion", "regular languages", "stack overflow"], "The `else` can attach to either `if`."),
      ],
    },
    {
      id: "turing-machines-church-turing-thesis-universal",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "Turing Machines and the Church-Turing Thesis",
      keywords: ["turing machine definition", "church turing thesis", "universal turing machine", "turing machine transition table", "tape head and states of a turing machine", "multitape and nondeterministic turing machines", "turing complete programming model", "configuration of a turing machine", "busy beaver function", "time complexity of a turing machine", "what is a turing machine", "how does a turing machine work", "what is the church turing thesis", "what is turing complete", "what is a universal turing machine", "what is the busy beaver"],
      intro: [
        "In $1936$ Alan Turing defined a simple abstract machine to answer the question *what does it mean to compute?* A **Turing machine** has an unbounded **tape** divided into cells, a **head** that reads and writes one cell at a time and moves left or right, and a finite set of **states**. At each step it looks at the current state and the symbol under the head and, by a fixed **transition rule**, writes a symbol, moves one cell and enters a new state. It **halts** when it enters an accepting or rejecting state.",
        "Despite its simplicity, this model captures everything that can be computed. The **Church-Turing thesis** states that any function that can be computed by an algorithm, in the intuitive sense, can be computed by a Turing machine. It cannot be proved (\"algorithm\" is informal), but every model of computation proposed since (lambda calculus, recursive functions, register machines, real programming languages) has turned out to be equivalent in power.",
        "Turing machines give a precise meaning to **decidability** and to **running time**, and a single **universal** machine can simulate any other: the idea of the stored-program computer.",
      ],
      key: [
        "**Definition:** a Turing machine is $(Q,\\Sigma,\\Gamma,\\delta,q_0,q_{\\text{accept}},q_{\\text{reject}})$ with states $Q$, input alphabet $\\Sigma$, tape alphabet $\\Gamma\\supseteq\\Sigma\\cup\\{\\sqcup\\}$ (blank $\\sqcup$) and transition function $\\delta:Q\\times\\Gamma\\to Q\\times\\Gamma\\times\\{L,R\\}$.",
        "**Configuration:** the tape contents, the head position and the current state. A computation is a sequence of configurations. The machine **accepts**, **rejects** or **runs forever** (**loops**) on an input.",
        "**Decidable and recognizable:** a language is **decidable** if some Turing machine halts on every input and accepts exactly the strings in the language; it is **recognizable** (recursively enumerable) if some machine accepts exactly those strings but may loop on others.",
        "**Equivalent variants:** a tape that is infinite in both directions, several tapes, several heads and **nondeterministic** machines recognize the same languages. Simulating a $k$-tape machine on one tape costs a quadratic slowdown; simulating a nondeterministic machine deterministically costs an exponential one.",
        "**Universal Turing machine:** a single machine $U$ that reads the **description** of any machine $M$ and an input $w$ and simulates $M$ on $w$. Programs as data.",
        "**Church-Turing thesis:** the intuitive notion of an algorithm equals the Turing-computable functions.",
      ],
      theory: [
        "**Why a tape and a head suffice.** Everything a computer does, reading and writing memory under the control of a finite program, can be reduced to local steps on a tape. A real computer has finite memory, but the model idealizes it as unbounded, so that questions about what computation can do in principle have clean answers.",
        "**Robustness.** The class of decidable languages does not change if the tape is infinite in both directions, if there are several tapes, if the head may stay in place, or if the machine is nondeterministic. Only the **time** changes. This robustness is the evidence for the Church-Turing thesis: independent attempts to define computation (Church's lambda calculus, Gödel's recursive functions, Post's systems, Turing's machines) all agree.",
        "**Running time.** The time of a Turing machine on an input is the number of steps. Complexity classes are defined by it: **P** is the set of languages decidable in polynomial time, **NP** those decidable in polynomial time by a nondeterministic machine. The **extended Church-Turing thesis** says that any reasonable model can be simulated by a Turing machine with only a polynomial slowdown (quantum computers may challenge this).",
        "**Turing completeness.** A system is **Turing complete** if it can simulate a Turing machine. General-purpose programming languages are (given unbounded memory), and so, surprisingly, are Conway's Game of Life, spreadsheet formulas with loops, Minecraft redstone and the page-fault mechanism of some processors. Turing completeness is a sign of expressive power and of the limits it brings, such as undecidable questions about programs.",
      ],
      proofs: [
        "**A machine that adds $1$ to a binary number.** The tape holds the number with the most significant bit leftmost, and the head starts on the first bit. The idea: scan right to the end, then move left changing trailing $1$s to $0$s until a $0$ (or the blank before the number) is found, which becomes $1$. The transitions are:\n" + plain("state R (scan right):  on 0 or 1 -> write same, move R, stay in R", "                       on blank   -> write blank, move L, go to C", "state C (carry):       on 1 -> write 0, move L, stay in C", "                       on 0 or blank -> write 1, halt") + "Starting on $1011$, the head scans right over four bits ($4$ steps), turns around on the blank ($1$ step), and then changes $1\\to0$, $1\\to0$ and $0\\to1$ ($3$ steps): the tape reads $1100$ after $8$ steps. For $111$ the result is $1000$ in $8$ steps (the carry runs off the left edge onto a blank). The running time is about $2n$ for $n$ bits.",
        "**A machine for $\\{a^nb^n\\}$.** Repeat: find the leftmost unmarked $a$ and replace it by $X$; move right to the first unmarked $b$ and replace it by $Y$; return to the left end. If no $a$ remains, check that no $b$ remains. Each of the $n$ rounds sweeps across up to $2n$ cells, so the number of steps grows like $n^2$: in one straightforward implementation, $4$ head moves for $n=1$, $14$ for $n=2$, $30$ for $n=3$ and $310$ for $n=10$ (that is $3n^2+n$). Inputs like $aab$ or $aabbb$ end in rejection. A Turing machine is slower than this task needs in a real program (a counter takes $O(n)$ time), showing that the tape model pays for random access with head movement.",
        "**Why variants are equivalent (two-tape to one-tape).** A $2$-tape machine can be simulated by a one-tape machine whose single tape holds both tapes' contents side by side, separated by a marker, with special marks for the two head positions. Each simulated step requires a sweep over the whole used portion, which has length at most proportional to the number of steps taken so far, so $t$ simulated steps cost $O(t^2)$: a quadratic slowdown but the same power.",
        "**Nondeterminism does not add power.** A nondeterministic machine accepts if **some** branch accepts. A deterministic machine can explore the tree of branches **breadth first**: try all computations of length $1$, then length $2$, and so on. If an accepting branch of length $t$ exists, it is found. With $b$ choices per step there are up to $b^t$ branches, so the simulation takes exponential time $O(t\\,b^t)$. Whether this exponential cost can be avoided is the P versus NP question.",
        "**Encoding machines as strings.** A machine is a finite list of transitions, which can be written as a string over a fixed alphabet (for example, in binary). Since the set of strings is countable, so is the set of Turing machines: they can be listed $M_1,M_2,M_3,\\dots$. The universal machine $U$ takes $\\langle M,w\\rangle$, simulates $M$ on $w$ step by step, keeping $M$'s current state and tape on its own tape, and does what $M$ does. This works because a machine's description is finite and each step is a table lookup.",
        "**The busy beaver function.** Among all $n$-state Turing machines with two symbols that halt when started on a blank tape, $\\Sigma(n)$ is the largest number of $1$s one can leave on the tape and $S(n)$ the largest number of steps. The known values are $\\Sigma(2)=4$ with $S(2)=6$, $\\Sigma(3)=6$ with $S(3)=21$, $\\Sigma(4)=13$ with $S(4)=107$, and the values for $5$ states ($\\Sigma(5)=4098$, $S(5)=47{,}176{,}870$) were established in $2024$. The function **grows faster than any computable function**, so it cannot be computed by any algorithm: a small program can run for an astronomically long time and then halt.",
        "**Counting machines.** There are only about $2^{n}$ Turing machines describable in $n$ bits, but $2^{2^n}$ functions on $n$-bit inputs. With machines countable and functions uncountable, **almost all** functions are not computable. Computability is a rare property, and the Church-Turing thesis says that the computable ones are exactly those that Turing machines compute.",
      ],
      example: [
        "**Simulating a computer.** A real computer is a (finite-memory) Turing machine: its memory is the tape, the processor is the finite control, and each instruction is a step. A universal machine corresponds to an interpreter such as the Python interpreter running any Python program as data.",
        "**Everyday Turing-complete systems.** A spreadsheet with unbounded recursion, the Game of Life (a pattern of gliders and blocks can compute), and even some card games have been shown to be Turing complete.",
        "**Lambda calculus.** Alonzo Church's functional model, written with $\\lambda x.\\,x+1$ style functions, was shown in $1936$ to compute exactly the same functions as Turing machines; it underlies functional programming languages.",
      ],
      mistakes: [
        "Thinking the Church-Turing thesis is a theorem. It links a formal model to the informal notion of an algorithm, so it cannot be proved.",
        "Confusing a machine that loops forever with one that rejects. Rejection is a halting outcome; looping is not.",
        "Believing a nondeterministic Turing machine is a physical device that guesses correctly or computes more functions. It computes the same functions, possibly much faster in principle.",
        "Assuming a real computer is exactly a Turing machine; it has finite memory, so it is a very large finite automaton, but the model is the right one for reasoning about algorithms.",
        "Thinking a more powerful-looking variant (two tapes, many heads) can compute new things; only the speed changes.",
      ],
      formulas: [
        "$\\delta:Q\\times\\Gamma\\to Q\\times\\Gamma\\times\\{L,R\\}$",
        "decidable $\\subset$ recognizable; a machine may accept, reject or loop",
        "$k$ tapes on one tape: quadratic slowdown; nondeterministic on deterministic: exponential slowdown",
        "$\\Sigma(2)=4$, $\\Sigma(3)=6$, $\\Sigma(4)=13$; $S(2)=6$, $S(3)=21$, $S(4)=107$",
        "machines are countable; functions on strings are uncountable",
      ],
      deep: {
        intro: [
          "**Time hierarchy theorem.** Given more time, a Turing machine can decide strictly more: for time-constructible $f$, there are languages decidable in $O(f(n)\\log^2f(n))$ steps but not in $O(f(n))$ steps. So $\\text{TIME}(n)\\subsetneq\\text{TIME}(n^2)\\subsetneq\\text{TIME}(n^3)$, and $\\text{P}\\subsetneq\\text{EXPTIME}$. The proof is a diagonal argument like the one for the halting problem.",
          "**Oracle machines and relativization.** An **oracle** Turing machine can ask a fixed language $A$ membership questions at no cost. There are oracles for which $\\text{P}^A=\\text{NP}^A$ and others for which $\\text{P}^A\\neq\\text{NP}^A$, so any proof that settles P versus NP must not **relativize** (it must use properties of actual computation).",
          "**Quantum and other models.** A quantum computer is not more powerful in terms of what can be computed (a Turing machine can simulate it, exponentially slowly), but it may be faster for some problems, such as factoring (Shor's algorithm). It challenges the extended, **polynomial-time**, version of the thesis, not the original.",
        ],
        key: [
          "**Time hierarchy:** more time gives more power.",
          "**Relativization:** oracles show some proof techniques cannot settle P versus NP.",
          "**Quantum:** same computable functions, possibly faster.",
        ],
        example: [
          "**Hierarchy.** Some problems solvable in $n^2$ steps provably cannot be solved in $n$ steps by any Turing machine.",
          "**Oracle.** With an oracle that answers satisfiability questions at once, NP problems become easy, but other, harder problems remain.",
          "**Shor.** Factoring a $2048$-bit number takes classical algorithms longer than the age of the universe but would take a large quantum computer hours (if built), without changing what is computable.",
        ],
        mistakes: [
          "Treating a quantum computer as a way to solve undecidable problems; it cannot.",
          "Assuming relativization results prove P differs from NP.",
          "Forgetting that hierarchy theorems need time-constructible bounds.",
        ],
        formulas: [
          "$\\text{TIME}(f(n))\\subsetneq\\text{TIME}(f(n)\\log^2f(n))$ for time-constructible $f$",
          "$\\text{P}^A$ versus $\\text{NP}^A$: both outcomes occur for some oracle $A$",
          "quantum computers compute the same functions as Turing machines",
        ],
      },
      quiz: [
        mc("Basics", "A Turing machine reads and writes", "symbols on an unbounded tape, one cell at a time", ["a finite array only", "a stack only", "a database"], "The head moves left or right."),
        mc("Basics", "The Church-Turing thesis says that", "anything intuitively computable by an algorithm is computable by a Turing machine", ["all problems are solvable", "computers are faster than machines", "algorithms are impossible"], "It is a thesis, not a theorem."),
        mc("Key ideas", "A Turing machine on an input can", "accept, reject or run forever", ["only accept", "only reject", "only halt"], "Looping differs from rejecting."),
        mc("Key ideas", "A universal Turing machine", "simulates any other machine given its description and an input", ["solves every problem", "has infinite states", "always halts"], "Programs as data."),
        mc("Worked examples", "The increment machine turns $1011$ into", "$1100$ in $8$ steps", ["$1010$", "$1111$", "$0100$"], "The trailing $11$ become $00$ and the $0$ becomes $1$."),
        mc("Worked examples", "The straightforward machine for $\\{a^nb^n\\}$ takes about", "$n^2$ steps", ["$n$ steps", "$2^n$ steps", "$\\log n$ steps"], "Each of $n$ rounds sweeps the tape."),
        mc("Worked examples", "The busy beaver values for $3$ states are", "$\\Sigma(3)=6$ and $S(3)=21$", ["$\\Sigma(3)=3$ and $S(3)=3$", "$\\Sigma(3)=13$ and $S(3)=107$", "both equal $100$"], "The $4$-state values are $13$ and $107$.", true),
        mc("Theory and proofs", "Simulating a nondeterministic Turing machine deterministically takes", "exponential time with breadth-first search", ["no time", "linear time always", "constant time"], "Whether this is avoidable is P versus NP."),
        mc("Theory and proofs", "Multitape machines compared with one-tape machines are", "equally powerful, with at most a quadratic slowdown", ["strictly more powerful", "strictly less powerful", "unable to halt"], "Only the speed differs."),
        mc("Theory and proofs", "There are uncountably many functions but only countably many Turing machines, so", "most functions are not computable", ["every function is computable", "machines are uncountable", "the thesis is false"], "Counting argument.", true),
        mc("Common mistakes", "A machine that never halts has", "neither accepted nor rejected", ["rejected", "accepted", "solved the problem"], "Looping is a third outcome."),
        mc("Common mistakes", "A nondeterministic Turing machine", "computes the same functions as a deterministic one", ["computes more functions", "is a real device", "always runs faster"], "Only the time may differ."),
        mc("Common mistakes", "Giving the machine a second tape", "does not change which languages are decidable", ["makes undecidable problems decidable", "removes the blank", "makes it nondeterministic"], "Equivalent models.", true),
        mc("Quick reference", "A system is Turing complete if it can", "simulate any Turing machine", ["run on one core", "store data on disk", "compile code"], "It is as powerful as the model."),
        mc("Quick reference", "P is the class of languages decidable", "in polynomial time on a deterministic Turing machine", ["in constant time", "by a finite automaton", "never"], "NP uses nondeterministic machines."),
      ],
    },
    {
      id: "decidability-halting-problem-reductions-rice",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "Decidability and the Halting Problem: Diagonalization, Reductions and Rice's Theorem",
      keywords: ["halting problem undecidable", "decidable and undecidable problems", "diagonalization argument", "reduction to prove undecidability", "rice's theorem", "recognizable versus decidable languages", "uncountable languages and countable machines", "acceptance problem for turing machines", "post correspondence problem", "limits of program analysis", "what is the halting problem", "why is the halting problem undecidable", "what is an undecidable problem", "what is rices theorem", "what is diagonalization", "what is a reduction in computability"],
      intro: [
        "Are there problems that **no program can solve**, however clever and however much time it is given? Yes. Turing proved in $1936$ that there is no algorithm that, given an arbitrary program and its input, always correctly decides whether the program eventually **halts** or runs forever: the **halting problem** is **undecidable**. This is not a limit of current technology but a theorem about computation itself.",
        "The proof uses **diagonalization**, the same idea Cantor used to show that the real numbers are uncountable: assume a decider exists, build a program that does the opposite of what the decider predicts about that very program, and reach a contradiction. Once one problem is known to be undecidable, others are shown undecidable by **reductions**: a way to turn a solver for the new problem into a solver for the halting problem.",
        "Undecidability has practical consequences. No tool can perfectly detect all bugs, all viruses, or all dead code; **Rice's theorem** shows that essentially every interesting question about what a program **does** is undecidable. Real tools work by approximation and accept false alarms or missed cases.",
      ],
      key: [
        "**Decidable:** a Turing machine halts on every input with the right answer. **Recognizable (semi-decidable):** a machine accepts exactly the yes-instances but may loop on no-instances. The halting problem $\\text{HALT}=\\{\\langle M,w\\rangle: M\\text{ halts on }w\\}$ is recognizable but not decidable.",
        "**The halting theorem:** no Turing machine decides $\\text{HALT}$. Proof: assume a decider $H(P,x)$; build $D(P)$ that runs $H(P,P)$ and does the **opposite**; then $D(D)$ halts if and only if it does not halt.",
        "**Counting argument:** Turing machines are countable but languages (sets of strings) are uncountable, so most languages are not even recognizable.",
        "**Reduction:** $A\\leq_mB$ means a computable function $f$ maps instances of $A$ to instances of $B$ so that $x\\in A\\Leftrightarrow f(x)\\in B$. If $B$ were decidable then $A$ would be; so if $A$ is undecidable, so is $B$.",
        "**Rice's theorem:** every nontrivial property of the **language** a program accepts (that some, but not all, machines have) is undecidable.",
        "**Decidable examples:** emptiness and equivalence for DFAs, whether a context-free grammar generates a string, and whether a given Turing machine halts within $k$ steps. **Undecidable examples:** halting, whether two programs compute the same function, whether a program ever outputs a given string, and the **Post correspondence problem**.",
      ],
      theory: [
        "**Decidable iff both recognizable.** A language $L$ is decidable if and only if both $L$ and its complement are recognizable. If both recognizers exist, run them in parallel (alternating steps); exactly one must eventually accept, which gives the answer. It follows that the complement of $\\text{HALT}$ is **not** even recognizable (otherwise HALT would be decidable).",
        "**Why diagonalization works.** List all programs $P_1,P_2,\\dots$ and all inputs, and imagine a table of what each program does on each input. A diagonal program differs from every row at the diagonal entry, so it is not in the list, yet if a decider for halting existed, a program could be built to compute that very diagonal. The tension between a list that must contain every program and a program defined to avoid all of them is the source of the contradiction.",
        "**How reductions are used.** To prove a new problem $B$ undecidable, reduce a known undecidable problem to it: show how an algorithm for $B$ could be used to decide $\\text{HALT}$. The reduction does not solve anything; it transfers impossibility. A typical construction builds, from $\\langle M,w\\rangle$, a new program whose behavior on $B$'s property depends on whether $M$ halts on $w$.",
        "**Consequences for software.** The question \"does this program have a bug of kind X\" is undecidable for any nontrivial X. Compilers, static analyzers and antivirus scanners therefore compute **sound approximations**: either they may report false positives (warnings on correct programs) or miss some bugs. Proof assistants and type systems restrict the programs allowed so that the analysis becomes decidable. Gödel's incompleteness theorem is closely related: no consistent formal system for arithmetic can prove all true statements.",
      ],
      proofs: [
        "**Proof that HALT is undecidable.** Suppose a program $H(P,x)$ always halts and returns `True` if the program $P$ halts on input $x$, and `False` otherwise. Define the program $D$ that takes a program $P$ as input:\n" + python("def D(P):", "    if H(P, P):          # would P halt when given its own code?", "        while True: pass # then loop forever", "    else:", "        return           # otherwise halt") + "Now ask what happens on $D(D)$. If $H(D,D)$ says `True` ($D$ halts on itself), then $D$ loops forever, so it does not halt. If $H(D,D)$ says `False`, then $D$ returns and halts. Either way $H$ is wrong about $D(D)$, so no such $H$ can exist.",
        "**The diagonal table.** Picture a table whose entry in row $i$ and column $j$ is $1$ if program $P_i$ halts on input $j$. Define a new row by flipping the diagonal: the entry in column $j$ is the opposite of entry $(j,j)$. This row differs from row $j$ in column $j$, so it is different from every row. The program $D$ above realizes this flipped diagonal; if $H$ could compute the table, $D$ would be a program whose row is not in the table, a contradiction.",
        "**Countable versus uncountable.** Strings over a finite alphabet can be listed in order ($\\varepsilon$, $0$, $1$, $00$, $01$, $\\dots$), so there are countably many programs. A language is a set of strings, i.e. a subset of this countable list, so the languages correspond to infinite $0/1$ sequences. By Cantor's diagonal argument these cannot be listed: given any list $L_1,L_2,\\dots$, the language that contains the $i$-th string exactly when $L_i$ does not contain it differs from every $L_i$. Hence there are more languages than programs, and some (indeed most) languages have no recognizer.",
        "**A reduction.** Consider the problem $\\text{PRINTS}$: does a program ever print `hello`? Reduce HALT to it. Given $\\langle M,w\\rangle$, build the program $P$ that first simulates $M$ on $w$, and **only if that simulation halts**, prints `hello`; $P$ prints nothing else. Then $P$ prints `hello` $\\Leftrightarrow$ $M$ halts on $w$. A decider for PRINTS would therefore decide HALT, which is impossible; so PRINTS is undecidable. The same trick works for a huge variety of questions: does the program ever crash, use the network, leak a secret, or reach a particular line?",
        "**Rice's theorem.** Let $P$ be a property of languages that some recognizable language has and some does not. Suppose a decider for \"does $M$'s language have property $P$\" existed. Let $L_0$ be a language with property $P$ and $M_0$ a machine for it (assume the empty language does not have $P$; otherwise swap). Given $\\langle M,w\\rangle$, build a machine $M'$ that on input $x$ first simulates $M$ on $w$ and then, if that halts, runs $M_0$ on $x$. If $M$ halts on $w$, $M'$ recognizes $L_0$ (property $P$); otherwise it recognizes the empty language (no $P$). The decider for $P$ would decide HALT. Hence every nontrivial semantic property is undecidable.",
        "**Decidable cousins.** \"Does $M$ halt on $w$ within $k$ steps?\" is decidable: simulate for $k$ steps. Emptiness of a DFA is decidable: check whether an accepting state is reachable from the start state in the graph of transitions. Whether two DFAs accept the same language is decidable: minimize both and compare, or check that the symmetric difference is empty. The difference between these and HALT is that they are **bounded** or about **finite** objects, while HALT asks about unbounded behavior.",
        "**The Post correspondence problem.** Given a finite list of domino pairs $(u_i,v_i)$ of strings, is there a sequence of dominoes whose top strings concatenate to the same string as their bottom strings? It looks like a simple puzzle (for example the four dominoes $(a,ab),(b,ca),(ca,a),(abc,c)$ have the solution $1,2,3,1,4$, where both rows read $abcaaabc$), yet no algorithm can decide whether a solution exists for an arbitrary list of dominoes. Undecidability is shown by encoding the computation of a Turing machine as a sequence of dominoes. It is a standard source for undecidability reductions in grammars and logic.",
      ],
      example: [
        "**A perfect virus detector is impossible.** Suppose a program $V$ decides whether any program is malicious. By Rice's theorem (\"does this program ever perform the harmful action\" is a nontrivial semantic property) no such $V$ exists. Real antivirus tools use signatures and heuristics, which err in both directions.",
        "**Dead-code elimination.** A compiler cannot always tell whether a branch is reachable, so it removes only code that it can prove unreachable (a conservative approximation).",
        "**The Collatz process.** Whether the loop `while n != 1: n = n//2 if n%2==0 else 3*n+1` halts for every starting $n$ is an open problem. If we could decide halting for all programs, we could settle it; the question shows that even a three-line program can have unknown behavior.",
      ],
      mistakes: [
        "Thinking undecidable means \"hard\" or \"unsolved\". It means no algorithm can decide it **for all inputs**, though particular instances may be solved (many programs can be proven to halt).",
        "Confusing undecidable with intractable (like NP-complete): decidable problems have algorithms, possibly slow; undecidable ones have none.",
        "Believing that more powerful computers or faster algorithms can overcome undecidability.",
        "Misusing reductions: reducing the new problem to HALT proves nothing; one must reduce **from** a known undecidable problem **to** the new one.",
        "Forgetting that Rice's theorem is about the behavior (the language) of programs, not their syntax; many syntactic properties (does the code contain a `while`?) are decidable.",
      ],
      formulas: [
        "$\\text{HALT}=\\{\\langle M,w\\rangle: M\\text{ halts on }w\\}$ is recognizable, not decidable",
        "$L$ decidable $\\Leftrightarrow$ $L$ and $\\overline L$ both recognizable",
        "$A\\leq_mB$ and $B$ decidable $\\Rightarrow$ $A$ decidable; $A$ undecidable $\\Rightarrow$ $B$ undecidable",
        "Rice: every nontrivial semantic property of programs is undecidable",
        "Turing machines are countable; languages are uncountable",
      ],
      deep: {
        intro: [
          "**The arithmetical hierarchy.** Problems are classified by the number of alternating quantifiers needed to define them. HALT is $\\Sigma_1$ (\"there exists a step count at which $M$ halts\"). Problems like \"does $M$ halt on **all** inputs\" are $\\Pi_2$, harder than HALT even when HALT is given for free (an **oracle**). There is an infinite hierarchy of increasingly undecidable problems.",
          "**Kolmogorov complexity.** The **Kolmogorov complexity** $K(x)$ is the length of the shortest program that outputs $x$. It captures the \"information content\" of a string (a billion zeros has small $K$, a random string has $K$ about its length), but **no algorithm can compute it**: if one could, a short program could find the first string of complexity above $n$, contradicting that the program itself is short. This is Berry's paradox made precise.",
          "**Gödel's incompleteness and Chaitin's constant.** Gödel (1931) showed that any consistent formal system strong enough for arithmetic has true statements it cannot prove; the halting problem gives a computational proof. **Chaitin's constant** $\\Omega$, the probability that a random program halts, is a well-defined real number whose binary digits are uncomputable and encode the answer to all halting questions.",
        ],
        key: [
          "**Arithmetical hierarchy:** layers of undecidability by quantifier alternation.",
          "**Kolmogorov complexity:** shortest description length; uncomputable.",
          "**Chaitin's $\\Omega$:** the halting probability; its digits are uncomputable.",
        ],
        example: [
          "**Berry's paradox.** \"The smallest number not definable in under twenty words\" is itself defined in under twenty words. The same self-reference makes the exact computation of $K(x)$ impossible.",
          "**Higher up.** Deciding whether a program halts on **every** input is undecidable even for someone who can solve ordinary halting questions: it is one level higher in the hierarchy.",
          "**Compression.** Since $K$ is uncomputable, no compressor is perfectly optimal on every string; practical compressors approximate it (a string of a million `a`s compresses to a few bytes).",
        ],
        mistakes: [
          "Believing that if halting were decidable, only termination bugs would be solved; in fact, many open mathematical problems reduce to halting questions.",
          "Treating Kolmogorov complexity as a practical measure that can be computed directly.",
          "Confusing Gödel incompleteness (provability) with undecidability (algorithms), although they are linked.",
        ],
        formulas: [
          "$K(x)=$ length of the shortest program that prints $x$; $K$ is uncomputable",
          "$\\Omega=\\sum_{p\\text{ halts}}2^{-|p|}$, the halting probability",
          "HALT is $\\Sigma_1$; \"halts on all inputs\" is $\\Pi_2$",
        ],
      },
      quiz: [
        mc("Basics", "The halting problem asks whether", "a given program halts on a given input", ["a program is correct", "a program runs fast", "a program has a bug"], "It is undecidable."),
        mc("Basics", "A decidable problem is one for which", "some algorithm always halts with the correct answer", ["some algorithm sometimes works", "no algorithm exists", "the answer is always yes"], "On every input."),
        mc("Key ideas", "The proof that HALT is undecidable uses", "diagonalization: a program that does the opposite of the decider's prediction about itself", ["a large computer", "random inputs", "a counting argument about pages"], "$D(D)$ contradicts $H$."),
        mc("Key ideas", "HALT is", "recognizable but not decidable", ["decidable", "not recognizable", "neither recognizable nor decidable"], "Simulate and accept if it halts."),
        mc("Worked examples", "In the table of what program $i$ does on input $j$, the diagonal program", "differs from every row, so it is not in the list", ["equals row $1$", "is always blank", "halts on every input"], "It flips the diagonal."),
        mc("Worked examples", "To show that PRINTS ($\\text{does a program ever print hello}$) is undecidable, one reduces", "HALT to PRINTS", ["PRINTS to HALT", "PRINTS to itself", "nothing to anything"], "Build a program that prints only if $M$ halts."),
        mc("Worked examples", "\"Does $M$ halt within $1000$ steps on $w$?\" is", "decidable, by simulating $1000$ steps", ["undecidable", "not recognizable", "unknown"], "Bounded questions are decidable.", true),
        mc("Theory and proofs", "A language is decidable if and only if", "both it and its complement are recognizable", ["it is finite", "it is regular", "it has a grammar"], "Run both recognizers in parallel."),
        mc("Theory and proofs", "There are more languages than programs because", "languages are uncountable and programs are countable", ["programs are infinite", "languages are finite", "computers are fast"], "Cantor's diagonal argument."),
        mc("Theory and proofs", "Rice's theorem says every nontrivial property of", "the language a program accepts is undecidable", ["a program's length is undecidable", "a program's syntax is undecidable", "a DFA is undecidable"], "Semantic, not syntactic.", true),
        mc("Common mistakes", "Undecidable differs from NP-complete because", "NP-complete problems have (slow) algorithms, undecidable ones have none", ["they are the same", "undecidable problems are faster", "NP-complete ones have no algorithm"], "One is about time, the other about existence."),
        mc("Common mistakes", "To prove a new problem $B$ undecidable you should reduce", "a known undecidable problem to $B$", ["$B$ to a known undecidable problem", "$B$ to a decidable problem", "nothing"], "Impossibility transfers from $A$ to $B$."),
        mc("Common mistakes", "Faster computers can eventually decide the halting problem.", "False: it is impossible for any algorithm", ["True with enough memory", "True in parallel", "True for all quantum computers"], "It is a theorem.", true),
        mc("Quick reference", "No perfect virus detector exists because of", "Rice's theorem", ["the speed of light", "Moore's law", "the CAP theorem"], "Behavior questions are undecidable."),
        mc("Quick reference", "Kolmogorov complexity of a string is", "the length of its shortest description, and is uncomputable", ["computable by compression", "always its length", "always zero"], "A paradox-style proof."),
      ],
    },
  );

  // ---------------------------------------------------------------- diagrams
  // Thompson's construction fragments for concatenation, union and star.
  const thompson = (() => {
    const state = (x, y, name, accept = false) => circle(x, y, 13, accept ? "fg-fill-c" : "fg-fill-a") + (accept ? circle(x, y, 9, "fg-ink") : "") + text(x, y + 4, name, label("fg-ta", "middle", 10));
    return FG.svg(
      text(80, 16, "concatenation  RS", label("fg-tb", "middle", 12)) + text(240, 16, "union  R | S", label("fg-tb", "middle", 12)) + text(400, 16, "star  R*", label("fg-tb", "middle", 12)) +
      state(20, 70, "") + arrow(33, 70, 52, 70, "fg-ink") + rect(52, 52, 36, 36, "fg-fill-b", 5) + text(70, 74, "R", label("fg-ta", "middle", 13)) + arrow(88, 70, 104, 70, "fg-ink") + text(96, 62, "ε", label("fg-tm", "middle", 10)) + rect(104, 52, 36, 36, "fg-fill-d", 5) + text(122, 74, "S", label("fg-ta", "middle", 13)) + arrow(140, 70, 150, 70, "fg-ink") + state(163, 70, "", true) +
      state(188, 110, "") + arrow(200, 104, 224, 84, "fg-ink") + arrow(200, 116, 224, 136, "fg-ink") + rect(224, 66, 36, 30, "fg-fill-b", 5) + text(242, 86, "R", label("fg-ta", "middle", 13)) + rect(224, 124, 36, 30, "fg-fill-d", 5) + text(242, 144, "S", label("fg-ta", "middle", 13)) + arrow(260, 82, 290, 106, "fg-ink") + arrow(260, 140, 290, 116, "fg-ink") + state(302, 112, "", true) +
      state(340, 110, "") + arrow(353, 110, 372, 110, "fg-ink") + rect(372, 92, 36, 36, "fg-fill-b", 5) + text(390, 114, "R", label("fg-ta", "middle", 13)) + arrow(408, 110, 428, 110, "fg-ink") + state(441, 110, "", true) +
      line(390, 92, 390, 72, "fg-ink") + line(390, 72, 360, 72, "fg-ink") + arrow(360, 72, 350, 98, "fg-ink") + text(388, 66, "ε loop back", label("fg-tm", "middle", 9)) +
      line(340, 124, 340, 156, "fg-ink") + line(340, 156, 441, 156, "fg-ink") + arrow(441, 156, 441, 124, "fg-ink") + text(390, 170, "ε skip", label("fg-tm", "middle", 9)) +
      text(240, 204, "each rule adds at most 2 states, so the NFA has at most 2m states for a regex of size m", label("fg-tm", "middle", 11)),
      "Thompson's construction: concatenation joins two machines with an epsilon edge, union adds a new start and accept state around two machines, and star adds an epsilon loop back and an epsilon skip around one machine", { w: 480, h: 218 });
  })();
  // Backtracking versus NFA simulation for (a+)+b on a^n.
  const backtrackChart = (() => {
    const c = chart({ x: [0, 32], y: [0, 10], pad: { l: 56, r: 16, t: 30, b: 44 } });
    return c.wrap(c.axes({ xlabel: "n = number of a's in the input (no b)", ylabel: "steps (log₁₀)", origin: false, xticks: [[0], [10], [20], [30]], yticks: [[2, "100"], [5, "10⁵"], [8, "10⁸"]] }) +
      c.curve((n) => Math.max(0, (n - 1) * Math.log10(2)), "fg-b", { from: 1, to: 32 }) +
      c.curve((n) => Math.log10(5 * Math.max(n, 1)), "fg-a", { from: 1, to: 32 }) +
      c.text(14, 7.6, "backtracking: 2ⁿ⁻¹ attempts", label("fg-tb", "end", 11)) + c.text(30, 1.5, "NFA simulation: about 5n steps", label("fg-ta", "end", 11)) +
      c.point(30, 29 * Math.log10(2), "fg-dot", 4) + c.text(29.6, 9.6, "n = 30: 5×10⁸", label("fg-tb", "end", 10)),
      "A chart on a logarithmic scale of the steps needed to match the pattern (a+)+b against n letters a: backtracking grows as two to the n minus one, reaching about five hundred million at thirty letters, while NFA simulation grows linearly, about one hundred fifty steps");
  })();
  FIGURES["regular-expressions-thompson-construction-matching"] = [
    { section: "Key ideas", caption: "Thompson's construction builds an NFA for any regex from three small patterns.", svg: thompson },
    { section: "Worked examples", caption: "Each extra a doubles a backtracking matcher's time; an NFA simulation stays linear.", svg: backtrackChart },
  ];

  // Two parse trees of id + id * id under the ambiguous grammar.
  const parseTrees = (() => {
    const node = (x, y, txt, cls = "fg-fill-a") => circle(x, y, 14, cls) + text(x, y + 4, txt, label("fg-ta", "middle", 11));
    return FG.svg(
      text(120, 14, "tree 1:  id + (id * id) = 14", label("fg-tb", "middle", 12)) + text(360, 14, "tree 2:  (id + id) * id = 20", label("fg-tb", "middle", 12)) +
      line(120, 40, 70, 80, "fg-ink") + line(120, 40, 120, 80, "fg-ink") + line(120, 40, 170, 80, "fg-ink") + line(170, 94, 140, 128, "fg-ink") + line(170, 94, 170, 128, "fg-ink") + line(170, 94, 200, 128, "fg-ink") +
      node(120, 34, "E") + node(70, 90, "E") + node(120, 90, "+", "fg-fill-b") + node(170, 90, "E") + node(140, 140, "E") + node(170, 140, "*", "fg-fill-b") + node(200, 140, "E") + text(70, 116, "id", label("fg-t", "middle", 11)) + text(140, 166, "id", label("fg-t", "middle", 11)) + text(200, 166, "id", label("fg-t", "middle", 11)) +
      line(360, 40, 310, 80, "fg-ink") + line(360, 40, 360, 80, "fg-ink") + line(360, 40, 410, 80, "fg-ink") + line(310, 94, 280, 128, "fg-ink") + line(310, 94, 310, 128, "fg-ink") + line(310, 94, 340, 128, "fg-ink") +
      node(360, 34, "E") + node(310, 90, "E") + node(360, 90, "*", "fg-fill-b") + node(410, 90, "E") + node(280, 140, "E") + node(310, 140, "+", "fg-fill-b") + node(340, 140, "E") + text(410, 116, "id", label("fg-t", "middle", 11)) + text(280, 166, "id", label("fg-t", "middle", 11)) + text(340, 166, "id", label("fg-t", "middle", 11)) +
      text(240, 200, "E → E + E | E * E | id  is ambiguous: two trees, two values for 2 + 3 * 4", label("fg-tm", "middle", 11)) + text(240, 218, "the layered grammar E → E+T | T, T → T*F | F, F → id has only the left tree", label("fg-ta", "middle", 11)),
      "Two different parse trees for id plus id times id under an ambiguous grammar: one groups the multiplication first and evaluates to fourteen, the other groups the addition first and evaluates to twenty", { w: 480, h: 232 });
  })();
  // The CYK table for aabb.
  const cykTable = (() => {
    const w = "aabb";
    const cells = { "0,0": "A", "1,1": "A", "2,2": "B", "3,3": "B", "1,2": "S", "1,3": "C", "0,3": "S" };
    let inner = text(240, 16, "CYK table for  a a b b   (S → AB | AC,  C → SB,  A → a,  B → b)", label("fg-ta", "middle", 12));
    for (let length = 1; length <= 4; length++) {
      for (let i = 0; i + length <= 4; i++) {
        const j = i + length - 1;
        const x = 80 + (i + (length - 1) / 2) * 76 - 32;
        const y = 168 - (length - 1) * 38;
        const value = cells[`${i},${j}`] || "";
        inner += rect(x, y, 64, 32, value ? (value === "S" && length === 4 ? "fg-fill-c" : "fg-fill-a") : "fg-box", 4) + text(x + 32, y + 21, value || "∅", label(value ? "fg-ta" : "fg-tm", "middle", 13));
      }
    }
    w.split("").forEach((ch, i) => { inner += text(80 + i * 76, 216, ch, label("fg-tb", "middle", 14)); });
    inner += text(440, 100, "S in the top cell:", label("fg-tc", "end", 11)) + text(440, 116, "aabb is accepted", label("fg-tc", "end", 11));
    return FG.svg(inner, "The CYK dynamic programming table for the string aabb: single letters give A, A, B, B; ab gives S; abb gives C; the whole string gives S, so it is accepted", { w: 480, h: 230 });
  })();
  FIGURES["context-free-grammars-parsing-cyk-pushdown"] = [
    { section: "Key ideas", caption: "An ambiguous grammar gives one string two meanings; layering the grammar removes the ambiguity.", svg: parseTrees },
    { section: "Worked examples", caption: "CYK fills a triangle bottom-up: S in the top cell means the whole string is generated.", svg: cykTable },
  ];

  // A Turing machine: tape, head and finite control, with the increment machine's transitions.
  const machineDiagram = (() => {
    const cells = ["1", "0", "1", "1", "⊔"];
    let inner = text(20, 16, "tape (unbounded in both directions)", label("fg-tb", "start", 12));
    cells.forEach((v, i) => { inner += rect(40 + i * 44, 26, 42, 34, i === 0 ? "fg-fill-b" : "fg-fill-a", 3) + text(61 + i * 44, 49, v, label("fg-ta", "middle", 15)); });
    inner += text(18, 49, "…", label("fg-tm", "middle", 14)) + text(268, 49, "…", label("fg-tm", "middle", 14));
    inner += arrow(61, 100, 61, 64, "fg-ink") + rect(26, 100, 70, 30, "fg-fill-d", 6) + text(61, 120, "state R", label("fg-ta", "middle", 12)) + text(61, 146, "head and finite control", label("fg-tm", "middle", 10));
    inner += text(300, 40, "increment machine", label("fg-tb", "start", 12));
    ["R, 0/1 → same, move right, stay R", "R, blank → blank, move left, go to C", "C, 1 → write 0, move left, stay C", "C, 0 or blank → write 1, halt"].forEach((s, i) => { inner += text(300, 64 + i * 22, s, label("fg-t", "start", 10)); });
    inner += text(300, 160, "on 1011: 8 steps, result 1100", label("fg-ta", "start", 12));
    return FG.svg(inner, "A Turing machine with a tape holding 1011 and a blank, a head over the first cell in state R, and the four transitions of a machine that adds one to a binary number", { w: 480, h: 176 });
  })();
  // The step-by-step trace of the increment machine on 1011.
  const incrementTrace = (() => {
    const rows = [["1011⊔", 0, "R"], ["1011⊔", 1, "R"], ["1011⊔", 2, "R"], ["1011⊔", 3, "R"], ["1011⊔", 4, "R"], ["1011⊔", 3, "C"], ["1010⊔", 2, "C"], ["1000⊔", 1, "C"], ["1100⊔", 1, "halt"]];
    let inner = text(20, 16, "trace on 1011 (orange = head)", label("fg-ta", "start", 12)) + text(250, 16, "state", label("fg-tb", "middle", 11));
    rows.forEach(([tape, pos, st], i) => {
      const y = 26 + i * 20;
      inner += text(20, y + 14, `step ${i}`, label("fg-tm", "start", 10));
      tape.split("").forEach((ch, k) => { inner += rect(80 + k * 30, y, 28, 18, k === pos ? "fg-fill-b" : "fg-fill-a", 3) + text(94 + k * 30, y + 13, ch, label("fg-ta", "middle", 12)); });
      inner += text(250, y + 14, st, label(st === "halt" ? "fg-tc" : "fg-t", "middle", 11));
    });
    inner += text(340, 74, "reads right to the blank,", label("fg-t", "start", 11)) + text(340, 90, "then turns each trailing", label("fg-t", "start", 11)) + text(340, 106, "1 into 0 until a 0 (or", label("fg-t", "start", 11)) + text(340, 122, "blank) becomes 1", label("fg-t", "start", 11));
    return FG.svg(inner, "The nine configurations of the increment machine on 1011: the head scans right to the blank, turns around, changes the trailing ones to zeros and the zero to one, reaching 1100 after eight steps", { w: 480, h: 212 });
  })();
  FIGURES["turing-machines-church-turing-thesis-universal"] = [
    { section: "Key ideas", caption: "A tape, a head and a finite control are all a Turing machine needs.", svg: machineDiagram },
    { section: "Worked examples", caption: "Adding 1 to 1011: scan to the end, then carry back to the left.", svg: incrementTrace },
  ];

  // Diagonalization: a table of languages over strings, with the flipped diagonal.
  const diagonal = (() => {
    const matrix = [[1, 0, 1, 0], [0, 0, 1, 1], [1, 1, 1, 0], [0, 1, 0, 0]];
    let inner = text(20, 16, "row i = what program i does on input j  (1 = halts)", label("fg-ta", "start", 12));
    for (let j = 0; j < 4; j++) inner += text(122 + j * 46, 40, "input " + (j + 1), label("fg-tm", "middle", 9));
    matrix.forEach((row, i) => {
      inner += text(20, 66 + i * 34, "program " + (i + 1), label("fg-t", "start", 11));
      row.forEach((v, j) => { inner += rect(100 + j * 46, 48 + i * 34, 44, 30, i === j ? "fg-fill-b" : "fg-fill-a", 4) + text(122 + j * 46, 68 + i * 34, String(v), label("fg-ta", "middle", 14)); });
    });
    inner += text(20, 204, "diagonal D", label("fg-tb", "start", 11));
    matrix.forEach((row, i) => { inner += rect(100 + i * 46, 186, 44, 30, "fg-fill-c", 4) + text(122 + i * 46, 206, String(1 - row[i]), label("fg-ta", "middle", 14)); });
    inner += text(300, 70, "D flips the diagonal entry", label("fg-tb", "start", 11)) + text(300, 88, "in every column, so it", label("fg-t", "start", 11)) + text(300, 104, "differs from program j on", label("fg-t", "start", 11)) + text(300, 120, "input j: D is in no row.", label("fg-t", "start", 11)) + text(300, 150, "If a halting decider existed,", label("fg-t", "start", 11)) + text(300, 166, "D would be a program, a", label("fg-t", "start", 11)) + text(300, 182, "contradiction.", label("fg-tb", "start", 11));
    return FG.svg(inner, "A four by four table of whether each of four programs halts on each of four inputs, with a new diagonal row that flips the diagonal entries and so differs from every row", { w: 480, h: 228 });
  })();
  // The halting-problem construction: H decides, D does the opposite, D(D) contradicts.
  const haltingProof = (() => {
    const box = (x, y, w, h, title, lines, cls) => rect(x, y, w, h, cls, 8) + text(x + w / 2, y + 20, title, label("fg-ta", "middle", 12)) + lines.map((s, i) => text(x + w / 2, y + 40 + i * 16, s, label("fg-t", "middle", 11))).join("");
    return FG.svg(
      box(20, 20, 130, 66, "H(P, x)", ["decides: does P halt", "on input x?"], "fg-fill-a") +
      arrow(152, 53, 178, 53, "fg-ink") +
      box(180, 20, 160, 66, "D(P) = do the opposite", ["if H(P, P) then loop forever", "else halt"], "fg-fill-b") +
      arrow(260, 88, 260, 112, "fg-ink") +
      box(160, 114, 200, 52, "run D on itself: D(D)", ["halts  ⇔  H says it halts  ⇔  D loops"], "fg-fill-c") +
      text(240, 190, "D(D) halts exactly when it does not halt: impossible", label("fg-tb", "middle", 12)) +
      text(240, 210, "so no decider H can exist", label("fg-tb", "middle", 12)),
      "The halting problem proof: suppose a decider H exists; build D that loops if H says a program halts on itself and halts otherwise; running D on itself gives a contradiction, so H cannot exist", { w: 480, h: 224 });
  })();
  FIGURES["decidability-halting-problem-reductions-rice"] = [
    { section: "Key ideas", caption: "Diagonalization: a row that differs from every row on the diagonal cannot be in the table.", svg: diagonal },
    { section: "Worked examples", caption: "The halting problem proof in one picture: D does the opposite of what H predicts about D.", svg: haltingProof },
  ];
})();
