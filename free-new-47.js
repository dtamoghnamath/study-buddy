// Free-response questions for guides added after the first library (batch 47: computer science, undergraduate, algorithms).

(() => {

  Object.assign(FREE_RESPONSE, {
    "greedy-algorithms-exchange-argument": [
      fr(
        "Activities (start, finish): $(1,3),(2,5),(4,7),(6,8),(8,10),(9,12)$. (a) Apply the earliest-finish-time rule and list the chosen activities. (b) Show that choosing the **shortest** activity first can fail, using $(0,4),(3,6),(5,9)$. (c) Show that choosing the **earliest start** can fail, using $(0,10),(1,3),(4,6),(7,9)$. (d) What is the running time of the correct greedy algorithm, and why?",
        "**(a)** Sorted by finish time the list is already $(1,3),(2,5),(4,7),(6,8),(8,10),(9,12)$. Take $(1,3)$. $(2,5)$ starts at $2<3$, so skip. Take $(4,7)$. $(6,8)$ starts at $6<7$, skip. Take $(8,10)$. $(9,12)$ starts at $9<10$, skip. The schedule is $(1,3),(4,7),(8,10)$: $3$ activities.",
        "**(b)** The shortest activity is $(3,6)$ (length $3$); it overlaps both others, so shortest-first schedules only $1$ activity. The earliest-finish rule takes $(0,4)$ and then $(5,9)$: $2$ activities, which is optimal.",
        "**(c)** The earliest start is $(0,10)$, which overlaps everything and leaves just $1$ activity. The earliest-finish rule takes $(1,3),(4,6),(7,9)$: $3$ activities.",
        "**(d)** $O(n\\log n)$. Sorting by finish time costs $O(n\\log n)$, and one pass over the sorted list, remembering the last finish time, costs $O(n)$.",
      ),
      fr(
        "(a) Build a Huffman code for frequencies $A{:}40$, $B{:}30$, $C{:}15$, $D{:}10$, $E{:}5$ (percent) and find the average code length. (b) Compare it with a fixed-length code. (c) For items $(w,v)=(10,60),(20,100),(30,120)$ with capacity $40$, find the fractional knapsack optimum, the greedy-by-ratio $0/1$ result and the true $0/1$ optimum.",
        "**(a)** Merge the two smallest: $E{:}5+D{:}10=15$. Next smallest are $C{:}15$ and that new $15$: merge to $30$. Then $B{:}30$ with the $30$: merge to $60$. Finally $A{:}40+60=100$. The depths are $A{:}1$, $B{:}2$, $C{:}3$, $D{:}4$, $E{:}4$, giving codes such as $A=0$, $B=10$, $C=110$, $E=1110$, $D=1111$. Average length $=0.40(1)+0.30(2)+0.15(3)+0.10(4)+0.05(4)=2.05$ bits.",
        "**(b)** Five symbols need $\\lceil\\log_25\\rceil=3$ bits each in a fixed-length code, so Huffman saves $\\frac{3-2.05}{3}=32\\%$. The entropy bound is $2.009$ bits, so $2.05$ is close to the best any code could do.",
        "**(c)** The ratios are $6,5,4$. Fractional greedy takes items $1$ and $2$ (weight $30$, value $160$) and $\\frac{10}{30}$ of item $3$ (value $40$): total $200$. The $0/1$ version of the ratio rule takes items $1$ and $2$ ($160$), and item $3$ does not fit. The true $0/1$ optimum is items $1$ and $3$ (weight $40$, value $180$). So greedy by ratio is not optimal for $0/1$ (and cannot be fixed by tie-breaking).",
      ),
    ],
    "divide-and-conquer-recurrences-master-theorem": [
      fr(
        "Solve each recurrence, using the master theorem when it applies: (a) $T(n)=8T(n/2)+n^2$; (b) $T(n)=2T(n/2)+n^2$; (c) $T(n)=9T(n/3)+n$; (d) $T(n)=2T(n/2)+n\\log n$. (e) Which case of the master theorem does merge sort fall in, and why?",
        "**(a)** $\\log_28=3$ and $f(n)=n^2=O(n^{3-1})$: case $1$, so $T(n)=\\Theta(n^3)$.",
        "**(b)** $\\log_22=1$ and $f(n)=n^2=\\Omega(n^{1+1})$. The regularity condition holds: $2f(n/2)=\\frac{n^2}{2}\\leq\\frac12f(n)$. Case $3$, so $T(n)=\\Theta(n^2)$.",
        "**(c)** $\\log_39=2$ and $f(n)=n=O(n^{2-1})$: case $1$, so $T(n)=\\Theta(n^2)$.",
        "**(d)** Here $n^{\\log_22}=n$ and $f(n)=n\\log n$ is larger than $n$ by only a logarithmic factor, not by a polynomial factor $n^\\varepsilon$, so the basic master theorem does not apply. The recursion tree has $\\log n$ levels each costing about $n\\log n$ or less, and the extended version gives $\\Theta(n\\log^2n)$.",
        "**(e)** Merge sort has $a=b=2$ and $f(n)=n=\\Theta(n^{\\log_22})$, which is case $2$: the work is the same on every level, so the total is $n$ times the $\\log n$ levels, $\\Theta(n\\log n)$.",
      ),
      fr(
        "(a) Use Karatsuba's method to compute $56\\times78$, showing the three products. (b) How many inversions does $[6,2,5,1,3]$ have, and how does merge sort count them in $O(n\\log n)$? (c) Why is plain recursive Fibonacci a poor use of divide and conquer, even though it splits a problem into smaller ones?",
        "**(a)** $a=5,b=6,c=7,d=8$. $ac=35$, $bd=48$, $(a+b)(c+d)=11\\cdot15=165$. Then $ad+bc=165-35-48=82$, and the product is $35\\cdot100+82\\cdot10+48=3500+820+48=4368$. Check: $56\\cdot78=4368$ ✓.",
        "**(b)** The pairs out of order are $(6,2),(6,5),(6,1),(6,3),(2,1),(5,1),(5,3)$: $7$ inversions. In merge sort's merge step, whenever an element of the right half is output while $k$ elements remain in the left half, those $k$ pairs are inversions; adding up these counts over all merges (and the counts from the recursive calls) gives the total in $O(n\\log n)$, instead of the $O(n^2)$ of testing every pair.",
        "**(c)** The subproblems $F(n-1)$ and $F(n-2)$ **overlap**: both need $F(n-3)$, and so on, so the same values are computed over and over and the number of calls grows exponentially, about $1.618^n$. Divide and conquer works when subproblems are independent; for overlapping subproblems, dynamic programming (storing each answer once) takes $O(n)$ time.",
      ),
    ],
  });
})();
