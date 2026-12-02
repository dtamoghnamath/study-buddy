// Free-response questions for guides added after the first library (batch 69: mathematics, high school, pre-algebra and arithmetic).

(() => {
  Object.assign(FREE_RESPONSE, {
    "fractions-decimals-percents-conversions-percent-change": [
      fr(
        "(a) Compute $\\frac34+\\frac56$, $\\frac56-\\frac38$ and $\\frac78\\div\\frac14$. (b) Write $\\frac5{16}$ as a decimal and a percent. (c) Which of $\\frac3{40}$, $\\frac7{12}$ and $\\frac9{25}$ have terminating decimals, and why? (d) Write $0.\\overline{36}$ as a fraction.",
        "**(a)** $\\frac34+\\frac56=\\frac9{12}+\\frac{10}{12}=\\frac{19}{12}$; $\\frac56-\\frac38=\\frac{20}{24}-\\frac9{24}=\\frac{11}{24}$; $\\frac78\\div\\frac14=\\frac78\\cdot4=\\frac72$.",
        "**(b)** $5\\div16=0.3125=31.25\\%$.",
        "**(c)** $\\frac3{40}$ ($40=2^3\\cdot5$) and $\\frac9{25}$ ($25=5^2$) terminate: $0.075$ and $0.36$. $\\frac7{12}$ does not, because $12=2^2\\cdot3$ has the prime factor $3$; its decimal repeats, $0.58\\overline3$.",
        "**(d)** Let $x=0.\\overline{36}$; then $100x-x=36$, so $x=\\frac{36}{99}=\\frac4{11}$.",
      ),
      fr(
        "(a) A jacket costs 80 USD, is $20\\%$ off, then $8\\%$ tax is added. Find the final price, and say whether doing the tax first changes it. (b) A price rises $20\\%$ and then falls $20\\%$. What is the net change? (c) Going from $40$ to $50$ is what percent increase, and from $50$ to $40$ what decrease? (d) $1000$ USD grows at $5\\%$ per year for $3$ years. Find the amount and explain why it is more than $1150$.",
        "**(a)** $80\\cdot0.80\\cdot1.08=69.12$ USD. Doing the tax first gives $80\\cdot1.08\\cdot0.80=69.12$ too, since multiplication is commutative.",
        "**(b)** $1.2\\cdot0.8=0.96$: a net decrease of $4\\%$, because the $20\\%$ decrease applies to the larger value.",
        "**(c)** $\\frac{10}{40}=25\\%$ increase; $\\frac{10}{50}=20\\%$ decrease. The same change of $10$ is measured against different starting values.",
        "**(d)** $1000\\cdot1.05^3=1157.63$ USD. Each year's interest is earned on the previous interest as well (compounding), so the total exceeds the simple-interest amount $1150$.",
      ),
    ],
    "ratios-rates-proportions-unit-rates-scaling": [
      fr(
        "(a) Share $40$ in the ratio $3:5$. (b) Which is the better buy: $12$ oz for 3.00 USD or $20$ oz for 4.60 USD? (c) Solve $\\frac34=\\frac x{20}$. (d) A class has boys to girls in the ratio $3:5$. What fraction are boys?",
        "**(a)** $3+5=8$ parts of $\\frac{40}8=5$: shares $15$ and $25$.",
        "**(b)** Unit prices $0.25$ and $0.23$ USD per ounce: the $20$ oz bottle is cheaper per ounce.",
        "**(c)** $4x=60$, so $x=15$.",
        "**(d)** $\\frac38$ (part to whole), not $\\frac35$.",
      ),
      fr(
        "(a) $6$ workers take $10$ days. How long do $4$ workers take, and what is constant? (b) Convert $60$ mph to feet per second. (c) A map scale is $1:50000$. What distance does $4$ cm represent? (d) You drive $120$ miles at $60$ mph and $120$ miles at $40$ mph. Find the average speed and say why it is not $50$.",
        "**(a)** The product $6\\cdot10=60$ worker-days is constant, so $4$ workers need $\\frac{60}4=15$ days (inverse proportion).",
        "**(b)** $60\\cdot\\frac{5280}{3600}=88$ ft/s.",
        "**(c)** $4\\cdot50000=200000$ cm $=2$ km.",
        "**(d)** Total distance $240$ miles over total time $2+3=5$ hours is $48$ mph. More time is spent at the slower speed, so the average is below $50$.",
      ),
    ],
    "order-of-operations-number-properties-distributive-exponents": [
      fr(
        "Evaluate: (a) $2+3\\cdot4^2$ and $(2+3)\\cdot4^2$. (b) $12\\div3\\cdot2$ and $8-3-2$. (c) $-3^2$ and $(-3)^2$. (d) $2^{3^2}$ and $(2^3)^2$.",
        "**(a)** $2+3\\cdot16=50$; $5\\cdot16=80$.",
        "**(b)** $4\\cdot2=8$ (left to right); $5-2=3$.",
        "**(c)** $-3^2=-9$ (the exponent applies to $3$ only); $(-3)^2=9$.",
        "**(d)** $2^{3^2}=2^9=512$ (a tower is evaluated from the top); $(2^3)^2=8^2=64$.",
      ),
      fr(
        "(a) Compute $7\\cdot98$ and $49\\cdot51$ using the distributive law. (b) Expand $3(x+4)$ and factor $12a+18$. (c) Give counterexamples showing subtraction is neither commutative nor associative. (d) Expand $(2+3)^2$ and say why it is not $2^2+3^2$.",
        "**(a)** $7(100-2)=686$; $(50-1)(50+1)=2500-1=2499$.",
        "**(b)** $3x+12$; $12a+18=6(2a+3)$.",
        "**(c)** $5-2=3\\neq2-5=-3$; $(10-4)-3=3\\neq10-(4-3)=9$.",
        "**(d)** $(2+3)^2=25$ whereas $2^2+3^2=13$: expanding gives $2^2+2\\cdot2\\cdot3+3^2$, and the cross term $12$ is missing.",
      ),
    ],
    "integers-rational-irrational-real-numbers-number-line": [
      fr(
        "(a) Compute $-5+8$, $-3-(-7)$, $(-4)(-6)$ and $|3-8|$. (b) Classify $5$, $-2$, $0.75$, $\\sqrt{16}$, $\\sqrt{20}$ and $\\pi$. (c) Between which two integers is $\\sqrt{50}$? (d) Which is larger, $-\\frac34$ or $-\\frac45$?",
        "**(a)** $3$; $-3+7=4$; $24$; $|-5|=5$.",
        "**(b)** $5$: natural, integer, rational; $-2$: integer, rational; $0.75=\\frac34$: rational; $\\sqrt{16}=4$: integer, rational; $\\sqrt{20}=2\\sqrt5$: irrational; $\\pi$: irrational. All are real.",
        "**(c)** $7^2=49<50<64=8^2$, so between $7$ and $8$ (about $7.07$).",
        "**(d)** $-0.75>-0.8$, so $-\\frac34$ is larger.",
      ),
      fr(
        "(a) Prove $\\sqrt2$ is irrational. (b) Explain why $\\frac12+\\sqrt2$ is irrational. (c) Give two irrational numbers whose sum is rational. (d) Find a rational number between $\\frac13$ and $\\frac12$.",
        "**(a)** Suppose $\\sqrt2=\\frac pq$ in lowest terms. Then $p^2=2q^2$, so $p^2$ and hence $p$ is even, $p=2k$. Then $4k^2=2q^2$, so $q^2=2k^2$ and $q$ is even too, contradicting lowest terms.",
        "**(b)** If $\\frac12+\\sqrt2$ were rational, then subtracting $\\frac12$ would make $\\sqrt2$ rational, which is false.",
        "**(c)** $\\sqrt2$ and $2-\\sqrt2$ (sum $2$), or $\\sqrt2$ and $-\\sqrt2$ (sum $0$).",
        "**(d)** The average $\\frac{\\frac13+\\frac12}2=\\frac5{12}$.",
      ),
    ],
    "scientific-notation-powers-of-ten-significant-figures": [
      fr(
        "(a) Write $4{,}500{,}000$ and $0.00032$ in scientific notation. (b) Compute $(3\\times10^4)(2\\times10^5)$, $\\frac{6\\times10^8}{2\\times10^3}$ and $(4\\times10^5)(5\\times10^3)$. (c) Compute $3.2\\times10^4+5\\times10^3$. (d) Why is $10^0=1$?",
        "**(a)** $4.5\\times10^6$ and $3.2\\times10^{-4}$.",
        "**(b)** $6\\times10^9$; $3\\times10^5$; $20\\times10^8=2\\times10^9$ after renormalizing.",
        "**(c)** Write $5\\times10^3=0.5\\times10^4$, so the sum is $3.7\\times10^4$.",
        "**(d)** $\\frac{10^3}{10^3}=1$ and by the exponent rule it is also $10^{3-3}=10^0$.",
      ),
      fr(
        "(a) Light travels $3.0\\times10^8$ m/s and the Sun is $1.496\\times10^{11}$ m away. How long does light take to arrive? (b) Which is larger, $3.2\\times10^{-5}$ or $1.1\\times10^{-4}$, and by what factor? (c) How many cities of $7.5\\times10^6$ people make up a world of $8\\times10^9$? (d) Why must exponents be matched before adding?",
        "**(a)** $\\frac{1.496\\times10^{11}}{3.0\\times10^8}\\approx4.99\\times10^2$ s $\\approx8.3$ minutes.",
        "**(b)** $3.2\\times10^{-5}=0.32\\times10^{-4}$, so $1.1\\times10^{-4}$ is larger by a factor $\\frac{1.1}{0.32}\\approx3.4$.",
        "**(c)** $\\frac{8\\times10^9}{7.5\\times10^6}\\approx1.07\\times10^3$, about $1070$ cities.",
        "**(d)** Coefficients can be added only when they count the same unit; $3.2\\times10^4$ and $5\\times10^3$ are in different units until $5\\times10^3$ is rewritten as $0.5\\times10^4$. Exponents add only when numbers are multiplied.",
      ),
    ],
  });
})();
