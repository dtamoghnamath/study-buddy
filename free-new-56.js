// Free-response questions for guides added after the first library (batch 56: computer science, undergraduate, machine learning introduction).

(() => {

  Object.assign(FREE_RESPONSE, {
    "supervised-learning-basics-loss-knn-perceptron": [
      fr(
        "A test set of $1000$ emails gives $TP=30$, $FP=10$, $FN=30$, $TN=930$. (a) Compute accuracy, precision, recall and $F1$. (b) What accuracy does a classifier that always predicts \"not spam\" achieve, and what does that show? (c) Raising the decision threshold would change precision and recall how? (d) A learner picks the best of $2^{20}$ rules using $5000$ examples. With confidence $99\\%$, how large can the gap between true and training error be?",
        "**(a)** Accuracy $=\\frac{30+930}{1000}=96\\%$. Precision $=\\frac{30}{40}=0.75$. Recall $=\\frac{30}{60}=0.50$. $F1=\\frac{2(0.75)(0.5)}{1.25}=0.60$.",
        "**(b)** There are $60$ spam and $940$ non-spam emails, so predicting \"not spam\" for everything is correct for $940$: $94\\%$ accuracy, with recall $0$. The $96\\%$ of the real classifier is only two points above this trivial baseline, so accuracy alone overstates its value; recall and precision tell the real story.",
        "**(c)** A higher threshold labels fewer emails as spam, so those that are labeled are more likely truly spam (precision tends to rise), but more real spam is missed (recall falls).",
        "**(d)** The gap is at most $\\sqrt{\\frac{\\ln|\\mathcal H|+\\ln(1/\\delta)}{2n}}=\\sqrt{\\frac{20\\ln2+\\ln100}{10{,}000}}=\\sqrt{\\frac{13.86+4.61}{10{,}000}}=0.043$, about $4.3$ percentage points.",
      ),
      fr(
        "(a) Classify the query $(3,1.5)$ by k-NN for $k=1$, $3$ and $5$, with class A at $(1,1),(2,1),(1,3)$ and class B at $(4,3),(5,5),(4,5)$. What happens for $k=6$? (b) If the perceptron's data have radius $R=5$ and margin $\\gamma=0.5$, how many mistakes can it make at most? What if the margin doubles? (c) Why must features be scaled for k-NN? (d) Why is evaluating on the training set misleading?",
        "**(a)** Distances from $(3,1.5)$: $(2,1)$ A $1.12$; $(4,3)$ B $1.80$; $(1,1)$ A $2.06$; $(1,3)$ A $2.5$; $(4,5)$ B $3.64$; $(5,5)$ B $4.03$. With $k=1$: A. With $k=3$ (A, B, A): A. With $k=5$ (A, B, A, A, B): A, $3$ to $2$. With $k=6$ all points vote: $3$ A and $3$ B, a **tie** (an odd $k$ avoids ties in two-class problems).",
        "**(b)** At most $\\left(\\frac{R}{\\gamma}\\right)^2=\\left(\\frac{5}{0.5}\\right)^2=100$ mistakes. If the margin doubles to $1$, the bound becomes $25$: a larger margin gives a faster guaranteed convergence.",
        "**(c)** k-NN uses distances, so a feature with a large numeric range (income in dollars) swamps one with a small range (age in years), and the \"nearest\" neighbors are determined almost entirely by it. Standardizing each feature to mean $0$ and standard deviation $1$ makes them contribute comparably.",
        "**(d)** The model was fitted to the training examples, so it may have memorized them (k-NN with $k=1$ scores $100\\%$ on its own training data), and the training error is biased downward. Only data not used in training can show how the model will do on new examples.",
      ),
    ],
    "linear-and-logistic-regression-gradient-descent-training": [
      fr(
        "Minimize $f(w)=(w-3)^2$ by gradient descent from $w=0$. (a) Compute the first four iterates for $\\eta=0.25$. (b) What happens for $\\eta=0.5$ and for $\\eta=1$? (c) For which learning rates does it converge? (d) With an L2 penalty $\\lambda=0.1$ and $\\eta=0.05$, by what factor are the weights shrunk each step?",
        "**(a)** The gradient is $2(w-3)$ and the update $w\\leftarrow w-\\eta\\cdot2(w-3)$. With $\\eta=0.25$: $w_1=0+0.25\\cdot6=1.5$; $w_2=1.5+0.25\\cdot3=2.25$; $w_3=2.25+0.25\\cdot1.5=2.625$; $w_4=2.625+0.25\\cdot0.75=2.8125$. The error halves each step.",
        "**(b)** With $\\eta=0.5$ the update is $w\\leftarrow w-(w-3)=3$: the minimum is reached in **one step**. With $\\eta=1$: $w_1=6$ (overshoots by the full distance), $w_2=0$, $w_3=6$, and so on: it oscillates forever, neither converging nor diverging.",
        "**(c)** The error is multiplied by $(1-2\\eta)$ each step, so convergence requires $|1-2\\eta|<1$, that is $0<\\eta<1$ (matching $\\eta<2/L$ with curvature $L=2$). For $\\eta>1$ it diverges.",
        "**(d)** Each step multiplies the weights by $1-2\\eta\\lambda=1-2(0.05)(0.1)=0.99$ before the usual gradient step: a $1\\%$ shrinkage (weight decay).",
      ),
      fr(
        "A logistic regression model has $w=1.5$, $b=-3$ for one feature $x$, and the data are $x=1,2,3,4$ with labels $0,0,1,1$. (a) Compute the predicted probabilities. (b) Compute the cross-entropy loss and the gradient with respect to $w$ and $b$. (c) Where is the decision boundary, and by what factor does a unit increase of $x$ multiply the odds? (d) Why does the logistic gradient equal $(p-y)x$?",
        "**(a)** $z=1.5x-3=-1.5,0,1.5,3$, so $p=\\sigma(z)=0.182,0.500,0.818,0.953$.",
        "**(b)** The loss is $-\\frac14[\\ln(1-0.182)+\\ln(1-0.5)+\\ln0.818+\\ln0.953]=\\frac14[0.201+0.693+0.201+0.048]=0.286$. The gradient is $\\frac{\\partial L}{\\partial w}=\\frac14\\sum(p_i-y_i)x_i=0.111$ and $\\frac{\\partial L}{\\partial b}=\\frac14\\sum(p_i-y_i)=0.113$. Both are small and positive, so gradient descent would slightly lower $w$ and $b$: the model is already close to a good fit.",
        "**(c)** The boundary is where $p=0.5$, i.e. $1.5x-3=0$, so $x=2$. A unit increase of $x$ multiplies the odds by $e^{1.5}=4.48$.",
        "**(d)** For one example with $p=\\sigma(z)$ the derivative of the cross-entropy with respect to $z$ is $-\\left[\\frac yp-\\frac{1-y}{1-p}\\right]p(1-p)=-[y(1-p)-(1-y)p]=p-y$, because $\\sigma'(z)=p(1-p)$ cancels the denominators. Since $z=wx+b$, the chain rule gives $\\frac{\\partial\\ell}{\\partial w}=(p-y)x$.",
      ),
    ],
    "decision-trees-entropy-information-gain-random-forests": [
      fr(
        "A node contains $8$ examples: $3$ positive and $5$ negative. A split on feature $A$ gives a left child with $2$ positive and $1$ negative and a right child with $1$ positive and $4$ negative. (a) Compute the entropy of the node and of each child. (b) Compute the information gain. (c) Compute the Gini impurity of the parent. (d) Why might a greedy tree miss the XOR function?",
        "**(a)** Parent: $H=-\\frac38\\log_2\\frac38-\\frac58\\log_2\\frac58=0.954$ bits. Left $(2,1)$: $H=0.918$. Right $(1,4)$: $H=0.722$.",
        "**(b)** The weighted child entropy is $\\frac38(0.918)+\\frac58(0.722)=0.344+0.451=0.795$, so the gain is $0.954-0.795=0.159$ bits.",
        "**(c)** $G=1-\\left(\\frac38\\right)^2-\\left(\\frac58\\right)^2=1-0.141-0.391=0.469$.",
        "**(d)** For $y=x_1\\oplus x_2$, splitting on either feature alone leaves each child with one $0$ and one $1$, so its entropy is $1$ and the information gain is $0$. A greedy algorithm that looks only one split ahead sees no benefit and may stop or choose arbitrarily, although two levels of splits would classify the data perfectly.",
      ),
      fr(
        "(a) A bootstrap sample of size $50$ is drawn with replacement. What fraction of the distinct examples does it contain on average, and how many examples are out-of-bag? (b) Trees in a forest each have variance $1$ and pairwise correlation $0.4$. What is the variance of the average of $50$ trees? Of $1000$? Why can't more trees help beyond a point, and what reduces the floor? (c) How does gradient boosting differ from a random forest? (d) Why is information gain misleading for an ID-like feature?",
        "**(a)** The chance that a given example is never drawn is $\\left(1-\\frac1{50}\\right)^{50}=0.364$, so the sample contains on average $1-0.364=63.6\\%$ of the distinct examples, about $32$ of the $50$, and about $18$ examples are **out-of-bag** for that tree. Out-of-bag predictions give a free estimate of generalization error.",
        "**(b)** The variance is $\\rho\\sigma^2+\\frac{1-\\rho}{B}\\sigma^2$. For $B=50$: $0.4+\\frac{0.6}{50}=0.412$. For $B=1000$: $0.4+0.0006=0.4006$. The term $\\rho\\sigma^2=0.4$ is a **floor** that no number of trees can remove, because the trees make correlated errors. Random feature subsets (and other randomization) lower $\\rho$ and therefore the floor.",
        "**(c)** A random forest trains **independent** deep trees on bootstrap samples and **averages** them, which reduces **variance**. Gradient boosting trains **small** trees **sequentially**, each fitted to the errors (residuals) of the ensemble so far, which reduces **bias**; it can overfit if run for too many rounds or with a large learning rate.",
        "**(d)** An ID feature has a unique value for every example, so splitting on it creates a pure leaf for each example: the information gain is the maximum possible, yet the split says nothing about new examples (their IDs have never been seen). Such features must be excluded, or the gain normalized (gain ratio).",
      ),
    ],
    "overfitting-validation-learning-curves-hyperparameters": [
      fr(
        "A data set has $5000$ examples. (a) With $10$-fold cross-validation, how many examples are in each validation fold and each training set, and how many trainings are needed? (b) A model scores $84\\%$ on a test set of $500$. Give a $95\\%$ confidence interval. (c) Two models score $84\\%$ and $85.5\\%$ on that set; is the difference meaningful? (d) A learning curve shows training accuracy $99\\%$ and validation accuracy $82\\%$, with a persistent gap as the training set grows. Diagnose it and suggest two remedies.",
        "**(a)** Each validation fold has $\\frac{5000}{10}=500$ examples and each training set $4500$. Ten trainings are needed, each model validated on a different fold.",
        "**(b)** The standard error is $\\sqrt{\\frac{0.84\\times0.16}{500}}=0.0164$, so a $95\\%$ interval is $84\\%\\pm1.96\\times1.64\\%=84\\%\\pm3.2\\%$, from about $80.8\\%$ to $87.2\\%$.",
        "**(c)** No. The difference of $1.5$ points is smaller than the interval half-width of $3.2$ points for each model (and the standard error of the difference is about $2.3$ points). On this test set the two models cannot be reliably told apart; a larger test set or repeated experiments are needed.",
        "**(d)** The large gap indicates **high variance (overfitting)**: the model fits the training data much better than new data. Remedies: add **regularization** or reduce the model's complexity (fewer features, shallower trees), and/or collect **more training data**. (If both errors were high and close together, the problem would be high bias.)",
      ),
      fr(
        "(a) Validation losses over $8$ epochs are $0.80,0.55,0.43,0.38,0.37,0.39,0.42,0.47$. When does early stopping stop with a patience of $2$, and which weights are kept? (b) Identify the data leakage: a team standardizes all $10{,}000$ rows, then splits $80/20$ and trains; features are also selected using the correlation with the label over all rows. (c) A time-series model is validated with a random split. What is wrong? (d) With $2$ important hyperparameters among $5$, compare a $4$-value grid with $64$ random samples.",
        "**(a)** The lowest validation loss is $0.37$ at epoch $5$. After it the loss does not improve at epochs $6$ and $7$, so with a patience of $2$ training stops after epoch $7$ and the weights **from epoch $5$** are restored.",
        "**(b)** Two leaks: (1) the mean and standard deviation used for standardizing were computed using the test rows too (compute them on the training rows only, then apply them to the test rows); (2) selecting features by their correlation with the label over **all** rows uses the test labels, which makes the test accuracy optimistic. Feature selection must be done inside the training data only (inside each cross-validation fold).",
        "**(c)** A random split puts later observations in the training set and earlier ones in the test set, so the model effectively sees the future and the autocorrelation between neighboring times leaks information. The test data must come **after** the training data (and cross-validation should be done with forward-chaining splits).",
        "**(d)** The grid has $4^5=1024$ points but only $4$ distinct values of each important hyperparameter; $64$ random samples try $64$ distinct values of each important one. For a smaller budget ($64$ trials versus $1024$) random search explores the important dimensions far more densely, which is why it often matches or beats a grid when only a few hyperparameters matter.",
      ),
    ],
  });
})();
