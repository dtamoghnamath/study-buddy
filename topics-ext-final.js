// Built-in topics: data structures, databases and SQL, computer networks, game theory, social psychology.
(() => {
  const { chart, text, line, arrow, circle, rect, poly, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "data-structures",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "Data Structures: Stacks, Queues, Hash Tables and Trees",
      keywords: ["data structures", "stack", "queue", "linked list", "hash table", "binary search tree", "heap", "array", "tree", "hashing", "lifo", "fifo", "priority queue", "binary tree", "collections"],
      theoryHeading: "Theory and proofs",
      intro: [
        "A **data structure** organizes data so that certain operations are fast. Choosing the right one often matters more than clever code.",
        "An **array** stores items in consecutive memory, so access by position is $O(1)$ but inserting in the middle is $O(n)$. A **linked list** chains nodes with pointers, so inserting at the front is $O(1)$ but searching is $O(n)$.",
        "A **stack** is last-in, first-out (**LIFO**): push and pop at one end. A **queue** is first-in, first-out (**FIFO**): enqueue at the back, dequeue from the front.",
      ],
      key: [
        "**Hash table:** a hash function turns a key into an array index, giving $O(1)$ average lookup, insert, and delete. Two keys landing on one slot is a **collision**, handled by chaining or probing.",
        "**Binary search tree (BST):** every node's left subtree has smaller keys and its right subtree larger ones. Lookup is $O(\\log n)$ if balanced, but $O(n)$ if it degenerates into a chain.",
        "**Heap:** a tree where each parent is $\\le$ its children (min-heap), giving $O(1)$ access to the minimum and $O(\\log n)$ insert and remove. It implements a **priority queue**.",
        "**Uses:** stacks handle function calls and undo, queues handle scheduling and breadth-first search, hash tables handle dictionaries, and trees handle ordered data.",
        "**Traversals:** in-order traversal of a BST visits keys in sorted order.",
      ],
      theory: [
        "**Hashing performance.** With $n$ keys in $m$ slots the load factor is $\\alpha=\\frac nm$, and with chaining the expected chain length is $\\alpha$, so operations stay $O(1)$ if $\\alpha$ is kept bounded by resizing.",
        "**Balanced trees.** AVL and red-black trees rebalance on insertion so the height stays $O(\\log n)$ in the worst case.",
        "**Abstract data types.** A stack or queue is defined by its operations, not its implementation; either can be built from an array or a linked list.",
        "**Trade-offs.** Faster lookup often costs extra memory or slower insertion, so the right choice depends on which operations dominate.",
      ],
      proofs: [
        "**Perfect binary tree size.** A tree with $h$ full levels has $1+2+4+\\cdots+2^{h-1}=2^h-1$ nodes, so $n$ nodes need about $\\log_2(n+1)$ levels.",
        "**Why a balanced BST has $O(\\log n)$ height.** Each level at most doubles the number of nodes, so $n$ nodes fit in $\\lceil\\log_2(n+1)\\rceil$ levels. For $1{,}000{,}000$ nodes that is about $20$ levels.",
        "**A BST can degenerate.** Inserting $1,2,3,4,5$ in order gives a chain of depth $5$, so lookup is $O(n)$. That is why balancing matters.",
        "**Heap in an array.** With zero-based indexing, the children of index $i$ are at $2i+1$ and $2i+2$ and its parent at $\\lfloor\\frac{i-1}{2}\\rfloor$, so no pointers are needed.",
        "**Balanced parentheses with a stack.** Push on \"(\" and pop on \")\". The string is balanced if every pop finds an item and the stack ends empty. For \"(()\" the stack ends with one item left, so it is not balanced.",
        "**Expected chain length.** With a good hash function each key is equally likely to land in any of the $m$ slots, so the average chain has $\\frac nm$ keys. With $50$ keys in $100$ slots that is $0.5$.",
      ],
      example: [
        "A browser's back button uses a stack: pages are pushed as you visit and popped as you go back.",
        "A print queue serves jobs in the order they arrive (FIFO).",
        "A hospital triage system uses a priority queue: the most urgent patient is served first, not the earliest.",
      ],
      mistakes: [
        "Assuming a hash table is always $O(1)$. Many collisions or a bad hash function can degrade it to $O(n)$.",
        "Assuming a BST is automatically balanced.",
        "Confusing stack (LIFO) with queue (FIFO).",
      ],
      formulas: [
        "stack: LIFO; queue: FIFO",
        "hash table: average $O(1)$; balanced BST: $O(\\log n)$",
        "perfect tree with $h$ levels: $2^h-1$ nodes",
        "heap children of $i$: $2i+1$, $2i+2$",
        "load factor $\\alpha=\\frac nm$",
      ],
      deep: {
        intro: [
          "**Memory layout.** Arrays are contiguous and cache-friendly, while linked lists scatter nodes across memory.",
          "**Dynamic arrays** (like Python lists) grow by doubling, which gives amortized $O(1)$ appends.",
          "**Choosing.** Ask which operation you do most: lookups by key, ordered iteration, insertions at the ends, or finding the smallest item.",
        ],
        key: [
          "**Operation costs:** array access $O(1)$, linked-list search $O(n)$, stack and queue push or pop $O(1)$, heap insert $O(\\log n)$.",
          "**Graph search:** a queue gives breadth-first search, and a stack (or recursion) gives depth-first search.",
          "**Sets and maps:** hash-based versions give average $O(1)$ membership tests, tree-based versions keep keys sorted at $O(\\log n)$.",
        ],
        example: [
          "**Undo.** An editor pushes each change onto a stack, and undo pops the latest one.",
          "**Dictionary.** Looking up a word in a hash map is $O(1)$ on average, while scanning an unsorted list is $O(n)$.",
          "**Heap sort.** Repeatedly removing the minimum from a heap sorts $n$ items in $O(n\\log n)$.",
        ],
        mistakes: [
          "Using a list when membership tests dominate. A set is far faster.",
          "Forgetting that hash tables do not keep keys in sorted order.",
          "Forgetting that linked lists have no random access.",
        ],
        formulas: [
          "BFS uses a queue; DFS uses a stack",
          "heap sort: $O(n\\log n)$",
          "dynamic array append: amortized $O(1)$",
        ],
      },
      quiz: [
        mc("Basics", "A stack removes items in the order", "last in, first out", ["first in, first out", "smallest first", "random"], "LIFO."),
        mc("Basics", "A queue removes items in the order", "first in, first out", ["last in, first out", "largest first", "alphabetical"], "FIFO."),
        mc("Key ideas", "A hash table gives lookups that are on average", "$O(1)$", ["$O(n)$", "$O(n^2)$", "$O(\\log\\log n)$"], "Using a hash function to find the slot."),
        mc("Key ideas", "In a binary search tree, a node's left subtree contains", "smaller keys", ["larger keys", "equal keys only", "random keys"], "Left smaller, right larger."),
        mc("Worked examples", "A balanced BST with $1{,}000{,}000$ nodes has about how many levels?", "$20$", ["$1000$", "$500{,}000$", "$2$"], "$\\log_2(10^6)\\approx20$."),
        mc("Worked examples", "A hospital triage system is best modeled by", "a priority queue", ["a stack", "a plain queue", "an array"], "Most urgent first."),
        mc("Worked examples", "$50$ keys in $100$ slots gives a load factor of", "$0.5$", ["$2$", "$50$", "$0.05$"], "$\\frac{n}{m}$.", true),
        mc("Theory and proofs", "A perfect binary tree with $h$ levels has", "$2^h-1$ nodes", ["$h^2$ nodes", "$2h$ nodes", "$2^h+1$ nodes"], "$1+2+\\cdots+2^{h-1}$."),
        mc("Theory and proofs", "Inserting $1,2,3,4,5$ in order into a plain BST gives", "a chain, so $O(n)$ lookups", ["a perfectly balanced tree", "a heap", "a hash table"], "That is why balanced trees exist."),
        mc("Theory and proofs", "In a zero-indexed heap array the children of index $i$ are at", "$2i+1$ and $2i+2$", ["$i+1$ and $i+2$", "$i/2$ and $i/2+1$", "$2i$ and $2i+3$"], "No pointers needed.", true),
        mc("Common mistakes", "A hash table can degrade to $O(n)$ when", "many keys collide", ["it is empty", "keys are numbers", "it is small"], "Chains grow long."),
        mc("Common mistakes", "A BST is automatically balanced", "false", ["true", "true if keys are numbers", "true if empty"], "It depends on insertion order."),
        mc("Common mistakes", "Hash tables keep keys", "unordered", ["sorted", "reversed", "in insertion order always"], "Use a tree for sorted order.", true),
        mc("Quick reference", "Breadth-first search uses a", "queue", ["stack", "heap", "hash table"], "It explores level by level."),
        mc("Quick reference", "An in-order traversal of a BST visits keys", "in sorted order", ["in reverse order", "randomly", "by insertion time"], "Left, node, right."),
      ],
    },
    {
      id: "databases-sql",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "Databases and SQL",
      keywords: ["databases", "sql", "relational database", "select", "join", "primary key", "foreign key", "normalization", "acid", "transactions", "database design", "group by", "index", "sql injection", "queries", "tables"],
      theoryHeading: "Theory and proofs",
      intro: [
        "A **relational database** stores data in **tables** made of **rows** (records) and **columns** (fields). Each table has a **primary key**, a column that uniquely identifies each row. A **foreign key** refers to another table's primary key, linking the tables.",
        "**SQL** (Structured Query Language) is the standard language for asking questions of a database and changing it.",
        "A basic query is `SELECT columns FROM table WHERE condition ORDER BY column;`.",
      ],
      key: [
        "**Reading data:** `SELECT name FROM students WHERE gpa > 3.5 ORDER BY name;`",
        "**Joining tables:** `SELECT s.name, c.title FROM students s JOIN enrollments e ON s.id = e.student_id JOIN courses c ON c.id = e.course_id;`",
        "**Summarizing:** `SELECT dept, AVG(salary) FROM employees GROUP BY dept;` uses aggregates `COUNT`, `SUM`, `AVG`, `MIN`, `MAX`.",
        "**Changing data:** `INSERT INTO`, `UPDATE ... SET ... WHERE`, and `DELETE FROM ... WHERE`. Without a `WHERE`, `UPDATE` and `DELETE` affect every row.",
        "**ACID transactions:** **A**tomic (all or nothing), **C**onsistent, **I**solated, **D**urable.",
      ],
      theory: [
        "**Normalization** removes redundancy: first normal form (atomic values), second (no partial dependence on a composite key), third (no dependence between non-key columns).",
        "**Indexes** are extra structures (often B-trees) that speed up lookups on a column at the cost of slower writes and more space.",
        "**Logical order of a query:** `FROM` and `JOIN`, then `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, and finally `ORDER BY`.",
        "**NULL** means unknown or missing, and comparisons with it are neither true nor false (use `IS NULL`).",
      ],
      proofs: [
        "**Why use a foreign key.** Storing a course title in every enrollment row would repeat it thousands of times and risk inconsistent edits. Keeping courses in one table and referencing the id avoids both problems.",
        "**An inner join, concretely.** If students has ids $1,2,3$ and enrollments has student ids $1,1,3$, an inner join returns three rows: student $1$ twice and student $3$ once. Student $2$ has no match and is omitted.",
        "**GROUP BY example.** Salaries $\\{50,70\\}$ in Sales and $\\{60,80,100\\}$ in Engineering give averages $60$ and $80$, one output row per department.",
        "**Indexes and speed.** Scanning a table of $n$ rows takes $O(n)$ time, while a B-tree index finds a row in $O(\\log n)$. For a million rows, about $20$ steps instead of up to a million.",
        "**Atomicity in a bank transfer.** Moving $\\$100$ is two steps (debit one account, credit another). If the system fails between them, a transaction rolls back both, so money is never lost or created.",
        "**SQL injection.** Building a query by pasting user input into a string lets input like `' OR '1'='1` change the query's meaning. Parameterized queries pass the input as data, never as code.",
      ],
      example: [
        "`SELECT COUNT(*) FROM orders WHERE total > 100;` returns how many orders are over $100$.",
        "`UPDATE employees SET salary = salary * 1.05 WHERE dept = 'Sales';` gives only the Sales department a $5\\%$ raise.",
        "`DELETE FROM sessions WHERE expires < NOW();` removes only expired sessions.",
      ],
      mistakes: [
        "Running `UPDATE` or `DELETE` without a `WHERE` clause, which changes every row.",
        "Selecting a non-aggregated column with `GROUP BY` that is not in the group.",
        "Building queries by concatenating user input, which allows SQL injection.",
      ],
      formulas: [
        "SELECT $\\ldots$ FROM $\\ldots$ WHERE $\\ldots$ GROUP BY $\\ldots$ ORDER BY $\\ldots$",
        "primary key: unique identifier; foreign key: reference to another table",
        "ACID: atomic, consistent, isolated, durable",
        "index lookup $O(\\log n)$ versus scan $O(n)$",
      ],
      deep: {
        intro: [
          "**Why databases.** They store large amounts of data reliably, let many users share it safely, and answer questions quickly.",
          "**Relations.** The relational model, from Edgar Codd ($1970$), organizes data into tables related by keys.",
          "**Beyond relational.** Document, key-value, and graph databases suit other kinds of data, trading some guarantees for flexibility or scale.",
        ],
        key: [
          "**Join types:** `INNER JOIN` keeps matches only, `LEFT JOIN` keeps all left rows even without matches (filling `NULL`).",
          "**Filtering groups:** `HAVING` filters after grouping, while `WHERE` filters before.",
          "**Constraints:** `NOT NULL`, `UNIQUE`, and `CHECK` keep data valid.",
        ],
        example: [
          "**LEFT JOIN.** Listing all students with their courses, including students with none, uses `LEFT JOIN`.",
          "**HAVING.** `SELECT dept, COUNT(*) FROM employees GROUP BY dept HAVING COUNT(*) > 10;` lists only departments with over $10$ people.",
          "**Constraint.** A `UNIQUE` constraint on an email column prevents two accounts with the same address.",
        ],
        mistakes: [
          "Using `WHERE` where `HAVING` is needed to filter on an aggregate.",
          "Comparing to NULL with `=` instead of `IS NULL`.",
          "Creating too many indexes, which slows inserts and updates.",
        ],
        formulas: [
          "WHERE filters rows; HAVING filters groups",
          "LEFT JOIN keeps all left rows",
          "use `IS NULL`, not `= NULL`",
        ],
      },
      quiz: [
        mc("Basics", "A primary key", "uniquely identifies each row", ["links two databases", "is always a number", "is the first column"], "No two rows share it."),
        mc("Basics", "SQL stands for", "Structured Query Language", ["Simple Question List", "System Query Logic", "Stored Query Library"], "The standard database language."),
        mc("Key ideas", "A foreign key", "refers to another table's primary key", ["identifies a row in its own table only", "hides data", "is a password"], "It links tables."),
        mc("Key ideas", "ACID's \"A\" stands for", "atomic (all or nothing)", ["automatic", "approximate", "asynchronous"], "A transaction fully completes or not at all."),
        mc("Worked examples", "`UPDATE employees SET salary = salary * 1.05;` with no WHERE", "raises every employee's salary", ["raises no one's salary", "causes a syntax error", "raises only the first row"], "Without WHERE, all rows change."),
        mc("Worked examples", "Salaries $\\{50,70\\}$ (Sales) and $\\{60,80,100\\}$ (Eng) with `GROUP BY dept` and `AVG` give", "$60$ and $80$", ["$70$ and $80$", "$60$ and $90$", "$65$ for both"], "One average per group."),
        mc("Worked examples", "Which clause filters after grouping?", "HAVING", ["WHERE", "ORDER BY", "FROM"], "WHERE filters before grouping.", true),
        mc("Theory and proofs", "An index lookup on a million rows takes about", "$20$ steps", ["a million steps", "$1000$ steps", "$2$ steps"], "$O(\\log n)$."),
        mc("Theory and proofs", "Atomicity in a bank transfer means", "both steps happen or neither does", ["it is faster", "it is encrypted", "it is logged only"], "No money is lost midway."),
        mc("Theory and proofs", "Parameterized queries prevent injection by", "treating input as data, not code", ["encrypting the database", "deleting input", "using shorter queries"], "The input cannot change the query.", true),
        mc("Common mistakes", "An `UPDATE` without `WHERE` changes", "every row", ["no rows", "only one row", "only NULL rows"], "A common and costly mistake."),
        mc("Common mistakes", "To test for missing values you use", "IS NULL", ["= NULL", "== NULL", "NULL()"], "Comparisons with NULL are never true."),
        mc("Common mistakes", "Building a query by pasting user input into a string risks", "SQL injection", ["faster queries", "better indexes", "normalization"], "Use parameters.", true),
        mc("Quick reference", "The logical order of clauses starts with", "FROM, then WHERE", ["SELECT, then FROM", "ORDER BY, then FROM", "HAVING, then FROM"], "Rows are chosen before they are shown."),
        mc("Quick reference", "A LEFT JOIN keeps", "all rows from the left table", ["only matches", "all rows from the right table only", "no rows"], "Missing matches become NULL."),
      ],
    },
    {
      id: "computer-networks",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "Computer Networks: TCP/IP, DNS and the Web",
      keywords: ["computer networks", "networking", "tcp", "ip address", "dns", "http", "https", "udp", "packet switching", "internet protocol", "osi model", "tcp/ip", "routing", "bandwidth", "latency", "three-way handshake", "network layers", "web browsing"],
      theoryHeading: "Theory and proofs",
      intro: [
        "A **network** connects computers so they can exchange data. The internet is a network of networks that sends information as small **packets**, each routed independently and reassembled at the destination (**packet switching**).",
        "Networking software is organized in **layers**, each using the one below: **application** (HTTP, DNS), **transport** (TCP, UDP), **internet** (IP), and **link** (Ethernet, Wi-Fi).",
        "Every device has an **IP address**. **DNS** (the Domain Name System) translates names like `example.com` into IP addresses.",
      ],
      key: [
        "**IP addresses:** IPv4 uses $32$ bits (about $4.3$ billion addresses, written like `192.168.1.1`), and IPv6 uses $128$ bits.",
        "**TCP** gives reliable, ordered delivery by acknowledging packets and resending lost ones. **UDP** is faster but gives no guarantees (used for streaming and games).",
        "**TCP handshake:** the client sends **SYN**, the server replies **SYN-ACK**, and the client sends **ACK**.",
        "**HTTP/HTTPS:** the web's request-response protocol. HTTPS adds encryption with TLS, so others cannot read or alter the traffic.",
        "**Delay** has parts: transmission ($\\frac{\\text{size}}{\\text{bandwidth}}$), propagation ($\\frac{\\text{distance}}{\\text{speed}}$), queuing, and processing.",
      ],
      theory: [
        "**Why layers.** Each layer solves one problem and hides details from the others, so the web works over Wi-Fi, Ethernet, or cellular without changes to applications.",
        "**Ports.** An IP address finds the machine, and a **port number** finds the program on it: HTTP uses $80$, HTTPS $443$.",
        "**Routing.** Routers examine each packet's destination address and forward it toward the destination, with no single fixed path.",
        "**Bandwidth versus latency.** Bandwidth is how much data per second the link carries, and latency is how long a bit takes to arrive. High bandwidth does not reduce latency.",
      ],
      proofs: [
        "**IPv4 address count.** $2^{32}=4{,}294{,}967{,}296$ addresses. That is not enough for every device, which is why IPv6, with $2^{128}$, exists.",
        "**Subnet size.** A `/24` network fixes $24$ bits and leaves $8$ for hosts: $2^8=256$ addresses, of which $254$ are usable (one is the network and one the broadcast address).",
        "**Transmission time.** Sending $1\\ \\text{MB}$ ($8$ megabits) over an $8\\ \\text{Mbps}$ link takes $\\frac{8}{8}=1$ second.",
        "**Propagation time.** Light in fiber travels at about $2\\times10^8\\ \\text{m/s}$, so $2000\\ \\text{km}$ takes $\\frac{2\\times10^6}{2\\times10^8}=0.01\\ \\text{s}=10\\ \\text{ms}$, regardless of bandwidth.",
        "**Why the handshake has three steps.** The client must know the server is reachable (SYN-ACK), and the server must know the client received its reply (ACK), so both sides have confirmed they can send and receive.",
        "**What DNS does.** To visit `www.example.com`, your computer asks a resolver, which asks a root server, then the `.com` server, then the site's own name server, and returns the IP address, usually cached afterward.",
      ],
      example: [
        "Typing a URL: DNS finds the IP, TCP opens a connection, HTTPS secures it, and the browser sends an HTTP request and receives a page.",
        "A video call uses UDP: a lost packet causes a brief glitch, but waiting to resend it would cause worse delay.",
        "Downloading a $100\\ \\text{MB}$ file on a $50\\ \\text{Mbps}$ connection takes $\\frac{800}{50}=16$ seconds of transmission time.",
      ],
      mistakes: [
        "Confusing bandwidth (capacity) with latency (delay).",
        "Thinking the internet and the web are the same thing. The web is one service that runs on the internet.",
        "Believing HTTPS makes a website trustworthy. It only encrypts the connection.",
      ],
      formulas: [
        "IPv4: $2^{32}$ addresses; IPv6: $2^{128}$",
        "transmission time $=\\frac{\\text{size}}{\\text{bandwidth}}$",
        "propagation time $=\\frac{\\text{distance}}{\\text{speed}}$",
        "TCP handshake: SYN, SYN-ACK, ACK",
        "`/n` subnet: $2^{32-n}$ addresses",
      ],
      deep: {
        intro: [
          "**Addresses and names.** People use names, and computers use numbers, and DNS bridges them.",
          "**Local and wide area.** A LAN connects devices in a home or office, and the internet links LANs across the world.",
          "**Protocols** are agreed rules for communication, like the rules of a conversation.",
        ],
        key: [
          "**Packet contents:** a header (source, destination, sequence information) followed by data.",
          "**Reliability in TCP:** sequence numbers let the receiver reorder packets and detect gaps, and acknowledgments let the sender resend what is lost.",
          "**Security:** TLS uses public-key cryptography to agree on a key and then fast symmetric encryption for the data.",
        ],
        example: [
          "**Round trip.** A request to a server $3000\\ \\text{km}$ away has at least $2\\cdot\\frac{3\\times10^6}{2\\times10^8}=30\\ \\text{ms}$ round-trip time.",
          "**Ports.** A web server listens on port $443$ for HTTPS, and your browser uses a temporary port on its side.",
          "**IPv6.** An address looks like `2001:db8::1`, with $128$ bits in eight groups.",
        ],
        mistakes: [
          "Assuming faster plans always reduce lag. Latency is set partly by distance.",
          "Thinking packets for one message always take the same route.",
          "Using UDP when every byte must arrive correctly.",
        ],
        formulas: [
          "round-trip time $\\ge2\\times$ propagation delay",
          "HTTP $\\to$ port $80$; HTTPS $\\to$ port $443$",
          "TLS: public-key setup, then symmetric encryption",
        ],
      },
      quiz: [
        mc("Basics", "The internet sends data as", "small packets", ["continuous streams only", "a single large block", "light pulses of fixed length"], "Packet switching."),
        mc("Basics", "DNS translates", "domain names into IP addresses", ["IP addresses into hardware", "files into packets", "passwords into keys"], "Like a phone book."),
        mc("Key ideas", "TCP differs from UDP because it", "guarantees reliable, ordered delivery", ["is always faster", "has no acknowledgments", "uses no ports"], "UDP does not guarantee delivery."),
        mc("Key ideas", "The three steps of the TCP handshake are", "SYN, SYN-ACK, ACK", ["GET, POST, PUT", "HELLO, WORLD, BYE", "ACK, ACK, ACK"], "Both sides confirm connectivity."),
        mc("Worked examples", "How many addresses does IPv4 have?", "$2^{32}$", ["$2^{16}$", "$2^{64}$", "$2^{128}$"], "About $4.3$ billion."),
        mc("Worked examples", "Sending $1\\ \\text{MB}$ over an $8\\ \\text{Mbps}$ link takes", "$1$ second", ["$8$ seconds", "$0.1$ seconds", "$64$ seconds"], "$\\frac{8\\ \\text{Mb}}{8\\ \\text{Mbps}}$."),
        mc("Worked examples", "A `/24` network has how many addresses?", "$256$", ["$24$", "$65{,}536$", "$1024$"], "$2^{32-24}$.", true),
        mc("Theory and proofs", "Propagation delay depends mainly on", "distance and signal speed", ["bandwidth", "file size", "the browser"], "Not on how much data the link can carry."),
        mc("Theory and proofs", "Port numbers identify", "the program on a machine", ["the machine itself", "the network", "the router"], "The IP address finds the machine."),
        mc("Theory and proofs", "DNS lookups are usually faster the second time because of", "caching", ["encryption", "compression", "routing"], "Answers are stored for reuse.", true),
        mc("Common mistakes", "Bandwidth and latency are", "different: capacity versus delay", ["the same", "both measured in bits", "both fixed by distance"], "More bandwidth does not reduce delay."),
        mc("Common mistakes", "The web and the internet are", "different: the web runs on the internet", ["the same thing", "unrelated", "both made of DNS"], "Email also uses the internet."),
        mc("Common mistakes", "HTTPS guarantees", "an encrypted connection, not a trustworthy site", ["a trustworthy site", "a faster site", "no ads"], "Scam sites can use HTTPS.", true),
        mc("Quick reference", "HTTPS normally uses port", "$443$", ["$80$", "$25$", "$22$"], "HTTP uses $80$."),
        mc("Quick reference", "Transmission time is", "$\\frac{\\text{size}}{\\text{bandwidth}}$", ["$\\frac{\\text{bandwidth}}{\\text{size}}$", "$\\text{size}\\times\\text{bandwidth}$", "$\\frac{\\text{distance}}{\\text{size}}$"], "Bits divided by bits per second."),
      ],
    },
    {
      id: "game-theory",
      subject: "Economics and Finance",
      stage: "Undergraduate",
      title: "Game Theory: Strategy and Nash Equilibrium",
      keywords: ["game theory", "nash equilibrium", "prisoner's dilemma", "dominant strategy", "payoff matrix", "zero-sum game", "mixed strategy", "strategic thinking", "coordination game", "tit for tat", "backward induction", "cooperation", "players and strategies", "game tree"],
      theoryHeading: "Theory and analysis",
      intro: [
        "**Game theory** studies strategic decisions where each player's best choice depends on what the others do. A game has **players**, **strategies** (the choices available), and **payoffs** (the outcomes).",
        "A **payoff matrix** lists the payoffs for every combination of strategies. A **dominant strategy** is best no matter what the others choose.",
        "A **Nash equilibrium** is a set of strategies where no player can do better by changing only their own strategy.",
      ],
      key: [
        "**Prisoner's dilemma:** each player does better by defecting whatever the other does, so both defect, even though both would be better off cooperating.",
        "**Finding a Nash equilibrium:** for each player, mark their best response to each opponent choice. A cell where every player's payoff is marked is an equilibrium.",
        "**Zero-sum games:** one player's gain is exactly the other's loss (like matching pennies).",
        "**Mixed strategies:** randomizing between choices. In matching pennies the equilibrium is to play each side with probability $\\frac12$.",
        "**Sequential games** are solved by **backward induction**: work from the last move back to the first.",
      ],
      theory: [
        "**Existence (Nash, $1950$).** Every finite game has at least one Nash equilibrium, possibly in mixed strategies.",
        "**Equilibrium is not always efficient.** The prisoner's dilemma shows that individually rational choices can lead to a worse outcome for everyone.",
        "**Repeated games.** If the game repeats with no known end, cooperation can be sustained by strategies like **tit-for-tat** (start by cooperating, then copy the opponent's last move).",
        "**Applications.** Pricing and advertising between firms, arms races, auctions, voting, and the evolution of cooperation.",
      ],
      proofs: [
        "**Prisoner's dilemma payoffs.** Payoffs (you, other): both cooperate $(3,3)$, both defect $(1,1)$, you defect and the other cooperates $(5,0)$, you cooperate and the other defects $(0,5)$. If the other cooperates, defecting gives $5>3$. If the other defects, defecting gives $1>0$. So defecting dominates.",
        "**The equilibrium is inefficient.** Both defecting is a Nash equilibrium $(1,1)$, but both cooperating gives $(3,3)$, better for both. No one can unilaterally reach it.",
        "**Matching pennies equilibrium.** Suppose you play heads with probability $p$ and the other player wins when the coins match. The opponent's expected payoff from heads and tails is equal only when $p=\\frac12$, and any other $p$ would let them exploit you.",
        "**Why tit-for-tat can work.** If the future matters enough (the game is likely to continue), a defection gains $5$ once but loses the $3$ per round of cooperation afterward, so cooperating is better in the long run.",
        "**Backward induction.** In an entry game where a firm enters and the incumbent then chooses to fight or share, if fighting costs the incumbent more than sharing, the entrant correctly expects sharing and enters.",
        "**A coordination game.** In a game where both players want to choose the same side of the road, both \"left, left\" and \"right, right\" are Nash equilibria, so a convention is needed to pick one.",
      ],
      example: [
        "Two competing gas stations deciding whether to cut prices face a prisoner's dilemma: each gains by cutting, but both end up with lower profits.",
        "Penalty kicks are like matching pennies: a kicker and a goalkeeper both do best by randomizing left and right unpredictably.",
        "Two countries deciding whether to arm or disarm face a prisoner's dilemma that treaties try to solve.",
      ],
      mistakes: [
        "Thinking a Nash equilibrium is the best outcome for the players. It is only stable against single-player deviations.",
        "Assuming people always choose the cooperative outcome in a dilemma. Without enforcement or repetition, they usually do not.",
        "Forgetting that payoffs include everything a player cares about, not only money.",
      ],
      formulas: [
        "Nash equilibrium: no player gains by changing only their own strategy",
        "dominant strategy: best against every opponent choice",
        "matching pennies: play each side with probability $\\frac12$",
        "tit-for-tat: cooperate first, then copy",
      ],
      deep: {
        intro: [
          "**Origins.** John von Neumann and Oskar Morgenstern founded the field in $1944$, and John Nash extended it with the equilibrium concept.",
          "**Rational players.** Standard theory assumes players maximize their payoff and know that others do too.",
          "**Simultaneous and sequential.** In simultaneous games players choose without seeing others' moves, and in sequential games they move in turn.",
        ],
        key: [
          "**Best response:** the choice that gives the highest payoff given what the other players do.",
          "**Iterated elimination:** remove strategies that are never best and see what remains.",
          "**Common games:** prisoner's dilemma, stag hunt (cooperation pays but is risky), and chicken (each prefers the other to back down).",
        ],
        example: [
          "**Finding the equilibrium.** In the matrix with payoffs $(3,3),(0,5),(5,0),(1,1)$, defect-defect is the only cell where both players are playing best responses.",
          "**Stag hunt.** Two hunters get $4$ each if both hunt the stag and $2$ for hunting a hare alone. Both stag and both hare are equilibria.",
          "**Chicken.** Two drivers speeding toward each other each prefer the other to swerve, and the equilibria have one driver swerving.",
        ],
        mistakes: [
          "Treating every game as a prisoner's dilemma.",
          "Assuming equilibrium predictions work when players are not rational or lack information.",
          "Ignoring order of moves, which can change the outcome entirely.",
        ],
        formulas: [
          "best response: maximize payoff given the others' choices",
          "stag hunt: two equilibria (both stag, both hare)",
          "iterated elimination of dominated strategies",
        ],
      },
      quiz: [
        mc("Basics", "A dominant strategy is one that", "is best whatever the others do", ["is best only sometimes", "always wins", "is random"], "No other choice does better."),
        mc("Basics", "A Nash equilibrium is a situation where", "no player gains by changing only their own strategy", ["everyone gets the maximum payoff", "one player always wins", "players cooperate"], "Stable against single deviations."),
        mc("Key ideas", "In the prisoner's dilemma the equilibrium is", "both defect", ["both cooperate", "one cooperates", "no equilibrium exists"], "Defecting dominates."),
        mc("Key ideas", "The equilibrium of matching pennies is to", "randomize each side with probability $\\frac12$", ["always play heads", "always play tails", "copy the opponent"], "Any predictable pattern is exploitable."),
        mc("Worked examples", "Penalty kicks resemble", "matching pennies", ["the prisoner's dilemma", "a coordination game", "a stag hunt"], "Both sides want to be unpredictable."),
        mc("Worked examples", "Two firms that each gain by cutting prices but both end up poorer face", "a prisoner's dilemma", ["a coordination game", "a zero-sum game", "a stag hunt"], "Individually rational, collectively worse."),
        mc("Worked examples", "In a game where drivers must choose the same side of the road, there are", "two equilibria", ["no equilibrium", "exactly one", "three"], "Both left-left and right-right.", true),
        mc("Theory and analysis", "Nash proved every finite game has", "at least one equilibrium (possibly mixed)", ["no equilibrium", "a dominant strategy", "a cooperative outcome"], "A $1950$ result."),
        mc("Theory and analysis", "In a repeated game, tit-for-tat", "starts by cooperating then copies the other's last move", ["always defects", "randomizes", "never forgives"], "It can sustain cooperation."),
        mc("Theory and analysis", "Backward induction solves", "sequential games, from the last move back", ["simultaneous games", "zero-sum games only", "random games"], "Work backward from the end.", true),
        mc("Common mistakes", "A Nash equilibrium is", "not necessarily the best outcome for players", ["always the best outcome", "always cooperative", "always a dominant strategy"], "The prisoner's dilemma shows the gap."),
        mc("Common mistakes", "In a one-shot dilemma without enforcement, players usually", "defect", ["cooperate", "mix randomly", "refuse to play"], "Defection is dominant."),
        mc("Common mistakes", "Payoffs include", "everything a player cares about, not just money", ["only money", "only wins", "only the first move"], "Utility is broader than dollars.", true),
        mc("Quick reference", "In a zero-sum game, one player's gain equals", "the other's loss", ["the other's gain", "zero for both", "double the other's"], "The payoffs sum to zero."),
        mc("Quick reference", "Dominant strategy means best", "against every opponent choice", ["against one opponent choice", "only when cooperating", "only in repeated games"], "It never needs a guess about the other player."),
      ],
    },
    {
      id: "social-psychology",
      subject: "Psychology",
      stage: "High school",
      title: "Social Psychology: Conformity, Obedience and Bias",
      keywords: ["social psychology", "conformity", "obedience", "bystander effect", "cognitive dissonance", "attribution", "fundamental attribution error", "stereotypes", "prejudice", "groupthink", "asch experiment", "milgram experiment", "persuasion", "social influence", "group behavior"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Social psychology** studies how people's thoughts, feelings, and behavior are shaped by other people, real or imagined.",
        "**Conformity** is changing your behavior or beliefs to match a group. **Obedience** is following the orders of an authority. Both can be strong even when people disagree privately.",
        "The **fundamental attribution error** is the tendency to explain other people's behavior by their personality while explaining our own by the situation: \"he's rude\" versus \"I had a bad day\".",
      ],
      key: [
        "**Asch's conformity studies ($1951$):** participants judged which of three lines matched a standard line while confederates gave the same wrong answer. About one third of responses conformed, and about three quarters of participants conformed at least once.",
        "**Milgram's obedience study ($1963$):** participants were told to give increasing shocks to a learner. About $65\\%$ went all the way to the maximum $450$ volts when pushed by an experimenter.",
        "**Bystander effect:** the more people who witness an emergency, the less likely any one person helps, because of **diffusion of responsibility**.",
        "**Cognitive dissonance (Festinger):** holding conflicting beliefs or acting against our beliefs is uncomfortable, so we change our attitudes to reduce the tension.",
        "**Stereotypes and prejudice:** stereotypes are generalizations about groups, prejudice is a negative attitude, and discrimination is unfair behavior.",
      ],
      theory: [
        "**Why people conform.** *Normative* influence is the wish to be liked, and *informational* influence is the belief that the group knows better.",
        "**What reduces conformity and obedience.** Having even one ally who dissents sharply lowers conformity, and obedience falls when the authority is not present or the victim is closer.",
        "**Groupthink.** Cohesive groups can suppress dissent and make poor decisions because members prize agreement over critical thinking.",
        "**Reducing prejudice.** Contact between groups helps under certain conditions: equal status, shared goals, cooperation, and support from authorities.",
      ],
      proofs: [
        "**Asch's evidence.** On control trials with no group pressure, people made errors under $1\\%$ of the time, so the errors in the group condition (about $32\\%$) came from the group's influence, not from difficulty.",
        "**Dissent reduces conformity.** In Asch's variation with one confederate giving the correct answer, conformity dropped sharply, which shows how much one ally helps.",
        "**Milgram's result.** In the original setup, $26$ of $40$ participants ($65\\%$) delivered the maximum shock, far more than psychiatrists he surveyed beforehand predicted (about $1\\%$).",
        "**Bystander experiment.** In Darley and Latane's $1968$ seizure study, $85\\%$ of participants who thought they were alone reported the emergency, compared with $62\\%$ with one other bystander and $31\\%$ with four others.",
        "**Cognitive dissonance evidence.** In Festinger and Carlsmith's $1959$ study, participants paid only $\\$1$ to say a boring task was fun later rated it as more enjoyable than those paid $\\$20$, because with little external reason they changed their attitude.",
        "**Ethics.** Milgram's and similar studies led to rules requiring informed consent, protection from harm, and debriefing in psychological research.",
      ],
      example: [
        "Laughing at a joke you do not find funny because everyone else is laughing is conformity.",
        "A person collapses on a crowded street and everyone assumes someone else has called for help, the bystander effect.",
        "A person who buys an expensive item that disappoints them may convince themselves it was worth it, reducing dissonance.",
      ],
      mistakes: [
        "Assuming only \"bad\" people obey harmful orders. The studies show ordinary people can.",
        "Thinking the bystander effect means people don't care. It is about how responsibility is shared.",
        "Treating one famous study as conclusive. Findings are checked by replications, and some classic results are debated.",
      ],
      formulas: [
        "Asch: $\\approx32\\%$ of responses conformed",
        "Milgram: $65\\%$ went to $450$ V",
        "bystander: alone $85\\%$, with others $\\downarrow$",
        "dissonance: attitude change to match behavior",
      ],
      deep: {
        intro: [
          "**Social influence is everywhere.** Fashion, language, voting, and what we eat are all shaped by the people around us.",
          "**Situation versus person.** Social psychology emphasizes how strongly situations can shape behavior, more than we usually expect.",
          "**Attitudes and behavior.** Attitudes influence behavior, and behavior also shapes attitudes.",
        ],
        key: [
          "**Persuasion techniques:** foot-in-the-door (a small request first makes a larger one more likely to be accepted), door-in-the-face (a large request first makes a smaller one more acceptable), and social proof.",
          "**Social facilitation:** performance on easy or well-practiced tasks improves with others watching, while performance on difficult tasks often gets worse.",
          "**In-group and out-group:** people favor their own group, even when groups are formed on trivial grounds.",
        ],
        example: [
          "**Foot-in-the-door.** Agreeing to put a small sign in a window makes people more likely to later agree to a large billboard.",
          "**Social facilitation.** A runner often performs better in front of a crowd, but a student solving a hard puzzle may do worse when watched.",
          "**Social proof.** Reviews showing many five-star ratings make us more likely to buy.",
        ],
        mistakes: [
          "Confusing stereotyping (a belief) with prejudice (an attitude) and discrimination (a behavior).",
          "Assuming everyone is equally susceptible to every influence. People and cultures vary.",
          "Treating social facilitation as always helpful.",
        ],
        formulas: [
          "stereotype (belief), prejudice (attitude), discrimination (behavior)",
          "foot-in-the-door: small request first",
          "easy tasks improve with an audience; hard tasks may not",
        ],
      },
      quiz: [
        mc("Basics", "Conformity is", "changing behavior to match a group", ["obeying an authority", "helping a stranger", "avoiding groups"], "Often due to group pressure."),
        mc("Basics", "The fundamental attribution error is explaining others' behavior by", "their personality rather than their situation", ["their situation only", "luck", "their age"], "While excusing our own by circumstances."),
        mc("Key ideas", "In Milgram's original study about what percent went to $450$ volts?", "$65\\%$", ["$1\\%$", "$25\\%$", "$100\\%$"], "Far more than experts predicted."),
        mc("Key ideas", "Diffusion of responsibility helps explain", "the bystander effect", ["conformity", "obedience", "groupthink"], "Each person feels less responsible in a crowd."),
        mc("Worked examples", "Laughing at a joke you don't find funny because others do is", "conformity", ["obedience", "dissonance only", "a bystander effect"], "Normative social influence."),
        mc("Worked examples", "Convincing yourself an expensive purchase was worth it reduces", "cognitive dissonance", ["groupthink", "prejudice", "the bystander effect"], "Attitudes adjust to fit behavior."),
        mc("Worked examples", "A small request first, then a larger one, is", "the foot-in-the-door technique", ["door-in-the-face", "social facilitation", "groupthink"], "Compliance builds."),
        mc("Theory and evidence", "In Asch's variation, one ally giving the correct answer", "greatly reduced conformity", ["raised conformity", "had no effect", "ended the study"], "Dissent is contagious."),
        mc("Theory and evidence", "In Darley and Latane's study, reporting the emergency was most likely when the participant was", "alone", ["with four others", "with one other", "with a friend"], "$85\\%$ when alone versus $31\\%$ with four others."),
        mc("Theory and evidence", "Festinger and Carlsmith found those paid $\\$1$ later rated the task", "more enjoyable than those paid $\\$20$", ["less enjoyable", "equal to the \\$20 group", "unrated"], "Little justification meant attitude change.", true),
        mc("Common mistakes", "Obedience to harmful orders is shown by research to be", "possible among ordinary people", ["limited to cruel people", "impossible", "limited to children"], "Situations are powerful."),
        mc("Common mistakes", "The bystander effect means people", "share responsibility, not that they don't care", ["never help", "always help", "enjoy emergencies"], "Diffusion of responsibility."),
        mc("Common mistakes", "A stereotype is", "a belief about a group, not an attitude or action", ["a negative action", "a kind of prejudice only", "a law"], "Prejudice is the attitude; discrimination the behavior.", true),
        mc("Quick reference", "Cognitive dissonance is the discomfort of", "holding conflicting thoughts or acting against beliefs", ["being alone", "being watched", "being praised"], "People reduce it by changing attitudes."),
        mc("Quick reference", "Groupthink is", "a group prioritizing agreement over critical thinking", ["a group deciding randomly", "individual thinking", "a debate"], "It leads to poor decisions."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const stackQueue = FG.svg(
    [0, 1, 2].map((i) => rect(60, 150 - i * 36, 110, 30, ["fg-fill-a", "fg-fill-b", "fg-fill-c"][i], 6) + text(115, 171 - i * 36, ["A", "B", "C"][i], label("fg-t", "middle", 14))).join("") + arrow(115, 30, 115, 48, "fg-b") + text(115, 22, "push / pop (top)", label("fg-tb", "middle", 11)) + text(115, 196, "Stack: last in, first out", label("fg-ta", "middle", 13)) +
    [0, 1, 2, 3].map((i) => rect(250 + i * 52, 110, 46, 36, ["fg-fill-a", "fg-fill-b", "fg-fill-c", "fg-fill-d"][i], 6) + text(273 + i * 52, 133, ["A", "B", "C", "D"][i], label("fg-t", "middle", 14))).join("") + arrow(240, 90, 270, 106, "fg-b") + text(240, 82, "dequeue (front)", label("fg-tb", "middle", 11)) + arrow(462, 90, 440, 106, "fg-c") + text(446, 82, "enqueue (back)", label("fg-tc", "middle", 11)) + text(345, 196, "Queue: first in, first out", label("fg-ta", "middle", 13)),
    "A stack drawn as a vertical pile with push and pop at the top, and a queue drawn as a row with enqueue at the back and dequeue at the front", { w: 520, h: 212 });
  const bstFig = (() => {
    const nodes = { 8: [240, 40], 3: [140, 100], 10: [340, 100], 1: [90, 165], 6: [190, 165], 14: [390, 165] };
    const edges = [[8, 3], [8, 10], [3, 1], [3, 6], [10, 14]];
    let inner = "";
    edges.forEach(([a, b]) => { inner += line(nodes[a][0], nodes[a][1], nodes[b][0], nodes[b][1], "fg-ink"); });
    Object.entries(nodes).forEach(([k, [x, y]]) => { inner += circle(x, y, 18, "fg-fill-a") + text(x, y + 5, k, label("fg-t", "middle", 14)); });
    inner += text(60, 28, "left < node < right", label("fg-ta", "start", 12)) + text(240, 222, "in-order traversal: 1, 3, 6, 8, 10, 14 (sorted)", label("fg-tb", "middle", 12)) + text(420, 60, "3 steps to find 14,", label("fg-tm", "end", 11)) + text(420, 76, "not 6", label("fg-tm", "end", 11));
    return FG.svg(inner, "A binary search tree with root 8, in which smaller keys go left and larger keys go right, and an in-order traversal gives the sorted order", { w: 480, h: 236 });
  })();
  FIGURES["data-structures"] = [
    { section: "Key ideas", caption: "A stack reverses order (last in, first out); a queue preserves it (first in, first out).", svg: stackQueue },
    { section: "Worked examples", caption: "A binary search tree keeps smaller keys on the left, so each comparison discards half the remaining tree.", svg: bstFig },
  ];

  const erFig = (() => {
    const tbl = (x, y, title, rows) => rect(x, y, 130, 24 + rows.length * 22, "fg-box", 6) + rect(x, y, 130, 24, "fg-fill-a", 6) + text(x + 65, y + 17, title, label("fg-t", "middle", 12)) + rows.map(([r, k], i) => text(x + 10, y + 40 + i * 22, `${k ? k + " " : ""}${r}`, label(k ? "fg-tb" : "fg-t", "start", 11))).join("");
    return FG.svg(
      tbl(10, 40, "students", [["id", "PK"], ["name", ""], ["gpa", ""]]) + tbl(175, 40, "enrollments", [["student_id", "FK"], ["course_id", "FK"], ["grade", ""]]) + tbl(340, 40, "courses", [["id", "PK"], ["title", ""], ["credits", ""]]) +
      arrow(175, 70, 142, 85, "fg-b") + arrow(305, 85, 338, 70, "fg-b") + text(240, 22, "Tables linked by keys", label("fg-ta", "middle", 14)) +
      text(240, 175, "One student takes many courses and one course has many students:", label("fg-t", "middle", 11)) + text(240, 193, "the enrollments table connects them with foreign keys (FK → PK)", label("fg-tm", "middle", 11)),
      "Three tables, students, enrollments and courses, linked by primary keys and foreign keys", { w: 480, h: 208 });
  })();
  const sqlOrder = (() => {
    const steps = [["FROM / JOIN", "pick and combine tables"], ["WHERE", "filter rows"], ["GROUP BY", "form groups"], ["HAVING", "filter groups"], ["SELECT", "choose columns / aggregates"], ["ORDER BY", "sort the result"]];
    let inner = text(240, 18, "How a SQL query is processed (logical order)", label("fg-ta", "middle", 14));
    steps.forEach(([k, d], i) => { const y = 30 + i * 36; inner += rect(80, y, 130, 28, ["fg-fill-a", "fg-fill-b", "fg-fill-c"][i % 3], 6) + text(145, y + 19, k, label("fg-t", "middle", 12)) + text(225, y + 19, d, label("fg-tm", "start", 11)); if (i < 5) inner += arrow(145, y + 29, 145, y + 36, "fg-ink"); });
    return FG.svg(inner, "The logical order in which a SQL query is processed: FROM and JOIN, WHERE, GROUP BY, HAVING, SELECT and ORDER BY", { w: 480, h: 252 });
  })();
  FIGURES["databases-sql"] = [
    { section: "Key ideas", caption: "Primary keys identify rows, and foreign keys link tables together.", svg: erFig },
    { section: "Worked examples", caption: "SQL clauses run in a logical order that differs from the order you write them.", svg: sqlOrder },
  ];

  const layersFig = (() => {
    const rows = [["Application", "HTTP, DNS, SMTP", "what you see: web pages, email", "fg-fill-a"], ["Transport", "TCP, UDP", "reliability and ports", "fg-fill-b"], ["Internet", "IP", "addresses and routing", "fg-fill-c"], ["Link", "Ethernet, Wi-Fi", "moving bits between neighbors", "fg-fill-d"]];
    let inner = text(240, 18, "The TCP/IP layers", label("fg-ta", "middle", 14));
    rows.forEach(([n, p, d, cls], i) => { const y = 30 + i * 54; inner += rect(60, y, 360, 46, cls, 8) + text(130, y + 28, n, label("fg-t", "middle", 14)) + text(250, y + 20, p, label("fg-tb", "start", 12)) + text(250, y + 36, d, label("fg-tm", "start", 10)); });
    inner += arrow(445, 40, 445, 235, "fg-ink") + text(450, 140, "data goes", label("fg-tm", "start", 9)) + text(450, 152, "down to send,", label("fg-tm", "start", 9)) + text(450, 164, "up to receive", label("fg-tm", "start", 9));
    return FG.svg(inner, "The four TCP/IP layers, application, transport, internet and link, with example protocols and the job of each", { w: 520, h: 248 });
  })();
  const handshake = (() => {
    let inner = text(120, 24, "Client", label("fg-ta", "middle", 14)) + text(360, 24, "Server", label("fg-ta", "middle", 14)) + line(120, 36, 120, 210, "fg-ink") + line(360, 36, 360, 210, "fg-ink");
    inner += arrow(120, 70, 358, 100, "fg-b") + text(240, 76, "SYN", label("fg-tb", "middle", 13)) + arrow(360, 120, 122, 150, "fg-c") + text(240, 126, "SYN-ACK", label("fg-tc", "middle", 13)) + arrow(120, 170, 358, 190, "fg-b") + text(240, 176, "ACK", label("fg-tb", "middle", 13)) +
      text(240, 230, "Both sides have now confirmed they can send and receive", label("fg-tm", "middle", 11)) + text(240, 248, "→ the connection is open; data can flow", label("fg-ta", "middle", 12));
    return FG.svg(inner, "The TCP three-way handshake: the client sends SYN, the server replies SYN-ACK, and the client sends ACK", { w: 480, h: 260 });
  })();
  FIGURES["computer-networks"] = [
    { section: "Key ideas", caption: "Each layer does one job and relies on the layer below it.", svg: layersFig },
    { section: "Worked examples", caption: "TCP opens a connection with three messages, so both sides know the other is ready.", svg: handshake },
  ];

  const payoff = (() => {
    const cell = (x, y, a, b, cls, star) => rect(x, y, 120, 70, cls, 6) + text(x + 36, y + 42, String(a), label("fg-ta", "middle", 22)) + text(x + 86, y + 42, String(b), label("fg-tb", "middle", 22)) + (star ? text(x + 60, y + 16, "Nash equilibrium", label("fg-tc", "middle", 10)) : "");
    return FG.svg(
      text(250, 22, "Prisoner's dilemma payoffs (you, other)", label("fg-ta", "middle", 13)) + text(210, 54, "Other cooperates", label("fg-t", "middle", 11)) + text(340, 54, "Other defects", label("fg-t", "middle", 11)) +
      text(100, 108, "You cooperate", label("fg-t", "end", 11)) + text(100, 188, "You defect", label("fg-t", "end", 11)) +
      cell(150, 62, 3, 3, "fg-fill-a", false) + cell(280, 62, 0, 5, "fg-fill-b", false) + cell(150, 142, 5, 0, "fg-fill-b", false) + cell(280, 142, 1, 1, "fg-fill-c", true) +
      text(250, 232, "Defecting is best whatever the other does, yet (1,1) is worse for both than (3,3)", label("fg-tm", "middle", 11)),
      "The payoff matrix of the prisoner's dilemma, where mutual defection is the Nash equilibrium although mutual cooperation pays both more", { w: 500, h: 248 });
  })();
  const mixed = (() => {
    const c = chart({ x: [0, 1], y: [-1.2, 1.2], pad: { l: 44, r: 16, t: 24, b: 44 } });
    return c.wrap(c.axes({ xlabel: "your probability of heads, p", ylabel: "opponent's expected payoff", origin: false, xticks: [[0], [0.5], [1]], yticks: [[-1], [0], [1]] }) + c.line(0, -1, 1, 1, "fg-a") + c.line(0, 1, 1, -1, "fg-b") + c.line(0, 0, 1, 0, "fg-grid", true) + c.point(0.5, 0) +
      c.text(0.05, 0.95, "opponent plays heads", label("fg-tb", "start", 11)) + c.text(0.05, -0.95, "opponent plays tails", label("fg-ta", "start", 11)) + c.text(0.52, 0.25, "p = ½: opponent can't exploit you", label("fg-tc", "start", 11)),
      "Expected payoffs in matching pennies against your probability of playing heads; the opponent's two payoffs are equal only at one half");
  })();
  FIGURES["game-theory"] = [
    { section: "Key ideas", caption: "In the prisoner's dilemma, defecting dominates, so the Nash equilibrium is worse for both than cooperating.", svg: payoff },
    { section: "Worked examples", caption: "In matching pennies the only unexploitable strategy is to randomize 50/50.", svg: mixed },
  ];

  const asch = (() => {
    return FG.svg(
      text(120, 24, "Standard line", label("fg-ta", "middle", 13)) + line(120, 40, 120, 170, "fg-a") + text(300, 24, "Which line matches? (A, B, C)", label("fg-ta", "middle", 13)) +
      line(220, 70, 220, 170, "fg-ink") + text(220, 188, "A", label("fg-t", "middle", 14)) + line(300, 40, 300, 170, "fg-ink") + text(300, 188, "B", label("fg-t", "middle", 14)) + line(380, 100, 380, 170, "fg-ink") + text(380, 188, "C", label("fg-t", "middle", 14)) +
      text(240, 212, "B is clearly correct, but 5 actors in a row say \"A\"...", label("fg-t", "middle", 12)) + text(240, 232, "Result: about a third of the answers went along with the group", label("fg-tb", "middle", 12)),
      "Asch's line judgment task: a standard line and three comparison lines, where B is the correct match but actors in the group choose A", { w: 480, h: 244 });
  })();
  const bystander = (() => {
    const c = chart({ x: [0, 4], y: [0, 100], pad: { l: 52, r: 16, t: 28, b: 52 } });
    return c.wrap(c.axes({ ylabel: "% who reported the emergency", origin: false, yticks: [[25], [50], [75], [100]] }) + c.rect(0.4, 0, 1.2, 85, "fg-fill-a") + c.rect(1.5, 0, 2.3, 62, "fg-fill-b") + c.rect(2.6, 0, 3.4, 31, "fg-fill-c") +
      c.text(0.8, 91, "85%", label("fg-t", "middle", 13)) + c.text(1.9, 68, "62%", label("fg-t", "middle", 13)) + c.text(3.0, 37, "31%", label("fg-t", "middle", 13)) + c.text(0.8, -8, "alone", label("fg-tm", "middle", 11)) + c.text(1.9, -8, "with 1 other", label("fg-tm", "middle", 11)) + c.text(3.0, -8, "with 4 others", label("fg-tm", "middle", 11)) +
      c.text(3.95, 97, "more witnesses, less help", label("fg-ta", "end", 12)),
      "A bar chart of the percentage of participants who reported an emergency when alone, with one other person and with four others, falling from 85 to 62 to 31 percent");
  })();
  FIGURES["social-psychology"] = [
    { section: "Key ideas", caption: "In Asch's experiment, people often went along with a wrong group answer to a simple question.", svg: asch },
    { section: "Worked examples", caption: "The bystander effect: the more witnesses there are, the less likely any one person is to help.", svg: bystander },
  ];
})();
