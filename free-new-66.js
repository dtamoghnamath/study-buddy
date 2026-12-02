// Free-response questions for guides added after the first library (batch 66: computer science, research, learning theory and privacy).

(() => {
  Object.assign(FREE_RESPONSE, {
    "modern-generalization-theory-pac-bayes-stability-implicit-bias-double-descent": [
      fr(
        "(a) Why does the test error of minimum-norm regression peak at $p=n$? (b) PAC-Bayes: $\\text{KL}=500$, $m=5\\times10^4$, $\\delta=0.05$: bound? (c) SGD stability with $L=2$, $\\eta=0.005$, $T=2000$, $n=5\\times10^4$. (d) What does gradient descent from $0$ return for $w_1+2w_2=5$?",
        "**(a)** At $p=n$ the data matrix is square and nearly singular, so the unique interpolating solution has enormous weights that amplify the label noise; for $p>n$ many interpolants exist and the minimum-norm one spreads the noise over many directions with a smaller norm.",
        "**(b)** $\\sqrt{\\frac{500+\\ln(2\\sqrt{5\\times10^4}/0.05)}{2\\cdot5\\times10^4}}=\\sqrt{\\frac{500+9.1}{10^5}}=0.071$.",
        "**(c)** $\\sum_t\\eta_t=0.005\\cdot2000=10$, so $\\beta\\leq\\frac{2L^2\\cdot10}{n}=\\frac{2\\cdot4\\cdot10}{5\\times10^4}=1.6\\times10^{-3}$.",
        "**(d)** The gradient is always proportional to the data vector $(1,2)$, so the iterates stay on the line $w=t(1,2)$ and converge to $t(1+4)=5$, i.e. $t=1$: the minimum-norm interpolant $w=(1,2)$ with norm $\\sqrt5$.",
      ),
      fr(
        "(a) An information-theoretic bound with $I(W;S)=200$ nats, $m=5\\times10^4$, loss in $[0,1]$. (b) A max-margin classifier has $R/\\gamma=20$ on $m=10^4$ examples: margin bound? (c) When is interpolating noisy labels benign? (d) Why are capacity bounds vacuous for deep nets?",
        "**(a)** $\\sqrt{\\frac{2\\sigma^2I}{m}}=\\sqrt{\\frac{2\\cdot0.25\\cdot200}{5\\times10^4}}=0.045$.",
        "**(b)** $\\frac{R^2}{\\gamma^2m}=\\frac{400}{10^4}=4\\%$, independent of the number of features.",
        "**(c)** When the covariance has a few strong signal directions plus a long tail of many small eigenvalues (high effective rank in the tail relative to $n$): the minimum-norm interpolant spreads the fitted noise thinly over the many weak directions, so its variance is small.",
        "**(d)** The class of functions a large network can represent includes ones that fit random labels, so any bound that must hold uniformly over the class is larger than $1$; the good generalization on real data comes from the algorithm's implicit bias and the data structure.",
      ),
    ],
    "differential-privacy-in-practice-dp-sgd-accounting-reconstruction-attacks": [
      fr(
        "(a) Gaussian-mechanism noise for $\\varepsilon=0.5$, $\\delta=10^{-6}$ and $\\ell_2$ sensitivity $\\Delta=1$. (b) Compare basic and advanced composition for $400$ queries of $\\varepsilon_0=0.05$ with $\\delta'=10^{-6}$. (c) Maximum membership inference accuracy at $\\varepsilon=3$. (d) What does the reconstruction experiment with $16$ bits show?",
        "**(a)** $\\sigma=\\frac{\\sqrt{2\\ln(1.25/10^{-6})}}{0.5}=\\frac{5.30}{0.5}=10.6$ times $\\Delta$.",
        "**(b)** Basic: $400\\cdot0.05=20$. Advanced: $0.05\\sqrt{2\\cdot400\\ln10^6}+400\\cdot0.05\\,(e^{0.05}-1)=5.26+1.03=6.28$.",
        "**(c)** $\\frac{e^3}{1+e^3}=0.953$: a weak guarantee in terms of membership.",
        "**(d)** With $64$ subset-sum answers each perturbed by at most $1$, only one of the $65{,}536$ databases was consistent: the secret was fully reconstructed; with noise up to $\\sqrt n=4$ many databases (47) remained consistent. Noise of order $\\sqrt n$ is needed to resist reconstruction.",
      ),
      fr(
        "(a) DP-SGD with clip norm $C=2$, noise multiplier $\\sigma=1$, batch $B=500$ and $d=10^6$ parameters: noise per coordinate of the averaged gradient and its total norm relative to the signal bound. (b) Why does subsampling matter for the accounting? (c) What is the privacy unit and why does it matter? (d) Describe PATE.",
        "**(a)** Per coordinate $\\frac{\\sigma C}{B}=\\frac{2}{500}=0.004$; total noise norm $0.004\\sqrt{10^6}=4$, while the averaged clipped gradient has norm at most $2$: the noise is about twice the maximum signal per step, which is why large batches, small models or public pretraining are needed.",
        "**(b)** Each step sees only a fraction $q$ of the examples, which amplifies privacy; with subsampling the Rényi accountant gives $\\varepsilon\\approx2.5$ for $10{,}000$ steps in the example, while the same run without amplification gives thousands.",
        "**(c)** The privacy unit defines what \"one person's data\" means (one record, one user with many records, a household); the guarantee protects that unit, and user-level privacy needs more noise than record-level privacy when users contribute many records.",
        "**(d)** Private Aggregation of Teacher Ensembles trains several teacher models on disjoint partitions of the sensitive data, labels public unlabeled data by a noisy vote of the teachers, and trains a student on those labels; only the noisy votes touch the sensitive data, so the privacy cost is that of the noisy vote counts.",
      ),
    ],
    "online-learning-regret-hedge-online-gradient-descent-bandits": [
      fr(
        "(a) Hedge with $N=50$ experts and $T=5000$ rounds: learning rate and regret bound. (b) Mistake bounds for $N=1024$ experts: halving (perfect expert) and weighted majority with $m^*=5$. (c) Online gradient descent with $G=2$, $D=4$, $T=2500$: bound and per-round regret. (d) Why does Follow-the-Leader fail?",
        "**(a)** $\\eta=\\sqrt{\\frac{8\\ln50}{5000}}=0.079$ and $R_T\\leq\\sqrt{\\frac{5000\\ln50}2}=98.9$.",
        "**(b)** Halving: at most $\\log_21024=10$ mistakes. Weighted majority: $2.41(5+\\ln1024)=2.41\\cdot11.93=28.8$.",
        "**(c)** $R_T\\leq GD\\sqrt T=2\\cdot4\\cdot50=400$, i.e. $0.16$ per round.",
        "**(d)** An adversary can make the leader change every round, so FTL always plays the action that is about to lose: on an alternating sequence its regret is about $T/2$, linear in $T$. Regularization (FTRL) or randomization (Hedge) makes the iterates stable and gives $O(\\sqrt T)$ regret.",
      ),
      fr(
        "(a) EXP3 with $K=20$ arms, $T=5000$: regret bound. (b) The importance-weighted loss estimate for an arm with $p=0.05$ and observed loss $1$. (c) Online-to-batch: $R_T=400$, $T=2500$. (d) What happens to the average play of two no-regret learners in a zero-sum game?",
        "**(a)** $2\\sqrt{TK\\ln K}=2\\sqrt{5000\\cdot20\\cdot2.996}=1095$, about $0.22$ per round.",
        "**(b)** $\\hat\\ell=\\frac{1}{0.05}=20$: unbiased (it is $20$ with probability $0.05$, else $0$, mean $1$) but with high variance, which is why exploration keeps probabilities from becoming too small.",
        "**(c)** The averaged iterate has expected excess risk at most $\\frac{R_T}T=\\frac{400}{2500}=0.16$ on i.i.d. data.",
        "**(d)** Their time-averaged strategies converge to a minimax equilibrium, with the value error bounded by $\\frac{R_T}{T}$ (which shrinks like $\\frac1{\\sqrt T}$); the last iterates may keep cycling.",
      ),
    ],
    "fairness-in-machine-learning-definitions-impossibility-mitigation": [
      fr(
        "(a) A hiring model selects $20\\%$ of group $A$ and $40\\%$ of group $B$: apply the four-fifths rule. (b) PPV $=0.8$ and FNR $=0.25$ in both groups with base rates $0.2$ and $0.4$: what are the FPRs? (c) Why does \"remove the protected attribute\" not guarantee fairness? (d) What does a group-specific threshold change?",
        "**(a)** The ratio is $\\frac{0.20}{0.40}=0.5<0.8$, so the rule flags adverse impact (it is a screening heuristic that triggers scrutiny).",
        "**(b)** $\\text{FPR}=\\frac p{1-p}\\frac{1-\\text{PPV}}{\\text{PPV}}(1-\\text{FNR})$: $\\frac{0.2}{0.8}\\cdot\\frac{0.2}{0.8}\\cdot0.75=0.047$ and $\\frac{0.4}{0.6}\\cdot0.25\\cdot0.75=0.125$: equal PPV and FNR force unequal false positive rates.",
        "**(c)** Other features (zip code, school, purchases) are correlated with the attribute and act as proxies, so the model can reconstruct it and reproduce the bias in the labels.",
        "**(d)** It applies different cutoffs to the scores of different groups, which can equalize true (or false) positive rates exactly, usually at some cost in overall accuracy and with the legal and ethical concerns of treating groups differently.",
      ),
      fr(
        "(a) Describe the predictive-policing feedback loop with $60\\%$ of recorded arrests in neighborhood $1$. (b) Individual fairness: two applicants at distance $0.1$ receive scores $0.9$ and $0.6$; is the condition met? (c) What is multicalibration? (d) Why can enforcing a fairness criterion lower accuracy?",
        "**(a)** Patrols follow the records, so neighborhood $1$ gets $60\\%$ of the patrols and records about $60\\%$ of the new arrests even if true crime is equal; the data confirm the allocation, and the initial bias is never corrected because labels depend on the system's own decisions.",
        "**(b)** No: $|0.9-0.6|=0.3>0.1=d(x,x')$, so the Lipschitz condition is violated.",
        "**(c)** Calibration of the scores on every subgroup from a rich family of (intersecting) groups, so that overprediction for one subgroup cannot cancel underprediction for another.",
        "**(d)** The unconstrained optimum maximizes accuracy; adding a constraint (equal rates, equal calibration) shrinks the feasible set, so the best constrained classifier is usually less accurate overall, and the accuracy-fairness Pareto frontier shows the trade-off (though sometimes constraints correct biased labels and cost little).",
      ),
    ],
  });
})();
