// Free-response questions for guides added after the first library (batch 33: statistics, undergraduate, design and computing).

Object.assign(FREE_RESPONSE, {
  "experimental-design-randomization-blocking-factorial": [
    fr(
      "A trial will compare two treatments, with outcome standard deviation $\\sigma=8$, a difference to detect of $\\delta=4$, $\\alpha=.05$ (two-sided) and power $.90$. Find the sample size per group, then the sample size if the true difference is only $3$, and then the number of **subjects** needed if each subject can receive both treatments in a paired design with correlation $\\rho=.5$.",
      "Here $z_{\\alpha/2}=1.96$ and $z_\\beta=1.2816$, so $(z_{\\alpha/2}+z_\\beta)^2=3.2416^2=10.51$. The formula $n=\\frac{2\\sigma^2(z_{\\alpha/2}+z_\\beta)^2}{\\delta^2}$ gives $n=\\frac{2(64)(10.51)}{16}=84.1$, so $85$ per group ($170$ subjects in all).",
      "For $\\delta=3$: $n=\\frac{2(64)(10.51)}{9}=149.4$, so $150$ per group. Since $n\\propto\\frac1{\\delta^2}$, shrinking the effect from $4$ to $3$ (a factor $\\frac34$) multiplies the sample size by $\\frac{16}{9}=1.78$.",
      "**Paired design.** The variance of the mean difference is $\\frac{2\\sigma^2(1-\\rho)}{n}$, so the required number of pairs is $\\frac{2\\sigma^2(1-\\rho)(z_{\\alpha/2}+z_\\beta)^2}{\\delta^2}=84.1\\times(1-.5)=42.0$, so $43$ subjects, each measured twice. That is $43$ subjects instead of $170$: pairing used the correlation between the two measurements on the same person to remove between-person noise. (This only works if the treatments can be applied in sequence without carry-over, and the order should be randomized.)",
    ),
    fr(
      "A $2\\times2$ factorial experiment on crop yield has cell means $(1)=50$ (neither factor), $a=60$ (fertilizer only), $b=54$ (irrigation only) and $ab=72$ (both). Compute the main effects and the interaction, interpret the interaction, and explain why varying one factor at a time would have been a poorer design.",
      "Main effect of $A$ (fertilizer): $\\frac{(60+72)-(50+54)}{2}=\\frac{132-104}{2}=14$. Main effect of $B$ (irrigation): $\\frac{(54+72)-(50+60)}{2}=\\frac{126-110}{2}=8$. Interaction: $\\frac{(ab-b)-(a-(1))}{2}=\\frac{(72-54)-(60-50)}{2}=\\frac{18-10}{2}=4$.",
      "**Interpretation.** Fertilizer raises yield by $10$ without irrigation but by $18$ with it: the effect of one factor depends on the level of the other, so the two factors **reinforce** each other. Quoting only the average fertilizer effect of $14$ would misdescribe both situations. An interaction plot would show two lines with different slopes.",
      "**Why not one factor at a time.** Testing fertilizer only at the no-irrigation level would give $10$, and testing irrigation only without fertilizer would give $4$, and the experiment would never discover that the combination gives $72$, more than the sum of the separate gains ($50+10+4=64$). It is also less efficient: with $r$ runs per cell, each effect above has variance $\\frac{\\sigma^2}r$ using $4r$ runs in total, while estimating both factors to the same precision with separate experiments takes $8r$ runs.",
    ),
  ],
  "time-series-trend-seasonality-autocorrelation": [
    fr(
      "A stationary AR(1) series has $x_t=0.6x_{t-1}+\\varepsilon_t$ with noise standard deviation $\\sigma=2$. Find the stationary variance and the autocorrelations at lags $1$ and $2$, then forecast one and two steps ahead from $x_t=5$ with the forecast variances, and show why the autocorrelation at lag $h$ is $\\phi^h$.",
      "The stationary variance is $\\frac{\\sigma^2}{1-\\phi^2}=\\frac{4}{1-.36}=6.25$ (standard deviation $2.5$). The autocorrelations are $\\rho_1=.6$ and $\\rho_2=.36$.",
      "**Forecasts.** $E(x_{t+h}\\mid x_t)=\\phi^hx_t$, so one step ahead $.6(5)=3$ and two steps ahead $.36(5)=1.8$, heading toward the mean $0$. The forecast variances are $\\sigma^2\\frac{1-\\phi^{2h}}{1-\\phi^2}$: for $h=1$, $4$; for $h=2$, $4(1+.36)=5.44$. They grow toward the stationary variance $6.25$, because the longer the horizon, the less the current value tells us.",
      "**Why $\\rho_h=\\phi^h$.** Multiply $x_t=\\phi x_{t-1}+\\varepsilon_t$ by $x_{t-h}$ and take expectations. For $h\\geq1$ the new noise $\\varepsilon_t$ is uncorrelated with the past value $x_{t-h}$, so $\\gamma_h=\\phi\\gamma_{h-1}$. Repeating, $\\gamma_h=\\phi^h\\gamma_0$, and dividing by $\\gamma_0$ gives $\\rho_h=\\phi^h$.",
    ),
    fr(
      "For a series of $n=100$ observations the sample autocorrelations are $r_1=.45$, $r_2=.20$ and $r_3=.10$. Decide which are beyond what white noise would produce, then explain why using the ordinary standard error $\\frac{s}{\\sqrt n}$ for the mean would be misleading, estimating the effective sample size and the inflation of the standard error with the approximation $\\text{Var}(\\bar x)\\approx\\frac{\\sigma_x^2}{n}\\cdot\\frac{1+\\rho}{1-\\rho}$ for $\\rho=.45$.",
      "For white noise, about $95\\%$ of autocorrelations fall within $\\pm\\frac{1.96}{\\sqrt{100}}=\\pm.196$. So $r_1=.45$ is far outside, $r_2=.20$ is only just outside (borderline, and expected anyway if $\\rho_1=.45$ since an AR(1) has $\\rho_2\\approx.20$), and $r_3=.10$ is inside. The series is clearly **not** independent.",
      "**Effect on the mean.** Positively correlated observations carry less information than independent ones: neighbors tend to be similar, so each new observation partly repeats the last. Treating them as independent makes $\\frac{s}{\\sqrt n}$ too small.",
      "With $\\rho=.45$ the variance of the mean is inflated by $\\frac{1+\\rho}{1-\\rho}=\\frac{1.45}{.55}=2.64$, so the true standard error is $\\sqrt{2.64}=1.62$ times the ordinary one: confidence intervals should be about $62\\%$ wider. The **effective sample size** is $\\frac{n}{2.64}=\\frac{100(.55)}{1.45}\\approx38$: the $100$ observations carry about as much information about the mean as $38$ independent ones.",
    ),
  ],
  "simulation-monte-carlo-and-bootstrap": [
    fr(
      "You estimate $P(Z>2)=.0228$ for a standard normal by simulation with $N=10{,}000$ draws. Find the standard error of the estimate and how many draws are needed for a standard error of $.0001$. Then use inverse transform sampling to find the draw produced by $U=.5$ for an exponential distribution with rate $3$, and prove the method gives the right distribution.",
      "The proportion $\\hat p$ has standard error $\\sqrt{\\frac{p(1-p)}N}=\\sqrt{\\frac{.0228\\cdot.9772}{10{,}000}}=\\sqrt{2.228\\times10^{-6}}=.00149$, which is about $6.5\\%$ of the quantity being estimated. For a standard error of $.0001$, $N=\\frac{p(1-p)}{(.0001)^2}=\\frac{.02228}{10^{-8}}=2.2$ million draws: cutting the error by a factor of about $15$ (from $.0015$ to $.0001$) requires about $15^2\\approx223$ times as many draws.",
      "For the exponential with rate $\\lambda=3$, $F(x)=1-e^{-3x}$, so $F^{-1}(u)=-\\frac{\\ln(1-u)}{3}$. With $U=.5$: $X=\\frac{\\ln2}{3}=0.231$ (the median).",
      "**Why it works.** If $U$ is uniform on $(0,1)$ and $F$ is increasing, then $P(F^{-1}(U)\\leq x)=P(U\\leq F(x))=F(x)$, because $P(U\\leq u)=u$ for $0\\leq u\\leq1$. So $X=F^{-1}(U)$ has distribution function $F$, whatever $F$ is, provided that its inverse can be computed.",
    ),
    fr(
      "The data $3,5,7,9,11$ are resampled with replacement. Find the exact bootstrap standard error of the mean and compare it with $\\frac{s}{\\sqrt n}$, the number of distinct resamples, and the chance a given observation is left out of a resample. Then explain why the bootstrap would give a poor picture of the sampling distribution of the sample **maximum**.",
      "$\\bar x=7$ and the squared deviations are $16,4,0,4,16$, so $m_2=\\frac{40}{5}=8$ and $s^2=\\frac{40}{4}=10$. The bootstrap resamples from a distribution with variance $m_2$, so $\\text{Var}^*(\\bar x^*)=\\frac{m_2}n=1.6$ and $\\text{SE}^*=1.265$. The usual standard error is $\\frac{s}{\\sqrt n}=\\frac{3.162}{2.236}=1.414$. They differ by the factor $\\sqrt{\\frac{n-1}{n}}=.894$.",
      "The number of distinct resamples (multisets of size $5$ from $5$ values) is $\\binom{9}{5}=126$ (though they are not equally likely). The chance a given observation is left out of a resample is $\\left(1-\\frac15\\right)^5=.8^5=.328$, so on average about $67\\%$ of the distinct values appear in each resample (tending to $63\\%$ as $n$ grows).",
      "**The maximum.** The bootstrap maximum equals the original maximum, $11$, whenever $11$ is drawn at least once, which has probability $1-.8^5=.672$ (tending to $.632$ for large $n$). So the bootstrap distribution of the maximum has a huge spike at the sample maximum, and can never exceed it, whereas the real sampling distribution of the maximum is continuous and extends beyond any single sample's maximum. The bootstrap needs a statistic that depends smoothly on the data, which extremes do not.",
    ),
  ],
  "statistical-computing-numerical-stability": [
    fr(
      "The data are $10^8+1,10^8+2,10^8+3$. Explain why the shortcut formula $\\frac1n\\sum x_i^2-\\bar x^2$ fails in double precision while the two-pass formula succeeds, giving the true variance, and why shifting the data should never change a correct variance.",
      "**True value.** Variance is unchanged by adding a constant, so the variance of $10^8+\\{1,2,3\\}$ equals that of $\\{1,2,3\\}$: $\\frac{(-1)^2+0+1^2}{3}=\\frac23=0.667$.",
      "**Shortcut failure.** Each $x_i^2$ is about $10^{16}$. Doubles carry about $16$ significant digits, so near $10^{16}$ neighbouring representable numbers are $2$ apart, and each squared value (and their sum) is rounded by an amount of order $1$. The two terms $\\frac1n\\sum x_i^2$ and $\\bar x^2$ are both about $10^{16}$ and agree in their leading $16$ digits, so subtracting them leaves only rounding noise of size $\\sim1$, comparable to or larger than the true answer $0.667$ (in practice the result is $0.0$ or negative).",
      "**Two-pass success.** First compute $\\bar x=10^8+2$ (exact), then the deviations $-1,0,1$, which are small integers computed exactly, so $\\frac{\\sum(x_i-\\bar x)^2}{n}=\\frac23$ to full precision. The lesson: a formula that is algebraically equal may be numerically terrible when it subtracts large, nearly equal quantities; remove the large common part first.",
    ),
    fr(
      "Apply two Newton steps to find $\\sqrt5$ starting from $x_0=2$, and verify the error relation $e_{k+1}=\\frac{e_k^2}{2x_k}$. Then compute $\\ln(e^{-800}+e^{-802})$ safely, explain why the direct calculation fails, and give the first four outputs of the generator $x_{k+1}=(5x_k+1)\\bmod16$ from the seed $3$.",
      "$x_1=\\frac12\\left(2+\\frac52\\right)=2.25$ and $x_2=\\frac12\\left(2.25+\\frac5{2.25}\\right)=\\frac12(2.25+2.2222)=2.23611$. The true value is $\\sqrt5=2.236068$, so the errors are $e_0=-0.236$, $e_1=0.0139$ and $e_2=4.3\\times10^{-5}$. **Check:** $\\frac{e_0^2}{2x_0}=\\frac{0.0557}{4}=0.0139=e_1$ and $\\frac{e_1^2}{2x_1}=\\frac{0.000194}{4.5}=4.3\\times10^{-5}=e_2$. The error is squared (and divided by $2x$) at each step, so the correct digits roughly double.",
      "**Log-sum-exp.** Direct computation fails because $e^{-800}\\approx10^{-348}$ is below the smallest positive double ($\\approx10^{-308}$ to $10^{-324}$), so both terms underflow to $0$ and the logarithm of $0$ is $-\\infty$. Factor out the larger term: $\\ln(e^{-800}+e^{-802})=-800+\\ln(1+e^{-2})=-800+0.1269=-799.873$.",
      "**The generator.** From $x_0=3$: $x_1=(15+1)\\bmod16=0$, $x_2=(0+1)\\bmod16=1$, $x_3=(5+1)\\bmod16=6$, $x_4=(30+1)\\bmod16=15$. So the outputs are $0,1,6,15$. The sequence is entirely determined by the seed: starting from $3$ again gives exactly the same numbers, which is why a recorded seed makes a simulation reproducible (and why a small LCG like this one is far too simple for real work: its period is only $16$).",
    ),
  ],
});
