// Free-response questions for guides added after the first library (batch 27: statistics, high school, association).

Object.assign(FREE_RESPONSE, {
  "scatterplots-and-correlation": [
    fr(
      "For the data $x=1,2,3,4,5$ and $y=2,4,5,4,5$, compute the correlation $r$ step by step. Then add the point $(10,0)$ and describe what happens to $r$ and what this teaches about outliers.",
      "The means are $\\bar x=3$ and $\\bar y=4$. The products of deviations are $(-2)(-2)=4$, $(-1)(0)=0$, $(0)(1)=0$, $(1)(0)=0$ and $(2)(1)=2$, which sum to $6$. The sums of squares are $\\sum(x-\\bar x)^2=4+1+0+1+4=10$ and $\\sum(y-\\bar y)^2=4+0+1+0+1=6$. So $r=\\frac{6}{\\sqrt{10\\cdot6}}=\\frac{6}{7.746}\\approx0.775$, a fairly strong positive linear association.",
      "With the sixth point $(10,0)$, the means become $\\bar x\\approx4.17$ and $\\bar y\\approx3.33$. The new point has deviations of about $+5.83$ in $x$ and $-3.33$ in $y$, a product of about $-19.4$. The sum of products becomes about $-17.3$, the sums of squares about $50.8$ and $19.3$, and $r\\approx\\frac{-17.3}{\\sqrt{50.8\\cdot19.3}}\\approx-0.55$.",
      "A single point turned a strong positive correlation into a moderate negative one. The correlation is sensitive to outliers, especially points that are far from the others in $x$, because they have large deviations that dominate the sum of products. So we should always plot the data, investigate any outlier (it may be an error or a different kind of case) and report how the result changes with and without it, rather than relying on $r$ alone.",
    ),
    fr(
      "The points $(1,8),(2,4.5),(3,2),(4,0.5),(5,0),(6,0.5),(7,2),(8,4.5),(9,8)$ lie exactly on a curve. Find their correlation, explain the result using the idea of z-scores, and say what you should do when a scatterplot is curved.",
      "The means are $\\bar x=5$ and $\\bar y=\\frac{30}{9}\\approx3.33$. For each $x$ below $5$, the point $x'=10-x$ above $5$ has the same $y$ but the opposite deviation in $x$, so the products of deviations cancel in pairs. The sum of products $\\sum(x-\\bar x)(y-\\bar y)$ is therefore $0$, and $r=0$.",
      "In terms of z-scores: on the left half, $z_x$ is negative and $y$ is above average for the extreme values, so the products $z_xz_y$ are negative. On the right half, $z_x$ is positive and $y$ is high, so the products are positive. They cancel, so the average product is zero, although $y$ is a **perfect function** of $x$.",
      "Correlation measures only the strength of a **linear** association, so $r=0$ means no linear association, not no relationship. When a scatterplot is curved, we should not use $r$ to summarize it. Instead we can describe the curve, fit a curved model, or transform the variables (for example by using $(x-5)^2$ as the explanatory variable, which gives a perfect linear relationship).",
    ),
  ],
  "least-squares-lines": [
    fr(
      "For the data $x=1,2,3,4,5$ and $y=2,4,5,4,5$, find the least-squares line, the residuals, the sum of squared residuals and $r^2$. Interpret the slope and $r^2$ in words, using hours studied for $x$ and test score for $y$.",
      "We have $\\bar x=3$, $\\bar y=4$, $\\sum(x-\\bar x)(y-\\bar y)=6$ and $\\sum(x-\\bar x)^2=10$. The slope is $b=\\frac{6}{10}=0.6$ and the intercept is $a=\\bar y-b\\bar x=4-1.8=2.2$, so $\\hat y=2.2+0.6x$. The predictions are $2.8,3.4,4.0,4.6,5.2$ and the residuals $y-\\hat y$ are $-0.8,0.6,1.0,-0.6,-0.2$, which add to $0$.",
      "The sum of squared residuals is $0.64+0.36+1.00+0.36+0.04=2.4$. The total variation is $\\sum(y-\\bar y)^2=6$, so $r^2=1-\\frac{2.4}{6}=0.6$, which agrees with $r=0.775$ since $0.775^2\\approx0.6$.",
      "**Interpretation.** The slope says that each additional hour of study is associated with about $0.6$ points higher predicted score. It is a statement about prediction and association, not proof that study causes the increase. The value $r^2=0.6$ means that about $60\\%$ of the variation in test scores is accounted for by the linear relationship with hours studied, and the remaining $40\\%$ is variation that the line does not explain.",
    ),
    fr(
      "A least-squares line for predicting exam score from hours studied is $\\hat y=40+5x$, fitted using data with $x$ between $1$ and $8$ hours. (a) Predict the score for $x=6$. (b) Why is the prediction for $x=20$ unreliable? (c) If father and son heights have $r=0.5$ and a father is $2$ standard deviations above average, what is predicted for his son and why?",
      "**(a)** $\\hat y=40+5(6)=70$. This is a prediction within the range of the data, so it is reasonably trustworthy, although individual students will vary around it.",
      "**(b)** $x=20$ lies far outside the data (**extrapolation**), and the line gives $\\hat y=40+100=140$, which is impossible for an exam out of $100$. The linear pattern is only known to hold within the range of the data, and it probably flattens out at higher values (there are limits to how much extra study helps), so predicting beyond that range is unreliable.",
      "**(c)** The line satisfies $\\hat z_y=r\\,z_x$. With $r=0.5$ and $z_x=2$, the predicted son is $\\hat z_y=0.5\\times2=1$ standard deviation above average. Because $|r|<1$, tall fathers are predicted to have sons who are tall but **closer to average**: this is regression toward the mean. It does not mean that the whole population becomes less variable, because there is also random variation around the predicted values.",
    ),
  ],
  "correlation-versus-causation": [
    fr(
      "A study finds that people who exercise more have lower rates of depression. List three different explanations for this association, say which kind of study could separate them, and explain why a correlation coefficient by itself cannot.",
      "**(1) Exercise reduces depression** ($X$ causes $Y$). **(2) Depression reduces exercise** (reverse causation: people who are depressed have less energy and motivation). **(3) A common cause** such as general health, income, free time or social support makes people more likely to exercise and less likely to be depressed.",
      "A **randomized experiment** that assigns some people to an exercise program and others to a control group, and compares their depression afterwards, can separate them: random assignment makes the groups alike in health, income and starting mood, so a difference can be attributed to exercise. A **prospective** observational study that measures exercise first and follows depression later can address reverse causation, and adjusting for measured confounders can help with common causes, though not for unmeasured ones.",
      "The correlation coefficient is **symmetric**: it is the same whichever variable is called $x$, so it carries no information about direction. It also cannot tell a direct effect from the effect of a common cause. For example, if $X=Z+E_1$ and $Y=Z+E_2$ with unit variances, $r=0.5$ even though neither affects the other. Direction and causal structure come from the design of the study and from background knowledge.",
    ),
    fr(
      "Group A has points $(1,10),(2,9),(3,8)$ and group B has points $(6,13),(7,12),(8,11)$. Show that the relationship is negative within each group but positive between the group averages. Then explain the ecological fallacy and why $100$ unrelated variables are likely to give about $248$ \"significant\" correlations.",
      "Within group A, $y$ falls by $1$ for every $1$ increase in $x$, so the correlation is $r=-1$, and the same is true within group B. The group averages are $(2,9)$ for A and $(7,12)$ for B. Between these two points $y$ rises by $3$ while $x$ rises by $5$, a slope of $0.6$, so the relationship across the group averages is positive.",
      "The **ecological fallacy** is to assume that a relationship found among groups also holds for the individuals within them. Robinson (1950) found that across US states the correlation between the percent foreign-born and literacy was about $+0.53$ but among individuals it was about $-0.11$. Group-level patterns can reflect differences between the groups and not the behavior of individuals.",
      "With $100$ variables there are $\\binom{100}{2}=4950$ pairs. If none of them is truly related and each pair has a $5\\%$ chance of appearing significant by chance, we expect $0.05\\times4950\\approx248$ false positives. A search through many variables will therefore find impressive-looking correlations by coincidence, which is why unexpected findings need replication and a plausible mechanism.",
    ),
  ],
});
