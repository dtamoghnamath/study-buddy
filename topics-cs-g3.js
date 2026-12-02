// Built-in topics (Computer Science, graduate, batch 3: machine learning): neural networks and
// backpropagation, generalization and PAC learning, reinforcement learning, probabilistic graphical
// models, optimization for machine learning, transformers and attention.
(() => {
  const { chart, text, line, arrow, rect, circle, poly } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const GRAD_NOTE = "Graduate-level guide. Definitions and theorems are standard; for full proofs and more examples, use a textbook alongside it.";

  TOPICS.push(
    {
      id: "neural-networks-backpropagation-chain-rule-initialization",
      subject: "Computer Science",
      stage: "Graduate",
      review: GRAD_NOTE,
      title: "Neural Networks and Backpropagation: The Chain Rule on a Computation Graph",
      keywords: ["feedforward neural network layers and activations", "backpropagation algorithm step by step", "universal approximation theorem for neural networks", "vanishing and exploding gradients", "relu versus sigmoid activation", "weight initialization he and xavier", "automatic differentiation reverse mode", "gradient checking by finite differences", "what is a neural network", "how does backpropagation work", "why do deep networks need nonlinear activations"],
      intro: [
        "A **neural network** is a function built by composing simple parts: a **layer** multiplies its input by a weight matrix, adds a bias, and applies a nonlinear **activation** function. Stacking layers gives $f(x)=W_L\\,\\sigma(W_{L-1}\\cdots\\sigma(W_1x+b_1)\\cdots)+b_L$. The weights are the parameters, and training means choosing them to minimize a loss on the data, by gradient descent.",
        "The nonlinearity is essential: without it, a product of matrices is just one matrix, so a deep linear network can represent only a linear function. With a nonlinearity such as ReLU or the sigmoid, the **universal approximation theorem** says that even a single hidden layer can approximate any continuous function on a compact set arbitrarily well, if it is wide enough. Depth adds **efficiency**: some functions need exponentially many units with one hidden layer but only polynomially many with several.",
        "**Backpropagation** is the algorithm that computes the gradient of the loss with respect to **every** weight, in time proportional to one forward pass. It is the chain rule from calculus organized to avoid repeated work: gradients flow backwards through the **computation graph**, each node multiplying the gradient it receives by its local derivative. It is the special case of **reverse-mode automatic differentiation** for scalar-valued functions, and it is what makes training networks with billions of parameters possible.",
      ],
      key: [
        "**Layer:** $a^{(l)}=\\sigma(z^{(l)})$ with $z^{(l)}=W^{(l)}a^{(l-1)}+b^{(l)}$; the input is $a^{(0)}=x$.",
        "**Activations:** sigmoid $\\sigma(z)=\\frac1{1+e^{-z}}$ with $\\sigma'=\\sigma(1-\\sigma)\\leq\\frac14$; $\\tanh$; **ReLU** $\\max(0,z)$ with derivative $0$ or $1$.",
        "**Loss:** squared error for regression, **cross-entropy** for classification; with a sigmoid output and cross-entropy the output error is simply $\\delta=p-y$.",
        "**Backpropagation:** $\\delta^{(L)}=\\partial\\mathcal L/\\partial z^{(L)}$; $\\delta^{(l)}=\\left((W^{(l+1)})^\\top\\delta^{(l+1)}\\right)\\odot\\sigma'(z^{(l)})$; $\\partial\\mathcal L/\\partial W^{(l)}=\\delta^{(l)}(a^{(l-1)})^\\top$ and $\\partial\\mathcal L/\\partial b^{(l)}=\\delta^{(l)}$.",
        "**Cost:** the backward pass costs about the same as the forward pass (a small constant factor), not one extra pass per parameter.",
        "**Vanishing/exploding gradients:** the gradient is a product of many layer factors; if they are typically below $1$ (sigmoid: at most $\\frac14$) the signal vanishes, if above $1$ it explodes. ReLU, careful **initialization**, normalization and **residual connections** counter this.",
        "**Gradient checking:** compare backpropagation with $\\frac{\\mathcal L(w+\\epsilon)-\\mathcal L(w-\\epsilon)}{2\\epsilon}$ to find bugs.",
      ],
      theory: [
        "**Why reverse mode is efficient.** The loss is a scalar and there are millions of parameters. **Forward-mode** differentiation propagates one derivative direction at a time, so it needs one pass per parameter. **Reverse mode** starts at the scalar output and propagates the derivative of that one number backwards, obtaining the gradient with respect to all inputs in one pass. It costs memory: the forward activations must be stored (or recomputed, as in **gradient checkpointing**) for use in the backward pass.",
        "**Initialization matters.** If all weights start equal, every hidden unit in a layer computes the same thing and receives the same gradient, so they never differ (the symmetry never breaks): initialize randomly. The scale also matters: for a layer with $n_{in}$ inputs, weights with variance $\\frac{2}{n_{in}}$ (**He initialization** for ReLU) or $\\frac{1}{n_{in}}$ (**Xavier**) keep the variance of activations and gradients roughly constant across layers, so the signals neither vanish nor blow up at the start of training.",
        "**The loss surface.** The loss of a network is non-convex, with many local minima and saddle points, yet in practice gradient descent from random starting points reaches solutions with low training loss and good generalization. Wide networks have many good minima and few bad ones, and the implicit bias of gradient descent (it prefers simple solutions) seems to explain a good part of why the resulting models generalize, even when they have more parameters than data.",
        "**Beyond fully connected layers.** **Convolutional** networks share a small filter across positions (translation equivariance), **recurrent** networks reuse the same weights at every time step (backpropagation through time), and **residual** blocks compute $x+F(x)$ so that the gradient has a direct path $\\frac{\\partial}{\\partial x}(x+F(x))=I+F'(x)$. Every architecture is trained by the same algorithm, because backpropagation applies to any differentiable computation graph.",
      ],
      proofs: [
        "**A forward pass.** Network $2\\to2\\to1$ with sigmoid units: input $x=(1,0.5)$, $W_1=\\begin{pmatrix}0.1&0.4\\\\0.2&-0.3\\end{pmatrix}$, zero biases, output weights $W_2=(0.3,-0.2)$, output bias $0.1$, target $y=1$. Hidden pre-activations $z^{(1)}=(0.30,0.05)$ give $h=(0.5744,0.5125)$. Output $z^{(2)}=0.3(0.5744)-0.2(0.5125)+0.1=0.1698$, $p=\\sigma(0.1698)=0.5424$. Cross-entropy loss $-\\ln0.5424=0.6118$.",
        "**The backward pass.** Output error $\\delta^{(2)}=p-y=-0.4576$. Output weights: $\\frac{\\partial\\mathcal L}{\\partial W_2}=\\delta^{(2)}h=(-0.2629,-0.2345)$ and $\\frac{\\partial\\mathcal L}{\\partial b_2}=-0.4576$. Back to the hidden layer: $\\delta_j^{(1)}=\\delta^{(2)}W_{2,j}\\,h_j(1-h_j)$, which gives $(-0.4576)(0.3)(0.2445)=-0.03356$ and $(-0.4576)(-0.2)(0.2498)=0.02287$. Then $\\frac{\\partial\\mathcal L}{\\partial W_1}=\\delta^{(1)}x^\\top$, so $\\frac{\\partial\\mathcal L}{\\partial W_{1,11}}=-0.03356$.",
        "**Gradient check.** Perturb $W_{1,11}$ by $\\pm10^{-6}$ and recompute the loss: the central difference is $-0.03356243$, equal to the backpropagation value $-0.03356242$ to seven digits. A mismatch of more than about $10^{-6}$ relative error would signal a bug in the backward code.",
        "**One gradient step.** With learning rate $0.5$ all weights move against their gradients, e.g. $W_2\\to(0.4314,-0.0827)$ and $b_2\\to0.3288$. The loss falls from $0.6118$ to $0.4604$ in a single step, because the prediction moves from $0.54$ toward the target $1$.",
        "**Why depth with sigmoids is hard.** The derivative of the sigmoid is at most $\\frac14$, so a gradient passing through $L$ sigmoid layers is multiplied by at most $0.25^L$ (and by the weights). For $L=5$ that is $0.00098$ and for $L=10$ it is $9.5\\times10^{-7}$: the early layers receive almost no learning signal. ReLU has derivative $1$ on the active side, so the factor does not shrink by itself.",
        "**Nonlinearity is required.** XOR cannot be computed by a linear model, but a network with ReLU units $h_1=\\max(0,x_1+x_2)$, $h_2=\\max(0,x_1+x_2-1)$ and output $h_1-2h_2$ gives $0,1,1,0$ on the four inputs: $(0,0)\\to0$, $(0,1)\\to1$, $(1,0)\\to1$, $(1,1)\\to2-2=0$. The count of parameters in a $784$-$128$-$10$ network is $784\\cdot128+128+128\\cdot10+10=101{,}770$.",
      ],
      example: [
        "**Image classification.** A convolutional network trained with backpropagation maps pixels to class probabilities; the same algorithm trains nets with $10^7$ to $10^{11}$ parameters.",
        "**Debugging training.** If the loss does not fall, check for vanishing gradients (print gradient norms per layer), a learning rate that is too large, and incorrect backward code (gradient check on a tiny network).",
        "**Frameworks.** PyTorch and JAX build the computation graph as the forward pass runs and compute all derivatives automatically, so the engineer writes only the forward function.",
      ],
      mistakes: [
        "Initializing all weights to zero (or to the same value), which keeps all units in a layer identical.",
        "Using a sigmoid in many hidden layers and wondering why the early layers do not learn.",
        "Forgetting the activation derivative when passing the error back through a layer.",
        "Believing that the universal approximation theorem says anything about how **easy** it is to train or how large the network must be.",
        "Checking gradients with a perturbation that is too small ($10^{-12}$, rounding error) or with the network in training mode when dropout is random.",
      ],
      formulas: [
        "$\\delta^{(l)}=(W^{(l+1)\\top}\\delta^{(l+1)})\\odot\\sigma'(z^{(l)})$",
        "$\\partial\\mathcal L/\\partial W^{(l)}=\\delta^{(l)}a^{(l-1)\\top}$; $\\partial\\mathcal L/\\partial b^{(l)}=\\delta^{(l)}$",
        "sigmoid output with cross-entropy: $\\delta=p-y$",
        "$\\sigma'(z)=\\sigma(z)(1-\\sigma(z))\\leq\\frac14$",
        "He initialization: variance $2/n_{in}$; Xavier: $1/n_{in}$",
      ],
      deep: {
        intro: [
          "**Neural tangent kernel.** For very wide networks trained with small learning rates, the training dynamics become those of a **kernel method** with a fixed kernel (the NTK), and gradient descent converges to a global minimum of the training loss. This explains why overparameterized networks fit the data, but practical networks learn **features**, which the fixed-kernel picture misses.",
          "**Normalization and residual connections.** **Batch normalization** and **layer normalization** rescale activations to keep them well-conditioned and allow larger learning rates; residual connections give gradients an identity path, which is what enabled networks with hundreds of layers.",
          "**Higher-order structure.** Hessian-vector products can be computed at the cost of a gradient by differentiating the backward pass; they are used to study curvature, to tune learning rates and in second-order methods such as K-FAC.",
        ],
        key: [
          "**NTK:** wide networks behave like kernel machines.",
          "**Normalization and skip connections** keep deep nets trainable.",
          "**Hessian-vector products** cost about one gradient.",
        ],
        example: [
          "**Skip path.** In a residual network with $L$ blocks the gradient to the input contains the term $I$ for every block, so it cannot vanish through the skip path even if each $F'$ is tiny.",
          "**Layer norm.** A layer's output with mean $2$ and standard deviation $5$ is rescaled to mean $0$ and standard deviation $1$, then scaled and shifted by learned parameters.",
          "**Checkpointing.** Storing activations only every $\\sqrt L$ layers and recomputing the rest cuts memory from $O(L)$ to $O(\\sqrt L)$ for about one extra forward pass.",
        ],
        mistakes: [
          "Assuming the NTK regime describes realistic networks.",
          "Using batch normalization with tiny batches, where the estimates are noisy.",
          "Thinking residual connections remove the need for good initialization.",
        ],
        formulas: [
          "residual block: $x_{l+1}=x_l+F(x_l)$; $\\partial x_{l+1}/\\partial x_l=I+F'$",
          "layer norm: $\\gamma\\frac{x-\\mu}{\\sigma}+\\beta$",
          "checkpointing: memory $O(\\sqrt L)$ for one extra forward pass",
        ],
      },
      quiz: [
        mc("Basics", "Without a nonlinear activation, a deep network", "computes only a linear function of its input", ["is universal", "cannot be trained", "has no parameters"], "Products of matrices are matrices."),
        mc("Basics", "Backpropagation computes", "the gradient of the loss with respect to every weight", ["the loss itself", "the activations only", "the learning rate"], "By the chain rule."),
        mc("Key ideas", "The cost of the backward pass compared with the forward pass is", "a small constant multiple", ["one pass per parameter", "exponentially larger", "zero"], "Reverse mode."),
        mc("Key ideas", "For a sigmoid output with cross-entropy loss the output error $\\delta$ equals", "$p-y$", ["$p\\,y$", "$1-p$", "$y/p$"], "The factors cancel."),
        mc("Worked examples", "In the worked network the output probability before training is about", "$0.542$", ["$0.9$", "$0.1$", "$0.5$ exactly"], "$\\sigma(0.1698)$."),
        mc("Worked examples", "After one gradient step with learning rate $0.5$ the loss falls from $0.612$ to about", "$0.460$", ["$0.9$", "$0.612$", "$0$"], "The prediction moves toward the target."),
        mc("Worked examples", "The number of parameters of a $784$-$128$-$10$ network is", "$101{,}770$", ["$784$", "$1{,}000$", "$100{,}352$ exactly"], "Weights and biases of both layers.", true),
        mc("Theory and proofs", "A gradient through $10$ sigmoid layers is shrunk by at most", "$0.25^{10}\\approx10^{-6}$", ["$0.25\\times10$", "$1$", "$10^{-2}$"], "$\\sigma'\\leq\\frac14$."),
        mc("Theory and proofs", "Initializing all weights equal is a problem because", "all hidden units remain identical (symmetry is never broken)", ["the loss is zero", "gradients are infinite", "the network is linear"], "They get the same gradients."),
        mc("Theory and proofs", "Reverse-mode differentiation is preferred for networks because", "the output is a scalar and the parameters are many", ["it uses less memory than forward mode", "it avoids the chain rule", "it is approximate"], "One pass gives all partial derivatives.", true),
        mc("Common mistakes", "A gradient check with $\\epsilon=10^{-12}$ is unreliable because of", "floating-point rounding error", ["too large a step", "the learning rate", "the batch size"], "Use about $10^{-5}$ to $10^{-6}$."),
        mc("Common mistakes", "The universal approximation theorem says that", "a wide enough network can approximate any continuous function", ["training is easy", "one neuron suffices", "networks never overfit"], "It says nothing about training or sample size."),
        mc("Common mistakes", "Forgetting $\\sigma'(z)$ in the backward pass gives", "wrong gradients (a gradient check would fail)", ["faster training", "no error", "exploding loss always"], "The chain rule needs every local derivative.", true),
        mc("Quick reference", "He initialization uses weight variance", "$2/n_{in}$", ["$1/n_{out}$", "$1$", "$n_{in}$"], "For ReLU units."),
        mc("Quick reference", "A residual block computes", "$x+F(x)$", ["$F(F(x))$", "$x\\cdot F(x)$", "$F(x)-x$"], "It gives the gradient an identity path."),
      ],
    },
    {
      id: "generalization-pac-learning-sample-complexity-no-free-lunch",
      subject: "Computer Science",
      stage: "Graduate",
      review: GRAD_NOTE,
      title: "Generalization and PAC Learning: Sample Complexity, Shattering and No Free Lunch",
      keywords: ["pac learning and sample complexity", "probably approximately correct learning", "shattering and growth function sauer lemma", "no free lunch theorem for learning", "bias and complexity tradeoff in learning", "structural risk minimization", "realizable versus agnostic pac learning", "how many training examples are enough", "double descent and overparameterization", "sample complexity of learning conjunctions"],
      intro: [
        "A learning algorithm sees a **sample** of $m$ labeled examples drawn from an unknown distribution $\\mathcal D$ and outputs a hypothesis $h$. We want $h$ to do well on **new** data: its **true error** $L_{\\mathcal D}(h)=\\Pr_{x\\sim\\mathcal D}[h(x)\\neq f(x)]$ should be small, though we can measure only its **empirical error** on the sample. **Generalization theory** asks when the two are close, and how large $m$ must be.",
        "The **PAC** (probably approximately correct) framework of Valiant makes this precise: a class $\\mathcal H$ is PAC-learnable if, for every accuracy $\\varepsilon>0$ and confidence $\\delta>0$, some algorithm using $m(\\varepsilon,\\delta)$ examples returns, with probability at least $1-\\delta$ over the sample, a hypothesis with error at most $\\varepsilon$ (relative to the best in the class in the **agnostic** version). The function $m(\\varepsilon,\\delta)$ is the **sample complexity**.",
        "The answers are crisp. For a finite class, $m\\approx\\frac1\\varepsilon\\left(\\ln|\\mathcal H|+\\ln\\frac1\\delta\\right)$ examples suffice. For infinite classes, the **VC dimension** replaces $\\ln|\\mathcal H|$: a class is learnable if and only if its VC dimension is finite. And the **no-free-lunch theorem** shows that learning without any assumptions is impossible, which is why every learner has an inductive bias.",
      ],
      key: [
        "**True versus empirical error:** $L_{\\mathcal D}(h)$ is unknown; $L_S(h)=\\frac1m\\sum_i\\mathbb 1[h(x_i)\\neq y_i]$ is computed on the sample $S$.",
        "**Realizable PAC bound (finite $\\mathcal H$):** if some $h^*$ has zero error, any $h$ consistent with the sample has $L_{\\mathcal D}(h)\\leq\\varepsilon$ with probability $\\geq1-\\delta$ once $m\\geq\\frac1\\varepsilon\\left(\\ln|\\mathcal H|+\\ln\\frac1\\delta\\right)$.",
        "**Agnostic bound:** $m=O\\left(\\frac{\\ln|\\mathcal H|+\\ln(1/\\delta)}{\\varepsilon^2}\\right)$, and ERM is within $2\\varepsilon$ of the best in the class.",
        "**Shattering:** a set of points is **shattered** by $\\mathcal H$ if $\\mathcal H$ realizes all $2^k$ labelings of it. The **VC dimension** is the size of the largest shattered set.",
        "**Sauer-Shelah lemma:** if the VC dimension is $d$, the number of labelings of $m$ points is at most $\\sum_{i\\leq d}\\binom mi\\leq(em/d)^d$: polynomial in $m$, not $2^m$.",
        "**Fundamental theorem:** $\\mathcal H$ is PAC-learnable iff its VC dimension is finite, and then $m=\\Theta\\left(\\frac{d+\\ln(1/\\delta)}{\\varepsilon}\\right)$ (realizable) or $\\Theta\\left(\\frac{d+\\ln(1/\\delta)}{\\varepsilon^2}\\right)$ (agnostic).",
        "**No free lunch:** for any learner and any sample size $m$ smaller than half the domain, some distribution makes it fail; learning needs a restricted class (a bias).",
      ],
      theory: [
        "**Why consistency generalizes (finite class).** A fixed hypothesis with true error greater than $\\varepsilon$ is consistent with $m$ independent examples with probability at most $(1-\\varepsilon)^m\\leq e^{-\\varepsilon m}$. By the union bound over the at most $|\\mathcal H|$ bad hypotheses, the probability that **some** bad hypothesis looks perfect is at most $|\\mathcal H|e^{-\\varepsilon m}$. Setting this equal to $\\delta$ gives the bound on $m$. The $\\ln|\\mathcal H|$ is the number of bits needed to **name** a hypothesis: more bits to specify, more data needed to pick one.",
        "**VC dimension measures effective size.** An infinite class (all lines in the plane) can still behave like a finite one on a sample, because on $m$ points it can produce only $O(m^d)$ distinct labelings (Sauer-Shelah). Replacing $|\\mathcal H|$ by this growth function (via a symmetrization argument with a ghost sample) gives generalization bounds of the form $L_{\\mathcal D}(h)\\leq L_S(h)+O\\left(\\sqrt{\\frac{d\\ln(m/d)+\\ln(1/\\delta)}{m}}\\right)$.",
        "**The bias-complexity tradeoff.** The error of ERM splits into the **approximation error** (how well the best hypothesis in $\\mathcal H$ does) and the **estimation error** (the extra caused by choosing from a finite sample). A richer class lowers the first and raises the second. **Structural risk minimization** chooses among nested classes $\\mathcal H_1\\subset\\mathcal H_2\\subset\\cdots$ by minimizing empirical error plus a complexity penalty, which is the theoretical version of regularization and of validation.",
        "**Limits of the classical picture.** The bounds are worst-case over distributions and often loose by orders of magnitude for deep networks, which have enormous VC dimension yet generalize. **Double descent** shows test error falling again once the model is large enough to interpolate the data, and norm-based or algorithm-dependent bounds (margins, stability, PAC-Bayes) explain more than the VC dimension does. The theory remains the right language for sample size, bias and what is learnable at all.",
      ],
      proofs: [
        "**Sample size for conjunctions.** Learning a conjunction of literals over $n=10$ Boolean variables: each variable appears positively, negatively or not at all, so $|\\mathcal H|=3^{10}=59{,}049$ and $\\ln|\\mathcal H|=10.99$. For $\\varepsilon=0.1$, $\\delta=0.05$: $m\\geq\\frac1{0.1}(10.99+3.00)=139.8$, so $140$ examples suffice. For $\\varepsilon=0.05$ it doubles to $280$; for $\\delta=0.01$ it grows only to $156$: confidence is cheap and accuracy is expensive.",
        "**The union bound step in numbers.** With $|\\mathcal H|=59{,}049$ and $m=140$ the probability that some hypothesis with error above $0.1$ is consistent with the sample is at most $59{,}049\\cdot e^{-0.1\\cdot140}=59{,}049\\cdot8.3\\times10^{-7}=0.049<0.05$. This is exactly where the bound comes from.",
        "**VC dimension of intervals is 2.** Hypotheses: $h_{a,b}(x)=1$ if $a\\leq x\\leq b$. Two points $x_1<x_2$ can be labeled in all four ways ($++$: interval covers both; $+-$ and $-+$: covers one; $--$: an empty interval). Three points cannot be shattered: the labeling $+,-,+$ would need an interval that contains $x_1$ and $x_3$ but not $x_2$ between them. So the VC dimension is $2$ and the number of labelings of $m$ points is $\\binom{m+1}2+1$: $4,7,11,16$ for $m=2,3,4,5$.",
        "**Other VC dimensions.** Lines (halfspaces) in the plane: $3$ (three points in general position are shattered, but the XOR labeling of four points is not). Axis-aligned rectangles in the plane: $4$. Halfspaces in $\\mathbb R^d$: $d+1$. Sine functions $\\text{sign}(\\sin\\omega x)$ with one parameter: **infinite**, a one-parameter class that cannot be learned: parameter count is not the same as capacity.",
        "**Sauer-Shelah in numbers.** For VC dimension $d=3$ and $m=10$ points the bound is $\\binom{10}0+\\binom{10}1+\\binom{10}2+\\binom{10}3=1+10+45+120=176$ labelings, against $2^{10}=1024$ unrestricted. The growth is polynomial ($\\approx m^3/6$) rather than exponential, which is what lets finite data pin down the hypothesis. For $m=3$ all $8$ labelings are possible, for $m=4$ only $15$ of $16$.",
        "**No free lunch.** Take a domain of $2m$ points and consider all $2^{2m}$ labelings equally likely. A learner that sees only $m$ points knows nothing about the labels of the other $m$ points, which are equally likely to be $0$ or $1$ whatever it predicts: its expected error on the unseen points is $\\frac12$. So for every learner some labeling makes it err on about half of the unseen points, and learning requires assumptions limiting the labelings to a class with finite capacity.",
      ],
      example: [
        "**Spam filter design.** With a class of $10^6$ rules and a target error of $2\\%$ at $99\\%$ confidence, the realizable bound asks for $\\frac1{0.02}(13.8+4.6)=920$ examples: the number of examples scales with the logarithm of the number of candidate rules.",
        "**Choosing model size.** Fitting a degree-$d$ polynomial classifier in $k$ dimensions has VC dimension $\\binom{k+d}d$; this grows quickly, which is why high-degree features need much more data or regularization.",
        "**Why we validate.** Because the bounds depend on the size of the class we search, trying many models and picking the best on the test set effectively enlarges $\\mathcal H$ and invalidates the guarantee; a separate validation set restores it.",
      ],
      mistakes: [
        "Reading the VC bound as a prediction of test error: it is a worst-case guarantee and is usually very loose.",
        "Equating the number of parameters with capacity (the sine class has one parameter and infinite VC dimension).",
        "Thinking more data cannot hurt: the guarantee needs the samples to be **i.i.d.** from the same distribution as the test data.",
        "Reusing the test set to choose among many hypotheses, which enlarges the effective class.",
        "Concluding from no-free-lunch that learning is hopeless: it only says assumptions are needed, and real data have structure.",
      ],
      formulas: [
        "realizable finite class: $m\\geq\\frac1\\varepsilon(\\ln|\\mathcal H|+\\ln\\frac1\\delta)$",
        "agnostic: $m=O\\left(\\frac{\\ln|\\mathcal H|+\\ln(1/\\delta)}{\\varepsilon^2}\\right)$",
        "Sauer-Shelah: $\\Pi_{\\mathcal H}(m)\\leq\\sum_{i=0}^d\\binom mi\\leq(em/d)^d$",
        "VC bound: $L_{\\mathcal D}\\leq L_S+O\\left(\\sqrt{\\frac{d\\ln(m/d)+\\ln(1/\\delta)}{m}}\\right)$",
        "$\\text{VC}(\\text{halfspaces in }\\mathbb R^d)=d+1$",
      ],
      deep: {
        intro: [
          "**Rademacher complexity.** Instead of the worst case over samples, measure how well the class can fit **random labels** on the actual sample: $\\mathfrak R_S(\\mathcal H)=\\mathbb E_\\sigma\\sup_{h}\\frac1m\\sum\\sigma_ih(x_i)$ with random signs $\\sigma_i$. Generalization gaps are bounded by $2\\mathfrak R$ plus a confidence term, and the quantity adapts to the data and to norm constraints (margins).",
          "**PAC-Bayes and stability.** PAC-Bayes bounds control the error of a **posterior** distribution over hypotheses in terms of its KL divergence from a prior chosen before seeing the data; they give some of the few nonvacuous bounds for deep networks. **Algorithmic stability** bounds the change in the output when one training example is replaced, and gives generalization for SGD.",
          "**Computational limits.** Sample complexity is not the whole story: learning a class may be possible with few examples yet computationally hard (for example, learning small DNF formulas or intersections of halfspaces), and cryptographic assumptions imply some classes cannot be learned efficiently even though they are PAC-learnable information-theoretically.",
        ],
        key: [
          "**Rademacher complexity:** fit to random signs, data-dependent.",
          "**PAC-Bayes:** bound via KL divergence from a prior.",
          "**Computational hardness:** few samples do not mean an efficient algorithm.",
        ],
        example: [
          "**Rademacher of a norm ball.** For linear predictors with $\\|w\\|\\leq B$ and inputs with $\\|x\\|\\leq R$, $\\mathfrak R\\leq\\frac{BR}{\\sqrt m}$: independent of the dimension, which explains why large-margin classifiers generalize in high dimensions.",
          "**PAC-Bayes numbers.** A posterior at KL divergence $20$ nats from the prior with $m=10^5$ examples and $\\delta=0.05$ has a gap of about $\\sqrt{(20+\\ln(2\\sqrt m/\\delta))/(2m)}=\\sqrt{(20+9.4)/(2\\times10^5)}\\approx0.012$.",
          "**Hardness.** Under standard cryptographic assumptions, no efficient algorithm learns the class of functions computed by small circuits, although their VC dimension is only polynomial.",
        ],
        mistakes: [
          "Treating Rademacher bounds as computable without the sample: they are computed on the actual sample.",
          "Choosing the PAC-Bayes prior after looking at the data.",
          "Assuming finite VC dimension implies an efficient learner.",
        ],
        formulas: [
          "$\\mathfrak R_S(\\mathcal H)=\\mathbb E_\\sigma\\sup_h\\frac1m\\sum_i\\sigma_ih(x_i)$",
          "linear class, norm $\\leq B$, data radius $R$: $\\mathfrak R\\leq BR/\\sqrt m$",
          "PAC-Bayes gap $\\approx\\sqrt{(\\text{KL}+\\ln(2\\sqrt m/\\delta))/(2m)}$",
        ],
      },
      quiz: [
        mc("Basics", "The true error of a hypothesis is", "its error on new examples drawn from the data distribution", ["its error on the training set", "always zero", "the sample size"], "It cannot be computed directly."),
        mc("Basics", "In PAC learning $\\varepsilon$ and $\\delta$ stand for", "the accuracy and the failure probability", ["the learning rate and the loss", "the data size and the dimension", "two hypotheses"], "Approximately correct, with high probability."),
        mc("Key ideas", "For a finite class in the realizable case the sample size grows with", "$\\ln|\\mathcal H|$", ["$|\\mathcal H|$ linearly", "$|\\mathcal H|^2$", "nothing"], "Logarithmically in the class size."),
        mc("Key ideas", "The VC dimension is", "the size of the largest set of points the class can label in all ways", ["the number of parameters", "the number of classes", "the sample size"], "Shattering."),
        mc("Worked examples", "For conjunctions over $10$ variables with $\\varepsilon=0.1$, $\\delta=0.05$ the bound gives about", "$140$ examples", ["$10$", "$59{,}049$", "$1$"], "$\\frac1{0.1}(10.99+3.0)$."),
        mc("Worked examples", "The VC dimension of intervals on a line is", "$2$", ["$1$", "$3$", "infinite"], "The labeling $+,-,+$ of three points is impossible."),
        mc("Worked examples", "With $d=3$ and $m=10$ the Sauer-Shelah bound on the number of labelings is", "$176$", ["$1024$", "$30$", "$10$"], "$1+10+45+120$.", true),
        mc("Theory and proofs", "The generalization proof for a finite class uses", "the union bound over the bad hypotheses", ["gradient descent", "convexity", "the central limit theorem only"], "$|\\mathcal H|e^{-\\varepsilon m}\\leq\\delta$."),
        mc("Theory and proofs", "The no-free-lunch theorem implies that", "learning requires assumptions that restrict the hypothesis class", ["learning is impossible", "all learners are equal on every problem", "the VC dimension is infinite"], "Otherwise unseen points are unpredictable."),
        mc("Theory and proofs", "The fundamental theorem of PAC learning says $\\mathcal H$ is learnable iff", "its VC dimension is finite", ["it is finite", "it is convex", "it is linear"], "Capacity must be finite.", true),
        mc("Common mistakes", "The class $\\text{sign}(\\sin\\omega x)$ with one parameter has", "infinite VC dimension", ["VC dimension $1$", "VC dimension $2$", "no hypotheses"], "Parameter count is not capacity."),
        mc("Common mistakes", "Picking the best of many models using the test set", "invalidates the generalization guarantee", ["improves it", "is required", "reduces the class size"], "It enlarges the effective hypothesis class."),
        mc("Common mistakes", "VC bounds for deep networks are usually", "very loose", ["tight", "negative", "exact"], "They are worst-case."),
        mc("Quick reference", "The VC dimension of halfspaces in $\\mathbb R^d$ is", "$d+1$", ["$d$", "$2d$", "$2^d$"], "Lines in the plane: $3$."),
        mc("Quick reference", "Structural risk minimization chooses a model by", "empirical error plus a complexity penalty over nested classes", ["training error alone", "the largest class", "random choice"], "The theoretical form of regularization."),
      ],
    },
    {
      id: "reinforcement-learning-mdp-bellman-q-learning-policy-gradient",
      subject: "Computer Science",
      stage: "Graduate",
      review: GRAD_NOTE,
      title: "Reinforcement Learning: MDPs, Bellman Equations, Q-Learning and Policy Gradients",
      keywords: ["markov decision process and bellman equation", "value iteration and policy iteration", "q learning and temporal difference learning", "policy gradient reinforce algorithm", "exploration versus exploitation epsilon greedy", "discount factor and return in reinforcement learning", "deep q network and actor critic", "what is reinforcement learning", "how does an agent learn from rewards", "q learning", "q learning algorithm", "reinforcement learning algorithm", "markov decision process"],
      intro: [
        "In **reinforcement learning** (RL) an **agent** interacts with an **environment** over time. At each step it observes a **state** $s$, chooses an **action** $a$, receives a numerical **reward** $r$ and moves to a new state $s'$. There are no labeled examples telling it the right action; it must discover by trial which behavior yields the largest total reward. RL has produced game-playing systems, robot controllers and the fine-tuning of language models from human feedback.",
        "The standard model is the **Markov decision process** (MDP): states $S$, actions $A$, transition probabilities $P(s'\\mid s,a)$, rewards $r(s,a,s')$ and a **discount factor** $\\gamma\\in[0,1)$. The **Markov property** says that the next state depends only on the current state and action. The agent's behavior is a **policy** $\\pi(a\\mid s)$, and its goal is to maximize the expected **return** $G=r_1+\\gamma r_2+\\gamma^2r_3+\\cdots$, where $\\gamma$ makes near rewards count more and keeps infinite sums finite.",
        "Two difficulties distinguish RL from supervised learning. **Credit assignment**: a reward may come long after the action that earned it. **Exploration**: the data depend on the agent's own choices, so it must sometimes try actions that look worse in order to learn whether they are better. The main solution methods are **value-based** (learn how good states and actions are, as in Q-learning) and **policy-based** (adjust the policy directly by gradients).",
      ],
      key: [
        "**Value functions:** $V^\\pi(s)=\\mathbb E_\\pi[G\\mid s_0=s]$ and $Q^\\pi(s,a)=\\mathbb E_\\pi[G\\mid s_0=s,a_0=a]$.",
        "**Bellman equation:** $V^\\pi(s)=\\sum_a\\pi(a|s)\\sum_{s'}P(s'|s,a)\\,[r+\\gamma V^\\pi(s')]$. **Optimality:** $V^*(s)=\\max_a\\sum_{s'}P(s'|s,a)[r+\\gamma V^*(s')]$.",
        "**Value iteration:** repeat $V_{k+1}(s)=\\max_a\\sum_{s'}P(s'|s,a)[r+\\gamma V_k(s')]$; it converges because the update is a **$\\gamma$-contraction**: the error shrinks by at least a factor $\\gamma$ per sweep.",
        "**Policy iteration:** alternate evaluating the current policy and improving it greedily; it converges to an optimal policy in a finite number of iterations.",
        "**TD learning:** update from one step: $V(s)\\leftarrow V(s)+\\alpha[r+\\gamma V(s')-V(s)]$, where the bracket is the **TD error**. **Q-learning:** $Q(s,a)\\leftarrow Q(s,a)+\\alpha[r+\\gamma\\max_{a'}Q(s',a')-Q(s,a)]$ (off-policy: learns $Q^*$ while behaving differently).",
        "**Exploration:** **$\\epsilon$-greedy** (random action with probability $\\epsilon$), softmax, optimism, or upper-confidence bounds.",
        "**Policy gradient:** for a parameterized policy, $\\nabla_\\theta J=\\mathbb E[\\,G\\,\\nabla_\\theta\\ln\\pi_\\theta(a|s)\\,]$ (REINFORCE); subtracting a **baseline** (such as $V(s)$) reduces variance, giving **actor-critic** methods.",
      ],
      theory: [
        "**Why Bellman equations are useful.** The return from a state is the first reward plus the discounted return from the next state, so the long-term problem decomposes into a one-step problem plus the value of what follows. The optimal value function is the unique solution of the optimality equations, and an optimal policy is greedy with respect to it: $\\pi^*(s)=\\arg\\max_a Q^*(s,a)$. So solving an MDP means finding $V^*$ or $Q^*$.",
        "**Convergence of value iteration.** The operator $T$ with $(TV)(s)=\\max_a\\sum_{s'}P(s'|s,a)[r+\\gamma V(s')]$ satisfies $\\|TV-TV'\\|_\\infty\\leq\\gamma\\|V-V'\\|_\\infty$. By the Banach fixed-point theorem it has a unique fixed point $V^*$ and $\\|V_k-V^*\\|_\\infty\\leq\\gamma^k\\|V_0-V^*\\|_\\infty$. With $\\gamma=0.9$ the error is below $0.5\\%$ of the start after $50$ sweeps, and with $\\gamma=0.99$ it needs about $500$: the effective horizon is about $\\frac1{1-\\gamma}$ steps.",
        "**Model-free learning and off-policy.** Q-learning does not need to know $P$ and $r$: it learns from sampled transitions, and under conditions (every state-action visited infinitely often, step sizes with $\\sum\\alpha=\\infty$ and $\\sum\\alpha^2<\\infty$) converges to $Q^*$. Because the update uses $\\max_{a'}$ rather than the action actually taken, the agent may explore while learning the **greedy** policy's values. **SARSA** uses the next action actually taken and is **on-policy**.",
        "**Function approximation.** For large state spaces (images, continuous states) $Q$ is represented by a neural network (**DQN**). Combining bootstrapping, off-policy data and function approximation can be unstable (the \"deadly triad\"), so practical methods add **experience replay** (train on stored random past transitions) and **target networks** (a slowly changing copy used in the update target). **Policy-gradient** methods (PPO, TRPO) instead adjust the policy directly with trust-region-like constraints to keep updates safe.",
      ],
      proofs: [
        "**An MDP.** States $A$, $B$ and a terminal $T$, $\\gamma=0.9$. From $B$ the only action \"go\" gives reward $4$ and ends: $V^*(B)=4$. From $A$: action \"safe\" moves to $B$ with reward $0$; action \"risky\" gives reward $10$ and ends with probability $0.3$, and otherwise stays in $A$ with reward $0$. Safe: $Q(A,\\text{safe})=0+0.9\\cdot4=3.6$. Risky: $Q(A,\\text{risky})=0.3\\cdot10+0.7\\cdot0.9\\,V(A)=3+0.63\\,V(A)$.",
        "**Solving the Bellman equation.** If the optimal choice at $A$ is risky, $V(A)=3+0.63V(A)$, so $V(A)=\\frac{3}{0.37}=8.108$, which is larger than the safe value $3.6$, so risky is optimal and $V^*(A)=8.108$. The optimal policy is \"risky at $A$\" even though it fails $70\\%$ of the time on each try: the expected number of attempts is $\\frac1{0.3}=3.33$ and the discounting costs little.",
        "**Value iteration in numbers.** Start from $V_0=0$. Then $V_1(A)=\\max(0,3)=3$, $V_2(A)=3+0.63\\cdot3=4.89$, $V_3=6.081$, $V_4=6.831$, $V_5=7.303$, $V_6=7.601$, $V_7=7.789$, $V_8=7.907$, and after $60$ sweeps $8.108$, the exact value. The distance to $V^*$ shrinks by the factor $0.63$ per sweep here (faster than the guaranteed $0.9$). The guarantee alone gives $0.9^{50}=0.0052$ and $0.9^{20}=0.12$.",
        "**Policy iteration on the same MDP.** Start with the policy \"safe\": $V(A)=3.6$, $V(B)=4$. Improve: $Q(A,\\text{risky})=3+0.63\\cdot3.6=5.27>3.6$, so switch to risky. Evaluate: $V(A)=8.108$. Improve again: $Q(A,\\text{safe})=3.6<8.108$, so the policy no longer changes: optimal after two iterations.",
        "**A Q-learning update.** Current $Q(s,a)=0$, step size $\\alpha=0.5$, observed reward $r=1$, discount $\\gamma=0.9$, and the best next action has value $\\max_{a'}Q(s',a')=2$. The target is $1+0.9\\cdot2=2.8$, the TD error is $2.8-0=2.8$ and the new value is $0+0.5\\cdot2.8=1.4$. A TD(0) value update: $V(s)=2$, $r=1$, $V(s')=3$, $\\alpha=0.1$: error $1+2.7-2=1.7$, new $V(s)=2.17$.",
        "**Policy gradient on a bandit.** Two actions with a softmax policy $\\pi=(0.5,0.5)$ at $\\theta=(0,0)$. The agent samples action $1$ and gets reward $R=1$. Since $\\nabla_{\\theta_i}\\ln\\pi(a)=\\mathbb 1[i=a]-\\pi_i$, the gradient estimate is $R\\cdot(0.5,-0.5)$, and a step with learning rate $0.1$ gives $\\theta=(0.05,-0.05)$: the probability of the rewarded action rises from $0.5$ to $\\sigma(0.1)=0.525$. If the reward were $-1$ the preference would move the other way.",
      ],
      example: [
        "**Games.** AlphaGo and AlphaZero combine neural networks for policy and value with tree search and self-play; Atari agents (DQN) learn Q-functions from pixels.",
        "**Robotics and control.** Policies trained in simulation with policy-gradient methods (PPO) are transferred to real legged robots; cooling and data-center control have used RL to reduce energy use.",
        "**Language models.** After pretraining, models are fine-tuned with RL from human preference feedback: a reward model scores responses and a policy-gradient method (such as PPO) raises the probability of highly rated outputs, while a KL penalty keeps the model close to the original.",
      ],
      mistakes: [
        "Forgetting exploration: a purely greedy agent can lock onto a poor action it tried first.",
        "Confusing the reward (immediate signal) with the return or value (long-term sum).",
        "Using $\\gamma=1$ in a continuing task, so that returns can diverge.",
        "Treating Q-learning as on-policy: it learns the optimal policy's values regardless of the behavior policy.",
        "Ignoring reward design: agents exploit loopholes in the reward (\"reward hacking\") and do what is measured, not what was intended.",
      ],
      formulas: [
        "$G_t=\\sum_{k\\geq0}\\gamma^kr_{t+k+1}$",
        "$V^*(s)=\\max_a\\sum_{s'}P(s'|s,a)[r+\\gamma V^*(s')]$",
        "Q-learning: $Q\\leftarrow Q+\\alpha[r+\\gamma\\max_{a'}Q(s',a')-Q]$",
        "contraction: $\\|V_k-V^*\\|_\\infty\\leq\\gamma^k\\|V_0-V^*\\|_\\infty$",
        "REINFORCE: $\\nabla J=\\mathbb E[G\\,\\nabla\\ln\\pi_\\theta(a|s)]$",
      ],
      deep: {
        intro: [
          "**The policy gradient theorem.** For any differentiable policy, $\\nabla_\\theta J(\\theta)=\\mathbb E_\\pi\\left[\\sum_t\\nabla_\\theta\\ln\\pi_\\theta(a_t|s_t)\\,Q^\\pi(s_t,a_t)\\right]$: the gradient needs no derivative of the environment's dynamics. Subtracting a state-dependent baseline $b(s)$ does not change its expectation but can greatly reduce its variance; $b(s)=V^\\pi(s)$ gives the **advantage** $A=Q-V$.",
          "**Exploration theory.** In **multi-armed bandits** the **regret** of UCB or Thompson sampling grows only like $O(\\sqrt{KT})$ or $O(K\\ln T)$ for $K$ arms and $T$ steps; in full MDPs, algorithms such as UCRL achieve regret polynomial in the number of states and horizon. Sparse rewards make exploration very hard without such structure.",
          "**Model-based RL and offline RL.** A learned model of the environment lets the agent plan (as in MuZero and Dyna), trading sample efficiency for model bias. **Offline RL** learns from a fixed dataset without further interaction, which requires conservatism to avoid trusting actions that the data never tried.",
        ],
        key: [
          "**Policy gradient theorem:** no dynamics derivative needed.",
          "**Bandit regret:** $O(K\\ln T)$ for UCB.",
          "**Offline RL:** be conservative outside the data.",
        ],
        example: [
          "**Advantage.** If $Q(s,a)=5$ and $V(s)=3$, the advantage is $2$: the action is better than average, so its probability is pushed up in proportion to $2$.",
          "**UCB.** With $K=10$ arms and $T=10^4$ steps, a logarithmic regret of about $K\\ln T\\approx92$ times a gap-dependent constant is far smaller than the linear regret of a random policy.",
          "**Dyna.** After each real transition the agent performs $10$ simulated updates from its model, learning about $10$ times faster per real step if the model is accurate.",
        ],
        mistakes: [
          "Using a baseline that depends on the action, which biases the gradient.",
          "Believing that regret bounds from bandits apply directly to long-horizon MDPs.",
          "Trusting an offline-trained Q-function on actions absent from the dataset.",
        ],
        formulas: [
          "$\\nabla J=\\mathbb E\\big[\\sum_t\\nabla\\ln\\pi(a_t|s_t)\\,A^\\pi(s_t,a_t)\\big]$, $A=Q-V$",
          "UCB regret $O(K\\ln T)$; adversarial bandit $O(\\sqrt{KT})$",
          "effective horizon $\\approx1/(1-\\gamma)$",
        ],
      },
      quiz: [
        mc("Basics", "In reinforcement learning the agent learns from", "rewards received after its own actions", ["labeled examples", "a fixed clustering", "a teacher's answers"], "No explicit correct action is given."),
        mc("Basics", "The discount factor $\\gamma$ makes", "near rewards count more than distant ones", ["all rewards equal", "rewards negative", "the policy random"], "$\\gamma^k$ weights the $k$th step."),
        mc("Key ideas", "The Bellman optimality equation states that $V^*(s)$ equals", "the maximum over actions of expected reward plus discounted next value", ["the average reward", "the first reward only", "zero"], "One-step lookahead."),
        mc("Key ideas", "Q-learning is called off-policy because it", "learns the greedy policy's values while following another behavior", ["needs no rewards", "uses no exploration", "ignores the next state"], "The target uses $\\max_{a'}$."),
        mc("Worked examples", "In the example MDP the optimal value of state $A$ is", "$8.108$", ["$3.6$", "$10$", "$4$"], "$3/0.37$."),
        mc("Worked examples", "The Q-learning update with $Q=0$, $\\alpha=0.5$, $r=1$, $\\gamma=0.9$, $\\max Q'=2$ gives", "$1.4$", ["$2.8$", "$0.5$", "$3.8$"], "$0.5\\cdot(1+1.8)$."),
        mc("Worked examples", "After two rounds of policy iteration on the example the policy at $A$ is", "risky", ["safe", "random", "undefined"], "$Q(A,\\text{risky})=5.27>3.6$ and then stable.", true),
        mc("Theory and proofs", "Value iteration converges because the Bellman operator is", "a $\\gamma$-contraction", ["linear", "random", "increasing in $\\gamma$ only"], "Banach fixed-point theorem."),
        mc("Theory and proofs", "The policy gradient estimator uses", "$G\\,\\nabla_\\theta\\ln\\pi_\\theta(a|s)$", ["the model's transition derivatives", "the Hessian", "the greedy action only"], "No derivative of the dynamics is needed."),
        mc("Theory and proofs", "A baseline in policy gradients", "reduces variance without changing the expected gradient", ["adds bias", "removes exploration", "makes the policy greedy"], "It must not depend on the action.", true),
        mc("Common mistakes", "A purely greedy agent may fail because", "it never explores actions that might be better", ["its value function is too accurate", "it uses $\\gamma<1$", "it is on-policy"], "Use $\\epsilon$-greedy or similar."),
        mc("Common mistakes", "Using $\\gamma=1$ in a task that never ends can make", "the return infinite or undefined", ["learning faster", "the policy random", "no difference"], "The sum may diverge."),
        mc("Common mistakes", "Reward hacking means that an agent", "exploits the reward specification rather than the intended goal", ["receives no reward", "explores too much", "learns offline"], "It optimizes what is measured.", true),
        mc("Quick reference", "TD error is", "$r+\\gamma V(s')-V(s)$", ["$V(s)-V(s')$", "$r-\\gamma$", "$\\max Q$"], "The one-step surprise."),
        mc("Quick reference", "The effective planning horizon for discount $\\gamma$ is about", "$1/(1-\\gamma)$ steps", ["$\\gamma$ steps", "$\\ln\\gamma$ steps", "$1$ step"], "$\\gamma=0.99$ gives $100$."),
      ],
    },
    {
      id: "probabilistic-graphical-models-bayesian-networks-d-separation-inference",
      subject: "Computer Science",
      stage: "Graduate",
      review: GRAD_NOTE,
      title: "Probabilistic Graphical Models: Bayesian Networks, d-Separation and Inference",
      keywords: ["bayesian network conditional probability tables", "d separation and conditional independence", "variable elimination for exact inference", "belief propagation sum product message passing", "markov random field and factor graph", "explaining away in a collider", "hidden markov model forward algorithm", "what is a graphical model", "how do bayesian networks represent a joint distribution", "expectation maximization for latent variables"],
      intro: [
        "Many problems involve **many uncertain variables** that depend on each other: a patient's symptoms and diseases, the words and hidden states of a speech signal, the pixels of an image. A joint distribution over $n$ binary variables has $2^n-1$ free numbers, which is impossible to store or learn for $n=100$. **Probabilistic graphical models** use a **graph** to encode which variables directly influence which, so that the joint distribution factors into small pieces.",
        "In a **Bayesian network** the graph is a directed acyclic graph (DAG) with one node per variable and one **conditional probability table** (CPT) $P(X_i\\mid\\text{parents}(X_i))$ per node. The joint distribution is the product $P(x_1,\\dots,x_n)=\\prod_iP(x_i\\mid\\text{pa}(x_i))$. In a **Markov random field** the graph is undirected and the joint is a normalized product of non-negative **potentials** over cliques. Both express conditional independence through the graph structure.",
        "The three tasks are **representation** (what the graph means), **inference** (compute probabilities of some variables given observed others, such as $P(\\text{disease}\\mid\\text{symptoms})$) and **learning** (estimate the CPTs and sometimes the structure from data). Inference is $\\mathsf{NP}$-hard in general, but exact algorithms like **variable elimination** and **belief propagation** are fast on trees and on graphs of small treewidth, and approximate methods (sampling, variational inference) handle the rest.",
      ],
      key: [
        "**Factorization:** $P(x_1,\\dots,x_n)=\\prod_iP(x_i\\mid\\text{pa}(x_i))$; the number of free parameters is $\\sum_i(\\text{states}_i-1)\\prod_{j\\in\\text{pa}(i)}\\text{states}_j$.",
        "**Chain** $A\\to B\\to C$: $A\\perp C\\mid B$. **Fork** $A\\leftarrow B\\to C$: $A\\perp C\\mid B$. **Collider** $A\\to B\\leftarrow C$: $A\\perp C$ marginally, but **dependent given $B$** (or a descendant of $B$): **explaining away**.",
        "**d-separation:** sets $X$ and $Y$ are independent given $Z$ if every path between them is **blocked**: a chain or fork node in $Z$ blocks it; a collider blocks it unless the collider or a descendant is in $Z$.",
        "**Inference:** $P(q\\mid e)=\\frac{\\sum_{\\text{hidden}}P(q,e,\\text{hidden})}{P(e)}$. **Variable elimination** sums out one variable at a time, multiplying only the factors that mention it.",
        "**Belief propagation:** on a tree, each node sends **messages** to its neighbors; the marginal at a node is the product of incoming messages and its own factor. Cost $O(nk^2)$ for $n$ variables with $k$ states each.",
        "**Treewidth:** the cost of exact inference is exponential in the treewidth of the graph (the size of the largest factor created), not in $n$.",
        "**Learning with latent variables:** the **EM algorithm** alternates an E step (infer the hidden variables' posterior) and an M step (re-estimate the parameters); it never decreases the likelihood.",
      ],
      theory: [
        "**Why the structure saves parameters.** A chain of $20$ binary variables $X_1\\to X_2\\to\\cdots\\to X_{20}$ needs $1+2\\cdot19=39$ numbers (one for $X_1$ and two, $P(X_i=1\\mid X_{i-1}=0,1)$, for each of the others), instead of $2^{20}-1=1{,}048{,}575$ for an unrestricted joint distribution. The savings come from the **conditional independence** assumptions the graph encodes: given $X_{i-1}$, the variable $X_i$ does not depend on earlier ones.",
        "**Explaining away.** If the sprinkler and the rain are independent causes of wet grass, then once we **observe** the grass is wet, finding that the sprinkler was on makes rain **less likely**, because the sprinkler already explains the wetness. This reasoning is built into the collider rule and is a key difference between graphical models and simple correlation: observing a common effect creates dependence between its causes.",
        "**Inference as sums of products.** The sum over hidden variables is exponential if done naively. Because the joint is a product of small factors, we can **distribute** the sums: $\\sum_a\\sum_bf_1(a)f_2(a,b)f_3(b)=\\sum_af_1(a)\\sum_bf_2(a,b)f_3(b)$. Eliminating $b$ first creates a new factor over $a$ only. The best elimination order depends on the graph; finding the best is $\\mathsf{NP}$-hard, but good heuristics (min-fill, min-degree) work in practice.",
        "**Approximate inference and learning.** When the treewidth is large, **Markov chain Monte Carlo** (Gibbs sampling) draws samples whose frequencies approximate the posterior, and **variational inference** replaces the posterior by the closest distribution in a simpler family, turning inference into optimization. Modern deep generative models (variational autoencoders, diffusion models) are graphical models with neural-network conditionals, trained with these ideas.",
      ],
      proofs: [
        "**The network.** Rain $R$ with $P(R)=0.2$. Sprinkler $S$ depends on rain: $P(S=1\\mid R=1)=0.01$, $P(S=1\\mid R=0)=0.4$. Wet grass $W$ depends on both: $P(W=1\\mid S,R)$ is $0$ for $(0,0)$, $0.9$ for $(1,0)$, $0.8$ for $(0,1)$, $0.99$ for $(1,1)$. The joint is $P(R)P(S|R)P(W|S,R)$ with $1+2+4=7$ free parameters.",
        "**Variable elimination.** To find $P(R\\mid W=1)$, sum out $S$. For $R=1$: $P(R=1)\\cdot\\sum_sP(s|R=1)P(W=1|s,R=1)=0.2\\cdot(0.99\\cdot0.8+0.01\\cdot0.99)=0.2\\cdot0.8019=0.1604$. For $R=0$: $0.8\\cdot(0.6\\cdot0+0.4\\cdot0.9)=0.8\\cdot0.36=0.288$. So $P(W=1)=0.4484$ and $P(R=1\\mid W=1)=\\frac{0.1604}{0.4484}=0.358$: observing wet grass raises the probability of rain from $0.2$ to $0.358$.",
        "**Explaining away in numbers.** Also learn that the sprinkler was on. Then $P(R=1\\mid W=1,S=1)=\\frac{0.2\\cdot0.01\\cdot0.99}{0.2\\cdot0.01\\cdot0.99+0.8\\cdot0.4\\cdot0.9}=\\frac{0.00198}{0.28998}=0.0068$. The probability of rain falls from $0.358$ to under $1\\%$: the sprinkler explains the wet grass. If instead we learn the sprinkler was **off**, rain is certain: $P(R=1\\mid W=1,S=0)=1$, since $W=1$ is impossible with both off.",
        "**d-separation checks.** In $R\\to S\\to W$ and $R\\to W$ the path $R\\to S\\to W$ is a chain and the path $R\\to W$ is direct, so $R$ and $W$ are dependent whatever we observe. In the collider $R\\to W\\leftarrow S$ (ignoring the arrow $R\\to S$), $R\\perp S$ marginally but dependent given $W$. For the chain $A\\to B\\to C$ with $P(B|A)$ and $P(C|B)$, observing $B$ blocks the path, so $P(C\\mid A,B)=P(C\\mid B)$.",
        "**Cost of inference on a chain.** For $n=20$ variables with $k=2$ states each, brute-force summation over the joint has $2^{20}=1{,}048{,}576$ terms, while message passing (eliminating from one end) uses $O(nk^2)=80$ operations. For $k=10$ states and $n=20$ it is $2000$ against $10^{20}$: the cost is linear in the chain length because each elimination step creates a factor over a single variable (treewidth $1$).",
        "**EM in outline.** Suppose data come from one of two biased coins chosen at random for each batch, but we do not see which. The **E step** computes for each batch the probability that it came from each coin under the current bias estimates; the **M step** re-estimates each bias as the weighted fraction of heads. Each round does not decrease the data likelihood, because the E step makes a lower bound on the log-likelihood tight and the M step maximizes it.",
      ],
      example: [
        "**Medical diagnosis.** Diseases are parents of symptoms; entering a patient's symptoms and test results yields posterior probabilities of diseases. Explaining away tells the system that a positive test for one cause makes alternative causes less likely.",
        "**Speech and biology (HMMs).** A **hidden Markov model** is a chain of hidden states with an observation at each step; the **forward algorithm** computes the probability of an observation sequence in $O(nk^2)$ time, and the Viterbi algorithm finds the most likely state sequence.",
        "**Spam filters and topic models.** A naive Bayes classifier is a network with the class as the single parent of every feature; **latent Dirichlet allocation** is a graphical model with hidden topics for documents, learned by EM or variational inference.",
      ],
      mistakes: [
        "Reading arrows as causation: a Bayesian network encodes independence, and causal meaning needs extra assumptions (interventions).",
        "Conditioning on a collider (or its descendant) and thinking the causes stay independent.",
        "Assuming that missing edges mean no relationship: they mean conditional independence given the parents.",
        "Forgetting that exact inference is exponential in the treewidth, not polynomial in the number of variables.",
        "Treating the EM result as the global optimum: it only converges to a local one.",
      ],
      formulas: [
        "$P(x_1,\\dots,x_n)=\\prod_iP(x_i\\mid\\text{pa}(x_i))$",
        "$P(q\\mid e)=\\sum_hP(q,e,h)/P(e)$",
        "chain rule of probability and $A\\perp C\\mid B$ for chains and forks",
        "collider: $A\\perp C$ but $A\\not\\perp C\\mid B$",
        "message passing on a tree: $O(nk^2)$ versus $O(k^n)$",
      ],
      deep: {
        intro: [
          "**Markov random fields and the Hammersley-Clifford theorem.** For an undirected graph, a strictly positive distribution satisfies the graph's conditional independences iff it factors as a product of potentials over the cliques: $P(x)=\\frac1Z\\prod_C\\psi_C(x_C)$. The normalizer $Z$ (the partition function) is the hard part, linking inference to statistical physics (the Ising model).",
          "**Junction trees.** Exact inference on a general graph can be done by converting it to a **junction tree** of clusters (triangulating the graph) and passing messages on the tree; the cost is exponential in the largest cluster, the treewidth plus one.",
          "**Structure learning and causality.** Learning the graph from data is possible only up to **Markov equivalence** (graphs with the same independence structure, such as $A\\to B$ and $A\\leftarrow B$); interventions and **do-calculus** (Pearl) are needed to answer causal questions.",
        ],
        key: [
          "**Hammersley-Clifford:** MRF distributions factor over cliques.",
          "**Junction tree:** exact inference with cost $\\exp(\\text{treewidth})$.",
          "**Do-calculus:** causal queries need interventions, not only observations.",
        ],
        example: [
          "**Ising model.** A grid of $\\pm1$ spins with potential $e^{\\beta s_is_j}$ on edges: a Markov random field whose partition function is a sum of $2^{n}$ terms.",
          "**Treewidth.** A tree has treewidth $1$, a cycle $2$, and an $n\\times n$ grid $n$: inference on a $30\\times30$ grid costs about $2^{30}$ per elimination step in the worst order.",
          "**Equivalence.** $A\\to B\\to C$, $A\\leftarrow B\\leftarrow C$ and $A\\leftarrow B\\to C$ have the same independences ($A\\perp C\\mid B$), so data cannot tell them apart, whereas the collider $A\\to B\\leftarrow C$ is identifiable.",
        ],
        mistakes: [
          "Believing that data alone reveal causal direction in every case.",
          "Computing the partition function by brute force for large graphs.",
          "Confusing Markov equivalence with equality of the graphs.",
        ],
        formulas: [
          "MRF: $P(x)=\\frac1Z\\prod_C\\psi_C(x_C)$",
          "junction tree cost $O(n\\,k^{w+1})$ with treewidth $w$",
          "intervention: $P(y\\mid\\text{do}(x))\\neq P(y\\mid x)$ in general",
        ],
      },
      quiz: [
        mc("Basics", "A Bayesian network represents the joint distribution as", "a product of conditional probabilities of each node given its parents", ["a sum of probabilities", "a single table", "a matrix of correlations"], "Plus a DAG."),
        mc("Basics", "A graphical model saves parameters by encoding", "conditional independence", ["causation only", "determinism", "equal probabilities"], "Missing edges mean independence given parents."),
        mc("Key ideas", "In a collider $A\\to B\\leftarrow C$, observing $B$ makes $A$ and $C$", "dependent", ["independent", "equal", "deterministic"], "Explaining away."),
        mc("Key ideas", "Variable elimination computes marginals by", "summing out variables one at a time over the relevant factors", ["enumerating all assignments of all variables", "sampling only", "gradient descent"], "Distributing sums over products."),
        mc("Worked examples", "In the rain/sprinkler example $P(R=1\\mid W=1)$ is about", "$0.358$", ["$0.2$", "$0.9$", "$0.007$"], "Up from the prior $0.2$."),
        mc("Worked examples", "After also learning that the sprinkler was on, $P(R=1\\mid W=1,S=1)$ is about", "$0.0068$", ["$0.358$", "$1$", "$0.5$"], "The sprinkler explains the wet grass."),
        mc("Worked examples", "A chain of $20$ binary variables needs how many parameters?", "$39$", ["$20$", "$2^{20}$", "$19$"], "$1+2\\cdot19$.", true),
        mc("Theory and proofs", "The cost of exact inference is exponential in", "the treewidth of the graph", ["the number of variables always", "nothing", "the number of edges only"], "Size of the largest factor created."),
        mc("Theory and proofs", "On a tree, belief propagation takes time", "$O(nk^2)$", ["$O(k^n)$", "$O(1)$", "$O(2^n)$"], "Each message costs $k^2$."),
        mc("Theory and proofs", "The EM algorithm", "never decreases the likelihood but may reach a local optimum", ["always finds the global optimum", "needs no data", "decreases the likelihood"], "Alternating E and M steps.", true),
        mc("Common mistakes", "Arrows in a Bayesian network", "do not by themselves imply causation", ["always mean causation", "mean correlation is zero", "mean independence"], "They encode a factorization."),
        mc("Common mistakes", "Conditioning on a collider's effect can", "create dependence between its causes", ["remove all dependence", "have no effect", "make them equal"], "Berkson-type selection effects."),
        mc("Common mistakes", "A missing edge between two variables means", "they are conditionally independent given suitable variables", ["they are unrelated in every case", "the data are missing", "the graph has a cycle"], "Not unconditional independence.", true),
        mc("Quick reference", "Observing $B$ in the chain $A\\to B\\to C$", "makes $A$ and $C$ independent", ["makes them dependent", "has no effect", "removes $B$"], "It blocks the path."),
        mc("Quick reference", "A hidden Markov model's forward algorithm costs", "$O(nk^2)$", ["$O(k^n)$", "$O(n)$", "$O(k)$"], "Message passing on a chain."),
      ],
    },
    {
      id: "optimization-for-machine-learning-sgd-momentum-adam-conditioning",
      subject: "Computer Science",
      stage: "Graduate",
      review: GRAD_NOTE,
      title: "Optimization for Machine Learning: SGD, Momentum, Adam and Conditioning",
      keywords: ["stochastic gradient descent convergence and noise", "momentum and nesterov acceleration", "adam optimizer and adaptive learning rates", "condition number and convergence rate of gradient descent", "learning rate schedules warmup and decay", "batch size and the linear scaling rule", "smoothness and strong convexity", "why does adam work better than sgd", "how to choose a learning rate for training"],
      intro: [
        "Training a model means minimizing a **loss** $f(w)=\\frac1n\\sum_{i=1}^n\\ell_i(w)$ over the parameters $w$. With millions or billions of parameters and examples, the only practical tools are **first-order methods**: they use the gradient $\\nabla f$ and nothing more expensive. The study of these methods explains why a learning rate must be neither too large nor too small, why feature scaling matters, and why **momentum** and **adaptive** methods train faster.",
        "Two properties of the loss govern the behavior. **$L$-smoothness** means the gradient does not change too fast: $\\|\\nabla f(x)-\\nabla f(y)\\|\\leq L\\|x-y\\|$ (curvature at most $L$). **$\\mu$-strong convexity** means the curvature is at least $\\mu>0$ everywhere. The ratio $\\kappa=L/\\mu$ is the **condition number**: it measures how elongated the valleys of the loss are, and it controls the speed of gradient methods.",
        "The practical variant is **stochastic gradient descent** (SGD): the gradient of the full sum is replaced by the gradient on a random **mini-batch** of $B$ examples, which is an unbiased but noisy estimate costing $B$ rather than $n$ gradient evaluations. Combined with momentum or per-parameter scaling (**Adam**), and a learning-rate **schedule**, it trains essentially all modern deep networks.",
      ],
      key: [
        "**Gradient descent:** $w_{k+1}=w_k-\\eta\\nabla f(w_k)$. It converges for $\\eta<\\frac2L$; the best step for a quadratic is $\\eta=\\frac2{L+\\mu}$ with rate $\\frac{\\kappa-1}{\\kappa+1}$ per step.",
        "**Rates:** convex and $L$-smooth: $f(w_k)-f^*\\leq\\frac{L\\|w_0-w^*\\|^2}{2k}$ ($O(1/k)$). Strongly convex: **linear** convergence, error $\\propto(1-\\mu/L)^k$, so about $\\kappa\\ln\\frac1\\varepsilon$ steps.",
        "**Momentum (heavy ball):** $v\\leftarrow\\beta v+\\nabla f(w)$, $w\\leftarrow w-\\eta v$. With the right parameters the rate improves from $\\frac{\\kappa-1}{\\kappa+1}$ to $\\frac{\\sqrt\\kappa-1}{\\sqrt\\kappa+1}$, so about $\\sqrt\\kappa\\ln\\frac1\\varepsilon$ steps: this is **acceleration** (Nesterov's method achieves it for general convex functions).",
        "**SGD:** gradient noise has variance $\\sigma^2/B$; with a constant step size it converges only to a **noise ball** of radius proportional to $\\eta\\sigma^2/B$, so the step size is decayed, or the batch grown, to converge further.",
        "**Adam:** keeps running averages of the gradient $m$ and of its square $v$ with bias correction, and steps $w\\leftarrow w-\\eta\\frac{\\hat m}{\\sqrt{\\hat v}+\\epsilon}$: each coordinate gets its own scale, so the step is about $\\eta$ per coordinate regardless of gradient size.",
        "**Schedules:** linear **warmup** at the start (small steps while the statistics are poor), then cosine or step **decay**; the largest stable learning rate scales roughly with the batch size (**linear scaling rule**) up to a limit.",
        "**Regularization:** L2 penalty versus **weight decay**: identical for SGD but different for Adam; **AdamW** decouples the decay from the adaptive scaling.",
      ],
      theory: [
        "**Why conditioning is the bottleneck.** On a quadratic $f=\\frac12w^\\top Hw$ gradient descent shrinks the error along each eigenvector $i$ by $(1-\\eta\\lambda_i)$ per step. The step must satisfy $\\eta<2/\\lambda_{\\max}$ to avoid divergence along the steepest direction, but then the flattest direction ($\\lambda_{\\min}$) decays only like $(1-\\lambda_{\\min}/\\lambda_{\\max})^k=(1-1/\\kappa)^k$. When $\\kappa$ is large the iterates zigzag across the narrow valley while making slow progress along it. Rescaling the features or the coordinates reduces $\\kappa$.",
        "**How momentum accelerates.** Momentum averages past gradients: oscillating components (across the valley) cancel, while consistent components (along it) accumulate, so the effective step along the flat direction grows. With optimal parameters $\\eta=\\frac4{(\\sqrt L+\\sqrt\\mu)^2}$ and $\\beta=\\left(\\frac{\\sqrt\\kappa-1}{\\sqrt\\kappa+1}\\right)^2$ the contraction factor is $\\frac{\\sqrt\\kappa-1}{\\sqrt\\kappa+1}$. For $\\kappa=10^4$ that is the difference between about $1.4\\times10^5$ steps and about $1.4\\times10^3$ steps to reduce the error by $10^6$.",
        "**Adaptive methods.** AdaGrad, RMSProp and Adam divide each coordinate's step by a running estimate of its gradient magnitude. This acts as a **diagonal preconditioner**: parameters with consistently large gradients take smaller steps and rarely updated ones (for example embeddings of rare words) take relatively larger steps. Adam is the default for transformers; SGD with momentum often generalizes slightly better on image tasks, and the reasons are still debated.",
        "**Stochastic noise and generalization.** The noise of SGD is not only a nuisance: it helps escape sharp minima and saddle points, and the ratio of learning rate to batch size controls its scale, which empirically affects the flatness of the solution found and its generalization. The **linear scaling rule** (multiply the learning rate by $k$ when the batch is multiplied by $k$) keeps the noise scale constant up to batch sizes of a few thousand, after which returns diminish.",
      ],
      proofs: [
        "**A badly conditioned quadratic.** $f(x,y)=\\frac12(x^2+10y^2)$ has $\\mu=1$, $L=10$, so $\\kappa=10$. Gradient descent: $x\\leftarrow(1-\\eta)x$, $y\\leftarrow(1-10\\eta)y$. It diverges if $\\eta>\\frac2L=0.2$: for $\\eta=0.25$ the $y$ factor is $-1.5$, so $|y|$ grows by $1.5$ each step. The best step $\\eta=\\frac{2}{11}=0.1818$ gives factors $0.818$ for $x$ and $-0.818$ for $y$: the rate is $\\frac{\\kappa-1}{\\kappa+1}=\\frac9{11}=0.818$.",
        "**Gradient descent versus momentum, numbers.** Start from $(10,1)$ with norm $10.05$. Gradient descent with $\\eta=\\frac2{11}$: the distance to the minimum is $8.22$ after $1$ step, $3.69$ after $5$, $1.35$ after $10$, $0.18$ after $20$ and $0.024$ after $30$. Heavy ball with $\\eta=0.2309$ and $\\beta=0.2699$ (the optimal values for $\\kappa=10$): $7.80$, $1.33$, $0.086$, $0.0002$ and essentially $0$ at the same steps. The per-step rates are $0.818$ and $0.519=\\frac{\\sqrt{10}-1}{\\sqrt{10}+1}$.",
        "**Steps needed.** With condition number $\\kappa=10^4$ and a target accuracy of $\\varepsilon=10^{-6}$: gradient descent needs $\\kappa\\ln\\frac1\\varepsilon=10^4\\times13.8=1.4\\times10^5$ iterations, accelerated momentum needs $\\sqrt\\kappa\\ln\\frac1\\varepsilon=100\\times13.8=1.4\\times10^3$: a hundred times fewer. This is why even simple momentum helps so much on ill-conditioned problems.",
        "**One Adam step.** At the first step with gradient $g=0.5$, $\\beta_1=0.9$, $\\beta_2=0.999$: $m=0.1g=0.05$, $v=0.001g^2=0.00025$; bias correction divides by $1-\\beta_1=0.1$ and $1-\\beta_2=0.001$, giving $\\hat m=0.5$ and $\\hat v=0.25$. The step is $\\eta\\frac{\\hat m}{\\sqrt{\\hat v}}=\\eta\\frac{0.5}{0.5}=\\eta$: the size of the first step is the learning rate, whatever the scale of the gradient. A gradient 100 times larger gives the same step.",
        "**SGD noise ball.** For a strongly convex loss with gradient noise variance $\\sigma^2/B$, constant-step SGD satisfies $\\mathbb E\\|w_k-w^*\\|^2\\leq(1-\\eta\\mu)^k\\|w_0-w^*\\|^2+\\frac{\\eta\\sigma^2}{\\mu B}$. The first term decays geometrically and the second is a floor proportional to $\\eta/B$: halving the learning rate or doubling the batch halves the floor. Decaying $\\eta_k\\propto1/k$ lets the iterates converge to $w^*$ at rate $O(1/k)$.",
        "**Why the learning rate must be below $2/L$.** For $L$-smooth $f$ the descent lemma gives $f(w-\\eta\\nabla f)\\leq f(w)-\\eta\\left(1-\\frac{L\\eta}2\\right)\\|\\nabla f\\|^2$: the loss decreases iff $\\eta<\\frac2L$, and the guaranteed decrease is largest at $\\eta=\\frac1L$ (a decrease of $\\frac1{2L}\\|\\nabla f\\|^2$ per step).",
      ],
      example: [
        "**Training a transformer.** Typical recipe: AdamW with $\\beta=(0.9,0.95)$, a warmup of a few thousand steps, a peak learning rate around $10^{-4}$ to $10^{-3}$ and cosine decay to a tenth of the peak; gradient clipping keeps rare large gradients from destabilizing training.",
        "**Large-batch training.** Going from a batch of $256$ to $8192$ (a factor $32$) with the linear scaling rule multiplies the learning rate by $32$ together with a warmup; speedups saturate beyond the **critical batch size**, where the gradient noise is already small.",
        "**Feature scaling.** A linear model with one feature in meters (values $\\sim1$) and one in micrometers (values $\\sim10^6$) has $\\kappa\\sim10^{12}$; standardizing both makes $\\kappa$ close to $1$ and gradient descent converges in a handful of steps.",
      ],
      mistakes: [
        "Using a learning rate above $2/L$ (the loss rises or diverges) or so small that training appears stuck.",
        "Judging optimizers on training loss alone: the choice of optimizer also affects generalization.",
        "Adding L2 regularization to the loss in Adam and expecting the same effect as weight decay.",
        "Forgetting to shuffle the data, so that mini-batch gradients are biased.",
        "Tuning the learning rate on the test set instead of a validation set.",
      ],
      formulas: [
        "GD on $L$-smooth $f$: $\\eta<2/L$; strongly convex rate $\\frac{\\kappa-1}{\\kappa+1}$ at $\\eta=\\frac2{L+\\mu}$",
        "iterations: GD $\\kappa\\ln\\frac1\\varepsilon$; accelerated $\\sqrt\\kappa\\ln\\frac1\\varepsilon$",
        "heavy ball: $\\eta=\\frac4{(\\sqrt L+\\sqrt\\mu)^2}$, $\\beta=\\left(\\frac{\\sqrt\\kappa-1}{\\sqrt\\kappa+1}\\right)^2$",
        "Adam: $w\\leftarrow w-\\eta\\,\\hat m/(\\sqrt{\\hat v}+\\epsilon)$",
        "SGD floor: $\\eta\\sigma^2/(\\mu B)$",
      ],
      deep: {
        intro: [
          "**Second-order methods.** Newton's method $w\\leftarrow w-H^{-1}\\nabla f$ removes the dependence on conditioning (it converges quadratically near the optimum) but needs the Hessian and its inverse, $O(d^3)$ for $d$ parameters. **Quasi-Newton** methods (L-BFGS) and **natural gradient** / **K-FAC** approximate it cheaply.",
          "**Non-convexity.** In deep networks, most critical points in high dimensions are saddle points, and SGD escapes them thanks to noise. Empirically the loss landscape of wide networks has connected low-loss regions, and sharpness (the largest Hessian eigenvalue) at the end of training relates to the learning rate: training often operates at the **edge of stability** where $\\lambda_{\\max}\\approx2/\\eta$.",
          "**Variance reduction and distributed training.** SVRG and SAGA combine stochastic gradients with periodic full gradients to get linear convergence for finite sums. In **data-parallel** training the gradients of many workers are averaged (all-reduce); communication and the critical batch size limit scaling.",
        ],
        key: [
          "**Newton / quasi-Newton:** use curvature; $O(d^3)$ exactly.",
          "**Edge of stability:** sharpness $\\approx2/\\eta$ during training.",
          "**Variance reduction:** SVRG gives linear rates for finite sums.",
        ],
        example: [
          "**Newton on a quadratic.** For $f=\\frac12(x^2+10y^2)$ one Newton step from any point lands at the minimum, since $H^{-1}\\nabla f=w$ exactly.",
          "**Edge of stability.** With $\\eta=0.01$ the sharpness stabilizes around $200$ in many networks, matching $2/\\eta$.",
          "**All-reduce.** Averaging gradients of $64$ workers each with batch $32$ is equivalent to a single batch of $2048$.",
        ],
        mistakes: [
          "Applying Newton's method directly to non-convex losses, where the Hessian can be indefinite.",
          "Assuming SGD stalls at every saddle point.",
          "Scaling workers without raising the learning rate or beyond the critical batch size.",
        ],
        formulas: [
          "Newton: $w\\leftarrow w-H^{-1}\\nabla f$; cost $O(d^3)$",
          "edge of stability: $\\lambda_{\\max}(H)\\approx2/\\eta$",
          "data parallel: global batch $=B\\times$ workers",
        ],
      },
      quiz: [
        mc("Basics", "Gradient descent diverges on an $L$-smooth quadratic if the learning rate exceeds", "$2/L$", ["$1/L$", "$L$", "$\\mu$"], "The steepest direction overshoots."),
        mc("Basics", "The condition number of a loss is", "the ratio $L/\\mu$ of largest to smallest curvature", ["the number of parameters", "the learning rate", "the batch size"], "How elongated the valleys are."),
        mc("Key ideas", "Momentum accelerates gradient descent from rate $\\frac{\\kappa-1}{\\kappa+1}$ to", "$\\frac{\\sqrt\\kappa-1}{\\sqrt\\kappa+1}$", ["$\\kappa$", "$1$", "$\\frac1\\kappa$"], "Iterations scale like $\\sqrt\\kappa$ instead of $\\kappa$."),
        mc("Key ideas", "Adam divides each coordinate's step by", "a running estimate of the gradient's magnitude", ["the batch size", "the loss", "the number of layers"], "A diagonal preconditioner."),
        mc("Worked examples", "For $f=\\frac12(x^2+10y^2)$ the condition number is", "$10$", ["$1$", "$5$", "$100$"], "$L=10$, $\\mu=1$."),
        mc("Worked examples", "With $\\kappa=10^4$ and $\\varepsilon=10^{-6}$ accelerated methods need about how many iterations?", "$1.4\\times10^3$", ["$1.4\\times10^5$", "$10$", "$10^6$"], "$\\sqrt\\kappa\\ln(1/\\varepsilon)$."),
        mc("Worked examples", "The first Adam step with any nonzero gradient has size about", "the learning rate $\\eta$", ["the gradient", "zero", "$\\eta^2$"], "$\\hat m/\\sqrt{\\hat v}=\\pm1$.", true),
        mc("Theory and proofs", "The descent lemma shows the loss decreases at every step if", "$\\eta<2/L$", ["$\\eta>L$", "$\\eta=\\mu$", "the batch is large"], "$1-\\frac{L\\eta}2>0$."),
        mc("Theory and proofs", "With a constant step size SGD converges to", "a noise ball whose radius grows with $\\eta$ and shrinks with the batch size", ["exactly $w^*$", "a random point", "zero"], "Floor $\\propto\\eta\\sigma^2/(\\mu B)$."),
        mc("Theory and proofs", "The momentum rate improves on gradient descent because", "oscillating components cancel while consistent components accumulate", ["it uses the Hessian", "it uses more data", "it removes noise"], "Averaging past gradients.", true),
        mc("Common mistakes", "Adding an L2 penalty in Adam is", "not equivalent to weight decay (use AdamW)", ["identical to it", "forbidden", "always better"], "The adaptive scaling changes its effect."),
        mc("Common mistakes", "Badly scaled features make gradient descent", "slow, because the condition number is large", ["faster", "exact", "unaffected"], "Standardize the inputs."),
        mc("Common mistakes", "Tuning the learning rate on the test set", "overstates performance (use a validation set)", ["is the standard method", "gives unbiased results", "is required"], "The test set must stay untouched.", true),
        mc("Quick reference", "The linear scaling rule says that when the batch size is multiplied by $k$,", "multiply the learning rate by $k$", ["divide the learning rate by $k$", "keep it", "set it to $0$"], "Up to a limit."),
        mc("Quick reference", "Newton's method needs", "the Hessian ($O(d^3)$ to invert)", ["only gradients", "no derivatives", "a batch size"], "It removes conditioning but is expensive."),
      ],
    },
    {
      id: "transformers-self-attention-multi-head-positional-encoding-scaling",
      subject: "Computer Science",
      stage: "Graduate",
      review: GRAD_NOTE,
      title: "Transformers and Attention: Queries, Keys, Values and Scaling",
      keywords: ["scaled dot product self attention", "queries keys and values in attention", "multi head attention and transformer block", "positional encoding in transformers", "causal masking and autoregressive language models", "transformer parameter count and attention cost", "kv cache for inference", "what is a transformer model", "how does attention work in a transformer", "why do transformers use layer normalization and residual connections", "transformer model", "transformer architecture", "attention is all you need", "large language model architecture"],
      intro: [
        "The **Transformer** (Vaswani and others, 2017) is the architecture behind modern language models, and also of many vision, speech and protein models. It replaced recurrent networks, which read a sequence one step at a time, with **attention**: every position can look directly at every other position in a single layer, and all positions are processed **in parallel**, which suits GPUs and lets models scale to billions of parameters trained on trillions of tokens.",
        "The core operation is **self-attention**. Each input vector produces a **query** $q$, a **key** $k$ and a **value** $v$ by three learned linear maps. The query of one position is compared with the keys of all positions by dot products, the scores are turned into weights by a **softmax**, and the output is the weighted average of the values. Intuitively, the query says what the token is looking for, the keys advertise what each token contains, and the values carry the information to be passed on.",
        "A Transformer layer alternates attention (mixing information **between** positions) with a position-wise **feed-forward network** (processing each position independently), each wrapped in a **residual connection** and **layer normalization**. Stacking dozens of such layers gives deep models that are trained by the optimization methods of the previous guide, with backpropagation through the whole computation graph.",
      ],
      key: [
        "**Attention:** $\\text{Attn}(Q,K,V)=\\text{softmax}\\!\\left(\\frac{QK^\\top}{\\sqrt{d_k}}\\right)V$, where $Q,K\\in\\mathbb R^{n\\times d_k}$, $V\\in\\mathbb R^{n\\times d_v}$ for a sequence of $n$ tokens.",
        "**Scaling by $\\sqrt{d_k}$:** if query and key entries have unit variance, the dot product has variance $d_k$; dividing by $\\sqrt{d_k}$ keeps the softmax from saturating (which would give vanishing gradients).",
        "**Multi-head attention:** run $h$ attention heads in parallel with different projections of dimension $d/h$ each and concatenate; each head can learn a different relation (syntax, position, coreference).",
        "**Causal mask:** for next-token prediction, set the scores of future positions to $-\\infty$ before the softmax so that position $i$ attends only to positions $\\leq i$.",
        "**Positional encoding:** attention is permutation-equivariant, so positions must be injected: **sinusoidal** or **learned** embeddings added to the inputs, or **rotary** (RoPE) / relative encodings applied inside attention.",
        "**Block:** $x\\leftarrow x+\\text{Attn}(\\text{LN}(x))$, then $x\\leftarrow x+\\text{MLP}(\\text{LN}(x))$, where the MLP expands to $4d$ and back with a nonlinearity.",
        "**Cost:** attention takes $O(n^2d)$ time and $O(n^2)$ memory per layer; a layer has about $12d^2$ parameters ($4d^2$ in attention, $8d^2$ in the MLP).",
      ],
      theory: [
        "**Why attention works as a soft lookup.** If a query is nearly parallel to one key and far from the others, the softmax puts almost all weight on that position and the output is nearly that position's value: attention behaves like a **dictionary lookup** that is differentiable. With broader weights it averages. Because the weights are computed from the content, the model routes information based on what tokens **are**, not only where they are, and a token can access any other position in one step: path length $1$ rather than the $n$ steps of a recurrent network, which makes long-range dependencies easier to learn.",
        "**Why scaling matters.** For $d_k=64$ and unit-variance entries, the raw scores have standard deviation $\\sqrt{64}=8$, so the softmax inputs are of order $\\pm8$ and the largest weight is nearly $1$: the softmax is almost a hard maximum with gradients near zero. Dividing by $\\sqrt{d_k}=8$ brings the standard deviation back to $1$. Without it, larger heads would train poorly.",
        "**Parameters and compute.** Each layer has four $d\\times d$ matrices in attention ($W_Q,W_K,W_V,W_O$) and a two-matrix MLP with hidden size $4d$ ($8d^2$), so $12d^2$ in all. Training costs about $6$ floating-point operations per parameter per token, so a model with $N$ parameters trained on $D$ tokens needs about $6ND$ operations. The $n^2$ attention term dominates for long sequences, which motivates efficient variants (sparse, linear, FlashAttention for memory efficiency).",
        "**Training and inference.** A language model is trained to predict the next token (cross-entropy over a vocabulary), with the causal mask letting all positions be trained in parallel. At generation time tokens are produced one by one; the keys and values of earlier tokens do not change, so they are stored in a **KV cache** instead of being recomputed, trading memory for speed. Scaling laws show that loss falls smoothly as a power law in parameters, data and compute, which guided the design of large models.",
      ],
      proofs: [
        "**Attention on a tiny example.** Three tokens with $d_k=2$: $Q=K=\\begin{pmatrix}1&0\\\\0&1\\\\1&1\\end{pmatrix}$ and $V=\\begin{pmatrix}1&2\\\\3&0\\\\0&1\\end{pmatrix}$. The raw scores $QK^\\top$ are $\\begin{pmatrix}1&0&1\\\\0&1&1\\\\1&1&2\\end{pmatrix}$; divided by $\\sqrt2$ they become $0,0.707,1.414$ values. Row $1$ is $(0.707,0,0.707)$ and its softmax is $(0.401,0.198,0.401)$.",
        "**The outputs.** The full weight matrix is $\\begin{pmatrix}0.401&0.198&0.401\\\\0.198&0.401&0.401\\\\0.248&0.248&0.503\\end{pmatrix}$ (each row sums to $1$). The output of token $1$ is $0.401(1,2)+0.198(3,0)+0.401(0,1)=(0.995,1.203)$; token $2$ gives $(1.401,0.797)$ and token $3$ gives $(0.993,1.000)$. Token $3$, whose query is $(1,1)$, matches itself best ($0.503$) and the other two equally.",
        "**Causal masking.** For the same scores, masking out the future gives row $1$ weight $1$ on token $1$ only; row $2$ attends to tokens $1$ and $2$ with scores $(0,0.707)$, so weights $\\left(\\frac1{1+e^{0.707}},\\frac{e^{0.707}}{1+e^{0.707}}\\right)=(0.330,0.670)$; row $3$ uses all three. The mask is a lower-triangular pattern, which allows training on all positions of a sequence at once.",
        "**Why scaling.** If the entries of $q$ and $k$ are independent with mean $0$ and variance $1$, then $q\\cdot k=\\sum_{i=1}^{d_k}q_ik_i$ has mean $0$ and variance $d_k$. For $d_k=64$ the standard deviation is $8$; a score gap of $8$ already gives a softmax weight ratio $e^8\\approx3000$. After dividing by $\\sqrt{d_k}$ the variance is $1$ and the weights stay soft enough to carry gradients.",
        "**Parameter count of GPT-2 small.** Width $d=768$, $12$ layers. Per layer $12d^2=12\\cdot768^2=7{,}077{,}888$; for $12$ layers $84.9$ million. The token embedding matrix for a vocabulary of $50{,}257$ has $50{,}257\\cdot768=38.6$ million entries. Total about $123.5$ million, matching the quoted $124$ million parameters (positional embeddings and norms are small). With $h=12$ heads each head has dimension $768/12=64$.",
        "**Cost of attention and the KV cache.** For $n=2048$ tokens and $d=768$ the score matrix $QK^\\top$ needs $n^2d=2048^2\\cdot768=3.2\\times10^9$ multiply-adds per layer, and the weights matrix has $n^2=4.2\\times10^6$ entries per head. For generation, the cache holds $2d$ values (key and value) per layer per token: $2\\cdot12\\cdot768=18{,}432$ numbers, about $37$ kB in 16-bit precision per token, or $75$ MB for $2048$ tokens: memory, not arithmetic, often limits inference.",
      ],
      example: [
        "**Language models.** A decoder-only Transformer predicts the next token; chat assistants are such models fine-tuned on instructions and with reinforcement learning from human feedback.",
        "**Vision and multimodal.** Vision Transformers split an image into patches ($16\\times16$ pixels, $196$ tokens for a $224\\times224$ image) and treat them as a sequence; multimodal models feed image tokens and text tokens to one Transformer.",
        "**Translation (the original task).** An encoder reads the source sentence with unmasked self-attention and a decoder generates the target, attending to the encoder through **cross-attention**: the queries come from the decoder, the keys and values from the encoder.",
      ],
      mistakes: [
        "Forgetting the $\\sqrt{d_k}$ scaling, or applying the softmax over the wrong axis (it must sum to $1$ over the keys for each query).",
        "Omitting positional information: without it the model cannot tell \"dog bites man\" from \"man bites dog\".",
        "Leaking the future in a language model by omitting the causal mask, so that the model simply copies the next token during training.",
        "Believing attention weights are a complete explanation of the model's decision: they are only one part of the computation.",
        "Ignoring the $n^2$ cost when increasing the context length by a large factor.",
      ],
      formulas: [
        "$\\text{Attn}(Q,K,V)=\\text{softmax}(QK^\\top/\\sqrt{d_k})\\,V$",
        "parameters per layer $\\approx12d^2$; training compute $\\approx6ND$",
        "attention time $O(n^2d)$, memory $O(n^2)$ per head",
        "sinusoidal positions: $PE_{pos,2i}=\\sin(pos/10000^{2i/d})$, $PE_{pos,2i+1}=\\cos(\\cdot)$",
        "KV cache per token $=2\\cdot\\text{layers}\\cdot d$ numbers",
      ],
      deep: {
        intro: [
          "**What attention can express.** A single attention layer with enough heads can implement lookups, copying, and induction heads (finding earlier occurrences of the current token and copying what followed), which are thought to underlie **in-context learning**: the model adapts to examples placed in its prompt without any weight update. Transformers can in principle simulate any Turing machine given unbounded steps, but with fixed depth they are limited to roughly constant-depth circuit computations ($\\mathsf{TC}^0$).",
          "**Efficient attention.** FlashAttention computes exact attention in blocks that fit in fast on-chip memory, avoiding the $n^2$ memory traffic and giving large speedups; grouped-query attention shares keys and values across heads to shrink the KV cache; sparse and linear attention reduce the $n^2$ time at some cost in quality.",
          "**Scaling laws and emergence.** Test loss follows smooth power laws in parameters $N$, data $D$ and compute $C$; the **Chinchilla** analysis found that for a fixed compute budget model size and data should be scaled together (about $20$ tokens per parameter). Some abilities appear to emerge sharply with scale, though how much of that depends on the metric used is debated.",
        ],
        key: [
          "**Induction heads** and in-context learning.",
          "**FlashAttention / grouped-query attention** cut memory.",
          "**Scaling laws:** power laws; about $20$ tokens per parameter.",
        ],
        example: [
          "**Induction head.** Given \"... Alice met Bob ... Alice\", a head attends to the token after the earlier \"Alice\" and predicts \"met\".",
          "**Grouped-query.** A model with $32$ query heads sharing $8$ key-value heads has a KV cache $4$ times smaller.",
          "**Chinchilla.** A $70$B-parameter model should see about $1.4$ trillion tokens for its compute budget to be used well.",
        ],
        mistakes: [
          "Claiming a Transformer with fixed depth can solve arbitrary sequential computation in one forward pass.",
          "Reading the Chinchilla ratio as universal: it depends on the data quality and the training and inference tradeoff.",
          "Treating emergent abilities as proof of a sudden mechanism change.",
        ],
        formulas: [
          "loss $\\approx E+A/N^\\alpha+B/D^\\beta$",
          "compute-optimal: $D\\approx20N$ tokens",
          "grouped-query: KV cache scales with the number of KV heads",
        ],
      },
      quiz: [
        mc("Basics", "In self-attention each token produces", "a query, a key and a value", ["only a value", "a loss", "a label"], "Three learned linear maps."),
        mc("Basics", "The attention weights of one token over all positions", "sum to $1$ (after the softmax)", ["sum to $0$", "are all equal", "are negative"], "A weighted average of the values."),
        mc("Key ideas", "Dividing the scores by $\\sqrt{d_k}$ keeps", "the softmax from saturating", ["the loss from being negative", "the model small", "the keys equal"], "Dot-product variance grows with $d_k$."),
        mc("Key ideas", "A causal mask in a language model", "prevents a position from attending to later positions", ["removes the softmax", "doubles the parameters", "shuffles the input"], "So training matches generation."),
        mc("Worked examples", "In the tiny example, the weight matrix rows each", "sum to $1$", ["sum to $2$", "equal the values", "are zero"], "Softmax output."),
        mc("Worked examples", "The GPT-2 small model (width $768$, $12$ layers) has about", "$124$ million parameters", ["$124$ thousand", "$12$ billion", "$768$ million"], "$85$M in layers plus $39$M embeddings."),
        mc("Worked examples", "For $n=2048$ and $d=768$ the score computation $QK^\\top$ costs about", "$3.2\\times10^9$ multiply-adds per layer", ["$2048$", "$10^3$", "$10^{15}$"], "$n^2d$.", true),
        mc("Theory and proofs", "The raw dot product of two $d_k$-dimensional unit-variance vectors has variance", "$d_k$", ["$1$", "$d_k^2$", "$\\sqrt{d_k}$"], "A sum of $d_k$ independent terms."),
        mc("Theory and proofs", "Self-attention alone cannot tell the order of tokens because it is", "permutation-equivariant", ["linear", "recurrent", "convolutional"], "So positional information must be added."),
        mc("Theory and proofs", "The KV cache speeds up generation by", "storing the keys and values of earlier tokens", ["removing the softmax", "shrinking the vocabulary", "skipping layers"], "They do not change as new tokens are added.", true),
        mc("Common mistakes", "A language model trained without a causal mask would", "learn to copy the answer from future tokens", ["train faster and better", "have fewer parameters", "need no positions"], "It leaks the target."),
        mc("Common mistakes", "The softmax over attention scores must normalize across", "the keys, for each query", ["the queries", "the batch", "the layers"], "Each row of weights sums to $1$."),
        mc("Common mistakes", "Attention weights are", "only part of the model's computation, not a full explanation", ["the complete explanation", "always uniform", "equal to the loss"], "The values, MLPs and later layers matter too.", true),
        mc("Quick reference", "The parameters per Transformer layer are about", "$12d^2$", ["$d$", "$2d$", "$d^3$"], "$4d^2$ attention and $8d^2$ MLP."),
        mc("Quick reference", "Attention time grows with sequence length $n$ as", "$O(n^2)$", ["$O(n)$", "$O(\\log n)$", "$O(1)$"], "Every token attends to every other."),
      ],
    },
  );

  // ---- Neural networks: the worked network; vanishing gradients. ----
  const smallNet = (() => {
    const X = { x: [70, 240, 410] };
    const inputs = [[70, 70, "x1 = 1"], [70, 190, "x2 = 0.5"]];
    const hidden = [[240, 70, "h1 = 0.574"], [240, 190, "h2 = 0.512"]];
    const out = [410, 130];
    let inner = "";
    const W1 = [[0.1, 0.4], [0.2, -0.3]];
    hidden.forEach(([hx, hy], j) => inputs.forEach(([ix, iy], i) => {
      inner += arrow(ix + 24, iy, hx - 26, hy, "fg-ink");
      const t = i === j ? 0.3 : 0.7;
      inner += text(ix + 24 + (hx - 26 - ix - 24) * t, iy + (hy - iy) * t + (i === j ? -6 : 14), String(W1[j][i]), label("fg-ta", "middle", 11));
    }));
    const W2 = [0.3, -0.2];
    hidden.forEach(([hx, hy], j) => {
      inner += arrow(hx + 26, hy, out[0] - 26, out[1], "fg-ink");
      inner += text(hx + 26 + (out[0] - 26 - hx - 26) * 0.5, hy + (out[1] - hy) * 0.5 + (j === 0 ? -6 : 14), String(W2[j]), label("fg-tb", "middle", 11));
    });
    inputs.concat(hidden).forEach(([x, y, s]) => { inner += circle(x, y, 24, "fg-fill-a") + text(x, y + 4, s, label("fg-t", "middle", 10)); });
    inner += circle(out[0], out[1], 28, "fg-fill-c") + text(out[0], out[1] - 2, "p = 0.542", label("fg-t", "middle", 10)) + text(out[0], out[1] + 12, "loss 0.612", label("fg-tm", "middle", 9));
    inner += text(70, 20, "input", label("fg-tm", "middle", 12)) + text(240, 20, "hidden (sigmoid)", label("fg-tm", "middle", 12)) + text(410, 20, "output", label("fg-tm", "middle", 12));
    inner += text(240, 248, "forward pass: weights on the edges, target y = 1", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A network with two inputs 1 and 0.5, two hidden sigmoid units with activations 0.574 and 0.512, and one output with probability 0.542 and loss 0.612, with the weights written on the edges", { w: 480, h: 260 });
  })();
  const vanishing = (() => {
    const c = chart({ x: [0, 10.5], y: [-6.5, 0.8], pad: { l: 50, r: 16, t: 24, b: 40 } });
    let inner = c.axes({ xlabel: "layers L", ylabel: "log10 of gradient factor", origin: false, xticks: [[0], [2], [4], [6], [8], [10]], yticks: [[0], [-2], [-4], [-6]] });
    for (let L = 0; L < 10; L++) inner += c.line(L, -0.602 * L, L + 1, -0.602 * (L + 1), "fg-b");
    for (let L = 0; L <= 10; L++) inner += c.point(L, -0.602 * L, "fg-dot", 3.5);
    inner += c.line(0, 0, 10, 0, "fg-c") + c.text(5, 0.4, "ReLU path: factor 1", label("fg-tc", "middle", 11));
    inner += c.text(5.4, -3.3, "sigmoid: at most 0.25 per layer", label("fg-tb", "start", 11));
    inner += c.text(9.9, -5.7, "10 layers: 9.5e-7", label("fg-tb", "end", 11));
    return c.wrap(inner, "Chart of log base ten of the largest possible gradient factor against the number of layers: for sigmoid layers it falls linearly to about minus six after ten layers, which is 0.25 to the tenth power, while a ReLU path keeps the factor at one");
  })();
  FIGURES["neural-networks-backpropagation-chain-rule-initialization"] = [
    { section: "Key ideas", caption: "The worked network: the forward pass gives p = 0.542.", svg: smallNet },
    { section: "Worked examples", caption: "Each sigmoid layer can shrink the backward signal by a factor of 4 or more.", svg: vanishing },
  ];

  // ---- Generalization: growth function; why intervals cannot shatter three points. ----
  const growth = (() => {
    const c = chart({ x: [0, 11], y: [0, 1100], pad: { l: 52, r: 16, t: 24, b: 40 } });
    const binom = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - i + 1)) / i; return Math.round(r); };
    const sauer = (m) => [0, 1, 2, 3].reduce((s, i) => s + (i <= m ? binom(m, i) : 0), 0);
    let inner = c.axes({ xlabel: "number of points m", ylabel: "labelings", origin: false, xticks: [[0], [2], [4], [6], [8], [10]], yticks: [[256], [512], [1024]] });
    for (let m = 1; m < 10; m++) inner += c.line(m, 2 ** m, m + 1, 2 ** (m + 1), "fg-b") + c.line(m, sauer(m), m + 1, sauer(m + 1), "fg-a");
    for (let m = 1; m <= 10; m++) inner += c.point(m, 2 ** m, "fg-dot", 3) + c.point(m, sauer(m), "fg-dot", 3);
    inner += c.text(6.4, 520, "all labelings 2^m", label("fg-tb", "end", 11)) + c.text(10.4, 230, "VC dimension 3: 176 at m = 10", label("fg-ta", "end", 11));
    return c.wrap(inner, "Chart of the number of labelings of m points: all labelings grow as two to the m, reaching 1024 at ten points, while a class of VC dimension three produces at most 176 labelings at ten points, which grows only polynomially");
  })();
  const intervals = (() => {
    let inner = text(240, 18, "intervals on a line: VC dimension 2", label("fg-ta", "middle", 13));
    inner += line(40, 80, 440, 80, "fg-axis");
    [[120, "+"], [240, "-"], [360, "+"]].forEach(([x, s]) => { inner += circle(x, 80, 13, s === "+" ? "fg-fill-c" : "fg-fill-b") + text(x, 85, s, label("fg-t", "middle", 14)); });
    inner += text(120, 56, "x1", label("fg-tm", "middle", 11)) + text(240, 56, "x2", label("fg-tm", "middle", 11)) + text(360, 56, "x3", label("fg-tm", "middle", 11));
    inner += `<rect x="100" y="94" width="280" height="22" rx="6" class="fg-b" stroke-dasharray="5 4"/>`;
    inner += text(240, 132, "an interval that contains x1 and x3 must also contain x2", label("fg-tb", "middle", 12));
    inner += text(240, 156, "so the labeling + - + is impossible: 3 points cannot be shattered", label("fg-t", "middle", 12));
    inner += text(240, 188, "two points: ++, +-, -+, -- are all possible  →  VC dimension = 2", label("fg-tc", "middle", 12));
    inner += text(240, 212, "labelings of m points: m(m+1)/2 + 1 = 4, 7, 11, 16 for m = 2, 3, 4, 5", label("fg-tm", "middle", 11));
    return FG.svg(inner, "Three points on a line labeled plus, minus, plus: any interval that covers the first and third point also covers the middle one, so the labeling cannot be realized; two points can be labeled in all four ways, so intervals have VC dimension two", { w: 480, h: 226 });
  })();
  FIGURES["generalization-pac-learning-sample-complexity-no-free-lunch"] = [
    { section: "Key ideas", caption: "Finite VC dimension: labelings grow polynomially, not as 2^m.", svg: growth },
    { section: "Worked examples", caption: "Intervals cannot produce the labeling + - + on three points.", svg: intervals },
  ];

  // ---- Reinforcement learning: the interaction loop; value iteration. ----
  const loop = (() => {
    let inner = rect(40, 40, 150, 60, "fg-fill-a", 8) + text(115, 76, "Agent (policy π)", label("fg-ta", "middle", 13));
    inner += rect(290, 40, 150, 60, "fg-fill-b", 8) + text(365, 76, "Environment", label("fg-tb", "middle", 13));
    inner += arrow(190, 56, 290, 56, "fg-ink") + text(240, 48, "action a", label("fg-t", "middle", 12));
    inner += arrow(290, 86, 190, 86, "fg-ink") + text(240, 106, "state s', reward r", label("fg-t", "middle", 12));
    inner += text(240, 150, "goal: maximize the return  G = r1 + γ r2 + γ² r3 + …", label("fg-tc", "middle", 12));
    inner += text(240, 174, "value-based: learn Q(s,a);  policy-based: adjust π directly", label("fg-tm", "middle", 11));
    inner += text(240, 194, "exploration: the data depend on the agent's own choices", label("fg-tm", "middle", 11));
    return FG.svg(inner, "The agent and environment loop: the agent sends an action to the environment, which returns the next state and a reward; the goal is to maximize the discounted sum of rewards", { w: 480, h: 210 });
  })();
  const valueIter = (() => {
    const c = chart({ x: [0, 14], y: [0, 9.5], pad: { l: 44, r: 16, t: 24, b: 40 } });
    let inner = c.axes({ xlabel: "sweep k", ylabel: "V_k(A)", origin: false, xticks: [[0], [4], [8], [12]], yticks: [[2], [4], [6], [8]] });
    let V = 0; const vs = [0];
    for (let k = 0; k < 14; k++) { V = 3 + 0.63 * V; vs.push(V); }
    for (let k = 0; k < 14; k++) inner += c.line(k, vs[k], k + 1, vs[k + 1], "fg-a");
    vs.forEach((v, k) => { inner += c.point(k, v, "fg-dot", 3.5); });
    inner += c.line(0, 8.108, 14, 8.108, "fg-c", true) + c.text(13.8, 8.7, "V*(A) = 8.108", label("fg-tc", "end", 11));
    inner += c.text(6.5, 3.2, "V1 = 3, V2 = 4.89, V3 = 6.08 ...", label("fg-ta", "start", 11));
    return c.wrap(inner, "Chart of value iteration on the example: the value of state A rises from zero through 3, 4.89 and 6.08 toward the optimal value 8.108, shown as a dashed line");
  })();
  FIGURES["reinforcement-learning-mdp-bellman-q-learning-policy-gradient"] = [
    { section: "Key ideas", caption: "The agent-environment loop.", svg: loop },
    { section: "Worked examples", caption: "Value iteration converges geometrically to V*(A) = 8.108.", svg: valueIter },
  ];

  // ---- Graphical models: the rain/sprinkler network; the posterior of rain. ----
  const rainNet = (() => {
    const node = (x, y, str, cls) => circle(x, y, 28, cls) + text(x, y + 4, str, label("fg-t", "middle", 12));
    let inner = node(240, 50, "Rain", "fg-fill-a") + node(120, 150, "Sprinkler", "fg-fill-b") + node(360, 150, "Wet", "fg-fill-c");
    inner += arrow(222, 74, 142, 128, "fg-ink") + arrow(258, 74, 338, 128, "fg-ink") + arrow(150, 150, 328, 150, "fg-ink");
    inner += text(240, 22, "P(R=1) = 0.2", label("fg-ta", "middle", 11));
    inner += text(60, 196, "P(S=1 | R=1) = 0.01", label("fg-tb", "start", 11)) + text(60, 212, "P(S=1 | R=0) = 0.4", label("fg-tb", "start", 11));
    inner += text(300, 196, "P(W=1 | S,R): (0,0) 0   (1,0) 0.9", label("fg-tc", "start", 10)) + text(300, 212, "(0,1) 0.8   (1,1) 0.99", label("fg-tc", "start", 10));
    inner += text(240, 240, "joint = P(R) P(S|R) P(W|S,R): 7 numbers", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A Bayesian network with Rain as a parent of Sprinkler and of Wet grass, and Sprinkler also a parent of Wet grass, with the conditional probability tables written below", { w: 480, h: 252 });
  })();
  const posterior = (() => {
    const c = chart({ x: [0, 4.6], y: [0, 1.15], pad: { l: 44, r: 16, t: 24, b: 56 } });
    const bars = [["prior", 0.2], ["wet grass", 0.358], ["wet + sprinkler on", 0.0068], ["wet + sprinkler off", 1]];
    let inner = c.axes({ ylabel: "P(rain)", origin: false, yticks: [[0], [0.5], [1]] });
    bars.forEach(([name, v], i) => {
      inner += c.rect(i + 0.7, 0, i + 1.3, v, i === 2 ? "fg-fill-b" : "fg-fill-a");
      inner += c.text(i + 1, v + 0.07, v < 0.01 ? "0.0068" : String(v), label("fg-t", "middle", 11));
    });
    ["P(R)", "P(R | W)", "P(R | W, S=1)", "P(R | W, S=0)"].forEach((s, i) => { inner += FG.text(c.X(i + 1), c.h - 24, s, { cls: "fg-tm", size: 10, anchor: "middle" }); });
    inner += FG.text(c.X(2.3), 14, "explaining away: the sprinkler explains the wetness", { cls: "fg-tb", size: 11, anchor: "middle" });
    return c.wrap(inner, "Bar chart of the probability of rain: 0.2 as a prior, 0.358 after observing wet grass, 0.0068 after also learning the sprinkler was on, and 1 if the sprinkler was off");
  })();
  FIGURES["probabilistic-graphical-models-bayesian-networks-d-separation-inference"] = [
    { section: "Key ideas", caption: "A Bayesian network: each node has a table given its parents.", svg: rainNet },
    { section: "Worked examples", caption: "Evidence changes the probability of rain; the sprinkler explains away the wet grass.", svg: posterior },
  ];

  // ---- Optimization: paths on a badly conditioned quadratic; convergence curves. ----
  const runPaths = (steps) => {
    const run = (lr, beta) => {
      let x = [10, 1]; let v = [0, 0]; const pts = [x.slice()];
      for (let t = 0; t < steps; t++) {
        const g = [x[0], 10 * x[1]];
        v = [beta * v[0] + g[0], beta * v[1] + g[1]];
        x = [x[0] - lr * v[0], x[1] - lr * v[1]];
        pts.push(x.slice());
      }
      return pts;
    };
    return { gd: run(2 / 11, 0), mom: run(0.2308861570204069, 0.26987386361223836) };
  };
  const contours = (() => {
    const c = chart({ x: [-2, 11], y: [-2.2, 2.2], pad: { l: 30, r: 16, t: 24, b: 30 } });
    let inner = "";
    [2, 12, 40, 100].forEach((level) => {
      let d = "";
      for (let k = 0; k <= 60; k++) { const a = (2 * Math.PI * k) / 60; d += `${k ? "L" : "M"}${FG.n(c.X(Math.sqrt(level) * Math.cos(a)))},${FG.n(c.Y(Math.sqrt(level / 10) * Math.sin(a)))} `; }
      inner += FG.path(d + "Z", "fg-grid");
    });
    const { gd, mom } = runPaths(12);
    const draw = (pts, cls) => pts.slice(1).map((p, i) => c.line(pts[i][0], pts[i][1], p[0], p[1], cls)).join("") + pts.map((p) => c.point(p[0], p[1], "fg-dot", 2.5)).join("");
    inner += draw(gd, "fg-a") + draw(mom, "fg-b");
    inner += c.text(10.8, 1.7, "start (10, 1)", label("fg-tm", "end", 11));
    inner += c.text(-1.8, 1.85, "gradient descent: zigzags, rate 0.818", label("fg-ta", "start", 11)) + c.text(-1.8, 1.45, "momentum: bigger swings, but rate 0.519", label("fg-tb", "start", 11));
    return c.wrap(inner, "Contour ellipses of the function x squared plus ten y squared over two with two optimization paths from the point (10, 1): gradient descent zigzags across the narrow valley, while heavy-ball momentum reaches the minimum in fewer steps");
  })();
  const convergence = (() => {
    const c = chart({ x: [0, 31], y: [-4.2, 1.2], pad: { l: 50, r: 16, t: 24, b: 40 } });
    let inner = c.axes({ xlabel: "step", ylabel: "log10 distance to the minimum", origin: false, xticks: [[0], [10], [20], [30]], yticks: [[0], [-2], [-4]] });
    const { gd, mom } = runPaths(30);
    const lg = (p) => Math.max(-4.1, Math.log10(Math.hypot(p[0], p[1])));
    for (let t = 0; t < 30; t++) inner += c.line(t, lg(gd[t]), t + 1, lg(gd[t + 1]), "fg-a") + c.line(t, lg(mom[t]), t + 1, lg(mom[t + 1]), "fg-b");
    inner += c.text(30.5, -0.4, "gradient descent: rate 0.818", label("fg-ta", "end", 11)) + c.text(8, -3.3, "momentum: rate 0.519", label("fg-tb", "start", 11));
    return c.wrap(inner, "Chart of the base ten logarithm of the distance to the minimum over thirty steps: gradient descent decreases along a line with slope for rate 0.818, momentum decreases faster with rate 0.519 and reaches the plotting floor after about twenty steps");
  })();
  FIGURES["optimization-for-machine-learning-sgd-momentum-adam-conditioning"] = [
    { section: "Key ideas", caption: "On an elongated valley both methods oscillate across it; momentum converges faster.", svg: contours },
    { section: "Worked examples", caption: "Convergence rates 0.818 (gradient descent) and 0.519 (momentum) for condition number 10.", svg: convergence },
  ];

  // ---- Transformers: the attention weights; the transformer block. ----
  const heat = (() => {
    const A = [[0.401, 0.198, 0.401], [0.198, 0.401, 0.401], [0.248, 0.248, 0.503]];
    let inner = text(240, 18, "attention weights softmax(QKᵀ/√2) for 3 tokens", label("fg-ta", "middle", 13));
    ["token 1", "token 2", "token 3"].forEach((s, j) => { inner += text(150 + j * 80, 48, s, label("fg-tm", "middle", 11)); });
    A.forEach((row, i) => {
      inner += text(76, 92 + i * 56, `query ${i + 1}`, label("fg-tm", "end", 11));
      row.forEach((w, j) => {
        inner += `<rect x="${112 + j * 80}" y="${62 + i * 56}" width="76" height="52" rx="4" fill="var(--fig-a)" fill-opacity="${(w * 1.5).toFixed(2)}" stroke="var(--fig-a)"/>` + text(150 + j * 80, 94 + i * 56, w.toFixed(3), label("fg-t", "middle", 13));
      });
    });
    inner += text(240, 246, "each row sums to 1; the outputs are weighted averages of the value vectors", label("fg-tm", "middle", 11));
    inner += text(240, 264, "token 1 output: 0.401(1,2) + 0.198(3,0) + 0.401(0,1) = (0.995, 1.203)", label("fg-tc", "middle", 11));
    return FG.svg(inner, "A three by three grid of attention weights, with rows for the three queries and columns for the three keys: the rows are 0.401, 0.198, 0.401; 0.198, 0.401, 0.401; and 0.248, 0.248, 0.503, each summing to one", { w: 480, h: 276 });
  })();
  const block = (() => {
    const box = (y, str, cls) => rect(120, y, 240, 34, cls, 6) + text(240, y + 22, str, label("fg-t", "middle", 12));
    let inner = text(240, 14, "one Transformer layer", label("fg-ta", "middle", 13));
    inner += box(212, "input x (n tokens, width d)", "fg-box");
    inner += box(160, "LayerNorm", "fg-fill-d") + box(112, "multi-head attention   4d²", "fg-fill-a");
    inner += box(60, "LayerNorm + MLP (d → 4d → d)   8d²", "fg-fill-b");
    inner += arrow(240, 212, 240, 196, "fg-ink") + arrow(240, 160, 240, 146, "fg-ink") + arrow(240, 112, 240, 94, "fg-ink");
    inner += `<path d="M120 229 H92 V129 H120" class="fg-c" fill="none"/>` + `<path d="M360 129 H388 V77 H360" class="fg-c" fill="none"/>`;
    inner += text(86, 180, "residual", label("fg-tc", "end", 11)) + text(394, 108, "residual", label("fg-tc", "start", 11));
    inner += text(240, 46, "output  (about 12d² parameters per layer)", label("fg-tm", "middle", 11));
    inner += text(240, 266, "x ← x + Attn(LN(x));  x ← x + MLP(LN(x))", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A diagram of one Transformer layer: the input goes through layer normalization and multi-head attention with a residual connection, then layer normalization and a feed-forward network with a second residual connection, using about twelve d squared parameters", { w: 480, h: 278 });
  })();
  FIGURES["transformers-self-attention-multi-head-positional-encoding-scaling"] = [
    { section: "Key ideas", caption: "Attention weights from the worked example: each row sums to 1.", svg: heat },
    { section: "Worked examples", caption: "A Transformer layer: attention, then an MLP, each with a residual connection.", svg: block },
  ];
})();
