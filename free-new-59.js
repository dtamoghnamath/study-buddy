// Free-response questions for guides added after the first library (batch 59: computer science, graduate, machine learning).

(() => {
  Object.assign(FREE_RESPONSE, {
    "neural-networks-backpropagation-chain-rule-initialization": [
      fr(
        "A network has input $x=1$, hidden unit $h=\\sigma(w_1x)$ with $w_1=0.5$, linear output $\\hat y=w_2h$ with $w_2=2$, and loss $\\frac12(\\hat y-1)^2$. (a) Compute the forward pass. (b) Use backpropagation to find $\\partial\\mathcal L/\\partial w_2$ and $\\partial\\mathcal L/\\partial w_1$. (c) Why is the backward pass about as expensive as the forward pass?",
        "**(a)** $z=0.5$, $h=\\sigma(0.5)=0.6225$, $\\hat y=1.2449$, loss $\\frac12(0.2449)^2=0.0300$.",
        "**(b)** $\\frac{\\partial\\mathcal L}{\\partial\\hat y}=\\hat y-1=0.2449$. Then $\\frac{\\partial\\mathcal L}{\\partial w_2}=0.2449\\cdot h=0.1525$. Back to the hidden unit: $\\frac{\\partial\\mathcal L}{\\partial h}=0.2449\\cdot w_2=0.4898$, and through the sigmoid $\\frac{\\partial\\mathcal L}{\\partial z}=0.4898\\cdot h(1-h)=0.4898\\cdot0.2350=0.1151$, so $\\frac{\\partial\\mathcal L}{\\partial w_1}=0.1151\\cdot x=0.1151$.",
        "**(c)** Each node in the graph is visited once in each direction, and each local derivative costs about as much as the forward operation (a matrix multiplication by the transpose, an elementwise product). Reverse mode shares the intermediate results instead of differentiating once per parameter, so the whole gradient costs a small constant multiple of one forward pass.",
      ),
      fr(
        "(a) How much can a gradient be shrunk by passing through $6$ sigmoid layers (ignoring weights)? (b) Count the parameters of a $100$-$50$-$10$ fully connected network. (c) Why does initializing all weights to $0$ fail? (d) Verify that the ReLU network $h_1=\\max(0,x_1+x_2)$, $h_2=\\max(0,x_1+x_2-1)$, output $h_1-2h_2$ computes XOR.",
        "**(a)** The sigmoid derivative is at most $\\frac14$, so by at most $0.25^6=2.4\\times10^{-4}$.",
        "**(b)** $100\\cdot50+50+50\\cdot10+10=5{,}560$.",
        "**(c)** With all weights equal every hidden unit computes the same value and receives the same gradient, so the units stay identical forever; the layer behaves like a single unit. Random initialization breaks the symmetry (and its scale, such as $2/n_{in}$ for ReLU, keeps activations well scaled).",
        "**(d)** Inputs $(0,0)\\to h_1=0,h_2=0\\to0$; $(0,1)\\to h_1=1,h_2=0\\to1$; $(1,0)\\to1$; $(1,1)\\to h_1=2,h_2=1\\to2-2=0$. The outputs $0,1,1,0$ are XOR, which no linear model can compute.",
      ),
    ],
    "generalization-pac-learning-sample-complexity-no-free-lunch": [
      fr(
        "(a) How many examples suffice to PAC-learn conjunctions of literals over $5$ Boolean variables with $\\varepsilon=0.1$ and $\\delta=0.1$ in the realizable case? (b) Show that intervals on a line have VC dimension $2$. (c) Bound the number of labelings of $8$ points by a class of VC dimension $2$. (d) What does the no-free-lunch theorem say?",
        "**(a)** $|\\mathcal H|=3^5=243$, so $m\\geq\\frac1{0.1}(\\ln243+\\ln10)=10(5.49+2.30)=77.96$: about $78$ examples.",
        "**(b)** Two points $x_1<x_2$ can be labeled all four ways ($++$, $+-$, $-+$ and $--$ with an empty interval). For three points $x_1<x_2<x_3$ the labeling $+,-,+$ is impossible, because an interval containing $x_1$ and $x_3$ contains $x_2$. So the VC dimension is $2$.",
        "**(c)** $\\binom80+\\binom81+\\binom82=1+8+28=37$ labelings, against $2^8=256$ unrestricted.",
        "**(d)** For every learning algorithm and every sample size smaller than half the domain there is a distribution (or labeling) on which it has large error: without assumptions that restrict the hypothesis class, nothing can be learned from finite data.",
      ),
      fr(
        "(a) Show that axis-aligned rectangles in the plane shatter some set of $4$ points. (b) Why can they not shatter any $5$ points? (c) Derive the finite-class sample size from the union bound. (d) Why must the test set not be used to choose among many models?",
        "**(a)** Take four points in a diamond: left, right, top, bottom. For any subset, the smallest rectangle containing that subset excludes the others (the diamond's points are in convex position along the two axes), so all $16$ labelings are realizable. The VC dimension is at least $4$.",
        "**(b)** Among five points take one with the smallest and one with the largest $x$, and the smallest and largest $y$: at most four points are extreme. Label these extreme points positive and a remaining point negative: any rectangle containing the positives contains the bounding box of the extreme points, hence the fifth point. So no $5$ points are shattered, and the VC dimension is exactly $4$.",
        "**(c)** A fixed hypothesis with error above $\\varepsilon$ is consistent with $m$ independent examples with probability at most $(1-\\varepsilon)^m\\leq e^{-\\varepsilon m}$. By the union bound some bad hypothesis is consistent with probability at most $|\\mathcal H|e^{-\\varepsilon m}$. Requiring this to be at most $\\delta$ gives $m\\geq\\frac1\\varepsilon(\\ln|\\mathcal H|+\\ln\\frac1\\delta)$.",
        "**(d)** Each choice made by looking at the test set makes the effective hypothesis class larger and the chosen model fits the test set by chance; the guarantee (and the estimate of true error) no longer applies. A separate validation set absorbs the selection, leaving the test set to give an unbiased final estimate.",
      ),
    ],
    "reinforcement-learning-mdp-bellman-q-learning-policy-gradient": [
      fr(
        "With $\\gamma=0.9$, a state has action \"stay\" (reward $1$, remain in the state) and action \"leave\" (reward $5$, then the episode ends). (a) Compute the value of always staying and of leaving, and choose. (b) Do a TD(0) update: $V(s)=4$, $r=2$, $V(s')=5$, $\\gamma=0.9$, $\\alpha=0.2$. (c) How many value-iteration sweeps guarantee error below $1\\%$ of the initial error? (d) Why does a greedy agent need exploration?",
        "**(a)** Staying forever: $\\frac1{1-0.9}=10$. Leaving: $5$. The optimal choice is to stay (value $10$), by the Bellman equation $V=\\max(1+0.9V,5)$ whose solution is $V=10$.",
        "**(b)** TD error $=2+0.9\\cdot5-4=2.5$; new $V(s)=4+0.2\\cdot2.5=4.5$.",
        "**(c)** The error shrinks by at least $\\gamma=0.9$ per sweep: $0.9^{44}=0.0097<0.01$ (and $0.9^{43}=0.0108$), so $44$ sweeps.",
        "**(d)** The agent only learns the value of actions it tries. If its first estimates make one action look worse, a purely greedy agent never tries it again and never discovers that it is better. Randomness ($\\epsilon$-greedy), optimism or confidence bounds ensure every action is tried enough.",
      ),
      fr(
        "(a) A softmax policy over two actions has $\\theta=(0,0)$. The agent takes action $2$ and receives reward $R=2$. With learning rate $0.1$ give the REINFORCE update and the new probability of action $2$. (b) Repeat with a baseline $b=1$. (c) Contrast Q-learning and SARSA. (d) What planning horizon does $\\gamma=0.99$ correspond to?",
        "**(a)** $\\nabla_\\theta\\ln\\pi(a=2)=(0-0.5,1-0.5)=(-0.5,0.5)$. The update is $0.1\\cdot2\\cdot(-0.5,0.5)=(-0.1,0.1)$, so $\\theta=(-0.1,0.1)$ and $\\pi(2)=\\sigma(0.2)=0.550$.",
        "**(b)** With the baseline the weight is $R-b=1$: the update is $0.1\\cdot1\\cdot(-0.5,0.5)=(-0.05,0.05)$ and $\\pi(2)=\\sigma(0.1)=0.525$. The baseline halves the step here; it leaves the expected gradient unchanged and lowers its variance.",
        "**(c)** Q-learning is **off-policy**: its target uses $\\max_{a'}Q(s',a')$, the value of the best next action, whatever the agent actually does. SARSA is **on-policy**: its target uses the value of the action actually taken next, so it learns the value of the exploring policy (and is more cautious near risks).",
        "**(d)** About $\\frac1{1-\\gamma}=100$ steps: rewards much further than that in the future are discounted by more than $e^{-1}$.",
      ),
    ],
    "probabilistic-graphical-models-bayesian-networks-d-separation-inference": [
      fr(
        "A network over binary variables has edges $A\\to B$, $A\\to C$, $B\\to D$, $C\\to D$. (a) How many free parameters does it have, versus an unrestricted joint? (b) Is $B\\perp C$ given $A$? Given $A$ and $D$? (c) With $P(A)=0.3$, $P(B|A)=0.9$, $P(B|\\lnot A)=0.2$, find $P(B)$ and $P(A|B)$. (d) Why is exact inference exponential in the treewidth?",
        "**(a)** $1$ (for $A$) $+2$ (for $B$) $+2$ (for $C$) $+4$ (for $D$ given $B,C$) $=9$, versus $2^4-1=15$.",
        "**(b)** Given $A$ the only path $B\\leftarrow A\\to C$ is a fork blocked by $A$, and the other path $B\\to D\\leftarrow C$ is a collider blocked while $D$ is unobserved: $B\\perp C\\mid A$ holds. Given $A$ **and $D$** the collider is opened, so $B$ and $C$ become dependent again.",
        "**(c)** $P(B)=0.3\\cdot0.9+0.7\\cdot0.2=0.27+0.14=0.41$ and $P(A|B)=\\frac{0.27}{0.41}=0.659$ (Bayes' rule).",
        "**(d)** Variable elimination creates factors over the neighbors of the variable removed; the largest factor has size $k^{w+1}$ for treewidth $w$ and $k$ states per variable, and its size sets the cost. Trees ($w=1$) are cheap, grids and dense graphs are expensive.",
      ),
      fr(
        "(a) Two independent causes $C_1,C_2$ each occur with probability $0.1$; the effect $E$ happens if either occurs. Find $P(C_1|E)$ and $P(C_1|E,C_2)$. (b) A batch of $10$ flips had $8$ heads; coin A has bias $0.6$, coin B $0.5$, equal prior. What is the posterior that A produced it (the E step of EM)? (c) Compare brute-force and message-passing cost on a chain of $20$ binary variables. (d) What is Markov equivalence?",
        "**(a)** $P(E)=1-0.9^2=0.19$ and $P(C_1|E)=\\frac{0.1}{0.19}=0.526$. If we also know $C_2$ occurred, $E$ is already explained: $P(C_1|E,C_2)=P(C_1)=0.1$ (explaining away).",
        "**(b)** Likelihoods $0.6^8\\cdot0.4^2=0.002687$ for A and $0.5^{10}=0.000977$ for B, so the posterior for A is $\\frac{0.002687}{0.002687+0.000977}=0.733$. The M step then re-estimates each coin's bias from the posterior-weighted counts of heads.",
        "**(c)** Brute force sums over $2^{20}=1{,}048{,}576$ assignments; message passing along the chain uses about $nk^2=20\\cdot4=80$ operations.",
        "**(d)** Two DAGs are Markov equivalent if they imply the same conditional independences, such as $A\\to B\\to C$, $A\\leftarrow B\\leftarrow C$ and $A\\leftarrow B\\to C$. Observational data cannot distinguish them; the collider $A\\to B\\leftarrow C$ is distinguishable.",
      ),
    ],
    "optimization-for-machine-learning-sgd-momentum-adam-conditioning": [
      fr(
        "For $f(x,y)=\\frac12(x^2+4y^2)$: (a) Give $L$, $\\mu$, $\\kappa$, the largest stable learning rate and the best one with its rate. (b) What rate does heavy-ball momentum reach? (c) How many iterations to reduce the error by $10^{-4}$ for $\\kappa=100$, by gradient descent and by an accelerated method? (d) What does the first Adam step look like?",
        "**(a)** $L=4$, $\\mu=1$, $\\kappa=4$. Stable if $\\eta<\\frac2L=0.5$. The best is $\\eta=\\frac2{L+\\mu}=0.4$ with rate $\\frac{\\kappa-1}{\\kappa+1}=\\frac35=0.6$ per step.",
        "**(b)** $\\frac{\\sqrt\\kappa-1}{\\sqrt\\kappa+1}=\\frac{2-1}{2+1}=\\frac13$ per step.",
        "**(c)** Gradient descent: $\\kappa\\ln\\frac1\\varepsilon=100\\cdot9.21\\approx921$ iterations. Accelerated: $\\sqrt\\kappa\\ln\\frac1\\varepsilon=10\\cdot9.21\\approx92$.",
        "**(d)** With bias correction $\\hat m=g$ and $\\hat v=g^2$, so the step is $\\eta\\,g/|g|=\\pm\\eta$ in every coordinate: the size is the learning rate regardless of the gradient's scale.",
      ),
      fr(
        "(a) SGD on a $\\mu=0.5$ strongly convex loss with noise variance $\\sigma^2=4$, step $\\eta=0.1$ and batch $B=16$: what is the noise floor and what happens when $B$ doubles? (b) With the linear scaling rule, what learning rate suits batch $2048$ if batch $256$ used $0.1$? (c) What decrease does the descent lemma guarantee for $\\eta=1/L$ with $L=10$ and $\\|\\nabla f\\|=4$? (d) Why is AdamW different from Adam with an L2 penalty?",
        "**(a)** The floor is $\\frac{\\eta\\sigma^2}{\\mu B}=\\frac{0.1\\cdot4}{0.5\\cdot16}=0.05$. Doubling the batch halves it to $0.025$.",
        "**(b)** The batch grows by a factor $8$, so the learning rate becomes $0.1\\cdot8=0.8$ (usually with a warmup, and only up to a limit).",
        "**(c)** $\\frac1{2L}\\|\\nabla f\\|^2=\\frac{16}{20}=0.8$: the loss decreases by at least $0.8$ in one step.",
        "**(d)** An L2 penalty adds $\\lambda w$ to the gradient, which Adam then rescales per coordinate, so the effective decay differs from coordinate to coordinate. **Weight decay** in AdamW subtracts $\\eta\\lambda w$ directly, decoupled from the adaptive scaling, giving a more uniform shrinkage and better generalization in practice.",
      ),
    ],
    "transformers-self-attention-multi-head-positional-encoding-scaling": [
      fr(
        "(a) Two tokens have $Q=K=V=\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}$ and $d_k=2$. Compute the attention output of token $1$ (with and without a causal mask). (b) Why divide by $\\sqrt{d_k}$? (c) Count the parameters of a model with $d=1024$ and $24$ layers (layers only). (d) Why are positional encodings needed?",
        "**(a)** Scores for token $1$: $(1,0)/\\sqrt2=(0.707,0)$; softmax gives $\\left(\\frac{e^{0.707}}{e^{0.707}+1},\\frac1{e^{0.707}+1}\\right)=(0.670,0.330)$. The output is $0.670(1,0)+0.330(0,1)=(0.670,0.330)$. With a causal mask token $1$ sees only itself: weight $1$ and output $(1,0)$.",
        "**(b)** If $q,k$ have unit-variance independent entries, $q\\cdot k$ has variance $d_k$ (standard deviation $8$ for $d_k=64$), pushing the softmax into saturation where the largest weight is almost $1$ and gradients vanish. Dividing by $\\sqrt{d_k}$ restores unit variance.",
        "**(c)** $12d^2$ per layer: $12\\cdot1024^2=12{,}582{,}912$; for $24$ layers $301{,}989{,}888\\approx302$ million.",
        "**(d)** Attention treats the tokens as a set: permuting the input just permutes the output. Without position information the model could not distinguish \"dog bites man\" from \"man bites dog\", so positions are added (sinusoidal or learned embeddings) or applied inside attention (rotary encodings).",
      ),
      fr(
        "A model has $32$ layers and width $4096$. (a) How large is the KV cache for $4096$ tokens in 16-bit precision? (b) How many multiply-adds does $QK^\\top$ take per layer at $n=d=4096$? (c) How much training compute does $6ND$ give for $N=7\\times10^9$ parameters and $D=10^{12}$ tokens? (d) Why is a KV cache useful and what is its cost?",
        "**(a)** Per token $2\\cdot32\\cdot4096=262{,}144$ numbers, i.e. $524{,}288$ bytes at $2$ bytes each; for $4096$ tokens $2.15\\times10^9$ bytes, about $2.1$ GB.",
        "**(b)** $n^2d=4096^2\\cdot4096=6.9\\times10^{10}$ multiply-adds per layer.",
        "**(c)** $6\\cdot7\\times10^9\\cdot10^{12}=4.2\\times10^{22}$ floating-point operations.",
        "**(d)** When generating, the keys and values of earlier tokens do not change, so storing them avoids recomputing them for every new token, making each step cost $O(n)$ instead of $O(n^2)$ in attention. The price is memory that grows linearly with the context length and the number of layers, which often limits batch size and context at inference.",
      ),
    ],
  });
})();
