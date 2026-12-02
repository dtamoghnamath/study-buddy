// Free-response questions: computer science, economics, earth and space science, psychology,
// history, statistics, and writing.

Object.assign(FREE_RESPONSE, {
  "big-o": [
    fr(
      "Prove that $n\\log n$ is not $O(n)$. Argue by contradiction from the definition of Big-O.",
      "Suppose, for contradiction, that there are constants $c>0$ and $n_0$ such that $n\\log_2n\\le cn$ for all $n\\ge n_0$.",
      "Dividing by $n$ gives $\\log_2n\\le c$ for all $n\\ge n_0$.",
      "But $\\log_2n$ grows without bound: for $n>2^c$ (and $n\\ge n_0$) we have $\\log_2n>c$. This contradicts the assumption, so no such constants exist and $n\\log n$ is not $O(n)$.",
    ),
    fr(
      "A program runs the nested loops for i in 1..n: for j in 1..i: work(). Count exactly how many times work() is called, and give the Big-O running time. Explain why the inner loop's dependence on $i$ does not change the order of growth.",
      "For each $i$, the inner loop runs $i$ times, so the total is $1+2+\\cdots+n=\\frac{n(n+1)}2$.",
      "That equals $\\frac12n^2+\\frac12n$. For $n\\ge1$ it is at most $n^2$ and at least $\\frac12n^2$, so the running time is $\\Theta(n^2)$, in particular $O(n^2)$.",
      "The inner loop does half the work of a loop to $n$ on average, but constant factors do not matter in Big-O: halving $n^2$ still gives quadratic growth.",
    ),
  ],
  "number-systems": [
    fr(
      "Convert the decimal fraction $0.1$ to binary and explain why a computer cannot store it exactly in a floating-point number.",
      "Multiply by $2$ repeatedly and record the integer parts: $0.1\\to0.2\\,(0)$, $0.4\\,(0)$, $0.8\\,(0)$, $1.6\\,(1)$, then $0.6\\to1.2\\,(1)$, $0.4\\ldots$ and the cycle $0.4,0.8,1.6,1.2$ repeats.",
      "So $0.1_{10}=0.0\\overline{0011}_2=0.000110011001100\\ldots$, a repeating binary fraction (like $\\frac13=0.333\\ldots$ in decimal).",
      "A floating-point number stores only a finite number of bits (53 significant bits for a double), so the infinite expansion must be cut off. The stored value is slightly different from $0.1$, which is why $0.1+0.2\\neq0.3$ exactly in most programming languages.",
    ),
    fr(
      "Prove that $n$ binary digits can represent the unsigned integers $0$ to $2^n-1$, and explain how two's complement lets the same $n$ bits represent $-2^{n-1}$ to $2^{n-1}-1$.",
      "The largest value uses all ones: $\\sum_{i=0}^{n-1}2^i=2^n-1$, by the geometric series formula $\\frac{2^n-1}{2-1}$. Every value from $0$ to that maximum is represented exactly once, since there are $2^n$ bit patterns.",
      "In two's complement the leading bit has weight $-2^{n-1}$ instead of $+2^{n-1}$. The patterns starting with $0$ give $0$ to $2^{n-1}-1$, and those starting with $1$ give $-2^{n-1}$ to $-1$.",
      "To negate a number, invert all bits and add $1$. For example, with $8$ bits, $5=00000101$ gives $11111010+1=11111011=-5$. Addition circuits then work the same for signed and unsigned numbers.",
    ),
  ],
  "boolean-logic": [
    fr(
      "Use De Morgan's laws to simplify $\\neg(A\\wedge\\neg B)$, and confirm the result with a truth table.",
      "De Morgan's law says $\\neg(X\\wedge Y)=\\neg X\\vee\\neg Y$. With $X=A$ and $Y=\\neg B$: $\\neg(A\\wedge\\neg B)=\\neg A\\vee\\neg\\neg B=\\neg A\\vee B$.",
      "Truth table, rows $(A,B)$: $(0,0)\\to A\\wedge\\neg B=0$, so the negation is $1$; $(0,1)\\to0\\to1$; $(1,0)\\to1\\to0$; $(1,1)\\to0\\to1$.",
      "And $\\neg A\\vee B$ gives $1,1,0,1$ in the same rows. The columns match, so the expressions are equivalent. This is the logical implication $A\\Rightarrow B$.",
    ),
    fr(
      "Show that NAND is functionally complete by building NOT, AND and OR using only NAND gates.",
      "NOT: $\\neg A=A\\ \\text{NAND}\\ A$, since $A\\wedge A=A$ and the NAND negates it.",
      "AND: $A\\wedge B=\\neg(A\\ \\text{NAND}\\ B)$, which is a NAND followed by the NOT built above, that is, $(A\\text{ NAND }B)\\text{ NAND }(A\\text{ NAND }B)$.",
      "OR: by De Morgan, $A\\vee B=\\neg(\\neg A\\wedge\\neg B)=(\\neg A)\\ \\text{NAND}\\ (\\neg B)=(A\\text{ NAND }A)\\text{ NAND }(B\\text{ NAND }B)$.",
      "Since NOT, AND and OR can express every Boolean function, NAND alone can too. This is why chips can be built from a single kind of gate.",
    ),
  ],
  "sorting-recursion": [
    fr(
      "Prove by induction that the recurrence $T(n)=2T(n/2)+n$ with $T(1)=1$ has the solution $T(n)=n\\log_2n+n$ for $n$ a power of $2$.",
      "Base case: $n=1$ gives $1\\cdot0+1=1=T(1)$.",
      "Inductive step: assume $T(n/2)=\\frac n2\\log_2\\frac n2+\\frac n2$. Then $T(n)=2\\left[\\frac n2(\\log_2n-1)+\\frac n2\\right]+n=n\\log_2n-n+n+n=n\\log_2n+n$.",
      "So the formula holds for $n$ whenever it holds for $n/2$, and hence for every power of $2$. This is the running time of merge sort: $O(n\\log n)$.",
    ),
    fr(
      "Prove that any comparison-based sorting algorithm needs $\\Omega(n\\log n)$ comparisons in the worst case, using a decision tree.",
      "Each comparison has two outcomes, so the algorithm's behavior can be drawn as a binary tree whose leaves are the possible orderings it can output.",
      "To sort correctly it must distinguish all $n!$ orderings of the input, so the tree has at least $n!$ leaves. A binary tree of height $h$ has at most $2^h$ leaves, so $2^h\\ge n!$ and $h\\ge\\log_2(n!)$.",
      "Since $n!\\ge\\left(\\frac n2\\right)^{n/2}$, we get $h\\ge\\frac n2\\log_2\\frac n2=\\Omega(n\\log n)$. The height is the number of comparisons in the worst case.",
    ),
  ],
  "data-structures": [
    fr(
      "Prove that a binary tree of height $h$ (counting edges on the longest root-to-leaf path) has at most $2^{h+1}-1$ nodes, and deduce that a tree with $n$ nodes has height at least $\\log_2(n+1)-1$.",
      "Level $k$ (for $k=0,\\dots,h$) has at most $2^k$ nodes, since each node has at most two children.",
      "So the total is at most $\\sum_{k=0}^h2^k=2^{h+1}-1$.",
      "If the tree has $n$ nodes, then $n\\le2^{h+1}-1$, so $2^{h+1}\\ge n+1$ and $h\\ge\\log_2(n+1)-1$. A balanced binary search tree achieves this height, which is why lookups take $O(\\log n)$ time.",
    ),
    fr(
      "A dynamic array doubles its capacity whenever it is full. Show that appending $n$ items takes $O(n)$ total time, so each append is $O(1)$ amortized.",
      "An append costs $1$ unless the array is full, when it costs $1$ plus the time to copy all current items. Copies happen at sizes $1,2,4,\\dots,2^k$ where $2^k<n$.",
      "The total copying cost is at most $1+2+4+\\cdots+2^k<2^{k+1}\\le2n$.",
      "Adding the $n$ basic appends, the total is less than $3n$, so $O(n)$. Dividing by $n$ appends gives a constant amortized cost per append. A single append may be expensive, but expensive appends are rare.",
    ),
  ],
  "databases-sql": [
    fr(
      "Given tables Students(id, name) and Enrollments(student_id, course), write a query that returns the names of students enrolled in more than two courses, and explain the role and order of each clause.",
      "SELECT s.name FROM Students s JOIN Enrollments e ON e.student_id = s.id GROUP BY s.id, s.name HAVING COUNT(*) > 2;",
      "FROM ... JOIN first combines each student with their enrollment rows. GROUP BY then forms one group per student. HAVING COUNT(*) > 2 filters groups after counting (a WHERE clause cannot use an aggregate because it runs before grouping). SELECT finally outputs the name.",
      "Grouping by the id as well as the name keeps two students with the same name apart.",
    ),
    fr(
      "A table Enrollment(student, course, instructor, instructor_office) records that each course has one instructor and each instructor has one office. Explain which normal form it violates and give a decomposition that fixes it.",
      "The key is (student, course). The instructor depends only on the course, which is part of the key (a partial dependency, violating $2$NF), and the office depends on the instructor, a non-key attribute (a transitive dependency, violating $3$NF).",
      "These dependencies cause redundancy: an instructor's office is repeated for every enrolled student, so changing it requires many updates, and deleting the last student of a course loses the instructor information.",
      "Decompose into Enrollment(student, course), Course(course, instructor) and Instructor(instructor, office). Each fact is now stored once, and joining the tables recovers the original data.",
    ),
  ],
  "computer-networks": [
    fr(
      "A $5\\ \\text{MB}$ file is sent over a link of $40\\ \\text{Mbps}$ with a one-way propagation delay of $25\\ \\text{ms}$. How long until the last bit arrives, ignoring queuing and processing? Explain the two components.",
      "File size in bits: $5\\ \\text{MB}\\times8=40\\ \\text{Mb}$. Transmission time (pushing the bits onto the link) is $\\frac{40\\ \\text{Mb}}{40\\ \\text{Mbps}}=1\\ \\text{s}$.",
      "Propagation delay (the time for a bit to travel along the link) is $25\\ \\text{ms}$ and does not depend on the file size or the bandwidth.",
      "The last bit leaves the sender at $1\\ \\text{s}$ and arrives $0.025\\ \\text{s}$ later, so the total is $1.025\\ \\text{s}$. For large files bandwidth dominates; for small messages (like a single request) propagation delay dominates.",
    ),
    fr(
      "Explain why TCP uses a three-way handshake rather than a two-message exchange, by stating what each side must learn.",
      "Each side needs to confirm that the other can both send and receive, and each must choose and communicate its own initial sequence number.",
      "SYN from the client tells the server the client's sequence number. SYN-ACK from the server acknowledges it and tells the client the server's number, proving the server can receive and send. The final ACK from the client proves the client received the server's number.",
      "With only two messages, the server would never learn whether its reply arrived, and an old duplicate SYN from a past connection could trick the server into opening a connection the client never wanted. The third message prevents both problems.",
    ),
  ],
  "supply-demand": [
    fr(
      "Demand is $Q_d=100-2P$ and supply is $Q_s=20+3P$. Find the equilibrium price and quantity, and calculate the shortage if the government imposes a price ceiling of $P=10$.",
      "At equilibrium $Q_d=Q_s$: $100-2P=20+3P$, so $80=5P$ and $P^*=16$. Then $Q^*=100-32=68$.",
      "At the ceiling $P=10$, which is below equilibrium and so binding, $Q_d=100-20=80$ and $Q_s=20+30=50$.",
      "The shortage is $80-50=30$ units. Only $50$ units are produced, so the ceiling cuts the quantity traded and leaves consumers unable to buy $30$ units at the controlled price. This often leads to queues or black markets.",
    ),
    fr(
      "For a linear demand curve $Q=a-bP$, show that total revenue is maximized where the absolute value of the price elasticity of demand equals $1$.",
      "Revenue is $R=PQ=P(a-bP)=aP-bP^2$. Setting $\\frac{dR}{dP}=a-2bP=0$ gives $P=\\frac a{2b}$, and $R''=-2b<0$ shows a maximum. At that price $Q=a-\\frac a2=\\frac a2$.",
      "The price elasticity is $\\varepsilon=\\frac{dQ}{dP}\\cdot\\frac PQ=-b\\cdot\\frac PQ$. At the revenue-maximizing point, $|\\varepsilon|=b\\cdot\\frac{a/(2b)}{a/2}=1$.",
      "So revenue rises when price rises while demand is inelastic ($|\\varepsilon|<1$) and falls when demand is elastic ($|\\varepsilon|>1$), peaking at unit elasticity.",
    ),
  ],
  macroeconomics: [
    fr(
      "Nominal GDP is $21{,}000$ billion with a GDP deflator of $105$ (base year $=100$). Find real GDP, and the growth rate of real GDP if the previous year's real GDP was $19{,}500$ billion.",
      "Real GDP is nominal GDP divided by the price index: $\\frac{21{,}000}{1.05}=20{,}000$ billion in base-year prices.",
      "Growth rate: $\\frac{20{,}000-19{,}500}{19{,}500}\\approx0.0256$, so about $2.6\\%$.",
      "The price index removes the effect of rising prices (inflation), so the comparison shows the change in the quantity of goods and services produced.",
    ),
    fr(
      "Starting from the quantity equation $MV=PY$, derive the inflation rate when money supply grows $6\\%$, velocity is constant, and real output grows $2\\%$.",
      "Take logs and differentiate with respect to time: $\\%\\Delta M+\\%\\Delta V=\\%\\Delta P+\\%\\Delta Y$.",
      "With $V$ constant, $\\%\\Delta V=0$, so inflation is $\\%\\Delta P=\\%\\Delta M-\\%\\Delta Y=6\\%-2\\%=4\\%$.",
      "The result says that inflation arises when the money supply grows faster than real output. It is an approximation that depends on velocity staying constant, which does not hold exactly in the short run.",
    ),
  ],
  "time-value-of-money": [
    fr(
      "Derive the present value of a perpetuity paying $C$ at the end of each year at interest rate $r$, and then the present value of an annuity paying $C$ for $n$ years.",
      "Each payment is discounted: $PV=\\frac C{1+r}+\\frac C{(1+r)^2}+\\cdots$, a geometric series with first term $\\frac C{1+r}$ and ratio $\\frac1{1+r}<1$.",
      "Its sum is $\\frac{C/(1+r)}{1-1/(1+r)}=\\frac C{r}$. For example, a perpetuity paying $\\$100$ at $5\\%$ is worth $\\$2000$.",
      "An annuity of $n$ payments equals a perpetuity starting now minus a perpetuity starting after year $n$: $PV=\\frac Cr-\\frac Cr\\cdot\\frac1{(1+r)^n}=C\\cdot\\frac{1-(1+r)^{-n}}{r}$.",
    ),
    fr(
      "You borrow $\\$10{,}000$ at $6\\%$ annual interest compounded monthly, to be repaid in equal monthly payments over $3$ years. Find the monthly payment.",
      "The monthly rate is $r=\\frac{0.06}{12}=0.005$ and there are $n=36$ payments. The loan is the present value of the payments: $10{,}000=P\\cdot\\frac{1-(1.005)^{-36}}{0.005}$.",
      "Compute $(1.005)^{36}\\approx1.19668$, so $(1.005)^{-36}\\approx0.83565$ and $\\frac{1-0.83565}{0.005}\\approx32.871$.",
      "Then $P=\\frac{10{,}000}{32.871}\\approx\\$304.22$ per month, a total of about $\\$10{,}952$, so the interest paid is about $\\$952$.",
    ),
  ],
  "opportunity-cost": [
    fr(
      "In one day a worker in Country A can produce $6$ cars or $12$ TVs, and a worker in Country B can produce $2$ cars or $8$ TVs. Find each country's opportunity costs, say who has the comparative advantage in each good, and give a price range at which both gain from trade.",
      "Country A: $1$ car costs $2$ TVs, and $1$ TV costs $\\frac12$ car. Country B: $1$ car costs $4$ TVs, and $1$ TV costs $\\frac14$ car.",
      "A has the lower opportunity cost of cars ($2<4$), so A has the comparative advantage in cars. B has the lower opportunity cost of TVs ($\\frac14<\\frac12$), so B has the comparative advantage in TVs. (A is better at both goods in absolute terms, but that does not matter.)",
      "Trade is beneficial at any price between the two opportunity costs: $1$ car for between $2$ and $4$ TVs. At, say, $3$ TVs per car, A gets a car for less than it costs itself ($2$ TVs) and sells it for $3$, and B gets a car for $3$ TVs instead of $4$.",
    ),
    fr(
      "State the marginal decision rule for a firm and use a numerical example to show why producing beyond the point where marginal revenue equals marginal cost reduces profit.",
      "A firm maximizes profit by producing as long as marginal revenue $MR\\ge$ marginal cost $MC$, and stopping where they are equal (assuming $MC$ rises).",
      "Example: price $\\$10$ per unit (so $MR=10$) and marginal costs of $\\$4$, $\\$6$, $\\$8$, $\\$10$, $\\$13$ for units $1$ to $5$. Units $1$-$3$ add $6$, $4$ and $2$ to profit, unit $4$ adds $0$, and unit $5$ adds $10-13=-3$.",
      "So profit is highest at $4$ units (or $3$, equally), and producing the fifth unit lowers profit by $\\$3$. Past the point where $MC>MR$, each extra unit costs more than it earns.",
    ),
  ],
  "game-theory": [
    fr(
      "In a game, player A chooses Up or Down and player B chooses Left or Right, with payoffs (A, B): (Up, Left) $=(3,2)$, (Up, Right) $=(0,0)$, (Down, Left) $=(0,0)$, (Down, Right) $=(2,3)$. Find all pure-strategy Nash equilibria and the mixed-strategy equilibrium.",
      "Pure strategies: if B plays Left, A prefers Up ($3>0$); if A plays Up, B prefers Left ($2>0$), so (Up, Left) is an equilibrium. Similarly if B plays Right, A prefers Down ($2>0$), and if A plays Down, B prefers Right ($3>0$), so (Down, Right) is an equilibrium. The other cells are not.",
      "Mixed: let A play Up with probability $p$ and B play Left with probability $q$. B must be indifferent: $2p+0(1-p)=0p+3(1-p)$, so $2p=3-3p$ and $p=\\frac35$. A must be indifferent: $3q=2(1-q)$, so $q=\\frac25$.",
      "The mixed equilibrium is A plays Up with probability $\\frac35$ and B plays Left with probability $\\frac25$. It is a coordination game with two pure equilibria that each player prefers differently.",
    ),
    fr(
      "In a repeated prisoner's dilemma with payoffs $3$ (both cooperate), $5$ (defect against a cooperator), $1$ (both defect) and a discount factor $\\delta$, find the condition under which the grim-trigger strategy sustains cooperation.",
      "Grim trigger: cooperate until the other defects, then defect forever. Following the strategy gives $3+3\\delta+3\\delta^2+\\cdots=\\frac3{1-\\delta}$.",
      "Deviating once gives $5$ today and then mutual defection forever, worth $1$ per period: $5+\\delta\\cdot\\frac1{1-\\delta}$.",
      "Cooperation is sustained when $\\frac3{1-\\delta}\\ge5+\\frac\\delta{1-\\delta}$. Multiplying by $1-\\delta$: $3\\ge5(1-\\delta)+\\delta=5-4\\delta$, so $\\delta\\ge\\frac12$. Players who value the future enough find cooperation worthwhile.",
    ),
  ],
  "plate-tectonics": [
    fr(
      "The Hawaiian island of Kauai is about $5$ million years old and lies about $500\\ \\text{km}$ northwest of the Big Island, which sits above the hotspot today. Estimate the speed of the Pacific plate in cm/yr, and explain what the age pattern of the islands shows.",
      "Speed $=\\frac{\\text{distance}}{\\text{time}}=\\frac{500\\ \\text{km}}{5\\times10^6\\ \\text{yr}}=10^{-4}\\ \\text{km/yr}=10\\ \\text{cm/yr}$.",
      "The islands are older to the northwest and younger toward the southeast, where volcanoes are still active.",
      "This fits a stationary mantle hotspot with the Pacific plate moving over it: each volcano forms over the hotspot, is carried away, and a new one forms. A speed of about $10\\ \\text{cm/yr}$ is on the fast end of plate motions, which are mostly a few cm/yr (about the speed fingernails grow).",
    ),
    fr(
      "A seismograph records the S wave arriving $40\\ \\text{s}$ after the P wave. If $v_P=8\\ \\text{km/s}$ and $v_S=4.5\\ \\text{km/s}$, how far away was the earthquake? How would you locate its epicenter?",
      "The travel times are $\\frac d{v_P}$ and $\\frac d{v_S}$, and the delay is $d\\left(\\frac1{v_S}-\\frac1{v_P}\\right)=40$.",
      "So $d\\left(\\frac1{4.5}-\\frac1{8}\\right)=d(0.2222-0.125)=0.0972\\,d=40$, giving $d\\approx411\\ \\text{km}$.",
      "One station gives only a distance, so the epicenter lies on a circle of that radius around the station. Drawing circles from three stations, the epicenter is where they intersect (triangulation). The $S$-$P$ delay is larger for more distant earthquakes.",
    ),
  ],
  "rock-cycle-geologic-time": [
    fr(
      "A fossil contains $25\\%$ of its original carbon-14, whose half-life is $5730$ years. How old is it? Write the general decay formula and explain why radiocarbon dating cannot date a $200$-million-year-old fossil.",
      "The decay law is $N=N_0\\left(\\frac12\\right)^{t/t_{1/2}}$. With $\\frac N{N_0}=0.25=\\left(\\frac12\\right)^2$, two half-lives have passed.",
      "So $t=2\\times5730=11{,}460$ years.",
      "After about $10$ half-lives (roughly $57{,}000$ years) less than $0.1\\%$ of the carbon-14 remains, too little to measure. For very old rocks, geologists use isotopes with half-lives of millions to billions of years, such as uranium-238 (about $4.5$ billion years) in minerals like zircon.",
    ),
    fr(
      "A sandstone layer is cut by a granite dike, and a limestone layer lies on top of the sandstone with the dike ending at their boundary. Order the three events from oldest to youngest and name the principles you use.",
      "By the principle of superposition, sedimentary layers are deposited from the bottom up, so the sandstone is older than the limestone above it.",
      "By the principle of cross-cutting relationships, anything that cuts across a rock is younger than that rock. The dike cuts the sandstone, so the dike is younger than the sandstone.",
      "The dike stops at the boundary and does not cut the limestone, so the limestone was deposited after the dike. The order from oldest to youngest is: sandstone, granite dike, limestone (with an erosion surface between the dike and the limestone).",
    ),
  ],
  "weather-climate": [
    fr(
      "Calculate Earth's equilibrium temperature without an atmosphere for a solar constant $S=1361\\ \\text{W/m}^2$ and albedo $0.30$, using $\\sigma=5.67\\times10^{-8}\\ \\text{W m}^{-2}\\text{K}^{-4}$. Compare it with the actual average of about $288\\ \\text{K}$ and explain the difference.",
      "The absorbed power is $\\pi R^2S(1-a)$, and the planet radiates from its whole surface $4\\pi R^2\\sigma T^4$. Setting them equal gives $T^4=\\frac{S(1-a)}{4\\sigma}$.",
      "$T^4=\\frac{1361\\times0.70}{4\\times5.67\\times10^{-8}}\\approx4.2\\times10^9$, so $T\\approx255\\ \\text{K}$ ($-18^\\circ\\text{C}$).",
      "The actual mean is about $288\\ \\text{K}$, so the natural greenhouse effect warms Earth by about $33\\ \\text{K}$. Greenhouse gases (water vapor, CO$_2$, CH$_4$) absorb outgoing infrared radiation and re-emit part of it downward.",
    ),
    fr(
      "Explain, using specific heat, why a coastal city has a smaller daily and seasonal temperature range than an inland city at the same latitude.",
      "Water has a very high specific heat capacity, about $4.2\\ \\text{J/(g K)}$, compared with about $0.8$ for rock and soil. The same energy raises the temperature of water far less than that of land.",
      "Ocean water is also mixed to depth and is transparent, so heat is spread through a thick layer. The ocean therefore warms and cools slowly.",
      "Winds blowing from the sea bring this moderated temperature to the coast: cooler in summer and milder in winter, with a smaller day-night difference. Inland cities are influenced by land that heats and cools quickly.",
    ),
  ],
  "solar-system": [
    fr(
      "Use Kepler's third law to find the orbital period of an asteroid with a semi-major axis of $4\\ \\text{AU}$, and explain why the law takes this simple form in years and astronomical units.",
      "Kepler's third law says $T^2\\propto a^3$. In units where the period is in Earth years and the semi-major axis in AU, the constant is $1$, so $T^2=a^3$.",
      "For $a=4$: $T^2=64$, so $T=8$ years.",
      "The constant is $1$ because Earth itself has $a=1\\ \\text{AU}$ and $T=1\\ \\text{yr}$, and the law applies with the same constant to every body orbiting the Sun (the constant is $\\frac{4\\pi^2}{GM_\\odot}$).",
    ),
    fr(
      "Explain why the seasons are caused by Earth's axial tilt and not by its distance from the Sun. Include the evidence from the dates of perihelion and from the opposite seasons of the two hemispheres.",
      "Earth's axis is tilted about $23.5^\\circ$ from perpendicular to its orbital plane and keeps pointing in the same direction. In June the Northern Hemisphere is tilted toward the Sun, so sunlight hits it more directly, spreading the energy over a smaller area, and days are longer. In December the opposite occurs.",
      "If distance caused the seasons, both hemispheres would have summer at the same time. Instead, when it is summer in the north it is winter in the south.",
      "Earth is closest to the Sun (perihelion) in early January, during Northern Hemisphere winter, and farthest in early July. The distance changes by only about $3\\%$, which has a much smaller effect than the tilt.",
    ),
  ],
  "stars-cosmology": [
    fr(
      "Using Hubble's law $v=H_0d$ with $H_0=70\\ \\text{km/s/Mpc}$, find the recession speed of a galaxy $200\\ \\text{Mpc}$ away, and estimate the age of the universe as $\\frac1{H_0}$.",
      "$v=70\\times200=14{,}000\\ \\text{km/s}$, about $4.7\\%$ of the speed of light.",
      "To convert, $1\\ \\text{Mpc}=3.09\\times10^{19}\\ \\text{km}$, so $H_0=\\frac{70}{3.09\\times10^{19}}\\ \\text{s}^{-1}\\approx2.27\\times10^{-18}\\ \\text{s}^{-1}$.",
      "Then $\\frac1{H_0}\\approx4.4\\times10^{17}\\ \\text{s}\\approx1.4\\times10^{10}$ years, about $14$ billion years, close to the accepted age of $13.8$ billion years. This is the time since all galaxies were together if the expansion rate had been constant.",
    ),
    fr(
      "Starting from the inverse-square law $b=\\dfrac L{4\\pi d^2}$, find how much brighter a star appears if its distance is halved, and show how a star's distance can be found from its luminosity and apparent brightness.",
      "If the distance becomes $\\frac d2$, then $b'=\\frac{L}{4\\pi(d/2)^2}=\\frac{4L}{4\\pi d^2}=4b$, so the star appears $4$ times brighter.",
      "Solving the law for the distance gives $d=\\sqrt{\\frac L{4\\pi b}}$. If we know the star's luminosity $L$ (for example a Cepheid variable star, whose pulsation period tells us $L$, or a Type Ia supernova) and measure $b$, we can find $d$.",
      "Objects of known luminosity are called standard candles. They form the cosmic distance ladder, which was used to discover the expansion of the universe.",
    ),
  ],
  "learning-conditioning": [
    fr(
      "Design an experiment to teach a dog to salivate at the sound of a tone. Identify the US, UR, CS and CR, and explain extinction and spontaneous recovery.",
      "Before training, food (the unconditioned stimulus, US) naturally produces salivation (the unconditioned response, UR). The tone is a neutral stimulus that produces no salivation.",
      "Pair the tone with the food repeatedly, with the tone coming just before the food. After many pairings the tone alone produces salivation: now the tone is a conditioned stimulus (CS) and the salivation to it is the conditioned response (CR).",
      "Extinction: if the tone is presented many times without food, the CR gradually weakens. Spontaneous recovery: after a rest period, the tone may again produce some salivation, showing the learning was suppressed rather than erased.",
    ),
    fr(
      "Compare fixed-ratio, variable-ratio, fixed-interval and variable-interval reinforcement schedules, and explain why slot machines use a variable-ratio schedule.",
      "Fixed ratio: reward after a set number of responses (a reward after every $10$ items made). Variable ratio: after an unpredictable number of responses. Fixed interval: the first response after a set time (weekly paycheck). Variable interval: the first response after an unpredictable time (checking a phone for messages).",
      "Ratio schedules give higher response rates than interval ones because reward depends on how much one does. Fixed schedules produce pauses after reinforcement, while variable schedules give steady responding because the next reward could come at any time.",
      "Slot machines pay out after unpredictable numbers of plays, a variable-ratio schedule, which produces the highest and steadiest rate of responding and the greatest resistance to extinction. That is why gambling is hard to stop.",
    ),
  ],
  memory: [
    fr(
      "Describe Ebbinghaus's forgetting-curve experiment and its main finding, and explain how spaced repetition makes use of it.",
      "Ebbinghaus memorized lists of nonsense syllables (such as \"DAX\") to avoid the influence of prior knowledge, and then tested himself after different delays.",
      "He found that forgetting is fast at first and then slows: a large fraction is lost within hours and days, and the loss levels off. It is often modeled as exponential decay, $R=e^{-t/S}$, where $R$ is retention and $S$ is the strength of the memory.",
      "Each review raises $S$, so the next decline is slower. Spaced repetition schedules reviews at increasing intervals, just before forgetting, which gives longer retention with less total study time than cramming.",
    ),
    fr(
      "Explain the Atkinson-Shiffrin multi-store model and use it to explain why you forget a phone number you have just heard if you are interrupted before dialing.",
      "The model has three stores: sensory memory (a brief, very large buffer, lasting a second or so), short-term or working memory (limited to about $4$-$7$ chunks and lasting about $20$ seconds without rehearsal), and long-term memory (effectively unlimited and lasting).",
      "Information moves from sensory to short-term memory through attention, and from short-term to long-term memory through rehearsal and meaningful encoding.",
      "A phone number heard once is only in short-term memory, which is held there by rehearsal. An interruption stops the rehearsal and fills the limited capacity with new material, so the number decays or is displaced before it can be encoded in long-term memory.",
    ),
  ],
  "social-psychology": [
    fr(
      "Evaluate Milgram's obedience experiment: describe the procedure and findings, name two ethical problems, and give one reason why the results may not simply show that people are cruel.",
      "Participants (teachers) were told to give increasing electric shocks, up to $450\\ \\text{V}$, to a learner (actually an actor) for wrong answers, with an experimenter in a lab coat prompting them to continue. About $65\\%$ went to the maximum, and almost all went past $300\\ \\text{V}$.",
      "Ethical problems include deceiving participants, causing severe stress (many sweated, trembled or protested), the pressure not to withdraw, and the lasting effects of learning what they had been willing to do. This led to rules requiring informed consent and debriefing.",
      "The results depend strongly on the situation: obedience was lower when the experimenter was absent or the victim was close, or when others refused. Many participants showed distress and believed the experiment served science, so authority and the situation, rather than cruelty, strongly shaped behavior.",
    ),
    fr(
      "Explain cognitive dissonance using the Festinger and Carlsmith $1959$ experiment: what each group did, what dissonance each experienced, and why the $\\$1$ group changed its attitude more.",
      "All participants performed a boring task and were then asked to tell the next participant it was fun. One group was paid $\\$1$ and another was paid $\\$20$. Afterwards, they rated how much they had enjoyed the task.",
      "The $\\$20$ group had an adequate external justification for lying, so they felt little dissonance. The $\\$1$ group had insufficient justification: the conflict between \"the task was boring\" and \"I said it was fun for almost nothing\" created dissonance.",
      "People reduce dissonance by changing a belief. The $\\$1$ group came to see the task as more enjoyable, and they rated it higher than the $\\$20$ group did. The less external reason there is for an action, the more people change their attitudes to fit their behavior.",
    ),
  ],
  "american-founding": [
    fr(
      "Write a paragraph arguing for or against the claim that the weaknesses of the Articles of Confederation were a main cause of the Constitutional Convention. Cite at least two specific weaknesses and one piece of evidence.",
      "A strong answer states a clear position, such as: yes, because the Articles created a central government that could not govern effectively, and leaders concluded revision was necessary.",
      "Weaknesses to cite: Congress could not tax, so it relied on requests to the states and could not pay war debts; it could not regulate interstate or foreign commerce, causing trade disputes; amendments required unanimity; and there was no national executive or court system.",
      "Evidence: Shays' Rebellion ($1786$-$1787$), when indebted Massachusetts farmers rose up and the national government could not raise a force to respond, alarmed leaders and built support for the convention. A balanced answer may also note other motives, such as the interests of merchants and creditors, and that the convention was first called only to amend the Articles.",
    ),
    fr(
      "Explain how the Great Compromise and the Three-Fifths Compromise resolved disputes at the Constitutional Convention, and why each was controversial.",
      "The Great Compromise settled the clash between large states (the Virginia Plan: representation by population) and small states (the New Jersey Plan: equal representation). It created a two-house Congress: the House by population, the Senate with two members per state.",
      "The Three-Fifths Compromise concerned how to count enslaved people. Southern states wanted them counted for representation, and Northern states objected. It counted three-fifths of the enslaved population for representation and taxation.",
      "The Great Compromise was controversial because it gave small states disproportionate power in the Senate, which persists. The Three-Fifths Compromise was morally controversial because it accepted slavery and increased the political power of slaveholding states in the House and in the electoral college.",
    ),
  ],
  "industrial-revolution": [
    fr(
      "Argue whether the Industrial Revolution improved the living standards of ordinary workers in Britain before $1850$. Use at least two kinds of evidence and acknowledge the counterargument.",
      "A strong answer takes a position, such as: living standards improved slowly and unevenly, with real wages stagnating in the early decades and rising after about $1840$, while conditions in industrial towns were often worse.",
      "Evidence for hardship: long factory hours, child labor, crowded and unsanitary housing, and urban death rates higher than rural ones (cholera outbreaks); heights of workers fell in some periods. Evidence for gains: cheaper cotton clothing and food, rising real wages in the second half of the century, and eventually new laws such as the Factory Acts and the Public Health Act.",
      "Historians disagree partly because of measurement: average wages hide differences between skilled workers and others, and health and environment are hard to compare with income. A good answer names this uncertainty rather than claiming a single story.",
    ),
    fr(
      "Explain why Britain industrialized first, evaluating at least two causes (coal and iron, capital and institutions, colonies and markets, agriculture).",
      "Natural resources: Britain had abundant coal near iron ore and ports, which made steam power and iron cheap to produce and ship.",
      "Institutions and capital: secure property rights, a stable government, banks and a capital market financed investment. Agricultural improvements raised productivity so that labor was available for factories.",
      "Markets: colonies supplied raw materials such as cotton and also bought manufactured goods, and a strong navy protected trade. A good answer weighs the causes: coal alone does not explain it (other countries had coal), and institutions helped to turn resources into growth.",
    ),
  ],
  "world-wars": [
    fr(
      "Explain how the alliance system turned the assassination of Archduke Franz Ferdinand in June $1914$ into a world war. Put the key events in order.",
      "On June $28$, a Serbian nationalist assassinated the heir to the Austro-Hungarian throne in Sarajevo. Austria-Hungary, backed by Germany's \"blank check\", issued an ultimatum to Serbia and declared war on July $28$.",
      "Russia, an ally of Serbia, mobilized. Germany, allied with Austria-Hungary, declared war on Russia and then on France (Russia's ally) and invaded neutral Belgium to carry out the Schlieffen Plan.",
      "Britain, which had guaranteed Belgium's neutrality and had ties to France, declared war on Germany. Interlocking alliances, rigid mobilization plans and fear of being left behind turned a regional crisis into a continental war within about five weeks.",
    ),
    fr(
      "Compare the causes of World War II with those of World War I, discussing the Treaty of Versailles, the Great Depression and appeasement.",
      "WWI grew out of alliance commitments, militarism, imperial rivalry and nationalism, and was set off by a crisis in the Balkans.",
      "WWII had roots in the outcome of WWI: Germans resented the Treaty of Versailles (the war guilt clause, reparations, territorial losses), and the Great Depression brought economic misery that helped extremist parties such as the Nazis to win support.",
      "Aggression by Germany, Italy and Japan met weak responses: the League of Nations could not act, and Britain and France appeased Hitler (the Munich Agreement, $1938$) hoping to avoid war. The invasion of Poland in $1939$ ended appeasement. A balanced answer notes that WWII was more clearly caused by deliberate expansionist aims than WWI.",
    ),
  ],
  "us-government": [
    fr(
      "Explain how a bill becomes a law, and describe three ways a bill can be stopped, including what is needed to override a veto.",
      "A member introduces a bill in either chamber, a committee reviews, amends and votes on it, and the full chamber debates and votes. The other chamber then does the same. If the versions differ, a conference committee reconciles them, and both chambers pass the final text. The president then signs it into law.",
      "A bill can be stopped in committee (the chair never schedules it), by a Senate filibuster (which needs $60$ votes to end debate), by failing a floor vote in either chamber, or by a presidential veto.",
      "Congress can override a veto by a two-thirds vote in both the House and the Senate. If the president takes no action for ten days while Congress is in session, the bill becomes law without a signature, but if Congress adjourns it is a pocket veto.",
    ),
    fr(
      "Distinguish separation of powers from federalism, and give an example of each in action, such as Marbury v. Madison and McCulloch v. Maryland.",
      "Separation of powers divides national government among three branches (legislative, executive, judicial), each with checks on the others. Federalism divides power between the national government and the states.",
      "In Marbury v. Madison ($1803$), the Supreme Court established judicial review: the power to strike down laws that conflict with the Constitution. This is a check by the judicial branch on the legislative branch.",
      "In McCulloch v. Maryland ($1819$), the Court held that Congress could create a national bank under the \"necessary and proper\" clause and that states could not tax it. This strengthened national authority over the states, a federalism case.",
    ),
  ],
  "descriptive-statistics": [
    fr(
      "Prove that the mean $\\bar x$ minimizes the sum of squared deviations $\\sum(x_i-c)^2$ over all constants $c$.",
      "Let $S(c)=\\sum_{i=1}^n(x_i-c)^2$. Differentiating, $S'(c)=-2\\sum(x_i-c)=-2\\left(\\sum x_i-nc\\right)$.",
      "Setting $S'(c)=0$ gives $nc=\\sum x_i$, so $c=\\bar x$. Also $S''(c)=2n>0$, so this is a minimum.",
      "An algebraic alternative: $\\sum(x_i-c)^2=\\sum(x_i-\\bar x)^2+n(\\bar x-c)^2$ (the cross term vanishes because $\\sum(x_i-\\bar x)=0$), which is smallest when $c=\\bar x$.",
    ),
    fr(
      "For the data $2,4,4,4,5,5,7,9$, compute the mean, the population standard deviation, and the $z$-score of the value $9$. Interpret the $z$-score.",
      "The mean is $\\frac{2+4+4+4+5+5+7+9}8=\\frac{40}8=5$.",
      "The squared deviations are $9,1,1,1,0,0,4,16$, which sum to $32$. The population variance is $\\frac{32}8=4$, so the standard deviation is $2$.",
      "The $z$-score of $9$ is $\\frac{9-5}2=2$: it lies two standard deviations above the mean, which in a normal distribution would be higher than about $97.5\\%$ of values.",
    ),
  ],
  "linear-regression": [
    fr(
      "Derive the least-squares slope and intercept for the line $y=a+bx$ by minimizing the sum of squared errors $\\sum(y_i-a-bx_i)^2$.",
      "Let $S(a,b)=\\sum(y_i-a-bx_i)^2$. Setting $\\frac{\\partial S}{\\partial a}=-2\\sum(y_i-a-bx_i)=0$ gives $a=\\bar y-b\\bar x$.",
      "Setting $\\frac{\\partial S}{\\partial b}=-2\\sum x_i(y_i-a-bx_i)=0$ and substituting $a$ gives $\\sum x_i(y_i-\\bar y)=b\\sum x_i(x_i-\\bar x)$.",
      "Since $\\sum x_i(y_i-\\bar y)=\\sum(x_i-\\bar x)(y_i-\\bar y)$ and likewise for $x$, the slope is $b=\\frac{\\sum(x_i-\\bar x)(y_i-\\bar y)}{\\sum(x_i-\\bar x)^2}=\\frac{S_{xy}}{S_{xx}}$. The line passes through $(\\bar x,\\bar y)$.",
    ),
    fr(
      "For the data points $(1,2),(2,3),(3,5),(4,4)$ find the least-squares line and the coefficient of determination $R^2$.",
      "$\\bar x=2.5$, $\\bar y=3.5$. $S_{xx}=2.25+0.25+0.25+2.25=5$ and $S_{xy}=(-1.5)(-1.5)+(-0.5)(-0.5)+(0.5)(1.5)+(1.5)(0.5)=4$.",
      "The slope is $b=\\frac45=0.8$ and the intercept is $a=3.5-0.8\\times2.5=1.5$, so $\\hat y=1.5+0.8x$.",
      "The total sum of squares is $S_{yy}=2.25+0.25+2.25+0.25=5$. The explained part is $b^2S_{xx}=0.64\\times5=3.2$, so $R^2=\\frac{3.2}{5}=0.64$: the line explains $64\\%$ of the variation in $y$.",
    ),
  ],
  "binomial-poisson": [
    fr(
      "Prove that the binomial distribution with $n$ trials and $p=\\frac\\lambda n$ converges to the Poisson distribution as $n\\to\\infty$.",
      "$P(X=k)=\\binom nk\\left(\\frac\\lambda n\\right)^k\\left(1-\\frac\\lambda n\\right)^{n-k}=\\frac{n(n-1)\\cdots(n-k+1)}{n^k}\\cdot\\frac{\\lambda^k}{k!}\\cdot\\left(1-\\frac\\lambda n\\right)^n\\left(1-\\frac\\lambda n\\right)^{-k}$.",
      "As $n\\to\\infty$ with $k$ fixed: $\\frac{n(n-1)\\cdots(n-k+1)}{n^k}\\to1$, $\\left(1-\\frac\\lambda n\\right)^n\\to e^{-\\lambda}$, and $\\left(1-\\frac\\lambda n\\right)^{-k}\\to1$.",
      "So $P(X=k)\\to\\frac{\\lambda^ke^{-\\lambda}}{k!}$, the Poisson probability. This is why Poisson models counts of rare events from many chances.",
    ),
    fr(
      "A call centre receives calls at an average of $3$ per minute, modeled as Poisson. Find the probability of at least $2$ calls in a given minute, and the probability of no calls in two consecutive minutes.",
      "With $\\lambda=3$: $P(0)=e^{-3}\\approx0.0498$ and $P(1)=3e^{-3}\\approx0.1494$.",
      "$P(X\\ge2)=1-P(0)-P(1)=1-4e^{-3}\\approx1-0.1991=0.801$.",
      "For two minutes the mean is $6$, so $P(\\text{no calls})=e^{-6}\\approx0.0025$ (equivalently $(e^{-3})^2$, since the minutes are independent).",
    ),
  ],
  "bayesian-inference": [
    fr(
      "Starting with a Beta$(2,2)$ prior for a coin's probability of heads $\\theta$, observe $7$ heads in $10$ tosses. Show that the posterior is Beta$(9,5)$ and find the posterior mean. Compare with the maximum likelihood estimate.",
      "The prior density is proportional to $\\theta^{2-1}(1-\\theta)^{2-1}$ and the binomial likelihood is proportional to $\\theta^7(1-\\theta)^3$.",
      "By Bayes' theorem, the posterior is proportional to $\\theta^{1+7}(1-\\theta)^{1+3}=\\theta^{8}(1-\\theta)^{4}$, which is a Beta$(9,5)$ density. The Beta prior is conjugate to the binomial likelihood.",
      "The posterior mean is $\\frac{9}{9+5}=\\frac9{14}\\approx0.643$. The MLE is $\\frac7{10}=0.70$. The posterior mean is pulled slightly toward the prior mean $0.5$, and the pull shrinks as the data grow.",
    ),
    fr(
      "Explain the difference in meaning between a $95\\%$ confidence interval and a $95\\%$ Bayesian credible interval, and say which statement is a direct probability statement about the parameter.",
      "A $95\\%$ confidence interval is a procedure: if the experiment were repeated many times and an interval computed each time, about $95\\%$ of those intervals would contain the true fixed parameter. For one computed interval, the parameter is either inside or not.",
      "A $95\\%$ credible interval is computed from the posterior: given the data and the prior, the probability that the parameter lies in the interval is $95\\%$. It treats the parameter as uncertain and describes that uncertainty directly.",
      "So the credible interval gives the direct probability statement about the parameter that many people mistakenly read into a confidence interval. The cost is that it depends on the prior, which should be stated and checked.",
    ),
  ],
  "hypothesis-testing": [
    fr(
      "A coin lands heads $60$ times in $100$ tosses. Test $H_0:p=0.5$ against $H_1:p\\ne0.5$ using the normal approximation. Give the test statistic and the $p$-value, and state your conclusion at the $5\\%$ level.",
      "Under $H_0$ the number of heads has mean $50$ and standard deviation $\\sqrt{100\\cdot0.5\\cdot0.5}=5$. The test statistic is $z=\\frac{60-50}5=2.0$.",
      "The two-sided $p$-value is $2P(Z\\ge2)\\approx2\\times0.0228=0.0455$.",
      "Since $0.0455<0.05$, reject $H_0$ at the $5\\%$ level: there is moderate evidence that the coin is biased. Note that it is a borderline result, and the $p$-value is not the probability that $H_0$ is true.",
    ),
    fr(
      "Define Type I and Type II errors, and explain how the power of a test depends on the sample size, the effect size and the significance level.",
      "A Type I error rejects a true null hypothesis, and its probability is the significance level $\\alpha$. A Type II error fails to reject a false null hypothesis, with probability $\\beta$. Power is $1-\\beta$, the probability of detecting a real effect.",
      "Power increases with a larger sample size (the standard error shrinks, so the sampling distributions under $H_0$ and $H_1$ overlap less) and with a larger effect size (the true value is farther from the null).",
      "Power also increases if $\\alpha$ is raised, but this makes Type I errors more likely, so there is a trade-off. Studies are designed by fixing $\\alpha$ and the desired power (often $80\\%$) and solving for the sample size needed.",
    ),
  ],
  "grammar-punctuation": [
    fr(
      "Fix the comma splice \"I love tennis, my brother prefers chess.\" in three different ways, and explain why each repairs the error.",
      "A comma splice joins two independent clauses with only a comma, which is too weak a connector.",
      "Fix 1: use a period or semicolon: \"I love tennis; my brother prefers chess.\" This separates or joins the clauses with a mark that can join independent clauses. Fix 2: add a coordinating conjunction after the comma: \"I love tennis, but my brother prefers chess.\" The comma plus conjunction is a proper connector.",
      "Fix 3: make one clause dependent: \"Although I love tennis, my brother prefers chess.\" The first clause can no longer stand alone, so a comma is correct.",
    ),
    fr(
      "Explain parallel structure with an example of a faulty sentence and its correction, and show how the presence or absence of the Oxford comma can change meaning.",
      "Parallel structure means that items in a list or comparison have the same grammatical form. Faulty: \"She likes hiking, swimming, and to ride bikes.\" Corrected: \"She likes hiking, swimming, and riding bikes.\" The correction makes the three items match, so the sentence reads smoothly.",
      "The Oxford (serial) comma comes before the final \"and\" in a list. \"I dedicate this book to my parents, Ayn Rand and God\" can be read as claiming the parents are Ayn Rand and God.",
      "With the Oxford comma, \"my parents, Ayn Rand, and God\" clearly lists three separate items. The comma is optional in some style guides, but it is wise to use it whenever its absence could cause ambiguity.",
    ),
  ],
  "essay-writing": [
    fr(
      "Revise the weak thesis \"Social media is bad\" into a strong, arguable thesis, and explain which qualities make your version better.",
      "A weak thesis is vague, states an opinion without a reason, and is not specific enough to argue. A revision could be: \"Because platforms reward outrage with attention, social media encourages teenagers to value being noticed over being understood, and schools should teach students how recommendation algorithms work.\"",
      "Qualities: it is specific (it names a mechanism and a group), it is arguable (a reasonable person could disagree), it previews the reasoning (the because-clause), and it commits to a point that the essay can support in body paragraphs.",
      "A good test is to ask \"How?\" and \"So what?\" of the thesis: if you can answer both with evidence in your essay, the thesis is strong enough.",
    ),
    fr(
      "Outline a five-paragraph argumentative essay claiming that high schools should start later in the morning. Give the thesis, a topic sentence for each body paragraph, the strongest counterargument, and your response to it.",
      "Thesis: \"High schools should start no earlier than $8{:}30$ a.m., because adolescent sleep biology, academic performance and safety all improve with later start times.\"",
      "Body topic sentences: (1) teenagers' body clocks shift later during puberty, so early starts cut their sleep; (2) schools that delayed start times have reported better attendance and grades; (3) drowsy driving and car crashes among teenagers decline when school starts later.",
      "Counterargument: later starts disrupt after-school sports, jobs, bus schedules and costs. Response: acknowledge the cost, but note that districts have adjusted schedules and bus routes, and the health and safety benefits outweigh scheduling inconvenience. The conclusion restates the thesis and points to what readers should do.",
    ),
  ],
  "rhetoric-argument": [
    fr(
      "Identify the fallacy in \"Everyone I know loves this phone, so it must be the best phone,\" write the underlying argument in standard form, and explain why the conclusion does not follow.",
      "The fallacy is a hasty generalization (a sample too small and unrepresentative), combined with an appeal to popularity (bandwagon).",
      "Standard form: Premise: the people I know love this phone. Premise: (hidden) these people represent all phone users. Conclusion: this phone is the best.",
      "The conclusion does not follow because the speaker's friends may be similar to one another (same age, budget or brand loyalty), and the popularity of something does not show that it is better on quality, price or features. A stronger argument would use a representative sample and comparison criteria such as independent test results.",
    ),
    fr(
      "Analyze the slogan of a charity ad, \"Every day, a child goes hungry. You can change that for just $\\$1$ a day,\" in terms of ethos, pathos and logos. Is the argument fully convincing?",
      "Pathos (emotion): the image of a hungry child appeals to sympathy and guilt. Logos (logic): the argument offers a cause and a cost, implying that a small amount produces a large effect. Ethos (credibility): the ad's logo, partnerships or audited reports could show that the charity is trustworthy.",
      "The slogan relies mostly on pathos. As logos, it leaves gaps: it does not say how many children are helped, how the money is used, or whether $\\$1$ really changes anything.",
      "A critical reader would ask for evidence of effectiveness (cost per meal, independent evaluation). The appeal is persuasive but not complete, since emotion is doing more work than evidence.",
    ),
  ],
  "literary-devices": [
    fr(
      "Explain the difference between verbal, situational and dramatic irony. Give an original example of each, and say what each adds for the reader.",
      "Verbal irony: a speaker says the opposite of what they mean. Example: after a flooded picnic, someone says \"Lovely weather we're having.\" It adds humor or criticism.",
      "Situational irony: an outcome is the opposite of what was expected. Example: a fire station burns down. It surprises the reader and often comments on human plans.",
      "Dramatic irony: the audience knows something that a character does not. Example: the reader knows the pie is poisoned while the character eagerly takes a slice. It builds tension, because the audience watches the character head toward a danger.",
    ),
    fr(
      "Take the sentence \"Maya opened the door and froze\" (first-person limited, as Maya's narration) and rewrite the scene in third-person omniscient. Explain what changes for the reader.",
      "First person limited: \"I opened the door and froze. Something was wrong, though I couldn't say what.\" The reader knows only what Maya sees and feels, and shares her uncertainty.",
      "Third-person omniscient: \"Maya opened the door and froze. Behind it, her brother hid under the bed, still holding the broken vase, while in the kitchen their mother, unaware, hummed a tune.\" The narrator knows things Maya does not.",
      "The first creates intimacy and suspense by limiting information, while the second gives the reader a wider view and lets the narrator create dramatic irony, at the cost of the closeness to one character's mind.",
    ),
  ],
});
