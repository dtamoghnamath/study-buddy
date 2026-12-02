// Built-in topics (Computer Science, undergraduate, batch 2: data structures): balanced search
// trees, heaps and priority queues.
(() => {
  const { text, line, arrow, rect, circle } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const python = (...lines) => "```python\n" + lines.join("\n") + "\n```";

  TOPICS.push(
    {
      id: "balanced-search-trees-avl-red-black-b-trees",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "Balanced Search Trees: AVL, Red-Black and B-Trees",
      keywords: ["balanced binary search tree", "avl tree rotations", "red black tree properties", "b tree and b plus tree", "tree rotation preserves order", "height of a balanced tree", "self balancing search tree", "avl balance factor", "binary search tree worst case height", "b trees for databases and file systems", "what is an avl tree", "what is a red black tree", "what is a b tree", "how do tree rotations work", "how do avl trees work", "why do databases use b trees"],
      intro: [
        "A **binary search tree** (BST) keeps keys so that everything in a node's left subtree is smaller and everything in its right subtree is larger. Search, insert and delete walk down one path, so they cost $O(h)$ where $h$ is the tree's **height**. The trouble is that the height depends on the insertion order: inserting keys already in sorted order makes a chain of height $n-1$, and every operation costs $O(n)$.",
        "A **self-balancing** search tree repairs its shape after each insertion or deletion so that the height stays $O(\\log n)$, guaranteeing $O(\\log n)$ for every operation. The repair uses **rotations**, local rearrangements that change the shape but keep the in-order sequence of keys.",
        "The three structures to know are the **AVL tree** (strictly height-balanced), the **red-black tree** (a looser balance with cheaper updates, used in many language libraries) and the **B-tree** (many keys per node, designed for disks and databases).",
      ],
      key: [
        "**AVL tree:** for every node, the heights of its left and right subtrees differ by at most $1$. After an insertion, walk back up and fix the first node whose **balance factor** is $\\pm2$ by one or two rotations. Height $\\leq1.44\\log_2(n+2)$.",
        "**Rotation:** a single left or right rotation changes which node is the root of a small subtree and takes $O(1)$ time. The four imbalance cases are left-left and right-right (one rotation), and left-right and right-left (a double rotation).",
        "**Red-black tree:** each node is red or black; the root is black; a red node has only black children; every path from a node to its leaves has the same number of black nodes. These rules give height $\\leq2\\log_2(n+1)$.",
        "**B-tree** with minimum degree $t$: every node except the root has between $t-1$ and $2t-1$ keys; all leaves are at the same depth. Height $\\leq\\log_t\\frac{n+1}{2}$. One node is sized to one disk block.",
        "**Costs:** all three give $O(\\log n)$ search, insert and delete in the worst case. Red-black insertion needs at most two rotations and deletion at most three, so updates are cheap.",
        "**In practice:** C++ `std::map` and Java `TreeMap` are typically red-black trees; databases and file systems use B-trees or B+ trees.",
      ],
      theory: [
        "**Why balance matters.** A BST built from random insertions has expected height about $O(\\log n)$, but real data is often ordered (timestamps, IDs), which is the worst case. A guarantee is worth more than an average, so production code uses balanced trees.",
        "**AVL versus red-black.** AVL trees are more rigidly balanced, so lookups are slightly faster; red-black trees do less rebalancing work per update, so they win for write-heavy workloads. Both have the same asymptotic costs.",
        "**Why B-trees for disks.** Reading a disk block takes milliseconds, so the cost to minimize is the **number of blocks read**. Packing hundreds of keys into a node makes the tree very **wide** and **shallow**: with a branching factor near $100$, a billion keys need only about $5$ levels, compared with $30$ for a binary tree.",
        "**Alternatives.** **Treaps** and **skip lists** use randomness to stay balanced with simpler code. **Splay trees** move recently used nodes to the root and give good **amortized** performance. Functional programming languages use persistent balanced trees that share structure between versions.",
      ],
      proofs: [
        "**The degenerate tree.** Inserting $1,2,3,\\dots,n$ in order into an unbalanced BST puts each key as the right child of the previous one: the tree is a path of height $n-1$, and searching for the largest key takes $n$ comparisons. An AVL tree holding the same keys has height about $\\log_2n$.",
        "**Rotations preserve the order.** In a left rotation at $x$ with right child $y$ (subtrees $A$ left of $x$, $B$ between, $C$ right of $y$), the in-order sequence before is $A,x,B,y,C$. After the rotation $y$ is the root with left child $x$ (holding $A$ and $B$) and right subtree $C$, and the in-order sequence is still $A,x,B,y,C$. Only the shape changed.\n" + python("def rotate_left(x):", "    y = x.right", "    x.right = y.left", "    y.left = x", "    update_height(x)", "    update_height(y)", "    return y   # new root of this subtree"),
        "**Tracing AVL insertions.** Insert $10,20,30,40,50,25$. After $10,20,30$ the root $10$ has balance factor $-2$ (right-right), so rotate left: root $20$ with children $10$ and $30$. Insert $40$ (right of $30$) and $50$ (right of $40$): node $30$ is now unbalanced, rotate left to put $40$ over $30$ and $50$. Insert $25$: it goes left of $30$ under $40$, which makes the root $20$ unbalanced in a right-left pattern, fixed by a double rotation. The final tree has root $30$, with left subtree $20$ (children $10$ and $25$) and right subtree $40$ (right child $50$), height $2$.",
        "**AVL height bound.** Let $N(h)$ be the fewest nodes in an AVL tree of height $h$. The tree has a root, a subtree of height $h-1$ and one of height at least $h-2$, so $N(h)=N(h-1)+N(h-2)+1$ with $N(0)=1$, $N(1)=2$. This gives $1,2,4,7,12,20,33,54,\\dots$, which is a Fibonacci sequence minus one: $N(h)=F_{h+3}-1\\geq\\varphi^h$ with $\\varphi=1.618$. So $n\\geq\\varphi^h$ and $h\\leq\\log_\\varphi n=1.44\\log_2n$. For $n=10^6$: $N(27)=832{,}039\\leq10^6<N(28)=1{,}346{,}268$, so the height is at most $27$ (an ideal tree has $19$).",
        "**Red-black height bound.** Let $bh$ be the black-height of the root (the number of black nodes on any root-to-leaf path). Because a red node cannot have a red child, at least half the nodes on any path are black, so $bh\\geq h/2$. A subtree with black-height $bh$ has at least $2^{bh}-1$ nodes, so $n\\geq2^{h/2}-1$ and $h\\leq2\\log_2(n+1)$. For $n=10^6$ that is at most $39$.",
        "**B-tree depth.** In a B-tree with minimum degree $t=100$, every internal node has at least $100$ children (except the root), so level $i$ holds at least $2\\cdot100^{i-1}$ children below the root. With $n=10^9$ keys, the height is at most $\\log_{100}\\frac{10^9+1}{2}\\approx4.4$: a lookup reads about $5$ blocks. A binary tree would need about $30$ levels, so up to $30$ disk reads.",
        "**Insertion cost.** AVL insertion walks down $O(\\log n)$ nodes, then back up updating heights, performing at most one single or double rotation (each $O(1)$). The total is $O(\\log n)$. For a B-tree, a full node is **split** into two and its median key moves up to the parent, and splits cascade at most to the root, costing $O(t\\log_tn)$.",
      ],
      example: [
        "**A phone book index.** A database with $10^9$ rows indexes a column with a B+ tree whose nodes hold $100$ keys. A query for one row reads about $5$ nodes (the top levels are usually cached in memory, so often only $1$ or $2$ disk reads).",
        "**An ordered map.** A program keeps events sorted by timestamp. A red-black tree supports insert, delete, find-next and range queries all in $O(\\log n)$, which a hash table cannot do for ranges.",
        "**The Linux scheduler.** The Completely Fair Scheduler keeps runnable processes in a red-black tree ordered by how much CPU time each has used, so it can pick the neediest process in $O(\\log n)$.",
      ],
      mistakes: [
        "Assuming a plain BST has $O(\\log n)$ operations. It does only for balanced input.",
        "Rotating the wrong way, or doing a single rotation in a left-right or right-left case, which does not fix the imbalance.",
        "Forgetting to update heights (or colors) after a rotation.",
        "Thinking red-black trees are perfectly balanced. Their longest path can be twice the shortest.",
        "Using a B-tree for small in-memory data, where a binary tree or a hash table is simpler and faster.",
      ],
      formulas: [
        "AVL: $|h_L-h_R|\\leq1$; height $\\leq1.44\\log_2(n+2)$",
        "red-black: height $\\leq2\\log_2(n+1)$",
        "B-tree: height $\\leq\\log_t\\frac{n+1}{2}$",
        "minimum AVL size: $N(h)=N(h-1)+N(h-2)+1$",
        "rotation: $O(1)$, keeps the in-order sequence",
      ],
      deep: {
        intro: [
          "**B+ trees.** Databases use B+ trees: all records live in the **leaves**, which are linked in a list, and internal nodes hold only keys for routing. Range scans follow the leaf links without climbing back up, and the internal nodes are smaller, so more of them fit in memory.",
          "**Left-leaning red-black trees and 2-3 trees.** A red-black tree is a binary encoding of a **2-3-4 tree**: a red node is glued to its parent to form a bigger node. This explains the rules and shows why the balance is equivalent to all leaves being at the same depth in the 2-3-4 tree.",
          "**Amortized analysis of splay trees.** A splay tree rotates every accessed node to the root. A single operation may cost $O(n)$, but any sequence of $m$ operations costs $O(m\\log n)$, so the **amortized** cost is $O(\\log n)$, and it adapts to access patterns.",
        ],
        key: [
          "**B+ tree:** data in linked leaves, keys only in internal nodes.",
          "**2-3-4 tree equivalence:** red links glue nodes together.",
          "**Splay tree:** amortized $O(\\log n)$ by moving accessed nodes to the root.",
        ],
        example: [
          "**Range query.** Finding all keys between $A$ and $B$ in a B+ tree costs $O(\\log n)$ to reach $A$'s leaf plus the number of results, by following leaf links.",
          "**Fan-out.** With $8$ KB blocks and $12$-byte keys and pointers, a node holds about $680$ children; $10^9$ keys then need only $\\log_{680}10^9\\approx3.2$, so about $4$ levels.",
          "**Splay.** Repeatedly accessing the same key makes it the root, so its later accesses cost $O(1)$.",
        ],
        mistakes: [
          "Treating amortized $O(\\log n)$ as a per-operation guarantee.",
          "Choosing the node size of a B-tree without relating it to the disk block size.",
          "Confusing B-trees with binary trees: the \"B\" does not stand for binary.",
        ],
        formulas: [
          "B+ range scan: $O(\\log n+k)$ for $k$ results",
          "fan-out $\\approx\\frac{\\text{block size}}{\\text{key}+\\text{pointer}}$",
          "splay: $m$ operations cost $O(m\\log n)$ total",
        ],
      },
      quiz: [
        mc("Basics", "The cost of searching a BST is $O(h)$, where $h$ is", "the height of the tree", ["the number of leaves", "the largest key", "the number of rotations"], "One root-to-leaf path."),
        mc("Basics", "Inserting keys in sorted order into an unbalanced BST gives", "a chain of height $n-1$", ["a perfectly balanced tree", "a tree of height $\\log n$", "an empty tree"], "Each key goes to the right."),
        mc("Key ideas", "In an AVL tree the heights of a node's two subtrees differ by at most", "$1$", ["$0$", "$2$", "$\\log n$"], "Otherwise a rotation fixes it."),
        mc("Key ideas", "A rotation takes time", "$O(1)$", ["$O(\\log n)$", "$O(n)$", "$O(n^2)$"], "It changes a few pointers."),
        mc("Worked examples", "After inserting $10,20,30$ into an AVL tree, the root is", "$20$", ["$10$", "$30$", "$40$"], "A left rotation at $10$."),
        mc("Worked examples", "For $n=10^6$, an AVL tree has height at most about", "$27$", ["$7$", "$100$", "$1000$"], "$N(28)>10^6$."),
        mc("Worked examples", "About how many levels does a B-tree with branching factor near $100$ need for $10^9$ keys?", "about $5$", ["about $30$", "about $500$", "about $1$"], "$\\log_{100}10^9\\approx4.5$.", true),
        mc("Theory and proofs", "A rotation preserves", "the in-order sequence of keys", ["the height of every node", "the colors of nodes", "the root"], "Only the shape changes."),
        mc("Theory and proofs", "The red-black height bound is $2\\log_2(n+1)$ because", "black-height is at least half the height, and a subtree with black-height $b$ has at least $2^b-1$ nodes", ["every node is black", "the tree is complete", "there are no red nodes"], "Red nodes cannot be adjacent."),
        mc("Theory and proofs", "The minimum node count of an AVL tree of height $h$ satisfies", "$N(h)=N(h-1)+N(h-2)+1$", ["$N(h)=2N(h-1)$", "$N(h)=N(h-1)+1$", "$N(h)=h^2$"], "A Fibonacci-like recurrence.", true),
        mc("Common mistakes", "A plain BST is guaranteed to have $O(\\log n)$ operations", "only if it happens to stay balanced", ["always", "never", "only for strings"], "A self-balancing tree guarantees it."),
        mc("Common mistakes", "In a left-right imbalance, the fix is", "a double rotation", ["a single left rotation", "deleting the root", "doing nothing"], "Rotate the child first."),
        mc("Common mistakes", "Red-black trees are", "less strictly balanced than AVL trees", ["perfectly balanced", "unbalanced", "only used for disks"], "Longest path at most twice the shortest.", true),
        mc("Quick reference", "B-trees are designed to", "minimize disk block reads with wide, shallow nodes", ["use as little memory as possible", "store only two keys per node", "avoid sorting"], "One node per disk block."),
        mc("Quick reference", "Red-black insertion needs at most", "two rotations", ["one rotation only", "$\\log n$ rotations", "$n$ rotations"], "Plus recoloring."),
      ],
    },
    {
      id: "heaps-and-priority-queues",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "Heaps and Priority Queues",
      keywords: ["binary heap data structure", "priority queue abstract data type", "heap sift up and sift down", "build heap in linear time", "heapsort algorithm", "array representation of a heap", "min heap and max heap", "extract min from a heap", "top k elements with a heap", "heap property parent smaller than children", "what is a heap", "what is a priority queue", "how does a heap work", "how does heapsort work", "what is a min heap", "heap sort"],
      intro: [
        "A **priority queue** is a collection that supports two main operations: **insert** an item with a priority, and **extract** the item with the highest priority (or lowest). It models things like a hospital emergency room, a task scheduler or an event simulation, where the next item to handle is the most urgent, not the oldest.",
        "A **binary heap** is the standard way to build one. It is a **complete binary tree** (every level full except possibly the last, which fills from the left) in which each node's key is no larger than its children's keys (a **min-heap**) or no smaller (a **max-heap**). It is stored in a plain **array** with no pointers.",
        "A heap does not keep all items sorted, only enough order to find the minimum instantly. That weaker requirement is why it is faster to maintain than a sorted list or balanced tree.",
      ],
      key: [
        "**Heap property (min-heap):** every node's key is $\\leq$ the keys of its children. The minimum is at the root.",
        "**Array layout:** with indexes from $0$, the parent of $i$ is $\\lfloor(i-1)/2\\rfloor$ and the children are $2i+1$ and $2i+2$.",
        "**Insert:** add at the end, then **sift up**: swap with the parent while smaller. Time $O(\\log n)$.",
        "**Extract-min:** take the root, move the last item to the root, then **sift down**: swap with the smaller child while larger. Time $O(\\log n)$.",
        "**Build-heap:** turn an unsorted array into a heap by sifting down each internal node from the last to the first. Time $O(n)$, not $O(n\\log n)$.",
        "**Heapsort:** build a max-heap, then repeatedly swap the root to the end and sift down. $O(n\\log n)$ time, in place, not stable.",
      ],
      theory: [
        "**Why the array works.** Completeness means the nodes fill positions $0,1,\\dots,n-1$ in order, so the tree shape is determined by $n$, and parent and child positions can be computed arithmetically. This saves memory and is cache friendly.",
        "**Why height is logarithmic.** A complete tree with $n$ nodes has height $\\lfloor\\log_2n\\rfloor$, so each sift moves at most that far. For $n=10^6$ the height is $19$.",
        "**Priority queue versus other structures.** A sorted array gives $O(1)$ extract-min but $O(n)$ insert; an unsorted array gives $O(1)$ insert but $O(n)$ extract-min; a balanced BST gives $O(\\log n)$ for both but also supports more than is needed. A heap gives $O(\\log n)$ for both with small constants and no pointers.",
        "**Applications.** Dijkstra's shortest paths and Prim's spanning tree algorithm use a priority queue to pick the next vertex; Huffman coding repeatedly extracts the two smallest weights; event-driven simulation processes events in time order; operating systems schedule tasks by priority; and **top-$k$** problems keep a small heap of the best items seen so far.",
      ],
      proofs: [
        "**Insert with sift-up.** Insert $2$ into the min-heap $[3,5,8,9,6]$. Append: $[3,5,8,9,6,2]$ (index $5$). Its parent is index $2$ (value $8>2$): swap, giving $[3,5,2,9,6,8]$. Its new parent is index $0$ (value $3>2$): swap, giving $[2,5,3,9,6,8]$. The root has no parent, so stop. The heap property was only possibly broken along the path to the root, which is why the repair is $O(\\log n)$.",
        "**Extract-min with sift-down.** From $[2,5,3,9,6,8]$: remove $2$, move the last item $8$ to the root: $[8,5,3,9,6]$. Children of the root are $5$ and $3$; swap with the smaller ($3$): $[3,5,8,9,6]$. The children of index $2$ would be indexes $5$ and $6$, which do not exist, so stop. The minimum $2$ was returned.",
        "**Why this is correct.** Before the swap, both subtrees of the root are valid heaps. Swapping with the smaller child ensures the new root is no larger than either child, and the only subtree that may now be invalid is the one we swapped into, so we continue there. The loop invariant is \"every node except possibly the current one satisfies the heap property\".",
        "**Build-heap is $O(n)$.** Sifting down a node at height $k$ costs at most $k$ swaps. An $n$-node heap has at most $\\lceil n/2^{k+1}\\rceil$ nodes of height $k$, so the total is $\\sum_{k\\geq0}\\frac{n}{2^{k+1}}k=n\\sum_{k\\geq0}\\frac{k}{2^{k+1}}=n\\cdot1=n$, since $\\sum_{k\\geq0}k/2^{k+1}=1$. Most nodes are near the leaves and move very little. Contrast: inserting $n$ items one by one costs $O(n\\log n)$. For $[9,4,7,1,6,2,3]$, building gives $[1,4,2,9,6,7,3]$ with $4$ swaps.",
        "**Heapsort.** After building a max-heap in $O(n)$, repeat $n-1$ times: swap the root (the maximum) with the last unsorted position and sift down in the shrunken heap, costing $O(\\log n)$ each. Total $O(n)+O(n\\log n)=O(n\\log n)$, using only $O(1)$ extra space. It is slower in practice than quicksort because of poor cache behavior, but its worst case is guaranteed.\n" + python("import heapq", "", "def heapsort(items):", "    heap = list(items)", "    heapq.heapify(heap)           # O(n)", "    return [heapq.heappop(heap) for _ in range(len(heap))]", "", "print(heapsort([5, 3, 8, 1, 2]))") + "The output is `[1, 2, 3, 5, 8]`.",
        "**Top-$k$ with a heap.** To find the $k$ largest of $n$ items without sorting, keep a **min-heap of size $k$**: for each new item, if it is larger than the heap's minimum, replace the minimum. Each step costs $O(\\log k)$, so the total is $O(n\\log k)$. For $n=10^6$ and $k=10$ that is about $3.3\\times10^6$ steps, compared with $2\\times10^7$ to sort everything.",
        "**Priority queue costs compared.** For $n$ items: unsorted array, insert $O(1)$ and extract-min $O(n)$; sorted array, insert $O(n)$ and extract-min $O(1)$; binary heap, both $O(\\log n)$. For Dijkstra with $V$ vertices and $E$ edges, a binary heap gives $O((V+E)\\log V)$.",
      ],
      example: [
        "**Emergency room.** Patients are inserted with a priority (severity). The next patient is the one with the highest priority, not the longest wait, so a heap is a natural fit.",
        "**Merging sorted lists.** To merge $k$ sorted lists, keep a heap holding the current front item of each list; extract the smallest, then insert the next item from the same list. Total $O(N\\log k)$ for $N$ items.",
        "**Running median.** Keep two heaps, a max-heap for the lower half and a min-heap for the upper half; the median is at one of the roots, and insertion costs $O(\\log n)$.",
      ],
      mistakes: [
        "Believing a heap is sorted. Only the root is guaranteed to be the minimum; the array is not in sorted order.",
        "Mixing up index formulas for $0$-based and $1$-based arrays (for $1$-based arrays the children are $2i$ and $2i+1$).",
        "Searching for an arbitrary item in a heap, which takes $O(n)$ because there is no order among siblings.",
        "Using a heap when you need both the minimum and the maximum, or ordered iteration (use a balanced tree).",
        "Thinking build-heap costs $O(n\\log n)$ because each of $n/2$ sifts costs $O(\\log n)$. Most sifts are short.",
      ],
      formulas: [
        "parent $=\\lfloor(i-1)/2\\rfloor$; children $2i+1$, $2i+2$ ($0$-based)",
        "insert and extract: $O(\\log n)$; peek: $O(1)$",
        "build-heap: $O(n)$; heapsort: $O(n\\log n)$",
        "top-$k$ of $n$: $O(n\\log k)$ with a size-$k$ heap",
        "height of $n$-node heap: $\\lfloor\\log_2n\\rfloor$",
      ],
      deep: {
        intro: [
          "**$d$-ary heaps.** Allowing $d$ children per node makes the tree shallower ($\\log_dn$ levels), which speeds up sift-up (used by insert and decrease-key) at the cost of comparing $d$ children in sift-down. $d=4$ often works well in practice.",
          "**Decrease-key and Fibonacci heaps.** Dijkstra's algorithm needs to lower the priority of an item already in the queue. A binary heap does this in $O(\\log n)$; a **Fibonacci heap** achieves $O(1)$ amortized, giving Dijkstra $O(E+V\\log V)$, although its constants are high.",
          "**Mergeable heaps.** Binomial and leftist heaps support merging two heaps in $O(\\log n)$, which a binary heap cannot do faster than $O(n)$.",
        ],
        key: [
          "**$d$-ary heap:** shallower tree, wider sift-down.",
          "**Fibonacci heap:** $O(1)$ amortized decrease-key.",
          "**Mergeable heaps:** union in $O(\\log n)$.",
        ],
        example: [
          "**Shallower tree.** With $n=10^6$, a binary heap has $19$ levels and a $4$-ary heap $\\log_410^6\\approx10$.",
          "**Dijkstra with Fibonacci heaps.** For a graph with $V=10^5$ and $E=10^6$, the binary-heap bound is about $(V+E)\\log V\\approx1.9\\times10^7$, and the Fibonacci bound about $E+V\\log V\\approx2.7\\times10^6$.",
          "**Merging.** Combining two heaps of $5\\times10^5$ items with a binary heap means rebuilding: about $10^6$ steps; a leftist heap needs about $20$.",
        ],
        mistakes: [
          "Assuming a Fibonacci heap is always faster in practice; constants usually favor binary or $4$-ary heaps.",
          "Using a heap's array order as if it gave sorted output.",
          "Forgetting that decrease-key needs a way to find the item's position in the heap.",
        ],
        formulas: [
          "$d$-ary heap height: $\\log_dn$",
          "Dijkstra: $O((V+E)\\log V)$ binary heap; $O(E+V\\log V)$ Fibonacci heap",
          "merge: $O(\\log n)$ for leftist and binomial heaps",
        ],
      },
      quiz: [
        mc("Basics", "A priority queue supports", "insert and extract the highest-priority item", ["only insert", "sorting a list", "random access by index"], "The next item is the most urgent."),
        mc("Basics", "In a min-heap, the smallest key is", "at the root", ["at a leaf", "at the last index", "in the middle"], "Every parent is at most its children."),
        mc("Key ideas", "With $0$-based indexing, the children of node $i$ are at", "$2i+1$ and $2i+2$", ["$2i$ and $2i+1$", "$i+1$ and $i+2$", "$i/2$ only"], "Parent is $\\lfloor(i-1)/2\\rfloor$."),
        mc("Key ideas", "The time to insert into a binary heap is", "$O(\\log n)$", ["$O(1)$", "$O(n)$", "$O(n\\log n)$"], "Sift up along one path."),
        mc("Worked examples", "Inserting $2$ into the min-heap $[3,5,8,9,6]$ gives", "$[2,5,3,9,6,8]$", ["$[2,3,5,8,9,6]$", "$[3,5,8,9,6,2]$", "$[3,2,8,9,6,5]$"], "Swap with $8$, then $3$."),
        mc("Worked examples", "Building a heap from $[9,4,7,1,6,2,3]$ takes", "$4$ swaps and gives $[1,4,2,9,6,7,3]$", ["$0$ swaps", "$7$ swaps and gives a sorted array", "$2$ swaps"], "Sift down internal nodes from the last."),
        mc("Worked examples", "To find the $10$ largest of $10^6$ items with a heap, the cost is about", "$n\\log k$, around $3\\times10^6$ steps", ["$n^2$", "$n\\log n$, around $2\\times10^7$ steps", "$k$ steps"], "A min-heap of size $10$.", true),
        mc("Theory and proofs", "Build-heap is $O(n)$ because", "most nodes are near the leaves and sift down only a short way", ["it uses recursion", "it sorts first", "it skips half the array"], "$\\sum k/2^{k+1}=1$."),
        mc("Theory and proofs", "A complete binary tree with $n$ nodes has height", "$\\lfloor\\log_2n\\rfloor$", ["$n$", "$\\sqrt n$", "$n/2$"], "Levels fill left to right."),
        mc("Theory and proofs", "Heapsort's worst-case running time is", "$O(n\\log n)$", ["$O(n)$", "$O(n^2)$", "$O(\\log n)$"], "Build $O(n)$ plus $n$ extractions.", true),
        mc("Common mistakes", "The array of a heap is", "not necessarily sorted", ["always sorted", "sorted in reverse", "sorted by index"], "Only the root is guaranteed minimal."),
        mc("Common mistakes", "Finding an arbitrary key in a heap takes", "$O(n)$ time", ["$O(\\log n)$", "$O(1)$", "$O(n^2)$"], "No order between siblings."),
        mc("Common mistakes", "Inserting $n$ items one at a time into a heap costs", "$O(n\\log n)$, more than build-heap's $O(n)$", ["$O(n)$", "$O(\\log n)$", "$O(1)$"], "Each insertion may sift up.", true),
        mc("Quick reference", "Which uses a priority queue?", "Dijkstra's shortest-path algorithm", ["binary search", "reversing a string", "counting characters"], "It repeatedly picks the nearest vertex."),
        mc("Quick reference", "Heapsort uses extra memory of", "$O(1)$ (in place)", ["$O(n)$", "$O(n\\log n)$", "$O(n^2)$"], "It sorts within the array."),
      ],
    },
  );

  // ---------------------------------------------------------------- diagrams
  const node = (x, y, txt, cls = "fg-fill-a", r = 16) => circle(x, y, r, cls) + text(x, y + 4, txt, label("fg-ta", "middle", 12));
  // A left rotation: a right-leaning chain becomes a balanced three-node tree.
  const rotation = FG.svg(
    text(110, 18, "before: right-right imbalance", label("fg-tb", "middle", 12)) + text(370, 18, "after a left rotation at 10", label("fg-tc", "middle", 12)) +
    line(70, 52, 100, 92, "fg-ink") + line(100, 92, 130, 132, "fg-ink") +
    node(70, 46, "10", "fg-fill-b") + node(100, 92, "20") + node(130, 138, "30") +
    text(160, 52, "balance −2", label("fg-tb", "start", 11)) +
    arrow(210, 92, 270, 92, "fg-ink") + text(240, 82, "rotate", label("fg-tm", "middle", 11)) +
    line(370, 52, 330, 98, "fg-ink") + line(370, 52, 410, 98, "fg-ink") +
    node(370, 46, "20", "fg-fill-c") + node(330, 106, "10") + node(410, 106, "30") +
    text(240, 186, "Same in-order sequence 10, 20, 30; the height dropped from 2 to 1", label("fg-tm", "middle", 12)) +
    text(240, 206, "A rotation changes a few pointers: O(1)", label("fg-ta", "middle", 12)),
    "A chain 10, 20, 30 leaning right with balance minus two is turned by a left rotation into a balanced tree with 20 at the root and 10 and 30 as children", { w: 480, h: 220 });
  // Height of a tree holding one million keys under different balancing rules.
  const treeHeights = (() => {
    const rows = [["perfectly balanced", 19, "fg-fill-c", "19"], ["AVL tree (worst case)", 27, "fg-fill-a", "≤ 27"], ["red-black tree (worst case)", 39, "fg-fill-b", "≤ 39"], ["unbalanced BST, sorted input", 40, "fg-fill-d", "999,999 (bar cut off)"]];
    let inner = text(20, 18, "height of a tree holding 1,000,000 keys", label("fg-ta", "start", 13));
    rows.forEach(([name, value, cls, tag], i) => {
      const y = 34 + i * 40;
      inner += text(20, y + 12, name, label("fg-t", "start", 12)) + rect(20, y + 18, value * 8, 14, cls, 3) + text(26 + value * 8, y + 30, tag, label("fg-ta", "start", 11));
    });
    return FG.svg(inner, "Bars comparing the height of a tree holding one million keys: 19 if perfectly balanced, at most 27 for an AVL tree, at most 39 for a red-black tree, and 999,999 for an unbalanced search tree built from sorted input", { w: 480, h: 200 });
  })();
  FIGURES["balanced-search-trees-avl-red-black-b-trees"] = [
    { section: "Key ideas", caption: "A rotation rebalances locally in constant time without changing the sorted order.", svg: rotation },
    { section: "Worked examples", caption: "Balancing keeps the height of a million-key tree between 19 and about 40, instead of nearly a million.", svg: treeHeights },
  ];

  // A min-heap drawn as a tree and as an array.
  const heapTreeArray = (() => {
    const values = [2, 5, 3, 9, 6, 8];
    const pos = [[240, 30], [150, 82], [330, 82], [100, 134], [200, 134], [330, 134]];
    let inner = "";
    [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5]].forEach(([a, b]) => { inner += line(pos[a][0], pos[a][1], pos[b][0], pos[b][1], "fg-ink"); });
    values.forEach((v, i) => { inner += node(pos[i][0], pos[i][1], String(v), i === 0 ? "fg-fill-b" : "fg-fill-a"); });
    values.forEach((v, i) => { inner += rect(110 + i * 44, 176, 40, 28, i === 0 ? "fg-fill-b" : "fg-fill-a", 4) + text(130 + i * 44, 195, String(v), label("fg-ta", "middle", 13)) + text(130 + i * 44, 218, String(i), label("fg-tm", "middle", 10)); });
    inner += text(60, 195, "array", label("fg-tm", "end", 11)) + text(60, 218, "index", label("fg-tm", "end", 10));
    inner += text(430, 40, "parent of i:", label("fg-tm", "end", 11)) + text(430, 56, "⌊(i − 1) / 2⌋", label("fg-ta", "end", 12)) + text(430, 82, "children:", label("fg-tm", "end", 11)) + text(430, 98, "2i + 1, 2i + 2", label("fg-ta", "end", 12));
    return FG.svg(inner, "A min-heap holding 2, 5, 3, 9, 6, 8 shown as a complete binary tree with 2 at the root and as an array, with the index rules for parents and children", { w: 480, h: 230 });
  })();
  // Insertion with sift-up: three snapshots of the array.
  const siftUp = (() => {
    const steps = [["append 2 at the end", [3, 5, 8, 9, 6, 2], 5], ["swap with parent 8", [3, 5, 2, 9, 6, 8], 2], ["swap with parent 3: done", [2, 5, 3, 9, 6, 8], 0]];
    let inner = text(20, 18, "insert 2 into the min-heap [3, 5, 8, 9, 6]", label("fg-ta", "start", 13));
    steps.forEach(([name, values, hot], r) => {
      const y = 34 + r * 50;
      inner += text(20, y + 22, name, label("fg-t", "start", 12));
      values.forEach((v, i) => { inner += rect(220 + i * 40, y, 36, 30, i === hot ? "fg-fill-b" : "fg-fill-a", 4) + text(238 + i * 40, y + 20, String(v), label("fg-ta", "middle", 13)); });
    });
    inner += text(240, 196, "The new key climbs while it is smaller than its parent: at most log₂ n swaps", label("fg-tm", "middle", 12));
    return FG.svg(inner, "Three snapshots of an array as the key 2 is inserted into a min-heap: appended at the end, swapped with its parent 8, then swapped with its parent 3 to reach the root", { w: 480, h: 210 });
  })();
  FIGURES["heaps-and-priority-queues"] = [
    { section: "Key ideas", caption: "A heap is a complete tree stored in an array; parents and children are found by arithmetic.", svg: heapTreeArray },
    { section: "Worked examples", caption: "Insertion appends at the end and sifts up along a single path to the root.", svg: siftUp },
  ];
})();
