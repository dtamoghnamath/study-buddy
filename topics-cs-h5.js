// Built-in topics (Computer Science, high school, batch 5: computational thinking): pseudocode,
// searching and simple sorting.
(() => {
  const { text, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  // Fenced blocks: Python code, or plain pseudocode (one string per line).
  const code = (...lines) => "```python\n" + lines.join("\n") + "\n```";
  const pseudo = (...lines) => "```text\n" + lines.join("\n") + "\n```";

  TOPICS.push(
    {
      id: "pseudocode-writing-and-reading-algorithms",
      subject: "Computer Science",
      stage: "High school",
      title: "Pseudocode",
      keywords: ["pseudocode", "writing pseudocode for an algorithm", "pseudocode keywords if while for", "translating pseudocode into python", "pseudocode versus code", "pseudocode conventions", "tracing pseudocode", "pseudocode set and output", "plan a program in pseudocode", "pseudocode exam questions"],
      intro: [
        "**Pseudocode** is a way of writing out an algorithm in clear, structured English-like steps. It looks a bit like code, but it is not tied to any programming language and no computer runs it. It is written for **people**: you, your teammates and your teacher.",
        "Pseudocode sits between plain English and real code. Plain English is often too vague (\"find the biggest\"), while code has to follow the strict rules of a language. Pseudocode keeps the precise logic (sequence, decisions, loops) without the punctuation.",
        "There is no single official pseudocode. Exam boards and textbooks each have their own style, so the key is to be **clear and consistent**.",
      ],
      key: [
        "**Assignment and output:** `SET total ← 0` stores a value, `INPUT name` reads one, `OUTPUT total` shows one. The arrow `←` means \"store\", so it is not confused with `=` for comparing.",
        "**Selection:** `IF condition THEN ... ELSE IF ... ELSE ... END IF`.",
        "**Loops:** `FOR i FROM 1 TO 5 ... END FOR` repeats a known number of times, `FOR EACH item IN list ... END FOR` goes through a list, and `WHILE condition ... END WHILE` repeats until the condition is false.",
        "**Functions:** `FUNCTION average(list) ... RETURN value ... END FUNCTION`.",
        "**Layout:** capitalize the keywords, **indent** the steps inside a block, finish each block with an `END`, and use meaningful names.",
        "**Level of detail:** one clear action per line. Do not write language-specific syntax (no colons, no `range`), and do not be so vague that someone could not carry it out.",
      ],
      theory: [
        "**Why use it.** Planning in pseudocode lets you work out the logic before worrying about spelling and punctuation in a language. It is quick to change, easy to check for mistakes, and lets people who know different languages understand the same algorithm.",
        "**From pseudocode to code.** Because the structures match, translating is mostly mechanical: `SET` becomes `=`, `FOR i FROM 1 TO n` becomes `for i in range(1, n + 1)`, `IF ... END IF` becomes `if ...:` with indentation, and `OUTPUT` becomes `print`. Some programmers write the pseudocode first as comments, then fill in the code beneath.",
        "**Counting from 0 or 1.** Many pseudocode styles number list positions from **1**, but Python counts from **0**. The same position can therefore be called $2$ in pseudocode and $1$ in Python. State your convention, and watch for this when translating.",
        "**Pseudocode versus flowcharts.** A flowchart shows the shape of the logic at a glance but gets large quickly. Pseudocode is compact, fits large algorithms, and is easy to type. Many people use both: flowcharts for the overview, pseudocode for the detail.",
      ],
      proofs: [
        "**A counting loop.**\n" + pseudo("SET total ← 0", "FOR i FROM 1 TO 5", "    SET total ← total + i", "END FOR", "OUTPUT total") + "The loop adds $1+2+3+4+5$, so the output is $15$. In Python:\n" + code("total = 0", "for i in range(1, 6):", "    total = total + i", "print(total)") + "Note `range(1, 6)` because the stop value is excluded.",
        "**Largest in a list.**\n" + pseudo("SET largest ← first item of list", "FOR EACH item IN list", "    IF item > largest THEN", "        SET largest ← item", "    END IF", "END FOR", "OUTPUT largest") + "With the list $7, 3, 9, 4$, `largest` goes $7, 7, 9, 9$, so the output is $9$. The same steps in Python are `largest = nums[0]`, a `for` loop and an `if`.",
        "**Choosing between several outcomes.**\n" + pseudo("INPUT score", "IF score >= 90 THEN", "    OUTPUT \"A\"", "ELSE IF score >= 80 THEN", "    OUTPUT \"B\"", "ELSE", "    OUTPUT \"C or below\"", "END IF") + "For $85$ the first test fails, the second passes, and the output is \"B\". `ELSE IF` becomes `elif` in Python, and only the first true branch runs.",
        "**A `WHILE` loop that counts digits.**\n" + pseudo("SET n ← 4721", "SET count ← 0", "WHILE n > 0", "    SET n ← n DIV 10", "    SET count ← count + 1", "END WHILE", "OUTPUT count") + "`DIV` is whole-number division. The value of `n` goes $4721\\to472\\to47\\to4\\to0$, so the loop runs $4$ times and the output is $4$, the number of digits. In Python `DIV` is `//`.",
        "**A function with a return value.**\n" + pseudo("FUNCTION average(list)", "    SET total ← 0", "    FOR EACH item IN list", "        SET total ← total + item", "    END FOR", "    RETURN total / LENGTH(list)", "END FUNCTION") + "Calling `average([80, 90, 100])` gives $270/3=90$. The `RETURN` after the loop (not inside it) is what makes the function add up all the items first.",
        "**Position in a list: 1 or 0?** Searching $[4, 8, 15]$ for $8$ finds it at position $2$ in a style that counts from $1$, but at index $1$ in Python, which counts from $0$. A translator who copies the number $2$ straight into Python looks at the wrong item (`nums[2]` is $15$). Writing the convention at the top of the pseudocode avoids this.",
        "**Finding a mistake by reading.** Consider:\n" + pseudo("SET n ← 10", "WHILE n > 0", "    OUTPUT n", "END WHILE") + "Nothing changes `n` inside the loop, so the condition is always true and the algorithm never ends. Adding `SET n ← n - 1` inside the loop fixes it and outputs $10, 9, \\dots, 1$. Tracing by hand finds such errors before any code is written.",
      ],
      example: [
        "**Three attempts at a password.**\n" + pseudo("SET attempts ← 0", "SET correct ← FALSE", "WHILE attempts < 3 AND correct = FALSE", "    INPUT guess", "    IF guess = password THEN", "        SET correct ← TRUE", "    END IF", "    SET attempts ← attempts + 1", "END WHILE") + "The loop stops after a correct guess or after the third attempt.",
        "**Refining a vague step.** \"Work out the bill\" becomes: SET `total` to $0$; for each item add its price; if `total` is over $50$, subtract $10\\%$; output `total`. Each refinement makes the step more precise.",
        "**Translating a line.** `SET area ← width * height` becomes `area = width * height` in Python.",
      ],
      mistakes: [
        "Writing steps so vague that nobody could follow them (\"do the calculation\").",
        "Copying the exact syntax of one language, so the pseudocode only makes sense to that language's users.",
        "Forgetting to indent, or to close a block with `END IF`, `END FOR` or `END WHILE`.",
        "Using `=` for both storing and comparing. Use `←` for storing and `=` only for comparing.",
        "Not setting a variable before using it (for example `total` before adding to it).",
        "Mixing counting from $0$ and counting from $1$ in the same algorithm.",
      ],
      formulas: [
        "`SET x ← value`; `INPUT x`; `OUTPUT x`",
        "`IF ... THEN ... ELSE ... END IF`",
        "`FOR i FROM 1 TO n ... END FOR`; `WHILE ... END WHILE`; `FOR EACH item IN list`",
        "`FUNCTION name(parameters) ... RETURN value ... END FUNCTION`",
        "`DIV` whole-number division; `MOD` remainder",
      ],
      deep: {
        intro: [
          "**Stepwise refinement.** Start with a one-line description, then replace each line with more detailed lines, until each is simple enough to turn directly into code. This is decomposition applied to writing an algorithm.",
          "**Different published styles.** The College Board's AP Computer Science Principles uses `←`, lists that start at $1$ and a procedure style, while other exam boards use `SET`, `FOR ... NEXT` or lowercase. They all describe the same ideas.",
          "**Pseudocode as comments.** A good habit is to write each pseudocode step as a comment, then write the code under it. When the code is finished, the comments document what each part is for.",
        ],
        key: [
          "**Stepwise refinement:** replace each step with more detailed steps.",
          "**Styles vary:** be consistent within one document.",
          "**Comment first:** pseudocode steps can become comments.",
        ],
        example: [
          "**Refinement.** \"Make a report\" becomes: read the data; calculate the totals; format the lines; print them. \"Calculate the totals\" then becomes a loop with an accumulator.",
          "**Two styles, same meaning.** `SET total ← 0` and `total = 0` both mean \"store $0$ in `total`\".",
          "**Comments.** In Python, a line such as `# add the price to total` above `total = total + price` records the pseudocode step.",
        ],
        mistakes: [
          "Refining only the easy steps and leaving a hard step as a vague line.",
          "Changing style halfway through, so the reader cannot tell what `=` means.",
          "Writing pseudocode that is longer and more detailed than the code would be.",
        ],
        formulas: [
          "refine until each line is one clear action",
          "`←` store; `=` compare",
          "comment each block with its pseudocode step",
        ],
      },
      quiz: [
        mc("Basics", "Pseudocode is", "a language-independent way to write out an algorithm for people to read", ["a programming language a computer runs", "a type of flowchart", "a kind of error"], "It is not run by a computer."),
        mc("Basics", "Which is NOT a goal of good pseudocode?", "following one language's exact syntax", ["being clear", "being consistent", "showing the logic"], "It should work for any language."),
        mc("Key ideas", "In pseudocode, `SET total ← 0` means", "store the value $0$ in `total`", ["compare `total` to $0$", "print $0$", "end the loop"], "The arrow means store."),
        mc("Key ideas", "A block such as `IF ... THEN` is usually finished with", "`END IF`", ["`STOP`", "`NEXT`", "a colon"], "Each block has an end marker."),
        mc("Worked examples", "How many times does the loop run?\n" + pseudo("SET n ← 4721", "SET count ← 0", "WHILE n > 0", "    SET n ← n DIV 10", "    SET count ← count + 1", "END WHILE"), "$4$", ["$1$", "$3$", "$5$"], "$4721, 472, 47, 4, 0$."),
        mc("Worked examples", "What is output for $85$?\n" + pseudo("IF score >= 90 THEN", "    OUTPUT \"A\"", "ELSE IF score >= 80 THEN", "    OUTPUT \"B\"", "ELSE", "    OUTPUT \"C or below\"", "END IF"), "`B`", ["`A`", "`C or below`", "nothing"], "The second test is the first one that passes."),
        mc("Worked examples", "`FOR i FROM 1 TO 5` adding $i$ to `total` (starting at $0$) gives", "$15$", ["$5$", "$10$", "$25$"], "$1+2+3+4+5$.", true),
        mc("Theory and proofs", "A pseudocode `FOR i FROM 1 TO n` becomes in Python", "`for i in range(1, n + 1):`", ["`for i in range(1, n):`", "`for i in range(n):`", "`for i from 1 to n:`"], "The stop value of `range` is excluded."),
        mc("Theory and proofs", "A list item that is at position $2$ when counting from $1$ is at Python index", "$1$", ["$2$", "$3$", "$0$"], "Python counts from $0$."),
        mc("Theory and proofs", "The loop `SET n ← 10`, `WHILE n > 0`, `OUTPUT n`, `END WHILE` is wrong because", "nothing changes `n`, so it never ends", ["`OUTPUT` is not allowed", "`n` is too large", "`WHILE` cannot count"], "It needs `SET n ← n - 1`.", true),
        mc("Common mistakes", "Writing \"do the calculation\" as a step is a mistake because", "it is too vague to follow", ["it is too short to read", "it uses a verb", "pseudocode forbids words"], "Each step must be precise."),
        mc("Common mistakes", "Using `=` both to store and to compare in pseudocode", "makes the meaning unclear", ["is required", "is faster", "is the same as `←`"], "Use `←` to store."),
        mc("Common mistakes", "Forgetting to set `total ← 0` before adding to it is a", "mistake that leaves the starting value undefined", ["good shortcut", "style choice", "way to speed up the loop"], "The accumulator must start somewhere.", true),
        mc("Quick reference", "`DIV` means", "whole-number division", ["remainder", "decimal division", "a loop"], "`MOD` gives the remainder."),
        mc("Quick reference", "`FOR EACH item IN list` is used to", "go through every item of a list", ["delete the list", "count to ten", "end the algorithm"], "It becomes a `for` loop in Python."),
      ],
    },
    {
      id: "searching-and-simple-sorting-algorithms",
      subject: "Computer Science",
      stage: "High school",
      title: "Searching and Simple Sorting",
      keywords: ["searching a list for a value", "linear search through a list", "how binary search works", "binary search step by step", "selection sort by hand", "bubble sort passes", "sorting a list by hand", "simple sorting algorithms", "sorting numbers into order", "search and sort", "how does binary search work", "how does linear search work", "explain binary search", "explain linear search", "what is binary search", "what is linear search", "how does bubble sort work", "how does selection sort work", "what is bubble sort", "what is selection sort", "how do i sort a list by hand", "how do i search a list"],
      intro: [
        "**Searching** means finding whether a value is in a collection and where. **Sorting** means putting a collection in order, such as numbers from smallest to largest or names alphabetically. They are two of the most common jobs a computer does, from finding a contact to ordering search results.",
        "The two kinds of search are **linear search** (check every item one by one) and **binary search** (repeatedly cut a sorted list in half). The simple sorts, **selection sort** and **bubble sort**, are easy to understand and show the idea of sorting, though they are slow on large lists.",
        "The key lesson is that the choice of algorithm changes how long a job takes: for a million items, a linear search may need up to a million steps and a binary search only about twenty.",
      ],
      key: [
        "**Linear search:** look at each item in turn until you find the target or reach the end. It works on any list and takes up to $n$ steps for $n$ items.",
        "**Binary search:** only for a **sorted** list. Look at the middle item. If it is the target, stop. If the target is smaller, search the left half; if larger, the right half. Each step halves the list.",
        "**Selection sort:** find the smallest item in the unsorted part and swap it to the front; repeat for the rest.",
        "**Bubble sort:** compare neighbors and swap them if they are in the wrong order; repeat passes until the list is sorted. Each pass moves the largest remaining item to the end.",
        "**Cost:** for $n$ items, both simple sorts make about $\\frac{n(n-1)}{2}$ comparisons: $10$ for $5$ items, $4950$ for $100$, $499{,}500$ for $1000$.",
        "**In Python:** `x in nums` searches, `nums.index(x)` gives the position, `sorted(nums)` returns a sorted copy, and `nums.sort()` sorts in place. Real programs use these, which are much faster than hand-written simple sorts.",
      ],
      theory: [
        "**Why binary search needs a sorted list.** The halving works because one comparison with the middle item tells you which half the target must be in: everything on the other side is too small or too large. If the list is not sorted, that conclusion is false and the search can miss the target.",
        "**The power of halving.** Each step of binary search discards half of what is left, so doubling the list adds only **one** more step. A list of $1000$ needs at most $10$ steps and $1{,}000{,}000$ items need at most $20$, because $2^{20}=1{,}048{,}576$.",
        "**Is it worth sorting first?** Sorting costs time, so for a **single** search a linear search is cheaper. For **many** searches on the same data it pays to sort once. Searching $1{,}000{,}000$ items $1000$ times linearly could take up to about a billion comparisons, but sorting once (about $20$ million steps with a good sort) and then binary searching $1000$ times (about $20{,}000$ steps) is roughly fifty times less work.",
        "**Why simple sorts are slow.** Selection sort and bubble sort compare about every pair of items, so doubling the list roughly **quadruples** the work. Faster methods such as merge sort split the list and merge the sorted parts, and are used in practice.",
      ],
      proofs: [
        "**Linear search.**\n" + code("def linear_search(items, target):", "    for i in range(len(items)):", "        if items[i] == target:", "            return i", "    return -1", "", "print(linear_search([4, 8, 15], 8), linear_search([4, 8, 15], 9))") + "Searching for $8$ finds it at index $1$ after $2$ comparisons; searching for $9$ checks all $3$ items and gives `-1`. The output is `1 -1`.",
        "**Binary search trace.** Search the sorted list $[3, 8, 15, 21, 27, 34, 42]$ (indexes $0$ to $6$) for $27$:\n" + pseudo("low  high  mid  items[mid]  decision", "0    6     3    21          21 < 27, go right (low = 4)", "4    6     5    34          34 > 27, go left (high = 4)", "4    4     4    27          found at index 4") + "It takes $3$ steps; a linear search would have taken $5$.",
        "**Binary search in code.**\n" + code("def binary_search(items, target):", "    low = 0", "    high = len(items) - 1", "    while low <= high:", "        mid = (low + high) // 2", "        if items[mid] == target:", "            return mid", "        elif items[mid] < target:", "            low = mid + 1", "        else:", "            high = mid - 1", "    return -1") + "The loop ends when `low` passes `high`, meaning the range is empty. Searching for $10$ in the same list checks $21$, then $8$, then $15$, and returns `-1` after $3$ comparisons.",
        "**Selection sort trace** on $[5, 2, 9, 1]$:\n" + pseudo("start            [5, 2, 9, 1]", "smallest is 1    swap with first: [1, 2, 9, 5]", "smallest of [2, 9, 5] is 2, already in place: [1, 2, 9, 5]", "smallest of [9, 5] is 5, swap: [1, 2, 5, 9]") + "After $3$ passes the list is sorted. Each pass fixes one more item at the front.",
        "**Bubble sort trace** on $[5, 2, 9, 1]$. Pass $1$: compare $5,2$ (swap), $5,9$ (no), $9,1$ (swap), giving $[2, 5, 1, 9]$ with $9$ in its place. Pass $2$: compare $2,5$ (no), $5,1$ (swap), giving $[2, 1, 5, 9]$. Pass $3$: compare $2,1$ (swap), giving $[1, 2, 5, 9]$. That is $3+2+1=6$ comparisons in all.",
        "**Counting comparisons.** With $n$ items, the first pass makes $n-1$ comparisons, the next $n-2$, and so on down to $1$, giving $(n-1)+(n-2)+\\dots+1=\\frac{n(n-1)}{2}$. For $n=4$ that is $6$ (as above), for $n=100$ it is $4950$, and for $n=1000$ it is $499{,}500$. Ten times as many items need about a hundred times as many comparisons.",
        "**How many halvings?** Starting from $1{,}000{,}000$ items, halving gives $500{,}000$, $250{,}000$, and so on, reaching $1$ after about $20$ steps, since $2^{20}=1{,}048{,}576$ is the first power of two above one million. Linear search might need $1{,}000{,}000$ comparisons for the same list. For $7$ items the most binary search needs is $3$ steps.",
      ],
      example: [
        "**A dictionary.** To find a word you open the book near the middle, see whether your word comes before or after, and repeat on the correct half. That is binary search, and it works because the words are sorted.",
        "**Sorting cards.** Putting a hand of cards in order by repeatedly picking the smallest remaining card is a selection sort.",
        "**Sorting in Python.**\n" + code("print(sorted([5, 2, 9, 1]))", "print(sorted(['pear', 'apple', 'fig']))") + "The output is `[1, 2, 5, 9]` and `['apple', 'fig', 'pear']`. The original lists are not changed, because `sorted` returns a new list.",
      ],
      mistakes: [
        "Using binary search on a list that is **not sorted**, which can miss items that are there.",
        "Mistakes in the middle and the bounds: using `low = mid` instead of `low = mid + 1` can loop forever.",
        "Believing bubble sort is fast. It is simple, but for large lists it is very slow.",
        "Sorting a list before a **single** search, which costs more than a linear search.",
        "Forgetting that `nums.sort()` changes the list and returns `None`, while `sorted(nums)` returns a new list.",
        "Mixing up the **position** found and the **value** found.",
      ],
      formulas: [
        "linear search: up to $n$ comparisons",
        "binary search: about $\\log_2n$ comparisons (at most $20$ for $10^6$ items), sorted data only",
        "selection and bubble sort: about $\\frac{n(n-1)}{2}$ comparisons",
        "`sorted(x)` returns a new list; `x.sort()` sorts in place",
        "sort once, search many times",
      ],
      deep: {
        intro: [
          "**Insertion sort.** Take the items one at a time and insert each into its place among the ones already sorted, like sorting a hand of playing cards. It is quick on lists that are nearly in order.",
          "**Faster sorts.** **Merge sort** splits the list in half, sorts each half and merges them, taking about $n\\log_2n$ steps. For $1{,}000{,}000$ items that is about $20$ million steps, compared with about a **trillion** for a simple sort. Python's built-in sort (called Timsort) combines merge sort with insertion sort.",
          "**Big-O.** Computer scientists describe these growth rates with Big-O notation: linear search is $O(n)$, binary search $O(\\log n)$, simple sorts $O(n^2)$ and merge sort $O(n\\log n)$. See the Big-O guide for more.",
        ],
        key: [
          "**Insertion sort:** insert each item into the sorted part.",
          "**Merge sort:** split, sort each half, merge: about $n\\log_2n$ steps.",
          "**Big-O:** $O(n)$, $O(\\log n)$, $O(n^2)$, $O(n\\log n)$.",
        ],
        example: [
          "**Insertion sort trace** on $[5, 2, 9, 1]$: insert $2$ to get $[2, 5, 9, 1]$; $9$ stays; insert $1$ to get $[1, 2, 5, 9]$.",
          "**Cost comparison.** For $1{,}000{,}000$ items a simple sort does about $10^{12}$ comparisons but merge sort only about $2\\times10^{7}$, around $50{,}000$ times less.",
          "**Sorting by a rule.** `sorted(['pear', 'apple', 'fig'], key=len)` sorts by length and gives `['fig', 'pear', 'apple']`.",
        ],
        mistakes: [
          "Writing your own simple sort in a real program when the built-in `sorted` is faster and well tested.",
          "Assuming all sorts have the same cost: the choice matters a great deal for large data.",
          "Forgetting that equal items may change order in an unstable sort (when order among equals matters).",
        ],
        formulas: [
          "merge sort $\\approx n\\log_2n$ steps",
          "insertion sort: insert each item into the sorted part",
          "$n=10^6$: $n^2=10^{12}$ versus $n\\log_2n\\approx2\\times10^7$",
        ],
      },
      quiz: [
        mc("Basics", "Linear search", "checks each item in turn until it finds the target", ["needs a sorted list", "cuts the list in half each time", "sorts the list first"], "It works on any list."),
        mc("Basics", "Sorting means", "putting items in order", ["finding an item", "deleting items", "counting items"], "Such as smallest to largest."),
        mc("Key ideas", "Binary search requires the list to be", "sorted", ["short", "numbers only", "unique"], "The halving only works with order."),
        mc("Key ideas", "A bubble sort pass moves", "the largest remaining item to the end", ["the smallest item to the end", "the middle item to the front", "nothing"], "Neighbors swap until it settles."),
        mc("Worked examples", "Binary search for $27$ in $[3, 8, 15, 21, 27, 34, 42]$ takes", "$3$ steps", ["$1$ step", "$5$ steps", "$7$ steps"], "Middle values $21$, $34$, then $27$."),
        mc("Worked examples", "After pass $1$ of bubble sort on $[5, 2, 9, 1]$ the list is", "`[2, 5, 1, 9]`", ["`[1, 2, 5, 9]`", "`[2, 5, 9, 1]`", "`[5, 2, 1, 9]`"], "The $9$ has moved to the end."),
        mc("Worked examples", "How many comparisons does a simple sort of $100$ items make?", "about $4950$", ["about $100$", "about $200$", "about $10{,}000{,}000$"], "$\\frac{100\\cdot99}{2}$.", true),
        mc("Theory and proofs", "Binary search needs about how many steps for $1{,}000{,}000$ sorted items?", "$20$", ["$1000$", "$500{,}000$", "$1{,}000{,}000$"], "$2^{20}\\approx1{,}048{,}576$."),
        mc("Theory and proofs", "Doubling the size of a list for binary search adds", "one step", ["double the steps", "ten steps", "no steps"], "One more halving."),
        mc("Theory and proofs", "Doubling a list for a simple sort makes the work about", "four times as large", ["twice as large", "the same", "half as large"], "Comparisons grow with $n^2$.", true),
        mc("Common mistakes", "Using binary search on an unsorted list can", "miss values that are in the list", ["never fail", "be faster than linear search", "sort the list"], "The halving logic breaks."),
        mc("Common mistakes", "For a single search of an unsorted list, it is usually best to", "use linear search", ["sort first, then binary search", "sort twice", "do nothing"], "Sorting costs more than one scan."),
        mc("Common mistakes", "After `x = nums.sort()`, `x` is", "`None`", ["the sorted list", "`True`", "the first item"], "`sort()` changes the list in place.", true),
        mc("Quick reference", "Which returns a new sorted list?", "`sorted(nums)`", ["`nums.sort()`", "`nums.index(x)`", "`len(nums)`"], "The original is unchanged."),
        mc("Quick reference", "Selection sort works by", "repeatedly moving the smallest remaining item to the front", ["comparing every pair twice", "cutting the list in half", "reversing the list"], "One item is fixed per pass."),
      ],
    },
  );

  // ---------------------------------------------------------------- diagrams
  // Pseudocode and Python side by side for "largest in a list".
  const sideBySide = (() => {
    const pseudoLines = ["SET largest ← first item", "FOR EACH item IN list", "    IF item > largest THEN", "        SET largest ← item", "    END IF", "END FOR", "OUTPUT largest"];
    const pythonLines = ["largest = nums[0]", "for item in nums:", "    if item > largest:", "        largest = item", "", "", "print(largest)"];
    let inner = rect(14, 12, 224, 28, "fg-fill-a", 6) + text(126, 31, "Pseudocode (for people)", label("fg-ta", "middle", 12)) + rect(250, 12, 216, 28, "fg-fill-c", 6) + text(358, 31, "Python (for the computer)", label("fg-ta", "middle", 12));
    // SVG text collapses leading spaces, so each indent level (four spaces) becomes a sideways shift.
    const indented = (x, i, line) => text(x + ((line.length - line.trimStart().length) / 4) * 16, 62 + i * 22, line.trimStart(), label("fg-t", "start", 11));
    pseudoLines.forEach((line, i) => { inner += indented(22, i, line); });
    pythonLines.forEach((line, i) => { inner += indented(260, i, line); });
    inner += text(240, 226, "Same steps, same order: only the spelling differs", label("fg-tm", "middle", 12));
    return FG.svg(inner, "Pseudocode and Python for finding the largest item in a list shown side by side with the same structure of a set, a loop with an if, and an output", { w: 480, h: 240 });
  })();
  // A small table that maps pseudocode ideas to Python.
  const constructTable = (() => {
    const rows = [["store a value", "SET x ← 5", "x = 5"], ["read input", "INPUT name", "name = input()"], ["show output", "OUTPUT x", "print(x)"], ["decision", "IF x > 3 THEN ... END IF", "if x > 3:"], ["count loop", "FOR i FROM 1 TO 5", "for i in range(1, 6):"], ["repeat while", "WHILE n > 0 ... END WHILE", "while n > 0:"], ["function", "FUNCTION f(x) ... RETURN", "def f(x): ... return"]];
    let inner = text(24, 20, "idea", label("fg-tb", "start", 12)) + text(130, 20, "pseudocode", label("fg-tb", "start", 12)) + text(320, 20, "Python", label("fg-tb", "start", 12));
    rows.forEach(([idea, pc, py], i) => {
      const y = 28 + i * 30;
      inner += rect(14, y, 452, 26, i % 2 ? "fg-fill-a" : "fg-fill-c", 4) + text(24, y + 18, idea, label("fg-tm", "start", 11)) + text(130, y + 18, pc, label("fg-ta", "start", 11)) + text(320, y + 18, py, label("fg-ta", "start", 11));
    });
    return FG.svg(inner, "A table matching seven programming ideas, storing, input, output, decision, counting loop, while loop and function, to their pseudocode form and their Python form", { w: 480, h: 248 });
  })();
  FIGURES["pseudocode-writing-and-reading-algorithms"] = [
    { section: "Key ideas", caption: "Pseudocode keeps the steps and the structure of code but drops the language's rules.", svg: sideBySide },
    { section: "Worked examples", caption: "Translating is mostly one-to-one: each pseudocode idea has a matching Python form.", svg: constructTable },
  ];

  // Binary search for 27: the list, the active range and the middle at each of three steps.
  const binarySteps = (() => {
    const items = [3, 8, 15, 21, 27, 34, 42];
    const steps = [[0, 6, 3, "21 < 27: go right"], [4, 6, 5, "34 > 27: go left"], [4, 4, 4, "27 found!"]];
    let inner = text(20, 18, "search for 27 in a sorted list", label("fg-ta", "start", 13));
    steps.forEach(([low, high, mid, note], r) => {
      const y = 32 + r * 54;
      items.forEach((v, i) => {
        const active = i >= low && i <= high;
        const cls = i === mid ? "fg-fill-b" : active ? "fg-fill-a" : "fg-box";
        inner += rect(20 + i * 44, y, 40, 34, cls, 4) + text(40 + i * 44, y + 23, String(v), label(active ? "fg-ta" : "fg-tm", "middle", 14));
      });
      inner += text(338, y + 14, "step " + (r + 1), label("fg-tb", "start", 12)) + text(338, y + 30, note, label("fg-t", "start", 11));
    });
    inner += text(240, 206, "orange = the middle item checked; blue = still possible; plain = ruled out", label("fg-tm", "middle", 11));
    return FG.svg(inner, "Three rows showing binary search for 27 in seven sorted numbers: step one checks 21 and keeps the right half, step two checks 34 and keeps the left part, step three checks 27 and finds it", { w: 480, h: 220 });
  })();
  // Bubble sort passes on 5, 2, 9, 1, with the settled tail marked.
  const bubblePasses = (() => {
    const rows = [["start", [5, 2, 9, 1], 0], ["after pass 1", [2, 5, 1, 9], 1], ["after pass 2", [2, 1, 5, 9], 2], ["after pass 3", [1, 2, 5, 9], 3]];
    let inner = text(20, 18, "bubble sort on 5, 2, 9, 1", label("fg-ta", "start", 13));
    rows.forEach(([name, values, settled], r) => {
      const y = 30 + r * 46;
      inner += text(20, y + 24, name, label("fg-t", "start", 12));
      values.forEach((v, i) => { inner += rect(140 + i * 52, y, 46, 34, i >= values.length - settled ? "fg-fill-c" : "fg-fill-a", 4) + text(163 + i * 52, y + 23, String(v), label("fg-ta", "middle", 15)); });
    });
    inner += text(380, 84, "green = in its final", label("fg-tc", "start", 11)) + text(380, 98, "place at the end", label("fg-tc", "start", 11));
    inner += text(380, 130, "3 + 2 + 1 = 6", label("fg-ta", "start", 13)) + text(380, 146, "comparisons in all", label("fg-tm", "start", 11));
    inner += text(240, 222, "Each pass bubbles the largest remaining item to the end", label("fg-tm", "middle", 12));
    return FG.svg(inner, "Four rows showing bubble sort on 5, 2, 9, 1: the start, then after each of three passes, with the largest items settling at the right end until the list reads 1, 2, 5, 9", { w: 480, h: 238 });
  })();
  FIGURES["searching-and-simple-sorting-algorithms"] = [
    { section: "Key ideas", caption: "Binary search throws away half of the remaining list at every step.", svg: binarySteps },
    { section: "Worked examples", caption: "Bubble sort: each pass settles one more item at the end of the list.", svg: bubblePasses },
  ];
})();
