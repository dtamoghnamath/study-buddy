// Free-response questions for guides added after the first library (batch 26: statistics, high school, sampling and study design).

Object.assign(FREE_RESPONSE, {
  "bias-in-surveys": [
    fr(
      "A school mails a survey to $1000$ parents and $40\\%$ respond. Of the respondents, $60\\%$ support a new schedule, and suppose that among the nonrespondents only $40\\%$ do. Find the true level of support, the bias of the survey, and the margin of error, and explain why the margin of error does not make the result reliable.",
      "There are $400$ respondents and $600$ nonrespondents. The true support is $\\frac{400(60\\%)+600(40\\%)}{1000}=\\frac{240+240}{1000}=48\\%$. The survey reports $60\\%$, so its bias is $60-48=12$ points. This agrees with the formula $u(\\mu_r-\\mu_{nr})=0.6(60-40)=12$, where $u=0.6$ is the nonresponse fraction.",
      "The margin of error for $n=400$ replies is about $\\frac{1}{\\sqrt{400}}=5\\%$, so the reported interval is about $60\\%\\pm5\\%$, from $55\\%$ to $65\\%$. The true value of $48\\%$ is **not** in this interval.",
      "The margin of error measures only random sampling error, which shrinks as the number of replies grows. It says nothing about the **bias** that arises because the people who answered differ from those who did not. Collecting $4000$ replies from the same kind of respondents would make the interval narrower around the **wrong** value. Better surveys follow up with nonrespondents and compare the respondents with known population facts.",
    ),
    fr(
      "Explain how the randomized response technique helps people answer a sensitive question honestly. If a person answers the sensitive question with probability $0.7$ and its opposite with probability $0.3$, and $40\\%$ of the answers are \"yes\", what proportion of the population has the trait?",
      "In the technique, each person uses a chance device (like a spinner or coin) that the interviewer cannot see to decide whether to answer the sensitive question or its opposite (for example, \"Have you cheated on a test?\" or \"Have you never cheated on a test?\"). The interviewer hears only \"yes\" or \"no\", so no one can tell what any one person's true answer is. Because people are protected, they are more willing to tell the truth.",
      "The researcher can still estimate the proportion for the whole group, because the chance mechanism is known. If a fraction $\\pi$ have the trait, the probability of \"yes\" is $\\lambda=0.7\\pi+0.3(1-\\pi)=0.3+0.4\\pi$. Solving gives $\\pi=\\frac{\\lambda-0.3}{0.4}$.",
      "With $\\lambda=0.40$ this gives $\\pi=\\frac{0.40-0.30}{0.40}=0.25$, so about $25\\%$ of the population has the trait. The estimate is unbiased, but it has more random variation than a direct question would have, so a larger sample is needed. It also requires that people follow the procedure.",
    ),
  ],
  "experiments-versus-observational-studies": [
    fr(
      "Explain why random assignment allows a difference between treatment and control groups to be attributed to the treatment, and why it does not require the researcher to know what the lurking variables are. Include the counting fact for assigning $10$ of $20$ units to a treatment.",
      "In random assignment, chance decides which units receive the treatment, ignoring every characteristic of the units. Each unit has the same chance, $\\frac{10}{20}=\\frac12$, of being in the treatment group, and any particular split is one of $\\binom{20}{10}=184{,}756$ equally likely ways to choose $10$ of the $20$ units. For any variable $Z$ (age, health, motivation), the expected mean in the treatment group equals the mean over all units, and the same holds for the control group, so $E[\\bar Z_T-\\bar Z_C]=0$.",
      "This holds for **every** variable, including those the researcher never thought of or could not measure, because the assignment does not use them. So the groups are alike on average in everything except the treatment. With larger groups the random differences get smaller, since the variance of the difference falls like $\\sigma_Z^2(\\frac{1}{n_T}+\\frac{1}{n_C})$.",
      "Therefore, if the outcomes differ by more than chance would explain, the most plausible reason is the treatment itself. An observational study cannot do this, because people choose their own exposure, and the choice may be related to the outcome (as with hormone therapy, where women who chose it were healthier to begin with).",
    ),
    fr(
      "A study of $5$ people records their weight before and after a program, with differences $2,-1,3,0,4$ kg. Explain why a matched pairs design can be more precise than comparing two separate groups, using the variance of a difference, and say what the mean difference is.",
      "The mean of the differences is $\\frac{2-1+3+0+4}{5}=\\frac{8}{5}=1.6$ kg. Each difference compares a person with themselves, so stable differences between people (such as body size) cancel out.",
      "For two measurements $X$ and $Y$ with the same variance $\\sigma^2$ and correlation $\\rho$, the variance of the difference is $\\text{Var}(X-Y)=\\sigma^2+\\sigma^2-2\\rho\\sigma^2=2\\sigma^2(1-\\rho)$. If the two measurements are independent ($\\rho=0$), this is $2\\sigma^2$, which is the case when comparing two separate groups. If the measurements of the same person are positively correlated ($\\rho>0$), the variance is smaller, so the same difference is easier to detect.",
      "For example, if $\\rho=0.8$ the variance of the difference is $2\\sigma^2(0.2)=0.4\\sigma^2$, only a fifth of the $2\\sigma^2$ for separate groups. This is why pairing or blocking improves precision. In a before-and-after study, one should still use a control group, because the change might be caused by something else that happened over time.",
    ),
  ],
  "confounding-and-simpsons-paradox": [
    fr(
      "In a kidney stone study, treatment A succeeded in $81$ of $87$ small-stone cases and $192$ of $263$ large-stone cases, and treatment B in $234$ of $270$ small-stone cases and $55$ of $80$ large-stone cases. Compute the success rates, explain why B looks better overall although A is better in each group, and say what the confounder is.",
      "For small stones, A: $\\frac{81}{87}\\approx93\\%$ and B: $\\frac{234}{270}\\approx87\\%$. For large stones, A: $\\frac{192}{263}\\approx73\\%$ and B: $\\frac{55}{80}\\approx69\\%$. Treatment A is better for both stone sizes. Overall, A has $\\frac{81+192}{87+263}=\\frac{273}{350}=78\\%$ and B has $\\frac{234+55}{270+80}=\\frac{289}{350}\\approx83\\%$, so B looks better.",
      "The overall rate is a weighted average of the group rates, with weights equal to each treatment's share of patients in each group. Treatment A gave $263$ of its $350$ patients ($75\\%$) the hard large stones, which have low success rates for either treatment, while B gave only $80$ of its $350$ ($23\\%$) large stones and most of its patients small stones. So A's overall rate is pulled down by its harder mix of patients, and B's is pulled up by its easier mix.",
      "The confounder is **stone size** (severity): it is related to which treatment a patient got and to the success of the treatment. The fair comparison is within each size, or after standardizing to a common mix ($51\\%$ small and $49\\%$ large): A gets $0.51(93.1)+0.49(73.0)\\approx83.3\\%$ and B gets $0.51(86.7)+0.49(68.8)\\approx77.9\\%$. So A is better, and the comparison within groups should be trusted over the combined one.",
    ),
    fr(
      "Suppose the true model is $Y=\\beta X+\\gamma Z+e$ with $\\beta=2$ and $\\gamma=3$, and $\\frac{\\text{Cov}(X,Z)}{\\text{Var}(X)}=0.5$. What slope would a regression of $Y$ on $X$ alone give? What are the two conditions for a variable to bias the estimate, and how does random assignment of $X$ remove the bias?",
      "The slope from regressing $Y$ on $X$ alone is $\\frac{\\text{Cov}(X,Y)}{\\text{Var}(X)}=\\beta+\\gamma\\frac{\\text{Cov}(X,Z)}{\\text{Var}(X)}=2+3(0.5)=3.5$. The true effect is $2$, so the estimate is too large by $1.5$, because it includes part of the effect of $Z$ that is passed along through the association between $X$ and $Z$.",
      "The bias term $\\gamma\\frac{\\text{Cov}(X,Z)}{\\text{Var}(X)}$ is nonzero only if **both** conditions hold: $Z$ affects the response ($\\gamma\\neq0$) and $Z$ is related to the explanatory variable ($\\text{Cov}(X,Z)\\neq0$). A variable that is related to only one of them does not bias the comparison.",
      "If $X$ is assigned at random, it is unrelated to every other variable $Z$, so $\\text{Cov}(X,Z)=0$ on average and the bias term is zero. This works even for variables that were not measured. In an observational study, one can adjust only for the confounders that were measured, and variables on the causal path from $X$ to $Y$ (mediators) should not be adjusted away, since they carry part of the effect.",
    ),
  ],
});
