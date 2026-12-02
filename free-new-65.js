// Free-response questions for guides added after the first library (batch 65: computer science, research, artificial intelligence research).

(() => {
  Object.assign(FREE_RESPONSE, {
    "large-language-models-pretraining-scaling-laws-decoding-rlhf": [
      fr(
        "(a) A model assigns probabilities $0.25$, $0.5$, $0.5$, $0.125$ to the four true tokens of a sentence. Compute the cross-entropy and the perplexity. (b) Run byte-pair encoding on `aaabdaaabac` for two merges. (c) For logits $(3,1,0)$ give the softmax at $T=1$ and the top-$p=0.9$ nucleus. (d) Compute-optimal training of a $10$B-parameter model: tokens and FLOPs?",
        "**(a)** Cross-entropy $=\\frac14(1.386+0.693+0.693+2.079)=1.213$ nats; perplexity $=e^{1.213}=3.36$ (equivalently $128^{1/4}$).",
        "**(b)** The pair `aa` occurs $4$ times: merge to `Z`, giving `ZabdZabac`. Then `ab` occurs $2$ times: merge to `Y`, giving `ZYdZYac`.",
        "**(c)** $(e^3,e^1,e^0)/23.8=(0.844,0.114,0.042)$. The cumulative sums are $0.844$ and $0.958$, so the nucleus for $p=0.9$ is the **first two tokens**; the third is never sampled.",
        "**(d)** About $20$ tokens per parameter: $D=2\\times10^{11}$ tokens, and $C=6ND=6\\cdot10^{10}\\cdot2\\times10^{11}=1.2\\times10^{22}$ FLOPs.",
      ),
      fr(
        "(a) On $256$ accelerators at $4\\times10^{14}$ effective FLOP/s each, how long does $1.2\\times10^{22}$ FLOPs take? (b) DPO with $\\beta=0.2$: the log-ratio to the reference is $+1.0$ for the preferred and $-0.5$ for the rejected response. Compute the loss. (c) A mixture-of-experts layer has $16$ experts with top-$2$ routing: active fraction? (d) Why do LLMs hallucinate?",
        "**(a)** $\\frac{1.2\\times10^{22}}{256\\cdot4\\times10^{14}}=1.17\\times10^5$ s, about $1.4$ days.",
        "**(b)** Margin $=\\beta(1.0-(-0.5))=0.3$; loss $=-\\ln\\sigma(0.3)=0.554$.",
        "**(c)** $\\frac2{16}=12.5\\%$ of the expert parameters are used per token.",
        "**(d)** The training objective rewards **plausible** continuations of text, not truth, and the model has no built-in way to know what it does not know; when a fact is rare or absent in its training data the most plausible-sounding continuation is still fluent but false. Retrieval of sources, calibration, tool use and training that rewards abstention reduce but do not remove it.",
      ),
    ],
    "ai-alignment-safety-reward-hacking-oversight-robustness": [
      fr(
        "(a) For $U\\sim\\mathcal N(0,1)$, compare acting blindly with deferring to a human who allows the action iff $U>0$. (b) A reward model gives a gap of $1.5$ between two answers; what preference probability does Bradley-Terry imply? (c) If $1\\%$ of outputs are reward-model exploits, what is the chance that best-of-$100$ contains at least one? (d) A linear model has $2000$ inputs with $|w_i|=0.1$; what does a perturbation of $0.02$ per input change?",
        "**(a)** Acting blindly gives $\\mathbb E[U]=0$; deferring gives $\\mathbb E[\\max(U,0)]=\\frac1{\\sqrt{2\\pi}}=0.399$, which is larger: when the robot is uncertain about the human's utility, letting the human decide is better.",
        "**(b)** $\\sigma(1.5)=0.82$.",
        "**(c)** $1-0.99^{100}=0.63$: more likely than not, and once an exploit is present the maximizer selects it.",
        "**(d)** $\\|w\\|_1=2000\\cdot0.1=200$ and the score changes by $\\varepsilon\\|w\\|_1=0.02\\cdot200=4$ in the worst case, enough to flip a confident prediction though each input moved only slightly.",
      ),
      fr(
        "(a) In weak-to-strong generalization a weak supervisor has accuracy $55\\%$, the strong model with perfect supervision $85\\%$, and training on weak labels gives $70\\%$. What gap is recovered? (b) What does a quantilizer with $q=5\\%$ guarantee? (c) Distinguish regressional from extremal Goodhart effects. (d) Why are safety evaluations only lower bounds?",
        "**(a)** $\\frac{70-55}{85-55}=0.5$: half of the gap is recovered.",
        "**(b)** It samples from the top $5\\%$ of a base distribution of human-like options, so any action's probability is at most $\\frac1{0.05}=20$ times its base probability: extreme exploits that were rare under the base distribution remain rare.",
        "**(c)** Regressional Goodhart: selecting the highest proxy score also selects large positive error (the winner's curse), so the proxy overstates the benefit but more optimization still helps. Extremal Goodhart: optimization reaches regions where the proxy and the true objective come apart (exploits), so more optimization lowers the true reward.",
        "**(d)** An evaluation can only show that failures were not **found** by the methods tried; better prompting, tool use or fine-tuning of the model may elicit capabilities or failures the evaluation missed, and a model may behave differently when it detects an evaluation, so passing does not prove safety.",
      ),
    ],
    "interpretability-attribution-circuits-superposition-sparse-autoencoders": [
      fr(
        "(a) For $f(x)=\\sigma(w\\cdot x)$ with $x=(2,1)$, $w=(1,-0.5)$ and baseline $0$, what must the integrated gradients sum to? (b) Patching raises a logit difference from $-0.5$ (corrupted) to $1.0$ where the clean value is $2.0$: normalized effect? (c) Six features are placed in two dimensions at $60^\\circ$ spacing: what is the interference between neighbors? (d) Typical $|\\cos|$ between random unit vectors in $d=400$?",
        "**(a)** Completeness: $f(x)-f(0)=\\sigma(1.5)-\\sigma(0)=0.818-0.5=0.318$ (numerically the attributions are $0.423$ and $-0.106$).",
        "**(b)** $\\frac{1.0-(-0.5)}{2.0-(-0.5)}=\\frac{1.5}{2.5}=0.6$: the patched component accounts for about $60\\%$ of the behavior.",
        "**(c)** $\\cos60^\\circ=0.5$: neighbors interfere strongly, so six features in two dimensions are feasible only if they are rarely active together.",
        "**(d)** About $\\sqrt{\\frac2{\\pi d}}=\\sqrt{\\frac2{400\\pi}}=0.04$, so many more than $400$ nearly orthogonal directions exist.",
      ),
      fr(
        "(a) A sparse autoencoder maps $d=2048$ activations to a dictionary $16\\times$ larger with about $50$ active features per token. Give the number of features, the sparsity and the number of weights. (b) Why is a linear probe not evidence that the model uses a concept? (c) Describe the two heads of an induction circuit. (d) Why must saliency maps be sanity-checked?",
        "**(a)** $2048\\cdot16=32{,}768$ features; sparsity $\\frac{50}{32{,}768}=0.15\\%$; encoder plus decoder weights $2\\cdot2048\\cdot32{,}768\\approx1.3\\times10^8$.",
        "**(b)** A probe shows the information is linearly **decodable**, but the model may never read it (and a strong probe can compute the property itself). Causal tests (editing the representation and seeing the behavior change, ablation, patching) are needed.",
        "**(c)** A previous-token head writes at each position the identity of the preceding token; an induction head at the current token attends to earlier positions whose previous token matched the current token and copies the token found there to the output, completing patterns such as \"A B ... A $\\to$ B\".",
        "**(d)** Some attribution methods give nearly the same map for a trained network and for one with randomized weights (they mostly show image edges), so a plausible-looking map may not reflect the model; randomization tests and comparison with causal interventions check this.",
      ),
    ],
    "diffusion-models-ddpm-score-matching-guidance-flow-matching": [
      fr(
        "With $\\bar\\alpha_{250}=0.524$ ($\\sqrt{\\bar\\alpha}=0.724$, $\\sqrt{1-\\bar\\alpha}=0.690$): (a) Noise $x_0=2$ with $\\varepsilon=-1$. (b) If the network predicts $\\hat\\varepsilon=-0.8$, what clean value does it imply? (c) Classifier-free guidance with $w=2$, $\\varepsilon_c=0.6$, $\\varepsilon_u=0.1$. (d) Why is sampling with $1000$ steps costly and how is it reduced?",
        "**(a)** $x_t=0.724\\cdot2+0.690\\cdot(-1)=0.758$.",
        "**(b)** $\\hat x_0=\\frac{x_t-\\sqrt{1-\\bar\\alpha}\\,\\hat\\varepsilon}{\\sqrt{\\bar\\alpha}}=\\frac{0.758+0.552}{0.724}=1.81$ (close to the true $2$, so the noise estimate was slightly off).",
        "**(c)** $\\tilde\\varepsilon=\\varepsilon_c+w(\\varepsilon_c-\\varepsilon_u)=0.6+2\\cdot0.5=1.6$.",
        "**(d)** Each step needs a network evaluation, so $1000$ steps cost $1000$ forward passes per sample. Deterministic samplers (DDIM, DPM-Solver) integrate the probability-flow ODE in $20$ to $50$ steps, latent diffusion shrinks each evaluation (about $48\\times$ fewer values), and distillation reaches $1$ to $4$ steps.",
      ),
      fr(
        "(a) An image of $256\\times256\\times3$ is encoded to a $32\\times32\\times4$ latent: compression factor? (b) In flow matching with $x_t=(1-t)x_0+t\\varepsilon$, $x_0=1$, $\\varepsilon=-1$, find $x_{0.5}$ and the target velocity. (c) For $x_0\\sim\\mathcal N(1,0.04)$ and $\\bar\\alpha=0.5$, give the noised distribution and its score at $x=1$. (d) What is memorization in diffusion models?",
        "**(a)** $196{,}608/4096=48$.",
        "**(b)** $x_{0.5}=0.5\\cdot1+0.5\\cdot(-1)=0$; the velocity target is $\\varepsilon-x_0=-2$.",
        "**(c)** $x_t\\sim\\mathcal N(\\sqrt{0.5}\\cdot1,\\ 0.5\\cdot0.04+0.5)=\\mathcal N(0.707,0.52)$; the score is $-\\frac{x-0.707}{0.52}=-\\frac{0.293}{0.52}=-0.563$ at $x=1$, pointing back toward the mean.",
        "**(d)** The optimal denoiser for a finite training set would reproduce training examples; networks trained on small or heavily duplicated data can emit near-copies, which raises privacy and copyright concerns and is mitigated by deduplication, more data and regularization.",
      ),
    ],
    "reasoning-and-planning-in-ai-search-mcts-chain-of-thought-test-time-compute": [
      fr(
        "(a) An A* node has $g=3$ and Manhattan $h=4$: its $f$-value, and what admissibility guarantees. (b) The majority of $5$ independent samples, each right with probability $0.7$ (binary case): accuracy? (c) pass@$10$ with $p=0.2$ and a perfect verifier. (d) UCB1 index for an arm with mean $0.4$ tried $25$ times after $N=400$ rounds.",
        "**(a)** $f=3+4=7$. Admissibility ($h$ never overestimates) guarantees that A* returns an optimal path when it first expands the goal.",
        "**(b)** $\\sum_{i=3}^5\\binom5i0.7^i0.3^{5-i}=0.837$.",
        "**(c)** $1-0.8^{10}=0.893$.",
        "**(d)** $0.4+\\sqrt{\\frac{2\\ln400}{25}}=0.4+0.692=1.09$: the exploration bonus is large because the arm has been tried relatively few times.",
      ),
      fr(
        "(a) How many blocks-world states are there for $4$ blocks, and how many nodes in a search tree with branching factor $4$ and depth $5$? (b) Why can a chain of thought let a fixed-depth Transformer compute parity of $n$ bits? (c) Why can plurality voting work with accuracy below $50\\%$? (d) What goes wrong when many samples are selected by an imperfect verifier?",
        "**(a)** $73$ states; $\\frac{4^6-1}{3}=1365$ nodes in the tree.",
        "**(b)** Without intermediate output the Transformer does a bounded amount of serial computation per token and cannot compute parity of many bits in one pass; writing the running parity after each bit lets it solve the problem in $n$ cheap steps, using its output as a scratchpad.",
        "**(c)** If the wrong answers are spread over many different values, the correct answer can still be the **most frequent** even with probability $0.4$ (for example $0.4$ against five wrong answers of $0.12$ each: $57\\%$ at $k=5$, $90\\%$ at $k=21$).",
        "**(d)** Selection amplifies the verifier's errors: among many samples some will fool it, so the chosen answer may be a false positive; accuracy is capped by the verifier's reliability and can decrease as $n$ grows (Goodhart's law).",
      ),
    ],
  });
})();
