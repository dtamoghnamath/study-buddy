// Built-in topics (Statistics, high school, batch 3: association): scatterplots and correlation, least-squares
// lines, correlation versus causation.
(() => {
  const { chart, text, line, arrow, circle, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "scatterplots-and-correlation",
      subject: "Statistics",
      stage: "High school",
      title: "Scatterplots and Correlation: Describing the Association Between Two Variables",
      keywords: ["describing a scatterplot form direction strength", "explanatory and response variables", "pearson r and its properties", "outliers and influential points", "anscombe's quartet", "r measures only linear association", "computing r from z-scores", "positive and negative association", "units do not change r", "correlation of nonlinear data"],
      intro: [
        "A **scatterplot** shows two quantitative variables measured on the same individuals, one point per individual. The **explanatory variable** goes on the horizontal axis and the **response variable** on the vertical axis.",
        "To describe a scatterplot, state its **direction** (positive or negative), **form** (linear or curved), **strength** (how closely the points follow the pattern) and any **outliers**.",
        "The **correlation** $r$ is a number from $-1$ to $1$ that measures the **direction and strength of a linear association**. It does not describe curved patterns, and it says nothing about cause.",
      ],
      key: [
        "**Positive association:** larger values of $x$ go with larger values of $y$ ($r>0$). **Negative:** larger $x$ goes with smaller $y$ ($r<0$).",
        "**Correlation:** $r=\\frac{1}{n-1}\\sum\\left(\\frac{x_i-\\bar x}{s_x}\\right)\\left(\\frac{y_i-\\bar y}{s_y}\\right)$, the average product of the $z$-scores.",
        "**Properties of $r$:** $-1\\leq r\\leq1$; it has **no units**; it is the same if $x$ and $y$ are swapped; it is unchanged by adding a constant or multiplying by a positive constant.",
        "**Strength:** $|r|$ near $1$ means a strong linear pattern and $|r|$ near $0$ means no linear pattern. $r=\\pm1$ only when all points lie exactly on a line.",
        "**Outliers** can change $r$ a great deal, so always look at the scatterplot, not only the number.",
      ],
      theory: [
        "**Why the product of z-scores.** If a point is above average in both variables, or below in both, its z-scores have the same sign and the product is positive. If it is above in one and below in the other, the product is negative. Averaging these products gives a positive $r$ for positive association and a negative $r$ for negative association.",
        "**Linear only.** A strong curved pattern can have $r$ near $0$. For example, points on a symmetric U-shape have $r=0$, even though $y$ is completely determined by $x$.",
        "**Units do not matter.** Because $r$ is built from z-scores, changing the units (inches to centimeters, degrees F to C) does not change it.",
        "**Always plot first.** Very different scatterplots can have the same $r$. Anscombe's quartet is four small data sets with the same means, standard deviations and $r\\approx0.816$, but one is linear, one is curved, one has an outlier, and one is vertical except for a single point.",
      ],
      proofs: [
        "**$r$ is unaffected by changes of units.** If $x'=ax+b$ with $a>0$, then $\\bar x'=a\\bar x+b$ and $s_{x'}=as_x$, so $\\frac{x'_i-\\bar x'}{s_{x'}}=\\frac{a(x_i-\\bar x)}{as_x}$, which is the same z-score. A negative $a$ flips the sign of every z-score, so it flips the sign of $r$.",
        "**$|r|\\leq1$.** The z-scores satisfy $\\sum z_x^2=n-1$ and $\\sum z_y^2=n-1$. Since $\\sum(z_x\\pm z_y)^2\\geq0$, we have $2(n-1)\\pm2\\sum z_xz_y\\geq0$, so $\\left|\\sum z_xz_y\\right|\\leq n-1$ and $|r|\\leq1$.",
        "**$r=\\pm1$ means a perfect line.** Equality needs $\\sum(z_x\\mp z_y)^2=0$, which forces $z_y=\\pm z_x$ for every point, so every point lies on one line.",
        "**$r$ is symmetric.** The formula uses the product $z_xz_y$, which is the same if the roles of $x$ and $y$ are swapped, so the correlation of $y$ with $x$ equals that of $x$ with $y$.",
        "**An equivalent formula.** $r=\\frac{\\sum(x_i-\\bar x)(y_i-\\bar y)}{\\sqrt{\\sum(x_i-\\bar x)^2\\sum(y_i-\\bar y)^2}}$, found by substituting $s_x=\\sqrt{\\frac{\\sum(x_i-\\bar x)^2}{n-1}}$ and cancelling the factors of $n-1$.",
        "**One outlier can change $r$ a lot.** Adding a far-away point that lies against the trend adds a large negative product to the sum, which can turn a positive $r$ into a negative one (see the example below).",
      ],
      example: [
        "Data: $x=1,2,3,4,5$ and $y=2,4,5,4,5$. The means are $\\bar x=3$ and $\\bar y=4$. The products of deviations are $(-2)(-2),(-1)(0),(0)(1),(1)(0),(2)(1)=4,0,0,0,2$, which sum to $6$.",
        "Also $\\sum(x-\\bar x)^2=4+1+0+1+4=10$ and $\\sum(y-\\bar y)^2=4+0+1+0+1=6$. So $r=\\frac{6}{\\sqrt{10\\cdot6}}=\\frac{6}{7.746}\\approx0.775$, a fairly strong positive linear association.",
        "Add a sixth point $(10,0)$ that goes against the trend. Now $\\bar x\\approx4.17$, $\\bar y\\approx3.33$, the sum of products is about $-17.3$, $\\sum(x-\\bar x)^2\\approx50.8$ and $\\sum(y-\\bar y)^2\\approx19.3$, giving $r\\approx\\frac{-17.3}{\\sqrt{50.8\\cdot19.3}}\\approx-0.55$. One point turns $+0.77$ into $-0.55$.",
        "The U-shaped data $(1,8),(2,4.5),(3,2),(4,0.5),(5,0),(6,0.5),(7,2),(8,4.5),(9,8)$ have $r=0$, because the left half has a negative trend and the right half a matching positive trend, but $y$ is a perfect function of $x$.",
      ],
      mistakes: [
        "Using $r$ for a **curved** pattern. It only measures linear association.",
        "Calculating $r$ **without looking** at the scatterplot first.",
        "Thinking that $r=0.8$ means **$80\\%$** of the points follow the line.",
        "Believing that a **high correlation** shows that $x$ causes $y$.",
        "Changing the **units** and expecting $r$ to change.",
      ],
      formulas: [
        "$r=\\frac{1}{n-1}\\sum z_xz_y$",
        "$r=\\frac{\\sum(x-\\bar x)(y-\\bar y)}{\\sqrt{\\sum(x-\\bar x)^2\\sum(y-\\bar y)^2}}$",
        "$-1\\leq r\\leq1$; $r$ has no units",
        "$r(ax+b,\\,cy+d)=\\text{sign}(ac)\\,r(x,y)$",
      ],
      deep: {
        intro: [
          "**Influential points.** A point that is far from the others in the $x$ direction can pull a line toward itself, and removing it can change the pattern a lot. These are called influential points, and are not always outliers in $y$.",
          "**Restricted range.** If only a narrow range of $x$ values is studied, $r$ tends to be smaller than it would be over the full range. For example, the correlation between height and basketball skill is weaker among professional players than among the general public.",
          "**Averages and correlation.** Correlations based on group averages tend to be much higher than correlations based on individuals, because averages smooth out the individual variation.",
        ],
        key: [
          "**Influential point:** a point whose removal would change the pattern noticeably.",
          "**Restricted range:** studying only part of the range of a variable, which weakens $r$.",
          "**Group averages:** correlations computed on averages exaggerate the strength of individual-level relationships.",
        ],
        example: [
          "**Influential.** A single far-right point with a low $y$ value can pull the pattern from upward to flat.",
          "**Restricted range.** Among college students admitted with high test scores, the correlation between test scores and grades is weaker than for all applicants.",
          "**Averages.** The correlation between average income and average education across cities is higher than between individuals' incomes and education.",
        ],
        mistakes: [
          "Dropping an outlier just because it lowers $r$.",
          "Using a restricted sample and generalizing the weak correlation to everyone.",
          "Applying a correlation based on group averages to individuals.",
        ],
        formulas: [
          "restricted range $\\Rightarrow$ smaller $|r|$",
          "group means have smaller spread, so their $|r|$ is larger",
          "influential points: leverage is large when $x$ is far from $\\bar x$",
        ],
      },
      quiz: [
        mc("Basics", "In a scatterplot, the explanatory variable goes on the", "horizontal axis", ["vertical axis", "diagonal", "title"], "The response is on the vertical axis."),
        mc("Basics", "A correlation of $r=-0.9$ describes", "a strong negative linear association", ["a weak positive association", "no association", "a curved pattern"], "$|r|$ near $1$ is strong."),
        mc("Key ideas", "The correlation $r$ always lies between", "$-1$ and $1$", ["$0$ and $100$", "$-100$ and $100$", "$0$ and $1$ only"], "It is a standardized measure."),
        mc("Key ideas", "If $x$ is measured in inches instead of centimeters, $r$", "stays the same", ["doubles", "becomes negative", "becomes $0$"], "It has no units."),
        mc("Worked examples", "For $x=1,\\dots,5$ and $y=2,4,5,4,5$, the correlation is about", "$0.775$", ["$0.6$", "$-0.775$", "$1$"], "$\\frac{6}{\\sqrt{60}}$."),
        mc("Worked examples", "Adding the point $(10,0)$ against the trend changes $r$ from $0.77$ to about", "$-0.55$", ["$0.9$", "$0.77$", "$0$"], "A single outlier can reverse the sign."),
        mc("Worked examples", "The U-shaped data with $y$ a perfect function of $x$ have $r=$", "$0$", ["$1$", "$-1$", "$0.5$"], "The correlation measures only linear association.", true),
        mc("Theory and proofs", "Why is $|r|\\leq1$?", "because $\\sum(z_x\\pm z_y)^2\\geq0$ and $\\sum z^2=n-1$", ["because $r$ is a percent", "because the mean is zero", "because $n$ is large"], "It follows from the squares being non-negative."),
        mc("Theory and proofs", "If every $x$ is replaced by $2x+3$, $r$ is", "unchanged", ["doubled", "increased by $3$", "negated"], "The z-scores are unchanged."),
        mc("Theory and proofs", "Replacing $x$ by $-x$ makes $r$", "change sign", ["stay the same", "become $0$", "double"], "Every z-score of $x$ changes sign.", true),
        mc("Common mistakes", "A strong curved relationship can have", "$r$ near $0$", ["$r=1$", "$r=-1$", "no pattern at all"], "Correlation is for linear patterns."),
        mc("Common mistakes", "$r=0.8$ means", "a fairly strong positive linear association, not that $80\\%$ of points are on a line", ["$80\\%$ of points lie on the line", "$80\\%$ of $x$ causes $y$", "the slope is $0.8$"], "It is a measure of strength, not a proportion of points."),
        mc("Common mistakes", "Which should you do before trusting $r$?", "look at the scatterplot", ["round it to an integer", "ignore outliers", "square it"], "Different plots can share the same $r$.", true),
        mc("Quick reference", "$r=$", "$\\frac{1}{n-1}\\sum z_xz_y$", ["$\\sum z_x+z_y$", "$\\frac{z_x}{z_y}$", "$n\\sum z$"], "Average product of z-scores."),
        mc("Quick reference", "A scatterplot with $r$ near $0$ and a clear curve shows", "a nonlinear association", ["no association", "a perfect line", "causation"], "Look at the form."),
      ],
    },
    {
      id: "least-squares-lines",
      subject: "Statistics",
      stage: "High school",
      title: "Least-Squares Lines: Prediction, Residuals and the Meaning of r²",
      keywords: ["fitting a line to scatterplot data", "predicted value and residual", "slope and intercept interpretation in context", "extrapolation danger", "residual plot patterns", "variation explained by the line", "the line passes through the means", "slope equals r times sy over sx", "regression toward the mean in prediction", "sum of squared errors", "predicting y from x"],
      intro: [
        "When a scatterplot shows a linear pattern, we can summarize it with a **least-squares line** $\\hat y=a+bx$ and use it to **predict** the response for a given value of the explanatory variable. The $\\hat y$ (\"y-hat\") is a prediction, not an observed value.",
        "A **residual** is the difference between an observed value and its prediction, $y-\\hat y$. The least-squares line is the one that makes the **sum of the squared residuals** as small as possible.",
        "The **slope** says how much $\\hat y$ changes for each one-unit increase in $x$, and the **intercept** says what is predicted when $x=0$. The number $r^2$ says how much of the variation in $y$ is accounted for by the line.",
      ],
      key: [
        "**Least-squares line:** $\\hat y=a+bx$ with slope $b=r\\,\\frac{s_y}{s_x}$ and intercept $a=\\bar y-b\\bar x$.",
        "**The line passes through $(\\bar x,\\bar y)$.** Residuals add to zero.",
        "**Residual:** $e=y-\\hat y$. Positive means the point is above the line, negative below.",
        "**Coefficient of determination:** $r^2=1-\\frac{\\text{SSE}}{\\text{SST}}$, the fraction of the variation in $y$ explained by the line, where $\\text{SSE}=\\sum(y-\\hat y)^2$ and $\\text{SST}=\\sum(y-\\bar y)^2$.",
        "**Extrapolation:** predicting for $x$ values outside the range of the data is risky, because the pattern may not continue.",
      ],
      theory: [
        "**Why least squares.** Many lines could be drawn through a cloud of points. Squaring the residuals makes all errors positive and penalizes large errors heavily, and the line that minimizes the total has a simple formula, which is why it is the standard choice.",
        "**Interpreting in context.** If $\\hat y=2.2+0.6x$ with $y$ the test score and $x$ the hours studied, the slope means that each extra hour is associated with about $0.6$ points higher predicted score. The intercept $2.2$ is the predicted score for $0$ hours, which may or may not make sense.",
        "**Residual plots.** A plot of residuals against $x$ should show no pattern. A curve means that a line is not the right model. A fan shape means that the spread changes with $x$.",
        "**Regression toward the mean.** Since $\\hat z_y=r\\,z_x$ and $|r|<1$, a value far from average in $x$ is predicted to be less far from average in $y$. A father who is $2$ standard deviations tall is predicted to have a son who is $2r$ standard deviations tall, closer to average.",
      ],
      proofs: [
        "**Finding $a$.** Minimize $Q=\\sum(y_i-a-bx_i)^2$. Setting $\\frac{\\partial Q}{\\partial a}=-2\\sum(y_i-a-bx_i)=0$ gives $\\bar y-a-b\\bar x=0$, so $a=\\bar y-b\\bar x$.",
        "**The line passes through the means.** From $a=\\bar y-b\\bar x$, at $x=\\bar x$ the prediction is $a+b\\bar x=\\bar y$.",
        "**Finding $b$.** Setting $\\frac{\\partial Q}{\\partial b}=-2\\sum x_i(y_i-a-bx_i)=0$ and substituting $a=\\bar y-b\\bar x$ gives $\\sum(x_i-\\bar x)(y_i-\\bar y)=b\\sum(x_i-\\bar x)^2$, so $b=\\frac{\\sum(x_i-\\bar x)(y_i-\\bar y)}{\\sum(x_i-\\bar x)^2}$.",
        "**$b=r\\frac{s_y}{s_x}$.** Using $r=\\frac{\\sum(x-\\bar x)(y-\\bar y)}{(n-1)s_xs_y}$ and $\\sum(x-\\bar x)^2=(n-1)s_x^2$, we get $b=\\frac{r(n-1)s_xs_y}{(n-1)s_x^2}=r\\frac{s_y}{s_x}$.",
        "**Residuals add to zero.** The condition $\\frac{\\partial Q}{\\partial a}=0$ says exactly $\\sum(y_i-\\hat y_i)=0$.",
        "**$r^2$ is the fraction explained.** The variation explained by the line is $\\sum(\\hat y-\\bar y)^2=b^2\\sum(x-\\bar x)^2=r^2\\frac{s_y^2}{s_x^2}(n-1)s_x^2=r^2(n-1)s_y^2=r^2\\,\\text{SST}$. The unexplained part is $\\text{SSE}=\\text{SST}-r^2\\text{SST}$, so $r^2=1-\\frac{\\text{SSE}}{\\text{SST}}$.",
      ],
      example: [
        "Data: $x=1,\\dots,5$ and $y=2,4,5,4,5$. We have $\\bar x=3$, $\\bar y=4$, $\\sum(x-\\bar x)(y-\\bar y)=6$ and $\\sum(x-\\bar x)^2=10$. So $b=\\frac{6}{10}=0.6$ and $a=4-0.6(3)=2.2$: $\\hat y=2.2+0.6x$.",
        "The predictions are $2.8,3.4,4.0,4.6,5.2$ and the residuals are $2-2.8=-0.8$, $0.6$, $1.0$, $-0.6$, $-0.2$, which add to $0$. The squared residuals add to $\\text{SSE}=0.64+0.36+1+0.36+0.04=2.4$.",
        "$\\text{SST}=\\sum(y-\\bar y)^2=6$, so $r^2=1-\\frac{2.4}{6}=0.6$. This matches $r=0.775$ since $0.775^2\\approx0.6$: the line accounts for $60\\%$ of the variation in $y$.",
        "Regression toward the mean: if heights of fathers and sons have $r=0.5$, a father $2$ standard deviations above the mean is predicted to have a son $0.5\\times2=1$ standard deviation above the mean.",
      ],
      mistakes: [
        "**Extrapolating** far beyond the data.",
        "Interpreting the **intercept** when $x=0$ is not meaningful or outside the data.",
        "Confusing the **slope** with the correlation $r$.",
        "Saying that **$r^2=0.6$ means $60\\%$ of the points** are on the line, rather than $60\\%$ of the variation explained.",
        "Using a line when the **residual plot** shows a curve.",
      ],
      formulas: [
        "$\\hat y=a+bx$, $b=r\\frac{s_y}{s_x}$, $a=\\bar y-b\\bar x$",
        "residual $=y-\\hat y$; $\\sum(y-\\hat y)=0$",
        "$r^2=1-\\frac{\\sum(y-\\hat y)^2}{\\sum(y-\\bar y)^2}$",
        "$\\hat z_y=r\\,z_x$",
      ],
      deep: {
        intro: [
          "**Predicting $x$ from $y$.** The line for predicting $y$ from $x$ is not the same as the line for predicting $x$ from $y$, because each minimizes vertical distances in its own direction. Both pass through $(\\bar x,\\bar y)$.",
          "**Outliers and leverage.** A point with an extreme $x$ value has high leverage and can strongly affect the slope, especially if it lies away from the line.",
          "**Transformations.** If the residual plot shows a curve, a transformation such as taking the logarithm of $y$ may make the relationship linear.",
        ],
        key: [
          "**Leverage:** the potential of a point with extreme $x$ to affect the line.",
          "**Two regression lines:** the $y$-on-$x$ and $x$-on-$y$ lines differ unless $r=\\pm1$.",
          "**Log transform:** turns multiplicative growth into a straight line.",
        ],
        example: [
          "**Two lines.** If $r=0.6$, then predicting $y$ from $x$ has slope $0.6\\frac{s_y}{s_x}$, while predicting $x$ from $y$ has slope $0.6\\frac{s_x}{s_y}$ in the opposite direction.",
          "**Leverage.** A single point far to the right can tilt the line toward itself.",
          "**Log.** Data growing by a constant percent each year look curved, but their logarithms fall on a line.",
        ],
        mistakes: [
          "Solving the line for $x$ to predict $x$ from $y$ instead of fitting a new line.",
          "Removing a high-leverage point without examining it.",
          "Forcing a straight line on curved data.",
        ],
        formulas: [
          "slope of $x$ on $y$: $r\\frac{s_x}{s_y}$",
          "product of the two slopes $=r^2$",
          "$\\log y=a+bx\\Leftrightarrow y=e^a(e^b)^x$ (exponential growth)",
        ],
      },
      quiz: [
        mc("Basics", "A residual is", "observed value minus predicted value", ["predicted minus observed", "the slope", "the mean"], "$y-\\hat y$."),
        mc("Basics", "The least-squares line minimizes", "the sum of the squared residuals", ["the sum of the residuals", "the number of points", "the slope"], "That defines it."),
        mc("Key ideas", "The least-squares line always passes through", "the point $(\\bar x,\\bar y)$", ["the origin", "the first data point", "the maximum"], "Because $a=\\bar y-b\\bar x$."),
        mc("Key ideas", "The slope is $b=$", "$r\\frac{s_y}{s_x}$", ["$r\\frac{s_x}{s_y}$", "$r^2$", "$\\bar y-\\bar x$"], "Correlation times a ratio of spreads."),
        mc("Worked examples", "For $x=1,\\dots,5$ and $y=2,4,5,4,5$, the least-squares line is", "$\\hat y=2.2+0.6x$", ["$\\hat y=0.6+2.2x$", "$\\hat y=4+3x$", "$\\hat y=x$"], "$b=\\frac{6}{10}$, $a=4-1.8$."),
        mc("Worked examples", "The residual for the point $(1,2)$ is", "$-0.8$", ["$0.8$", "$2.8$", "$0$"], "$2-2.8$."),
        mc("Worked examples", "With $\\text{SSE}=2.4$ and $\\text{SST}=6$, $r^2=$", "$0.6$", ["$0.4$", "$2.4$", "$3.6$"], "$1-\\frac{2.4}{6}$.", true),
        mc("Theory and proofs", "Why do the residuals of a least-squares line add to $0$?", "setting the derivative with respect to $a$ to zero gives $\\sum(y-\\hat y)=0$", ["by definition of the mean of $x$", "because $r=0$", "because the slope is $1$"], "A condition for the minimum."),
        mc("Theory and proofs", "$r^2$ equals", "the fraction of the variation in $y$ explained by the line", ["the slope", "the fraction of points on the line", "the number of residuals"], "$\\frac{\\text{SSR}}{\\text{SST}}$."),
        mc("Theory and proofs", "If $|r|<1$ and $x$ is $2$ standard deviations above its mean, the predicted $y$ is", "less than $2$ standard deviations above its mean", ["more than $2$", "exactly $2$", "below its mean"], "$\\hat z_y=r\\,z_x$.", true),
        mc("Common mistakes", "Predicting for $x$ far outside the data is", "extrapolation, which may be unreliable", ["safe", "required", "the best way to check the model"], "The pattern may not continue."),
        mc("Common mistakes", "A residual plot with a clear curve shows that", "a line is not a good model", ["the line is perfect", "the slope is zero", "$r=1$"], "There is a pattern left over."),
        mc("Common mistakes", "$r^2=0.6$ means", "$60\\%$ of the variation in $y$ is explained by the line", ["$60\\%$ of the points are on the line", "the slope is $0.6$", "$r=0.6$"], "It is about variation.", true),
        mc("Quick reference", "The intercept is $a=$", "$\\bar y-b\\bar x$", ["$b\\bar x-\\bar y$", "$\\bar y/b$", "$r\\bar x$"], "The line passes through the means."),
        mc("Quick reference", "$\\hat y$ stands for", "a predicted value", ["an observed value", "the mean", "the residual"], "\"y-hat\"."),
      ],
    },
    {
      id: "correlation-versus-causation",
      subject: "Statistics",
      stage: "High school",
      title: "Correlation Versus Causation: When Can We Say One Thing Causes Another?",
      keywords: ["why association is not causation", "reverse causation", "common cause explanation of association", "chance correlations among many variables", "ecological fallacy", "criteria for causal evidence", "smoking and lung cancer evidence", "cornfield condition", "tyler vigen funny correlations", "evidence for a causal claim"],
      intro: [
        "Two variables that move together are **associated**. The tempting conclusion is that one **causes** the other, but an association can have several other explanations.",
        "Before claiming a cause, ask whether there is a better explanation: **reverse causation**, a **common cause**, **coincidence**, or a result of how the data were **selected** or **grouped**.",
        "Cause can be established by a well-designed **experiment** with random assignment. When experiments are impossible, strong causal evidence needs many lines of evidence that rule out the alternatives.",
      ],
      key: [
        "**Four explanations of an association:** $X$ causes $Y$; $Y$ causes $X$ (**reverse causation**); a third variable $Z$ causes both (**common cause** or confounding); or it is **chance** (a coincidence).",
        "**Randomized experiments** break the link between the treatment and any other variable, so a difference in outcomes can be attributed to the treatment.",
        "**Ecological fallacy:** a relationship seen among groups (such as states) may not hold for individuals within the groups.",
        "**Hill's considerations** for observational evidence include strength of association, consistency across studies, correct time order, a dose-response pattern and a plausible mechanism.",
        "**Cornfield's condition:** to explain away a relative risk of $R$, a confounder must be at least $R$ times more common in the exposed group than in the unexposed group.",
      ],
      theory: [
        "**Why direction cannot come from $r$.** The correlation is the same whether we call a variable $x$ or $y$, so $r$ alone cannot tell which variable (if either) is the cause. Time order, mechanism or an experiment is needed.",
        "**Many variables, many coincidences.** With many variables, some pairs will be correlated by chance. With $100$ unrelated variables there are $\\binom{100}{2}=4950$ pairs, and about $5\\%$ of them, roughly $248$, would appear \"significant\" at the $5\\%$ level by chance alone.",
        "**Common causes.** If a variable $Z$ drives both $X$ and $Y$, they will be correlated even if neither affects the other. Hot weather raises both ice cream sales and drownings.",
        "**Strong causal evidence without an experiment.** The case that smoking causes lung cancer rests on very strong associations, a dose-response pattern (more cigarettes, more risk), the right time order, the same result in many studies and populations, laboratory evidence of mechanisms, and the failure of alternative explanations such as a genetic confounder.",
      ],
      proofs: [
        "**A common cause creates correlation without causation.** Let $X=Z+E_1$ and $Y=Z+E_2$, with $Z,E_1,E_2$ independent and each of variance $1$. Then $\\text{Cov}(X,Y)=\\text{Var}(Z)=1$ and $\\text{Var}(X)=\\text{Var}(Y)=2$, so $r=\\frac{1}{2}$ although neither variable affects the other.",
        "**The correlation is symmetric.** The formula $r=\\frac{1}{n-1}\\sum z_xz_y$ is unchanged when $x$ and $y$ are swapped, so $r$ contains no information about which variable might cause the other.",
        "**Counting chance correlations.** The number of pairs of $k$ variables is $\\binom{k}{2}=\\frac{k(k-1)}{2}$. For $k=100$ this is $4950$. If each pair has a $5\\%$ chance of looking significant under no association, the expected number is $0.05\\times4950=247.5$.",
        "**Randomization removes common causes.** If $X$ is assigned by chance, then $X$ is independent of every other variable $Z$, so $\\text{Cov}(X,Z)=0$ for all $Z$ (on average). Any remaining association between $X$ and $Y$ cannot be due to a common cause.",
        "**Groups can reverse a pattern (ecological fallacy).** Take two groups. Group A has points $(1,10),(2,9),(3,8)$ and group B has $(6,13),(7,12),(8,11)$. Within each group, $y$ falls by $1$ for each unit of $x$ ($r=-1$). The group means are $(2,9)$ and $(7,12)$, which rise with a slope of $\\frac{12-9}{7-2}=0.6$.",
        "**Cornfield's condition.** Suppose smokers have $R$ times the lung cancer risk of nonsmokers. For a confounder $Z$ to explain the whole difference, those with $Z$ must have risk at least $R$ times higher, and $Z$ must also be at least $R$ times more common among smokers. For $R=9$ this requires a confounder more than nine times as common among smokers, which is implausible.",
      ],
      example: [
        "**Reverse causation.** People who exercise more have lower rates of depression. Perhaps exercise helps, or perhaps depression makes people exercise less. The correlation cannot tell which.",
        "**Common cause.** Cities with more fire trucks at a fire have more fire damage. The size of the fire causes both.",
        "**Coincidence.** A published collection of \"spurious correlations\" shows that the divorce rate in one state and the per-person consumption of margarine over ten years had a correlation of about $0.99$. There is no plausible link.",
        "**Ecological fallacy.** Robinson (1950) found that across US states, the correlation between the percent foreign-born and literacy was about $+0.53$, but among individuals it was about $-0.11$.",
      ],
      mistakes: [
        "Concluding that **$X$ causes $Y$** from a correlation alone.",
        "Ignoring the possibility of **reverse causation**.",
        "Forgetting **common causes** (confounders) that affect both variables.",
        "Treating a **group-level** relationship as holding for **individuals**.",
        "Searching **many variables** and reporting only the strong correlations.",
      ],
      formulas: [
        "number of pairs among $k$ variables: $\\binom{k}{2}=\\frac{k(k-1)}{2}$",
        "common cause: $X=Z+E_1$, $Y=Z+E_2$ gives $r=\\frac{\\text{Var}(Z)}{\\text{Var}(Z)+\\text{Var}(E)}$",
        "Cornfield: prevalence ratio of a confounder $\\geq$ relative risk $R$",
        "randomized $X$: $\\text{Cov}(X,Z)=0$ for all other $Z$",
      ],
      deep: {
        intro: [
          "**Time order.** A cause must come before its effect. Studies that measure the exposure before the outcome (prospective studies) can rule out some reverse causation.",
          "**Dose-response.** If more exposure leads to more of the outcome, this supports a causal explanation, though a confounder related to the dose could produce it too.",
          "**Weighing evidence.** No single criterion proves causation. Scientists look at whether the evidence from experiments, observational studies and mechanisms point in the same direction.",
        ],
        key: [
          "**Prospective study:** follows people forward in time from exposure to outcome.",
          "**Dose-response:** the outcome increases with the amount of exposure.",
          "**Consistency:** the same association appears in different studies and populations.",
        ],
        example: [
          "**Prospective.** A study of $34{,}000$ British doctors recorded their smoking and then followed them for years.",
          "**Dose-response.** The more cigarettes smoked per day, the higher the lung cancer rate.",
          "**Consistency.** The smoking and lung cancer association was found in many countries and designs.",
        ],
        mistakes: [
          "Treating a single criterion (such as strength) as proof.",
          "Ignoring evidence from mechanisms and experiments.",
          "Believing that every association must be explained away.",
        ],
        formulas: [
          "cause precedes effect: time order",
          "more exposure $\\Rightarrow$ more outcome: dose-response",
          "same result across studies: consistency",
        ],
      },
      quiz: [
        mc("Basics", "Two variables that are correlated are", "associated, but not necessarily causally related", ["always causally related", "unrelated", "identical"], "Other explanations are possible."),
        mc("Basics", "What can show that a treatment causes an outcome?", "a randomized experiment", ["a high correlation", "a scatterplot", "a larger sample of volunteers"], "Random assignment balances other variables."),
        mc("Key ideas", "If depression makes people exercise less, this is an example of", "reverse causation", ["a common cause", "coincidence", "a placebo"], "$Y$ causes $X$."),
        mc("Key ideas", "A third variable that causes both $X$ and $Y$ is a", "common cause (confounder)", ["mediator only", "response", "residual"], "It creates an association."),
        mc("Worked examples", "How many pairs are there among $100$ variables?", "$4950$", ["$100$", "$200$", "$10{,}000$"], "$\\binom{100}{2}$."),
        mc("Worked examples", "About how many of those pairs would look significant at the $5\\%$ level by chance?", "about $248$", ["about $5$", "about $50$", "none"], "$0.05\\times4950$."),
        mc("Worked examples", "In the example $X=Z+E_1$, $Y=Z+E_2$ with unit variances, $r=$", "$\\frac12$", ["$1$", "$0$", "$2$"], "$\\frac{1}{2}$ with no causal link.", true),
        mc("Theory and proofs", "Why can the correlation alone not show which variable causes the other?", "$r$ is the same if $x$ and $y$ are swapped", ["$r$ is always positive", "$r$ has units", "$r$ depends on the sample size"], "It is symmetric."),
        mc("Theory and proofs", "Randomizing $X$ removes common causes because", "$X$ is then independent of every other variable", ["it makes $r=1$", "it removes the outcome", "it increases the sample"], "No variable can be related to $X$."),
        mc("Theory and proofs", "In the two-group example, within each group the correlation is $-1$, but the group means", "show a positive trend", ["show a negative trend", "show no trend", "are equal"], "Slope $0.6$ between groups.", true),
        mc("Common mistakes", "Robinson's finding that state-level and individual-level correlations differed illustrates", "the ecological fallacy", ["reverse causation", "randomization", "a placebo effect"], "Group patterns need not hold for individuals."),
        mc("Common mistakes", "Searching through many variables and reporting only the strong correlations", "leads to chance findings", ["is the best practice", "proves causation", "removes bias"], "Many comparisons produce coincidences."),
        mc("Common mistakes", "A correlation of $0.99$ between two unrelated time series shows", "that coincidence is possible", ["a causal link", "a placebo effect", "an experiment"], "Time trends can line up by chance.", true),
        mc("Quick reference", "Which makes causal evidence stronger?", "a dose-response pattern", ["a small sample", "a single study", "a lower correlation"], "More exposure, more outcome."),
        mc("Quick reference", "In Cornfield's condition, to explain a relative risk of $9$ a confounder must be at least", "$9$ times as common among the exposed", ["$2$ times as common", "equally common", "$\\frac19$ as common"], "Prevalence ratio at least $R$."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const patterns = (() => {
    const panels = [
      ["Strong positive", [[1, 1.3], [2, 1.8], [3, 3.4], [4, 3.6], [5, 5.2], [6, 5.7], [7, 7.3], [8, 7.6], [9, 9.1]], "r close to 1"],
      ["Moderate negative", [[1, 7], [2, 4.5], [3, 7.8], [4, 3.5], [5, 6], [6, 2.5], [7, 5], [8, 1.8], [9, 3.5]], "r about -0.7"],
      ["No pattern", [[1, 3], [2, 7], [3, 2], [4, 6], [5, 4], [6, 8], [7, 3], [8, 6], [9, 5]], "r near 0"],
      ["Curved", [[1, 8], [2, 4.5], [3, 2], [4, 0.5], [5, 0], [6, 0.5], [7, 2], [8, 4.5], [9, 8]], "r = 0 but a clear pattern"],
    ];
    let inner = text(280, 16, "Four scatterplot patterns", label("fg-ta", "middle", 14));
    panels.forEach(([name, pts, note], p) => {
      const x0 = 14 + p * 136;
      inner += rect(x0, 30, 122, 104, "fg-fill-a", 6) + text(x0 + 61, 150, name, label("fg-t", "middle", 11)) + text(x0 + 61, 166, note, label("fg-tm", "middle", 10));
      pts.forEach(([x, y]) => { inner += circle(x0 + 10 + x * 11, 124 - y * 10, 3.2, "fg-fill-b"); });
    });
    return FG.svg(inner, "Four small scatterplots: a strong positive linear pattern, a moderate negative pattern, no pattern, and a clear U shaped curve whose correlation is zero", { w: 560, h: 178 });
  })();
  const outlier = (() => {
    const c = chart({ x: [0, 11], y: [-0.8, 6], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const pts = [[1, 2], [2, 4], [3, 5], [4, 4], [5, 5]];
    return c.wrap(c.axes({ xlabel: "x", ylabel: "y", origin: false, xticks: [[2], [4], [6], [8], [10]], yticks: [[0], [2], [4]] }) +
      pts.map(([x, y]) => c.text(x, y - 0.12, "●", label("fg-ta", "middle", 13))).join("") + c.text(10, -0.12, "○", label("fg-tb", "middle", 15)) +
      c.text(0.4, 1.0, "r = +0.77 for the five filled points", label("fg-ta", "start", 11)) + c.text(0.4, 0.4, "r = -0.55 after adding the outlier (10, 0)", label("fg-tb", "start", 11)) + c.text(9.9, 0.45, "outlier", label("fg-tb", "end", 10)),
      "A scatterplot of five points with a positive trend and one added point at ten zero far below it; the correlation changes from plus point seven seven to minus point five five");
  })();
  FIGURES["scatterplots-and-correlation"] = [
    { section: "Key ideas", caption: "Describe direction, form and strength; r measures only linear association.", svg: patterns },
    { section: "Worked examples", caption: "One outlier can reverse the sign of r.", svg: outlier },
  ];

  const lsline = (() => {
    const c = chart({ x: [0, 6], y: [0, 6.4], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const pts = [[1, 2], [2, 4], [3, 5], [4, 4], [5, 5]];
    const yhat = (x) => 2.2 + 0.6 * x;
    return c.wrap(c.axes({ xlabel: "x", ylabel: "y", origin: false, xticks: [[1], [2], [3], [4], [5]], yticks: [[2], [4], [6]] }) +
      c.line(0.5, yhat(0.5), 5.6, yhat(5.6), "fg-a") + pts.map(([x, y]) => c.line(x, y, x, yhat(x), "fg-b", true)).join("") +
      pts.map(([x, y]) => c.text(x, y - 0.12, "●", label("fg-tb", "middle", 13))).join("") +
      c.text(0.3, 6.0, "least-squares line: ŷ = 2.2 + 0.6x", label("fg-ta", "start", 11)) + c.text(0.3, 5.5, "dashed segments are residuals", label("fg-tb", "start", 10)) + c.text(3.0, 3.35, "(3, 4) mean point", label("fg-tm", "start", 9)),
      "A scatterplot of five points with the least squares line y hat equals two point two plus point six x and dashed vertical segments showing each residual");
  })();
  const resid = (() => {
    const c = chart({ x: [0, 6], y: [-1.5, 1.5], pad: { l: 52, r: 16, t: 28, b: 44 } });
    const r = [[1, -0.8], [2, 0.6], [3, 1.0], [4, -0.6], [5, -0.2]];
    return c.wrap(c.axes({ xlabel: "x", ylabel: "residual (y - ŷ)", origin: false, xticks: [[1], [2], [3], [4], [5]], yticks: [[-1], [0], [1]] }) +
      c.line(0, 0, 6, 0, "fg-ink", true) +
      r.map(([x, e]) => (e >= 0 ? c.rect(x - 0.2, 0, x + 0.2, e, "fg-fill-a") : c.rect(x - 0.2, e, x + 0.2, 0, "fg-fill-b")) + c.text(x, e >= 0 ? e + 0.15 : e - 0.15, e.toFixed(1), label("fg-t", "middle", 11))).join("") +
      c.text(5.9, 1.3, "residuals add to 0; SSE = 2.4; r² = 0.6", label("fg-tb", "end", 11)),
      "A bar chart of the five residuals, minus point eight, point six, one point zero, minus point six and minus point two, which add to zero");
  })();
  FIGURES["least-squares-lines"] = [
    { section: "Key ideas", caption: "The least-squares line minimizes the sum of the squared vertical distances (residuals).", svg: lsline },
    { section: "Worked examples", caption: "The residuals of the line ŷ = 2.2 + 0.6x for the five points.", svg: resid },
  ];

  const explain = (() => {
    const panel = (x0, title, body) => rect(x0, 34, 128, 130, "fg-fill-a", 8) + text(x0 + 64, 54, title, label("fg-t", "middle", 11)) + body;
    const node = (x, y, t, cls) => circle(x, y, 15, cls) + text(x, y + 4, t, label("fg-t", "middle", 12));
    return FG.svg(
      text(280, 16, "Four explanations for an association", label("fg-ta", "middle", 14)) +
      panel(8, "X causes Y", node(40, 110, "X", "fg-fill-b") + node(100, 110, "Y", "fg-fill-c") + arrow(56, 110, 82, 110, "fg-ink")) +
      panel(148, "Y causes X (reverse)", node(180, 110, "X", "fg-fill-b") + node(240, 110, "Y", "fg-fill-c") + arrow(224, 110, 198, 110, "fg-ink")) +
      panel(288, "A common cause Z", node(352, 80, "Z", "fg-fill-d") + node(322, 135, "X", "fg-fill-b") + node(382, 135, "Y", "fg-fill-c") + arrow(344, 94, 326, 120, "fg-ink") + arrow(360, 94, 378, 120, "fg-ink")) +
      panel(428, "Coincidence", node(460, 110, "X", "fg-fill-b") + node(520, 110, "Y", "fg-fill-c") + line(476, 110, 504, 110, "fg-grid", true) + text(490, 140, "no link", label("fg-tm", "middle", 10))) +
      text(280, 188, "A correlation cannot tell these apart: use an experiment or strong evidence.", label("fg-tb", "middle", 11)),
      "Four small diagrams: X causes Y, Y causes X, a common cause Z that causes both X and Y, and a coincidence with no link between X and Y", { w: 560, h: 200 });
  })();
  const ecological = (() => {
    const c = chart({ x: [0, 4], y: [-0.2, 0.7], pad: { l: 52, r: 16, t: 28, b: 56 } });
    return c.wrap(c.axes({ ylabel: "correlation: % foreign-born and literacy", origin: false, yticks: [[-0.1], [0.2], [0.5]] }) + c.line(0, 0, 4, 0, "fg-ink", true) +
      c.rect(0.5, 0, 1.5, 0.53, "fg-fill-a") + c.rect(2.3, -0.11, 3.3, 0, "fg-fill-b") +
      c.text(1.0, 0.58, "+0.53", label("fg-t", "middle", 13)) + c.text(2.8, -0.17, "-0.11", label("fg-t", "middle", 13)) +
      c.text(1.0, -0.06, "across states", label("fg-tm", "middle", 10)) + c.text(2.8, 0.06, "among individuals", label("fg-tm", "middle", 10)),
      "A bar chart of two correlations between percent foreign born and literacy from Robinson 1950: positive point five three across states and negative point one one among individuals");
  })();
  FIGURES["correlation-versus-causation"] = [
    { section: "Key ideas", caption: "An association can have more than one explanation.", svg: explain },
    { section: "Worked examples", caption: "Ecological fallacy: the state-level and the individual-level correlations had opposite signs (Robinson, 1950).", svg: ecological },
  ];
})();
