// Free-response questions for guides added after the first library (batch 67: computer science, research, systems and verification research).

(() => {
  Object.assign(FREE_RESPONSE, {
    "formal-verification-of-systems-refinement-tla-verified-kernels-compilers": [
      fr(
        "(a) State the inductive invariant argument for two-phase commit atomicity. (b) The model checker finds $23$, $97$, $467$ reachable states for $2$, $3$, $4$ participants; estimate the count for $5$ and explain the consequence. (c) The seL4 proof used about $200{,}000$ lines for $8{,}700$ lines of C: compute the ratio. (d) What does a verification leave in the trusted computing base?",
        "**(a)** Define $Inv$: a participant is committed only if the coordinator decided commit; the coordinator decides commit only if all votes are yes; a participant that voted no is never committed. The initial state satisfies it; every action (vote, decide, apply decision) preserves it; and $Inv$ implies that no participant is committed while another is aborted, for every $n$.",
        "**(b)** The counts grow by a factor of about $4.2$ to $4.8$ per participant, so $n=5$ has roughly $2000$ to $2300$ states: exponential growth means model checking covers only small instances, so proofs with inductive invariants are needed for all sizes.",
        "**(c)** $\\frac{200{,}000}{8{,}700}\\approx23$ lines of proof per line of code.",
        "**(d)** The specification (a wrong spec is not caught), the proof assistant's kernel, the assumptions about the hardware, and any unverified components such as the assembler, boot code or drivers.",
      ),
      fr(
        "(a) Show a refinement relation for a counter implemented by two threads with local registers and a locked add to a shared total. (b) What goes wrong if the lock is removed? (c) Compare a verified compiler with translation validation. (d) Why can a verified kernel still be attacked?",
        "**(a)** Let the abstract counter value equal the shared total plus the sum of the local registers. A local increment raises the abstract value by $1$ (a specification step $inc$); a locked add moves value from a register to the total and leaves the abstract value unchanged (a stuttering step), so every implementation step is matched by the specification.",
        "**(b)** Without the lock the read-modify-write of the total is not atomic: two threads can read the same total and both write back the same increment, so one increment is lost and the relation (abstract value $=$ total $+$ registers) no longer holds: the proof attempt fails at that step.",
        "**(c)** A verified compiler is proved once to preserve semantics for every program (large one-time effort). Translation validation uses a small checker, which itself must be trusted or verified, to certify each compiler output separately; a faulty compilation is rejected instead of being prevented.",
        "**(d)** The proof assumes a hardware model; effects outside it (Rowhammer, speculative execution, power and fault attacks), errors in the specification, and unverified code or devices can all be exploited.",
      ),
    ],
    "systems-for-machine-learning-parallelism-memory-roofline-inference": [
      fr(
        "(a) Optimizer-state memory of a $13$B model with mixed-precision Adam, and per GPU with ZeRO-3 over $16$ GPUs. (b) Training time for $6ND$ FLOPs with $N=13$B, $D=2$T on $2048$ GPUs at $312$ TFLOP/s and $40\\%$ MFU. (c) Ring all-reduce time for $26$ GB of gradients over $8$ GPUs at $300$ GB/s. (d) Pipeline bubble with $p=16$ stages and $m=64$ micro-batches.",
        "**(a)** $16\\cdot13\\times10^9=208$ GB; with ZeRO-3 over $16$ GPUs $13$ GB each (plus activations).",
        "**(b)** $6\\cdot13\\times10^9\\cdot2\\times10^{12}=1.56\\times10^{23}$ FLOPs; the cluster delivers $2048\\cdot312\\times10^{12}\\cdot0.4=2.56\\times10^{17}$ FLOP/s, so about $6.1\\times10^5$ s, i.e. $7.1$ days.",
        "**(c)** $\\frac{2(p-1)S}{pB}=\\frac{2\\cdot7\\cdot26}{8\\cdot300}=0.152$ s.",
        "**(d)** $\\frac{p-1}{m+p-1}=\\frac{15}{79}=0.19$: about $19\\%$ of the time is idle.",
      ),
      fr(
        "(a) Memory-bound decoding speed of a $13$B fp16 model at $1$ TB/s and with $8$-bit weights. (b) KV cache per token and for $4096$ tokens for $32$ layers, $32$ key-value heads of dimension $128$ in fp16, and with $8$ key-value heads. (c) Arithmetic intensity of a $4096\\times4096$ fp16 matrix-vector product. (d) Why does FlashAttention help?",
        "**(a)** $26$ GB per token: $\\frac{1\\text{ TB/s}}{26\\text{ GB}}=38$ tokens/s; with $8$-bit weights ($13$ GB) $77$ tokens/s.",
        "**(b)** $2\\cdot32\\cdot32\\cdot128\\cdot2=524{,}288$ bytes per token; $2.1$ GB for $4096$ tokens. With $8$ key-value heads (grouped-query attention) it is $4\\times$ smaller: $0.54$ GB.",
        "**(c)** $2n^2$ FLOPs on $2n^2$ bytes of matrix: $1$ FLOP/byte, far below the ridge point (about $156$), so it is memory-bound.",
        "**(d)** It tiles the computation so that blocks stay in fast on-chip memory and uses an online softmax, never writing the $n\\times n$ attention matrix to HBM: the same FLOPs but far less memory traffic, and memory use linear instead of quadratic in sequence length.",
      ),
    ],
    "secure-hardware-enclaves-attestation-side-channels-rowhammer": [
      fr(
        "(a) Why does the order of components matter in a PCR extend chain? (b) Hammering two rows $50{,}000$ times each at $45$ ns per activation: time compared with the $64$ ms refresh window. (c) Depth of an $8$-ary integrity tree over $64$ GB of $64$-byte blocks. (d) Miss probability of random overflows with $4$-bit memory tags.",
        "**(a)** $\\text{PCR}\\leftarrow H(\\text{PCR}\\Vert H(m))$ is applied in sequence, so different orders produce different digests (for example the three boot components in different order give `c0d97151…` versus `c74e974e…`): the final value commits to the components and their order.",
        "**(b)** $2\\cdot50{,}000\\cdot45$ ns $=4.5$ ms, far below $64$ ms: the attack finishes before a refresh.",
        "**(c)** $64\\text{ GB}/64\\text{ B}=2^{30}$ blocks; $\\log_8(2^{30})=10$ levels.",
        "**(d)** $\\frac1{16}=6.25\\%$ of random mismatches go undetected.",
      ),
      fr(
        "(a) Explain the steps of a Spectre variant-1 attack. (b) How many sets does a $256$ KB, $8$-way cache with $64$-byte lines have, and what does a Prime+Probe attacker do with a set? (c) Name two mitigations and a cost. (d) What limits the protection of a TEE?",
        "**(a)** Train the branch predictor with in-bounds indices; pass an out-of-bounds index pointing at a secret; the CPU speculatively executes the bounds-checked access, reads the secret and uses it to index a probe array (loading one line into the cache); the branch resolves as mispredicted and the results are discarded, but the cache line indexed by the secret stays cached; the attacker times accesses to all $256$ lines (Flush+Reload) and the fast one reveals the secret byte.",
        "**(b)** $\\frac{256\\text{ KB}}{8\\cdot64\\text{ B}}=512$ sets. The attacker fills a set with its own $8$ lines (prime), lets the victim run, and re-reads them (probe): a slow probe shows that the victim evicted a line, i.e. accessed that set.",
        "**(c)** Constant-time programming (no secret-dependent branches or addresses; costs development effort and sometimes speed) and speculation barriers or kernel page-table isolation (costs a few percent to tens of percent in some workloads).",
        "**(d)** The OS still controls scheduling, page faults and I/O and can observe access patterns; side channels and speculative-execution attacks have broken enclaves; physical fault injection; and trust in the vendor's attestation keys and firmware.",
      ),
    ],
    "serverless-and-cloud-computing-multiplexing-cold-starts-autoscaling-tail-latency": [
      fr(
        "(a) Concurrency for $400$ requests/s of $150$ ms each and the memory needed at $1$ GB per instance. (b) Cold-start probability for $3$ invocations per hour with a $5$-minute keep-alive. (c) Fan-out to $200$ backends each slow with probability $0.5\\%$. (d) Availability of $3$ services in series at $99.95\\%$ and yearly downtime.",
        "**(a)** Little's law: $400\\cdot0.15=60$ concurrent instances, $60$ GB at $1$ GB each.",
        "**(b)** $\\lambda=3/60$ per minute, $T=5$: $e^{-0.25}=0.78$: about $78\\%$ of invocations are cold.",
        "**(c)** $1-0.995^{200}=0.63$.",
        "**(d)** $0.9995^3=0.99850$, i.e. $0.15\\%$ downtime: about $13.1$ hours per year.",
      ),
      fr(
        "(a) $50$ tenants are each active $20\\%$ of the time; what capacity covers $99.9\\%$ of moments? (b) Cost of one million invocations of a $2$ GB function running $500$ ms at $1.67\\times10^{-5}$ per GB-s plus $0.20$ per million. (c) Explain hedged requests. (d) Give three ways to reduce cold starts.",
        "**(a)** The number of active tenants is binomial($50$, $0.2$) with mean $10$; the tail probability beyond $20$ is $0.0009\\leq0.001$, so capacity $20$ suffices (instead of $50$ for peak provisioning).",
        "**(b)** Each call is $2\\cdot0.5=1$ GB-s, so $10^6\\cdot1\\cdot1.67\\times10^{-5}+0.20=16.9$ (in the same currency): larger, longer functions cost much more per call.",
        "**(c)** The client sends a second copy of a request to another replica if the first has not answered by a short deadline (such as the $95$th percentile latency), uses the first reply and cancels the other: about $5\\%$ extra load greatly lowers the chance that both copies are slow.",
        "**(d)** Keep instances warm for a longer period or provision concurrency; snapshot and restore an initialized microVM or process; use lightweight isolates or smaller runtimes and lazy loading of dependencies.",
      ),
    ],
  });
})();
