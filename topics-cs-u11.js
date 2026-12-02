// Built-in topics (Computer Science, undergraduate, batch 11: machine learning introduction):
// supervised learning basics, linear and logistic regression by gradient descent, decision trees,
// overfitting and validation.
(() => {
  const { chart, text, line, rect, circle } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const block = (language, ...lines) => "```" + language + "\n" + lines.join("\n") + "\n```";
  const python = (...lines) => block("python", ...lines);

  TOPICS.push(
    {
      id: "supervised-learning-basics-loss-knn-perceptron",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "Supervised Learning Basics: Loss, k-Nearest Neighbors and the Perceptron",
      keywords: ["supervised learning from labeled examples", "empirical risk minimization", "loss function and hypothesis class", "k nearest neighbors classifier", "perceptron learning algorithm", "confusion matrix precision recall f1", "accuracy paradox with imbalanced classes", "training set versus test set", "generalization bound for a finite hypothesis class", "classification versus regression in machine learning", "what is machine learning", "what is supervised learning", "what is k nearest neighbors", "what is a perceptron", "what is a confusion matrix", "what is precision and recall"],
      intro: [
        "**Machine learning** builds programs that improve at a task from **data** instead of from rules written by hand. In **supervised learning** the data are **labeled examples** $(x_1,y_1),\\dots,(x_n,y_n)$: each $x_i$ is a **feature vector** describing an object (the pixel values of an image, the words of an email) and $y_i$ is the correct **label** (\"cat\", \"spam\", or a number such as a house price). The goal is a function $f$ that predicts the label of **new**, unseen objects.",
        "If the label is a category the task is **classification**; if it is a number, **regression**. The learner searches a **hypothesis class** $\\mathcal H$ (all the functions it is allowed to consider, such as all lines, or all trees of depth $3$) for the function that does best on the training data according to a **loss function** $\\ell(f(x),y)$ measuring the cost of an error. Choosing the function with the smallest average training loss is **empirical risk minimization** (ERM).",
        "The real aim is not to do well on the training data but to **generalize**: to do well on future data drawn from the same source. Everything in machine learning (validation, regularization, model choice) serves that goal.",
      ],
      key: [
        "**Loss functions:** squared error $(f(x)-y)^2$ for regression; **0-1 loss** (1 if wrong, 0 if right) for classification; **cross-entropy** for probabilistic classifiers.",
        "**Empirical risk:** $\\hat R(f)=\\frac1n\\sum_i\\ell(f(x_i),y_i)$, the average loss on the training set. **True risk:** the expected loss on new data, which we can only estimate on a separate **test set**.",
        "**k-nearest neighbors (k-NN):** to classify a new point, find the $k$ closest training points (usually by Euclidean distance) and take a majority vote. There is no training step: the data **are** the model.",
        "**Perceptron:** a linear classifier $\\hat y=\\text{sign}(w\\cdot x+b)$ trained by going through the examples and, whenever one is misclassified, updating $w\\leftarrow w+yx$ and $b\\leftarrow b+y$.",
        "**Confusion matrix:** counts of true positives (TP), false positives (FP), false negatives (FN) and true negatives (TN). **Accuracy** $=\\frac{TP+TN}{n}$, **precision** $=\\frac{TP}{TP+FP}$, **recall** $=\\frac{TP}{TP+FN}$, **F1** $=\\frac{2PR}{P+R}$.",
        "**Data splits:** a **training set** to fit the model and a **test set**, touched only at the end, to estimate how well it generalizes. Examples are assumed **independent and identically distributed** (i.i.d.).",
      ],
      theory: [
        "**Why ERM can work (and when it fails).** If the hypothesis class is small and the training set is large, a function with low training loss is very likely to have low true loss. For a **finite** class $\\mathcal H$ and a loss between $0$ and $1$, with probability at least $1-\\delta$, every $f\\in\\mathcal H$ satisfies $R(f)\\leq\\hat R(f)+\\sqrt{\\frac{\\ln|\\mathcal H|+\\ln(1/\\delta)}{2n}}$. The bigger the class, the larger the gap; a class rich enough to memorize the data can have zero training loss and no generalization.",
        "**Metrics must match the problem.** When classes are imbalanced (fraud is rare), **accuracy can be misleading**: a classifier that always predicts \"not fraud\" is $99.9\\%$ accurate and useless. Precision and recall expose the trade-off: raising the decision threshold increases precision (fewer false alarms) and lowers recall (more misses). The right balance depends on the cost of each kind of error.",
        "**k-NN and the choice of $k$.** With $k=1$ the classifier fits the training data perfectly (every training point is its own neighbor), and its boundary is jagged: low bias, high variance. A large $k$ smooths the boundary (high bias, low variance); $k=n$ always predicts the majority class. $k$ is a **hyperparameter** chosen by validation. k-NN suffers from the **curse of dimensionality**: in many dimensions all points are almost equally far apart, so \"nearest\" loses meaning, and distances depend on feature **scales**, so features must be standardized.",
        "**The perceptron and linear separability.** If some line separates the two classes with a margin, the perceptron finds one after a **finite** number of mistakes; if the data are not linearly separable, it never settles. This simple algorithm is the ancestor of neural networks, and its limits (it cannot learn XOR) motivated multi-layer networks.",
      ],
      proofs: [
        "**k-NN on a small example.** Training points: class A at $(1,1),(1,2),(2,2)$; class B at $(4,4),(5,4),(5,5)$. Classify the query $q=(3,2.5)$. Euclidean distances: to $(2,2)$ is $\\sqrt{1+0.25}=1.12$ (A); to $(4,4)$ is $\\sqrt{1+2.25}=1.80$ (B); to $(1,2)$ is $\\sqrt{4+0.25}=2.06$ (A); to $(1,1)$ and $(5,4)$ about $2.5$. With $k=3$ the neighbors are A, B, A: the vote is $2$ to $1$ and the prediction is **A**. With $k=1$ it is also A; with $k=5$ the neighbors include $(1,1)$ (A) and $(5,4)$ (B), giving $3$ to $2$: still A.",
        "**The perceptron on one dimension.** Data: $x=1$ with $y=-1$, $x=4$ with $y=+1$, $x=2$ with $y=-1$, $x=5$ with $y=+1$. Start $w=0$, $b=0$. A point is a mistake if $y(wx+b)\\leq0$. Epoch $1$: $x=1$: mistake, $w=-1$, $b=-1$. $x=4$: $1\\cdot(-4-1)<0$, mistake, $w=3$, $b=0$. $x=2$: $-1\\cdot(6)<0$, mistake, $w=1$, $b=-1$. $x=5$: $1\\cdot4>0$, fine. Epoch $2$: three more mistakes give $w=2$, $b=-2$. Epoch $3$: one mistake at $x=1$ gives $w=1$, $b=-3$. Epoch $4$: no mistakes. The final rule $\\text{sign}(x-3)$ separates the classes after $7$ mistakes in total.\n" + python("def perceptron(data, epochs=10):", "    w, b = 0, 0", "    for _ in range(epochs):", "        mistakes = 0", "        for x, y in data:", "            if y * (w * x + b) <= 0:", "                w, b = w + y * x, b + y", "                mistakes += 1", "        if mistakes == 0:", "            break", "    return w, b", "", "print(perceptron([(1, -1), (4, 1), (2, -1), (5, 1)]))   # (1, -3)"),
        "**Why the perceptron converges.** Suppose every example has $\\|x\\|\\leq R$ and some unit vector $u$ separates the data with margin $\\gamma$: $y\\,(u\\cdot x)\\geq\\gamma$. After $M$ mistakes, $u\\cdot w\\geq M\\gamma$ (each update adds at least $\\gamma$), while $\\|w\\|^2\\leq MR^2$ (an update on a mistake cannot add more than $R^2$ to the squared length). Since $u\\cdot w\\leq\\|w\\|$, we get $M\\gamma\\leq\\sqrt M\\,R$, so $M\\leq\\left(\\frac R\\gamma\\right)^2$. The number of mistakes depends on the margin, not on the number of examples or the dimension.",
        "**Metrics from a confusion matrix.** A test set of $1000$ emails gives $TP=40$, $FP=10$, $FN=20$, $TN=930$. Accuracy $=\\frac{970}{1000}=97\\%$; precision $=\\frac{40}{50}=0.80$; recall $=\\frac{40}{60}=0.667$; $F1=\\frac{2(0.8)(0.667)}{1.467}=0.727$. In this data $60$ of the $1000$ emails are spam. A classifier that **always** predicts \"not spam\" gets the $940$ ordinary emails right and misses all $60$ spam: $94\\%$ accuracy with recall $0$. So $97\\%$ looks impressive, but the useful comparison is against that $94\\%$ baseline and the recall of $0.667$.",
        "**A generalization bound in numbers.** A learner picks the best of $|\\mathcal H|=10^6$ rules using $n=10{,}000$ examples. With confidence $95\\%$ ($\\delta=0.05$), the true error is at most the training error plus $\\sqrt{\\frac{\\ln10^6+\\ln20}{20{,}000}}=\\sqrt{\\frac{13.8+3.0}{20{,}000}}=0.029$. Ten times fewer examples would make the gap $0.092$; a class of $10^{12}$ rules would raise it only to $0.039$. The bound grows only with the **logarithm** of the class size, but shrinks only like $1/\\sqrt n$.",
        "**The cost of k-NN.** Classifying one query requires computing the distance to all $n$ training points in $d$ dimensions: $O(nd)$ time. For $n=10^6$ and $d=100$ that is $10^8$ operations per prediction, so k-NN is slow at prediction time; indexing structures (such as k-d trees) help in low dimensions but little in high ones, where approximate methods are used.",
      ],
      example: [
        "**Spam filtering.** Features: counts of words in the email; label: spam or not. A model trained on thousands of labeled emails predicts the label of new ones, and a threshold trades missed spam against wrongly filtered good mail.",
        "**Recommending by similarity.** To suggest a film, k-NN finds the $k$ users with the most similar rating histories and averages what they liked: neighbors are \"people like you\".",
        "**Medical screening.** A test for a rare disease ($1\\%$ prevalence) with $95\\%$ sensitivity and $95\\%$ specificity has precision only $\\frac{0.95\\times0.01}{0.95\\times0.01+0.05\\times0.99}=16\\%$: most positives are false alarms, because the disease is rare.",
      ],
      mistakes: [
        "Evaluating a model on the data it was trained on, which says nothing about generalization.",
        "Reporting accuracy alone on imbalanced data without comparing it with the majority-class baseline.",
        "Using k-NN with unscaled features, so that the feature with the largest numeric range dominates the distance.",
        "Choosing $k$ (or any hyperparameter) by looking at the test set.",
        "Assuming that more complex hypothesis classes are always better; they can memorize noise.",
        "Forgetting that the perceptron never terminates if the data are not linearly separable.",
      ],
      formulas: [
        "empirical risk $\\hat R(f)=\\frac1n\\sum_i\\ell(f(x_i),y_i)$",
        "precision $=\\frac{TP}{TP+FP}$; recall $=\\frac{TP}{TP+FN}$; $F1=\\frac{2PR}{P+R}$",
        "perceptron update on a mistake: $w\\leftarrow w+yx$, $b\\leftarrow b+y$; mistakes $\\leq(R/\\gamma)^2$",
        "finite class bound: $R\\leq\\hat R+\\sqrt{\\frac{\\ln|\\mathcal H|+\\ln(1/\\delta)}{2n}}$",
        "k-NN prediction cost: $O(nd)$ per query",
      ],
      deep: {
        intro: [
          "**VC dimension.** For infinite hypothesis classes (all lines in the plane), the size of the class is replaced by the **Vapnik-Chervonenkis dimension**: the largest number of points the class can label in every possible way (**shatter**). Lines in the plane have VC dimension $3$; the generalization gap is about $\\sqrt{d_{VC}/n}$ up to logarithmic factors. A class with finite VC dimension is learnable with enough data.",
          "**Margins and support vector machines.** Among all separating lines, a **support vector machine** picks the one with the **largest margin**, which gives a better generalization guarantee, and with the **kernel trick** it can separate data that are not linearly separable by implicitly mapping them to a high-dimensional space.",
          "**No free lunch.** No learning algorithm is best for all problems: averaged over all possible data-generating processes, every algorithm has the same performance. Learning works only because real problems have structure (smoothness, sparsity, locality) that our assumptions (**inductive bias**) exploit.",
        ],
        key: [
          "**VC dimension:** capacity of a class; lines in the plane: $3$.",
          "**SVM:** maximize the margin; kernels give nonlinear boundaries.",
          "**Inductive bias:** the assumptions that make learning possible.",
        ],
        example: [
          "**Shattering.** Three points in general position can be labeled in all $2^3=8$ ways by lines; four points (such as an XOR pattern) cannot, so lines have VC dimension $3$.",
          "**Margin.** If the data have margin $\\gamma$ and radius $R$, the perceptron bound $(R/\\gamma)^2$ falls as the margin grows: doubling the margin cuts the worst-case mistakes by a factor of $4$.",
          "**Inductive bias.** k-NN assumes that nearby points have similar labels; a linear model assumes the labels change smoothly along a direction; a tree assumes the label depends on a few feature thresholds.",
        ],
        mistakes: [
          "Treating the VC bound as a tight prediction of test error; it is usually loose.",
          "Expecting a kernel to fix poor features without tuning its parameters.",
          "Believing one algorithm will win on every data set.",
        ],
        formulas: [
          "VC dimension of lines in the plane: $3$",
          "kernel trick: replace $x\\cdot x'$ by $K(x,x')$",
          "no free lunch: no algorithm dominates over all problems",
        ],
      },
      quiz: [
        mc("Basics", "In supervised learning the training data consist of", "labeled examples (features and the correct label)", ["unlabeled data only", "rules written by hand", "only test data"], "$(x_i,y_i)$ pairs."),
        mc("Basics", "Classification predicts", "a category; regression predicts a number", ["a number; regression predicts a category", "nothing", "a function"], "The type of the label."),
        mc("Key ideas", "Empirical risk minimization chooses the function with", "the smallest average loss on the training data", ["the smallest test loss", "the most parameters", "the fewest examples"], "Then we hope it generalizes."),
        mc("Key ideas", "The perceptron updates its weights when it", "misclassifies an example", ["classifies correctly", "finishes an epoch", "sees a new feature"], "$w\\leftarrow w+yx$."),
        mc("Worked examples", "For $TP=40$, $FP=10$, $FN=20$, $TN=930$, the recall is", "$0.667$", ["$0.8$", "$0.97$", "$0.5$"], "$40/(40+20)$."),
        mc("Worked examples", "In the k-NN example with $k=3$ the query $(3,2.5)$ is classified as", "A", ["B", "a tie", "unknown"], "Neighbors A, B, A."),
        mc("Worked examples", "The 1D perceptron example makes how many mistakes in total before converging?", "$7$", ["$4$", "$16$", "$1$"], "$3+3+1$.", true),
        mc("Theory and proofs", "The perceptron mistake bound is", "$(R/\\gamma)^2$, independent of the number of examples", ["$n^2$", "$R\\gamma$", "$2^d$"], "It depends on the margin."),
        mc("Theory and proofs", "The finite-class generalization gap grows with", "$\\sqrt{\\ln|\\mathcal H|/n}$", ["$|\\mathcal H|$ linearly", "$n^2$", "nothing"], "Logarithmically in the class size."),
        mc("Theory and proofs", "The curse of dimensionality hurts k-NN because", "in many dimensions all points are nearly equally far apart", ["there are too few neighbors", "distances become negative", "$k$ must be zero"], "\"Nearest\" loses meaning.", true),
        mc("Common mistakes", "A classifier that always predicts the majority class on a $94\\%$-negative data set has accuracy", "$94\\%$ while catching no positives", ["$50\\%$", "$6\\%$", "$100\\%$"], "Compare against this baseline."),
        mc("Common mistakes", "Choosing $k$ for k-NN using the test set", "leaks test information and overstates performance", ["is the correct method", "prevents overfitting", "is required"], "Use a validation set."),
        mc("Common mistakes", "k-NN needs feature scaling because", "a feature with a large numeric range dominates the distance", ["it uses probabilities", "it has no distance", "it sorts the labels"], "Standardize the features.", true),
        mc("Quick reference", "F1 is the", "harmonic mean of precision and recall", ["sum of precision and recall", "accuracy", "the false positive rate"], "$2PR/(P+R)$."),
        mc("Quick reference", "Raising the decision threshold usually", "raises precision and lowers recall", ["raises both", "lowers both", "changes neither"], "Fewer, surer positives."),
      ],
    },
    {
      id: "linear-and-logistic-regression-gradient-descent-training",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "Linear and Logistic Regression: Gradient Descent Training",
      keywords: ["gradient descent for fitting a model", "learning rate and convergence", "stochastic gradient descent and mini batches", "linear regression trained by gradient descent", "logistic regression with cross entropy loss", "sigmoid function and decision boundary", "convex loss and global minimum", "feature scaling for gradient descent", "softmax for multiclass classification", "l2 regularization gradient update", "what is gradient descent", "how does gradient descent work", "what is a learning rate", "what is stochastic gradient descent", "what is cross entropy loss", "what is the sigmoid function"],
      intro: [
        "The simplest and most important models in machine learning are **linear**: the prediction is a weighted sum of the features, $\\hat y=w\\cdot x+b$. For **regression** that sum is the prediction itself; for **classification** it is passed through the **sigmoid** to give a probability, which is **logistic regression**. They are fast, interpretable, and the building blocks of neural networks, where each unit computes a linear sum followed by a nonlinearity.",
        "How do we find good weights? We define a **loss** that measures the model's errors on the training data and then lower it step by step by **gradient descent**: compute the gradient (the direction of steepest increase of the loss) and move the weights a small distance in the **opposite** direction. The same idea trains models with billions of parameters.",
        "Statisticians solve linear regression exactly with a formula (least squares). Gradient descent is the machine-learning alternative that works for every differentiable model, including those with no formula, and scales to huge data sets, which is why it dominates modern practice.",
      ],
      key: [
        "**Linear regression:** minimize the mean squared error $L(w,b)=\\frac1n\\sum_i(w\\cdot x_i+b-y_i)^2$. Its gradient is $\\nabla_wL=\\frac2n\\sum_i(\\hat y_i-y_i)x_i$.",
        "**Gradient descent:** repeat $w\\leftarrow w-\\eta\\,\\nabla_wL$, where $\\eta>0$ is the **learning rate**. Too small is slow; too large diverges.",
        "**Logistic regression:** $p=\\sigma(w\\cdot x+b)$ with $\\sigma(z)=\\frac1{1+e^{-z}}$, trained to minimize the **cross-entropy** (log) loss $-\\frac1n\\sum_i[y_i\\ln p_i+(1-y_i)\\ln(1-p_i)]$. The gradient is $\\frac1n\\sum_i(p_i-y_i)x_i$: the same form as for linear regression.",
        "**Decision boundary:** logistic regression predicts class $1$ when $p>0.5$, that is when $w\\cdot x+b>0$: the boundary is a straight line (or hyperplane). The odds $\\frac p{1-p}=e^{w\\cdot x+b}$ are multiplied by $e^{w_j}$ for each unit increase of feature $j$.",
        "**Stochastic and mini-batch gradient descent:** use the gradient of a **single example** or a small **batch** instead of the whole data set at each step: noisy but much cheaper, and it scales to millions of examples.",
        "**Regularization:** add a penalty $\\lambda\\|w\\|^2$ to the loss to keep the weights small; the update becomes $w\\leftarrow(1-2\\eta\\lambda)w-\\eta\\nabla L$ (**weight decay**).",
        "**Feature scaling:** standardizing features (zero mean, unit variance) makes the loss surface rounder and gradient descent converge much faster.",
      ],
      theory: [
        "**Convexity guarantees success.** Both the squared-error loss of a linear model and the cross-entropy loss of logistic regression are **convex**: any local minimum is a global minimum, with no bad valleys to get stuck in. For a small enough learning rate, gradient descent converges to the optimum. Neural-network losses are not convex, yet gradient descent still works well in practice.",
        "**Choosing the learning rate.** For a loss whose curvature is at most $L$ (the largest eigenvalue of the Hessian), gradient descent converges if $\\eta<\\frac2L$, and is fastest near $\\eta=\\frac1L$. If features have very different scales, the curvature is large in some directions and tiny in others, so a safe step is tiny and progress is slow along the flat directions: standardizing the features fixes this. Practical systems use **adaptive** methods (Adam, momentum) that tune the step per parameter.",
        "**Closed form versus gradient descent.** Least squares has the **normal equations** $w=(X^\\top X)^{-1}X^\\top y$, costing $O(nd^2+d^3)$: fine for $d$ up to thousands. One epoch of gradient descent costs $O(nd)$, and stochastic methods can start improving before seeing all the data, so they win for large $n$ or $d$. Logistic regression has no closed form and is always trained iteratively (or by Newton's method).",
        "**Why cross-entropy for classification.** It is the negative **log-likelihood** of the labels under the model, so minimizing it is maximum-likelihood estimation, and it penalizes confident wrong predictions heavily ($-\\ln0.01=4.6$ for a $1\\%$ probability on the true class). Squared error on probabilities is non-convex when combined with the sigmoid and learns slowly when the model is confidently wrong.",
      ],
      proofs: [
        "**Gradient descent on a line fit.** Data $(x,y)=(1,2),(2,3),(3,5)$. The exact least-squares line is $y=1.5x+0.333$ (mean squared error $0.0556$). Start at $w=0$, $b=0$ with $\\eta=0.1$. The gradient is $\\nabla_wL=\\frac23\\sum(\\hat y-y)x=-15.33$ and $\\nabla_bL=-6.67$, so after step $1$: $w=1.533$, $b=0.667$ (loss $0.216$). After step $2$: $w=1.369$, $b=0.587$ (loss $0.067$). After step $3$: $w=1.390$, $b=0.588$ (loss $0.065$). It approaches $(1.5,0.333)$ and reaches it to three decimals after about $500$ steps, because the slope and intercept are correlated and the surface is a narrow valley.\n" + python("x, y = [1, 2, 3], [2, 3, 5]", "w, b, eta = 0.0, 0.0, 0.1", "for step in range(500):", "    errors = [(w * a + b) - c for a, c in zip(x, y)]", "    gw = 2 * sum(e * a for e, a in zip(errors, x)) / len(x)", "    gb = 2 * sum(errors) / len(x)", "    w, b = w - eta * gw, b - eta * gb", "print(round(w, 3), round(b, 3))   # 1.5 0.333"),
        "**The learning rate matters.** For $f(w)=w^2$ (gradient $2w$) the update is $w\\leftarrow w-2\\eta w=(1-2\\eta)w$. Starting at $w=1$: with $\\eta=0.1$ the multiplier is $0.8$, giving $1,0.8,0.64,0.51,\\dots$ (steady convergence). With $\\eta=0.5$ the multiplier is $0$: $w$ jumps to the minimum in one step. With $\\eta=1.1$ the multiplier is $-1.2$: $1,-1.2,1.44,-1.73,2.07,\\dots$, the steps overshoot more each time and the iteration **diverges**. The condition $|1-2\\eta|<1$ is exactly $\\eta<1$, that is $\\eta<2/L$ with curvature $L=2$.",
        "**One logistic regression step.** Data $x=1,2,3,4$ with labels $0,0,1,1$; $w=0$, $b=0$ so every $p=\\sigma(0)=0.5$ and the loss is $\\ln2=0.693$. The gradient with respect to $w$ is $\\frac14\\sum(p_i-y_i)x_i=\\frac14[0.5(1)+0.5(2)-0.5(3)-0.5(4)]=-0.5$ and with respect to $b$ it is $0$. With $\\eta=0.5$ the new weight is $w=0.25$, $b=0$, and the loss falls to $0.625$. After three steps $w=0.305$, $b=-0.148$, loss $0.600$. The weight grows positive because larger $x$ go with label $1$.",
        "**Reading logistic regression.** If the learned model is $p=\\sigma(0.8x-2.4)$, the boundary where $p=0.5$ is $0.8x-2.4=0$, that is $x=3$. For $x=4$: $z=0.8$, $p=\\sigma(0.8)=0.69$; for $x=2$: $z=-0.8$, $p=0.31$. The weight $0.8$ means each unit of $x$ multiplies the **odds** by $e^{0.8}=2.2$. A probability of $0.9$ corresponds to $z=\\ln\\frac{0.9}{0.1}=2.2$; of $0.5$ to $z=0$; of $0.12$ to $z=-2$.",
        "**Why the logistic gradient has the simple form.** With $p=\\sigma(z)$, the derivative is $\\sigma'(z)=p(1-p)$. The loss for one example is $-[y\\ln p+(1-y)\\ln(1-p)]$; by the chain rule its derivative with respect to $z$ is $-\\left[\\frac yp-\\frac{1-y}{1-p}\\right]p(1-p)=-[y(1-p)-(1-y)p]=p-y$. Hence $\\frac{\\partial\\ell}{\\partial w}=(p-y)x$. The factor $p(1-p)$ cancels, which is why cross-entropy with a sigmoid trains well even when the model is confidently wrong (a squared-error loss would give a vanishing gradient there).",
        "**Cost of one epoch.** For $n=10^6$ examples and $d=100$ features, one full-batch gradient step costs $nd=10^8$ operations. Stochastic gradient descent with batch size $100$ makes $10^4$ updates per epoch, each costing $100\\times100=10^4$ operations, and typically reaches a good solution after only a few epochs, long before a full-batch method has taken more than a handful of steps. The noise in the batches also helps escape flat regions in non-convex problems.",
        "**Regularized update.** With the penalty $\\lambda\\|w\\|^2$ and $\\lambda=0.01$, $\\eta=0.1$, each step first shrinks the weights by the factor $1-2\\eta\\lambda=0.998$ and then applies the usual gradient step. A weight that the data do not push stays near zero; a weight with strong evidence settles where the loss gradient balances the shrinkage. The result is smaller, more stable weights that overfit less.",
      ],
      example: [
        "**House prices.** Features: area, bedrooms, age. Linear regression learns a weight for each (dollars per square meter, and so on); gradient descent on standardized features converges in tens of epochs.",
        "**Click prediction.** Logistic regression on millions of sparse features (words, user attributes) predicts the probability that an ad is clicked; trained by stochastic gradient descent on streaming data, and its probabilities are used to rank ads.",
        "**Multiclass classification.** For $K$ classes the model computes $K$ scores $z_k=w_k\\cdot x+b_k$ and turns them into probabilities with the **softmax** $p_k=\\frac{e^{z_k}}{\\sum_je^{z_j}}$; scores $2,1,0$ give $0.665,0.245,0.090$.",
      ],
      mistakes: [
        "Using a learning rate so large that the loss grows or oscillates (the first sign is a loss that increases).",
        "Forgetting to scale features, so that training is extremely slow or unstable.",
        "Running gradient descent on a model whose loss was computed incorrectly; check the gradient numerically on a tiny example.",
        "Treating logistic regression's output as a perfectly calibrated probability without checking calibration.",
        "Using squared error as the loss for classification probabilities instead of cross-entropy.",
        "Stopping when the training loss stops improving without watching a validation set.",
      ],
      formulas: [
        "linear regression gradient: $\\frac2n\\sum_i(\\hat y_i-y_i)x_i$; update $w\\leftarrow w-\\eta\\nabla L$",
        "sigmoid $\\sigma(z)=\\frac1{1+e^{-z}}$; $\\sigma'(z)=\\sigma(z)(1-\\sigma(z))$",
        "cross-entropy gradient: $\\frac1n\\sum_i(p_i-y_i)x_i$",
        "gradient descent converges if $\\eta<2/L$ (curvature $L$)",
        "softmax: $p_k=\\frac{e^{z_k}}{\\sum_je^{z_j}}$",
      ],
      deep: {
        intro: [
          "**Momentum and Adam.** **Momentum** keeps a running average of past gradients so the update continues in a consistent direction and damps oscillations in narrow valleys. **Adam** also scales each parameter's step by a running estimate of its gradient's size, making training robust to the choice of learning rate; it is the default optimizer for deep learning.",
          "**Newton's method and second-order information.** Newton's method uses the **Hessian** (the matrix of second derivatives) to take steps that account for curvature, converging in very few iterations near a minimum, at a cost of $O(d^3)$ per step. Logistic regression is often trained by **IRLS** (iteratively reweighted least squares), which is Newton's method; quasi-Newton methods (L-BFGS) approximate the Hessian cheaply.",
          "**Backpropagation.** A neural network is a composition of linear maps and nonlinearities. **Backpropagation** applies the chain rule layer by layer to compute the gradient of the loss with respect to every weight in a time proportional to a single forward pass, which is what makes gradient descent on networks with billions of parameters practical.",
        ],
        key: [
          "**Momentum:** average past gradients to smooth the direction.",
          "**Newton/IRLS:** use curvature for faster convergence.",
          "**Backpropagation:** chain rule through the layers.",
        ],
        example: [
          "**Momentum.** In a narrow valley plain gradient descent zigzags across it; with momentum $0.9$ the zigzags cancel and the steps along the valley add up, often converging several times faster.",
          "**Newton on a quadratic.** For $f(w)=w^2$, a single Newton step $w\\leftarrow w-f'(w)/f''(w)=w-2w/2=0$ lands exactly on the minimum, whatever the start.",
          "**Backprop cost.** A network with $10^9$ weights needs about $2\\times10^9$ multiplications for a forward pass and about twice that for the backward pass, not $10^9$ separate derivative computations.",
        ],
        mistakes: [
          "Believing Adam always beats stochastic gradient descent with momentum; the best choice depends on the problem.",
          "Using second-order methods directly on huge models, where the Hessian cannot be stored.",
          "Forgetting that gradients can vanish or explode in deep networks without careful initialization and normalization.",
        ],
        formulas: [
          "momentum: $v\\leftarrow\\mu v-\\eta\\nabla L$; $w\\leftarrow w+v$",
          "Newton: $w\\leftarrow w-H^{-1}\\nabla L$",
          "backprop cost $\\approx$ a small constant times one forward pass",
        ],
      },
      quiz: [
        mc("Basics", "Gradient descent updates the weights by moving", "opposite to the gradient of the loss", ["along the gradient", "randomly", "to zero"], "Downhill."),
        mc("Basics", "Logistic regression outputs", "a probability between $0$ and $1$", ["any real number", "only $0$ or $1$", "a distance"], "Through the sigmoid."),
        mc("Key ideas", "The learning rate $\\eta$ controls", "the size of each step", ["the number of features", "the loss function", "the data size"], "Too large diverges."),
        mc("Key ideas", "Stochastic gradient descent uses", "the gradient of one example or a small batch per step", ["the whole data set every step", "no gradient", "second derivatives"], "Cheaper but noisier."),
        mc("Worked examples", "For $f(w)=w^2$ with $\\eta=1.1$ the iterates", "overshoot more each time and diverge", ["converge", "stay at $1$", "jump to $0$"], "The multiplier is $-1.2$."),
        mc("Worked examples", "With $p=\\sigma(0.8x-2.4)$, the decision boundary is at", "$x=3$", ["$x=0.8$", "$x=2.4$", "$x=0$"], "$0.8x-2.4=0$."),
        mc("Worked examples", "A weight of $0.8$ in logistic regression multiplies the odds by", "$e^{0.8}\\approx2.2$ per unit of the feature", ["$0.8$", "$1.8$", "$8$"], "Odds are $e^z$.", true),
        mc("Theory and proofs", "Gradient descent is guaranteed to reach the global minimum of a", "convex loss with a small enough learning rate", ["any loss", "neural-network loss always", "loss with no gradient"], "No local minima."),
        mc("Theory and proofs", "The cross-entropy gradient with a sigmoid is", "$(p-y)x$", ["$p(1-p)x$", "$(p-y)^2$", "$y/p$"], "The factor $p(1-p)$ cancels."),
        mc("Theory and proofs", "Gradient descent on a quadratic with curvature $L$ converges if", "$\\eta<2/L$", ["$\\eta>2/L$", "$\\eta=0$ only", "$\\eta>1$"], "Larger steps overshoot.", true),
        mc("Common mistakes", "If the training loss increases step after step, the likely cause is", "a learning rate that is too large", ["too much data", "too few features", "a perfect model"], "Reduce $\\eta$."),
        mc("Common mistakes", "Not scaling features makes gradient descent", "slow or unstable because the loss surface is elongated", ["faster", "exact", "unnecessary"], "Standardize first."),
        mc("Common mistakes", "For classification, squared error on probabilities is a poor choice because", "it learns slowly when the model is confidently wrong", ["it is convex", "it needs no gradient", "it is too fast"], "Use cross-entropy.", true),
        mc("Quick reference", "Softmax turns $K$ scores into", "$K$ probabilities that sum to $1$", ["one score", "a distance", "a rank"], "$e^{z_k}/\\sum_je^{z_j}$."),
        mc("Quick reference", "L2 regularization adds to the loss", "a penalty on the squared weights", ["more data", "a new feature", "noise"], "Weight decay."),
      ],
    },
    {
      id: "decision-trees-entropy-information-gain-random-forests",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "Decision Trees: Entropy, Information Gain and Random Forests",
      keywords: ["decision tree learning", "entropy and information gain", "gini impurity", "choosing the best split of a decision tree", "pruning a decision tree", "random forest ensemble", "bagging with bootstrap samples", "gradient boosted trees", "out of bag error", "feature importance in trees", "what is a decision tree", "what is a random forest", "what is information gain", "what is gradient boosting", "what is gini impurity", "how do decision trees work"],
      intro: [
        "A **decision tree** classifies an example by asking a sequence of simple questions: each internal node tests one feature (\"is the outlook sunny?\" or \"is the age above $30$?\"), each branch is an answer and each leaf gives a prediction. Trees are easy to read, handle numbers and categories, need no feature scaling and capture interactions between features, which makes them one of the most widely used model families, alone and in ensembles.",
        "Learning a tree means choosing the questions. The standard method is **greedy recursive partitioning**: at each node pick the question that makes the resulting groups as **pure** (dominated by one class) as possible, split the data, and repeat in each group until the groups are pure or too small. Purity is measured by **entropy** or **Gini impurity**, and the improvement by **information gain**.",
        "A single deep tree overfits, memorizing the training data, but averaging many randomized trees (a **random forest**) or adding trees that correct each other's errors (**gradient boosting**) gives some of the best accuracy on tabular data.",
      ],
      key: [
        "**Entropy** of a node with class proportions $p_k$: $H=-\\sum_kp_k\\log_2p_k$ (in bits). It is $0$ for a pure node and $1$ for a $50/50$ binary node.",
        "**Gini impurity:** $G=1-\\sum_kp_k^2$: $0$ for a pure node, $0.5$ for a $50/50$ binary node. It behaves much like entropy and is cheaper to compute.",
        "**Information gain** of a split $=H(\\text{parent})-\\sum_j\\frac{n_j}{n}H(\\text{child}_j)$, the reduction in entropy. The tree picks the split with the largest gain.",
        "**Continuous features:** try thresholds midway between consecutive sorted values and test \"$x\\leq t$\".",
        "**Stopping and pruning:** limit the **depth**, the minimum samples per leaf, or grow a large tree and **prune** branches that do not help on validation data.",
        "**Random forest:** train many trees, each on a **bootstrap sample** (draw $n$ examples with replacement) and considering only a random subset of features at each split; predict by majority vote. Averaging reduces variance.",
        "**Gradient boosting:** build trees one after another, each fitted to the **errors** of the ensemble so far, and add it with a small weight.",
      ],
      theory: [
        "**Greedy is not optimal.** Choosing the best split at each node, without looking ahead, usually gives good trees, but finding the **smallest** tree that fits the data is NP-complete. Greedy trees can miss splits that are useless alone but valuable together: for the XOR function $y=x_1\\oplus x_2$, neither feature alone has any information gain, yet two levels of splitting separate the classes perfectly.",
        "**Bias, variance and depth.** A shallow tree (a **stump**) has high bias: it cannot capture complex patterns. A deep tree has low bias and high variance: small changes in the data change the tree a lot, and it memorizes noise. Pruning and depth limits trade one for the other.",
        "**Why ensembles work.** The variance of the average of $B$ independent predictions each with variance $\\sigma^2$ is $\\sigma^2/B$. Trees from different bootstrap samples are not independent (correlation $\\rho$), so the variance of the average is $\\rho\\sigma^2+\\frac{1-\\rho}{B}\\sigma^2$. **Random feature selection** lowers $\\rho$, which is why a random forest beats plain bagging. Boosting works differently: it reduces **bias** by fitting residuals.",
        "**Interpretability and its limits.** A small tree can be read as a flowchart and explained to a person. A forest of hundreds of trees cannot, though **feature importance** (the average impurity reduction from splits on each feature, or the drop in accuracy when a feature is shuffled) gives a global summary. Importance measures can be biased toward features with many possible split points, and correlated features share credit.",
      ],
      proofs: [
        "**Entropy of a classic data set.** In the well-known \"play tennis\" data, $14$ days have $9$ yes and $5$ no. $H=-\\frac9{14}\\log_2\\frac9{14}-\\frac5{14}\\log_2\\frac5{14}=0.940$ bits. Splitting on **Outlook** gives: sunny ($2$ yes, $3$ no) with $H=0.971$; overcast ($4$ yes, $0$ no) with $H=0$; rain ($3$ yes, $2$ no) with $H=0.971$. The weighted average is $\\frac5{14}(0.971)+\\frac4{14}(0)+\\frac5{14}(0.971)=0.694$, so the gain is $0.940-0.694=0.247$ bits.",
        "**Choosing the root.** The gains for the four features are Outlook $0.247$, Humidity $0.152$, Wind $0.048$ and Temperature $0.029$. Outlook is the best question, so it becomes the root. The overcast branch is already pure (always yes) and becomes a leaf. The sunny branch is split again by Humidity (high humidity: no, normal humidity: yes), and the rain branch by Wind (strong wind: no, weak: yes). The tree has $5$ leaves and classifies all $14$ training days correctly.",
        "**Gini versus entropy.** For the same data $G=1-\\left(\\frac9{14}\\right)^2-\\left(\\frac5{14}\\right)^2=0.459$. For a $50/50$ node $G=0.5$ and $H=1$; for $90/10$, $G=0.18$ and $H=0.469$. Both are $0$ for pure nodes and largest for mixed ones, and they almost always choose the same splits; Gini avoids logarithms and is faster.",
        "**A split on a numeric feature.** Ages $22,25,31,38,45$ with labels no, no, yes, yes, yes. The candidate thresholds are the midpoints $23.5,28,34.5,41.5$. The threshold $28$ (age $\\leq28$ versus above) separates the classes perfectly: the left child $\\{22,25\\}$ is all no, the right child $\\{31,38,45\\}$ all yes, so the entropy drops from $0.971$ to $0$ and the gain is $0.971$. The algorithm tries every threshold in $O(n\\log n)$ time by sorting once and scanning.",
        "**The XOR problem.** Four points: $(0,0)\\to0$, $(0,1)\\to1$, $(1,0)\\to1$, $(1,1)\\to0$. Splitting on $x_1$ gives two children each with one $0$ and one $1$: entropy $1$ in each, so the gain is $0$; the same for $x_2$. A greedy algorithm sees no gain and may stop, although two levels of splits classify the data perfectly. A linear model also cannot represent XOR, so it needs feature interactions (or a deeper tree).",
        "**Bootstrap samples contain about $63\\%$ of the examples.** The chance that a given example is **not** drawn in $n$ draws with replacement is $\\left(1-\\frac1n\\right)^n\\to e^{-1}=0.368$. So each tree is trained on about $63.2\\%$ of the distinct examples. For $n=100$ the exact fraction of distinct examples is $1-0.99^{100}=63.4\\%$. The remaining $36.8\\%$ are **out-of-bag** for that tree; predicting each example using only the trees that did not see it gives a free estimate of generalization error (the **OOB error**) without a separate validation set.",
        "**Variance of a forest.** Suppose each tree's prediction has variance $\\sigma^2=1$ and the pairwise correlation between trees is $\\rho=0.3$. A forest of $B=100$ trees has variance $\\rho\\sigma^2+\\frac{1-\\rho}{B}\\sigma^2=0.3+0.007=0.307$, about $3.3$ times smaller than a single tree; adding more trees cannot go below the $0.3$ floor set by correlation. With random feature subsets making $\\rho=0.1$ the variance would be $0.109$, nine times lower than a single tree. This is why decorrelating the trees matters more than adding trees beyond a point.",
      ],
      example: [
        "**Loan approval.** A bank's tree asks about income, existing debt and credit history; the path to a leaf is a human-readable reason for the decision, useful for explaining a refusal.",
        "**Medical triage.** A small tree built from vital signs (blood pressure, age, heart rate) can be printed on a card and used without a computer; accuracy is traded for transparency.",
        "**Gradient boosting in practice.** Libraries such as XGBoost and LightGBM build thousands of small trees; they win many data-science competitions on tabular data, where they often outperform neural networks.",
      ],
      mistakes: [
        "Growing a tree until every leaf is pure and trusting its training accuracy: it has memorized the data.",
        "Using information gain with categorical features that have many values (like an ID), which looks very informative but is useless: each value is a pure leaf of one example.",
        "Believing feature importance proves causation; it only measures how much the model used the feature.",
        "Using a random forest when an explainable single tree is required, or the reverse, without considering the trade-off.",
        "Forgetting to tune depth, number of trees and learning rate on a validation set.",
        "Assuming trees extrapolate: outside the range of the training data a tree predicts the value of the nearest leaf and stays flat.",
      ],
      formulas: [
        "entropy $H=-\\sum_kp_k\\log_2p_k$; Gini $G=1-\\sum_kp_k^2$",
        "information gain $=H(\\text{parent})-\\sum_j\\frac{n_j}{n}H(\\text{child}_j)$",
        "bootstrap: a sample contains about $1-1/e=63.2\\%$ of the distinct examples",
        "forest variance $=\\rho\\sigma^2+\\frac{1-\\rho}{B}\\sigma^2$",
        "greedy splitting; finding the smallest consistent tree is NP-complete",
      ],
      deep: {
        intro: [
          "**Regression trees and the CART algorithm.** For a numeric target, each leaf predicts the **mean** of its training targets and a split is chosen to minimize the **sum of squared errors** in the two children. The CART algorithm (Breiman et al., $1984$) covers both classification and regression trees, with cost-complexity pruning that trades tree size against error.",
          "**Boosting as functional gradient descent.** Gradient boosting minimizes a loss by gradient descent **in function space**: at each round it fits a small tree to the negative gradient of the loss at the current predictions (the **residuals**, for squared error) and adds it with a learning rate. The loss can be any differentiable function (squared error, cross-entropy, a ranking loss).",
          "**Handling missing values and categories.** Trees can send examples with a missing feature down both branches with weights, or learn a default direction; modern implementations also split categorical features by grouping categories. Ensembles of trees are among the most robust methods with little preprocessing.",
        ],
        key: [
          "**CART:** classification and regression trees; leaves predict means for regression.",
          "**Boosting:** gradient descent in function space, fitting residuals.",
          "**Missing values:** default directions or weighted routing.",
        ],
        example: [
          "**Residual fitting.** If the current predictions are $[2.5,3.8,6.0]$ for true values $[3,4,5]$, the residuals are $[0.5,0.2,-1.0]$; the next tree is fitted to those residuals, and adding it with learning rate $0.1$ moves the predictions slightly toward the targets.",
          "**Squared-error split.** For targets $\\{1,2,10,11\\}$, splitting between $2$ and $10$ gives groups with means $1.5$ and $10.5$ and total squared error $0.5+0.5=1$, versus $\\approx82$ without the split.",
          "**Pruning.** A tree with $200$ leaves is reduced to $12$ by cost-complexity pruning chosen on validation data, with almost no loss in accuracy and much easier interpretation.",
        ],
        mistakes: [
          "Using a large learning rate in boosting, so the ensemble overfits quickly.",
          "Treating the number of boosting rounds as free; it must be chosen with early stopping.",
          "Assuming trees need no tuning; their depth, leaf size and ensemble size matter greatly.",
        ],
        formulas: [
          "regression leaf prediction $=$ mean of its targets; split minimizes squared error",
          "boosting update: $F\\leftarrow F+\\eta\\,h$ where $h$ fits the residuals",
          "pruning: minimize error $+\\alpha\\times(\\text{number of leaves})$",
        ],
      },
      quiz: [
        mc("Basics", "A decision tree classifies an example by", "asking a sequence of feature tests down to a leaf", ["computing distances", "multiplying weights", "sorting the data"], "Each leaf holds a prediction."),
        mc("Basics", "A pure node is one where", "all examples have the same class", ["there are no examples", "all features are equal", "the entropy is $1$"], "Entropy $0$."),
        mc("Key ideas", "Information gain measures", "the reduction in entropy produced by a split", ["the number of leaves", "the depth of the tree", "the accuracy"], "Parent minus weighted children."),
        mc("Key ideas", "A random forest reduces variance by", "averaging many trees trained on bootstrap samples with random feature subsets", ["using one deep tree", "removing features", "pruning one tree"], "Decorrelated trees."),
        mc("Worked examples", "In the play-tennis data the entropy of $9$ yes and $5$ no is about", "$0.940$ bits", ["$1$ bit", "$0$ bits", "$0.5$ bits"], "$-\\frac9{14}\\log_2\\frac9{14}-\\frac5{14}\\log_2\\frac5{14}$."),
        mc("Worked examples", "Which feature has the highest information gain in the play-tennis data?", "Outlook ($0.247$)", ["Wind ($0.048$)", "Temperature ($0.029$)", "Humidity ($0.152$)"], "So it becomes the root."),
        mc("Worked examples", "A bootstrap sample of size $n$ contains about what fraction of the distinct examples?", "$63\\%$", ["$100\\%$", "$50\\%$", "$37\\%$"], "$1-1/e$.", true),
        mc("Theory and proofs", "For the XOR function, a greedy split on either feature has information gain", "zero, though two levels separate the classes perfectly", ["the maximum", "negative", "one bit"], "Greedy can miss interactions."),
        mc("Theory and proofs", "The variance of a forest of $B$ trees with correlation $\\rho$ cannot go below", "$\\rho\\sigma^2$", ["$0$", "$\\sigma^2/B$", "$\\sigma^2$"], "Adding trees cannot remove the correlated part."),
        mc("Theory and proofs", "Gradient boosting fits each new tree to", "the errors (residuals) of the current ensemble", ["a random sample", "the features", "the test set"], "It reduces bias.", true),
        mc("Common mistakes", "A tree grown until every leaf is pure typically", "overfits the training data", ["generalizes best", "has high bias", "is too small"], "It memorizes noise."),
        mc("Common mistakes", "Splitting on an ID column looks informative because", "each value gives a pure leaf of one example, which is useless for new data", ["IDs predict the label", "IDs are numeric", "IDs reduce depth"], "Pure but meaningless."),
        mc("Common mistakes", "Outside the range of the training data a tree prediction", "stays flat at the value of the nearest leaf", ["extrapolates linearly", "becomes random", "is exactly right"], "Trees do not extrapolate.", true),
        mc("Quick reference", "Out-of-bag error estimates generalization using", "the examples each tree did not see", ["the training error only", "a separate test set", "random labels"], "About $37\\%$ per tree."),
        mc("Quick reference", "Gini impurity of a $50/50$ binary node is", "$0.5$", ["$1$", "$0$", "$0.25$"], "$1-0.25-0.25$."),
      ],
    },
    {
      id: "overfitting-validation-learning-curves-hyperparameters",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "Overfitting, Validation and Model Selection in Machine Learning",
      keywords: ["overfitting in machine learning", "train validation and test split", "learning curves", "early stopping", "hyperparameter tuning with grid and random search", "data leakage in machine learning", "k fold cross validation protocol", "model complexity and generalization gap", "regularization strength lambda", "confidence interval for test accuracy", "what is overfitting", "what is underfitting", "what is data leakage", "what is a validation set", "what is early stopping", "how to avoid overfitting"],
      intro: [
        "A model that fits its training data perfectly can be useless on new data. **Overfitting** happens when a model captures noise and quirks of the training set instead of the underlying pattern: its training error is tiny but its error on fresh data is large. **Underfitting** is the opposite: the model is too simple to capture the pattern, and both errors are high.",
        "The cure is a disciplined protocol for **measuring generalization honestly** and for **choosing** the model's complexity: split the data, select models on a **validation set** (or by cross-validation), keep a **test set** untouched until the very end, and use **regularization** to restrain complex models.",
        "This is the heart of practical machine learning: most failures in applications come not from the algorithm but from leaking information between training and evaluation, tuning on the test set, or trusting a number without asking how uncertain it is.",
      ],
      key: [
        "**Bias-variance trade-off:** expected test error $=\\text{bias}^2+\\text{variance}+\\text{noise}$. Simple models have high bias and low variance; complex ones the reverse. Total error is typically **U-shaped** in model complexity.",
        "**Three-way split:** **training** set (fit the parameters), **validation** set (choose hyperparameters and compare models) and **test** set (a single final estimate of performance). Typical sizes: $60/20/20$ or $80/10/10$.",
        "**k-fold cross-validation:** split the data into $k$ folds; train on $k-1$ and validate on the remaining one, rotate through all $k$ choices and average. It uses all the data for validation at $k$ times the training cost.",
        "**Learning curves:** plot training and validation error against the training set size. A large persistent **gap** means high variance (get more data or simplify); both errors high and close means high bias (use a richer model).",
        "**Regularization:** penalize complexity (**L2/L1** penalties on the weights, limiting tree depth, **dropout** in networks) to reduce variance. **Early stopping:** stop training when the validation error stops improving.",
        "**Hyperparameters** (the learning rate, tree depth, regularization strength $\\lambda$, $k$ in k-NN) are set by validation, not learned from the training loss. **Grid search** tries all combinations; **random search** samples them and often finds good settings faster.",
        "**Data leakage:** information from the validation or test data influencing the training (scaling using statistics of all the data, duplicates across splits, features that encode the label). It makes results look better than they will be.",
      ],
      theory: [
        "**Why training error is optimistic.** The model was chosen to fit the training data, so its training error is biased downward. For linear models with $p$ parameters the expected gap between test and training error is about $\\frac{2p\\sigma^2}{n}$: it grows with the number of parameters and shrinks with the number of examples. Neither the training error nor a validation error that has been used for many choices can be trusted as an unbiased estimate of future error.",
        "**The test set is used once.** Every time you look at test performance and adjust the model, information leaks, and the test error becomes an optimistic estimate (**adaptive overfitting**). If you must compare many candidates, compare them on validation data and report the test score only for the final model. With thousands of comparisons even a validation set can be overfit.",
        "**Uncertainty in the estimate.** A test accuracy computed on $n$ examples has a standard error of $\\sqrt{p(1-p)/n}$. With $p=0.9$ and $n=1000$ it is $0.0095$, so a $95\\%$ interval is about $\\pm1.9$ points: a difference of $0.5$ points between two models on this test set is within the noise. Large test sets or repeated experiments with different random seeds are needed to distinguish similar models.",
        "**Structured data needs structured splits.** Random splits assume examples are independent. For **time series** (predict the future from the past) the test set must come **after** the training data; for data with groups (several records per patient) all records of one patient must be in the same split; for **imbalanced** classes use **stratified** splits that preserve class proportions. Violating these gives leakage and overconfident results.",
      ],
      proofs: [
        "**A polynomial that overfits.** Fit polynomials of increasing degree to $10$ noisy points from $y=\\sin(2\\pi x)$ and measure the error against the true curve. The results are: degree $1$: training error $0.264$, test error $0.223$; degree $3$: $0.049$ and $0.011$; degree $5$: $0.028$ and $0.0046$ (the best); degree $7$: $0.020$ and $0.022$; degree $9$ (a curve through all $10$ points): training error $0.000$ but test error **$1.20$**. The training error falls steadily as the model gets more flexible, while the test error falls and then rises sharply: the classic U shape, with the interpolating degree-$9$ polynomial wildly oscillating between the points.",
        "**Regularization restores generalization.** Keep degree $9$ but add a ridge penalty $\\lambda\\sum w_j^2$ to the loss. With $\\lambda=10^{-6}$ the training error is $0.024$ and the test error drops from $1.20$ to $0.013$, nearly as good as the best polynomial degree; with $\\lambda=10^{-3}$ the test error is $0.014$; with a very large $\\lambda=0.1$ the model is over-smoothed (underfits): training $0.146$, test $0.121$. The penalty selects among the many curves that fit the points the smooth ones, and $\\lambda$ is a hyperparameter to tune on validation data.",
        "**k-fold cross-validation in numbers.** With $1000$ examples and $k=5$, each fold has $200$ examples. In round $j$ the model is trained on the other $800$ and validated on fold $j$. If the five validation accuracies are $0.88,0.91,0.90,0.87,0.92$, the estimate is the mean $0.896$ with standard deviation $0.021$. Each example is used for validation exactly once and for training four times. The cost is $5$ trainings. Leave-one-out ($k=n$) uses almost all the data for training but costs $n$ trainings. $k=5$ or $10$ is the usual compromise.\n" + python("def k_fold_indices(n, k):", "    fold_size = n // k", "    for j in range(k):", "        validation = list(range(j * fold_size, (j + 1) * fold_size))", "        training = [i for i in range(n) if i not in set(validation)]", "        yield training, validation", "", "for train, val in k_fold_indices(10, 5):", "    print(len(train), val)   # 8 [0, 1], then 8 [2, 3], ..."),
        "**Confidence in a test score.** A model scores $90\\%$ on $1000$ test examples. The standard error is $\\sqrt{0.9\\times0.1/1000}=0.0095$, and a $95\\%$ confidence interval is $90\\%\\pm1.9\\%$, that is $88.1\\%$ to $91.9\\%$. A competing model scoring $90.5\\%$ on the same set differs by $0.5$ points; the standard error of the **difference** is at most about $0.013$ (for independent samples), so the difference is well within noise. To detect a half-point difference reliably one would need on the order of tens of thousands of test examples.",
        "**Data leakage example.** A common mistake is to standardize all the features (computing the mean and standard deviation on the **whole** data set) and then split into train and test. The test statistics have influenced the training data, a subtle leak that usually slightly inflates results. The correct procedure computes the mean and standard deviation on the **training** set only and applies those numbers to the validation and test data. More serious leaks: duplicate rows across splits, a feature such as \"treatment given\" that is only recorded after the outcome is known, or selecting features using all labels before cross-validation.",
        "**Early stopping.** While training a model iteratively, the training loss keeps decreasing, but the validation loss decreases and then starts to rise as the model begins to fit noise. For example, the validation loss might read $0.62,0.48,0.41,0.39,0.40,0.43,0.47$ over seven epochs: it is lowest at epoch $4$, so we stop there (usually after waiting a **patience** of a few epochs) and restore the weights from epoch $4$. Early stopping acts as regularization at no extra cost.",
        "**Random versus grid search.** Suppose only $2$ of $5$ hyperparameters really matter. A grid with $5$ values per hyperparameter has $5^5=3125$ points but tests only $5$ distinct values of each important one. A random search with $50$ samples tests $50$ distinct values of each important hyperparameter. Random search covers the important dimensions more densely for the same budget, which is why it often beats grid search when only a few hyperparameters matter.",
      ],
      example: [
        "**A competition trap.** A leaderboard with a public test set lets competitors submit many times; models gradually overfit to the public scores, and the final private-test ranking can differ greatly. The remedy is a hidden test set used once.",
        "**Medical imaging.** A model trained on scans from one hospital performs well on held-out scans of the same hospital but poorly on another hospital's scanner: the \"test\" data were not independent of the training conditions. External validation on a new site is required.",
        "**Learning curves in practice.** A team finds that training accuracy is $99\\%$ and validation accuracy $82\\%$ with a persistent gap as data grow: high variance. They add regularization and collect more data; the gap shrinks to $4$ points.",
      ],
      mistakes: [
        "Reporting the training score (or the best validation score after many tries) as the expected performance.",
        "Tuning hyperparameters on the test set, or looking at the test set repeatedly.",
        "Preprocessing (scaling, feature selection, imputation) before splitting the data.",
        "Using random splits for time series or grouped data, so that the future or the same person appears in both training and test sets.",
        "Comparing models whose scores differ by less than the statistical noise as if one were better.",
        "Assuming a high-capacity model needs no regularization because it fits the training data well.",
      ],
      formulas: [
        "test error $=\\text{bias}^2+\\text{variance}+\\text{noise}$",
        "$k$-fold CV estimate $=\\frac1k\\sum_j\\text{validation score}_j$; cost $k$ trainings",
        "standard error of an accuracy $\\hat p$ on $n$ examples: $\\sqrt{\\hat p(1-\\hat p)/n}$",
        "optimism of training error for $p$ parameters: about $\\frac{2p\\sigma^2}{n}$",
        "ridge: minimize $\\text{loss}+\\lambda\\sum_jw_j^2$; early stopping: stop at the validation minimum",
      ],
      deep: {
        intro: [
          "**Double descent.** For very large models (modern neural networks) test error does not stay up after the interpolation point: as the number of parameters grows far beyond the number of examples, the test error can **fall again**. This **double descent** shows that the classical U-shaped picture is incomplete; the optimizer's implicit preference for simple (small-norm) solutions among the many that fit the data acts as regularization.",
          "**Nested cross-validation and the optimism of model selection.** If cross-validation is used to choose among many models and its best score is reported, the report is optimistic. **Nested** cross-validation uses an inner loop to select hyperparameters and an outer loop to estimate the performance of the whole procedure, giving an honest estimate at the cost of many more trainings.",
          "**Distribution shift and calibration.** Even a perfect estimate of error on data like the training data may not hold when the world changes (new users, new sensors). Responsible practice also checks **calibration** (do predicted probabilities of $80\\%$ come true $80\\%$ of the time?), error rates for subgroups, and monitoring after deployment.",
        ],
        key: [
          "**Double descent:** error can fall again beyond the interpolation threshold.",
          "**Nested CV:** an outer loop measures the whole selection procedure.",
          "**Calibration and shift:** probabilities must be reliable and monitored.",
        ],
        example: [
          "**Nested CV cost.** A grid of $20$ settings with $5$ inner and $5$ outer folds needs $5\\times(5\\times20+1)=505$ trainings, versus $100$ for plain $5$-fold search.",
          "**Calibration.** Among $1000$ predictions with probability $0.8$, a calibrated model has about $800$ positives; an overconfident one may have only $650$.",
          "**Monitoring.** A deployed model's accuracy falls from $91\\%$ to $84\\%$ after a change in how data are collected; alarms on input statistics detect the shift before labels arrive.",
        ],
        mistakes: [
          "Assuming bigger models always overfit; in some regimes bigger models generalize better.",
          "Reporting the best of many cross-validated runs as the final performance.",
          "Ignoring subgroup performance: a good average can hide a poor result for a minority group.",
        ],
        formulas: [
          "nested CV trainings: outer folds $\\times$ (inner folds $\\times$ configurations $+1$)",
          "calibration: predicted $p$ should match the observed frequency",
          "double descent: test error peaks near the interpolation point, then falls",
        ],
      },
      quiz: [
        mc("Basics", "Overfitting means a model", "fits the training data very well but generalizes poorly", ["is too simple", "has no parameters", "has no loss"], "It memorizes noise."),
        mc("Basics", "The test set should be used", "once, at the end, for the final estimate", ["for tuning hyperparameters", "for training", "after every change"], "Otherwise it leaks."),
        mc("Key ideas", "k-fold cross-validation trains the model", "$k$ times, each time validating on a different fold", ["once", "$n^2$ times", "never"], "Cost is $k$ trainings."),
        mc("Key ideas", "A large persistent gap between training and validation error in a learning curve signals", "high variance (overfitting)", ["high bias", "perfect fit", "too little regularization needed"], "Get more data or simplify."),
        mc("Worked examples", "In the polynomial example, the degree-$9$ fit has training error $0$ and test error about", "$1.2$", ["$0$", "$0.01$", "$0.2$"], "It oscillates wildly between the points."),
        mc("Worked examples", "A $90\\%$ score on $1000$ test examples has a $95\\%$ interval of about", "$\\pm1.9$ points", ["$\\pm0.1$ points", "$\\pm9$ points", "$\\pm0$ points"], "$1.96\\times0.0095$."),
        mc("Worked examples", "With validation losses $0.62,0.48,0.41,0.39,0.40,0.43,0.47$, early stopping picks epoch", "$4$", ["$7$", "$1$", "$2$"], "The minimum.", true),
        mc("Theory and proofs", "Training error is an optimistic estimate of test error because", "the model was chosen to fit the training data", ["it is computed on more data", "it uses a different loss", "it is always larger"], "It is biased downward."),
        mc("Theory and proofs", "Random search often beats grid search when", "only a few hyperparameters matter", ["all matter equally", "there is one", "the grid is tiny"], "It tests more distinct values of each."),
        mc("Theory and proofs", "For a model of complexity $p$ and $n$ examples, the optimism of training error is about", "$2p\\sigma^2/n$", ["$p/n^2$", "$\\sigma^2$", "$n/p$"], "It grows with $p$ and shrinks with $n$.", true),
        mc("Common mistakes", "Standardizing all features using the whole data set before splitting causes", "a subtle data leak into the test set", ["faster training", "no problem at all", "a lower variance"], "Compute statistics on the training set only."),
        mc("Common mistakes", "For time-series data, the test set should be", "later in time than the training data", ["randomly mixed with it", "earlier than it", "identical to it"], "Otherwise the future leaks."),
        mc("Common mistakes", "A $0.5$-point difference between two models on a $1000$-example test set is", "within the statistical noise", ["decisive", "proof of a better model", "impossible to compute"], "The standard error is about $1$ point.", true),
        mc("Quick reference", "L2 regularization (ridge) penalizes", "large weights", ["small weights", "the number of examples", "the learning rate"], "$\\lambda\\sum_jw_j^2$."),
        mc("Quick reference", "Test error as a function of model complexity is typically", "U-shaped", ["always decreasing", "always increasing", "constant"], "Bias falls, variance rises."),
      ],
    },
  );

  // ---------------------------------------------------------------- diagrams
  // k-NN: two classes of points, the query and its three nearest neighbors.
  const knnScatter = (() => {
    const X = (v) => 50 + v * 62, Y = (v) => 200 - v * 34;
    const A = [[1, 1], [1, 2], [2, 2]], B = [[4, 4], [5, 4], [5, 5]], q = [3, 2.5];
    const nearest = [[2, 2], [4, 4], [1, 2]];
    let inner = line(50, 200, 440, 200, "fg-ink") + line(50, 200, 50, 20, "fg-ink") + text(245, 224, "feature 1", label("fg-tm", "middle", 11)) + text(20, 110, "feature 2", label("fg-tm", "middle", 11));
    inner += circle(X(q[0]), Y(q[1]), 2.06 * 34, "fg-grid");
    nearest.forEach(([a, b]) => { inner += line(X(q[0]), Y(q[1]), X(a), Y(b), "fg-b", true); });
    A.forEach(([a, b]) => { inner += circle(X(a), Y(b), 8, "fg-fill-a") + text(X(a), Y(b) + 4, "A", label("fg-ta", "middle", 10)); });
    B.forEach(([a, b]) => { inner += circle(X(a), Y(b), 8, "fg-fill-b") + text(X(a), Y(b) + 4, "B", label("fg-ta", "middle", 10)); });
    inner += circle(X(q[0]), Y(q[1]), 8, "fg-fill-c") + text(X(q[0]), Y(q[1]) + 4, "?", label("fg-ta", "middle", 11));
    inner += text(262, 152, "query ? = (3, 2.5)", label("fg-tc", "start", 12)) + text(262, 170, "k = 3 neighbors: A, B, A", label("fg-t", "start", 11)) + text(262, 188, "vote 2 to 1: predict A", label("fg-ta", "start", 12)) + text(262, 206, "(the circle reaches the third-nearest point)", label("fg-tm", "start", 9));
    return FG.svg(inner, "A scatter plot with three class A points at lower left and three class B points at upper right, a query point in the middle and dashed lines to its three nearest neighbors, two of class A and one of class B, so the prediction is A", { w: 480, h: 236 });
  })();
  // Confusion matrix with the metrics.
  const confusionMatrix = (() => {
    const cell = (x, y, name, value, cls) => rect(x, y, 108, 64, cls, 6) + text(x + 54, y + 26, name, label("fg-tm", "middle", 11)) + text(x + 54, y + 50, String(value), label("fg-ta", "middle", 20));
    return FG.svg(
      text(184, 16, "predicted", label("fg-tb", "middle", 12)) + text(130, 36, "positive", label("fg-t", "middle", 11)) + text(244, 36, "negative", label("fg-t", "middle", 11)) +
      text(48, 94, "actual", label("fg-tb", "middle", 12)) + text(48, 110, "positive", label("fg-t", "middle", 11)) + text(48, 174, "actual", label("fg-tb", "middle", 12)) + text(48, 190, "negative", label("fg-t", "middle", 11)) +
      cell(76, 44, "true positive", 40, "fg-fill-c") + cell(190, 44, "false negative", 20, "fg-fill-b") + cell(76, 112, "false positive", 10, "fg-fill-b") + cell(190, 112, "true negative", 930, "fg-fill-c") +
      text(316, 52, "accuracy = 970/1000 = 97%", label("fg-ta", "start", 11)) + text(316, 76, "precision = 40/50 = 0.80", label("fg-t", "start", 11)) + text(316, 100, "recall = 40/60 = 0.67", label("fg-t", "start", 11)) + text(316, 124, "F1 = 0.73", label("fg-t", "start", 11)) +
      text(316, 160, "always predicting", label("fg-tb", "start", 11)) + text(316, 176, "'negative' scores 94%", label("fg-tb", "start", 11)) + text(316, 192, "accuracy but recall 0", label("fg-tb", "start", 11)),
      "A confusion matrix with 40 true positives, 20 false negatives, 10 false positives and 930 true negatives, giving accuracy 97 percent, precision 0.80, recall 0.67 and F1 0.73, compared with a classifier that always predicts negative and scores 94 percent", { w: 480, h: 216 });
  })();
  FIGURES["supervised-learning-basics-loss-knn-perceptron"] = [
    { section: "Key ideas", caption: "k-nearest neighbors: the prediction is a vote among the k closest training points.", svg: knnScatter },
    { section: "Worked examples", caption: "One confusion matrix gives accuracy, precision, recall and F1; accuracy alone can mislead.", svg: confusionMatrix },
  ];

  // Gradient descent on w² with three learning rates.
  const gdRates = (() => {
    const c = chart({ x: [0, 5], y: [-3, 3], pad: { l: 52, r: 16, t: 30, b: 44 } });
    const seq = (eta) => { const out = [1]; for (let i = 0; i < 5; i++) out.push(out[i] * (1 - 2 * eta)); return out; };
    const draw = (values, cls) => values.slice(1).map((v, i) => c.line(i, values[i], i + 1, v, cls)).join("") + values.map((v, i) => c.point(i, v, "fg-dot", 4)).join("");
    return c.wrap(c.axes({ xlabel: "step", ylabel: "w  (minimum is at 0)", origin: false, xticks: [[0], [1], [2], [3], [4], [5]], yticks: [[-2], [0], [2]] }) +
      draw(seq(0.1), "fg-a") + draw(seq(0.5), "fg-c") + draw(seq(1.1), "fg-b") +
      c.text(5, 0.72, "η = 0.1: steady", label("fg-ta", "end", 10)) + c.text(1.2, -0.45, "η = 0.5: one step", label("fg-tc", "start", 10)) + c.text(4.9, 2.55, "η = 1.1: diverges", label("fg-tb", "end", 10)),
      "Gradient descent on the function w squared from w equal to one: with a learning rate of 0.1 the iterates decay steadily, with 0.5 they reach zero in one step, and with 1.1 they overshoot and grow in magnitude while alternating sign");
  })();
  // The sigmoid curve and decision boundary.
  const sigmoidChart = (() => {
    const c = chart({ x: [-6, 6], y: [0, 1], pad: { l: 52, r: 16, t: 30, b: 44 } });
    const sig = (z) => 1 / (1 + Math.exp(-z));
    return c.wrap(c.axes({ xlabel: "z = w·x + b", ylabel: "p = σ(z)", origin: false, xticks: [[-6], [-3], [0], [3], [6]], yticks: [[0], [0.5], [1]] }) +
      c.line(-6, 0.5, 6, 0.5, "fg-grid", true) + c.line(0, 0, 0, 1, "fg-grid", true) +
      c.curve(sig, "fg-a", { from: -6, to: 6 }) +
      c.point(0, 0.5, "fg-dot", 5) + c.point(2.197, 0.9, "fg-dot", 4) + c.point(-2, sig(-2), "fg-dot", 4) +
      c.text(0.3, 0.45, "boundary: p = 0.5 at z = 0", label("fg-tb", "start", 10)) + c.text(2.4, 0.84, "p = 0.9 at z = 2.2", label("fg-t", "start", 10)) + c.text(-2.2, 0.2, "p = 0.12 at z = −2", label("fg-t", "end", 10)),
      "The sigmoid curve rising from zero to one through one half at z equal to zero, with marked points at z equal to minus two, zero and two point two giving probabilities 0.12, 0.5 and 0.9");
  })();
  FIGURES["linear-and-logistic-regression-gradient-descent-training"] = [
    { section: "Key ideas", caption: "The learning rate decides whether gradient descent converges, jumps or blows up.", svg: gdRates },
    { section: "Worked examples", caption: "The sigmoid turns the linear score into a probability; the boundary is where it equals one half.", svg: sigmoidChart },
  ];

  // The play-tennis decision tree.
  const tennisTree = (() => {
    const node = (x, y, w, txt, cls) => rect(x - w / 2, y, w, 28, cls, 6) + text(x, y + 19, txt, label("fg-ta", "middle", 12));
    return FG.svg(
      node(240, 10, 120, "Outlook?", "fg-fill-b") +
      line(240, 38, 90, 80, "fg-ink") + line(240, 38, 240, 80, "fg-ink") + line(240, 38, 390, 80, "fg-ink") +
      text(150, 56, "sunny", label("fg-tm", "middle", 10)) + text(252, 62, "overcast", label("fg-tm", "start", 10)) + text(340, 56, "rain", label("fg-tm", "middle", 10)) +
      node(90, 80, 120, "Humidity?", "fg-fill-a") + node(240, 80, 70, "yes", "fg-fill-c") + node(390, 80, 100, "Wind?", "fg-fill-a") +
      line(90, 108, 50, 150, "fg-ink") + line(90, 108, 140, 150, "fg-ink") + text(52, 128, "high", label("fg-tm", "middle", 10)) + text(130, 128, "normal", label("fg-tm", "middle", 10)) +
      line(390, 108, 350, 150, "fg-ink") + line(390, 108, 440, 150, "fg-ink") + text(352, 128, "strong", label("fg-tm", "middle", 10)) + text(436, 128, "weak", label("fg-tm", "middle", 10)) +
      node(50, 150, 60, "no", "fg-fill-b") + node(140, 150, 60, "yes", "fg-fill-c") + node(350, 150, 60, "no", "fg-fill-b") + node(440, 150, 60, "yes", "fg-fill-c") +
      text(240, 196, "root chosen by information gain (bits):", label("fg-tm", "middle", 11)) + text(240, 212, "Outlook 0.247, Humidity 0.152, Wind 0.048, Temperature 0.029", label("fg-tm", "middle", 11)),
      "A decision tree for playing tennis: the root asks about the outlook; sunny leads to a humidity question, overcast is always yes, and rain leads to a wind question", { w: 480, h: 226 });
  })();
  // Binary entropy curve with the 9-yes/5-no point.
  const entropyCurve = (() => {
    const c = chart({ x: [0, 1], y: [0, 1.1], pad: { l: 56, r: 16, t: 30, b: 44 } });
    const H = (p) => (p <= 0 || p >= 1 ? 0 : -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p)));
    return c.wrap(c.axes({ xlabel: "proportion of class 1 in the node", ylabel: "entropy (bits)", origin: false, xticks: [[0], [0.5], [1]], yticks: [[0.5], [1]] }) +
      c.curve(H, "fg-a", { from: 0.001, to: 0.999 }) +
      c.point(9 / 14, H(9 / 14), "fg-dot", 5) + c.point(0.5, 1, "fg-dot", 4) + c.point(0, 0, "fg-dot", 4) + c.point(1, 0, "fg-dot", 4) +
      c.text(0.66, 0.84, "9 yes / 5 no: 0.940", label("fg-tb", "start", 10)) + c.text(0.5, 1.07, "50/50: 1 bit (most mixed)", label("fg-t", "middle", 10)) + c.text(0.02, 0.12, "pure: 0", label("fg-tc", "start", 10)) + c.text(0.98, 0.12, "pure: 0", label("fg-tc", "end", 10)),
      "The entropy of a two class node as a function of the proportion of one class: zero at the pure ends, one bit at fifty fifty, and 0.94 bits for nine yes and five no");
  })();
  FIGURES["decision-trees-entropy-information-gain-random-forests"] = [
    { section: "Key ideas", caption: "Each internal node asks one question; the leaves hold the predictions.", svg: tennisTree },
    { section: "Worked examples", caption: "Entropy is highest for a mixed node and zero for a pure one; splits aim to reduce it.", svg: entropyCurve },
  ];

  // Training and test error against model complexity (polynomial degree), from the worked example.
  const overfitChart = (() => {
    const c = chart({ x: [0, 9.6], y: [0, 0.55], pad: { l: 56, r: 16, t: 30, b: 44 } });
    const train = [0.4514, 0.2638, 0.2635, 0.049, 0.048, 0.0279, 0.0256, 0.0204, 0.02, 0.0];
    const test = [0.4981, 0.2234, 0.2235, 0.0108, 0.0109, 0.0046, 0.0092, 0.022, 0.0204, 0.55];
    const series = (v, cls) => v.slice(1).map((y, i) => c.line(i, v[i], i + 1, y, cls)).join("") + v.map((y, i) => c.point(i, y, "fg-dot", 4)).join("");
    return c.wrap(c.axes({ xlabel: "polynomial degree (model complexity)", ylabel: "mean squared error", origin: false, xticks: [[0], [3], [5], [7], [9]], yticks: [[0.2], [0.4]] }) +
      series(train, "fg-a") + series(test, "fg-b") +
      c.text(0.4, 0.5, "test error", label("fg-tb", "start", 11)) + c.text(3.4, 0.2, "training error keeps falling to 0", label("fg-ta", "start", 11)) +
      c.text(9.5, 0.5, "test error at degree 9 is 1.2 (off the scale)", label("fg-tb", "end", 10)) + c.text(5, 0.09, "best: degree 5", label("fg-tc", "middle", 10)),
      "Training error and test error against polynomial degree for ten noisy points: training error falls steadily to zero at degree nine, while test error falls to a minimum at degree five and then rises, reaching 1.2 at degree nine");
  })();
  // Five-fold cross-validation.
  const kFold = (() => {
    let inner = text(240, 16, "5-fold cross-validation on 1000 examples (200 per fold)", label("fg-ta", "middle", 13));
    for (let round = 0; round < 5; round++) {
      const y = 30 + round * 34;
      inner += text(20, y + 18, `round ${round + 1}`, label("fg-t", "start", 11));
      for (let fold = 0; fold < 5; fold++) inner += rect(86 + fold * 62, y, 58, 26, fold === round ? "fg-fill-b" : "fg-fill-a", 4) + text(115 + fold * 62, y + 18, fold === round ? "validate" : "train", label("fg-ta", "middle", 10));
      inner += text(416, y + 18, `score ${[0.88, 0.91, 0.90, 0.87, 0.92][round]}`, label("fg-t", "start", 11));
    }
    inner += text(240, 218, "estimate = mean of the five scores = 0.896; every example validates exactly once", label("fg-tm", "middle", 11));
    return FG.svg(inner, "Five rows, each with five folds: in round one the first fold is used for validation and the others for training, in round two the second fold, and so on; the five validation scores are 0.88, 0.91, 0.90, 0.87 and 0.92, averaging 0.896", { w: 480, h: 232 });
  })();
  FIGURES["overfitting-validation-learning-curves-hyperparameters"] = [
    { section: "Key ideas", caption: "Training error keeps falling with complexity; test error is U-shaped.", svg: overfitChart },
    { section: "Worked examples", caption: "Cross-validation rotates the validation fold so that all data are used for both roles.", svg: kFold },
  ];
})();
