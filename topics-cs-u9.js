// Built-in topics (Computer Science, undergraduate, batch 9: software engineering): version control,
// testing and debugging, design patterns.
(() => {
  const { text, line, arrow, rect, circle, poly } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const block = (language, ...lines) => "```" + language + "\n" + lines.join("\n") + "\n```";
  const python = (...lines) => block("python", ...lines);
  const bash = (...lines) => block("bash", ...lines);
  const plain = (...lines) => block("text", ...lines);

  TOPICS.push(
    {
      id: "version-control-git-commits-branches-merging",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "Version Control: Git Commits, Branches and Merging",
      keywords: ["version control with git", "git commit graph and branches", "three way merge and merge conflicts", "git rebase versus merge", "git object model blob tree commit", "content addressable storage and sha hashes", "git bisect binary search for a bug", "staging area index and working tree", "git fetch pull and push", "pull request and code review workflow", "what is git", "what is version control", "how does git work", "what is a git branch", "what is a merge conflict", "what is git rebase", "what is a pull request"],
      intro: [
        "**Version control** records the history of a project's files so that changes can be reviewed, undone, compared and combined. Without it, teams copy folders named `final_v2_REAL` and overwrite each other's work. With it, every change is a recorded step, many people can work in parallel on **branches**, and any past state can be recovered.",
        "**Git**, the dominant system, is **distributed**: every developer has a complete copy of the repository and its history, so most operations are local and fast, and any copy can act as a backup. Its design is simple and elegant: a repository is a **graph of snapshots** stored by the hashes of their contents.",
        "Learning Git well means understanding this model, not memorizing commands. Once you see that a commit is a snapshot with parent links, and a branch is just a movable label, operations like merge, rebase, reset and bisect stop being mysterious.",
      ],
      key: [
        "**Objects:** a **blob** stores a file's contents; a **tree** lists the files and subdirectories of a directory (names to blob or tree hashes); a **commit** points to one tree (the snapshot), to its **parent** commit(s), and holds the author and message. Each object is named by the **SHA-1 hash** of its content.",
        "**Commit graph:** commits form a directed acyclic graph (DAG). A **branch** is a name that points to a commit and moves forward when you commit; **`HEAD`** says which branch (or commit) is checked out.",
        "**Three areas:** the **working tree** (your files), the **index** or **staging area** (what the next commit will contain, built with `git add`) and the **repository** (committed history).",
        "**Merge:** combines two lines of history. If one branch simply contains the other, a **fast-forward** just moves the label. Otherwise Git performs a **three-way merge** from the **merge base** (the most recent common ancestor) and creates a **merge commit** with two parents. If both sides changed the same lines, a **conflict** must be resolved by hand.",
        "**Rebase:** replays your commits on top of another branch, creating **new** commits with new hashes and a linear history. Never rebase commits that others already have.",
        "**Remotes:** `git fetch` downloads new commits, `git pull` fetches and merges (or rebases), `git push` uploads; a push that is not a fast-forward of the remote branch is rejected.",
        "**`git bisect`:** binary-searches the history to find the commit that introduced a bug.",
      ],
      theory: [
        "**Snapshots, not diffs.** Conceptually each commit stores the complete state of the tree; differences are computed on demand. Storage stays small because unchanged files share the same blob (same content, same hash), and Git later compresses similar objects into **packfiles** using delta encoding.",
        "**Content addressing gives integrity.** An object's name is a hash of its content, and a commit contains the hash of its parent. Changing any old file or commit changes its hash, and therefore the hash of every later commit: the history is a **Merkle DAG**, so tampering with the past is detectable. This is also why rewriting history (rebase, amend) produces new commits rather than editing old ones.",
        "**Merging is three-way for a reason.** Comparing only the two branch tips cannot tell whether a difference comes from one side's change or from the other's. Using the common ancestor as a reference, Git sees what each side **changed** relative to it: a change made by only one side is taken automatically; a change made by both in the same place is a conflict.",
        "**Workflows.** Teams agree on conventions: **feature branches** and **pull requests** (propose changes, discuss, review, then merge), **trunk-based development** (small changes merged to the main branch frequently, protected by automated tests), and **continuous integration** that builds and tests every push. Good commits are small, focused and have clear messages explaining **why**.",
      ],
      proofs: [
        "**A Git object hash.** The blob for the file content `hello` followed by a newline ($6$ bytes) is named by the SHA-1 of the header `blob 6` and a zero byte followed by the content: `ce013625030ba8dba906f756967f9e9ca394464a`. The empty file always has the hash `e69de29bb2d1d6434b8b29ae775ad8c2e48c5391`, in every repository in the world. Two files with identical content therefore share one object.\n" + bash("echo 'hello' | git hash-object --stdin", "# ce013625030ba8dba906f756967f9e9ca394464a"),
        "**Collisions are astronomically unlikely.** SHA-1 produces $160$ bits. By the birthday bound, the probability that any two of $n$ random objects collide is about $\\frac{n^2}{2\\cdot2^{160}}$. For a repository with $10^6$ objects that is $\\frac{10^{12}}{2^{161}}\\approx3.4\\times10^{-37}$: far smaller than the chance of a hardware error. (Deliberate collisions of plain SHA-1 were demonstrated in $2017$; Git uses hardened SHA-1 detection and is moving to SHA-256.)",
        "**A three-way merge.** The base file has lines $A,B,C$. The branch `ours` changes $B$ to $B_1$; the branch `theirs` changes $C$ to $C_1$. Relative to the base, ours changed only line $2$ and theirs only line $3$, so Git combines them: $A,B_1,C_1$, with no conflict. If **both** changed line $2$ (to $B_1$ and $B_2$), Git cannot choose and writes conflict markers:\n" + plain("<<<<<<< HEAD", "B1", "=======", "B2", ">>>>>>> feature") + "A person edits the file to the intended result, then `git add` and `git commit` complete the merge.",
        "**Merge versus rebase.** Suppose `main` has commits $M_1,M_2$ since the branch point and `feature` has $F_1,F_2$. **Merge** creates one merge commit $M$ with parents $M_2$ and $F_2$: the history shows the true parallel development ($5$ commits in all). **Rebase** replays $F_1,F_2$ onto $M_2$, creating new commits $F_1',F_2'$ with different hashes: a straight line of $4$ commits. The tree at the end is the same (if there are no conflicts), but rebase rewrites the feature commits, so it is safe only for commits not yet shared.\n" + bash("git switch feature", "git rebase main        # replay feature's commits on top of main", "git switch main", "git merge feature       # now a fast-forward"),
        "**Bisect finds a bug in $O(\\log n)$ tests.** Suppose the code worked at version $v_0$ and is broken at version $v_{1000}$, $1000$ commits later. Testing the middle commit halves the range each time, so $\\lceil\\log_21000\\rceil=10$ tests find the first bad commit, instead of up to $1000$ by checking one at a time. With an automated test, `git bisect run ./test.sh` does it unattended.\n" + bash("git bisect start", "git bisect bad HEAD", "git bisect good v1.0", "git bisect run ./test.sh"),
        "**How a diff is computed.** A diff shows the smallest set of line insertions and deletions turning one file into another, which is equivalent to finding the **longest common subsequence** (LCS) of the lines. For $ABCABBA$ and $CBABAC$ the LCS has length $4$, so the edit script has $7+6-2\\times4=5$ changes. Dynamic programming computes the LCS in $O(mn)$; Git's default **Myers algorithm** runs in $O(ND)$ where $D$ is the number of differences, which is fast when files are similar.",
        "**Undoing safely.** `git revert <commit>` creates a **new** commit that undoes an old one, leaving history intact, which is safe on shared branches. `git reset --hard <commit>` moves the branch pointer back and discards later commits from the branch (they remain reachable through the **reflog** for a while). Because a branch is only a pointer, \"lost\" commits can usually be recovered with `git reflog`, until garbage collection removes unreachable objects.",
      ],
      example: [
        "**A feature workflow.** `git switch -c login-form`, edit, `git add -p`, `git commit -m \"Add login form validation\"`, `git push -u origin login-form`, open a pull request; after review and passing tests it is merged into `main`.",
        "**Finding a regression.** A performance test passed at release $2.0$ and fails now, $300$ commits later. `git bisect` identifies the culprit in $\\lceil\\log_2300\\rceil=9$ steps, and the commit message points to the change and its author.",
        "**`.gitignore`.** Listing `node_modules/`, build output and secrets files keeps generated or private files out of the repository (secrets, once committed, remain in history even if deleted later).",
      ],
      mistakes: [
        "Rebasing or force-pushing commits that other people have already pulled, which rewrites shared history and causes confusing conflicts.",
        "Committing secrets (passwords, keys), large binaries or generated files. Secrets stay in history and must be revoked, not just deleted.",
        "Making huge commits with vague messages (\"fix stuff\"), which make review, bisecting and reverting hard.",
        "Resolving a conflict by choosing one side blindly without understanding both changes.",
        "Confusing `git pull` with `git fetch`: pull also changes your branch.",
        "Treating a branch as a copy of the files. It is only a pointer into the shared graph of commits.",
      ],
      formulas: [
        "object id $=\\text{SHA-1}(\\text{type}\\ \\text{size}\\ \\backslash0\\ \\text{content})$; $160$ bits",
        "collision probability $\\approx\\frac{n^2}{2^{161}}$ for $n$ objects",
        "bisect over $n$ commits: $\\lceil\\log_2n\\rceil$ tests",
        "merge commit: two parents; rebase: new commits with new hashes",
        "diff size $=m+n-2\\cdot\\text{LCS}$ lines (insertions plus deletions)",
      ],
      deep: {
        intro: [
          "**Packfiles and delta compression.** Git packs many objects into one file, storing most as **deltas** against similar objects chosen by heuristics (not just the previous version). This makes the repository of a project with $10^5$ commits only slightly larger than its latest snapshot. `git gc` repacks and removes unreachable objects.",
          "**Merge strategies and rerere.** The default `ort` strategy handles renames and complicated histories; for criss-cross merges (several merge bases) it merges the bases recursively first. `git rerere` records how you resolved a conflict and re-applies the same resolution when it appears again, which helps long-running rebases.",
          "**Monorepos and large scale.** Companies with billions of lines use a single repository for everything. Plain Git struggles at that scale, so they use **partial clones**, **sparse checkouts** and file-system virtualization so that a developer sees and downloads only the parts needed.",
        ],
        key: [
          "**Delta packfiles:** objects stored as differences from similar objects.",
          "**rerere:** remember and reuse conflict resolutions.",
          "**Sparse checkout:** work with a subset of a huge repository.",
        ],
        example: [
          "**Pack size.** A text file edited in $1000$ commits might occupy a few hundred kilobytes as deltas, versus hundreds of megabytes if each snapshot were stored whole.",
          "**Recording a resolution.** After resolving the same conflict repeatedly while rebasing a long branch, `rerere` applies the previous resolution automatically.",
          "**Sparse checkout.** A developer working on one service in a $50$ GB monorepo checks out only that directory's few hundred megabytes.",
        ],
        mistakes: [
          "Assuming delta compression stores diffs between consecutive versions only; Git chooses the best base among many objects.",
          "Using a monorepo without tooling, so that clones and operations become unusably slow.",
          "Leaving `rerere` resolutions that were wrong to be reapplied silently.",
        ],
        formulas: [
          "packfile: objects stored as deltas against similar objects",
          "merge of several bases: merge the bases first, then the branches",
          "sparse checkout: materialize only chosen paths",
        ],
      },
      quiz: [
        mc("Basics", "In Git, a branch is", "a movable pointer to a commit", ["a copy of all files", "a separate repository", "a type of merge"], "It advances when you commit."),
        mc("Basics", "A commit stores", "a snapshot (tree) with parent links, author and message", ["only the changed lines", "a branch name", "the remote address"], "Differences are computed on demand."),
        mc("Key ideas", "A three-way merge uses", "the common ancestor of the two branches", ["only the latest commit", "the oldest commit", "no reference"], "The merge base shows who changed what."),
        mc("Key ideas", "Rebase differs from merge in that it", "replays commits as new commits with new hashes", ["deletes the branch", "never changes history", "creates a merge commit"], "A linear history results."),
        mc("Worked examples", "Base lines $A,B,C$; ours changes $B$ to $B_1$, theirs changes $C$ to $C_1$. The merge result is", "$A,B_1,C_1$ with no conflict", ["a conflict", "$A,B,C$", "$A,B_1,C$ only"], "Each change touches a different line."),
        mc("Worked examples", "`git bisect` over $1000$ commits needs at most about", "$10$ tests", ["$1000$ tests", "$500$ tests", "$1$ test"], "$\\lceil\\log_21000\\rceil$."),
        mc("Worked examples", "The diff between $ABCABBA$ and $CBABAC$ (LCS length $4$) has", "$5$ changes", ["$4$ changes", "$13$ changes", "$0$ changes"], "$7+6-8$.", true),
        mc("Theory and proofs", "Changing an old commit changes the hashes of all later commits because", "each commit contains its parent's hash", ["Git is slow", "files are encrypted", "branches are copied"], "A Merkle DAG."),
        mc("Theory and proofs", "The chance of an accidental SHA-1 collision among $10^6$ objects is about", "$10^{-37}$", ["$10^{-3}$", "$0.5$", "$10^{-12}$"], "$n^2/2^{161}$."),
        mc("Theory and proofs", "A push to a remote branch is rejected when", "it is not a fast-forward of the remote branch", ["the branch is empty", "the files are large", "the commit message is short"], "Fetch and integrate first.", true),
        mc("Common mistakes", "Force-pushing rebased commits that others already pulled", "rewrites shared history and causes conflicts for them", ["is always safe", "speeds up their clones", "deletes the remote"], "Only rebase unshared commits."),
        mc("Common mistakes", "A password committed by mistake and then deleted in a later commit", "remains in the history and must be revoked", ["is gone for good", "is encrypted", "cannot be fetched"], "Old commits still contain it."),
        mc("Common mistakes", "`git pull` differs from `git fetch` because it", "also merges (or rebases) into your current branch", ["only downloads", "deletes local files", "creates a branch"], "Fetch changes only remote-tracking branches.", true),
        mc("Quick reference", "`git revert <commit>`", "creates a new commit that undoes the old one", ["deletes the old commit", "rewrites history", "merges two branches"], "Safe on shared branches."),
        mc("Quick reference", "The staging area (index) holds", "what the next commit will contain", ["the remote history", "the working files only", "deleted commits"], "Filled by `git add`."),
      ],
    },
    {
      id: "software-testing-coverage-debugging-tdd",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "Software Testing and Debugging: Coverage, Test Design and TDD",
      keywords: ["software testing strategies", "unit integration and system tests", "test coverage statement and branch", "boundary value analysis and equivalence partitioning", "test driven development", "mutation testing", "property based testing", "regression tests and flaky tests", "delta debugging and fault localization", "test pyramid and continuous integration", "what is unit testing", "what is test driven development", "what is code coverage", "what is a flaky test", "what is mutation testing", "how to test software"],
      intro: [
        "**Testing** is running a program on chosen inputs to see whether it behaves as intended. As Dijkstra observed, testing can show the **presence** of bugs, never their absence: no finite set of tests covers all inputs. So the practical goals are to find as many serious bugs as possible, cheaply and early, and to build **confidence** and a **safety net** so that code can be changed without fear of breaking it.",
        "Tests are written at several levels: **unit tests** check one function or class in isolation; **integration tests** check that components work together (for example the code and a database); **system** or **end-to-end** tests exercise the whole application as a user would; **acceptance tests** check against the requirements. Fast, numerous unit tests with fewer slow end-to-end tests form the **test pyramid**.",
        "**Debugging** is the complementary skill: when a test fails or a user reports a failure, locate the **fault**, understand its cause and fix it without breaking anything else. Good testing makes debugging easier, because a small failing test already isolates much of the problem.",
      ],
      key: [
        "**Unit test:** a small automated check of one behavior, with a known input and expected output, run in milliseconds. A **test suite** runs them all after every change.",
        "**Coverage:** the fraction of the code exercised by tests. **Statement coverage** counts lines executed; **branch coverage** counts how many outcomes of each decision (true and false) were taken. High coverage does not prove correctness but low coverage reveals untested code.",
        "**Test design:** **equivalence partitioning** divides the inputs into classes that should behave alike and tests one from each; **boundary value analysis** tests at and next to the edges of each class, where bugs concentrate.",
        "**Test-driven development (TDD):** write a failing test first (red), write the least code to pass it (green), then clean up the code (refactor), and repeat.",
        "**Test doubles:** **stubs** and **mocks** replace slow or unreliable dependencies (network, clock, database) so that a unit can be tested in isolation.",
        "**Regression tests:** when a bug is fixed, add a test that fails without the fix, so the bug cannot return unnoticed.",
        "**Debugging method:** reproduce the failure, form a hypothesis, test it (logging, breakpoints, assertions), narrow the search by bisection, fix the cause, and confirm with a test.",
      ],
      theory: [
        "**The oracle problem.** A test needs a way to know the correct answer. For simple functions the expected output is easy; for complex ones (a compiler, a search engine, a simulation) it is not. Techniques include comparing with a trusted implementation, checking **properties** that must always hold (a sorted list is a permutation of the input and is in order) and **metamorphic testing** (changing the input in a known way must change the output in a predictable way).",
        "**Property-based testing.** Instead of hand-picked examples, state a property and let a tool generate hundreds of random inputs to try to falsify it, **shrinking** any failing input to a minimal example. It finds corner cases that humans do not think of.",
        "**Measuring test quality.** Coverage measures what is executed, not what is **checked**. **Mutation testing** deliberately introduces small bugs (changing `<` to `<=`, deleting a statement) into the code and checks whether the tests fail; a **mutant that survives** reveals a weak test. The **mutation score** is the fraction of mutants killed.",
        "**Flaky tests and cost.** A test that sometimes passes and sometimes fails for no code reason (timing, ordering, shared state, the network) destroys trust in the suite. Tests must be **deterministic** and independent. Because failures found later are generally more expensive to fix, teams run fast tests on every commit (**continuous integration**) and slower ones less often.",
      ],
      proofs: [
        "**Unit tests with pytest.**\n" + python("# discount.py", "def discount(price, is_member):", "    total = price", "    if is_member:", "        total = price * 0.9", "    return total", "", "# test_discount.py", "from discount import discount", "", "def test_member_gets_ten_percent_off():", "    assert discount(100, True) == 90", "", "def test_non_member_pays_full_price():", "    assert discount(100, False) == 100") + "Running `pytest` finds and runs every function whose name starts with `test`; each uses `assert` for the check. Names that state the behavior make failures self-explanatory.",
        "**Statement versus branch coverage.** For `discount`, the single test `discount(100, True)` executes **every statement** (assignment, `if`, assignment, return): $100\\%$ statement coverage. But the decision `if is_member` was only ever true, so only $1$ of $2$ outcomes was taken: $50\\%$ branch coverage. A bug in the false path (for example a typo in the default total) would go undetected. Adding the second test brings branch coverage to $100\\%$.",
        "**Boundary value analysis.** A function classifies ages: child $0$-$12$, teen $13$-$19$, adult $20$-$64$, senior $65$ and over, and rejects negative ages. Equivalence partitioning gives $5$ classes (including invalid). Bugs cluster at the edges (off-by-one errors with `<` versus `<=`), so test at and around each boundary: $-1,0,12,13,19,20,64,65$: $8$ tests that catch almost any misplaced boundary, versus $5$ from one sample per class alone.",
        "**Why you cannot test everything.** A function taking two $32$-bit integers has $2^{64}\\approx1.8\\times10^{19}$ input pairs. At $10^9$ tests per second, exhaustive testing takes $\\frac{1.8\\times10^{19}}{10^9}=1.8\\times10^{10}$ seconds, about $585$ years. Test design must choose inputs wisely (partitions, boundaries, properties).",
        "**How many random tests find a bug?** If each independent random test triggers a particular bug with probability $p=0.1$, the chance that $n$ tests all miss it is $0.9^n$. To find it with $95\\%$ probability we need $0.9^n\\leq0.05$, that is $n\\geq\\frac{\\ln0.05}{\\ln0.9}=28.4$, so $29$ tests. For a bug that triggers with probability $p=0.001$ it takes about $3000$ random tests, which is why rare bugs hide.",
        "**Pairwise (combinatorial) testing.** A configuration has $3$ settings with $3$ values each: $3^3=27$ combinations. Many bugs are triggered by the interaction of just **two** settings, and $9$ well-chosen test cases (an orthogonal array) cover **every pair** of values of every two settings. For $10$ settings with $3$ values each, $3^{10}=59{,}049$ combinations are reduced to about $15$ to $20$ pairwise tests.",
        "**Property-based test.** In Python with the `hypothesis` library:\n" + python("from hypothesis import given, strategies as st", "", "@given(st.lists(st.integers()))", "def test_sort_properties(xs):", "    ys = sorted(xs)", "    assert len(ys) == len(xs)                         # same size", "    assert all(a <= b for a, b in zip(ys, ys[1:]))    # in order", "    assert sorted(ys) == ys                           # idempotent") + "The tool tries hundreds of random lists, including empty lists and lists with duplicates, and if a property fails it shrinks the counterexample to a minimal one such as `[0, 0]`.",
        "**Delta debugging.** Given a failing input of $n$ elements and a test that can tell pass from fail, the **ddmin** algorithm repeatedly removes chunks of the input and keeps the reduced input if it still fails, converging on a minimal failing input. When failing behavior is caused by a single element, it needs about $\\log_2n$ steps by halving, as in `git bisect`; a $1000$-line failing file shrinks to the few lines that matter in roughly $10$ to $50$ runs. Minimal reproductions make the cause obvious.",
      ],
      example: [
        "**TDD in one cycle.** Red: write `test_empty_cart_total_is_zero`, which fails because `total` does not exist yet. Green: write `def total(items): return 0`. Next test: `total([5, 7]) == 12` fails; write `return sum(items)`. Refactor: rename variables. Each step is tiny and always backed by a passing test.",
        "**A mock for the clock.** A function that sends a reminder if a task is overdue depends on the current time. A test passes a fake clock returning a fixed time, so the result is deterministic instead of depending on when the test runs.",
        "**A regression test.** A crash on an empty list is fixed by checking for emptiness; the developer adds `test_average_of_empty_list_raises_clear_error`, which would have failed before the fix.",
      ],
      mistakes: [
        "Treating a high coverage number as proof of quality: tests may execute code without asserting anything.",
        "Testing implementation details instead of behavior, so tests break on every refactoring.",
        "Writing tests that depend on each other's order or on shared state, which makes them flaky.",
        "Testing only the happy path and ignoring errors, empty inputs and boundaries.",
        "Mocking so much that the test checks the mocks, not the real behavior.",
        "Fixing a bug without adding a test, so it returns later.",
      ],
      formulas: [
        "branch coverage $=\\frac{\\text{decision outcomes taken}}{\\text{total outcomes}}$",
        "boundary tests: at and next to each edge ($12,13$; $19,20$; $64,65$)",
        "probability a random test misses a bug: $(1-p)^n$; tests needed for confidence $c$: $\\frac{\\ln(1-c)}{\\ln(1-p)}$",
        "pairwise testing: $3$ settings with $3$ values: $9$ tests instead of $27$",
        "mutation score $=\\frac{\\text{mutants killed}}{\\text{mutants generated}}$",
      ],
      deep: {
        intro: [
          "**Fuzzing.** A **fuzzer** feeds a program huge numbers of automatically generated or mutated inputs to trigger crashes. **Coverage-guided** fuzzers (AFL, libFuzzer) keep inputs that reach new code paths, quickly exploring deep behavior; they have found thousands of security bugs in widely used software.",
          "**Formal verification and static analysis.** Tests sample behaviors; **proofs** cover all of them. Tools such as model checkers, SMT-based verifiers and proof assistants (Coq, Isabelle) prove properties of critical code (a verified C compiler, a verified operating-system kernel), at a high cost in effort. **Static analyzers** find classes of bugs (null dereferences, resource leaks) without running the code, with some false alarms.",
          "**Testing in production.** Large systems use **canary releases** (send a small fraction of traffic to a new version), **feature flags**, **A/B tests** and **chaos engineering** (deliberately killing servers to check that the system recovers). Monitoring and tracing complement tests by showing real behavior.",
        ],
        key: [
          "**Coverage-guided fuzzing:** keep inputs that reach new code.",
          "**Verification:** proofs cover all inputs; testing samples some.",
          "**Canary release:** expose a new version to a small share of traffic first.",
        ],
        example: [
          "**Fuzzing speed.** A fuzzer running $10^4$ executions per second tries $8.6\\times10^8$ inputs per day, guided toward unexplored branches.",
          "**Canary.** A release goes to $1\\%$ of users; if the error rate rises above a threshold it is rolled back automatically, limiting the damage of a bug that tests missed.",
          "**Chaos engineering.** Randomly terminating one server in a cluster of $100$ every hour tests that failover really works.",
        ],
        mistakes: [
          "Believing fuzzing replaces unit tests; it finds crashes, not wrong answers, unless properties are checked.",
          "Treating verified code as bug-free; the specification itself may be wrong or incomplete.",
          "Running chaos experiments without the ability to stop them safely.",
        ],
        formulas: [
          "fuzzing throughput $\\times$ time $=$ inputs tried",
          "canary: small traffic share, automatic rollback on error rate",
          "verified code is correct with respect to its specification only",
        ],
      },
      quiz: [
        mc("Basics", "Testing can show", "the presence of bugs, not their absence", ["that there are no bugs", "that code is optimal", "that code is secure"], "Dijkstra's remark."),
        mc("Basics", "A unit test checks", "one small piece of behavior in isolation", ["the whole system", "the network", "the user interface only"], "Fast and focused."),
        mc("Key ideas", "Branch coverage counts", "the outcomes of decisions that were taken", ["only lines executed", "the number of tests", "the size of the code"], "Both true and false outcomes."),
        mc("Key ideas", "In test-driven development you first", "write a failing test", ["write the code", "write the documentation", "deploy"], "Red, green, refactor."),
        mc("Worked examples", "One test `discount(100, True)` on `discount` gives", "$100\\%$ statement coverage but $50\\%$ branch coverage", ["$50\\%$ statement coverage", "$100\\%$ branch coverage", "$0\\%$ coverage"], "The false branch was never taken."),
        mc("Worked examples", "For age classes $0$-$12$, $13$-$19$, $20$-$64$, $65+$, good boundary tests include", "$12,13,19,20,64,65$", ["$5,15,40,80$ only", "$100$ random ages", "$0$ only"], "Bugs concentrate at edges."),
        mc("Worked examples", "If a bug triggers with probability $0.1$ per random test, about how many tests give $95\\%$ chance of finding it?", "$29$", ["$3$", "$10$", "$100$"], "$\\ln0.05/\\ln0.9$.", true),
        mc("Theory and proofs", "Exhaustively testing a function of two $32$-bit integers is impractical because", "there are about $1.8\\times10^{19}$ input pairs", ["the integers are negative", "tests are slow to write", "computers cannot add"], "$2^{64}$."),
        mc("Theory and proofs", "A mutant that survives the test suite shows", "a weak test: the tests missed that change", ["the code is perfect", "the test is flaky", "the compiler failed"], "Mutation testing measures test quality."),
        mc("Theory and proofs", "Pairwise testing reduces $27$ combinations of three $3$-valued settings to", "$9$ tests covering every pair of values", ["$3$ tests", "$18$ tests", "$27$ tests"], "An orthogonal array.", true),
        mc("Common mistakes", "High code coverage does not guarantee quality because", "tests may run code without checking results", ["coverage is random", "it slows the code", "it measures only comments"], "Execution is not verification."),
        mc("Common mistakes", "A flaky test is one that", "sometimes passes and sometimes fails without code changes", ["always fails", "tests the network only", "is very fast"], "It destroys trust in the suite."),
        mc("Common mistakes", "After fixing a bug you should", "add a regression test that would have caught it", ["delete the old tests", "lower the coverage target", "ignore it"], "So it cannot return unnoticed.", true),
        mc("Quick reference", "Test doubles such as mocks and stubs", "replace slow or unreliable dependencies in a test", ["increase the coverage number", "measure performance", "write the code"], "They keep tests fast and deterministic."),
        mc("Quick reference", "Delta debugging", "shrinks a failing input to a minimal failing one", ["adds more input", "fixes the bug automatically", "measures coverage"], "By removing chunks while the failure remains."),
      ],
    },
    {
      id: "design-patterns-observer-strategy-decorator-solid",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "Design Patterns and SOLID Principles",
      keywords: ["design patterns", "observer pattern", "strategy pattern", "decorator pattern", "factory method and abstract factory", "singleton pattern drawbacks", "solid principles of object oriented design", "composition over inheritance", "coupling and cohesion", "adapter and facade patterns", "what are design patterns", "what is the observer pattern", "what is the strategy pattern", "what is the decorator pattern", "what is solid", "what is dependency injection"],
      intro: [
        "A **design pattern** is a named, reusable solution to a problem that keeps recurring in software design, described abstractly enough to apply in many situations. The catalog of $23$ patterns by Gamma, Helm, Johnson and Vlissides (the \"Gang of Four\", $1994$) gave programmers a shared vocabulary: saying \"use an observer here\" conveys a whole structure in a few words.",
        "Patterns fall into three groups: **creational** (how objects are created: factory, builder, singleton), **structural** (how objects are composed: adapter, decorator, facade, composite) and **behavioral** (how objects interact and share responsibility: observer, strategy, command, iterator, state). They are not code to copy but arrangements of classes and responsibilities.",
        "Patterns serve deeper goals: **low coupling** (parts depend on each other as little as possible), **high cohesion** (each part has one focused purpose) and **changeability** (new behavior is added by adding code, not by editing working code). The **SOLID** principles state these goals for object-oriented design.",
      ],
      key: [
        "**SOLID:** **S**ingle responsibility (a class has one reason to change), **O**pen/closed (open for extension, closed for modification), **L**iskov substitution (a subtype can replace its base type without breaking the program), **I**nterface segregation (many small interfaces beat one large one), **D**ependency inversion (depend on abstractions, not concrete classes).",
        "**Observer:** a **subject** keeps a list of **observers** and notifies all of them when its state changes (events, user interfaces, publish/subscribe). Subject and observers are loosely coupled.",
        "**Strategy:** define a family of interchangeable algorithms behind one interface and let the client choose at run time (sorting by different keys, payment methods, compression formats).",
        "**Decorator:** wrap an object in another with the same interface to add behavior without changing the original or subclassing; wrappers can be stacked.",
        "**Factory method:** let a method decide which concrete class to create, so callers depend only on the interface. **Singleton:** ensure a class has one instance with global access (often overused).",
        "**Adapter:** convert one interface into another that clients expect. **Facade:** a simple interface to a complex subsystem.",
        "**Composition over inheritance:** build behavior by combining objects (has-a) rather than deep class hierarchies (is-a), which are rigid and fragile.",
      ],
      theory: [
        "**Why inheritance is risky.** A subclass is tightly bound to its base class's internals (the **fragile base class** problem), and hierarchies multiply: a `Bird` hierarchy with `FlyingBird`, `SwimmingBird` and `FlyingSwimmingBird` explodes combinatorially. Composition lets you assemble behaviors (a `Flies` strategy, a `Swims` strategy) freely.",
        "**Liskov substitution.** If $S$ is a subtype of $T$, code written for $T$ must work correctly with $S$. The classic violation: a `Square` subclassing `Rectangle` with `set_width` that also changes the height breaks code that assumes setting the width leaves the height alone. The test is behavioral compatibility, not just matching method names.",
        "**Dependency inversion and testing.** If a class constructs its own database connection, it cannot be tested without a database. If it is **given** an object implementing a small interface (**dependency injection**), a test can supply a fake. High-level policy then does not depend on low-level details.",
        "**Patterns have costs.** Each pattern adds indirection and more classes. Using a pattern where a simple function would do is **over-engineering**. In languages with first-class functions, many patterns collapse: a Strategy is just a function passed as an argument; a Decorator is a function that wraps a function; an Observer is a list of callbacks. Singletons create hidden global state that makes tests interfere with each other and code hard to reason about.",
      ],
      proofs: [
        "**Observer.** A subject notifies registered observers when its state changes:\n" + python("class Subject:", "    def __init__(self):", "        self.observers = []", "    def attach(self, observer):", "        self.observers.append(observer)", "    def set_value(self, value):", "        self.value = value", "        for observer in self.observers:", "            observer(value)", "", "log = []", "s = Subject()", "s.attach(lambda v: log.append(f'display:{v}'))", "s.attach(lambda v: log.append(f'log:{v}'))", "s.set_value(42)", "print(log)") + "The output is `['display:42', 'log:42']`. The subject knows nothing about what the observers do: new observers (an alarm, a chart) are added without changing it. This is the **open/closed** principle in action.",
        "**Strategy.** Sorting words by different rules, passing the rule as a function:\n" + python("words = ['pear', 'fig', 'banana']", "print(sorted(words, key=len))", "print(sorted(words, key=lambda w: w[-1]))") + "The outputs are `['fig', 'pear', 'banana']` (by length) and `['banana', 'fig', 'pear']` (by last letter: `a`, `g`, `r`). The sorting algorithm is fixed; the **strategy** for comparing is plugged in.",
        "**Decorator.** Wrapping a function to add formatting without changing it:\n" + python("def bold(f):", "    return lambda *a: '<b>' + f(*a) + '</b>'", "", "def italic(f):", "    return lambda *a: '<i>' + f(*a) + '</i>'", "", "@bold", "@italic", "def hello(name):", "    return 'hi ' + name", "", "print(hello('Ana'))") + "The output is `<b><i>hi Ana</i></b>`. The decorators stack, innermost applied first, and `hello` itself is unchanged. Python's `@` syntax is the pattern built into the language.",
        "**Why composition scales better than inheritance.** Suppose a game has $3$ movement behaviors (walk, fly, swim) and $4$ attack behaviors. With inheritance, covering all combinations may require up to $3\\times4=12$ subclasses. With composition (a `Character` holding a movement strategy and an attack strategy) you write $3+4=7$ small classes and combine them at run time. The gap widens quickly: $5$ and $6$ behaviors give $30$ subclasses versus $11$ components.",
        "**A Liskov violation.** A `Rectangle` has `set_width` and `set_height`, with area $=$ width $\\times$ height. A `Square(Rectangle)` overrides both setters to keep the sides equal. Code that does `r.set_width(5); r.set_height(4); assert r.area() == 20` works for a `Rectangle` but fails for a `Square` (area $16$). Although a square **is-a** rectangle in geometry, a mutable `Square` is not substitutable for a mutable `Rectangle`, so the hierarchy is wrong. The fix is to avoid the inheritance (use an immutable shape, or separate types).",
        "**Dependency injection.**\n" + python("class OrderService:", "    def __init__(self, payment):", "        self.payment = payment   # injected dependency", "    def checkout(self, amount):", "        return self.payment.charge(amount)", "", "class FakePayment:", "    def charge(self, amount):", "        return f'charged {amount}'", "", "print(OrderService(FakePayment()).checkout(30))") + "The output is `charged 30`. In production you inject a real payment gateway; in tests, the fake. `OrderService` depends only on the **interface** `charge`, so nothing about it changes. This follows the **dependency inversion** principle.",
        "**The singleton's hidden cost.** A global `Config` singleton accessed everywhere makes every function secretly depend on it. A test that modifies the configuration changes the behavior of all later tests (shared state), the order of tests starts to matter, and two tests cannot run in parallel. Passing the configuration object explicitly (dependency injection) removes the hidden dependency. A singleton is also hard to make thread-safe without care.",
      ],
      example: [
        "**GUI events.** A button (the subject) notifies its click listeners (observers); adding a new reaction to a click does not require changing the button class.",
        "**Payment methods.** A checkout page uses a `PaymentStrategy` interface with `CardPayment`, `PayPalPayment` and `GiftCardPayment`; adding a new method adds a class and changes no existing code.",
        "**Middleware.** A web framework wraps request handlers in layers (logging, authentication, compression), each a decorator around the next handler.",
      ],
      mistakes: [
        "Applying patterns by reflex where a plain function or class would be simpler (pattern-itis).",
        "Using inheritance only to reuse code, which couples unrelated classes; prefer composition.",
        "Using singletons or global variables for convenience, creating hidden dependencies and untestable code.",
        "Splitting a class by technical layer into so many tiny classes that the flow of control becomes hard to follow.",
        "Violating Liskov substitution by overriding methods in ways that change the base contract.",
        "Naming a class after a pattern without implementing the pattern's intent (`ManagerFactoryHelper`).",
      ],
      formulas: [
        "SOLID: single responsibility, open/closed, Liskov substitution, interface segregation, dependency inversion",
        "Observer: subject $\\to$ list of observers, notify all on change",
        "Strategy: interchangeable algorithm passed in; Decorator: wrapper with the same interface",
        "composition: $m+n$ components instead of $m\\times n$ subclasses",
        "dependency injection: receive collaborators, do not construct them",
      ],
      deep: {
        intro: [
          "**Patterns and functional languages.** Many patterns exist to work around the lack of features in class-based languages. With first-class functions and algebraic data types, **Strategy** is a function argument, **Command** is a closure, **Visitor** is pattern matching, and **Iterator** is built in. Peter Norvig famously showed that $16$ of the $23$ patterns become simpler or invisible in Lisp.",
          "**Architectural patterns.** At a larger scale: **layered architecture**, **model-view-controller** (MVC: separate data, display and input handling), **microservices** (small independently deployed services), **event sourcing** (store the sequence of events, not the current state) and **hexagonal architecture** (a core of business logic surrounded by adapters). They apply the same coupling and cohesion ideas to whole systems.",
          "**Anti-patterns and refactoring.** An **anti-pattern** is a common but harmful solution: the **God object** (one class that does everything), **spaghetti code** and **copy-paste programming**. **Refactoring** improves structure without changing behavior, guided by tests, and by named \"code smells\" (long method, duplicated code, feature envy).",
        ],
        key: [
          "**Patterns versus language features:** first-class functions replace several patterns.",
          "**MVC:** separate the model, the view and the controller.",
          "**Refactoring:** change the structure, not the behavior, under test protection.",
        ],
        example: [
          "**Command as a closure.** `undo_stack.append(lambda: draw(old_state))` records how to undo an action as a function, replacing a whole `Command` class hierarchy.",
          "**Event sourcing.** A bank account stores the events (deposit $100$, withdraw $30$) and computes the balance ($70$) by replaying them, giving a complete audit trail for free.",
          "**Refactoring a smell.** A $200$-line method with three nested loops is split into named functions of $10$ to $20$ lines each, with its tests passing before and after.",
        ],
        mistakes: [
          "Adopting microservices for a small team, trading simple deployment for distributed-system complexity.",
          "Refactoring without tests, so that behavior changes by accident.",
          "Believing every language needs every classic pattern.",
        ],
        formulas: [
          "MVC: model (data), view (display), controller (input)",
          "event sourcing: state $=$ fold of the event history",
          "refactoring: behavior-preserving structure change",
        ],
      },
      quiz: [
        mc("Basics", "A design pattern is", "a named, reusable solution to a recurring design problem", ["a specific library", "a programming language", "a type of bug"], "An arrangement of responsibilities."),
        mc("Basics", "The Observer pattern lets a subject", "notify many observers when its state changes", ["create objects", "wrap another object", "sort a list"], "Loose coupling."),
        mc("Key ideas", "The \"O\" in SOLID is", "open/closed: open for extension, closed for modification", ["optimization", "object orientation", "overloading"], "Add behavior by adding code."),
        mc("Key ideas", "The Strategy pattern", "makes algorithms interchangeable behind one interface", ["limits a class to one instance", "converts interfaces", "hides a subsystem"], "Plug in the algorithm."),
        mc("Worked examples", "`sorted(['pear','fig','banana'], key=len)` returns", "`['fig', 'pear', 'banana']`", ["`['banana', 'pear', 'fig']`", "`['fig', 'banana', 'pear']`", "`['pear', 'fig', 'banana']`"], "Sorted by length."),
        mc("Worked examples", "Stacking `@bold` over `@italic` on `hello('Ana')` returns", "`<b><i>hi Ana</i></b>`", ["`<i><b>hi Ana</b></i>`", "`hi Ana`", "`<b>hi Ana`"], "The inner decorator is applied first."),
        mc("Worked examples", "With $5$ movement and $6$ attack behaviors, composition needs", "$11$ components versus $30$ subclasses", ["$30$ components", "$5$ classes", "$1$ class"], "$m+n$ versus $m\\times n$.", true),
        mc("Theory and proofs", "A mutable `Square` extending `Rectangle` violates", "the Liskov substitution principle", ["single responsibility", "dependency inversion", "the observer pattern"], "Setting the width changes the height."),
        mc("Theory and proofs", "Dependency injection helps testing because", "a test can supply a fake collaborator", ["it removes all classes", "it speeds up the CPU", "it hides bugs"], "The class depends on an interface."),
        mc("Theory and proofs", "Singletons are criticized because they create", "hidden global state that makes tests interfere", ["too many objects", "slow code only", "syntax errors"], "Order-dependent tests."),
        mc("Common mistakes", "Inheriting from a class only to reuse its code usually", "couples unrelated classes; composition is better", ["is the recommended style", "has no downside", "is required by SOLID"], "The fragile base class problem."),
        mc("Common mistakes", "Using a pattern where a simple function would do is", "over-engineering", ["required", "good practice", "faster"], "Patterns add indirection."),
        mc("Common mistakes", "A \"God object\" is", "one class that does far too much", ["a perfect class", "a singleton", "an interface"], "An anti-pattern with low cohesion.", true),
        mc("Quick reference", "An adapter", "converts one interface into the one clients expect", ["creates one instance only", "notifies observers", "sorts items"], "Makes incompatible parts work together."),
        mc("Quick reference", "In a language with first-class functions, Strategy is often just", "a function passed as an argument", ["a global variable", "a database", "a thread"], "The algorithm is the function."),
      ],
    },
  );

  // ---------------------------------------------------------------- diagrams
  // The commit graph of a repository with a feature branch and a merge.
  const commitGraph = (() => {
    const commit = (x, y, name, cls = "fg-fill-a") => circle(x, y, 17, cls) + text(x, y + 4, name, label("fg-ta", "middle", 11));
    return FG.svg(
      line(50, 70, 120, 70, "fg-ink") + line(120, 70, 190, 70, "fg-ink") + line(190, 70, 260, 70, "fg-ink") + line(260, 70, 400, 70, "fg-ink") +
      line(120, 70, 190, 128, "fg-ink") + line(190, 128, 260, 128, "fg-ink") + line(260, 128, 400, 70, "fg-ink") +
      commit(50, 70, "C1") + commit(120, 70, "C2") + commit(190, 70, "C3") + commit(260, 70, "C4") + commit(400, 70, "M", "fg-fill-c") +
      commit(190, 128, "F1", "fg-fill-b") + commit(260, 128, "F2", "fg-fill-b") +
      rect(372, 16, 56, 22, "fg-fill-c", 4) + text(400, 31, "main", label("fg-ta", "middle", 11)) + arrow(400, 38, 400, 50, "fg-ink") +
      rect(232, 160, 56, 22, "fg-fill-b", 4) + text(260, 175, "feature", label("fg-ta", "middle", 11)) + arrow(260, 160, 260, 148, "fg-ink") +
      rect(14, 100, 64, 22, "fg-fill-d", 4) + text(46, 115, "HEAD → main", label("fg-ta", "middle", 9)) +
      text(330, 128, "merge commit M", label("fg-tc", "start", 11)) + text(330, 144, "has two parents:", label("fg-t", "start", 11)) + text(330, 160, "C4 and F2", label("fg-t", "start", 11)) +
      text(240, 202, "a branch is a label on a commit; commits point to their parents", label("fg-tm", "middle", 11)),
      "A commit graph: commits C1 to C4 on main, a feature branch with commits F1 and F2 starting from C2, and a merge commit M with two parents, C4 and F2; branch names are labels on commits", { w: 480, h: 216 });
  })();
  // The three-way merge table.
  const mergeTable = (() => {
    const rows = [["line 1", "A", "A", "A", "A"], ["line 2", "B", "B1", "B", "B1"], ["line 3", "C", "C", "C1", "C1"]];
    const cols = ["", "base", "ours", "theirs", "result"];
    let inner = text(240, 16, "three-way merge: compare each side with the common base", label("fg-ta", "middle", 13));
    cols.forEach((c, i) => { inner += text(50 + i * 84 + 36, 42, c, label("fg-tb", "middle", 12)); });
    rows.forEach((row, r) => row.forEach((v, c) => {
      const x = 50 + c * 84;
      if (c === 0) { inner += text(x, 74 + r * 34, v, label("fg-tm", "start", 11)); return; }
      const changed = (c === 2 && r === 1) || (c === 3 && r === 2) || (c === 4 && r > 0);
      inner += rect(x, 56 + r * 34, 72, 28, changed ? "fg-fill-b" : "fg-fill-a", 4) + text(x + 36, 75 + r * 34, v, label("fg-ta", "middle", 13));
    }));
    inner += text(240, 174, "only ours changed line 2 and only theirs changed line 3: both changes are kept", label("fg-t", "middle", 11));
    inner += text(240, 194, "if both changed line 2 differently, Git writes conflict markers instead", label("fg-tb", "middle", 11));
    return FG.svg(inner, "A table of three lines in the base, ours, theirs and merged versions: ours changes line two to B1, theirs changes line three to C1, and the result keeps both changes without conflict", { w: 480, h: 208 });
  })();
  FIGURES["version-control-git-commits-branches-merging"] = [
    { section: "Key ideas", caption: "A merge commit has two parents; branches are just labels on commits.", svg: commitGraph },
    { section: "Worked examples", caption: "Each side is compared with the common ancestor, so non-overlapping changes merge automatically.", svg: mergeTable },
  ];

  // The test pyramid.
  const testPyramid = (() => {
    return FG.svg(
      poly([[240, 14], [330, 78], [150, 78]], "fg-fill-d") + text(240, 62, "end-to-end", label("fg-ta", "middle", 12)) +
      poly([[150, 82], [330, 82], [370, 140], [110, 140]], "fg-fill-b") + text(240, 116, "integration", label("fg-ta", "middle", 12)) +
      poly([[110, 144], [370, 144], [420, 204], [60, 204]], "fg-fill-c") + text(240, 180, "unit tests", label("fg-ta", "middle", 13)) +
      text(450, 54, "few, slow", label("fg-tb", "end", 11)) + text(450, 112, "some", label("fg-tb", "end", 11)) + text(450, 176, "many, fast", label("fg-tc", "end", 11)) +
      text(30, 54, "realistic", label("fg-tm", "start", 10)) + text(30, 70, "but costly", label("fg-tm", "start", 10)) + text(30, 170, "cheap and", label("fg-tm", "start", 10)) + text(30, 186, "precise", label("fg-tm", "start", 10)) +
      text(240, 228, "most checks at the bottom; a few full-system checks at the top", label("fg-tm", "middle", 11)),
      "The test pyramid: many fast unit tests at the base, fewer integration tests in the middle and a few slow end to end tests at the top", { w: 480, h: 240 });
  })();
  // Boundary value analysis for the age classes.
  const boundaryLine = (() => {
    const x0 = 30, k = 5.1;
    const zones = [[0, 12, "child", "fg-fill-a"], [13, 19, "teen", "fg-fill-b"], [20, 64, "adult", "fg-fill-c"], [65, 80, "senior", "fg-fill-d"]];
    let inner = text(240, 16, "age classes and the boundary tests (orange)", label("fg-ta", "middle", 13));
    zones.forEach(([a, b, name, cls]) => { inner += rect(x0 + a * k, 50, (b - a + 1) * k, 34, cls, 2) + text(x0 + (a + b + 1) / 2 * k, 72, name, label("fg-ta", "middle", 11)); });
    [[-1, "−1"], [0, "0"], [12, "12"], [13, "13"], [19, "19"], [20, "20"], [64, "64"], [65, "65"]].forEach(([v, name], i) => {
      const x = x0 + (v + 0.5) * k;
      const y = 112 + (i % 2) * 18;
      inner += line(x, 88, x, y - 12, "fg-b") + circle(x, 90, 4, "fg-solid-a") + text(x, y, name, label("fg-tb", "middle", 11));
    });
    inner += text(240, 176, "8 tests at and around the edges catch almost every misplaced boundary", label("fg-t", "middle", 11));
    inner += text(240, 196, "(bugs cluster where < should have been <=)", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A number line of ages divided into child, teen, adult and senior classes, with test values marked at minus one, zero, twelve, thirteen, nineteen, twenty, sixty four and sixty five", { w: 480, h: 210 });
  })();
  FIGURES["software-testing-coverage-debugging-tdd"] = [
    { section: "Key ideas", caption: "Most tests should be fast unit tests; a few end-to-end tests check the whole system.", svg: testPyramid },
    { section: "Worked examples", caption: "Boundary value analysis tests at and next to each edge of an input class.", svg: boundaryLine },
  ];

  // Observer: one subject notifying several observers.
  const observerDiagram = (() => {
    const box = (x, y, w, txt, sub, cls) => rect(x, y, w, 46, cls, 8) + text(x + w / 2, y + 20, txt, label("fg-ta", "middle", 13)) + text(x + w / 2, y + 36, sub, label("fg-tm", "middle", 10));
    return FG.svg(
      box(20, 70, 140, "Subject", "state: value = 42", "fg-fill-a") +
      box(300, 16, 160, "Observer: display", "shows the value", "fg-fill-c") + box(300, 82, 160, "Observer: logger", "writes it to a log", "fg-fill-c") + box(300, 148, 160, "Observer: alarm", "added later, no change", "fg-fill-b") +
      arrow(162, 88, 298, 40, "fg-ink") + arrow(162, 94, 298, 104, "fg-ink") + arrow(162, 100, 298, 168, "fg-ink") +
      text(230, 60, "notify", label("fg-tm", "middle", 10)) +
      text(90, 140, "set_value(42)", label("fg-tb", "middle", 11)) + text(90, 156, "→ notify all", label("fg-tb", "middle", 11)) +
      text(240, 214, "the subject knows only that observers can be called, so new ones need no change to it", label("fg-tm", "middle", 11)),
      "A subject with state value 42 notifying three observers: a display, a logger and an alarm that was added later without changing the subject", { w: 480, h: 228 });
  })();
  // Decorator: nested wrappers around a function.
  const decoratorLayers = FG.svg(
    rect(40, 20, 400, 150, "fg-fill-b", 12) + text(240, 42, "bold(...)", label("fg-ta", "middle", 13)) +
    rect(80, 56, 320, 96, "fg-fill-d", 10) + text(240, 78, "italic(...)", label("fg-ta", "middle", 13)) +
    rect(120, 92, 240, 46, "fg-fill-c", 8) + text(240, 112, "hello(name)", label("fg-ta", "middle", 13)) + text(240, 128, "returns 'hi Ana'", label("fg-t", "middle", 10)) +
    text(240, 192, "result:  <b><i>hi Ana</i></b>", label("fg-ta", "middle", 13)) +
    text(240, 212, "each wrapper has the same interface and adds behavior without changing the inside", label("fg-tm", "middle", 11)),
    "Nested boxes showing a function wrapped first by an italic decorator and then by a bold decorator, giving the result bold italic hi Ana", { w: 480, h: 226 });
  FIGURES["design-patterns-observer-strategy-decorator-solid"] = [
    { section: "Key ideas", caption: "Observer: a subject notifies any number of observers without knowing what they do.", svg: observerDiagram },
    { section: "Worked examples", caption: "Decorators stack: each wrapper adds behavior around the same interface.", svg: decoratorLayers },
  ];
})();
