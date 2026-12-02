// Built-in topics (Statistics, high school, batch 1: describing data): graphs and distributions, percentiles and
// boxplots, standard deviation and z-scores.
(() => {
  const { chart, text, line, circle, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "graphs-and-distributions",
      subject: "Statistics",
      stage: "High school",
      title: "Graphs and Distributions: Bar Charts, Histograms and Shape",
      keywords: ["describing a distribution", "bar chart versus histogram", "histogram bins and shape", "dot plot and stem and leaf plot", "skewed right and skewed left", "bimodal and symmetric distributions", "relative frequency and cumulative frequency", "shape outliers center spread", "choosing histogram bin width", "misleading graphs", "frequency table"],
      intro: [
        "A **distribution** describes the values a variable takes and how often it takes each one. A graph shows a distribution at a glance, which a list of numbers cannot do.",
        "For **categorical** data (such as favorite color or letter grade) we use **bar charts**. For **quantitative** data (such as heights or test scores) we use **dot plots**, **stem-and-leaf plots** and **histograms**.",
        "A good description of a distribution covers four things, remembered as **SOCS**: **S**hape, **O**utliers, **C**enter and **S**pread.",
      ],
      key: [
        "**Bar chart:** one bar per category, with gaps between the bars, because the categories are separate. The bar height is a count or a percent.",
        "**Histogram:** for numbers. Values are grouped into **bins** (intervals) and the bars touch, because the number line is continuous. The bar height is the count of values in that bin.",
        "**Frequency** is a count. **Relative frequency** is the count divided by the total, $\\frac{f}{n}$. **Cumulative frequency** is a running total.",
        "**Shape words:** **symmetric**, **skewed right** (a long tail toward large values), **skewed left** (a long tail toward small values), **unimodal** (one peak), **bimodal** (two peaks) and **uniform** (flat).",
        "In a skewed distribution the mean is pulled toward the tail, so the mean lies on the **tail side** of the median.",
      ],
      theory: [
        "**Choosing bins.** Too few bins hide the shape, and too many make it jagged. A rough guide is **Sturges' rule**, $k\\approx 1+\\log_2 n$ bins for $n$ values. For $n=20$ this gives about $5$ bins.",
        "**Density histograms.** If bins have different widths, the bar **height** must be the relative frequency divided by the bin width, $\\frac{f/n}{w}$, so that the bar **area** equals the relative frequency. Then the total area is $1$.",
        "**Reading the vertical axis.** On an ordinary histogram, the height shows how many values fall in a bin. It does not show the value itself. The value is read on the horizontal axis.",
        "**Honest graphs.** A truncated vertical axis exaggerates differences, pie charts with many slices are hard to compare, and three-dimensional effects distort sizes. Plot the data so that equal differences look equal.",
      ],
      proofs: [
        "**Relative frequencies add to $1$.** If the counts are $f_1,\\dots,f_k$ then $f_1+\\dots+f_k=n$. Dividing by $n$ gives $\\frac{f_1}{n}+\\dots+\\frac{f_k}{n}=1$.",
        "**Area of a density bar.** If a bin has width $w$ and height $\\frac{f/n}{w}$, then its area is height times width, $\\frac{f/n}{w}\\cdot w=\\frac{f}{n}$, which is the relative frequency of that bin.",
        "**Total area is $1$.** The area of all the bars is the sum of the relative frequencies, which is $1$ by the first fact.",
        "**Cumulative relative frequency never decreases.** Each step adds a non-negative relative frequency, so the running total only goes up, and the final value is $1$.",
        "**Why skew pulls the mean but not the median.** For $\\{1,2,3,4,100\\}$ the median is $3$ and the mean is $\\frac{110}{5}=22$. Making the largest value bigger raises the sum, so it raises the mean, but the middle value does not change.",
        "**Where Sturges' rule comes from.** A bell-shaped histogram with $k$ bins looks like a binomial pattern of $k-1$ coin flips, whose counts $\\binom{k-1}{0},\\dots,\\binom{k-1}{k-1}$ add to $2^{k-1}$. Setting $n=2^{k-1}$ gives $k=1+\\log_2 n$.",
      ],
      example: [
        "Quiz scores of $20$ students: $3,4,5,5,6,6,6,7,7,7,7,8,8,8,8,8,9,9,10,10$. Using bins $[3,5)$, $[5,7)$, $[7,9)$, $[9,11)$ the counts are $2,5,9,4$, which add to $20$.",
        "The relative frequencies are $\\frac{2}{20}=.10$, $\\frac{5}{20}=.25$, $\\frac{9}{20}=.45$ and $\\frac{4}{20}=.20$, adding to $1$. The cumulative relative frequencies are $.10,.35,.80,1.00$.",
        "House prices (in thousands): $150,160,170,180,190,200,210,230,260,900$. The median is $\\frac{190+200}{2}=195$ and the mean is $\\frac{2650}{10}=265$. The mean is above the median because of the right tail, so the distribution is skewed right.",
      ],
      mistakes: [
        "Drawing gaps between the bars of a **histogram**, or touching bars on a **bar chart**.",
        "Reading the height of a histogram bar as a **data value** instead of a count.",
        "Using **bins of different widths** with counts for heights, which makes wide bins look too tall.",
        "Describing the **center** of a skewed distribution with the mean alone.",
        "Judging shape from a histogram with only **two or three bins**.",
      ],
      formulas: [
        "relative frequency $=\\frac{f}{n}$",
        "density height $=\\frac{f/n}{w}$, so area $=\\frac{f}{n}$",
        "Sturges: $k\\approx 1+\\log_2 n$",
        "right-skewed: mean $>$ median; left-skewed: mean $<$ median",
      ],
      deep: {
        intro: [
          "**A better bin rule.** The Freedman-Diaconis rule uses a bin width $w=2\\cdot\\text{IQR}\\cdot n^{-1/3}$, which adapts to the spread of the data and to the sample size.",
          "**Comparing groups.** Back-to-back stem plots and histograms drawn on the same axes show how two groups differ in center, spread and shape. Use the same bins for both.",
          "**Skewed data and logs.** Data with a long right tail (incomes, populations) often become more symmetric when plotted on a logarithmic scale.",
        ],
        key: [
          "**Stem-and-leaf plot:** each value is split into a stem (leading digits) and a leaf (last digit), so every data value is still visible.",
          "**Outliers** are values far from the rest. Report them and investigate them rather than deleting them.",
          "**Describe in context:** a good description names the variable and its units, for example \"the distribution of heights, in cm, is roughly symmetric\".",
        ],
        example: [
          "**Freedman-Diaconis.** For $n=1000$ and $\\text{IQR}=10$, the width is $2\\cdot10\\cdot1000^{-1/3}=\\frac{20}{10}=2$.",
          "**Stem plot.** The values $52,57,61,63,68,70$ have stems $5,6,7$ and leaves $5|2,7$, $6|1,3,8$ and $7|0$.",
          "**Log scale.** City populations of $10^3,10^4,10^5,10^6$ are equally spaced on a log axis.",
        ],
        mistakes: [
          "Comparing two histograms drawn with different bins or scales.",
          "Deleting an outlier just because it spoils the picture.",
          "Describing a graph without mentioning units or context.",
        ],
        formulas: [
          "$w=2\\cdot\\text{IQR}\\cdot n^{-1/3}$",
          "number of bins $\\approx\\frac{\\text{range}}{w}$",
          "log scale: equal ratios are equal distances",
        ],
      },
      quiz: [
        mc("Basics", "A bar chart is used for", "categorical data", ["only decimals", "only time data", "only very large data"], "Each bar is a category."),
        mc("Basics", "In a histogram the bars", "touch each other", ["are separated by gaps", "are all the same height", "show the mean"], "The number line is continuous."),
        mc("Key ideas", "A distribution with a long tail toward large values is", "skewed right", ["skewed left", "symmetric", "uniform"], "The tail names the skew."),
        mc("Key ideas", "In a right-skewed distribution the mean is usually", "above the median", ["below the median", "equal to the median", "the mode"], "The tail pulls the mean."),
        mc("Worked examples", "Using bins $[3,5),[5,7),[7,9),[9,11)$, how many of the $20$ quiz scores are in $[7,9)$?", "$9$", ["$4$", "$5$", "$20$"], "Four $7$s and five $8$s make $9$."),
        mc("Worked examples", "The relative frequency of the bin with count $5$ out of $20$ is", "$.25$", ["$.20$", "$5$", "$.50$"], "$\\frac{5}{20}$."),
        mc("Worked examples", "For house prices $150,\\dots,260,900$ (thousands), the mean is $265$ and the median is $195$. The shape is", "skewed right", ["skewed left", "symmetric", "bimodal"], "The mean is above the median.", true),
        mc("Theory and proofs", "Why do the relative frequencies of all bins add to $1$?", "the counts add to $n$ and each is divided by $n$", ["they are probabilities of $\\frac12$", "bars always touch", "the mean is zero"], "$\\frac{f_1+\\dots+f_k}{n}=\\frac{n}{n}=1$."),
        mc("Theory and proofs", "In a density histogram, the bar height is $\\frac{f/n}{w}$ so that", "the bar area equals the relative frequency", ["the bar height equals the mean", "all bars are equal", "the bars do not touch"], "Height times width is $\\frac{f}{n}$."),
        mc("Theory and proofs", "Sturges' rule gives about how many bins for $n=32$?", "$6$", ["$32$", "$2$", "$16$"], "$1+\\log_2 32=1+5$.", true),
        mc("Common mistakes", "A histogram bar's height shows", "how many values are in the bin", ["the value of the data", "the mean", "the maximum"], "The values are on the horizontal axis."),
        mc("Common mistakes", "Which describes the center of skewed data best?", "the median", ["the mean", "the range", "the largest value"], "The mean is pulled toward the tail."),
        mc("Common mistakes", "A histogram with only $2$ bins", "may hide the real shape", ["always shows the shape", "shows outliers clearly", "has no height"], "Too few bins smooth away detail.", true),
        mc("Quick reference", "SOCS stands for shape, outliers, center and", "spread", ["standard", "sample", "scale"], "The four things to describe."),
        mc("Quick reference", "Relative frequency $=$", "$\\frac{f}{n}$", ["$f\\cdot n$", "$\\frac{n}{f}$", "$f-n$"], "Count divided by total."),
      ],
    },
    {
      id: "percentiles-and-boxplots",
      subject: "Statistics",
      stage: "High school",
      title: "Percentiles and Boxplots: The Five-Number Summary",
      keywords: ["five number summary", "box and whisker plot", "quartiles and interquartile range", "percentile rank of a score", "outlier fences 1.5 iqr rule", "comparing groups with boxplots", "median of halves quartile method", "what a percentile means", "reading skew from a boxplot", "boxplot with outliers"],
      intro: [
        "A **percentile** tells you the position of a value in a data set: the $p$th percentile is a value that has about $p\\%$ of the data **below** it. A score at the $80$th percentile is higher than about $80\\%$ of the scores.",
        "The **quartiles** split sorted data into four equal parts. $Q_1$ is the $25$th percentile, the **median** is the $50$th and $Q_3$ is the $75$th.",
        "A **boxplot** (or box-and-whisker plot) draws the **five-number summary**: the minimum, $Q_1$, median, $Q_3$ and maximum. It shows the center, spread and symmetry, and flags outliers.",
      ],
      key: [
        "**Five-number summary:** minimum, $Q_1$, median, $Q_3$, maximum.",
        "**Interquartile range:** $\\text{IQR}=Q_3-Q_1$, the spread of the middle $50\\%$ of the data.",
        "**Outlier fences:** a value is flagged as an outlier if it is below $Q_1-1.5\\,\\text{IQR}$ or above $Q_3+1.5\\,\\text{IQR}$.",
        "**Boxplot parts:** a box from $Q_1$ to $Q_3$, a line at the median, **whiskers** to the smallest and largest values that are not outliers, and dots for outliers.",
        "**Percentile rank** of a score $=\\frac{\\text{number below}+\\frac12(\\text{number equal})}{n}\\times100$.",
      ],
      theory: [
        "**Finding quartiles (median-of-halves method).** Sort the data and find the median. $Q_1$ is the median of the lower half and $Q_3$ is the median of the upper half. If $n$ is odd, leave the overall median out of both halves. Other textbooks and software use slightly different rules, so small differences are normal.",
        "**Why the IQR resists outliers.** The quartiles depend only on the middle of the data, so changing the largest value does not change $Q_1$, $Q_3$ or the IQR. The range and the standard deviation do change.",
        "**Reading a boxplot.** Compare the lengths of the two parts of the box and the whiskers. If the median is closer to $Q_1$ and the upper whisker is longer, the data are skewed right.",
        "**What a boxplot hides.** It cannot show gaps or several peaks. Two very different shapes can give the same boxplot, so look at a histogram as well.",
      ],
      proofs: [
        "**The box holds the middle half.** By the definition of the quartiles, $25\\%$ of values lie below $Q_1$ and $25\\%$ above $Q_3$, so $50\\%$ lie between them.",
        "**Quartiles ignore the extremes.** For $\\{1,2,3,4,5,6,7,8\\}$, $Q_1=2.5$ and $Q_3=6.5$. Replace $8$ by $800$ and both are unchanged, because they are medians of halves that only depend on the order of the middle values.",
        "**The $1.5\\,\\text{IQR}$ rule for normal data.** For a normal distribution, $Q_1=-0.6745\\sigma$ and $Q_3=0.6745\\sigma$ from the mean, so $\\text{IQR}=1.349\\sigma$. The fences are at $\\pm(0.6745+1.5\\times1.349)\\sigma=\\pm2.698\\sigma$, outside of which lies about $0.7\\%$ of the data.",
        "**Percentile rank is between $0$ and $100$.** The count below plus half the ties lies between $0$ and $n$, so dividing by $n$ and multiplying by $100$ gives a value from $0$ to $100$.",
        "**Skew in a boxplot.** In right-skewed data the largest values are spread far out, so the upper whisker is longer than the lower one, while most of the data are packed near the low end, so the median is nearer to $Q_1$ than to $Q_3$.",
        "**Why the fences are not data values.** The fence $Q_3+1.5\\,\\text{IQR}$ is computed from the quartiles, so it may not be an observed value. The whisker stops at the largest actual value that lies within the fence.",
      ],
      example: [
        "Data ($n=12$): $2,3,5,6,7,8,9,10,12,13,15,40$. The median is $\\frac{8+9}{2}=8.5$. The lower half $2,3,5,6,7,8$ has median $5.5=Q_1$. The upper half $9,10,12,13,15,40$ has median $12.5=Q_3$.",
        "So $\\text{IQR}=12.5-5.5=7$. The fences are $5.5-1.5(7)=-5$ and $12.5+10.5=23$. Since $40>23$, the value $40$ is an outlier, and the upper whisker ends at $15$.",
        "A student scores $78$ in a class of $40$ where $30$ scores are below and $2$ equal $78$. The percentile rank is $\\frac{30+\\frac12(2)}{40}\\times100=\\frac{31}{40}\\times100=77.5$.",
      ],
      mistakes: [
        "Thinking that the **percentile** is the **percent correct**. A score of $70\\%$ may be at the $95$th percentile.",
        "Believing that each of the four **sections of a boxplot** has the same length. They hold equal amounts of data, not equal widths.",
        "Drawing the whisker to the **outlier** instead of stopping at the last non-outlier.",
        "Forgetting to **sort the data** before finding quartiles.",
        "Assuming that a **boxplot** shows the shape completely.",
      ],
      formulas: [
        "$\\text{IQR}=Q_3-Q_1$",
        "lower fence $=Q_1-1.5\\,\\text{IQR}$, upper fence $=Q_3+1.5\\,\\text{IQR}$",
        "percentile rank $=\\frac{\\text{below}+\\frac12\\,\\text{equal}}{n}\\times100$",
        "five numbers: min, $Q_1$, median, $Q_3$, max",
      ],
      deep: {
        intro: [
          "**Comparing groups.** Boxplots drawn side by side on one axis compare centers (medians), spreads (IQRs) and shapes. Judge overlap by comparing the boxes.",
          "**Percentiles in the real world.** Growth charts, standardized test reports and income statistics are reported in percentiles, which make positions easy to understand without knowing the scale.",
          "**Different quartile rules.** Spreadsheets and calculators may use interpolation between data points, giving values that differ a little from the median-of-halves method, especially in small data sets.",
        ],
        key: [
          "**Side-by-side boxplots** use a common axis so that groups can be compared directly.",
          "**Percentile versus percentage:** a percentile is a position, and a percentage is a part of a whole.",
          "**Interpolation:** computing a percentile between two data points by proportion.",
        ],
        example: [
          "**Comparing.** Class $A$: $45,58,68,80,95$. Class $B$: $55,64,70,76,90$. Class $B$ has the higher median ($70$ versus $68$) and the smaller IQR ($12$ versus $22$).",
          "**Percentile versus percentage.** A baby at the $90$th percentile for weight weighs more than about $90\\%$ of babies of that age.",
          "**Interpolation.** The $75$th percentile of $\\{10,20,30,40\\}$ using position $0.75(n-1)+1=3.25$ is $30+0.25(40-30)=32.5$.",
        ],
        mistakes: [
          "Comparing boxplots of groups of very different sizes without saying so.",
          "Treating a difference of one percentile point as a big difference near the middle of the distribution.",
          "Mixing quartile rules when comparing results from different tools.",
        ],
        formulas: [
          "interpolated percentile: value $=x_k+\\text{fraction}\\,(x_{k+1}-x_k)$",
          "position for percentile $p$: $\\frac{p}{100}(n-1)+1$ (one common rule)",
          "compare spreads by $\\text{IQR}_A$ versus $\\text{IQR}_B$",
        ],
      },
      quiz: [
        mc("Basics", "The $50$th percentile is the", "median", ["mean", "mode", "range"], "Half the data lie below it."),
        mc("Basics", "The IQR equals", "$Q_3-Q_1$", ["$Q_3+Q_1$", "max $-$ min", "median $-$ min"], "The spread of the middle half."),
        mc("Key ideas", "A value is flagged as an outlier if it is more than how far beyond a quartile?", "$1.5\\,\\text{IQR}$", ["$1\\,\\text{IQR}$", "$3\\,\\text{IQR}$", "$2$ units"], "The usual fence rule."),
        mc("Key ideas", "The box of a boxplot contains about what share of the data?", "$50\\%$", ["$25\\%$", "$75\\%$", "$100\\%$"], "From $Q_1$ to $Q_3$."),
        mc("Worked examples", "For $2,3,5,6,7,8,9,10,12,13,15,40$ the median is", "$8.5$", ["$8$", "$9$", "$10$"], "$\\frac{8+9}{2}$."),
        mc("Worked examples", "For the same data $Q_1=5.5$ and $Q_3=12.5$, so the upper fence is", "$23$", ["$12.5$", "$40$", "$19.5$"], "$12.5+1.5(7)$."),
        mc("Worked examples", "In that data set, the value $40$ is", "an outlier", ["the median", "within the whisker", "the lower quartile"], "It exceeds the upper fence.", true),
        mc("Theory and proofs", "Why does the IQR not change if the maximum is made much larger?", "the quartiles depend only on the middle of the sorted data", ["the maximum is always an outlier", "the IQR uses the mean", "the median changes to match"], "Only the order of the middle values matters."),
        mc("Theory and proofs", "For normal data, the $1.5\\,\\text{IQR}$ rule flags about what share of values as outliers?", "$0.7\\%$", ["$5\\%$", "$25\\%$", "$0\\%$"], "The fences are at about $\\pm2.7\\sigma$."),
        mc("Theory and proofs", "In right-skewed data the upper whisker is usually", "longer than the lower whisker", ["shorter than the lower whisker", "missing", "equal to the box"], "The large values are spread out.", true),
        mc("Common mistakes", "A score at the $95$th percentile means", "the score is higher than about $95\\%$ of scores", ["$95\\%$ correct", "$5$ points above average", "the highest score"], "A percentile is a position."),
        mc("Common mistakes", "The four sections of a boxplot (whisker, half box, half box, whisker) contain", "about equal amounts of data, not equal lengths", ["equal lengths", "no data", "only outliers"], "Each holds about $25\\%$."),
        mc("Common mistakes", "A boxplot alone cannot show", "gaps or several peaks in the data", ["the median", "the IQR", "the outliers"], "A histogram can.", true),
        mc("Quick reference", "The five-number summary is min, $Q_1$, median, $Q_3$ and", "max", ["mean", "mode", "IQR"], "The five values drawn in a boxplot."),
        mc("Quick reference", "The lower outlier fence is", "$Q_1-1.5\\,\\text{IQR}$", ["$Q_1+1.5\\,\\text{IQR}$", "$\\text{median}-1.5$", "$Q_1-\\text{IQR}$"], "Subtract from $Q_1$."),
      ],
    },
    {
      id: "standard-deviation-and-z-scores",
      subject: "Statistics",
      stage: "High school",
      title: "Standard Deviation and z-Scores: Measuring Spread and Position",
      keywords: ["calculating standard deviation step by step", "sample versus population standard deviation", "comparing scores with standard scores", "standardized scores across different tests", "chebyshev inequality", "normal table areas", "variance as average squared deviation", "effect of shifting and scaling on spread", "iq and sat scale scores", "deviations from the mean sum to zero"],
      intro: [
        "The **standard deviation** measures how far data typically lie from their mean. A small standard deviation means the data are packed close to the mean, and a large one means they are spread out.",
        "A **z-score** says how many standard deviations a value is above or below the mean. It lets us compare values from different data sets that use different units or scales.",
        "Together they describe both the **spread** of a distribution and the **position** of a single value within it.",
      ],
      key: [
        "**Deviation:** $x-\\bar x$, how far a value is from the mean. The deviations always add to zero.",
        "**Variance:** the average of the squared deviations. **Standard deviation** is its square root. For a sample, $s=\\sqrt{\\frac{\\sum(x-\\bar x)^2}{n-1}}$.",
        "**z-score:** $z=\\frac{x-\\mu}{\\sigma}$ (or $\\frac{x-\\bar x}{s}$ for a sample). Positive means above the mean, negative means below.",
        "**Empirical rule** for bell-shaped data: about $68\\%$, $95\\%$ and $99.7\\%$ of values lie within $1$, $2$ and $3$ standard deviations of the mean.",
        "**Chebyshev's inequality** holds for any data: at least $1-\\frac{1}{k^2}$ of the values lie within $k$ standard deviations of the mean.",
      ],
      theory: [
        "**Why we square the deviations.** The plain deviations add to zero, because the positive and negative ones cancel. Squaring makes them all positive so they can be averaged, and it gives extra weight to values that are far from the mean.",
        "**Sample versus population.** For a whole population, divide by $N$. For a sample, divide by $n-1$, because the sample mean is closer to the sample values than the true mean is, so dividing by $n$ would make the variance too small on average.",
        "**Units.** The variance is in squared units (for example square centimeters), so we take the square root to get the standard deviation back in the original units.",
        "**Comparing with z-scores.** A z-score removes the units and the scale: it measures a value in standard deviations from its own group's mean, so scores from different tests can be compared fairly.",
      ],
      proofs: [
        "**Deviations sum to zero.** $\\sum(x_i-\\bar x)=\\sum x_i-n\\bar x=n\\bar x-n\\bar x=0$.",
        "**Adding a constant.** If every value has $b$ added, the mean increases by $b$ and every deviation $x_i-\\bar x$ is unchanged, so the standard deviation is unchanged.",
        "**Multiplying by a constant.** If every value is multiplied by $a$, the mean is multiplied by $a$ and each deviation by $a$, so the variance is multiplied by $a^2$ and the standard deviation by $|a|$.",
        "**z-scores have mean $0$ and standard deviation $1$.** Subtracting $\\mu$ makes the mean $0$. Dividing by $\\sigma$ divides the standard deviation by $\\sigma$, giving $1$.",
        "**Chebyshev's inequality.** Let $S$ be the values with $|x-\\mu|\\geq k\\sigma$. Each contributes at least $k^2\\sigma^2$ to $\\sum(x-\\mu)^2=N\\sigma^2$, so $|S|k^2\\sigma^2\\leq N\\sigma^2$. Hence the fraction in $S$ is at most $\\frac{1}{k^2}$, and at least $1-\\frac{1}{k^2}$ lie within $k$ standard deviations.",
        "**Computational shortcut.** $\\sum(x_i-\\bar x)^2=\\sum x_i^2-n\\bar x^2$, found by expanding the square and using $\\sum x_i=n\\bar x$.",
      ],
      example: [
        "Data: $4,8,6,5,3,7$. The mean is $\\frac{33}{6}=5.5$. The deviations are $-1.5,\\,2.5,\\,0.5,\\,-0.5,\\,-2.5,\\,1.5$, which add to $0$.",
        "The squared deviations are $2.25,6.25,0.25,0.25,6.25,2.25$, which add to $17.5$. The sample variance is $\\frac{17.5}{5}=3.5$ and $s=\\sqrt{3.5}\\approx1.87$. The population version is $\\frac{17.5}{6}\\approx2.92$ and $\\sigma\\approx1.71$.",
        "A student scores $82$ in math (class mean $70$, standard deviation $12$) and $74$ in English (class mean $62$, standard deviation $6$). The z-scores are $\\frac{82-70}{12}=1.0$ and $\\frac{74-62}{6}=2.0$, so the English score is stronger relative to the class.",
      ],
      mistakes: [
        "Dividing by $n$ for a **sample** when the formula needs $n-1$.",
        "Forgetting to take the **square root**, which leaves the variance in squared units.",
        "Treating a **z-score** as a probability or percent. It is a number of standard deviations.",
        "Applying the **empirical rule** to data that are not bell-shaped. Use Chebyshev's inequality instead.",
        "Comparing **raw scores** from tests with different means and spreads.",
      ],
      formulas: [
        "$s=\\sqrt{\\frac{\\sum(x-\\bar x)^2}{n-1}}$, $\\sigma=\\sqrt{\\frac{\\sum(x-\\mu)^2}{N}}$",
        "$z=\\frac{x-\\mu}{\\sigma}$, so $x=\\mu+z\\sigma$",
        "Chebyshev: at least $1-\\frac1{k^2}$ within $k$ standard deviations",
        "$a x+b$ has standard deviation $|a|\\,\\sigma$",
      ],
      deep: {
        intro: [
          "**Converting z to a percentile.** For bell-shaped data a normal table gives the share below a z-score: $z=1$ is about the $84$th percentile, $z=1.5$ about the $93$rd and $z=2$ about the $98$th.",
          "**Scale scores.** Many tests rescale scores to a convenient mean and standard deviation. IQ scores use mean $100$ and standard deviation $15$, so a score of $130$ has $z=2$.",
          "**Unusual values.** A z-score beyond about $\\pm2$ is unusual, and beyond $\\pm3$ is very unusual for bell-shaped data.",
        ],
        key: [
          "**Percentile from z** needs the normal table, and only works for bell-shaped data.",
          "**Back-conversion:** $x=\\mu+z\\sigma$ turns a z-score into a raw score.",
          "**Standardizing** makes different variables comparable, which is also used in regression and machine learning.",
        ],
        example: [
          "**IQ.** A score of $130$ with mean $100$ and standard deviation $15$ has $z=\\frac{30}{15}=2$, about the $98$th percentile.",
          "**Back-conversion.** A z-score of $-1.2$ on a test with mean $70$ and standard deviation $10$ is $70-12=58$.",
          "**Chebyshev.** For $k=2$, at least $1-\\frac14=75\\%$ of any data set is within $2$ standard deviations. For $k=3$ at least $\\frac89\\approx88.9\\%$.",
        ],
        mistakes: [
          "Using a normal table for data that is strongly skewed.",
          "Treating the $98$th percentile and $z=2$ as equal for non-normal data.",
          "Forgetting that a z-score depends on the group used for the mean and standard deviation.",
        ],
        formulas: [
          "$x=\\mu+z\\sigma$",
          "$z=1\\to$ about $84\\%$ below; $z=2\\to$ about $97.7\\%$ below",
          "Chebyshev: $P(|X-\\mu|\\geq k\\sigma)\\leq\\frac{1}{k^2}$",
        ],
      },
      quiz: [
        mc("Basics", "A small standard deviation means the data are", "close to the mean", ["far from the mean", "all equal to zero", "skewed"], "Little spread."),
        mc("Basics", "A z-score of $-2$ means a value is", "two standard deviations below the mean", ["two units below the mean", "two percent below the mean", "negative probability"], "Measured in standard deviations."),
        mc("Key ideas", "For a sample, the variance divides by", "$n-1$", ["$n$", "$n+1$", "$2n$"], "To correct the bias."),
        mc("Key ideas", "For any data, at least what share lies within $2$ standard deviations (Chebyshev)?", "$75\\%$", ["$95\\%$", "$68\\%$", "$50\\%$"], "$1-\\frac14$."),
        mc("Worked examples", "For $4,8,6,5,3,7$ the mean is", "$5.5$", ["$5$", "$6$", "$33$"], "$\\frac{33}{6}$."),
        mc("Worked examples", "The sample standard deviation of $4,8,6,5,3,7$ is about", "$1.87$", ["$3.5$", "$2.92$", "$17.5$"], "$\\sqrt{\\frac{17.5}{5}}$."),
        mc("Worked examples", "Math $82$ (mean $70$, sd $12$) and English $74$ (mean $62$, sd $6$): which is relatively stronger?", "English, with $z=2.0$ versus $1.0$", ["math, with $z=1.0$", "they are equal", "cannot be compared"], "Compare z-scores.", true),
        mc("Theory and proofs", "Why do deviations from the mean always add to zero?", "$\\sum x_i-n\\bar x=0$", ["because the mean is zero", "because data are symmetric", "because we square them"], "The mean balances the data."),
        mc("Theory and proofs", "If every value is multiplied by $3$, the standard deviation is", "multiplied by $3$", ["unchanged", "multiplied by $9$", "increased by $3$"], "Spread scales with the data."),
        mc("Theory and proofs", "If $5$ is added to every value, the standard deviation is", "unchanged", ["increased by $5$", "multiplied by $5$", "zero"], "Deviations from the mean do not change.", true),
        mc("Common mistakes", "A z-score is", "a number of standard deviations, not a probability", ["a probability", "a percent correct", "the mean"], "Convert it with a table for a probability."),
        mc("Common mistakes", "The variance is measured in", "squared units", ["the same units as the data", "percent", "no units"], "Take the square root for the standard deviation."),
        mc("Common mistakes", "For strongly skewed data, the $68$-$95$-$99.7$ rule", "should not be used; Chebyshev's inequality still holds", ["always holds", "gives exact counts", "is the only rule"], "It assumes a bell shape.", true),
        mc("Quick reference", "$z=$", "$\\frac{x-\\mu}{\\sigma}$", ["$\\frac{\\mu-x}{x}$", "$x\\sigma$", "$\\frac{x}{\\mu}$"], "Value minus mean, over standard deviation."),
        mc("Quick reference", "An IQ of $130$ (mean $100$, sd $15$) has $z=$", "$2$", ["$30$", "$0.5$", "$15$"], "$\\frac{30}{15}$."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const shapes = (() => {
    const panels = [["Symmetric", [1, 3, 6, 8, 6, 3, 1], "fg-fill-a", "mean = median"], ["Skewed right", [8, 7, 5, 3, 2, 1, 1], "fg-fill-b", "mean above median"], ["Bimodal", [3, 6, 3, 1, 3, 6, 3], "fg-fill-c", "two peaks"]];
    let inner = text(280, 16, "Three common shapes of a distribution", label("fg-ta", "middle", 14));
    panels.forEach(([name, h, cls, note], p) => {
      const x0 = 14 + p * 184;
      h.forEach((v, i) => { inner += rect(x0 + i * 24, 140 - v * 11, 24, v * 11, cls, 0); });
      inner += line(x0, 140, x0 + 168, 140, "fg-ink") + text(x0 + 84, 160, name, label("fg-t", "middle", 12)) + text(x0 + 84, 178, note, label("fg-tm", "middle", 10));
    });
    return FG.svg(inner, "Three small histograms: a symmetric bell shape, a right skewed shape with a long tail to the right, and a bimodal shape with two peaks", { w: 560, h: 190 });
  })();
  const scores = (() => {
    const c = chart({ x: [3, 11], y: [0, 10.5], pad: { l: 52, r: 16, t: 28, b: 62 } });
    const bars = [[3, 2, "[3, 5)", ".10"], [5, 5, "[5, 7)", ".25"], [7, 9, "[7, 9)", ".45"], [9, 4, "[9, 11)", ".20"]];
    return c.wrap(c.axes({ xlabel: "quiz score", ylabel: "number of students", origin: false, xticks: [[3], [5], [7], [9], [11]], yticks: [[2], [4], [6], [8]] }) +
      bars.map(([x, v, bin, rf]) => c.rect(x, 0, x + 2, v, "fg-fill-a") + c.text(x + 1, v + 0.5, String(v), label("fg-t", "middle", 13))).join("") +
      c.text(4, 9.6, "relative frequencies:", label("fg-tm", "start", 10)) + c.text(4, 8.8, ".10  .25  .45  .20  (sum 1)", label("fg-tb", "start", 10)),
      "A histogram of twenty quiz scores in four bins of width two: counts two, five, nine and four, with relative frequencies point one, point two five, point four five and point two");
  })();
  FIGURES["graphs-and-distributions"] = [
    { section: "Key ideas", caption: "Describe the shape: symmetric, skewed or with more than one peak.", svg: shapes },
    { section: "Worked examples", caption: "Twenty quiz scores grouped into four bins of width 2; the bars add to 20 students.", svg: scores },
  ];

  const boxAnnot = (() => {
    const x = (v) => 40 + v * 11;
    const y = 90;
    let inner = text(280, 16, "A boxplot of 2, 3, 5, 6, 7, 8, 9, 10, 12, 13, 15, 40", label("fg-ta", "middle", 13)) + line(x(0), 150, x(42), 150, "fg-ink");
    [0, 10, 20, 30, 40].forEach((v) => { inner += line(x(v), 146, x(v), 154, "fg-ink") + text(x(v), 168, String(v), label("fg-tm", "middle", 10)); });
    inner += line(x(2), y, x(5.5), y, "fg-a") + line(x(12.5), y, x(15), y, "fg-a") + line(x(2), y - 10, x(2), y + 10, "fg-a") + line(x(15), y - 10, x(15), y + 10, "fg-a") +
      rect(x(5.5), y - 22, x(12.5) - x(5.5), 44, "fg-fill-a", 2) + line(x(8.5), y - 22, x(8.5), y + 22, "fg-b") + circle(x(40), y, 5, "fg-fill-b") +
      line(x(23), 56, x(23), 140, "fg-grid", true) + text(x(23), 50, "upper fence 23", label("fg-tm", "middle", 10)) +
      text(x(2), y - 30, "min 2", label("fg-t", "middle", 10)) + text(x(5.5), y + 40, "Q1 5.5", label("fg-t", "middle", 10)) + text(x(8.5), y - 30, "median 8.5", label("fg-tb", "middle", 10)) + text(x(12.5), y + 40, "Q3 12.5", label("fg-t", "middle", 10)) + text(x(15) + 8, y - 30, "max (non-outlier) 15", label("fg-t", "start", 10)) + text(x(40), y - 18, "outlier 40", label("fg-tb", "middle", 10));
    return FG.svg(inner, "A boxplot with a box from five and a half to twelve and a half, a median line at eight and a half, whiskers to two and fifteen, a dashed upper fence at twenty three and an outlier dot at forty", { w: 560, h: 184 });
  })();
  const twoBoxes = (() => {
    const x = (v) => 60 + (v - 40) * 7;
    const draw = (name, s, y, cls) => {
      const [mn, q1, md, q3, mx] = s;
      return text(20, y + 4, name, label("fg-t", "start", 12)) + line(x(mn), y, x(q1), y, "fg-a") + line(x(q3), y, x(mx), y, "fg-a") + line(x(mn), y - 8, x(mn), y + 8, "fg-a") + line(x(mx), y - 8, x(mx), y + 8, "fg-a") +
        rect(x(q1), y - 18, x(q3) - x(q1), 36, cls, 2) + line(x(md), y - 18, x(md), y + 18, "fg-b") + text(x(md), y + 34, "median " + md, label("fg-tm", "middle", 10));
    };
    let inner = text(280, 16, "Comparing two classes", label("fg-ta", "middle", 14)) + line(x(40), 150, x(100), 150, "fg-ink");
    [40, 50, 60, 70, 80, 90, 100].forEach((v) => { inner += line(x(v), 146, x(v), 154, "fg-ink") + text(x(v), 168, String(v), label("fg-tm", "middle", 10)); });
    inner += draw("A", [45, 58, 68, 80, 95], 50, "fg-fill-a") + draw("B", [55, 64, 70, 76, 90], 112, "fg-fill-b") +
      text(500, 50, "IQR 22", label("fg-ta", "end", 11)) + text(500, 112, "IQR 12", label("fg-tb", "end", 11));
    return FG.svg(inner, "Two boxplots on the same axis: class A with five number summary forty five, fifty eight, sixty eight, eighty and ninety five, and class B with fifty five, sixty four, seventy, seventy six and ninety, showing that B has the higher median and the smaller spread", { w: 560, h: 184 });
  })();
  FIGURES["percentiles-and-boxplots"] = [
    { section: "Key ideas", caption: "The five-number summary, the outlier fence and an outlier.", svg: boxAnnot },
    { section: "Worked examples", caption: "Side-by-side boxplots: class B has the higher median and the smaller spread.", svg: twoBoxes },
  ];

  const empirical = (() => {
    const c = chart({ x: [-4, 4], y: [0, 0.45], pad: { l: 20, r: 16, t: 28, b: 44 } });
    const pdf = (x) => Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI);
    return c.wrap(c.axes({ xlabel: "z-score (standard deviations from the mean)", origin: false, xticks: [[-3], [-2], [-1], [0], [1], [2], [3]], yticks: [] }) +
      c.curve(pdf, "fg-a", { from: -4, to: 4 }) +
      [-3, -2, -1, 1, 2, 3].map((z) => c.line(z, 0, z, pdf(z), "fg-grid", true)).join("") +
      c.line(-1, 0.12, 1, 0.12, "fg-b") + c.line(-2, 0.065, 2, 0.065, "fg-c") + c.line(-3, 0.02, 3, 0.02, "fg-d") +
      c.text(0, 0.135, "about 68% within 1", label("fg-tb", "middle", 11)) + c.text(0, 0.078, "about 95% within 2", label("fg-tc", "middle", 11)) + c.text(0, 0.033, "about 99.7% within 3", label("fg-tm", "middle", 11)),
      "A bell curve with brackets showing that about sixty eight percent of values lie within one standard deviation of the mean, ninety five percent within two and ninety nine point seven percent within three");
  })();
  const deviations = (() => {
    const x = (v) => 60 + v * 44;
    const vals = [4, 8, 6, 5, 3, 7];
    let inner = text(280, 16, "Deviations from the mean (mean = 5.5)", label("fg-ta", "middle", 14)) + line(x(0), 190, x(10), 190, "fg-ink");
    [0, 2, 4, 6, 8, 10].forEach((v) => { inner += line(x(v), 186, x(v), 194, "fg-ink") + text(x(v), 208, String(v), label("fg-tm", "middle", 10)); });
    inner += line(x(5.5), 34, x(5.5), 190, "fg-b", true) + text(x(5.5), 28, "mean 5.5", label("fg-tb", "middle", 11));
    vals.forEach((v, i) => {
      const y = 52 + i * 24;
      inner += line(x(5.5), y, x(v), y, v > 5.5 ? "fg-a" : "fg-c") + circle(x(v), y, 6, v > 5.5 ? "fg-fill-a" : "fg-fill-c") + text(x(v) + (v > 5.5 ? 14 : -14), y + 4, (v - 5.5 > 0 ? "+" : "") + (v - 5.5).toFixed(1), label("fg-t", v > 5.5 ? "start" : "end", 11)) + text(500, y + 4, "x = " + v, label("fg-tm", "start", 10));
    });
    inner += text(280, 228, "deviations add to 0; squares add to 17.5; s = sqrt(17.5 / 5) = 1.87", label("fg-t", "middle", 11));
    return FG.svg(inner, "Six data points shown as dots with lines to the mean of five and a half, labeled with their deviations of minus one point five, plus two point five, plus point five, minus point five, minus two point five and plus one point five", { w: 580, h: 238 });
  })();
  FIGURES["standard-deviation-and-z-scores"] = [
    { section: "Key ideas", caption: "The empirical rule: how much of a bell-shaped distribution lies within 1, 2 and 3 standard deviations.", svg: empirical },
    { section: "Worked examples", caption: "Each value's distance from the mean; the signed distances add to zero.", svg: deviations },
  ];
})();
