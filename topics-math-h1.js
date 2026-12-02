// Built-in topics (Mathematics, high school, batch 1: pre-algebra and arithmetic): fractions,
// decimals and percents; ratios, rates and proportions; order of operations and number properties;
// integers, rational and irrational numbers; scientific notation.
(() => {
  const { chart, text, line, arrow, rect, circle, poly } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "fractions-decimals-percents-conversions-percent-change",
      subject: "Mathematics",
      stage: "High school",
      title: "Fractions, Decimals and Percents: Conversions and Percent Change",
      keywords: ["fractions decimals and percents", "converting fractions to decimals and percents", "adding and subtracting fractions with a common denominator", "multiplying and dividing fractions", "repeating and terminating decimals", "percent of a number and percent change", "successive percent increase and decrease", "simplifying fractions with the greatest common divisor", "what is a percent", "how do you add fractions with different denominators", "how to calculate percent change"],
      intro: [
        "A **fraction** $\\frac ab$ describes $a$ equal parts out of $b$ equal parts of a whole, or equivalently the division $a\\div b$. A **decimal** writes the same number using place values (tenths, hundredths, thousandths), and a **percent** is a fraction whose denominator is $100$: $37\\%$ means $\\frac{37}{100}=0.37$. Fractions, decimals and percents are three **names** for the same numbers, and being able to switch between them is one of the most useful skills in everyday math: sales tax, discounts, tips, recipes, test scores, interest rates and statistics all use them.",
        "Each form has strengths. Fractions are exact (the number $\\frac13$ is exactly one third, while $0.333$ is only close) and are best for multiplying and dividing by hand. Decimals are best for comparing sizes and for calculators and money. Percents are best for describing a part of a whole in a way anyone can compare: $\\frac{27}{60}$ is hard to judge, but $45\\%$ is immediate.",
        "The key ideas are **equivalence** (many fractions name the same number: $\\frac12=\\frac24=\\frac{50}{100}$), **common denominators** (you can add or subtract fractions only when the pieces are the same size) and the fact that a percent change is always measured **relative to the starting value**, which makes a $20\\%$ increase followed by a $20\\%$ decrease end up **below** where you started.",
      ],
      key: [
        "**Equivalent fractions:** multiplying or dividing the numerator and denominator by the same non-zero number does not change the value: $\\frac{3}{4}=\\frac{6}{8}$. To **simplify**, divide both by their **greatest common divisor**: $\\frac{84}{126}=\\frac23$ since $\\gcd(84,126)=42$.",
        "**Adding and subtracting:** rewrite with a **common denominator**, then add the numerators and keep the denominator: $\\frac34+\\frac56=\\frac9{12}+\\frac{10}{12}=\\frac{19}{12}$.",
        "**Multiplying:** multiply numerators and denominators: $\\frac23\\cdot\\frac9{10}=\\frac{18}{30}=\\frac35$. **Dividing:** multiply by the **reciprocal**: $\\frac78\\div\\frac14=\\frac78\\cdot\\frac41=\\frac72$.",
        "**Fraction $\\to$ decimal $\\to$ percent:** divide the numerator by the denominator, then multiply by $100$ for a percent: $\\frac38=0.375=37.5\\%$. **Percent $\\to$ decimal:** move the decimal point two places left: $12.5\\%=0.125$.",
        "**Decimals that repeat:** a fraction in lowest terms has a **terminating** decimal exactly when its denominator has no prime factors other than $2$ and $5$; otherwise the decimal **repeats**: $\\frac1{3}=0.\\overline3$, $\\frac4{11}=0.\\overline{36}$.",
        "**Percent of a number:** $p\\%$ of $N$ is $\\frac p{100}N$. **Percent change** $=\\frac{\\text{new}-\\text{old}}{\\text{old}}\\times100\\%$; a change by a factor: increase by $r\\%$ multiplies by $1+\\frac r{100}$, decrease by $r\\%$ multiplies by $1-\\frac r{100}$.",
      ],
      theory: [
        "**Why a common denominator is needed.** A fraction counts pieces of a given size. Adding $\\frac12$ and $\\frac13$ means combining halves and thirds, which are different-sized pieces; to count them together you cut the whole into **sixths**, so that $\\frac12=\\frac36$ and $\\frac13=\\frac26$ and the total is $\\frac56$. The least common denominator (the least common multiple of the denominators) keeps the numbers small, but any common multiple works: $\\frac12+\\frac13=\\frac{9}{18}+\\frac6{18}=\\frac{15}{18}=\\frac56$. Adding numerators and denominators separately ($\\frac{1+1}{2+3}=\\frac25$) is wrong, since $\\frac25$ is smaller than $\\frac12$ even though we added.",
        "**Why dividing by a fraction means multiplying by its reciprocal.** The question $\\frac78\\div\\frac14$ asks how many quarters fit in $\\frac78$. There are $4$ quarters in each whole, so $\\frac78$ of a whole holds $\\frac78\\cdot4=\\frac{28}8=\\frac72=3.5$ quarters. In general $\\frac ab\\div\\frac cd=\\frac ab\\cdot\\frac dc$, because dividing by $\\frac cd$ asks how many pieces of size $\\frac cd$ fit, and $\\frac dc$ of them fit in each whole. Check by multiplying back: $3.5\\cdot\\frac14=\\frac78$.",
        "**Which decimals terminate.** A terminating decimal is a fraction with denominator $10^k=2^k5^k$. A fraction in lowest terms can be rewritten with such a denominator only if its denominator divides a power of $10$, i.e. it has only the prime factors $2$ and $5$: $\\frac3{40}=\\frac{3}{2^3\\cdot5}=\\frac{75}{1000}=0.075$. If another prime such as $3$ or $7$ appears, the long division never ends and the remainders cycle through at most $b-1$ values, so the digits **repeat**: $\\frac17=0.\\overline{142857}$ (period $6$).",
        "**Percent change is relative to the starting value.** Going from $40$ to $50$ is an increase of $10$, which is $\\frac{10}{40}=25\\%$ of the start. Going back from $50$ to $40$ is a decrease of $10$, which is $\\frac{10}{50}=20\\%$ of the (now larger) start. The same absolute change gives different percents because the reference changes. Consequently successive changes **multiply** instead of adding: $+20\\%$ then $-20\\%$ is $1.2\\cdot0.8=0.96$, a net decrease of $4\\%$, and three years of $5\\%$ growth is $1.05^3=1.157625$, an increase of about $15.8\\%$, not $15\\%$.",
      ],
      proofs: [
        "**Adding fractions with different denominators.** Find $\\frac34+\\frac56$. The denominators $4$ and $6$ have least common multiple $12$. Rewrite $\\frac34=\\frac{3\\cdot3}{4\\cdot3}=\\frac9{12}$ and $\\frac56=\\frac{5\\cdot2}{6\\cdot2}=\\frac{10}{12}$. Then $\\frac9{12}+\\frac{10}{12}=\\frac{19}{12}=1\\frac7{12}$. It cannot be simplified since $19$ is prime. Check: $0.75+0.8\\overline3=1.58\\overline3$ and $\\frac{19}{12}=1.58\\overline3$.",
        "**Subtracting and simplifying.** $\\frac56-\\frac38$: the least common multiple of $6$ and $8$ is $24$, so $\\frac{20}{24}-\\frac9{24}=\\frac{11}{24}$. And simplify $\\frac{84}{126}$: the greatest common divisor of $84=2^2\\cdot3\\cdot7$ and $126=2\\cdot3^2\\cdot7$ is $2\\cdot3\\cdot7=42$, so $\\frac{84}{126}=\\frac{84\\div42}{126\\div42}=\\frac23$.",
        "**Multiplying and dividing.** $\\frac23\\cdot\\frac9{10}=\\frac{18}{30}=\\frac35$ (or cancel first: $\\frac{2\\cdot9}{3\\cdot10}=\\frac{1\\cdot3}{1\\cdot5}$). $\\frac78\\div\\frac14=\\frac78\\cdot\\frac41=\\frac{28}{8}=\\frac72$. A recipe that needs $\\frac34$ cup of flour per batch for $2\\frac23$ batches uses $\\frac34\\cdot\\frac83=\\frac{24}{12}=2$ cups.",
        "**Converting between forms.** $\\frac38=3\\div8=0.375=37.5\\%$; $\\frac7{20}=\\frac{35}{100}=0.35=35\\%$; $\\frac5{16}=0.3125=31.25\\%$; $12.5\\%=\\frac{12.5}{100}=\\frac18$. For repeating decimals, use algebra: let $x=0.\\overline{36}$; then $100x=36.\\overline{36}$, so $100x-x=36$ and $x=\\frac{36}{99}=\\frac4{11}$, which agrees with dividing $4\\div11=0.363636\\ldots$.",
        "**Discounts, tax and tips.** A jacket costs 80 USD and is on sale for $20\\%$ off, then $8\\%$ tax is added. Price after the discount: $80\\cdot0.80=64$; after tax: $64\\cdot1.08=69.12$ USD. Doing the tax first and then the discount gives $80\\cdot1.08\\cdot0.80=69.12$ USD as well, since multiplication is commutative. A restaurant bill of 48.60 USD with an $18\\%$ tip: tip $=0.18\\cdot48.60=8.75$ USD (rounded) and total $=1.18\\cdot48.60=57.35$ USD.",
        "**Percent change and successive changes.** From $40$ to $50$ is $+25\\%$, and from $50$ to $40$ is $-20\\%$. A price that rises by $20\\%$ and then falls by $20\\%$ is multiplied by $1.2\\cdot0.8=0.96$: it ends $4\\%$ **lower**. A savings account of 1000 USD earning $5\\%$ per year grows to $1000\\cdot1.05^3=1157.63$ USD after three years: more than 1150 USD because each year's interest also earns interest.",
      ],
      example: [
        "**Shopping.** A 3.60 USD pack of $12$ pencils costs 0.30 USD each, while a 4.50 USD pack of $15$ costs 0.30 USD each: the unit prices are equal. A sale of \"$\\frac13$ off\" is the same as $33\\frac13\\%$ off.",
        "**Test scores.** A score of $27$ out of $60$ is $\\frac{27}{60}=\\frac9{20}=0.45=45\\%$; improving to $33$ out of $60$ is $55\\%$, an increase of $10$ **percentage points** (and $22\\%$ relative to the old score).",
        "**Cooking and measurement.** Scaling a recipe by $\\frac23$ multiplies every ingredient by $\\frac23$; $\\frac12$ cup divided among $\\frac14$-cup servings gives $2$ servings.",
      ],
      mistakes: [
        "Adding numerators and denominators ($\\frac12+\\frac13=\\frac25$): you must use a common denominator.",
        "Thinking a $20\\%$ increase followed by a $20\\%$ decrease returns to the start: it ends at $96\\%$ of the original.",
        "Mixing up \"percent\" and \"percentage points\": going from $10\\%$ to $12\\%$ is $2$ percentage points but a $20\\%$ relative increase.",
        "Dividing by a fraction without flipping it: $\\frac12\\div\\frac14$ is $2$, not $\\frac18$.",
        "Rounding repeating decimals too early and getting a slightly wrong answer; keep the fraction until the end.",
      ],
      formulas: [
        "$\\frac ab=\\frac{ka}{kb}$; simplify by $\\gcd(a,b)$",
        "$\\frac ab\\pm\\frac cd=\\frac{ad\\pm bc}{bd}$; $\\frac ab\\cdot\\frac cd=\\frac{ac}{bd}$; $\\frac ab\\div\\frac cd=\\frac ab\\cdot\\frac dc$",
        "$p\\%=\\frac p{100}$; $p\\%$ of $N=\\frac p{100}N$",
        "percent change $=\\frac{\\text{new}-\\text{old}}{\\text{old}}\\times100\\%$",
        "growth by $r\\%$ for $n$ periods: $\\text{start}\\cdot\\left(1+\\frac r{100}\\right)^n$",
      ],
      deep: {
        intro: [
          "**Why the decimal repeats after at most $b-1$ digits.** In long division by $b$ each step leaves a remainder between $0$ and $b-1$. If the remainder ever becomes $0$ the decimal ends; otherwise, since only $b-1$ non-zero remainders exist, some remainder must appear twice within $b$ steps, and from then on the digits cycle. The length of the cycle for $\\frac1b$ (with $\\gcd(b,10)=1$) is the smallest $n$ with $10^n\\equiv1\\pmod b$; for $b=7$ it is $6$.",
          "**Every repeating decimal is a fraction.** If $x=0.\\overline{abc}$ has a repeating block of length $3$, then $1000x-x=abc$, so $x=\\frac{abc}{999}$. Conversely every fraction gives a terminating or repeating decimal. Hence the numbers with terminating or repeating decimals are **exactly** the rational numbers; the decimals that neither end nor repeat (like $\\sqrt2$ and $\\pi$) are irrational.",
          "**$0.\\overline9=1$.** Let $x=0.\\overline9$; then $10x=9.\\overline9$, so $9x=9$ and $x=1$. The two decimal names $0.999\\ldots$ and $1$ describe the same number; the same happens for every terminating decimal ($0.5=0.4\\overline9$).",
        ],
        key: [
          "**Repeat length** of $\\frac1b$ is the order of $10$ modulo $b$.",
          "**Repeating decimal** $0.\\overline{abc}=\\frac{abc}{999}$.",
          "**$0.\\overline9=1$** because $9x=9$.",
        ],
        example: [
          "**Period of $\\frac1{13}$.** $10^6\\equiv1\\pmod{13}$ and no smaller power works, so $\\frac1{13}=0.\\overline{076923}$ has period $6$.",
          "**A mixed repeating decimal.** $0.8\\overline3$: let $x=0.8\\overline3$; $10x=8.\\overline3$ and $100x=83.\\overline3$, so $90x=75$ and $x=\\frac{75}{90}=\\frac56$.",
          "**Compound growth.** 1000 USD at $5\\%$ for $10$ years becomes $1000\\cdot1.05^{10}=1628.89$ USD, while simple interest (no interest on interest) gives only 1500 USD.",
        ],
        mistakes: [
          "Believing $0.\\overline9$ is slightly less than $1$: there is no number between them.",
          "Using simple growth ($+5\\%$ each year added to the original) when growth compounds.",
          "Assuming every fraction has a short decimal.",
        ],
        formulas: [
          "$0.\\overline{abc}=\\frac{abc}{999}$",
          "terminating $\\iff$ denominator (lowest terms) $=2^a5^b$",
          "period of $\\frac1b$ $=$ order of $10$ mod $b$",
        ],
      },
      quiz: [
        mc("Basics", "The fraction $\\frac38$ as a decimal is", "$0.375$", ["$0.38$", "$0.83$", "$3.8$"], "$3\\div8$."),
        mc("Basics", "$45\\%$ written as a fraction in lowest terms is", "$\\frac9{20}$", ["$\\frac{45}{10}$", "$\\frac{4}{5}$", "$\\frac{1}{45}$"], "$\\frac{45}{100}=\\frac9{20}$."),
        mc("Key ideas", "To add $\\frac34+\\frac56$ you first", "rewrite both with the common denominator $12$", ["add the numerators and denominators", "multiply the fractions", "convert to percents"], "Pieces must be the same size."),
        mc("Key ideas", "$\\frac78\\div\\frac14$ equals", "$\\frac72$", ["$\\frac7{32}$", "$\\frac{7}{2}\\cdot\\frac14$", "$\\frac{1}{4}$"], "Multiply by the reciprocal $4$."),
        mc("Worked examples", "$\\frac34+\\frac56$ equals", "$\\frac{19}{12}$", ["$\\frac{8}{10}$", "$\\frac{9}{12}$", "$\\frac{15}{12}$"], "$\\frac9{12}+\\frac{10}{12}$."),
        mc("Worked examples", "A 80 USD jacket is $20\\%$ off, then $8\\%$ tax is added. The final price is", "69.12 USD", ["70.40 USD", "72 USD", "64 USD"], "$80\\cdot0.8\\cdot1.08$."),
        mc("Worked examples", "Going from $40$ to $50$ is what percent increase?", "$25\\%$", ["$10\\%$", "$20\\%$", "$50\\%$"], "$10\\div40$.", true),
        mc("Theory and proofs", "A fraction in lowest terms has a terminating decimal exactly when its denominator has only the prime factors", "$2$ and $5$", ["$3$ and $7$", "$2$ and $3$", "any primes"], "Because $10=2\\cdot5$."),
        mc("Theory and proofs", "$\\frac4{11}$ as a decimal is", "$0.\\overline{36}$", ["$0.4\\overline{11}$", "$0.36$", "$0.\\overline{4}$"], "$x=\\frac{36}{99}$."),
        mc("Theory and proofs", "A $20\\%$ increase followed by a $20\\%$ decrease gives a net change of", "$-4\\%$", ["$0\\%$", "$+4\\%$", "$-20\\%$"], "$1.2\\cdot0.8=0.96$.", true),
        mc("Common mistakes", "Which is wrong?", "$\\frac12+\\frac13=\\frac25$", ["$\\frac12+\\frac13=\\frac56$", "$\\frac24=\\frac12$", "$\\frac12\\cdot\\frac13=\\frac16$"], "Common denominators are needed."),
        mc("Common mistakes", "A rise from $10\\%$ to $12\\%$ is", "$2$ percentage points (a $20\\%$ relative increase)", ["$2\\%$ only", "$12\\%$", "$1.2\\%$"], "Percentage points versus percent."),
        mc("Common mistakes", "$\\frac12\\div\\frac14$ is", "$2$", ["$\\frac18$", "$\\frac12$", "$8$"], "Two quarters fit in a half.", true),
        mc("Quick reference", "$0.\\overline9$ equals", "$1$", ["$0.99$", "slightly less than $1$", "$9$"], "$9x=9$."),
        mc("Quick reference", "1000 USD growing at $5\\%$ per year for $3$ years becomes about", "1157.63 USD", ["1150 USD", "1500 USD", "1050 USD"], "$1000\\cdot1.05^3$."),
      ],
    },
    {
      id: "ratios-rates-proportions-unit-rates-scaling",
      subject: "Mathematics",
      stage: "High school",
      title: "Ratios, Rates and Proportions: Unit Rates and Scaling",
      keywords: ["ratios rates and proportions", "what is a ratio", "unit rate and unit price", "solving proportions with cross multiplication", "direct and inverse proportion", "scale drawings and map scales", "converting units with conversion factors", "average speed for equal distances", "how to compare unit prices", "ratio word problems", "part to part and part to whole ratios"],
      intro: [
        "A **ratio** compares two quantities by division: $3:5$ (read \"3 to 5\") means that for every $3$ of one thing there are $5$ of another. A **rate** is a ratio of quantities with different units, such as $150$ miles in $2.5$ hours. A **unit rate** puts the rate \"per one\" of something: $60$ miles per hour, 0.25 USD per ounce. A **proportion** is a statement that two ratios are equal: $\\frac34=\\frac{15}{20}$.",
        "Ratios appear in recipes, maps, medicine doses, currency exchange, gears, paint mixing, speed and every comparison where you ask \"how much per...?\". The central idea is **multiplicative thinking**: two ratios are equal when one is obtained from the other by multiplying both parts by the same number, which is the same idea as equivalent fractions.",
        "The key skills are to find a **unit rate** (divide), to **scale** a ratio up or down (multiply both parts by the same factor), to solve $\\frac ab=\\frac cd$ for an unknown, and to tell **direct** proportion (both grow together) from **inverse** proportion (one grows as the other shrinks).",
      ],
      key: [
        "A ratio $a:b$ can be written $\\frac ab$. **Part-to-part** compares parts ($3$ boys to $5$ girls); **part-to-whole** compares a part with the total ($3$ boys out of $8$ students, $\\frac38$).",
        "**Sharing in a ratio:** to split $N$ in the ratio $a:b$, divide $N$ by $a+b$ to get the size of one part, then multiply: $40$ in the ratio $3:5$ gives $\\frac{40}8=5$ per part, so $15$ and $25$.",
        "**Unit rate:** divide the quantity by the amount it is per: $\\frac{150\\text{ miles}}{2.5\\text{ h}}=60$ miles per hour. To compare deals, compare unit prices: $\\frac{3.00}{12}=0.25$ USD per oz versus $\\frac{4.60}{20}=0.23$ USD per oz.",
        "**Solving a proportion:** if $\\frac ab=\\frac cd$ then $ad=bc$ (cross multiplication). From $\\frac34=\\frac x{20}$: $4x=60$ and $x=15$.",
        "**Direct proportion:** $y=kx$ (the ratio $\\frac yx$ is constant; the graph is a line through the origin). **Inverse proportion:** $xy=k$ (more of one means less of the other): $6$ workers in $10$ days is $60$ worker-days, so $4$ workers need $15$ days.",
        "**Unit conversion:** multiply by conversion factors equal to $1$, arranged so unwanted units cancel: $60\\frac{\\text{mi}}{\\text{h}}\\cdot\\frac{5280\\text{ ft}}{1\\text{ mi}}\\cdot\\frac{1\\text{ h}}{3600\\text{ s}}=88\\frac{\\text{ft}}{\\text{s}}$.",
      ],
      theory: [
        "**Why cross multiplication works.** If $\\frac ab=\\frac cd$, multiply both sides by $bd$: the left side becomes $ad$ and the right side $bc$, so $ad=bc$. This is just \"multiply both sides by the same non-zero number\", so it is a valid step whenever $b$ and $d$ are not $0$. It also gives a quick test for equal ratios: $\\frac{6}{8}$ and $\\frac{9}{12}$ are equal because $6\\cdot12=72=8\\cdot9$.",
        "**Scaling and similar shapes.** Multiplying every length of a figure by the same factor $k$ keeps its shape (the ratios of lengths stay the same). A map with scale $1:50000$ means $1$ cm on the map is $50000$ cm $=0.5$ km in reality, so $4$ cm represents $2$ km. Areas scale by $k^2$ and volumes by $k^3$, which is why a model at scale $1:10$ has $\\frac1{100}$ of the surface area.",
        "**Why units must be tracked.** A rate has units, and a conversion factor like $\\frac{5280\\text{ ft}}{1\\text{ mi}}$ is a ratio equal to $1$ (the numerator and denominator are the same length). Multiplying by $1$ changes the units but not the quantity, and writing the units makes cancellation visible, which prevents the common error of dividing when you should multiply.",
        "**Averaging rates needs care.** If you drive for $1$ hour at $60$ mph and $1$ hour at $40$ mph, the average speed is $\\frac{60+40}2=50$ mph. But if you drive $120$ miles at $60$ mph ($2$ hours) and $120$ miles at $40$ mph ($3$ hours), the average speed is total distance over total time $=\\frac{240}{5}=48$ mph, not $50$, because you spend more time at the slower speed. Always average by dividing **totals**.",
      ],
      proofs: [
        "**Sharing in a ratio.** A prize of 40 USD is split between two friends in the ratio $3:5$. There are $3+5=8$ equal parts, each worth $\\frac{40}8=5$, so the shares are $3\\cdot5=15$ and $5\\cdot5=25$. Check: $15+25=40$ and $15:25=3:5$.",
        "**Unit rates and best buy.** A $12$ oz bottle costs 3.00 USD and a $20$ oz bottle costs 4.60 USD. Unit prices: $\\frac{3.00}{12}=0.25$ and $\\frac{4.60}{20}=0.23$ per ounce, so the larger bottle is the better buy by $2$ cents per ounce. A car going $150$ miles in $2.5$ hours has speed $\\frac{150}{2.5}=60$ miles per hour.",
        "**Solving a proportion.** A recipe uses $3$ cups of flour for $4$ people. For $20$ people: $\\frac34=\\frac x{20}$, so $4x=60$ and $x=15$ cups. Equivalent route: $20$ is $5$ times $4$, so multiply $3$ by $5$.",
        "**Inverse proportion.** $6$ workers finish a job in $10$ days, so the job is $6\\cdot10=60$ worker-days. With $4$ workers (all working at the same rate) it takes $\\frac{60}4=15$ days. The ratio of workers $6:4$ is the inverse of the ratio of days $10:15$, since $6\\cdot10=4\\cdot15$.",
        "**Converting units.** $60$ mph in feet per second: $60\\cdot\\frac{5280}{3600}=88$ ft/s. A map scale of $1:50000$ makes a $4$ cm path represent $4\\cdot50000=200000$ cm $=2$ km. A currency rate of $1.25$ per unit turns $80$ units into $100$.",
        "**Average speed for equal distances.** $120$ miles at $60$ mph takes $2$ h and $120$ miles at $40$ mph takes $3$ h, so the average speed is $\\frac{240}{2+3}=48$ mph. This is the **harmonic mean** $\\frac{2}{\\frac1{60}+\\frac1{40}}=\\frac{2}{\\frac{5}{120}}=48$ of the two speeds, smaller than the ordinary mean $50$.",
      ],
      example: [
        "**Cooking.** A syrup is mixed $1$ part concentrate to $4$ parts water, so a $1$-liter jug needs $\\frac15$ L of concentrate and $\\frac45$ L of water (part-to-whole fractions $\\frac15$ and $\\frac45$).",
        "**Medicine and pets.** A dose of $5$ mg per kg for a $12$ kg child is $60$ mg: the rate multiplies the amount.",
        "**Maps and models.** On a map with scale $1:25000$, a trail that measures $8$ cm is $2$ km long; a model car at scale $1:18$ has every length $\\frac1{18}$ of the real one.",
      ],
      mistakes: [
        "Using the wrong total when sharing in a ratio: $3:5$ has $8$ parts, not $5$ or $15$.",
        "Treating an inverse relationship as direct: doubling the workers halves the time, it does not double it.",
        "Averaging speeds as $\\frac{60+40}{2}$ when the distances (rather than the times) are equal.",
        "Comparing prices without converting to the same unit or the same quantity.",
        "Mixing up part-to-part and part-to-whole: a ratio of $3:5$ boys to girls means $\\frac38$ of the class are boys, not $\\frac35$.",
      ],
      formulas: [
        "$a:b=\\frac ab$; share $N$ in ratio $a:b$: parts $\\frac{aN}{a+b},\\frac{bN}{a+b}$",
        "unit rate $=\\frac{\\text{quantity}}{\\text{amount}}$",
        "$\\frac ab=\\frac cd\\iff ad=bc$",
        "direct: $y=kx$; inverse: $xy=k$",
        "average speed $=\\frac{\\text{total distance}}{\\text{total time}}$",
      ],
      deep: {
        intro: [
          "**Proportionality is linearity through the origin.** A direct proportion $y=kx$ is the simplest function: $f(0)=0$ and $f(ax)=af(x)$. The constant $k=\\frac yx$ is the unit rate, and in a graph it is the **slope**. A line that does not pass through the origin (a taxi fare of $3+2x$) is **not** a proportion even though it is linear: doubling the distance does not double the fare.",
          "**Inverse proportion and hyperbolas.** If $xy=k$ then $y=\\frac kx$. The graph is a hyperbola and the product of the two quantities is constant (worker-days, pressure times volume of a gas, speed times time for a fixed distance). Unlike direct proportion, $y$ never reaches $0$ however large $x$ gets.",
          "**Why areas scale by $k^2$.** A square of side $s$ has area $s^2$; scaling the side by $k$ gives $(ks)^2=k^2s^2$. Volume of a cube scales as $k^3$. This is the reason an elephant cannot be a scaled-up mouse: weight grows like $k^3$ but the strength of legs (cross-section area) only like $k^2$.",
        ],
        key: [
          "**$y=kx$** has slope $k$ and passes through the origin.",
          "**$xy=k$** is a hyperbola.",
          "**Scale factor $k$:** length $\\times k$, area $\\times k^2$, volume $\\times k^3$.",
        ],
        example: [
          "**Taxi fare.** 3 USD plus 2 USD per mile: $5$ miles costs $13$ and $10$ miles costs $23$, not $26$, so it is not a direct proportion.",
          "**Scaling a photo.** Doubling the width and height of a $4\\times6$ inch photo gives $8\\times12$: area goes from $24$ to $96$, which is $4$ times larger.",
          "**Gas law.** At constant temperature pressure times volume is constant: $2$ L at $3$ atm compresses to $1$ L at $6$ atm.",
        ],
        mistakes: [
          "Assuming any linear relationship is a proportion: a constant term breaks it.",
          "Doubling the lengths and expecting the area to double.",
          "Forgetting that an inverse proportion has a constant product, not a constant quotient.",
        ],
        formulas: [
          "proportion: $y=kx$; inverse: $y=\\frac kx$",
          "scale factor $k$: area $\\times k^2$, volume $\\times k^3$",
          "harmonic mean of $a,b$: $\\frac{2ab}{a+b}$",
        ],
      },
      quiz: [
        mc("Basics", "Splitting $40$ in the ratio $3:5$ gives", "$15$ and $25$", ["$24$ and $16$", "$12$ and $28$", "$20$ and $20$"], "Each of the $8$ parts is $5$."),
        mc("Basics", "A car travels $150$ miles in $2.5$ hours. Its unit rate is", "$60$ miles per hour", ["$375$ miles per hour", "$150$ miles per hour", "$0.0167$ miles per hour"], "$150\\div2.5$."),
        mc("Key ideas", "If $\\frac34=\\frac x{20}$, then $x$ is", "$15$", ["$12$", "$27$", "$5$"], "$4x=60$."),
        mc("Key ideas", "$6$ workers take $10$ days. How long would $4$ workers take?", "$15$ days", ["$\\frac{20}3$ days", "$12$ days", "$40$ days"], "$60$ worker-days divided by $4$."),
        mc("Worked examples", "Which bottle is the better buy: $12$ oz for 3.00 USD or $20$ oz for 4.60 USD?", "the $20$ oz bottle (0.23 USD per oz)", ["the $12$ oz bottle (0.25 USD per oz)", "they cost the same per oz", "cannot tell"], "Compare unit prices."),
        mc("Worked examples", "$60$ miles per hour in feet per second is", "$88$", ["$60$", "$17.6$", "$316800$"], "$60\\cdot\\frac{5280}{3600}$."),
        mc("Worked examples", "On a map with scale $1:50000$, $4$ cm represents", "$2$ km", ["$200$ m", "$20$ km", "$0.2$ km"], "$4\\cdot50000=200000$ cm.", true),
        mc("Theory and proofs", "Cross multiplication works because", "multiplying both sides of $\\frac ab=\\frac cd$ by $bd$ gives $ad=bc$", ["fractions always cancel", "the denominators are equal", "it is a rule with no reason"], "Equal quantities multiplied by the same number."),
        mc("Theory and proofs", "Doubling every length of a figure multiplies its area by", "$4$", ["$2$", "$8$", "$6$"], "Area scales by $k^2$."),
        mc("Theory and proofs", "$120$ miles at $60$ mph and $120$ miles at $40$ mph give an average speed of", "$48$ mph", ["$50$ mph", "$45$ mph", "$100$ mph"], "$\\frac{240}{2+3}$.", true),
        mc("Common mistakes", "A class has boys to girls in ratio $3:5$. The fraction of boys is", "$\\frac38$", ["$\\frac35$", "$\\frac58$", "$\\frac13$"], "Part to whole."),
        mc("Common mistakes", "Which relation is a direct proportion?", "$y=4x$", ["$y=4x+3$", "$xy=12$", "$y=x^2$"], "It passes through the origin with constant ratio."),
        mc("Common mistakes", "Averaging $60$ and $40$ mph as $50$ mph is correct only when", "the times at each speed are equal", ["the distances are equal", "always", "never"], "Otherwise use total distance over total time.", true),
        mc("Quick reference", "In an inverse proportion the quantity that stays constant is the", "product $xy$", ["quotient $\\frac yx$", "sum $x+y$", "difference $y-x$"], "$xy=k$."),
        mc("Quick reference", "$\\frac69=\\frac{x}{12}$ gives", "$x=8$", ["$x=6$", "$x=18$", "$x=9$"], "$9x=72$."),
      ],
    },
    {
      id: "order-of-operations-number-properties-distributive-exponents",
      subject: "Mathematics",
      stage: "High school",
      title: "Order of Operations and Number Properties",
      keywords: ["order of operations", "pemdas bodmas", "commutative associative and distributive properties", "distributive property of multiplication", "identity and inverse properties", "evaluating expressions with exponents", "mental math with the distributive property", "negative numbers and exponents order", "why multiplication comes before addition", "parentheses exponents multiplication division addition subtraction", "properties of operations", "bodmas", "pemdas"],
      intro: [
        "The expression $2+3\\cdot4^2$ could be read in several ways, so mathematicians agree on an **order of operations** so everyone gets the same answer: first **parentheses** (and other grouping such as fraction bars), then **exponents**, then **multiplication and division** from left to right, then **addition and subtraction** from left to right. The memory aids PEMDAS and BODMAS describe this order.",
        "Alongside the order of operations are the **properties of numbers**: the commutative, associative and distributive laws, and the identity and inverse properties. They are the legal moves of arithmetic and, later, of algebra. They explain why $7\\cdot98$ is easy to do in your head as $7\\cdot100-7\\cdot2$, and why $3(x+4)=3x+12$.",
        "The big idea is that these rules are **conventions plus laws**: the order of operations is a convention (agreed so that expressions have one meaning), but the properties are facts about numbers. Knowing which moves are allowed, and which are not (subtraction and division are neither commutative nor associative), prevents most algebra mistakes.",
      ],
      key: [
        "**Order:** grouping symbols; exponents; multiplication and division (left to right); addition and subtraction (left to right). $2+3\\cdot4^2=2+3\\cdot16=2+48=50$, while $(2+3)\\cdot4^2=5\\cdot16=80$.",
        "**Same-level operations go left to right:** $12\\div3\\cdot2=4\\cdot2=8$ (not $12\\div6=2$) and $8-3-2=5-2=3$ (not $8-1=7$).",
        "**Commutative:** $a+b=b+a$ and $ab=ba$. **Associative:** $(a+b)+c=a+(b+c)$ and $(ab)c=a(bc)$. These hold for addition and multiplication only.",
        "**Distributive:** $a(b+c)=ab+ac$. It lets you expand, factor and do mental math: $7\\cdot98=7(100-2)=700-14=686$.",
        "**Identity and inverse:** $a+0=a$, $a\\cdot1=a$; $a+(-a)=0$, $a\\cdot\\frac1a=1$ for $a\\neq0$. Subtracting is adding the opposite and dividing is multiplying by the reciprocal.",
        "**Exponents and negatives:** $-3^2=-(3^2)=-9$ but $(-3)^2=9$. A power tower evaluates from the top: $2^{3^2}=2^9=512$, not $(2^3)^2=64$.",
      ],
      theory: [
        "**Why multiplication goes before addition.** Multiplication is repeated addition, so $3\\cdot4$ is a single \"chunk\" worth $4+4+4$. The convention makes polynomial notation work: $2x+3$ means (two times $x$) plus $3$, and $3x^2$ means $3\\cdot(x^2)$. With the opposite order we would need parentheses everywhere. Exponents come first for the same reason: $4x^2$ is $4$ times $x^2$.",
        "**Why left to right.** Subtraction is addition of the opposite, so $8-3-2=8+(-3)+(-2)=3$; grouping the other way, $8-(3-2)=8-1=7$, would change the value because subtraction is not associative. Likewise division is multiplication by the reciprocal, so $12\\div3\\cdot2=12\\cdot\\frac13\\cdot2=8$. Writing $\\div$ as a fraction bar removes the ambiguity: $\\frac{12}{3\\cdot2}=2$ versus $\\frac{12}{3}\\cdot2=8$.",
        "**The distributive law is an area fact.** A rectangle of height $a$ and width $b+c$ has area $a(b+c)$; cutting it into two rectangles gives $ab+ac$. The same law, read backwards, is **factoring**: $6x+15=3(2x+5)$. It is the only property that connects addition with multiplication, so every expansion, factoring and long multiplication uses it: $15\\cdot12=15\\cdot10+15\\cdot2=150+30=180$.",
        "**Which operations fail which laws.** $8-3\\neq3-8$ (not commutative) and $(10-4)-3=3\\neq10-(4-3)=9$ (not associative); $8\\div2=4\\neq2\\div8=0.25$. Exponentiation fails both: $2^3=8\\neq3^2=9$ and $2^{3^2}\\neq(2^3)^2$. Because only $+$ and $\\times$ are commutative and associative, you may reorder and regroup terms only in sums and products.",
      ],
      proofs: [
        "**Basic evaluation.** $2+3\\cdot4^2$: exponent first, $4^2=16$; then multiply, $3\\cdot16=48$; then add, $2+48=50$. With parentheses, $(2+3)\\cdot4^2=5\\cdot16=80$. And $20-2\\cdot3^2=20-2\\cdot9=20-18=2$.",
        "**Left to right.** $12\\div3\\cdot2$: divide first because it is leftmost, $12\\div3=4$, then $4\\cdot2=8$. $8-3-2$: $8-3=5$, then $5-2=3$. With grouping symbols $[10-(4-3)]=9$ shows how parentheses change the result.",
        "**Negatives and exponents.** $-3^2$ means the opposite of $3^2$, which is $-9$, while $(-3)^2=(-3)(-3)=9$. Also $(-2)^3=-8$ and $-2^4=-16$ but $(-2)^4=16$. A power tower: $2^{3^2}$ means $2^{(3^2)}=2^9=512$.",
        "**Mental math with the distributive property.** $7\\cdot98=7(100-2)=700-14=686$; $15\\cdot12=15(10+2)=180$; $25\\cdot36=25\\cdot4\\cdot9=100\\cdot9=900$ (using associativity); $49\\cdot51=(50-1)(50+1)=2500-1=2499$.",
        "**Expanding and factoring.** $3(x+4)=3x+12$; $5(2y-1)=10y-5$; backwards, $12a+18=6(2a+3)$. A common check: put in $x=2$: $3(2+4)=18$ and $3\\cdot2+12=18$.",
        "**Showing a property fails.** To show subtraction is not commutative a single counterexample suffices: $5-2=3$ but $2-5=-3$. To show it is not associative: $(10-4)-3=3$ but $10-(4-3)=9$.",
      ],
      example: [
        "**Calculator and spreadsheet habits.** Typing $-3^2$ into a program often gives $-9$ (negation after exponent) and $6/2*(1+2)$ gives $9$: calculators follow the order of operations, so write parentheses when unsure.",
        "**Bills.** A phone plan of 25 USD plus 3 USD per extra gigabyte for $4$ extra gigabytes is $25+3\\cdot4=37$ USD, not $(25+3)\\cdot4=112$ USD.",
        "**Expanding areas.** A garden of width $5$ and length $(x+2)$ has area $5(x+2)=5x+10$.",
      ],
      mistakes: [
        "Adding before multiplying: $2+3\\cdot4$ is $14$, not $20$.",
        "Doing multiplication before division just because \"M\" comes first in PEMDAS; they have equal rank and go left to right (so do addition and subtraction).",
        "Reading $-3^2$ as $9$: the exponent applies to $3$ only.",
        "Using the distributive law on the wrong operation: $2(3\\cdot4)\\neq2\\cdot3\\cdot2\\cdot4$, and $(a+b)^2\\neq a^2+b^2$.",
        "Assuming subtraction and division can be rearranged freely: $a-b\\neq b-a$ and $a\\div b\\neq b\\div a$.",
      ],
      formulas: [
        "order: (), exponents, $\\times\\div$ left to right, $+-$ left to right",
        "$a+b=b+a$, $ab=ba$; $(a+b)+c=a+(b+c)$, $(ab)c=a(bc)$",
        "$a(b+c)=ab+ac$",
        "$a+0=a$, $a\\cdot1=a$, $a+(-a)=0$, $a\\cdot\\frac1a=1$",
        "$-a^2=-(a^2)$; $(-a)^2=a^2$",
      ],
      deep: {
        intro: [
          "**The distributive law forces \"negative times negative is positive\".** Suppose we want the distributive law to keep working. Then $(-1)\\cdot(1+(-1))=(-1)\\cdot0=0$, so $(-1)\\cdot1+(-1)(-1)=0$, which gives $-1+(-1)(-1)=0$ and therefore $(-1)(-1)=1$. The rule is not arbitrary; it is the only choice compatible with the other laws.",
          "**Why $(a+b)^2\\neq a^2+b^2$.** Using the distributive law twice, $(a+b)(a+b)=a(a+b)+b(a+b)=a^2+ab+ba+b^2=a^2+2ab+b^2$. Checking with numbers: $(2+3)^2=25$ but $2^2+3^2=13$; the missing $2ab=12$ is the cross term.",
          "**Order conventions are cultural.** Different languages and calculators sometimes disagree about implied multiplication like $6\\div2(1+2)$ (which gives $9$ under strict left to right but $1$ if the juxtaposition binds tighter). Mathematicians avoid the issue by writing fraction bars and parentheses.",
        ],
        key: [
          "**$(-1)(-1)=1$** follows from the distributive law.",
          "**$(a+b)^2=a^2+2ab+b^2$.**",
          "**Ambiguous notation** is fixed with parentheses or fraction bars.",
        ],
        example: [
          "**Squaring.** $(2+3)^2=25=4+12+9$.",
          "**Another ladder.** $3+4\\cdot2^3-6\\div3=3+32-2=33$.",
          "**Factoring.** $x^2+5x=x(x+5)$.",
        ],
        mistakes: [
          "Writing $(a+b)^2=a^2+b^2$.",
          "Treating $6\\div2(1+2)$ as obviously $1$ or $9$ without parentheses.",
          "Dropping the cross term when expanding.",
        ],
        formulas: [
          "$(a+b)^2=a^2+2ab+b^2$",
          "$(a-b)(a+b)=a^2-b^2$",
          "$(-1)(-1)=1$",
        ],
      },
      quiz: [
        mc("Basics", "$2+3\\cdot4^2$ equals", "$50$", ["$80$", "$100$", "$38$"], "$4^2=16$, then $3\\cdot16=48$, then add $2$."),
        mc("Basics", "$12\\div3\\cdot2$ equals", "$8$", ["$2$", "$6$", "$24$"], "Left to right."),
        mc("Key ideas", "$-3^2$ equals", "$-9$", ["$9$", "$-6$", "$6$"], "The exponent applies to $3$ only."),
        mc("Key ideas", "The distributive property says", "$a(b+c)=ab+ac$", ["$a+bc=(a+b)(a+c)$", "$ab=ba$", "$a(bc)=(ab)c$"], "It links multiplication with addition."),
        mc("Worked examples", "$7\\cdot98$ using the distributive property is", "$686$", ["$706$", "$676$", "$696$"], "$700-14$."),
        mc("Worked examples", "$2^{3^2}$ equals", "$512$", ["$64$", "$36$", "$256$"], "$2^9$."),
        mc("Worked examples", "$49\\cdot51$ equals", "$2499$", ["$2501$", "$2500$", "$2401$"], "$(50-1)(50+1)=2500-1$.", true),
        mc("Theory and proofs", "Subtraction is not associative because", "$(10-4)-3=3$ but $10-(4-3)=9$", ["$5-2=2-5$", "$10-4=4-10$", "$3-3=0$"], "A counterexample shows it."),
        mc("Theory and proofs", "$(2+3)^2$ is", "$25$", ["$13$", "$10$", "$20$"], "$2^2+2\\cdot2\\cdot3+3^2$."),
        mc("Theory and proofs", "$(-1)(-1)=1$ follows from", "the distributive law applied to $(-1)(1+(-1))=0$", ["a random convention", "the commutative law only", "the order of operations"], "Keeps the laws consistent.", true),
        mc("Common mistakes", "$8-3-2$ equals", "$3$", ["$7$", "$9$", "$-1$"], "Left to right."),
        mc("Common mistakes", "Which is false in general?", "$(a+b)^2=a^2+b^2$", ["$a+b=b+a$", "$a(b+c)=ab+ac$", "$(ab)c=a(bc)$"], "The cross term $2ab$ is missing."),
        mc("Common mistakes", "In PEMDAS, multiplication and division", "have equal rank and go left to right", ["always multiplication first", "always division first", "are done last"], "Same for addition and subtraction.", true),
        mc("Quick reference", "The additive inverse of $5$ is", "$-5$", ["$\\frac15$", "$0$", "$5$"], "$5+(-5)=0$."),
        mc("Quick reference", "$3(x+4)$ expands to", "$3x+12$", ["$3x+4$", "$x+12$", "$3x+7$"], "Distribute to both terms."),
      ],
    },
    {
      id: "integers-rational-irrational-real-numbers-number-line",
      subject: "Mathematics",
      stage: "High school",
      title: "Integers, Rational and Irrational Numbers",
      keywords: ["integers rational and irrational numbers", "types of numbers natural whole integer rational real", "what is an irrational number", "is the square root of 2 irrational", "rational numbers as fractions and decimals", "absolute value and the number line", "operations with negative numbers", "comparing fractions and decimals on a number line", "real number system", "prove square root of 2 is irrational", "adding and subtracting integers", "negative numbers", "the number line", "integers", "irrational numbers"],
      intro: [
        "Numbers come in nested families. The **natural numbers** $1,2,3,\\ldots$ count objects; adding $0$ gives the **whole numbers**; adding the negatives gives the **integers** $\\ldots,-2,-1,0,1,2,\\ldots$; the ratios of integers $\\frac pq$ (with $q\\neq0$) are the **rational numbers**; and all points of the number line together form the **real numbers**. Real numbers that are not rational, such as $\\sqrt2$ and $\\pi$, are **irrational**.",
        "Each extension of the number system was invented to make an operation always possible: subtraction needs negative numbers ($3-5$), division needs fractions ($3\\div5$), and square roots and circles need irrational numbers ($\\sqrt2$ is the diagonal of a unit square, $\\pi$ is the circumference of a circle with diameter $1$).",
        "The key ideas are the **number line** (every real number is a position; bigger is further right), **absolute value** (distance from $0$), the **sign rules** for integers, and the contrast between rational numbers (terminating or repeating decimals) and irrational numbers (decimals that never end or repeat).",
      ],
      key: [
        "**Nesting:** natural $\\subset$ whole $\\subset$ integers $\\subset$ rational $\\subset$ real. Every integer is rational ($5=\\frac51$); some reals are not.",
        "**Adding integers:** same signs add the sizes and keep the sign ($-3+(-4)=-7$); different signs subtract the sizes and take the sign of the larger: $-5+8=3$. **Subtracting** is adding the opposite: $-3-(-7)=-3+7=4$.",
        "**Multiplying and dividing:** same signs give positive, different signs give negative: $(-4)(-6)=24$, $\\frac{-24}6=-4$, $(-2)(3)=-6$.",
        "**Absolute value** $|x|$ is the distance from $0$: $|-7|=7$. The distance between $a$ and $b$ is $|a-b|$: $|3-8|=5$.",
        "**Rational numbers** have decimals that terminate ($\\frac34=0.75$) or repeat ($\\frac13=0.\\overline3$). **Irrational numbers** have decimals that never end or repeat: $\\sqrt2=1.41421356\\ldots$, $\\pi=3.14159\\ldots$.",
        "**Comparing:** on the number line the larger number is further right. $-\\frac34>-\\frac45$ because $-0.75>-0.8$. Cross multiply positive fractions to compare: $\\frac ab<\\frac cd\\iff ad<bc$.",
      ],
      theory: [
        "**Why negative times negative is positive.** Think of multiplying by $-1$ as flipping across $0$ on the number line. Flipping twice returns you to where you started, so $(-1)(-1)=1$; in general $(-a)(-b)=ab$. A pattern also shows it: $3\\cdot(-2)=-6$, $2\\cdot(-2)=-4$, $1\\cdot(-2)=-2$, $0\\cdot(-2)=0$, and each step down in the first factor adds $2$, so $(-1)(-2)=2$.",
        "**$\\sqrt2$ is irrational.** Suppose $\\sqrt2=\\frac pq$ in lowest terms. Then $p^2=2q^2$, so $p^2$ is even and therefore $p$ is even, say $p=2k$. Then $4k^2=2q^2$, so $q^2=2k^2$ is even and $q$ is even. Now $p$ and $q$ are both even, contradicting lowest terms. So no such fraction exists. The same argument works for $\\sqrt3$, $\\sqrt5$, and every $\\sqrt n$ where $n$ is not a perfect square.",
        "**Rational and irrational arithmetic.** The sum, difference, product and quotient (non-zero divisor) of rational numbers are rational: $\\frac12+\\frac13=\\frac56$. A rational plus an irrational is irrational: if $\\frac12+\\sqrt2$ were rational, subtracting $\\frac12$ would make $\\sqrt2$ rational. But two irrationals may give a rational: $\\sqrt2\\cdot\\sqrt2=2$ and $\\sqrt2+(-\\sqrt2)=0$.",
        "**Density.** Between any two different numbers there is a rational number (their average $\\frac{a+b}2$) and also an irrational one. There is no \"next\" number after $0.5$; the rationals and the irrationals are both packed everywhere along the number line, even though the rationals are not enough to fill it (there is a hole at $\\sqrt2$).",
      ],
      proofs: [
        "**Integer arithmetic.** $-5+8=3$; $-3-(-7)=-3+7=4$; $(-4)(-6)=24$; $\\frac{-24}6=-4$; $-8-5=-13$. A temperature that falls from $4^\\circ$ to $-9^\\circ$ changes by $-9-4=-13$ degrees. Absolute values: $|-7|=7$, $|3-8|=|-5|=5$, and $|x|=3$ has two solutions $x=3$ and $x=-3$.",
        "**Classifying numbers.** $5$ is natural, whole, an integer, rational and real; $-2$ is an integer, rational and real; $0.75=\\frac34$ is rational; $\\sqrt{16}=4$ is an integer even though it has a root sign; $\\sqrt{20}=2\\sqrt5$ is irrational; $\\pi$ is irrational; $0.\\overline{3}=\\frac13$ is rational.",
        "**Estimating square roots.** $7^2=49$ and $8^2=64$, so $\\sqrt{50}$ lies between $7$ and $8$, very close to $7$. Refine: $7.07^2=49.98$ and $7.08^2=50.13$, so $\\sqrt{50}\\approx7.07$ (the calculator value is $7.0711$). Also $\\sqrt{50}=\\sqrt{25\\cdot2}=5\\sqrt2$.",
        "**Ordering on a number line.** Place $-3,\\;-\\frac12,\\;0,\\;\\sqrt2\\approx1.414,\\;2,\\;\\pi\\approx3.142$: they are listed in increasing order from left to right. And $-\\frac34$ versus $-\\frac45$: since $0.75<0.8$, the negative with the smaller size is larger, so $-\\frac34>-\\frac45$.",
        "**A number between two rationals.** Between $\\frac13$ and $\\frac12$ lies their average $\\frac{\\frac13+\\frac12}{2}=\\frac5{12}$. Between $\\frac13$ and $\\frac5{12}$ lies $\\frac{3}{8}$, and so on forever. A rational plus an irrational: $\\frac12+\\sqrt2=1.914\\ldots$ is irrational.",
        "**Proof that $\\sqrt2$ is irrational, in short.** If $\\sqrt2=\\frac pq$ is in lowest terms, $p^2=2q^2$ forces $p$ and then $q$ to be even, contradicting lowest terms; so no fraction equals $\\sqrt2$.",
      ],
      example: [
        "**Bank balances and elevations.** A balance of -40 USD followed by a deposit of 100 USD is $-40+100=60$; a diver at $-30$ m who rises $12$ m is at $-18$ m.",
        "**Measuring a diagonal.** The diagonal of a square with side $1$ is $\\sqrt2\\approx1.414$, a length that no fraction of whole units measures exactly.",
        "**Circles.** The ratio of any circle's circumference to its diameter is $\\pi$, which is irrational, so $\\frac{22}{7}\\approx3.1429$ is only an approximation.",
      ],
      mistakes: [
        "Thinking subtracting a negative makes the answer smaller: $5-(-3)=8$.",
        "Saying $-\\frac34<-\\frac45$ because $3<4$ and $\\frac34<\\frac45$ in size: for negatives the order reverses.",
        "Believing every square root is irrational ($\\sqrt{16}=4$ is rational) or that $\\frac{22}7$ equals $\\pi$.",
        "Assuming a non-terminating decimal is irrational: $0.333\\ldots$ is rational; irrational means non-terminating **and** non-repeating.",
        "Mixing up $|-7|=7$ with $-|7|=-7$.",
      ],
      formulas: [
        "$\\mathbb N\\subset\\mathbb W\\subset\\mathbb Z\\subset\\mathbb Q\\subset\\mathbb R$",
        "$a-b=a+(-b)$; $(-a)(-b)=ab$",
        "$|x|=x$ if $x\\ge0$, $-x$ if $x<0$; distance $=|a-b|$",
        "rational: $\\frac pq$, $q\\neq0$",
        "midpoint $\\frac{a+b}2$",
      ],
      deep: {
        intro: [
          "**Countable and uncountable.** The rational numbers can be listed one after another (a sequence containing every one of them), although they are dense; but Cantor showed the real numbers cannot. So in a precise sense there are far more irrational numbers than rational ones: a random point on the number line is irrational with probability $1$.",
          "**Algebraic and transcendental.** Numbers like $\\sqrt2$ that solve a polynomial equation with integer coefficients ($x^2-2=0$) are **algebraic**. Numbers like $\\pi$ and $e$ that solve no such equation are **transcendental**; this is why you cannot construct a square with the same area as a circle using only straightedge and compass.",
          "**Closure.** A set is closed under an operation if the operation never leaves it: the integers are closed under $+$, $-$ and $\\times$ but not $\\div$; the rationals are closed under all four (except division by $0$); the irrationals are not closed under anything ($\\sqrt2\\cdot\\sqrt2=2$).",
        ],
        key: [
          "**Rationals** can be listed; **reals** cannot.",
          "**Transcendental** numbers ($\\pi$, $e$) are not roots of integer polynomials.",
          "**Closure** explains why each number system was extended.",
        ],
        example: [
          "**Closure failure.** $3\\div5$ is not an integer, which motivated fractions.",
          "**Irrational sum.** $\\sqrt2+(2-\\sqrt2)=2$: the sum of two irrational numbers can be rational.",
          "**Golden ratio.** $\\frac{1+\\sqrt5}2\\approx1.618$ is irrational and solves $x^2=x+1$.",
        ],
        mistakes: [
          "Thinking the irrationals are rare: almost every real number is irrational.",
          "Assuming closure under division for the integers.",
          "Treating $\\pi$ as exactly $3.14$.",
        ],
        formulas: [
          "algebraic: root of an integer polynomial",
          "golden ratio $\\varphi=\\frac{1+\\sqrt5}2$",
          "irrational sums can be rational",
        ],
      },
      quiz: [
        mc("Basics", "$-5+8$ equals", "$3$", ["$-3$", "$13$", "$-13$"], "Different signs: subtract the sizes."),
        mc("Basics", "$|-7|$ equals", "$7$", ["$-7$", "$0$", "$\\frac17$"], "Distance from $0$."),
        mc("Key ideas", "$-3-(-7)$ equals", "$4$", ["$-10$", "$10$", "$-4$"], "Add the opposite: $-3+7$."),
        mc("Key ideas", "Which number is irrational?", "$\\sqrt{20}$", ["$\\sqrt{16}$", "$0.\\overline3$", "$\\frac{22}{7}$"], "$20$ is not a perfect square."),
        mc("Worked examples", "$\\sqrt{50}$ lies between", "$7$ and $8$", ["$6$ and $7$", "$25$ and $26$", "$5$ and $6$"], "$49<50<64$."),
        mc("Worked examples", "Which is greater, $-\\frac34$ or $-\\frac45$?", "$-\\frac34$", ["$-\\frac45$", "they are equal", "cannot compare"], "$-0.75>-0.8$."),
        mc("Worked examples", "A diver at $-30$ m rises $12$ m. The new depth is", "$-18$ m", ["$-42$ m", "$-30$ m", "$18$ m"], "$-30+12$.", true),
        mc("Theory and proofs", "The proof that $\\sqrt2$ is irrational assumes $\\sqrt2=\\frac pq$ in lowest terms and shows", "both $p$ and $q$ must be even", ["$p=q$", "$q=1$", "$p$ is odd"], "That contradicts lowest terms."),
        mc("Theory and proofs", "The sum of a rational number and an irrational number is", "irrational", ["rational", "an integer", "zero"], "Otherwise the irrational would be a difference of rationals."),
        mc("Theory and proofs", "A number strictly between $\\frac13$ and $\\frac12$ is", "$\\frac5{12}$", ["$\\frac25$ only", "$\\frac23$", "$\\frac14$"], "The average.", true),
        mc("Common mistakes", "$5-(-3)$ equals", "$8$", ["$2$", "$-8$", "$-2$"], "Subtracting a negative adds."),
        mc("Common mistakes", "A decimal that never ends is irrational", "only if it also never repeats", ["always", "never", "only if it starts with $3$"], "$0.333\\ldots$ is rational."),
        mc("Common mistakes", "$\\frac{22}{7}$ is", "a rational approximation of $\\pi$", ["exactly $\\pi$", "irrational", "less than $3$"], "$\\pi$ is irrational.", true),
        mc("Quick reference", "The number $\\sqrt{16}$ is", "an integer and rational", ["irrational", "not real", "a fraction only"], "It equals $4$."),
        mc("Quick reference", "$(-4)(-6)$ equals", "$24$", ["$-24$", "$10$", "$-10$"], "Same signs give positive."),
      ],
    },
    {
      id: "scientific-notation-powers-of-ten-significant-figures",
      subject: "Mathematics",
      stage: "High school",
      title: "Scientific Notation and Powers of Ten",
      keywords: ["scientific notation", "writing very large and very small numbers", "multiplying numbers in scientific notation", "dividing numbers in scientific notation", "powers of ten and exponent rules", "orders of magnitude", "adding numbers in scientific notation", "significant figures", "how to convert to scientific notation", "negative exponents and small numbers", "speed of light in scientific notation"],
      intro: [
        "**Scientific notation** writes a number as $a\\times10^n$ where $1\\le a<10$ and $n$ is an integer. It handles numbers too large or too small to write comfortably: the speed of light is $3.0\\times10^8$ meters per second, the mass of an electron is $9.11\\times10^{-31}$ kilograms, and Avogadro's number is $6.022\\times10^{23}$.",
        "The exponent $n$ says how many places the decimal point moves: a positive $n$ moves it right (large numbers), a negative $n$ moves it left (small numbers). $4{,}500{,}000=4.5\\times10^6$ and $0.00032=3.2\\times10^{-4}$. The number $a$ carries the **significant digits**, and $n$ carries the **size**, called the **order of magnitude**.",
        "The notation matters because the rules of exponents make multiplying and dividing enormous numbers easy: multiply the front parts, add the exponents. It is the everyday language of science, engineering, computing (bytes, nanoseconds) and finance (national debt).",
      ],
      key: [
        "**Converting:** move the decimal point until one non-zero digit is left of it; the number of places is the exponent. $4{,}500{,}000=4.5\\times10^6$ and $0.00032=3.2\\times10^{-4}$.",
        "**Multiplying:** multiply the coefficients and add the exponents: $(3\\times10^4)(2\\times10^5)=6\\times10^9$. **Dividing:** divide the coefficients and subtract the exponents: $\\frac{6\\times10^8}{2\\times10^3}=3\\times10^5$.",
        "**Renormalize** if the coefficient leaves $[1,10)$: $(4\\times10^5)(5\\times10^3)=20\\times10^8=2\\times10^9$.",
        "**Adding or subtracting:** first write both with the same power of ten: $3.2\\times10^4+5\\times10^3=3.2\\times10^4+0.5\\times10^4=3.7\\times10^4$.",
        "**Exponent rules for powers of ten:** $10^a\\cdot10^b=10^{a+b}$, $\\frac{10^a}{10^b}=10^{a-b}$, $(10^a)^b=10^{ab}$, $10^0=1$ and $10^{-n}=\\frac1{10^n}$.",
        "**Order of magnitude:** the power of ten nearest the number; comparing orders of magnitude tells you roughly how many times larger one quantity is.",
      ],
      theory: [
        "**Why the exponent counts zeros.** $10^3=10\\cdot10\\cdot10=1000$ has three zeros, and multiplying by $10^3$ shifts the decimal point three places right because each factor of $10$ shifts it once. For small numbers $10^{-3}=\\frac1{1000}=0.001$, so multiplying by $10^{-3}$ shifts three places left. That is the entire reason $3.2\\times10^{-4}=0.00032$.",
        "**Why the exponent rules hold.** $10^a\\cdot10^b$ is $a$ tens times $b$ tens, which is $a+b$ tens. Dividing cancels tens: $\\frac{10^8}{10^3}=10^5$. For negative exponents, $10^0=1$ follows from $\\frac{10^3}{10^3}=10^{3-3}$ since anything divided by itself is $1$. Then $10^{-n}=\\frac{10^0}{10^n}=\\frac1{10^n}$.",
        "**Why we line up exponents before adding.** Adding $3.2\\times10^4$ and $5\\times10^3$ is like adding $32{,}000$ and $5{,}000$: we can add the coefficients only when they count the same unit. Writing $5\\times10^3=0.5\\times10^4$ makes both count units of $10^4$, so $3.2+0.5=3.7$. Adding the exponents here ($4+3$) would be a serious error: exponents add only when numbers are **multiplied**.",
        "**Significant figures.** The coefficient of a number in scientific notation shows exactly how many digits are trustworthy: $3.0\\times10^8$ has two and $3.00\\times10^8$ has three. When you multiply or divide measurements, the answer should carry about as many significant figures as the least precise input; reporting more would claim accuracy that the measurements do not have.",
      ],
      proofs: [
        "**Converting both ways.** $4{,}500{,}000$: move the decimal point $6$ places left to get $4.5$, so $4.5\\times10^6$. $0.00032$: move it $4$ places right to get $3.2$, so $3.2\\times10^{-4}$. And $7.1\\times10^3=7100$; $8.5\\times10^{-2}=0.085$.",
        "**Multiplying and dividing.** $(3\\times10^4)(2\\times10^5)=6\\times10^{9}$. $\\frac{6\\times10^8}{2\\times10^3}=3\\times10^5$. $(4\\times10^5)(5\\times10^3)=20\\times10^8$ and renormalizing gives $2\\times10^9$. $(2\\times10^{-3})(3\\times10^{-4})=6\\times10^{-7}$.",
        "**Adding.** $3.2\\times10^4+5\\times10^3=32{,}000+5{,}000=37{,}000=3.7\\times10^4$. Subtracting: $6.5\\times10^5-2\\times10^4=6.5\\times10^5-0.2\\times10^5=6.3\\times10^5$.",
        "**Light from the Sun.** The Sun is $1.496\\times10^{11}$ m away and light travels $3.0\\times10^8$ m/s, so the time is $\\frac{1.496\\times10^{11}}{3.0\\times10^8}=0.4987\\times10^3\\approx4.99\\times10^2$ s $\\approx498.7$ s, about $8.3$ minutes.",
        "**Comparing sizes.** $3.2\\times10^{-5}$ versus $1.1\\times10^{-4}$: write $3.2\\times10^{-5}=0.32\\times10^{-4}$, so the second is larger by a factor of $\\frac{1.1}{0.32}\\approx3.4$. World population $8\\times10^9$ compared with a city of $7.5\\times10^6$: the ratio is $\\frac{8\\times10^9}{7.5\\times10^6}\\approx1.07\\times10^3$, about a thousand cities.",
        "**Orders of magnitude.** A bacterium of length $2\\times10^{-6}$ m and a person of $1.7$ m differ by about $\\frac{1.7}{2\\times10^{-6}}\\approx8.5\\times10^5$, nearly six orders of magnitude. Each order of magnitude is a factor of $10$.",
      ],
      example: [
        "**Astronomy and atoms.** Distances to stars ($4\\times10^{16}$ m to the nearest) and the width of an atom ($10^{-10}$ m) are both easy to write and compare in scientific notation.",
        "**Computers.** A gigabyte is about $10^9$ bytes and a nanosecond is $10^{-9}$ seconds, so a computer that does $3\\times10^9$ steps per second takes about $3.3\\times10^{-10}$ seconds per step.",
        "**Everyday scale.** One million seconds is about $11.6$ days, but one billion ($10^9$) seconds is about $31.7$ years: powers of ten grow quickly.",
      ],
      mistakes: [
        "Leaving a coefficient outside $[1,10)$, such as $20\\times10^8$ or $0.5\\times10^4$, as the final answer.",
        "Adding exponents when adding numbers: $3.2\\times10^4+5\\times10^3$ is not $8.2\\times10^7$.",
        "Using the wrong sign on the exponent: small numbers have negative exponents.",
        "Multiplying the exponents instead of adding: $10^3\\cdot10^4=10^7$, not $10^{12}$.",
        "Quoting more significant figures than the data justify.",
      ],
      formulas: [
        "$N=a\\times10^n$, $1\\le a<10$",
        "$(a\\times10^m)(b\\times10^n)=ab\\times10^{m+n}$",
        "$\\frac{a\\times10^m}{b\\times10^n}=\\frac ab\\times10^{m-n}$",
        "$10^0=1$, $10^{-n}=\\frac1{10^n}$",
        "$(10^m)^n=10^{mn}$",
      ],
      deep: {
        intro: [
          "**Logarithms are exponents of ten.** The number $a\\times10^n$ has $\\log_{10}$ equal to $n+\\log_{10}a$, a number between $n$ and $n+1$. So scientific notation is the decimal version of taking logarithms: the exponent is the integer part of the logarithm. This is why the Richter scale, decibels and pH use powers of ten, with each step a factor of $10$.",
          "**Fermi estimation.** Rough calculations with powers of ten answer questions like \"how many piano tuners are in Chicago?\". Because errors in individual guesses are random, they tend to cancel; getting the order of magnitude right is usually enough, and scientific notation makes the bookkeeping easy.",
          "**Floating point.** Computers store real numbers in a binary version of scientific notation (a significand and an exponent), which is why very large and very small numbers can be represented but only with limited precision: about $16$ significant decimal digits for a double.",
        ],
        key: [
          "**$\\log_{10}(a\\times10^n)=n+\\log_{10}a$.**",
          "**Fermi estimates** need only the right order of magnitude.",
          "**Floating point** is scientific notation in binary.",
        ],
        example: [
          "**Decibels.** $90$ dB is $10^3$ times more intense than $60$ dB, since each $10$ dB is a factor of $10$.",
          "**Estimate.** About $8\\times10^9$ people each eating $1$ kg of rice a day uses about $8\\times10^9$ kg daily, $8$ million tonnes.",
          "**Precision.** In double precision $1+10^{-16}$ cannot be told from $1$.",
        ],
        mistakes: [
          "Thinking an increase of $10$ dB is a factor of $10$ in loudness as heard; it is intensity that scales by $10$.",
          "Demanding exact answers from a Fermi estimate.",
          "Assuming computers store decimal numbers exactly.",
        ],
        formulas: [
          "$\\log_{10}(a\\times10^n)=n+\\log_{10}a$",
          "$10$ dB step $=\\times10$ intensity",
          "double precision $\\approx16$ digits",
        ],
      },
      quiz: [
        mc("Basics", "$4{,}500{,}000$ in scientific notation is", "$4.5\\times10^6$", ["$45\\times10^5$", "$4.5\\times10^7$", "$4.5\\times10^5$"], "Move the point $6$ places."),
        mc("Basics", "$0.00032$ in scientific notation is", "$3.2\\times10^{-4}$", ["$3.2\\times10^{4}$", "$3.2\\times10^{-3}$", "$32\\times10^{-5}$"], "Move the point $4$ places right."),
        mc("Key ideas", "$(3\\times10^4)(2\\times10^5)$ equals", "$6\\times10^9$", ["$6\\times10^{20}$", "$5\\times10^9$", "$6\\times10^{1}$"], "Multiply coefficients, add exponents."),
        mc("Key ideas", "$\\frac{6\\times10^8}{2\\times10^3}$ equals", "$3\\times10^5$", ["$3\\times10^{11}$", "$4\\times10^5$", "$3\\times10^{4}$"], "Subtract exponents."),
        mc("Worked examples", "$(4\\times10^5)(5\\times10^3)$ in scientific notation is", "$2\\times10^9$", ["$20\\times10^8$", "$9\\times10^8$", "$2\\times10^{15}$"], "Renormalize $20\\times10^8$."),
        mc("Worked examples", "$3.2\\times10^4+5\\times10^3$ equals", "$3.7\\times10^4$", ["$8.2\\times10^7$", "$3.25\\times10^4$", "$8.2\\times10^4$"], "Write $5\\times10^3=0.5\\times10^4$."),
        mc("Worked examples", "Light travels $3\\times10^8$ m/s. From the Sun ($1.496\\times10^{11}$ m) it takes about", "$8.3$ minutes", ["$8.3$ seconds", "$83$ minutes", "$8.3$ hours"], "About $499$ s.", true),
        mc("Theory and proofs", "$10^0=1$ because", "$\\frac{10^3}{10^3}=10^{3-3}$ and anything divided by itself is $1$", ["$10$ times $0$ is $0$", "it is just defined randomly", "$10^0=10$"], "The exponent rule must stay consistent."),
        mc("Theory and proofs", "When adding numbers in scientific notation you must", "first give them the same power of ten", ["add the exponents", "multiply the coefficients", "subtract the exponents"], "Exponents add only in products."),
        mc("Theory and proofs", "Which has more significant figures?", "$3.00\\times10^8$", ["$3\\times10^8$", "they are the same", "$3.0\\times10^8$"], "Three versus one.", true),
        mc("Common mistakes", "Which is NOT in scientific notation?", "$20\\times10^8$", ["$2\\times10^9$", "$1.5\\times10^{-3}$", "$9.99\\times10^0$"], "The coefficient must be at least $1$ and less than $10$."),
        mc("Common mistakes", "$10^3\\cdot10^4$ equals", "$10^7$", ["$10^{12}$", "$100^7$", "$10^{1}$"], "Add exponents."),
        mc("Common mistakes", "A positive number less than $1$ has a scientific-notation exponent that is", "negative", ["positive", "zero", "undefined"], "The point moves right."),
        mc("Quick reference", "One order of magnitude is a factor of", "$10$", ["$2$", "$100$", "$1000$"], "A power of ten."),
        mc("Quick reference", "$10^{-3}$ equals", "$0.001$", ["$-1000$", "$0.003$", "$-0.001$"], "$\\frac1{1000}$."),
      ],
    },
  );

  // ---- Fractions, decimals, percents: one number, three names; percent change asymmetry. ----
  const three = (() => {
    let inner = text(240, 16, "3/4 = 0.75 = 75%", label("fg-ta", "middle", 14));
    for (let i = 0; i < 4; i++) inner += rect(60 + i * 90, 30, 90, 36, i < 3 ? "fg-fill-a" : "fg-box", 0) + text(105 + i * 90, 53, i < 3 ? "1/4" : "", label("fg-t", "middle", 12));
    inner += text(240, 84, "3 of 4 equal parts shaded", label("fg-tm", "middle", 11));
    inner += line(60, 130, 420, 130, "fg-axis");
    [0, 0.25, 0.5, 0.75, 1].forEach((v) => {
      const x = 60 + v * 360;
      inner += line(x, 124, x, 136, "fg-axis") + text(x, 152, String(v), label("fg-t", "middle", 11)) + text(x, 168, v * 100 + "%", label("fg-tm", "middle", 11)) + text(x, 184, ["0", "1/4", "1/2", "3/4", "1"][[0, 0.25, 0.5, 0.75, 1].indexOf(v)], label("fg-tc", "middle", 11));
    });
    inner += circle(60 + 0.75 * 360, 130, 6, "fg-fill-b") + text(60 + 0.75 * 360, 116, "here", label("fg-tb", "middle", 11));
    inner += text(240, 208, "decimal (row 1), percent (row 2), fraction (row 3) on one number line", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A bar divided into four equal parts with three shaded, and a number line from 0 to 1 labeled with decimals, percents and fractions, showing that three quarters, 0.75 and 75 percent are the same number", { w: 480, h: 220 });
  })();
  const change = (() => {
    let inner = text(240, 16, "the same change of 10 is a different percent", label("fg-ta", "middle", 13));
    inner += rect(30, 34, 160, 26, "fg-fill-a", 3) + text(36, 52, "40", label("fg-t", "start", 12));
    inner += rect(30, 66, 200, 26, "fg-fill-b", 3) + text(36, 84, "50 (+10 = +25% of 40)", label("fg-t", "start", 12));
    inner += rect(30, 118, 200, 26, "fg-fill-b", 3) + text(36, 136, "50", label("fg-t", "start", 12));
    inner += rect(30, 150, 160, 26, "fg-fill-a", 3) + text(36, 168, "40 (-10 = -20% of 50)", label("fg-t", "start", 12));
    inner += text(250, 104, "+20% then -20%: 100 -> 120 -> 96", label("fg-tc", "start", 12));
    inner += text(240, 204, "factors multiply: 1.2 x 0.8 = 0.96, a net 4% loss", label("fg-tm", "middle", 11));
    return FG.svg(inner, "Bars showing that going from 40 to 50 is a 25 percent increase while going from 50 to 40 is a 20 percent decrease, and that a 20 percent rise followed by a 20 percent fall ends at 96 percent of the start", { w: 480, h: 216 });
  })();
  FIGURES["fractions-decimals-percents-conversions-percent-change"] = [
    { section: "Key ideas", caption: "One number, three names: 3/4, 0.75 and 75%.", svg: three },
    { section: "Worked examples", caption: "Percent change depends on the starting value.", svg: change },
  ];

  // ---- Ratios: tape diagram for 3:5 of 40; average speed trap. ----
  const tape = (() => {
    let inner = text(240, 16, "share 40 in the ratio 3 : 5", label("fg-ta", "middle", 13));
    for (let i = 0; i < 8; i++) inner += rect(40 + i * 50, 34, 50, 40, i < 3 ? "fg-fill-a" : "fg-fill-b", 0) + text(65 + i * 50, 59, "5", label("fg-t", "middle", 13));
    inner += text(115, 96, "3 parts = 15", label("fg-ta", "middle", 12)) + text(290, 96, "5 parts = 25", label("fg-tb", "middle", 12));
    inner += text(240, 128, "8 equal parts, each 40 / 8 = 5", label("fg-t", "middle", 12));
    inner += text(240, 156, "check: 15 + 25 = 40 and 15 : 25 = 3 : 5", label("fg-tc", "middle", 12));
    return FG.svg(inner, "A tape diagram of eight equal parts each worth five, three shaded blue making fifteen and five shaded orange making twenty-five, so forty shared in the ratio three to five", { w: 480, h: 176 });
  })();
  const speed = (() => {
    let inner = text(240, 16, "240 miles in total: 120 at 60 mph, 120 at 40 mph", label("fg-ta", "middle", 12));
    inner += rect(30, 36, 160, 34, "fg-fill-a", 3) + text(110, 58, "2 hours at 60", label("fg-t", "middle", 12));
    inner += rect(190, 36, 240, 34, "fg-fill-b", 3) + text(310, 58, "3 hours at 40", label("fg-t", "middle", 12));
    inner += line(30, 84, 430, 84, "fg-axis") + text(230, 102, "total time 5 hours", label("fg-t", "middle", 12));
    inner += text(240, 134, "average speed = 240 / 5 = 48 mph", label("fg-tc", "middle", 14));
    inner += text(240, 158, "not (60 + 40) / 2 = 50: more time is spent at the slow speed", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A bar of five hours of driving, two hours at sixty miles per hour and three hours at forty, giving an average speed of 48 miles per hour rather than 50", { w: 480, h: 176 });
  })();
  FIGURES["ratios-rates-proportions-unit-rates-scaling"] = [
    { section: "Key ideas", caption: "Sharing 40 in the ratio 3:5 means 8 equal parts of 5.", svg: tape },
    { section: "Worked examples", caption: "Average speed is total distance over total time.", svg: speed },
  ];

  // ---- Order of operations: precedence ladder; distributive area. ----
  const ladder = (() => {
    const steps = [["1", "grouping: ( ) [ ] fraction bars", "fg-fill-c"], ["2", "exponents: 4^2", "fg-fill-a"], ["3", "multiply / divide, left to right", "fg-fill-b"], ["4", "add / subtract, left to right", "fg-fill-d"]];
    let inner = text(240, 14, "evaluate 2 + 3 x 4^2", label("fg-ta", "middle", 13));
    steps.forEach((s, i) => { inner += rect(20, 24 + i * 34, 440, 28, s[2], 4) + text(34, 43 + i * 34, s[0] + ".  " + s[1], label("fg-t", "start", 12)); });
    inner += text(240, 178, "4^2 = 16  ->  3 x 16 = 48  ->  2 + 48 = 50", label("fg-tc", "middle", 13));
    inner += text(240, 198, "(2 + 3) x 4^2 = 5 x 16 = 80: parentheses change the answer", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A ladder of the order of operations: grouping, exponents, multiplication and division left to right, then addition and subtraction, applied to two plus three times four squared to get fifty", { w: 480, h: 212 });
  })();
  const area = (() => {
    let inner = text(240, 16, "7 x 98 = 7 x (100 - 2)", label("fg-ta", "middle", 13));
    inner += rect(40, 34, 300, 70, "fg-fill-a", 0) + rect(340, 34, 20, 70, "fg-fill-b", 0);
    inner += text(190, 74, "7 x 100 = 700", label("fg-t", "middle", 13)) + text(350, 126, "7 x 2 = 14 (remove)", label("fg-tb", "middle", 11));
    inner += text(24, 74, "7", label("fg-t", "middle", 12));
    inner += line(40, 120, 340, 120, "fg-axis") + text(190, 138, "98", label("fg-t", "middle", 12)) + text(350, 148, "(2 more to reach 100)", label("fg-tm", "start", 10));
    inner += text(240, 176, "700 - 14 = 686", label("fg-tc", "middle", 14));
    inner += text(240, 198, "a(b + c) = ab + ac: area of a rectangle cut in two", label("fg-tm", "middle", 11));
    return FG.svg(inner, "An area model of seven times ninety-eight as a rectangle seven by one hundred with a seven by two strip removed, giving seven hundred minus fourteen equals six hundred eighty-six", { w: 480, h: 212 });
  })();
  FIGURES["order-of-operations-number-properties-distributive-exponents"] = [
    { section: "Key ideas", caption: "The order of operations as a ladder.", svg: ladder },
    { section: "Worked examples", caption: "The distributive law as area: 7 x 98.", svg: area },
  ];

  // ---- Number sets and the number line. ----
  const sets = (() => {
    let inner = text(240, 14, "each set sits inside the next", label("fg-ta", "middle", 13));
    [[10, 24, 460, 172, "fg-fill-d"], [30, 50, 420, 134, "fg-fill-a"], [60, 78, 360, 98, "fg-fill-c"], [130, 108, 220, 56, "fg-fill-b"]].forEach((r) => { inner += rect(r[0], r[1], r[2], r[3], r[4], 8); });
    inner += text(240, 40, "real numbers: pi, sqrt 2 (irrational)", label("fg-t", "middle", 11)) + text(240, 68, "rational: 3/4, -2/3, 0.333...", label("fg-t", "middle", 11)) + text(240, 98, "integers: -3, 0, 7", label("fg-t", "middle", 11)) + text(240, 140, "natural: 1, 2, 3", label("fg-t", "middle", 11));
    inner += text(240, 206, "irrational = real but not rational", label("fg-tm", "middle", 11));
    return FG.svg(inner, "Nested sets of numbers: natural numbers inside integers inside rational numbers inside the real numbers, with irrational numbers such as pi and the square root of two being the reals outside the rationals", { w: 480, h: 218 });
  })();
  const nline = (() => {
    const X = (v) => 240 + v * 62;
    let inner = text(240, 16, "ordering on the number line", label("fg-ta", "middle", 13));
    inner += line(30, 90, 450, 90, "fg-axis") + arrow(440, 90, 456, 90, "fg-axis");
    [[-3, "-3"], [-0.5, "-1/2"], [0, "0"], [1.414, "sqrt 2"], [2, "2"], [3.142, "pi"]].forEach(([v, s], i) => { inner += circle(X(v), 90, 5, "fg-fill-b") + text(X(v), i % 2 ? 72 : 112, s, label("fg-t", "middle", 11)); });
    [-3, -2, -1, 0, 1, 2, 3].forEach((k) => { inner += line(X(k), 85, X(k), 95, "fg-axis"); });
    inner += text(240, 150, "-3/4 > -4/5 because 0.75 < 0.8", label("fg-tc", "middle", 12));
    inner += text(240, 172, "sqrt 2 = 1.41421... lies between 1 and 2 (no fraction equals it)", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A number line with points at minus three, minus one half, zero, the square root of two about 1.414, two, and pi about 3.14, in increasing order from left to right", { w: 480, h: 188 });
  })();
  FIGURES["integers-rational-irrational-real-numbers-number-line"] = [
    { section: "Key ideas", caption: "Number sets nest inside one another.", svg: sets },
    { section: "Worked examples", caption: "Placing rational and irrational numbers on the line.", svg: nline },
  ];

  // ---- Scientific notation: powers of ten ladder; light from the Sun. ----
  const pow = (() => {
    const items = [[-10, "atom width", "10^-10 m"], [-6, "bacterium", "2 x 10^-6 m"], [0, "a person", "1.7 m"], [8, "speed of light", "3 x 10^8 m/s"], [11, "Earth to Sun", "1.5 x 10^11 m"]];
    const X = (e) => 40 + (e + 10) * (400 / 21);
    let inner = text(240, 16, "orders of magnitude: each step is x10", label("fg-ta", "middle", 13));
    inner += line(40, 100, 450, 100, "fg-axis");
    items.forEach(([e, a, b], i) => { inner += circle(X(e), 100, 5, "fg-fill-b") + text(X(e), i % 2 ? 76 : 126, a, label("fg-t", "middle", 11)) + text(X(e), i % 2 ? 62 : 142, b, label("fg-tm", "middle", 10)); });
    inner += text(40, 178, "-10", label("fg-tm", "start", 10)) + text(450, 178, "+11 (exponent of 10)", label("fg-tm", "end", 10));
    inner += text(240, 198, "21 orders of magnitude span the tiny to the vast", label("fg-tc", "middle", 11));
    return FG.svg(inner, "A scale of powers of ten from the width of an atom at ten to the minus ten meters, through a bacterium, a person, the speed of light and the distance from Earth to the Sun at about ten to the eleven meters", { w: 480, h: 210 });
  })();
  const sun = (() => {
    let inner = text(240, 16, "how long does sunlight take to reach Earth?", label("fg-ta", "middle", 13));
    inner += text(240, 50, "distance = 1.496 x 10^11 m", label("fg-t", "middle", 13)) + text(240, 74, "speed = 3.0 x 10^8 m/s", label("fg-t", "middle", 13));
    inner += text(240, 108, "time = (1.496 x 10^11) / (3.0 x 10^8)", label("fg-t", "middle", 13));
    inner += text(240, 132, "= (1.496 / 3.0) x 10^(11 - 8) = 0.4987 x 10^3", label("fg-tb", "middle", 12));
    inner += text(240, 158, "= 4.99 x 10^2 s  =  498.7 s  =  about 8.3 minutes", label("fg-tc", "middle", 13));
    inner += text(240, 182, "divide the coefficients, subtract the exponents", label("fg-tm", "middle", 11));
    return FG.svg(inner, "Worked computation of the light travel time from the Sun: 1.496 times ten to the eleven divided by 3.0 times ten to the eight equals about 499 seconds, or 8.3 minutes", { w: 480, h: 196 });
  })();
  FIGURES["scientific-notation-powers-of-ten-significant-figures"] = [
    { section: "Key ideas", caption: "Powers of ten span the atom to the solar system.", svg: pow },
    { section: "Worked examples", caption: "Divide the coefficients, subtract the exponents.", svg: sun },
  ];
})();
