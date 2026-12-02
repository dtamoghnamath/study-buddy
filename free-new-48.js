// Free-response questions for guides added after the first library (batch 48: computer science, undergraduate, data structures).

(() => {
  Object.assign(FREE_RESPONSE, {
    "balanced-search-trees-avl-red-black-b-trees": [
      fr(
        "(a) Insert $3,2,1,4,5,6,7$ one at a time into an AVL tree, saying which rotation fixes each imbalance and giving the final tree. (b) What is the fewest nodes an AVL tree of height $5$ can have? (c) Give the red-black height bound for $n=1023$. (d) Why does a rotation not break the search-tree order?",
        "**(a)** After $3,2,1$ the root $3$ is left-left heavy: rotate right, giving root $2$ with children $1$ and $3$. Insert $4$ (right of $3$) and $5$ (right of $4$): node $3$ is right-right heavy, so rotate left, giving $4$ over $3$ and $5$, so the tree is $2(1,\\ 4(3,5))$. Insert $6$ (right of $5$): node $4$ is still balanced, but the root $2$ is now right-right heavy (its right subtree has height $2$ and its left subtree has height $0$), so rotate left at $2$: root $4$ with left $2(1,3)$ and right $5(\\cdot,6)$. Insert $7$: node $5$ is right-right heavy, rotate left to put $6$ over $5$ and $7$. The final tree is root $4$, left $2(1,3)$, right $6(5,7)$: a perfect tree of height $2$.",
        "**(b)** $N(h)=N(h-1)+N(h-2)+1$ with $N(0)=1$, $N(1)=2$: $N(2)=4$, $N(3)=7$, $N(4)=12$, $N(5)=20$. So at least $20$ nodes.",
        "**(c)** The height is at most $2\\log_2(n+1)=2\\log_21024=20$.",
        "**(d)** A rotation only moves a subtree from one side of a node to the other in a way that keeps the in-order sequence the same: before and after a left rotation at $x$ with right child $y$, the order is (left subtree of $x$), $x$, (left subtree of $y$), $y$, (right subtree of $y$). Since search order depends only on the in-order sequence, searches still work.",
      ),
      fr(
        "(a) Insert $10,30,20$ into an AVL tree. Which imbalance occurs and what is the result? (b) A B-tree with minimum degree $t=2$ (nodes hold $1$ to $3$ keys) receives $1,2,3,4$. Show the tree. (c) A database index has $10^6$ keys and a B-tree of minimum degree $50$. How many levels at most? (d) Why do databases use B-trees instead of AVL trees?",
        "**(a)** After $10,30$, inserting $20$ makes node $10$ right-heavy, but its right child $30$ is left-heavy: a **right-left** case. Rotate right at $30$ (making $20$ the right child, with $30$ below it), then rotate left at $10$. The result has $20$ at the root with children $10$ and $30$.",
        "**(b)** After $1,2,3$ the root is the full node $[1,2,3]$. To insert $4$, the full node is split: its median $2$ moves up to become a new root, with children $[1]$ and $[3]$, and then $4$ is added to the right child: root $[2]$, children $[1]$ and $[3,4]$. All leaves are at the same depth.",
        "**(c)** The height is at most $\\log_{50}\\frac{10^6+1}{2}\\approx\\log_{50}5\\times10^5=3.35$, so at most $3$ levels below the root, about $4$ levels in all (and a lookup reads about $4$ nodes). A balanced binary tree would need about $20$ levels.",
        "**(d)** The cost that matters on disk is the number of **blocks read**, not comparisons. A B-tree node is sized to a disk block and holds many keys, so the tree is very shallow ($4$ block reads instead of about $20$), and the top levels can be kept in memory. An AVL tree has one key per node, so a lookup could touch $20$ separate blocks.",
      ),
    ],
    "heaps-and-priority-queues": [
      fr(
        "A min-heap is stored as the array $[4,9,6,12,10,8]$. (a) Insert $3$ and show the array. (b) Perform one extract-min on the result and show the array. (c) Build a min-heap from $[7,2,9,4,1,8]$ and count the swaps. (d) For $n$ items, why is build-heap $O(n)$ even though each sift-down is $O(\\log n)$?",
        "**(a)** Append $3$: $[4,9,6,12,10,8,3]$ (index $6$). Its parent is index $2$ (value $6>3$): swap, $[4,9,3,12,10,8,6]$. Its parent is index $0$ (value $4>3$): swap, $[3,9,4,12,10,8,6]$.",
        "**(b)** Remove the root $3$ and move the last item $6$ to the root: $[6,9,4,12,10,8]$. The children of the root are $9$ and $4$; swap with the smaller, $4$: $[4,9,6,12,10,8]$. The children of index $2$ are index $5$ ($8$) only, and $8>6$, so stop. Result $[4,9,6,12,10,8]$ (the original heap).",
        "**(c)** Sift down from the last internal node (index $2$) to index $0$. Index $2$ ($9$) has children $8$ at index $5$ only: swap, $[7,2,8,4,1,9]$. Index $1$ ($2$) has children $4$ and $1$: swap with $1$, $[7,1,8,4,2,9]$. Index $0$ ($7$) has children $1$ and $8$: swap with $1$, $[1,7,8,4,2,9]$, then $7$ has children $4$ and $2$ at indexes $3,4$: swap with $2$, $[1,2,8,4,7,9]$. That is $4$ swaps, and the heap is $[1,2,8,4,7,9]$.",
        "**(d)** A sift-down from height $k$ costs at most $k$ swaps, and there are at most $n/2^{k+1}$ nodes at height $k$ (half of the nodes are leaves with $k=0$, a quarter have $k=1$, and so on). The total is $\\sum_kk\\cdot\\frac{n}{2^{k+1}}=n\\sum_k\\frac{k}{2^{k+1}}=n$, so linear. Treating every node as costing $\\log n$ overestimates, since most nodes are near the bottom.",
      ),
      fr(
        "(a) Find the $100$ largest of $10^7$ numbers using a heap: what heap, how many steps, and how does it compare with sorting? (b) Merge $4$ sorted lists totaling $10^6$ items with a heap: what is the cost? (c) Dijkstra's algorithm with a binary heap on $V=10^4$ vertices and $E=5\\times10^4$ edges: estimate the work. (d) Why is the array of a heap not sorted, and why is that acceptable?",
        "**(a)** A **min-heap of size $100$**: for each of the $10^7$ numbers, compare with the heap's minimum and, if larger, replace the minimum. Each step costs $O(\\log100)\\approx6.6$, so about $10^7\\times6.6=6.6\\times10^7$ steps. Sorting everything takes about $n\\log_2n=10^7\\times23.3=2.3\\times10^8$, so the heap is $3.5$ times less work (and uses only $100$ items of memory).",
        "**(b)** Keep a heap with the current front item of each list ($k=4$ items). Each of the $N=10^6$ outputs costs one extract-min and one insert, $O(\\log4)=2$ comparisons, so $O(N\\log k)\\approx2\\times10^6$ steps.",
        "**(c)** The bound $(V+E)\\log_2V=(6\\times10^4)\\times13.3\\approx8\\times10^5$ heap operations' worth of steps, which runs in a fraction of a second. A matrix-based version would need about $V^2=10^8$.",
        "**(d)** The heap property only relates each node to its children, so siblings and cousins are in no particular order; for example $[1,4,2,9,6,7,3]$ is a valid min-heap but unsorted. That is acceptable because the structure only has to provide the minimum quickly, and doing less ordering work is exactly why insertion and extraction are $O(\\log n)$ and build-heap is $O(n)$, whereas keeping a fully sorted list costs $O(n)$ per insertion.",
      ),
    ],
    "graph-representations-adjacency-matrix-list": [
      fr(
        "A graph has vertices $0$ to $5$ and edges $01,02,12,23,34,35,45$. (a) Write the degrees and check the handshaking lemma. (b) How many entries are in the adjacency matrix and in the adjacency lists? (c) Use $\\operatorname{trace}(A^3)$ to count the triangles. (d) What are the costs of BFS with lists and with a matrix?",
        "**(a)** The degrees are $0{:}2$, $1{:}2$, $2{:}3$, $3{:}3$, $4{:}2$, $5{:}2$. The sum is $14=2\\times7=2E$ ✓.",
        "**(b)** The matrix has $6\\times6=36$ entries (of which $14$ are $1$). The adjacency lists hold $2E=14$ neighbor entries, plus $6$ list headers.",
        "**(c)** The triangles are $\\{0,1,2\\}$ and $\\{3,4,5\\}$. Computing the matrix cube gives $\\operatorname{trace}(A^3)=12$, and $\\frac{12}{6}=2$ triangles ✓ (each triangle contributes $6$: two directions from each of three vertices).",
        "**(d)** With lists BFS costs $O(V+E)=O(6+7)$; with a matrix it costs $O(V^2)=O(36)$ because finding the neighbors of each vertex scans a row of length $V$. For large sparse graphs the difference is enormous.",
      ),
      fr(
        "A road map has $V=10^6$ intersections and $E=3\\times10^6$ roads. (a) How many entries does an adjacency matrix need, and an adjacency list? (b) Describe the CSR arrays and their sizes. (c) For $V=1000$, at what number of edges does a bit-matrix become smaller than $4$-byte neighbor lists? (d) For the path $a-b-c$, what does the matrix $A^2$ tell you?",
        "**(a)** The matrix needs $V^2=10^{12}$ entries, which is impractical. The adjacency lists need $V+2E=1+6=7\\times10^6$ entries (about $28$ MB at $4$ bytes each).",
        "**(b)** CSR uses a `neighbors` array of length $2E=6\\times10^6$ (all neighbor lists back to back) and an `offsets` array of length $V+1=1{,}000{,}001$; vertex $v$'s neighbors are `neighbors[offsets[v]:offsets[v+1]]`. The total is $7{,}000{,}001$ integers in two contiguous arrays.",
        "**(c)** The bit-matrix uses $V^2/8$ bytes and the lists use $4\\times2E=8E$ bytes, so the matrix is smaller when $V^2/8<8E$, that is $E>V^2/64=15{,}625$ edges (about $3\\%$ of the $499{,}500$ possible edges).",
        "**(d)** The matrix is $\\begin{pmatrix}0&1&0\\\\1&0&1\\\\0&1&0\\end{pmatrix}$ and $A^2=\\begin{pmatrix}1&0&1\\\\0&2&0\\\\1&0&1\\end{pmatrix}$. Entry $(a,c)=1$ means one walk of length $2$ from $a$ to $c$ (through $b$); the diagonal entry for $b$ is $2$ (the degree of $b$: $b-a-b$ and $b-c-b$); $(a,b)=0$ because no walk of length $2$ joins them.",
      ),
    ],
    "tries-and-suffix-arrays-string-structures": [
      fr(
        "(a) Build a trie for `car`, `cart`, `care`, `cat`, `dog` and count the nodes (including the root). (b) List the autocomplete results for the prefix `car` and say what the cost depends on. (c) Compare the cost of searching for an $8$-letter word among $10^6$ words in a trie and in a balanced BST. (d) Why must nodes carry an end-of-word flag?",
        "**(a)** The paths are: `c`, `a`, `r` (shared by `car`, `cart`, `care`), then `t` and `e` under `r`; `t` under `a` for `cat`; and `d`, `o`, `g` for `dog`. Nodes: root, `c`, `a`, `r`, `t`, `e`, `t` (for `cat`), `d`, `o`, `g`: $10$ nodes for $17$ letters.",
        "**(b)** Walk `c`, `a`, `r` ($3$ steps) and collect the subtree: `car` (flag set at `r`), `cart`, `care`. The cost is the prefix length plus the size of the subtree visited, so it depends on the number of results, not on the total number of words.",
        "**(c)** A trie takes $8$ steps whatever the number of words. A balanced BST needs about $\\log_2(10^6)\\approx20$ comparisons, each of which may read up to $8$ characters, so up to about $160$ character comparisons.",
        "**(d)** A node may be a complete word and also a prefix of longer words (`car` is a word and a prefix of `cart`). Without a flag, the structure could not tell whether `car` was stored or is merely on the way to `cart`.",
      ),
      fr(
        "For the string `abaab`: (a) List its suffixes and the suffix array. (b) Give the LCP values between neighbors in the sorted list. (c) How many distinct substrings does it have, and how do you get that from the LCP array? (d) Use the suffix array to find where `ab` occurs.",
        "**(a)** The suffixes are $0{:}$`abaab`, $1{:}$`baab`, $2{:}$`aab`, $3{:}$`ab`, $4{:}$`b`. Sorted: `aab`(2), `ab`(3), `abaab`(0), `b`(4), `baab`(1). The suffix array is $[2,3,0,4,1]$.",
        "**(b)** `aab`/`ab` share $1$ (`a`); `ab`/`abaab` share $2$ (`ab`); `abaab`/`b` share $0$; `b`/`baab` share $1$ (`b`). The LCP array is $[1,2,0,1]$.",
        "**(c)** The string has $n=5$ characters and $\\frac{n(n+1)}{2}=15$ suffix prefixes in all. Subtracting the repeats counted by the LCP values: $15-(1+2+0+1)=11$ distinct substrings.",
        "**(d)** Binary search the sorted suffixes for those that start with `ab`: `ab` (position $3$ in the array) and `abaab` (position $0$ in the text). So `ab` occurs at text positions $3$ and $0$. The binary search costs $O(m\\log n)$ comparisons for a pattern of length $m$.",
      ),
    ],
  });
})();
