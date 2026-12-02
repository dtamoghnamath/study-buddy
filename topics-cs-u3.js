// Built-in topics (Computer Science, undergraduate, batch 3: data structures): graph
// representations, tries and string structures.
(() => {
  const { text, line, rect, circle } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const python = (...lines) => "```python\n" + lines.join("\n") + "\n```";

  TOPICS.push(
    {
      id: "graph-representations-adjacency-matrix-list",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "Graph Representations: Adjacency Matrices and Lists",
      keywords: ["adjacency matrix and adjacency list", "graph representation in memory", "edge list representation", "sparse versus dense graphs", "handshaking lemma sum of degrees", "counting walks with matrix powers", "space cost of graph representations", "weighted graph representation", "compressed sparse row format", "choosing a graph data structure", "what is an adjacency matrix", "what is an adjacency list", "how to store a graph", "how are graphs stored in memory", "adjacency list vs adjacency matrix"],
      intro: [
        "A **graph** $G=(V,E)$ is a set of **vertices** and a set of **edges** joining pairs of them. Graphs model networks of every kind: roads, friendships, web links, circuits and dependencies. Before an algorithm can run on a graph, the graph must be stored in memory, and the choice of **representation** decides how much space it takes and how fast each operation runs.",
        "The three standard representations are the **adjacency matrix** (a $V\\times V$ table with a $1$ in entry $(u,v)$ when there is an edge), the **adjacency list** (for each vertex, a list of its neighbors) and the **edge list** (just the list of edges). Let $V=|V|$ and $E=|E|$.",
        "The right choice depends on whether the graph is **sparse** (few edges, $E$ much less than $V^2$, as in almost all real networks) or **dense** (close to $V^2$ edges), and on which operations the algorithm uses most.",
      ],
      key: [
        "**Adjacency matrix:** space $\\Theta(V^2)$; test whether edge $(u,v)$ exists in $O(1)$; list the neighbors of $u$ in $\\Theta(V)$; add or remove an edge in $O(1)$.",
        "**Adjacency list:** space $\\Theta(V+E)$; test an edge in $O(\\deg u)$; list the neighbors in $O(\\deg u)$; add an edge in $O(1)$.",
        "**Edge list:** space $\\Theta(E)$; good for sorting edges (Kruskal) but slow for neighbor queries, $\\Theta(E)$.",
        "**Handshaking lemma:** in an undirected graph $\\sum_v\\deg(v)=2E$, so an adjacency list stores $2E$ entries.",
        "**Traversal cost:** BFS or DFS takes $O(V+E)$ with adjacency lists but $O(V^2)$ with a matrix, since scanning a row costs $V$.",
        "**Matrix powers:** the entry $(u,v)$ of $A^k$ counts the **walks** of length $k$ from $u$ to $v$.",
      ],
      theory: [
        "**Sparse versus dense.** A social network with $10^9$ people and an average of $200$ friends has $E\\approx10^{11}$ edges, far fewer than the $10^{18}$ entries of a matrix. Real-world graphs are sparse, so adjacency lists are the default. A matrix suits small or dense graphs, or algorithms that need constant-time edge tests (such as Floyd-Warshall).",
        "**Weights and direction.** For a **directed** graph store each edge once (from $u$ to $v$) instead of twice. For a **weighted** graph, a matrix holds the weight in each entry (with $\\infty$ or a sentinel for \"no edge\"), and a list stores pairs (neighbor, weight).",
        "**Cache and memory.** Lists of lists scatter data across memory. High-performance code uses the **compressed sparse row** (CSR) format: one array of all neighbors concatenated, and a second array of offsets saying where each vertex's neighbors begin. It uses the same space as an adjacency list but is contiguous.",
        "**Beyond the basics.** An **incidence matrix** has a row per vertex and a column per edge; it is useful in linear-algebra formulations (such as flows). The **Laplacian matrix** $L=D-A$ encodes connectivity, and its eigenvalues reveal the number of connected components and are used in spectral clustering.",
      ],
      proofs: [
        "**The handshaking lemma.** Each edge $\\{u,v\\}$ adds $1$ to $\\deg u$ and $1$ to $\\deg v$, so summing degrees counts every edge twice: $\\sum\\deg=2E$. Consequently the number of vertices of odd degree is even, and an adjacency list of an undirected graph holds exactly $2E$ neighbor entries.",
        "**A worked example.** Take $5$ vertices $0$ to $4$ and edges $01,02,12,13,23,34$ ($E=6$). The matrix has $25$ entries, with rows $[0,1,1,0,0]$, $[1,0,1,1,0]$, $[1,1,0,1,0]$, $[0,1,1,0,1]$, $[0,0,0,1,0]$. The adjacency lists are $0{:}[1,2]$, $1{:}[0,2,3]$, $2{:}[0,1,3]$, $3{:}[1,2,4]$, $4{:}[3]$, with $2+3+3+3+1=12=2E$ entries. Even here the list is smaller than the matrix; the gap grows with $V$.\n" + python("from collections import defaultdict", "", "edges = [(0, 1), (0, 2), (1, 2), (1, 3), (2, 3), (3, 4)]", "adj = defaultdict(list)", "for u, v in edges:", "    adj[u].append(v)", "    adj[v].append(u)", "print(dict(adj))"),
        "**Memory for large graphs.** For $V=1000$ and $E=4000$ (average degree $8$), a matrix of integers has $10^6$ entries, the lists have $V+2E=9000$. For $V=10^5$, the matrix needs $10^{10}$ entries (about $10$ GB even at one byte each), while the lists need $9\\times10^5$. For a social network with $10^9$ people, the matrix would need $10^{18}$ bits, about $125{,}000$ terabytes, but the lists need $2\\times10^{11}$ entries (about $800$ GB at four bytes each): large but possible across many machines.",
        "**Traversal cost.** BFS visits each vertex once and examines each neighbor entry once. With lists the total work is $\\sum_v\\deg v=2E$ plus $V$ for the vertices: $O(V+E)$. With a matrix, finding the neighbors of a vertex means scanning its entire row of $V$ entries, so $V$ vertices cost $O(V^2)$. For $V=10^5$ and $E=4\\times10^5$ that is about $5\\times10^5$ steps versus $10^{10}$.",
        "**When the matrix wins.** If a matrix stores one **bit** per entry ($V^2/8$ bytes) and a list stores a $4$-byte integer per entry ($8E$ bytes), the matrix is smaller when $V^2/8<8E$, that is $E>V^2/64$. For $V=1000$ that is $E>15{,}625$, a density of about $3\\%$. Beyond that threshold the matrix is more compact and its constant-time edge test is a bonus.",
        "**Counting walks.** For the triangle on vertices $1,2,3$ with $A=\\begin{pmatrix}0&1&1\\\\1&0&1\\\\1&1&0\\end{pmatrix}$: $A^2=\\begin{pmatrix}2&1&1\\\\1&2&1\\\\1&1&2\\end{pmatrix}$. The diagonal entries equal the degrees ($2$). In $A^3$ the diagonal entries are $2$: each vertex has $2$ closed walks of length $3$ (around the triangle in each direction). The number of triangles in a graph is $\\frac{\\operatorname{trace}(A^3)}{6}$: here $\\frac{6}{6}=1$.",
        "**Why entry $(u,v)$ of $A^k$ counts walks.** By induction: $(A^{k+1})_{uv}=\\sum_wA^k_{uw}A_{wv}$, and each term counts walks of length $k$ from $u$ to $w$ followed by the edge $wv$. Summing over all possible last-but-one vertices $w$ counts every walk of length $k+1$ exactly once.",
        "**Compressed sparse row.** For the example graph, concatenating the neighbor lists gives `neighbors = [1,2, 0,2,3, 0,1,3, 1,2,4, 3]` and the offsets `[0,2,5,8,11,12]` say that vertex $2$'s neighbors are `neighbors[5:8]`. The graph is stored in two flat arrays of total size $2E+V+1=18$, good for the cache and easy to share between machines.",
      ],
      example: [
        "**A road network.** Cities are vertices and roads are weighted edges ($E$ is a small multiple of $V$). An adjacency list of (neighbor, distance) pairs is the standard input for Dijkstra's algorithm.",
        "**Flight connections.** For a small airline network with $50$ airports the matrix has only $2500$ entries and answers \"is there a direct flight from A to B?\" instantly, so a matrix is fine.",
        "**Web links.** The web graph has billions of pages, each linking to a few dozen others: a sparse directed graph stored as adjacency lists (or CSR) on many machines.",
      ],
      mistakes: [
        "Using an adjacency matrix for a large sparse graph, which wastes $V^2$ space and makes traversals $O(V^2)$.",
        "Storing an undirected edge only once in a neighbor list, so one endpoint cannot see it.",
        "Counting $E$ instead of $2E$ when sizing the lists of an undirected graph.",
        "Forgetting that matrix powers count **walks** (which may repeat vertices), not paths.",
        "Treating $\\infty$ as $0$ in a weighted matrix, so missing edges look free.",
      ],
      formulas: [
        "matrix: space $V^2$; edge test $O(1)$; neighbors $O(V)$",
        "list: space $V+E$ (directed) or $V+2E$ (undirected); edge test $O(\\deg u)$",
        "$\\sum_v\\deg v=2E$ (undirected)",
        "BFS/DFS: $O(V+E)$ with lists, $O(V^2)$ with a matrix",
        "triangles $=\\operatorname{trace}(A^3)/6$",
      ],
      deep: {
        intro: [
          "**Algorithms on matrices.** Floyd-Warshall computes all-pairs shortest paths in $O(V^3)$ using a weight matrix, and transitive closure can be found with **Boolean matrix multiplication**, which fast matrix methods speed up beyond $O(V^3)$.",
          "**Bitsets.** Storing each matrix row as a bit array lets a computer test or combine $64$ edges per instruction. Neighbor-set intersection (as in triangle counting) becomes a single bitwise AND.",
          "**Dynamic and streaming graphs.** When edges arrive continually, structures such as hash-based adjacency sets (constant-time insert, delete and test) or compressed trees support updates; some applications keep only a **sketch** of the graph in memory.",
        ],
        key: [
          "**Floyd-Warshall:** all pairs in $O(V^3)$ on a matrix.",
          "**Bitset rows:** $64$ edges per operation.",
          "**Hash-set adjacency:** $O(1)$ edge test and update.",
        ],
        example: [
          "**Common neighbors.** The number of common neighbors of $u$ and $v$ is the popcount of the bitwise AND of their rows; for $V=10^4$ that is about $157$ word operations ($10^4/64$).",
          "**Hash-set adjacency.** A graph where each vertex keeps a hash set of neighbors answers \"is $(u,v)$ an edge?\" in $O(1)$ expected time and still uses $O(V+E)$ space.",
          "**Transitive closure.** Repeated squaring of $A+I$ over the Boolean semiring reaches all vertices within $2^k$ steps after $k$ squarings.",
        ],
        mistakes: [
          "Using a hash-set adjacency for graphs where order of neighbors matters.",
          "Choosing a bitset matrix for a graph with millions of vertices.",
          "Assuming dynamic graph structures are as compact as CSR.",
        ],
        formulas: [
          "Floyd-Warshall: $O(V^3)$ time, $O(V^2)$ space",
          "popcount$(A_u\\wedge A_v)$ gives common neighbors",
          "Boolean closure: square $(A+I)$ about $\\log V$ times",
        ],
      },
      quiz: [
        mc("Basics", "An adjacency matrix for $V$ vertices has", "$V^2$ entries", ["$V$ entries", "$2V$ entries", "$E$ entries"], "One entry per ordered pair."),
        mc("Basics", "A sparse graph has", "far fewer edges than $V^2$", ["almost $V^2$ edges", "no vertices", "only directed edges"], "Most real networks are sparse."),
        mc("Key ideas", "Testing whether edge $(u,v)$ exists takes $O(1)$ in", "an adjacency matrix", ["an adjacency list", "an edge list", "a CSR array"], "Direct lookup."),
        mc("Key ideas", "BFS takes $O(V+E)$ time with", "adjacency lists", ["an adjacency matrix", "an edge list", "no structure"], "Each neighbor entry is examined once."),
        mc("Worked examples", "In the example graph with $6$ edges, the adjacency lists hold", "$12$ entries", ["$6$ entries", "$25$ entries", "$36$ entries"], "$2E$."),
        mc("Worked examples", "A matrix for $10^5$ vertices needs about", "$10^{10}$ entries", ["$10^5$ entries", "$10^7$ entries", "$10^{15}$ entries"], "$V^2$."),
        mc("Worked examples", "For a triangle graph, $\\operatorname{trace}(A^3)/6$ equals", "$1$", ["$3$", "$6$", "$0$"], "One triangle.", true),
        mc("Theory and proofs", "The handshaking lemma says $\\sum\\deg(v)$ equals", "$2E$", ["$E$", "$V$", "$V^2$"], "Each edge is counted at both ends."),
        mc("Theory and proofs", "Entry $(u,v)$ of $A^k$ counts", "walks of length $k$ from $u$ to $v$", ["shortest paths", "vertices", "edges"], "By induction on $k$."),
        mc("Theory and proofs", "A bit-matrix beats $4$-byte lists in space when", "$E>V^2/64$", ["$E<V$", "$E=0$", "$E<V^2/1000$"], "$V^2/8<8E$.", true),
        mc("Common mistakes", "Using a matrix for a huge sparse graph causes", "wasted space and slow traversals", ["faster traversals", "less memory", "no problems"], "$\\Theta(V^2)$."),
        mc("Common mistakes", "Matrix powers count", "walks, which may repeat vertices", ["only simple paths", "only cycles", "only edges"], "Paths forbid repeated vertices."),
        mc("Common mistakes", "In an undirected adjacency list each edge is stored", "twice, once at each endpoint", ["once", "three times", "never"], "So that both can see it.", true),
        mc("Quick reference", "CSR stores a graph as", "a flat neighbor array plus offsets", ["a matrix of bits", "a tree", "a hash of hashes"], "Contiguous and compact."),
        mc("Quick reference", "For a dense graph and constant-time edge tests, choose", "an adjacency matrix", ["an edge list", "a linked list", "no graph"], "Dense means $E$ near $V^2$."),
      ],
    },
    {
      id: "tries-and-suffix-arrays-string-structures",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "Tries and String Structures: Suffix Arrays",
      keywords: ["trie prefix tree data structure", "autocomplete with a trie", "radix tree and patricia trie", "suffix array and suffix tree", "longest prefix match for ip routing", "trie versus hash table for strings", "lcp array and distinct substrings", "string search with a suffix array", "compressed trie", "words sharing a common prefix", "what is a trie", "how does a trie work", "what is a suffix array", "how does autocomplete work", "what is a prefix tree", "what is a suffix tree"],
      intro: [
        "A **trie** (pronounced \"try\", from the word retrieval), or **prefix tree**, stores a set of strings in a tree where each edge is labeled with a character and each path from the root spells a prefix. Strings that share a prefix share the same path, and a flag on a node marks where a complete word ends.",
        "Searching a trie for a string of length $L$ takes $O(L)$ steps, **independent of how many strings are stored**. That makes tries ideal for dictionaries, spell checking and **autocomplete**, where you need all words starting with a given prefix, something hash tables cannot do efficiently.",
        "For searching inside long texts, such as DNA or documents, **suffix arrays** and **suffix trees** index every suffix of a string so that any substring can be found quickly. They are the foundation of full-text search and bioinformatics.",
      ],
      key: [
        "**Trie operations:** insert, search and prefix search each cost $O(L)$ for a string of length $L$. A node has one child per possible character (an array of size $\\Sigma$ or a dictionary).",
        "**Space:** at most one node per character stored, so $O(\\text{total characters})$ nodes, but each node may carry up to $|\\Sigma|$ child pointers. Shared prefixes reduce the count.",
        "**Autocomplete:** walk down the prefix, then collect every word in the subtree below it.",
        "**Compressed (radix / Patricia) trie:** merge chains of single-child nodes into one edge labeled with a whole substring, so the number of nodes is $O(\\text{number of strings})$.",
        "**Suffix array:** the list of starting positions of all suffixes of a string, sorted alphabetically. A substring query is two binary searches, $O(m\\log n)$ for a pattern of length $m$.",
        "**LCP array:** the length of the longest common prefix between neighboring suffixes in the suffix array. It gives, for example, the number of distinct substrings.",
      ],
      theory: [
        "**Trie versus hash table.** A hash table finds an exact key in $O(L)$ expected time (hashing reads the string) and cannot list keys by prefix or in sorted order. A trie supports prefix queries, sorted traversal and longest-prefix matching, at the cost of more memory and pointer chasing. For exact lookup alone a hash table is usually smaller and faster.",
        "**Bitwise tries and routing.** Internet routers must find, for each packet, the **longest matching prefix** among thousands of address prefixes (such as `10.1.0.0/16` inside `10.0.0.0/8`). A trie over the address bits does this by walking down as far as it can and remembering the last prefix passed. Compressed tries make it fast enough for line-rate hardware.",
        "**Suffix trees and arrays.** A suffix tree is a compressed trie of all suffixes and supports many string problems in linear time (substring search, longest repeated substring, longest common substring), but uses a lot of memory. A suffix array stores the same ordering in a plain integer array, about $4$ to $8$ times smaller.",
        "**Beyond.** The **Aho-Corasick** automaton builds a trie of many patterns and adds failure links, so a text can be scanned for all patterns at once in linear time (used in virus scanners and `fgrep`). **Burrows-Wheeler** compression and the **FM-index** of genome aligners rely on suffix arrays.",
      ],
      proofs: [
        "**Building a trie.** Insert `tea`, `ted`, `ten`, `to`, `inn`. The root has two children, `t` and `i`. Under `t` there are `e` and `o`; under `te` there are `a`, `d` and `n` (three words share the prefix `te`); `i` leads to `n` and then `n`. Counting nodes: root, then `t`, `e`, `a`, `d`, `n`, `o`, `i`, `n`, `n`: $1+9=10$ nodes for $14$ stored characters, because `t` and `te` are shared.\n" + python("class Trie:", "    def __init__(self):", "        self.children = {}", "        self.is_word = False", "", "    def insert(self, word):", "        node = self", "        for ch in word:", "            node = node.children.setdefault(ch, Trie())", "        node.is_word = True", "", "    def find(self, prefix):", "        node = self", "        for ch in prefix:", "            if ch not in node.children:", "                return None", "            node = node.children[ch]", "        return node"),
        "**Search takes $O(L)$, independent of $n$.** Searching for a word of $L$ characters follows at most $L$ edges and checks the flag, whatever the number of words. In a balanced BST of $n=10^6$ strings a search needs about $\\log_2n=20$ string comparisons, each possibly reading up to $L=8$ characters: up to $160$ character comparisons, versus $8$ steps in a trie.",
        "**Autocomplete cost.** For the prefix `te` in the example: walk $2$ edges to the node `te`, then collect all words below it, which gives `tea`, `ted`, `ten`. The cost is $O(L+k')$ where $L$ is the prefix length and $k'$ is the size of the subtree visited, so output-sensitive: nothing is checked that does not match the prefix.",
        "**Space trade-off.** If each node stores an array of $26$ pointers of $8$ bytes, the $10$-node example uses $10\\times26\\times8=2080$ bytes, mostly empty slots. Using a dictionary or sorted child list per node stores only existing children. A compressed trie merges the chain `i-n-n` into one edge labeled `inn`, reducing the nodes further.",
        "**A suffix array.** For `banana` the suffixes are starting at $0$: `banana`; $1$: `anana`; $2$: `nana`; $3$: `ana`; $4$: `na`; $5$: `a`. Sorted alphabetically: `a`(5), `ana`(3), `anana`(1), `banana`(0), `na`(4), `nana`(2). The suffix array is $[5,3,1,0,4,2]$. To find `ana`, binary search the sorted suffixes: they begin with `ana` at array positions $1$ and $2$, so `ana` occurs at text positions $3$ and $1$.",
        "**LCP and distinct substrings.** The LCP values between neighboring sorted suffixes of `banana` are $[1,3,0,0,2]$ (`a`/`ana` share $1$, `ana`/`anana` share $3$, `anana`/`banana` share $0$, `banana`/`na` share $0$, `na`/`nana` share $2$). Each suffix of length $\\ell$ contributes $\\ell$ prefixes, and the LCP removes the prefixes already counted, so the number of distinct substrings is $\\frac{n(n+1)}{2}-\\sum\\text{LCP}=21-6=15$.",
        "**Longest prefix match.** With routes `10.0.0.0/8` and `10.1.0.0/16`, a bitwise trie of the address bits has the first prefix at depth $8$ and the second at depth $16$ along the same path. For a packet to `10.1.2.3`, the walk passes both and remembers the deeper one, so the packet uses the more specific route `/16`. A packet to `10.2.0.1` leaves the path after depth $8$ and uses `/8`.",
      ],
      example: [
        "**Phone keyboard suggestions.** Typing `th` walks to the node `th`; the app lists the most frequent words in the subtree (`the`, `that`, `this`), ranked by stored counts.",
        "**A spell checker.** A trie of a dictionary quickly checks whether a word exists and, by exploring nearby branches, suggests corrections within a small edit distance.",
        "**Genome search.** A genome has $3\\times10^9$ letters. An index built from its suffix array lets a $30$-letter read be located with about $30\\log_2(3\\times10^9)\\approx960$ comparisons instead of scanning all $3\\times10^9$ positions.",
      ],
      mistakes: [
        "Forgetting the end-of-word flag, so that a stored word like `to` cannot be told apart from the prefix of `top`.",
        "Allocating a full alphabet array in every node and using far more memory than needed.",
        "Using a trie for exact-match-only lookup when a hash table would be smaller and simpler.",
        "Building a suffix array by sorting suffixes naively for a huge text, which is quadratic; use a linear-time construction such as SA-IS.",
        "Confusing a suffix array (sorted positions) with a sorted list of the suffix strings themselves.",
      ],
      formulas: [
        "trie: insert, search, prefix query $O(L)$; space $O(\\text{total characters})$ nodes",
        "suffix array: sorted start positions; pattern search $O(m\\log n)$",
        "distinct substrings $=\\frac{n(n+1)}{2}-\\sum\\text{LCP}$",
        "longest prefix match: walk the trie, remember the last prefix",
        "Aho-Corasick: all patterns in a text in $O(n+m+\\text{matches})$",
      ],
      deep: {
        intro: [
          "**Ukkonen's algorithm** builds a suffix tree for a string of length $n$ in $O(n)$ time online, character by character, using suffix links. Linear-time suffix array construction (SA-IS) and the LCP array (Kasai's algorithm) are likewise $O(n)$.",
          "**The FM-index.** Combining the **Burrows-Wheeler transform** (a reversible permutation of the text derived from the sorted suffixes) with small rank tables gives a compressed index that supports pattern counting in $O(m)$ time using space close to the compressed text. It is the engine of genome aligners such as BWA and Bowtie.",
          "**Tries in data compression.** LZ78 and LZW compression build a trie of previously seen phrases and encode the text as references into it.",
        ],
        key: [
          "**Ukkonen:** online linear-time suffix tree construction.",
          "**FM-index:** compressed full-text index built on the Burrows-Wheeler transform.",
          "**LZW:** a dictionary trie grows as the text is read.",
        ],
        example: [
          "**Burrows-Wheeler transform.** For `banana$` the sorted rotations end with the characters `annb$aa`, which groups equal letters and compresses well; the transform can be reversed to recover the text.",
          "**LZW.** Compressing `ababab` starts with codes for `a` and `b`, then adds `ab`, `ba`, `aba` as phrases, so the repeated pattern is encoded by growing references.",
          "**Counting matches.** For a $3$-gigabase genome, an FM-index of a few gigabytes counts the occurrences of a $20$-letter pattern in about $20$ steps.",
        ],
        mistakes: [
          "Assuming suffix trees are small. A suffix tree can take $10$ to $20$ times the text size.",
          "Confusing the Burrows-Wheeler transform with a compression algorithm. It is a reordering that makes compression easier.",
          "Forgetting a unique end marker such as `$`, which makes suffixes distinguishable.",
        ],
        formulas: [
          "Ukkonen: $O(n)$ online",
          "FM-index count query: $O(m)$ time",
          "BWT of `banana$` is `annb$aa`",
        ],
      },
      quiz: [
        mc("Basics", "A trie stores strings", "as paths in a tree, sharing common prefixes", ["in a sorted array only", "in a hash table", "as one long string"], "Each edge is a character."),
        mc("Basics", "Searching a trie for a word of length $L$ takes", "$O(L)$ time, whatever the number of words", ["$O(n)$", "$O(\\log n)$", "$O(n^2)$"], "One edge per character."),
        mc("Key ideas", "Autocomplete is easy with a trie because", "all words with a prefix lie in one subtree", ["it sorts the words", "it hashes them", "it uses no memory"], "Walk the prefix, then collect."),
        mc("Key ideas", "A suffix array lists", "the starting positions of all suffixes in sorted order", ["all words of a dictionary", "all prefixes", "the characters of the text"], "Sorted by the suffix text."),
        mc("Worked examples", "The trie for `tea`, `ted`, `ten`, `to`, `inn` has", "$10$ nodes including the root", ["$14$ nodes", "$5$ nodes", "$26$ nodes"], "`t` and `te` are shared."),
        mc("Worked examples", "The suffix array of `banana` is", "$[5,3,1,0,4,2]$", ["$[0,1,2,3,4,5]$", "$[5,4,3,2,1,0]$", "$[0,2,4,1,3,5]$"], "Sorted: a, ana, anana, banana, na, nana."),
        mc("Worked examples", "The number of distinct substrings of `banana` is", "$15$", ["$21$", "$6$", "$12$"], "$21-6$."),
        mc("Theory and proofs", "A trie is better than a hash table when you need", "prefix queries and sorted order", ["only exact lookups", "the smallest memory", "no pointers"], "Hash tables cannot list by prefix."),
        mc("Theory and proofs", "Routers use a bitwise trie to find", "the longest matching address prefix", ["the shortest route", "the biggest packet", "the fastest cable"], "More specific routes win."),
        mc("Theory and proofs", "Searching for a pattern of length $m$ in a suffix array costs", "$O(m\\log n)$", ["$O(m)$ always", "$O(n)$", "$O(n^2)$"], "Binary search with string comparisons.", true),
        mc("Common mistakes", "Without an end-of-word flag, a trie cannot tell", "the stored word `to` from the prefix of `top`", ["letters apart", "capital letters", "the root"], "Both end at the node `to`."),
        mc("Common mistakes", "A full $26$-pointer array in each node", "wastes memory when most children are missing", ["saves memory", "is required", "speeds up inserts only"], "Use maps or compression."),
        mc("Common mistakes", "For exact-match lookups only, usually the best choice is", "a hash table", ["a trie", "a suffix tree", "a heap"], "Smaller and simpler.", true),
        mc("Quick reference", "A compressed (radix) trie", "merges chains of single-child nodes into one labeled edge", ["stores numbers", "removes the root", "sorts the words"], "Nodes are $O(\\text{strings})$."),
        mc("Quick reference", "Aho-Corasick searches a text for", "many patterns at once in linear time", ["one pattern only", "the longest word", "palindromes"], "Failure links on a trie."),
      ],
    },
  );

  // ---------------------------------------------------------------- diagrams
  // The example graph with its adjacency matrix and adjacency lists.
  const graphViews = (() => {
    const pos = [[40, 58], [100, 28], [100, 100], [160, 64], [210, 64]];
    const edges = [[0, 1], [0, 2], [1, 2], [1, 3], [2, 3], [3, 4]];
    const matrix = [[0, 1, 1, 0, 0], [1, 0, 1, 1, 0], [1, 1, 0, 1, 0], [0, 1, 1, 0, 1], [0, 0, 0, 1, 0]];
    let inner = text(20, 16, "graph (E = 6)", label("fg-tb", "start", 12)) + text(260, 16, "adjacency matrix (25 entries)", label("fg-tb", "start", 12));
    edges.forEach(([a, b]) => { inner += line(pos[a][0], pos[a][1] + 20, pos[b][0], pos[b][1] + 20, "fg-ink"); });
    pos.forEach(([x, y], i) => { inner += circle(x, y + 20, 14, "fg-fill-a") + text(x, y + 25, String(i), label("fg-ta", "middle", 12)); });
    matrix.forEach((row, r) => row.forEach((v, c) => { inner += rect(290 + c * 26, 26 + r * 22, 24, 20, v ? "fg-fill-b" : "fg-fill-c", 3) + text(302 + c * 26, 41 + r * 22, String(v), label("fg-t", "middle", 11)); }));
    [0, 1, 2, 3, 4].forEach((i) => { inner += text(302 + i * 26, 148, String(i), label("fg-tm", "middle", 10)); });
    const lists = ["0: 1, 2", "1: 0, 2, 3", "2: 0, 1, 3", "3: 1, 2, 4", "4: 3"];
    inner += text(20, 166, "adjacency lists (12 = 2E entries)", label("fg-tb", "start", 12));
    lists.forEach((s, i) => { inner += text(24 + (i % 3) * 120, 186 + Math.floor(i / 3) * 20, s, label("fg-t", "start", 12)); });
    return FG.svg(inner, "A graph with five vertices and six edges, its five by five adjacency matrix of zeros and ones, and its adjacency lists holding twelve neighbor entries", { w: 480, h: 232 });
  })();
  // Space needed for sparse graphs: matrix versus lists.
  const graphSpace = (() => {
    const rows = [["V = 1,000 (E = 4,000)", 1e6, 9000], ["V = 100,000 (E = 400,000)", 1e10, 9e5], ["V = 1 billion (E = 100 billion)", 1e18, 2e11]];
    const scale = 15;
    let inner = text(20, 18, "entries needed (bar length = log₁₀)", label("fg-tm", "start", 11));
    rows.forEach(([name, matrix, list], i) => {
      const y = 32 + i * 62;
      inner += text(20, y + 10, name, label("fg-t", "start", 12));
      inner += rect(20, y + 16, Math.log10(matrix) * scale, 14, "fg-fill-b", 3) + text(26 + Math.log10(matrix) * scale, y + 28, `matrix V² = ${matrix.toExponential(0).replace("e+", "×10^")}`, label("fg-tm", "start", 10));
      inner += rect(20, y + 34, Math.log10(list) * scale, 14, "fg-fill-a", 3) + text(26 + Math.log10(list) * scale, y + 46, `lists V + 2E = ${list.toExponential(1).replace("e+", "×10^")}`, label("fg-tm", "start", 10));
    });
    return FG.svg(inner, "Bars on a logarithmic scale comparing the entries needed by an adjacency matrix and by adjacency lists for sparse graphs of one thousand, one hundred thousand and one billion vertices; lists need vastly fewer", { w: 480, h: 226 });
  })();
  FIGURES["graph-representations-adjacency-matrix-list"] = [
    { section: "Key ideas", caption: "The same graph as a picture, a matrix and neighbor lists.", svg: graphViews },
    { section: "Worked examples", caption: "For sparse graphs the matrix's V² entries explode, while lists grow with V + 2E.", svg: graphSpace },
  ];

  // The trie for tea, ted, ten, to, inn (nodes that end a word are orange).
  const trieDiagram = (() => {
    const nodeAt = (x, y, ch, end) => circle(x, y, 14, end ? "fg-fill-b" : "fg-fill-a") + text(x, y + 4, ch, label("fg-ta", "middle", 13));
    return FG.svg(
      line(200, 30, 120, 76, "fg-ink") + line(200, 30, 320, 76, "fg-ink") +
      line(120, 76, 80, 126, "fg-ink") + line(120, 76, 180, 126, "fg-ink") +
      line(80, 126, 50, 176, "fg-ink") + line(80, 126, 80, 176, "fg-ink") + line(80, 126, 110, 176, "fg-ink") +
      line(320, 76, 320, 126, "fg-ink") + line(320, 126, 320, 176, "fg-ink") +
      nodeAt(200, 24, "·", false) + nodeAt(120, 76, "t", false) + nodeAt(320, 76, "i", false) +
      nodeAt(80, 126, "e", false) + nodeAt(180, 126, "o", true) +
      nodeAt(50, 176, "a", true) + nodeAt(80, 176, "d", true) + nodeAt(110, 176, "n", true) +
      nodeAt(320, 126, "n", false) + nodeAt(320, 176, "n", true) +
      text(352, 96, "orange: a word", label("fg-tb", "start", 11)) + text(352, 110, "ends here", label("fg-tb", "start", 11)) + text(352, 134, "tea, ted, ten,", label("fg-t", "start", 11)) + text(352, 148, "to, inn", label("fg-t", "start", 11)) +
      text(352, 172, "10 nodes for 14", label("fg-tm", "start", 11)) + text(352, 186, "letters (t, te shared)", label("fg-tm", "start", 10)),
      "A trie holding the words tea, ted, ten, to and inn: the root has branches t and i; t leads to e and o; e leads to a, d and n; i leads to n and then n; nodes that end a word are highlighted", { w: 480, h: 200 });
  })();
  // The suffix array of banana with the sorted suffixes and LCP values.
  const suffixTable = (() => {
    const sa = [5, 3, 1, 0, 4, 2];
    const text0 = "banana";
    const lcp = [0, 1, 3, 0, 0, 2];
    let inner = text(24, 18, "position", label("fg-tb", "start", 12)) + text(120, 18, "sorted suffix", label("fg-tb", "start", 12)) + text(250, 18, "LCP with the one above", label("fg-tb", "start", 12));
    sa.forEach((p, i) => {
      const y = 28 + i * 28;
      inner += rect(14, y, 452, 24, i % 2 ? "fg-fill-a" : "fg-fill-c", 4) + text(40, y + 17, String(p), label("fg-ta", "middle", 13)) + text(120, y + 17, text0.slice(p), label("fg-t", "start", 13)) + text(280, y + 17, i === 0 ? "—" : String(lcp[i]), label("fg-ta", "middle", 13));
    });
    inner += text(240, 214, "suffix array = [5, 3, 1, 0, 4, 2];  distinct substrings = 21 − (1+3+0+0+2) = 15", label("fg-ta", "middle", 12));
    return FG.svg(inner, "The six suffixes of banana listed in sorted order with their starting positions 5, 3, 1, 0, 4, 2 and the longest common prefix lengths 1, 3, 0, 0, 2 between neighbors", { w: 480, h: 230 });
  })();
  FIGURES["tries-and-suffix-arrays-string-structures"] = [
    { section: "Key ideas", caption: "Words that share a prefix share a path; a flag marks where a word ends.", svg: trieDiagram },
    { section: "Worked examples", caption: "A suffix array sorts all suffixes; neighboring common prefixes (LCP) count distinct substrings.", svg: suffixTable },
  ];
})();
