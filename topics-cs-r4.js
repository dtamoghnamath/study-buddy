// Built-in topics (Computer Science, research, batch 4: systems and verification research): formal
// verification of systems, systems for machine learning, secure hardware, serverless and cloud computing.
(() => {
  const { chart, text, line, arrow, rect, circle, poly } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const RESEARCH_NOTE = "Research-level guide. It covers the standard definitions and the best-known results only, and the field is much larger than one guide. Check anything you rely on against a textbook or survey.";

  TOPICS.push(
    {
      id: "formal-verification-of-systems-refinement-tla-verified-kernels-compilers",
      subject: "Computer Science",
      stage: "Research",
      review: RESEARCH_NOTE,
      title: "Formal Verification of Systems: Refinement, TLA+, Verified Kernels and Compilers",
      keywords: ["verified operating system kernel sel4", "refinement proofs and simulation between specification and implementation", "tla plus specification and model checking of protocols", "verified compiler compcert and translation validation", "proof assistants for systems verification coq isabelle lean", "proof effort and verification cost of verified software", "invariants of distributed protocols and inductive invariants", "push button verification and smt based system verification", "can we prove a whole system correct", "how do engineers use formal methods in industry"],
      intro: [
        "Testing finds bugs but cannot show their absence, and bugs in **systems software** (operating systems, hypervisors, compilers, distributed protocols, file systems, cryptographic libraries) are especially costly: they are hard to reproduce, they sit beneath everything else and they are exploited by attackers. **Formal verification of systems** aims at **machine-checked proofs** that a real implementation meets a precise specification for all inputs and all executions. Where the previous guide on program verification introduced the logics and tools (Hoare logic, model checking, abstract interpretation), this guide is about **whole-system verification** as an engineering and research enterprise: what is proved, at what cost, and what the proofs do and do not guarantee.",
        "The main idea is **refinement**. One writes a small, abstract **specification** (a state machine or a set of allowed behaviors) that is simple enough to be trusted, and an **implementation** (C or assembly code, or a detailed protocol). A proof shows that every behavior of the implementation is a behavior allowed by the specification: the implementation **refines** the specification. Large systems are verified in layers: a high-level model refined to an executable model refined to code, with the proof that **each layer preserves** the properties of the one above.",
        "Landmark results show that this is feasible: the **seL4** microkernel (functional correctness down to the C code, then to the binary, plus information-flow and integrity theorems), the **CompCert** C compiler (a proof that compiled code behaves as the source does), the **CertiKOS** and **Ironclad** verified systems, verified file systems, cryptography (HACL*, used in Firefox) and **TLA+** specifications used at Amazon, Microsoft and elsewhere to find deep design errors in distributed protocols. They also show the price: proofs are many times longer than the code and require expert effort.",
      ],
      key: [
        "**Specification:** a precise statement of what the system must do (a state machine with allowed transitions, a set of traces, a logical contract). It is the **trusted** part of a verification: an error in the specification is not caught by the proof.",
        "**Refinement / simulation:** implementation $I$ refines specification $S$ if there is a relation $R$ between states such that every step of $I$ can be matched by a step of $S$ (forward simulation); then every behavior of $I$ is a behavior of $S$, and safety properties of $S$ carry over.",
        "**Inductive invariant:** a state predicate $Inv$ with (1) $Init\\Rightarrow Inv$ and (2) $Inv\\land Next\\Rightarrow Inv'$ that implies the property of interest; finding it is the creative step of protocol proofs, and **invariant inference** tools search for it.",
        "**TLA+:** a language for specifying systems as state machines (Temporal Logic of Actions); the **TLC model checker** explores all reachable states of a small instance and reports a **counterexample trace**; **TLAPS** proves properties for all sizes.",
        "**Proof assistants:** Coq, Isabelle/HOL and Lean check proofs with a small trusted kernel; systems are verified in them by developing the semantics of the implementation language and proving refinement mechanically.",
        "**Verified compilers and translation validation:** prove the compiler correct once (CompCert: semantic preservation through every pass) or validate each compilation **after the fact** with a checker (translation validation).",
        "**Trusted computing base (TCB):** what a verification still assumes: the specification, the proof checker, the hardware model, the assembler and linker, unverified components; the goal is to shrink and understand the TCB.",
      ],
      theory: [
        "**Why refinement scales.** Verifying a program against a property directly requires reasoning about every low-level detail at once. Refinement splits the work: the abstract specification captures **what** the system does in one page; intermediate models add data structures and concurrency; the final layer is the code. At each layer one proves only that the step from one level to the next preserves behavior, and the **composition** theorem (refinement is transitive) gives the end-to-end guarantee. The same idea supports modular verification: components are verified against interfaces and the whole against compositions of interface specifications.",
        "**Concurrency, distribution and the role of invariants.** In a distributed protocol (Paxos, Raft, two-phase commit) the difficulty is the enormous interleaving of messages, crashes and delays. Instead of reasoning about executions, one proves a **safety invariant** (for instance: if two nodes decided, they decided the same value) by showing that it holds initially and that every possible step preserves it, which is a local check of each action against the invariant. The invariant must be **inductive** (strong enough to be preserved by itself), and the proof effort is concentrated in finding the right strengthening. **Ivy** and similar tools restrict specifications to decidable fragments so that inductive-invariant checks are automatic, making protocol verification push-button.",
        "**What a proof guarantees.** A verified system satisfies its specification **under the assumptions of the proof**: that the specification captures the intended behavior (the seL4 proof does not say the specification is what a user wants), that the hardware behaves as modeled (a verified kernel can still be attacked by Rowhammer or speculative execution, which are outside its model), that the compiler or the verified binary-level translation is sound and that the proof assistant's kernel is correct. Studies of verified systems still found bugs, almost all in the **specification or unverified glue code** rather than in verified parts. Verification moves the trust from millions of lines of code to a small spec plus the checker.",
        "**Cost and the economics of verification.** The seL4 functional-correctness proof (about $8{,}700$ lines of C) took about $20$ person-years and about $200{,}000$ lines of Isabelle proof; later extensions cost much less, since proof libraries and techniques matured. Typical proof-to-code ratios for system verification are $10$ to $30$ lines of proof per line of code, which is why verification is applied to **small, critical, stable** components (kernels, hypervisors, crypto, compilers) and why research seeks automation (SMT-based verification in Dafny and Verus, proof repair and machine-learned proof search with large language models) to reduce the cost.",
      ],
      proofs: [
        "**Model checking two-phase commit.** Model the protocol with a coordinator and $n$ participants: participants vote yes (prepared) or no (aborted); the coordinator commits only if all vote yes and aborts if any votes no; participants then follow the decision. Breadth-first search of all reachable states gives $23$ states for $n=2$, $97$ for $n=3$ and $467$ for $n=4$, and in none of them does one participant hold \"committed\" while another holds \"aborted\": the **atomicity invariant** holds. The state count grows by about $4$ to $5$ times per participant, the state-explosion that makes full model checking feasible only for small instances (which TLC uses to find bugs) and proofs necessary for all $n$.",
        "**Finding a protocol bug.** In a flawed variant the coordinator may commit as soon as it has received **any** yes vote. The model checker explores $35$, $187$ and $995$ states for $n=2,3,4$ and finds a **violation of atomicity reachable in $5$ steps**: the coordinator starts, participant $1$ votes yes, participant $2$ votes no and aborts, the coordinator (which commits on the first yes) decides commit, and participant $1$ commits: one participant committed, one aborted. The counterexample trace is a concrete sequence of events; the engineers see exactly which interleaving breaks the design. This is the kind of bug TLA+ has found in real distributed systems designs.",
        "**An inductive invariant for the correct protocol.** Let $Inv$: (a) if any participant is committed then the coordinator's decision is commit; (b) if any participant is aborted then the coordinator is not committed or that participant voted no; (c) the coordinator is committed only if all votes are yes. Init satisfies it vacuously. Each action preserves it: the coordinator commit action requires all votes yes (c); participants commit only after the decision (a); a participant aborts only by voting no or by an abort decision (b). Then $Inv$ implies atomicity for **every** $n$ and every interleaving, a proof the model checker could do only for small $n$.",
        "**Refinement as simulation.** Specification: a counter with one action $inc$ (increase by $1$). Implementation: two threads each incrementing a local register and then adding it to a shared total in a lock-protected step. Define the relation $R$: abstract counter value $=$ shared total $+$ sum of local registers. Each implementation step (a local increment, or a locked add to the total) either preserves the abstract value or increases it by one, matching a spec step $inc$ or a stuttering step; so every implementation behavior is a behavior of the specification. If the lock were removed, the add step would no longer be atomic and a lost update would break $R$ (the counter would miss an increment), which the proof attempt would expose.",
        "**Proof effort.** For seL4: about $8{,}700$ lines of C and $600$ lines of assembly verified with about $200{,}000$ lines of Isabelle/HOL proof and $20$ person-years in the original functional-correctness proof: roughly $23$ lines of proof per line of code. CompCert's Coq development is of the order of $10^5$ lines including proofs, for a compiler whose executable core is far smaller. The ratios, and the fact that proofs are readable only to specialists, mean that decisions about what to verify (small trusted kernels, hypervisors, protocol cores, crypto primitives) must be driven by the cost of failure.",
        "**Translation validation versus a verified compiler.** A verified compiler proves once, for all programs, that $\\llbracket\\text{compile}(P)\\rrbracket\\approx\\llbracket P\\rrbracket$ (a one-time cost proportional to the compiler's complexity). Translation validation runs an independent **checker** on each pair (source, output) and either certifies it or rejects; the checker is much smaller than the compiler and needs verifying instead. Example: for a register-allocation pass the checker re-derives liveness and checks that every use reads the value it should; if the (unverified) allocator makes a mistake on one function, the checker rejects that function while the rest are accepted.",
      ],
      example: [
        "**Verified kernels and hypervisors.** seL4 is deployed in defense, automotive and aerospace systems and underpins high-assurance systems; CertiKOS and Hyperkernel verify hypervisors and kernels with concurrency and push-button proofs; Amazon verified parts of its s2n TLS library and Cedar authorization language.",
        "**Distributed protocols.** Amazon Web Services used TLA+ to find subtle bugs in DynamoDB, S3 and other services; IronFleet and Verdi verified Paxos- and Raft-based key-value stores; Azure's cloud used P and TLA+ to specify consensus services.",
        "**Cryptography and browsers.** The HACL* library (formally verified cryptography in F*) is deployed in Firefox and the Linux kernel; fiat-crypto generates verified field arithmetic for elliptic curves used in Chrome; compilers such as CompCert and CakeML are used where compiler bugs are unacceptable.",
      ],
      mistakes: [
        "Believing that a verified system is bug-free: the proof covers the specification and model, not the intentions of users or the hardware's real behavior.",
        "Writing a specification so complex that it is as likely to be wrong as the code.",
        "Model checking a small instance and claiming correctness for all sizes without an inductive-invariant proof.",
        "Ignoring the trusted computing base: unverified glue code, assemblers or drivers can break the guarantees.",
        "Verifying fast-changing code: proofs break with every change, so verification suits stable, critical cores.",
      ],
      formulas: [
        "inductive invariant: $Init\\Rightarrow Inv$ and $Inv\\land Next\\Rightarrow Inv'$",
        "refinement: $I\\sqsubseteq S$ if every step of $I$ is matched by a step (or stutter) of $S$ via relation $R$",
        "end-to-end guarantee by composition: $I_n\\sqsubseteq\\cdots\\sqsubseteq I_1\\sqsubseteq S$",
        "proof effort ratio: $10$ to $30$ lines of proof per line of code for systems proofs",
        "state space: grows exponentially in the number of components",
      ],
      deep: {
        intro: [
          "**Concurrency and weak memory.** Verification of concurrent systems must account for relaxed memory models. **Iris** (a higher-order concurrent separation logic framework in Coq) supports modular proofs of fine-grained concurrent data structures, and its semantic model (the **RustBelt** project) proved the soundness of Rust's ownership-based type system including unsafe libraries; **linearizability** and refinement proofs establish that concurrent objects behave atomically.",
          "**Automation and AI for proofs.** SMT-based languages (Dafny, F*, Verus for Rust, Liquid Haskell) discharge most obligations automatically; proof synthesis with large language models (proofs of Dafny and Lean/Coq lemmas) reduce human effort, and the **trust problem** is reduced by the independent checking of every generated proof by the kernel. Autoformalization of specifications from natural language is a research frontier, with the risk that a wrong specification passes verification.",
          "**Verification of hardware and the full stack.** Verified processors (RISC-V cores in Coq/Kami and in Isabelle), verified compilers to hardware, and end-to-end stacks (CakeML on a verified Silver processor; the Cerise and Cheerios verified-capability work) aim to remove hardware and compiler from the TCB; proofs of information-flow security (noninterference) of kernels and of constant-time execution of cryptographic code address side-channel leaks.",
        ],
        key: [
          "**Iris and RustBelt:** modular concurrent and language-level proofs.",
          "**LLM-assisted proof generation:** checked by a small kernel.",
          "**Full-stack verification:** hardware to application.",
        ],
        example: [
          "**Noninterference.** A kernel is noninterferent if the behavior observed by a low-security process is independent of high-security inputs; seL4 proves this for a configurable information-flow policy.",
          "**Proof by LLM.** A model generates a Lean proof of a lemma; the Lean kernel checks it in milliseconds, so a wrong proof can never be accepted even though the generator is untrusted.",
          "**Constant time.** A verified implementation of modular exponentiation proves that no branch or memory address depends on the secret exponent, ruling out timing attacks at the level of the instruction trace.",
        ],
        mistakes: [
          "Treating an LLM-generated specification as verified because its implementation proof checks.",
          "Assuming constant-time at the source level survives compilation without verifying the output.",
          "Using sequentially consistent proofs for code that runs on weak memory.",
        ],
        formulas: [
          "noninterference: low-observable behavior independent of high inputs",
          "Iris: modular concurrent separation logic with invariants and ghost state",
          "autoformalization risk: spec errors are not caught by the proof",
        ],
      },
      quiz: [
        mc("Basics", "In a refinement proof the implementation is shown to", "behave only in ways the specification allows", ["be faster", "be shorter", "have no bugs of any kind"], "Every implementation behavior is a specification behavior."),
        mc("Basics", "A formal verification is trusted only as far as", "its specification, proof checker and model are correct", ["the number of tests", "the proof length", "the compiler speed"], "The trusted computing base."),
        mc("Key ideas", "An inductive invariant must be", "true initially and preserved by every transition", ["true only at the end", "a test case", "a performance metric"], "Init implies Inv; Inv and Next imply Inv'."),
        mc("Key ideas", "TLC checks a TLA+ specification by", "exploring all reachable states of a small instance", ["proving it for all sizes", "running the code", "random testing"], "It returns a counterexample trace on failure."),
        mc("Worked examples", "In the two-phase commit model with $3$ participants the number of reachable states is", "$97$ (and atomicity holds)", ["$3$", "$1000$", "$8$"], "$23$, $97$, $467$ for $n=2,3,4$."),
        mc("Worked examples", "The flawed coordinator (commit on the first yes) violates atomicity in", "$5$ steps", ["$50$ steps", "never", "$1$ step"], "One participant commits, another aborts."),
        mc("Worked examples", "The seL4 proof effort was roughly", "$20$ lines of proof per line of code", ["$1$ line", "$0.01$ lines", "$2$ lines"], "$200{,}000$ proof lines for $8{,}700$ lines of C.", true),
        mc("Theory and proofs", "Refinement scales to large systems because", "it composes: proofs for each layer chain together", ["it needs no specification", "it checks only tests", "it ignores concurrency"], "Transitivity of refinement."),
        mc("Theory and proofs", "Model checking a small instance does not prove correctness for all $n$ because", "bugs may appear only for larger sizes and the state space grows exponentially", ["it uses random numbers", "it ignores invariants", "it never finds bugs"], "Use inductive invariants for all sizes."),
        mc("Theory and proofs", "Translation validation differs from a verified compiler in that it", "checks each compilation result with a small verified checker", ["proves the compiler once for all programs", "removes the compiler", "tests the output"], "A cheaper proof obligation.", true),
        mc("Common mistakes", "Bugs found in verified systems are mostly in", "the specification or unverified glue code", ["the verified code", "the proof checker kernel", "the hardware only"], "Verification moves the trust."),
        mc("Common mistakes", "A verified kernel can still be attacked through", "hardware effects outside its model (Rowhammer, speculation)", ["nothing", "its proofs", "its specification only"], "The model of the hardware is an assumption."),
        mc("Common mistakes", "Verification is best applied to code that is", "small, critical and stable", ["large and changing daily", "untested", "unimportant"], "Proofs are expensive to maintain.", true),
        mc("Quick reference", "CompCert proves that compiled code", "has the same behavior as the C source", ["is always fast", "is always small", "has no undefined behavior in the source"], "Semantic preservation."),
        mc("Quick reference", "Iris is", "a framework for modular concurrent separation logic in Coq", ["a hardware platform", "a compiler", "a protocol"], "Used for RustBelt."),
      ],
    },
    {
      id: "systems-for-machine-learning-parallelism-memory-roofline-inference",
      subject: "Computer Science",
      stage: "Research",
      review: RESEARCH_NOTE,
      title: "Systems for Machine Learning: Parallelism, Memory, the Roofline and Inference Serving",
      keywords: ["data tensor and pipeline parallelism for training large models", "zero and fsdp sharding of optimizer state", "roofline model and arithmetic intensity", "memory bound decoding and kv cache in llm serving", "ring all reduce communication cost", "pipeline bubble and micro batches", "flashattention io aware attention", "mixed precision training and activation checkpointing", "continuous batching and speculative decoding", "why is training a large model so expensive", "how are large language models served efficiently", "zero optimizer", "gpu training", "tensor parallelism", "data parallelism", "llm inference", "llm serving", "distributed training"],
      intro: [
        "Training and serving modern models is a **systems problem** as much as an algorithmic one. A frontier model has hundreds of billions of parameters, trains on trillions of tokens on thousands of accelerators for weeks, and serves millions of users with latency targets of milliseconds per token. At this scale the limiting resources are **memory capacity** (the model, optimizer state and activations do not fit on one device), **memory bandwidth** (moving data to the arithmetic units often costs more than the arithmetic), **communication** (devices must exchange gradients and activations over finite-bandwidth links) and **utilization** (idle accelerators waiting for data or for each other). **Systems for ML** is the study of how to organize computation across hardware to use these resources well.",
        "Three ideas recur. **Parallelism**: split the work over devices along the data (data parallelism), the model's layers (pipeline parallelism), the tensors inside a layer (tensor parallelism) or the optimizer state (ZeRO/FSDP sharding), each with its own memory and communication cost. **Hardware-aware algorithms**: because memory traffic dominates, algorithms are redesigned to reduce it (FlashAttention avoids writing the attention matrix; fused kernels avoid round trips to memory; quantization shrinks what must be moved). **The roofline view**: performance is bounded either by peak arithmetic throughput (compute-bound) or by memory bandwidth (memory-bound), and knowing which one applies tells where to optimize.",
        "The two phases of an LLM's life differ sharply. **Training** processes huge batches and is typically compute-bound and communication-limited. **Inference** generates one token at a time per request, which is usually **memory-bound** (each token requires reading all the model's weights and the whole KV cache), so serving systems batch many requests together, manage the KV cache like virtual memory (PagedAttention), and use quantization and speculative decoding to raise throughput.",
      ],
      key: [
        "**Training FLOPs and utilization:** about $6ND$ FLOPs for $N$ parameters and $D$ tokens; **MFU** (model FLOPs utilization) $=\\frac{\\text{useful FLOP/s}}{\\text{peak FLOP/s}}$, typically $30$ to $55\\%$ for large training runs.",
        "**Memory for training with Adam in mixed precision:** about $16$ bytes per parameter ($2$ for fp16 weights, $2$ for gradients, $12$ for fp32 master weights and two Adam moments), plus **activations**; so $7$ billion parameters need $112$ GB for state alone.",
        "**Data parallelism** replicates the model and splits the batch; gradients are combined by **all-reduce**. **ZeRO/FSDP** shards optimizer state (stage 1), gradients (2) and parameters (3) across the $p$ devices, reducing state per device by up to $p$ at the cost of extra communication.",
        "**Tensor parallelism** splits each matrix multiplication across devices (needs fast links, so within a node); **pipeline parallelism** assigns consecutive layers to devices and passes micro-batches; the **pipeline bubble** wastes a fraction $\\frac{p-1}{m+p-1}$ of time for $p$ stages and $m$ micro-batches.",
        "**Ring all-reduce:** each of $p$ devices sends and receives $2\\frac{p-1}p\\cdot S$ bytes for a message of $S$ bytes, so the time is about $\\frac{2(p-1)S}{p\\,B}$ for link bandwidth $B$, nearly independent of $p$.",
        "**Roofline:** attainable FLOP/s $=\\min(\\text{peak},\\ \\text{bandwidth}\\times\\text{arithmetic intensity})$ with intensity $=\\frac{\\text{FLOPs}}{\\text{bytes moved}}$; the **ridge point** (peak/bandwidth) is about $156$ FLOPs/byte on an A100.",
        "**Inference:** the decode step reads all weights and the KV cache per generated token, so its speed is about $\\frac{\\text{memory bandwidth}}{\\text{bytes read per token}}$; **batching** raises arithmetic intensity roughly in proportion to the batch size, and **KV cache** size is $2\\cdot\\text{layers}\\cdot n_{kv}\\cdot d_{head}\\cdot\\text{bytes}$ per token.",
      ],
      theory: [
        "**Why memory, not arithmetic, is usually the bottleneck.** An accelerator can perform hundreds of floating-point operations in the time it takes to fetch one byte from main memory (HBM). A matrix multiplication of two $n\\times n$ fp16 matrices does $2n^3$ FLOPs on $3n^2\\cdot2$ bytes of data, an intensity of $\\frac n3$ FLOPs/byte: for $n=4096$ this is $1365$ FLOPs/byte, well above the ridge point, so large matrix multiplies are **compute-bound** and run near peak. But elementwise operations, normalization, softmax, and the matrix-vector products of token-by-token decoding have intensities of order $1$ FLOP/byte, **far below** the ridge, so they run at a few percent of peak. Optimization therefore means raising intensity (batching, fusion, tiling) or reducing bytes (quantization, compression, caching).",
        "**Parallelism strategies and their costs.** Data parallelism is simple and scales until the global batch gets too large (large-batch training hurts statistical efficiency) or the model no longer fits on a device. Tensor parallelism divides the work of one layer but needs two all-reduces of the activations per layer, so it is used only on fast intra-node links (NVLink, $\\sim450$ GB/s) with degree $4$ to $8$. Pipeline parallelism needs only point-to-point activation transfers and can span nodes, but suffers the bubble; interleaved schedules (virtual stages) and more micro-batches reduce it. Real systems combine all of them (**3D parallelism**) plus sequence and expert parallelism for long contexts and mixtures of experts, and choose the layout to match the network topology.",
        "**FlashAttention and IO-awareness.** Standard attention computes $S=QK^\\top$ ($n\\times n$), writes it to HBM, reads it back for the softmax, writes the result, reads it for the multiplication with $V$: memory traffic $\\Theta(n^2)$ per head. FlashAttention **tiles** the computation so that blocks of $Q,K,V$ stay in fast on-chip SRAM and uses an **online softmax** to combine partial results, never materializing the $n\\times n$ matrix: HBM traffic falls to $\\Theta(n^2d^2/M)$ for SRAM size $M$, which for typical sizes is a few times lower and, more importantly, makes memory linear in $n$ instead of quadratic. The FLOPs are the same; the speedup ($2$ to $4\\times$) comes entirely from moving less data.",
        "**Serving: latency, throughput and the KV cache.** Generating each token requires reading all $N$ weights ($2N$ bytes in fp16) and the KV cache of every active request. At batch size $1$ this is a matrix-vector product with intensity about $1$ FLOP/byte: the throughput is bounded by memory bandwidth, a few tens of tokens per second for a large model on one accelerator. Batching $B$ requests reads the weights once for all of them, so throughput rises almost linearly with $B$ until the KV cache memory or compute is exhausted. **Continuous batching** adds and removes requests every step instead of waiting for the longest, **PagedAttention** allocates the KV cache in small blocks to avoid fragmentation, **quantization** (int8, int4) reduces bytes read, and **speculative decoding** lets a small draft model propose several tokens that the large model verifies in one pass, trading arithmetic (which is cheap) for fewer memory-bound steps.",
      ],
      proofs: [
        "**Optimizer-state memory.** Mixed-precision Adam keeps fp16 weights ($2$ bytes), fp16 gradients ($2$) and fp32 master weights plus two fp32 moments ($4+4+4=12$): $16$ bytes per parameter. For a $7$B-parameter model this is $112$ GB, more than one $80$-GB accelerator; for $70$B parameters it is $1120$ GB. Sharding with ZeRO-3 across $8$ devices leaves $14$ GB per device for the $7$B model (plus activations), and across $64$ devices a $70$B model needs $17.5$ GB each, which fits.",
        "**Training time and MFU.** Training a $7$B model on $1$T tokens needs $6ND=4.2\\times10^{22}$ FLOPs. On $1024$ A100 GPUs ($312$ TFLOP/s peak in bf16) at $40\\%$ MFU the cluster delivers $1024\\cdot312\\times10^{12}\\cdot0.4=1.28\\times10^{17}$ FLOP/s, so the run takes $3.3\\times10^5$ s, about $3.8$ days. At $20\\%$ MFU it would take $7.6$ days: utilization is as important as the hardware count. Activation checkpointing recomputes the forward pass during the backward pass, costing about $33\\%$ extra FLOPs to save activation memory.",
        "**Communication cost of data parallelism.** The gradients of a $7$B-parameter model in fp16 are $S=14$ GB. A ring all-reduce over $p=8$ GPUs connected at $B=450$ GB/s moves $2\\frac{p-1}pS=24.5$ GB per device and takes about $\\frac{24.5}{450}=0.054$ s. If a training step computes for $0.5$ s, communication is about $11\\%$ if not overlapped and can be hidden almost entirely by overlapping all-reduce with the backward pass layer by layer. Across nodes with a $50$ GB/s network the same all-reduce takes $0.49$ s, comparable to the step itself: why hierarchical all-reduce, gradient compression and larger local batches matter.",
        "**The pipeline bubble.** With $p=8$ pipeline stages the idle fraction $\\frac{p-1}{m+p-1}$ is $0.467$ for $m=8$ micro-batches, $0.179$ for $m=32$ and $0.052$ for $m=128$. So the pipeline is efficient only if the number of micro-batches is several times the number of stages, which in turn requires a large global batch: an example of a hardware-driven constraint on the learning algorithm. Interleaved schedules cut the bubble by a further factor equal to the number of virtual stages per device.",
        "**Roofline analysis of decoding.** An A100 has $312$ TFLOP/s and $2$ TB/s of memory bandwidth: a ridge point of $156$ FLOPs/byte. Decoding a token for a $70$B-parameter model in fp16 reads $140$ GB of weights for $2N=140$ GFLOPs, an intensity of $1$ FLOP/byte: the step takes at least $\\frac{140\\text{ GB}}{2\\text{ TB/s}}=0.07$ s, i.e. about **$14$ tokens/s** at batch size $1$ per bandwidth-equivalent of one A100 (less than $1\\%$ of the peak FLOP/s used). With $4$-bit weights ($35$ GB) the bound rises to $57$ tokens/s. With a batch of $B=64$ requests the weights are read once for all $64$ tokens, so throughput is up to $64\\times$ higher until the KV cache or compute limits are reached.",
        "**KV cache size.** For a model with $80$ layers, $8$ key-value heads (grouped-query attention) of dimension $128$ in fp16, each token needs $2\\cdot80\\cdot8\\cdot128\\cdot2=327{,}680$ bytes, about $0.33$ MB. A $32{,}768$-token context takes $10.7$ GB per request and a $4096$-token one $1.34$ GB: with $80$ GB of memory and $35$ GB of weights, only about $4$ requests of $32$K tokens fit at once. This is why grouped-query attention, KV quantization, paged allocation and prefix sharing are central to serving long contexts.",
        "**FlashAttention memory.** The attention matrix for $n=4096$ in fp16 is $4096^2\\cdot2=33.5$ MB per head per sequence, $1.07$ GB for $32$ heads in **each layer**, if materialized; with $32$ layers it would be too big to keep for the backward pass. FlashAttention stores only the $O(n)$ softmax statistics (and recomputes blocks in the backward pass), reducing attention memory from quadratic to linear and enabling contexts of $10^5$ tokens and more.",
      ],
      example: [
        "**Frontier training runs.** Large models are trained on tens of thousands of GPUs or TPUs with 3D parallelism; hardware failures happen every few hours, so training systems checkpoint frequently, detect failures and restart elastically, and MFU of $40$ to $55\\%$ is considered excellent.",
        "**LLM serving stacks.** vLLM (PagedAttention), TensorRT-LLM and similar engines implement continuous batching, paged KV caches, quantization, speculative decoding and tensor parallelism; cloud APIs price by tokens because decode cost depends on memory traffic per token.",
        "**Specialized hardware and compilers.** TPUs, GPUs and new accelerators differ in memory hierarchy and interconnect; ML compilers (XLA, TVM, Triton, torch.compile) fuse operations and generate kernels tuned for the roofline of the target.",
      ],
      mistakes: [
        "Estimating speed from peak FLOP/s alone: most operations are memory-bound and run at a small fraction of peak.",
        "Choosing a parallelism layout without regard to network topology (tensor parallelism across slow links is disastrous).",
        "Forgetting activations and the KV cache when computing memory: optimizer state is only part of the footprint.",
        "Using too few micro-batches in pipeline parallelism, leaving a large bubble.",
        "Quoting inference throughput without batch size and context length: both change it by orders of magnitude.",
      ],
      formulas: [
        "training FLOPs $\\approx6ND$; MFU $=\\frac{6ND/\\text{time}}{\\text{peak FLOP/s}}$",
        "Adam mixed precision: $16$ bytes per parameter (+ activations)",
        "ring all-reduce time $\\approx\\frac{2(p-1)S}{pB}$",
        "pipeline bubble fraction $\\frac{p-1}{m+p-1}$",
        "roofline: $\\min(\\text{peak},\\ \\text{BW}\\times\\text{intensity})$; decode tokens/s $\\approx\\text{BW}/\\text{bytes read per token}$",
      ],
      deep: {
        intro: [
          "**Communication-efficient training.** Beyond all-reduce, systems use **gradient compression** (quantization, sparsification with error feedback), **local SGD / DiLoCo** (workers train independently for many steps and synchronize rarely), asynchronous methods, and topology-aware collectives; low-bandwidth training across data centers makes the communication-to-computation ratio the central design variable. Overlap of communication and compute (bucketed gradients, prefetching parameters in ZeRO-3) hides much of the cost.",
          "**Sparse models and mixture of experts at scale.** Expert parallelism places different experts on different devices and uses **all-to-all** communication to route tokens, whose cost depends on load balance; capacity factors, auxiliary balancing losses and routing algorithms trade quality for throughput. Long-context training uses **sequence/context parallelism** (ring attention) to split the sequence across devices.",
          "**Reliability, scheduling and the economics of clusters.** Large runs face hardware failure rates of one per few hours per thousand GPUs, silent data corruption, stragglers and network congestion; cluster schedulers must gang-schedule jobs, handle preemption and use fault-tolerant checkpointing (asynchronous, in-memory). The cost is dominated by accelerator-hours, so efficiency gains of $10\\%$ are worth millions of dollars.",
        ],
        key: [
          "**Local SGD / DiLoCo, compression:** reduce communication.",
          "**Expert and context parallelism:** all-to-all and ring attention.",
          "**Fault-tolerant checkpointing and scheduling.**",
        ],
        example: [
          "**Overlap.** If compute for a layer takes $10$ ms and its gradient all-reduce $6$ ms, overlapping them hides the communication entirely; a model whose all-reduce takes $15$ ms leaves $5$ ms exposed per layer.",
          "**Failure rate.** With $16{,}000$ GPUs and a failure rate of $0.1\\%$ per GPU per day, about $16$ failures occur per day, one per $1.5$ hours: checkpoints every $20$ minutes lose at most $20$ minutes of work each time.",
          "**Local SGD.** Synchronizing every $500$ steps instead of every step reduces the communication volume by $500\\times$ at some loss in convergence speed per step, which pays off when the network is the bottleneck.",
        ],
        mistakes: [
          "Ignoring load imbalance in expert routing (a few experts become hot spots and idle the rest).",
          "Checkpointing too rarely on a large cluster, so that failures waste hours of work.",
          "Assuming asynchronous methods always match synchronous convergence.",
        ],
        formulas: [
          "overlap hides communication when $T_{\\text{comm}}\\leq T_{\\text{compute}}$ of the remaining layers",
          "failures per day $\\approx$ devices $\\times$ daily failure rate",
          "local SGD communication reduction factor $=$ synchronization period",
        ],
      },
      quiz: [
        mc("Basics", "Data parallelism replicates the model and", "splits the batch across devices, combining gradients by all-reduce", ["splits the layers", "splits each matrix", "removes the optimizer"], "Simplest parallelism."),
        mc("Basics", "Mixed-precision Adam needs about how many bytes per parameter?", "$16$", ["$2$", "$4$", "$1$"], "Weights, gradients, master weights and two moments."),
        mc("Key ideas", "A computation is memory-bound when its arithmetic intensity is", "below the roofline ridge point", ["above the ridge point", "exactly zero", "infinite"], "Bandwidth, not FLOPs, limits it."),
        mc("Key ideas", "FlashAttention speeds up attention mainly by", "reducing memory traffic (not FLOPs)", ["using fewer FLOPs", "using more memory", "skipping tokens"], "Tiling in SRAM with an online softmax."),
        mc("Worked examples", "The optimizer state of a $7$B model with mixed-precision Adam is about", "$112$ GB", ["$14$ GB", "$7$ GB", "$1$ TB"], "$16\\cdot7\\times10^9$."),
        mc("Worked examples", "With $p=8$ stages and $m=32$ micro-batches the pipeline bubble is about", "$18\\%$", ["$47\\%$", "$5\\%$", "$50\\%$"], "$\\frac7{39}$."),
        mc("Worked examples", "Decoding a $70$B fp16 model on a $2$ TB/s device is bounded at about", "$14$ tokens/s per sequence at batch size $1$", ["$1000$ tokens/s", "$1$ token/s", "$300$ tokens/s"], "$140$ GB per token."),
        mc("Theory and proofs", "A large square matrix multiply is compute-bound because its intensity", "grows with the matrix size and exceeds the ridge point", ["is always one", "is zero", "equals the batch size"], "$n/3$ FLOPs/byte."),
        mc("Theory and proofs", "Tensor parallelism is placed within a node because it", "needs very fast links for frequent all-reduces", ["uses no communication", "needs little bandwidth", "runs only on CPUs"], "Two all-reduces per layer."),
        mc("Theory and proofs", "Batching requests during decoding helps because", "the weights are read once for all requests in the batch", ["it reduces FLOPs", "it shrinks the model", "it removes the KV cache"], "Raises arithmetic intensity.", true),
        mc("Common mistakes", "Estimating speed from peak FLOP/s overlooks that many operations are", "memory-bound and run far below peak", ["too fast", "free", "parallel"], "Use the roofline."),
        mc("Common mistakes", "Too few micro-batches in pipeline parallelism cause", "a large bubble of idle time", ["a smaller model", "faster training", "no communication"], "$\\frac{p-1}{m+p-1}$."),
        mc("Common mistakes", "Counting only optimizer state for memory ignores", "activations and the KV cache", ["the loss", "the data loader", "nothing"], "They can dominate."),
        mc("Quick reference", "Ring all-reduce time depends on the number of devices", "only weakly (about $2S/B$)", ["linearly", "quadratically", "exponentially"], "$2\\frac{p-1}pS/B$."),
        mc("Quick reference", "KV cache memory per token is proportional to", "layers $\\times$ key-value heads $\\times$ head dimension", ["the vocabulary size", "the batch size only", "the learning rate"], "Grouped-query attention shrinks it."),
      ],
    },
    {
      id: "secure-hardware-enclaves-attestation-side-channels-rowhammer",
      subject: "Computer Science",
      stage: "Research",
      review: RESEARCH_NOTE,
      title: "Secure Hardware: Roots of Trust, Enclaves, Attestation and Microarchitectural Attacks",
      keywords: ["trusted execution environments and confidential computing", "remote attestation and measured boot", "secure boot chain of trust and tpm", "spectre and meltdown speculative execution attacks", "rowhammer dram disturbance errors", "cache timing side channels flush reload and prime probe", "memory encryption and integrity trees", "hardware memory safety cheri and memory tagging", "constant time programming against side channels", "can we trust the hardware our software runs on", "what is an intel sgx enclave", "tpm", "sgx", "intel sgx", "cache timing attack"],
      intro: [
        "Software security rests on **hardware** that is assumed to enforce isolation: user processes cannot read kernel memory, one virtual machine cannot see another's data, a secret key stored in a chip stays secret. **Secure hardware** research asks how to build hardware that provides stronger guarantees (a **root of trust**, encrypted memory, enclaves that protect code even from the operating system) and how real hardware **fails** to provide the guarantees promised (side channels, speculative execution, DRAM disturbance). The lesson of the last decade is that **performance optimizations** in modern processors (caches, branch prediction, speculation, dense DRAM) create **new information channels** that violate the abstractions on which software security is built.",
        "Two families of ideas dominate. **Protection mechanisms**: secure boot and measured boot establish a **chain of trust** from an immutable root; **trusted execution environments** (TEEs: Intel SGX and TDX, AMD SEV-SNP, ARM TrustZone and CCA) run code in isolated, encrypted memory with **remote attestation** so that a remote party can verify what is running; **memory encryption and integrity** protect against physical attackers; **capability and tagging hardware** (CHERI, ARM MTE) enforce memory safety. **Attacks**: **cache-timing side channels** reveal secrets through measurable differences in access time; **transient-execution attacks** (Spectre, Meltdown) make the processor speculatively execute instructions whose effects leak through the cache; **Rowhammer** flips bits in DRAM by repeatedly accessing neighboring rows; **fault injection** and **power analysis** attack physical devices.",
        "These topics matter for **confidential computing** in the cloud (processing sensitive data on machines run by an untrusted provider), for mobile and embedded devices (payment, authentication), for cryptographic implementations, and for the design of CPUs and operating systems that must be correct against attackers who can run code on the same machine.",
      ],
      key: [
        "**Root of trust and secure boot:** immutable boot ROM verifies the signature of the next stage (bootloader, kernel), each stage verifies the next: **a chain of trust**. **Measured boot** records a hash of each stage into TPM **PCRs** by $\\text{PCR}\\leftarrow H(\\text{PCR}\\Vert H(m))$ (**extend**), so the final value depends on the order and content of everything loaded.",
        "**Remote attestation:** a TEE or TPM signs its measurements (with a device key certified by the manufacturer) together with a verifier's fresh **nonce**; the verifier checks the signature chain and compares the measurement with the expected value.",
        "**TEEs / enclaves:** hardware-isolated environments whose memory is encrypted and integrity-protected against the OS, hypervisor and (for some designs) physical probing; the **TCB** is the CPU plus the enclave code, not the operating system.",
        "**Memory encryption and integrity:** counter-mode encryption with per-block counters, MACs for integrity and a **Merkle (counter) tree** to prevent replay of old memory contents; the tree depth for $16$ GB of $64$-byte blocks with arity $8$ is about $10$.",
        "**Cache side channels:** accesses to the cache change access latency (about $4$ cycles for an L1 hit versus $200$ or more for DRAM); **Flush+Reload** and **Prime+Probe** measure which lines a victim touched, revealing secret-dependent memory access patterns (for example in table-based AES).",
        "**Transient execution:** a CPU speculatively executes past a branch or a faulting load; architectural results are discarded, but the **cache state** persists. **Spectre** abuses branch misprediction (bounds-check bypass); **Meltdown** abuses speculative reads of kernel memory before the permission check.",
        "**Rowhammer:** repeatedly activating DRAM rows adjacent to a victim row can flip bits within the $64$ ms refresh window; used for privilege escalation and cryptographic key corruption; mitigations (target row refresh, ECC) are partial.",
      ],
      theory: [
        "**Why hardware is the foundation and the weak point.** Operating systems and hypervisors enforce isolation using hardware features (page tables, privilege rings, virtualization extensions), so a flaw in the hardware undermines every layer above. At the same time, the abstraction hardware presents (the instruction set architecture) says nothing about **timing**, caches, speculation or physical effects, so there is a gap between the **architectural** behavior the software is verified against and the **microarchitectural** behavior that attackers observe. Side-channel attacks live in this gap: the program is functionally correct yet leaks, through time, cache state, power or faults.",
        "**How speculative execution leaks.** To keep pipelines full, a processor predicts branches and runs ahead. In a Spectre variant 1 attack the attacker trains the branch predictor so that a bounds check `if (x < len) y = table[array[x] * 64]` is predicted as taken; the attacker then supplies an out-of-bounds $x$ that points at a secret byte. The CPU speculatively reads the secret, uses it as an index into `table` (loading one of $256$ cache lines), and later discovers the mispredicted branch and discards the results. The **architectural** state is clean, but the cache line indexed by the secret is now cached: timing accesses to the $256$ lines (Flush+Reload) recovers the secret byte. The speculation window is hundreds of cycles, enough for several dependent loads.",
        "**Mitigations and their costs.** There is no single fix. **Software**: avoid secret-dependent branches and memory accesses (**constant-time programming**), insert speculation barriers (`lfence`) or mask indices, use **retpolines** against indirect-branch attacks; **OS**: kernel page-table isolation (KPTI) against Meltdown, disabling or isolating hyperthreads; **hardware**: new CPUs fix specific variants, flush predictors on context switches, add partitioned caches, and the research direction of **speculation-safe** designs that track secrets through speculation. Each mitigation costs performance (a few percent to tens of percent in some workloads) and attacks keep appearing (Foreshadow, MDS, Retbleed, Downfall), because the performance features are pervasive.",
        "**TEEs: promise and limits.** An enclave protects confidentiality and integrity even against a malicious OS and, with memory encryption, a cloud operator with physical access to DRAM. But the threat model excludes many channels: the untrusted OS controls scheduling, page faults and I/O, so it can observe **page-granular access patterns** and timing (controlled-channel attacks), SGX has been broken by speculative-execution attacks (Foreshadow, SGAxe) and fault injection (Plundervolt), and the attestation chain depends on the manufacturer's keys. Newer **confidential VMs** (SEV-SNP, TDX) protect a whole VM and shift the TCB away from application partitioning, but side channels and the trust placed in the vendor remain, so confidential computing reduces, rather than removes, the trust needed in a cloud provider.",
      ],
      proofs: [
        "**Measured boot depends on order.** Starting from an all-zero PCR, extending with the hashes of \"bootloader\", \"kernel\" and \"initrd\" gives a SHA-256 value beginning `c0d97151e9243a6d`; extending with the same three measurements in the order kernel, bootloader, initrd gives `c74e974edc8dd20c`: a different PCR. The value therefore commits to **which** components ran **and in what order**: a verifier that knows the expected final PCR can detect a modified bootloader or a changed boot sequence, but cannot learn the individual components from the digest. Because $H$ is collision resistant, the attacker cannot reach the expected PCR with different software.",
        "**Rowhammer timing.** Early DRAM chips flipped bits after about $139{,}000$ activations of each of two aggressor rows (double-sided hammering) within one refresh interval. At about $50$ ns per row activation, $2\\times139{,}000$ activations take $13.9$ ms, well within the $64$ ms refresh window, so the attack succeeds before the memory controller refreshes the victim row. Newer chips need far fewer activations (thousands), and in-DRAM mitigations (target row refresh) have been bypassed with patterns that hammer many rows at once (TRRespass), showing that the vulnerability is physical (cell-to-cell coupling) and worsens with density.",
        "**A Flush+Reload timing channel.** A cache hit takes about $4$ cycles in L1 and $40$ in L3; a DRAM access takes $200$ or more. In a Spectre attack the attacker flushes all $256$ lines of the probe array, triggers the speculative access, and then times the load of each line: exactly one line is fast (cached), so its index is the secret byte. Reading one byte requires $256$ timed loads of about $200$ cycles in the worst case, so the attacker can leak several kilobytes per second per core, enough to dump keys or passwords from a process or the kernel.",
        "**Prime+Probe sizes.** A typical L1 data cache of $32$ KB has $64$ sets of $8$ ways of $64$-byte lines ($64\\cdot8\\cdot64=32{,}768$ bytes). To observe whether a victim touched a given set the attacker fills the set with $8$ of its own lines (prime), waits, then re-reads them (probe): a slow probe means the victim evicted a line, so the victim accessed that set. For AES with a $1$ KB T-table ($16$ lines) the set accessed reveals the high bits of (key $\\oplus$ plaintext) bytes, so enough measurements reveal the key: a classic attack that constant-time or hardware-AES implementations avoid.",
        "**Memory integrity tree.** To protect $16$ GB of memory in $64$-byte blocks ($2.7\\times10^8$ blocks) against replay with an $8$-ary tree of counters/MACs, the tree has $\\lceil\\log_8(2.7\\times10^8)\\rceil=10$ levels. A naive verification reads $10$ tree nodes per access (a $10\\times$ memory traffic overhead), so hardware caches the upper levels on chip and uses counter compression; the overhead of encryption plus integrity is typically $5$ to $30\\%$, higher with replay protection. Without the tree, an attacker could replace a block (and its MAC) by an older valid pair, undoing a state change.",
        "**Memory tagging odds.** ARM's Memory Tagging Extension assigns a $4$-bit tag to each $16$-byte granule and to pointers; a mismatched access faults. With random tags a buffer overflow into a differently tagged region goes undetected with probability $\\frac1{16}=6.25\\%$ per access; so tagging catches about $94\\%$ of random memory-safety bugs (probabilistically) at low cost, while **CHERI** capabilities (128-bit fat pointers with bounds and permissions, checked deterministically in hardware) stop spatial errors completely, at the price of larger pointers and changes to software.",
      ],
      example: [
        "**Confidential computing in the cloud.** AMD SEV-SNP, Intel TDX and AWS Nitro Enclaves run workloads whose memory the cloud operator cannot read; attestation lets a customer release keys to a workload only after verifying its measurement (for example for private ML inference or multi-party analytics).",
        "**Phones, payments and passkeys.** Secure enclaves (Apple Secure Enclave, Android StrongBox, TPMs) hold biometric templates and keys that never leave the chip; FIDO2 security keys store private keys in tamper-resistant hardware and sign challenges.",
        "**Responses to Spectre.** Browsers isolate sites in separate processes (site isolation) and reduced timer resolution; compilers added speculation barriers; cloud providers changed scheduling to avoid co-locating mutually untrusting VMs on sibling hyperthreads.",
      ],
      mistakes: [
        "Treating hardware isolation as absolute: caches, speculation and DRAM create channels outside the architectural model.",
        "Assuming a TEE protects against all attacks: side channels, fault injection and the vendor's attestation keys are in or near its TCB.",
        "Writing \"constant-time\" source code without checking the compiled output and the CPU's behavior (some instructions have data-dependent timing).",
        "Believing a patched system is permanently safe: new transient-execution variants keep appearing.",
        "Ignoring physical attacks (probing, glitching, power analysis) for devices an attacker can hold.",
      ],
      formulas: [
        "PCR extend: $\\text{PCR}_{i+1}=H(\\text{PCR}_i\\Vert H(m_i))$",
        "integrity tree depth $\\approx\\lceil\\log_{\\text{arity}}(\\text{memory}/\\text{block})\\rceil$",
        "Rowhammer window: activations $\\times$ activation time $<$ refresh interval",
        "cache timing: hit $\\approx4$ cycles (L1) vs miss $\\approx200$ cycles (DRAM)",
        "memory tagging: undetected random overflow probability $2^{-b}$ for $b$-bit tags",
      ],
      deep: {
        intro: [
          "**Principled defenses against side channels.** **Constant-time** programming eliminates secret-dependent branches and addresses; **cache partitioning** (Intel CAT) and randomization (CEASER) limit sharing; **oblivious RAM** and **oblivious algorithms** hide access patterns at a $\\log$ overhead; **speculative taint tracking** (STT, SpecShield) blocks transient flows of secrets; and **hardware-software contracts** specify what leakage a processor permits so that software can be verified against them (leakage contracts, constant-time verification tools like ct-verif and CT-Wasm).",
          "**Formally verified and capability hardware.** Verified RISC-V cores and information-flow-tracked hardware (**Sapper, SecVerilog**) prove noninterference of the hardware description; **CHERI** extends ISAs (Morello prototype by ARM) with capabilities, and compartmentalization (**CHERI compartments**, Intel MPK) supports fine-grained isolation within a process; **Rust and memory-safe languages** reduce the attack surface that hardware must cover.",
          "**Supply chain, trojans and trust in manufacturing.** Hardware can be backdoored at design or fabrication; defenses include open hardware (RISC-V, OpenTitan root-of-trust), split manufacturing, formal equivalence checking between RTL and netlist, and attestation of firmware; **trust-but-verify** approaches use diverse implementations and runtime monitoring. Post-quantum signatures are being added to secure boot because roots of trust live for decades.",
        ],
        key: [
          "**Leakage contracts:** specify and verify allowed leakage.",
          "**CHERI and Rust:** deterministic memory safety.",
          "**OpenTitan and open hardware:** transparent roots of trust.",
        ],
        example: [
          "**ORAM cost.** Path ORAM hides access patterns with $O(\\log N)$ bandwidth overhead: for $N=2^{30}$ blocks about $30$ times more data moved per access (plus constants), acceptable for small secure memories.",
          "**Leakage contract.** A contract states that the processor leaks only branch directions and memory addresses of non-speculative instructions; software proved constant-time under it is secure on any compliant processor.",
          "**Quantum-safe boot.** A $20$-year device with a $2048$-bit RSA boot signature key should migrate to a hash-based signature (LMS or XMSS), since Shor's algorithm would break RSA before the end of its life.",
        ],
        mistakes: [
          "Assuming a proof of noninterference at the architectural level covers microarchitectural leaks.",
          "Using ORAM where its overhead is prohibitive without considering the actual threat model.",
          "Choosing a root-of-trust signature scheme without considering its lifetime.",
        ],
        formulas: [
          "Path ORAM overhead $O(\\log N)$ per access",
          "leakage contract: observable $=f(\\text{non-speculative addresses, branch directions})$",
          "LMS/XMSS: hash-based signatures with stateful keys",
        ],
      },
      quiz: [
        mc("Basics", "Secure boot establishes", "a chain of trust in which each stage verifies the next", ["a firewall", "an encrypted disk", "a faster boot"], "Starting from an immutable root."),
        mc("Basics", "A cache side channel leaks information through", "differences in memory access time", ["the screen", "the network cable", "the keyboard"], "Hits are faster than misses."),
        mc("Key ideas", "Remote attestation lets a verifier check", "what software is running inside a TEE (signed measurements and a fresh nonce)", ["the user's password", "the CPU temperature", "the network speed"], "Measurement plus signature."),
        mc("Key ideas", "Spectre works because speculatively executed instructions", "leave traces in the cache even though their results are discarded", ["write to disk", "change the program counter permanently", "run on another machine"], "Microarchitectural state persists."),
        mc("Worked examples", "Extending a PCR with the same measurements in a different order gives", "a different final value", ["the same value", "zero", "an error"], "The hash chain commits to the order."),
        mc("Worked examples", "Hammering two rows $139{,}000$ times at $50$ ns takes about", "$14$ ms, less than the $64$ ms refresh window", ["$14$ s", "$140$ ms", "$1$ ms"], "So bits can flip before refresh."),
        mc("Worked examples", "An $8$-ary integrity tree over $2.7\\times10^8$ blocks has about how many levels?", "$10$", ["$2$", "$100$", "$27$"], "$\\log_8$."),
        mc("Theory and proofs", "The gap exploited by side channels is between", "architectural behavior (the ISA) and microarchitectural behavior (timing, caches)", ["hardware and software prices", "two operating systems", "RAM and disk sizes"], "Verified functional correctness is not enough."),
        mc("Theory and proofs", "A TEE does not protect against", "all side channels and attacks on its attestation keys", ["a malicious operating system reading its memory", "software bugs in the OS", "network sniffing"], "Its threat model has limits."),
        mc("Theory and proofs", "ARM memory tagging with $4$-bit tags misses a random overflow with probability", "$1/16$", ["$1/4$", "$0$", "$1/256$"], "Deterministic CHERI catches all spatial errors.", true),
        mc("Common mistakes", "Constant-time source code may still leak if", "the compiler or CPU introduces data-dependent timing", ["it uses loops", "it uses functions", "it is short"], "Check the compiled output."),
        mc("Common mistakes", "After patching Spectre variant 1, the system is", "not permanently safe: new transient-execution variants keep appearing", ["permanently safe", "unaffected by speculation", "protected against Rowhammer"], "Different mechanisms."),
        mc("Common mistakes", "Devices an attacker can hold need protection against", "physical attacks such as probing, glitching and power analysis", ["no attacks", "only network attacks", "only malware"], "Tamper resistance.", true),
        mc("Quick reference", "Flush+Reload recovers a secret byte by timing", "loads of the $256$ probe-array lines", ["disk reads", "network packets", "random numbers"], "The fast line's index is the byte."),
        mc("Quick reference", "CHERI capabilities provide", "hardware-checked bounds and permissions on pointers", ["faster arithmetic", "bigger caches", "encrypted DRAM"], "Deterministic spatial memory safety."),
      ],
    },
    {
      id: "serverless-and-cloud-computing-multiplexing-cold-starts-autoscaling-tail-latency",
      subject: "Computer Science",
      stage: "Research",
      review: RESEARCH_NOTE,
      title: "Serverless and Cloud Computing: Multiplexing, Cold Starts, Autoscaling and Tail Latency",
      keywords: ["serverless computing and function as a service", "cold start latency and keep alive policy", "statistical multiplexing and cloud economics", "autoscaling and littles law", "firecracker microvm isolation for multi tenant cloud", "tail latency at scale and fan out", "iaas paas faas cloud service models", "availability of composed services and sla arithmetic", "serverless cost model versus virtual machines", "what is serverless", "why is the cloud cheaper than running your own servers", "aws lambda", "lambda functions"],
      intro: [
        "**Cloud computing** lets users rent computing resources (machines, storage, networks, managed services) on demand from large shared data centers instead of buying and operating their own. It rests on **virtualization** and **multi-tenancy** (many customers share the same physical machines securely), on **elasticity** (resources scale up and down in minutes), and on **economies of scale** (huge purchasing, automation and utilization advantages). **Serverless** computing pushes the abstraction further: the developer supplies **functions** or containers and the provider handles servers, scaling, scheduling and billing at the granularity of **individual invocations** (milliseconds and megabytes) with **scale-to-zero** when idle.",
        "The research questions are about making this efficient and predictable. How can a provider **multiplex** thousands of tenants on shared hardware with strong isolation and high utilization? How can a function start in milliseconds (**cold starts**) when it needs a fresh isolated environment? How should the system **scale** to follow load (autoscaling, scheduling and bin-packing)? How is **tail latency** controlled when requests fan out across many machines? How do applications keep **state** when the functions are ephemeral and stateless? And what are the **costs and limits** compared with provisioned machines?",
        "The economic and systems logic is statistical. Individual workloads are **bursty** (peak demand may be $10$ times the average), but the **aggregate** of many independent workloads is smooth, so a provider can serve them with far less capacity than the sum of the peaks, passing part of the saving on as lower prices. Understanding this multiplexing gain, together with queueing theory (Little's law), probability (cold-start rates, tail latency) and cost models, explains why cloud and serverless computing look the way they do.",
      ],
      key: [
        "**Service models:** **IaaS** (virtual machines), **PaaS** (managed platform), **FaaS** (functions invoked by events); in serverless the billing unit is the invocation: **GB-seconds** of memory times duration plus a per-request fee.",
        "**Isolation:** **virtual machines** (hypervisor, strong isolation, slower start), **containers** (shared kernel, fast, weaker isolation), **microVMs** (Firecracker: a minimal VMM that boots a Linux guest in about $125$ ms with a few MB of overhead; snapshots restore in milliseconds), **WebAssembly/V8 isolates** (microsecond starts, language restrictions).",
        "**Cold start:** the first invocation must create the execution environment, load code and initialize the runtime, taking from tens of ms to seconds; **warm** invocations reuse a **kept-alive** environment. With Poisson arrivals at rate $\\lambda$ and keep-alive time $T$ the probability that an invocation is cold is $e^{-\\lambda T}$.",
        "**Little's law:** average concurrency $L=\\lambda W$ (arrival rate times time in system); it sizes the fleet: $1000$ requests/s at $200$ ms each need $200$ concurrent instances.",
        "**Statistical multiplexing:** the capacity for $n$ independent bursty tenants to meet demand with high probability grows much more slowly than $n$ times each tenant's peak.",
        "**Autoscaling:** reactive (scale on observed utilization or queue length), predictive (forecast load), or **provisioned concurrency** (pay to keep instances warm); delays in scaling cause latency spikes and drops.",
        "**Tail latency at scale:** if a request fans out to $n$ servers and each is slow with probability $p$, the request is slow with probability $1-(1-p)^n$; mitigations are **hedged requests**, tied requests and cancellation.",
        "**Availability arithmetic:** components in series multiply availabilities; redundancy in parallel multiplies unavailabilities.",
      ],
      theory: [
        "**Why sharing makes the cloud cheaper.** A dedicated server must be sized for the owner's peak, so it idles most of the time: typical enterprise server utilization is $10$ to $20\\%$. A cloud provider pools many tenants whose peaks occur at different times; by the law of large numbers the relative variability of the total falls like $\\frac1{\\sqrt n}$, so the pool can run at $50$ to $70\\%$ utilization with the same service level. The remaining differences come from scale: purchasing hardware in bulk, custom designs, operating many machines per administrator, efficient cooling (power usage effectiveness near $1.1$ against $1.6$ to $2$ for typical enterprise rooms) and statistical sharing of expensive components such as network fabric and spare capacity.",
        "**Serverless economics and its limits.** Billing per invocation makes cost proportional to actual use: an application used $2\\%$ of the time pays for $2\\%$ and not for an idle machine, and the developer needs no capacity planning. The price per unit of compute is higher than for a continuously busy virtual machine, so for **steady high utilization** provisioned machines (or containers on managed clusters) are cheaper; serverless wins for **spiky, intermittent or unpredictable** workloads and for small teams that value operational simplicity. Limits include maximum execution time, memory and no GPUs in many offerings, no fast local state and no direct communication between functions (they communicate through slow storage and queues), which makes some workloads (iterative machine learning, low-latency stateful services) a poor fit unless the platform adds support.",
        "**The cold-start problem and its remedies.** To give each tenant isolation the provider must start a fresh sandbox, load the function's code and dependencies and run language and application initialization; for large runtimes this takes hundreds of milliseconds to seconds, which is unacceptable for latency-sensitive paths. Remedies: keep environments **warm** for a period (costing idle memory), **pre-warm** or provision concurrency, **snapshot and restore** an initialized microVM or process (Firecracker snapshots, SnapStart, checkpoint/restore) so that a start is a memory mapping rather than an initialization, **share** runtimes and libraries across sandboxes, and use **lightweight isolates** (WebAssembly) with microsecond starts. The trade-off is among memory cost, start latency and isolation strength.",
        "**Tail latency and why averages mislead.** Users experience the slowest part of a request. A service whose servers each respond within $10$ ms $99\\%$ of the time but occasionally take $1$ s (garbage collection, queueing, a noisy neighbor, a failing disk) will, when a request depends on $100$ servers, be slow in $63\\%$ of cases. Systems therefore optimize the **99th and 99.9th percentiles**: replicate requests (hedging after a small delay), avoid synchronized maintenance, reduce queueing by load-shedding and admission control, and keep utilization well below $100\\%$ because queueing delay explodes as utilization approaches saturation (for an M/M/1 queue the mean time in system is $\\frac{1}{\\mu-\\lambda}$).",
      ],
      proofs: [
        "**Statistical multiplexing in numbers.** $100$ tenants each need one machine's worth of capacity but only $10\\%$ of the time, independently. Static provisioning for peaks needs $100$ machines. The number of simultaneously active tenants is binomial($100$, $0.1$) with mean $10$ and standard deviation $3$; the probability of more than $20$ active at once is $0.0020$, of more than $21$ is $0.0008$ and of more than $23$ is $0.00011$. So **$21$ machines** meet demand $99.92\\%$ of the time: a **$4.8\\times$** saving, at an average utilization of $48\\%$ instead of $10\\%$. With $1000$ tenants the relative saving is greater (the pool needs about $1.2$ times the mean).",
        "**Little's law for sizing.** A function takes $W=200$ ms and is invoked $\\lambda=1000$ times per second: the average concurrency is $\\lambda W=200$ instances. If the memory per instance is $512$ MB, the fleet needs $100$ GB at the average; with a peak of $5\\times$ the average it needs $500$ GB of headroom, which a provider pools across tenants. If requests arrive at $50$/s with a duration of $100$ ms, the concurrency is $5$: a single small VM suffices, but a serverless platform may create and destroy environments many times as the load fluctuates.",
        "**Cold-start probability.** A function invoked on average once per hour ($\\lambda=\\frac1{60}$ per minute) with a keep-alive of $T=10$ minutes: the probability that the next invocation arrives after the environment was reclaimed is $e^{-\\lambda T}=e^{-1/6}=0.846$: **$85\\%$ of invocations are cold**. At $\\lambda=1$ per minute the probability is $e^{-10}=4.5\\times10^{-5}$: almost always warm. Cold starts therefore hurt precisely the rarely used functions, and per-function keep-alive policies tuned to the observed inter-arrival distribution (as in published studies of Azure Functions traces) reduce memory waste with few cold starts.",
        "**A cost comparison.** A function with $0.5$ GB of memory running $200$ ms per invocation is billed $0.5\\times0.2=0.1$ GB-s per call. At about $1.67\\times10^{-5}$ USD per GB-s plus $0.20$ USD per million requests, one million calls cost $0.1\\cdot10^6\\cdot1.67\\times10^{-5}+0.20=1.87$ USD. A small always-on virtual machine at about $0.096$ USD per hour costs $69$ USD per month. The two are equal at about $\\frac{69.1}{1.87}\\times10^6=37$ million calls per month, i.e. an average of $14$ requests per second (about $3$ concurrent executions at $200$ ms): below this load serverless is cheaper, above it the machine wins (prices are illustrative and change over time).",
        "**Tail latency by fan-out.** If each backend is slow ($>1$ s) in $1\\%$ of requests, a request touching $10$ backends is slow with probability $1-0.99^{10}=9.6\\%$, with $100$ backends $63\\%$ and with $1000$ backends $99.996\\%$. Hedging (sending a duplicate request after waiting for the $95$th percentile latency) costs about $5\\%$ extra load and cuts the probability that both copies are slow to $\\sim p^2=0.01\\%$ per backend, reducing the fan-out-$100$ slow probability from $63\\%$ to about $1\\%$.",
        "**SLA arithmetic.** A service level of $99.99\\%$ availability allows $0.0001\\times525{,}600=52.6$ minutes of downtime per year. An application that depends in series on five services each at $99.9\\%$ has availability $0.999^5=0.995$: $2.6$ days per year of downtime ($0.5\\%$), much worse than any component. Replicating a component in parallel across two independent zones raises it to $1-(0.001)^2=0.999999$ (about $30$ seconds per year), if failures are really independent and failover works; correlated failures (shared control planes, software bugs, a bad deploy) are the usual cause of real outages.",
      ],
      example: [
        "**Serverless applications.** Web backends, image and video processing triggered by uploads, data pipelines, chat bots and IoT event handling run on AWS Lambda, Google Cloud Functions, Azure Functions and Cloudflare Workers; massively parallel jobs (e.g., video transcoding or genomic pipelines) use thousands of short-lived functions.",
        "**Firecracker and multi-tenant isolation.** Firecracker microVMs power AWS Lambda and Fargate: each function runs in its own microVM with hardware isolation, a minimal device model and a boot time near $125$ ms, plus snapshotting to cut start times further.",
        "**Large-scale cloud services.** Search, maps and streaming rely on tail-tolerant designs (hedged requests, backup tasks), autoscaling and global load balancing; capacity planning mixes reserved, on-demand and spot instances with different prices and availability guarantees.",
      ],
      mistakes: [
        "Assuming serverless is always cheaper: steady high-utilization workloads cost less on provisioned machines.",
        "Ignoring cold starts for rarely invoked, latency-sensitive functions.",
        "Judging latency by the mean or median: users and fan-out make the tail decisive.",
        "Treating failures as independent when composing services, or ignoring shared dependencies and control planes.",
        "Keeping state in function memory: environments are ephemeral and may be reclaimed or duplicated at any time.",
      ],
      formulas: [
        "Little's law: $L=\\lambda W$",
        "cold-start probability (Poisson arrivals, keep-alive $T$): $e^{-\\lambda T}$",
        "fan-out slow probability: $1-(1-p)^n$",
        "series availability $\\prod a_i$; parallel $1-\\prod(1-a_i)$",
        "M/M/1 mean time in system: $\\frac1{\\mu-\\lambda}$",
      ],
      deep: {
        intro: [
          "**Stateful and fine-grained serverless.** Research systems add **fast ephemeral storage and shared memory** for functions (Pocket, Jiffy), **actors and durable functions** (Azure Durable Functions, Cloudflare Durable Objects) for state with exactly-once semantics, and **serverless workflows** (Step Functions) for orchestration; serverless **machine learning** and **data analytics** (Starling, Lambada) run large queries on thousands of functions, with the shuffle through object storage as the bottleneck.",
          "**Scheduling, isolation and resource management at provider scale.** Cluster schedulers (Borg, Kubernetes, Omega) solve online **multi-dimensional bin packing** with priorities, preemption and constraints; **resource harvesting**, **overcommitment** and **oversubscription** raise utilization with risk managed by prediction; **noisy-neighbor interference** (shared caches, memory bandwidth, I/O) is mitigated by partitioning (cache allocation) and by performance isolation research. Security isolation increasingly uses **confidential computing** and **hardware-enforced microVM** boundaries (secure hardware guide).",
          "**Carbon, cost and sustainability.** Data centers use about $1$ to $2\\%$ of world electricity; research on **carbon-aware scheduling** (shifting flexible work to times and regions with low-carbon electricity), efficient accelerators and right-sizing aims to reduce emissions; pricing signals (spot markets, regional prices) and **FinOps** practices manage cost; and **sovereign and edge clouds** address latency, regulation and data-locality requirements.",
        ],
        key: [
          "**Durable functions, actors, workflows:** state and orchestration for serverless.",
          "**Bin packing, harvesting, interference control** in cluster schedulers.",
          "**Carbon-aware scheduling and cost management.**",
        ],
        example: [
          "**Bin packing.** Packing jobs with memory demands $(40,30,30,20,20,10)$ GB onto $64$-GB machines needs $\\lceil150/64\\rceil=3$ machines at best; first-fit decreasing uses $3$; naive first-fit in arrival order may use more.",
          "**Carbon-aware shifting.** A batch job that can run any time within $12$ hours is moved to the window where the grid's carbon intensity is $120$ g/kWh instead of $450$ g/kWh, cutting its emissions by $73\\%$ at no cost in energy.",
          "**Shuffle through object storage.** A serverless sort of $1$ TB with $1000$ functions writes and reads $10^6$ small objects ($1$ MB each: $1000\\times1000$ partitions); request rates and latency per object dominate, so systems combine partitions to reduce request counts.",
        ],
        mistakes: [
          "Overcommitting resources without a model of correlated peaks.",
          "Ignoring interference between co-located workloads when reporting performance.",
          "Treating carbon savings from load shifting as free when they require delaying user-visible work.",
        ],
        formulas: [
          "bin packing lower bound $\\lceil\\sum\\text{sizes}/\\text{capacity}\\rceil$; first-fit decreasing $\\leq\\frac{11}9\\text{OPT}+\\frac69$",
          "carbon saving $=1-\\frac{\\text{low intensity}}{\\text{high intensity}}$",
          "shuffle requests $=$ (mappers) $\\times$ (reducers)",
        ],
      },
      quiz: [
        mc("Basics", "In serverless computing the developer is billed mainly for", "the resources used by each invocation (GB-seconds and requests)", ["owning servers", "idle machines", "a monthly fee only"], "Fine-grained, pay-per-use."),
        mc("Basics", "A cold start is the extra delay of", "creating a fresh execution environment for an invocation", ["a slow network", "a slow disk", "a long function"], "No warm instance was available."),
        mc("Key ideas", "Statistical multiplexing makes the cloud efficient because", "independent tenants' peaks rarely coincide, so the pool needs less than the sum of peaks", ["tenants share one program", "peaks are synchronized", "machines are free"], "Law of large numbers."),
        mc("Key ideas", "Little's law says that average concurrency equals", "arrival rate times the time spent in the system", ["arrival rate divided by time", "the number of servers", "the peak rate"], "$L=\\lambda W$."),
        mc("Worked examples", "$1000$ requests/s each taking $200$ ms need how many concurrent instances on average?", "$200$", ["$5$", "$1000$", "$20$"], "$\\lambda W$."),
        mc("Worked examples", "A function invoked on average once an hour with a $10$-minute keep-alive is cold about", "$85\\%$ of the time", ["$0.1\\%$", "$50\\%$", "$15\\%$"], "$e^{-1/6}=0.846$."),
        mc("Worked examples", "$100$ tenants each active $10\\%$ of the time need about how many machines for $99.9\\%$ service?", "$21$ (instead of $100$)", ["$100$", "$10$", "$50$"], "Binomial tail."),
        mc("Theory and proofs", "A request fanning out to $100$ backends that are each slow $1\\%$ of the time is slow with probability", "$63\\%$", ["$1\\%$", "$10\\%$", "$100\\%$"], "$1-0.99^{100}$."),
        mc("Theory and proofs", "Serverless is usually more expensive per unit of compute than a busy VM, so it wins when", "the workload is spiky or mostly idle", ["the load is constant and high", "the function runs for hours", "no network is used"], "Break-even around $37$M calls/month in the example."),
        mc("Theory and proofs", "Snapshot and restore reduces cold starts by", "mapping a pre-initialized memory image instead of initializing from scratch", ["keeping all functions running", "using bigger machines", "caching results"], "Firecracker and SnapStart."),
        mc("Common mistakes", "Five services in series, each $99.9\\%$ available, give about", "$99.5\\%$", ["$99.9\\%$", "$99.99\\%$", "$100\\%$"], "$0.999^5$."),
        mc("Common mistakes", "Judging a service by its average latency is misleading because", "users and fan-out are dominated by tail latency", ["averages are exact", "the tail never matters", "it is always large"], "Look at p99 and p99.9."),
        mc("Common mistakes", "Keeping important state in function memory is risky because", "environments are ephemeral and may be reclaimed or duplicated", ["memory is slow", "it costs more", "it is encrypted"], "Use external storage.", true),
        mc("Quick reference", "$99.99\\%$ availability allows about how much downtime per year?", "$52$ minutes", ["$9$ hours", "$5$ minutes", "$3$ days"], "$0.0001\\times525{,}600$ min."),
        mc("Quick reference", "Hedged requests reduce tail latency by", "sending a duplicate request after a short delay and using the first reply", ["removing slow servers", "making requests faster", "caching everything"], "At a small extra load."),
      ],
    },
  );

  // ---- Formal verification: refinement layers; model-checking state counts. ----
  const layers = (() => {
    const box = (y, str, sub, cls) => rect(100, y, 280, 38, cls, 8) + text(240, y + 17, str, label("fg-t", "middle", 13)) + text(240, y + 31, sub, label("fg-tm", "middle", 10));
    let inner = text(240, 14, "verification by refinement: each layer simulates the one above", label("fg-ta", "middle", 12));
    inner += box(26, "specification", "small state machine: what is allowed", "fg-fill-a") + box(80, "executable model", "data structures, concurrency", "fg-fill-b") + box(134, "implementation (C / assembly)", "proved to refine the model", "fg-fill-c") + box(188, "binary", "compiler and linker checked", "fg-fill-d");
    [64, 118, 172].forEach((y) => { inner += arrow(240, y + 16, 240, y + 18, "fg-ink"); });
    inner += text(60, 108, "proof", label("fg-tc", "middle", 11)) + text(60, 122, "of", label("fg-tc", "middle", 11)) + text(60, 136, "refinement", label("fg-tc", "middle", 11));
    inner += text(240, 242, "trusted: the specification, the proof checker, the hardware model", label("fg-tb", "middle", 11));
    return FG.svg(inner, "Layers of a verified system: a small specification, an executable model, the implementation in C and assembly and the compiled binary, each proved to refine the layer above, with the specification, the proof checker and the hardware model remaining trusted", { w: 480, h: 252 });
  })();
  const states2pc = (() => {
    const c = chart({ x: [0, 4], y: [0, 3.2], pad: { l: 48, r: 16, t: 28, b: 56 } });
    const correct = [23, 97, 467]; const buggy = [35, 187, 995];
    let inner = c.axes({ ylabel: "log10 reachable states", origin: false, yticks: [[1], [2], [3]] });
    correct.forEach((v, i) => {
      inner += c.rect(i + 0.55, 0, i + 1.0, Math.log10(v), "fg-fill-c") + c.rect(i + 1.0, 0, i + 1.45, Math.log10(buggy[i]), "fg-fill-b");
      inner += c.text(i + 0.77, Math.log10(v) + 0.12, String(v), label("fg-t", "middle", 10)) + c.text(i + 1.22, Math.log10(buggy[i]) + 0.12, String(buggy[i]), label("fg-t", "middle", 10));
      inner += FG.text(c.X(i + 1), c.h - 34, "n = " + (i + 2) + " participants", { cls: "fg-tm", size: 11, anchor: "middle" });
    });
    inner += c.text(0.1, 3.05, "green: correct protocol, atomicity holds", label("fg-tc", "start", 10)) + c.text(0.1, 2.85, "orange: flawed, violation in 5 steps", label("fg-tb", "start", 10));
    return c.wrap(inner, "Bar chart of the number of reachable states of two-phase commit found by model checking: 23, 97 and 467 for the correct protocol with 2, 3 and 4 participants, and 35, 187 and 995 for the flawed protocol whose atomicity violation is reachable in 5 steps");
  })();
  FIGURES["formal-verification-of-systems-refinement-tla-verified-kernels-compilers"] = [
    { section: "Key ideas", caption: "Refinement chains a small specification down to the binary.", svg: layers },
    { section: "Worked examples", caption: "Model checking 2PC: the flawed variant has a 5-step counterexample.", svg: states2pc },
  ];

  // ---- Systems for ML: the roofline; the pipeline bubble. ----
  const roofline = (() => {
    const c = chart({ x: [-0.3, 4], y: [-0.4, 2.8], pad: { l: 54, r: 16, t: 24, b: 44 } });
    let inner = c.axes({ xlabel: "arithmetic intensity (FLOPs per byte, log10)", ylabel: "attainable TFLOP/s (log10)", origin: false, xticks: [[0, "1"], [1, "10"], [2, "100"], [3, "1000"]], yticks: [[0, "1"], [1, "10"], [2, "100"]] });
    const f = (x) => Math.min(Math.log10(312), Math.log10(2) + x);
    for (let x = -0.3; x < 3.9; x += 0.1) inner += c.line(x, f(x), x + 0.1, f(x + 0.1), "fg-a");
    inner += c.line(Math.log10(156), -0.4, Math.log10(156), 2.8, "fg-c", true) + c.text(Math.log10(156) + 0.05, -0.25, "ridge: 156 FLOP/B", label("fg-tc", "start", 10));
    [[0, "decode, batch 1: 2 TFLOP/s", "fg-tb", "start", 0.08], [Math.log10(64), "batch 64: 128", "fg-tb", "start", 0.08], [Math.log10(1365), "4096² matmul: 312", "fg-tb", "end", -0.08]].forEach(([x, s, cls, an, dx]) => { inner += c.point(x, f(x), "fg-dot", 5) + c.text(x + dx, f(x) - 0.22, s, label(cls, an, 10)); });
    inner += c.text(3.95, 0.5, "A100: 312 TFLOP/s peak, 2 TB/s memory", label("fg-tm", "end", 11));
    return c.wrap(inner, "A roofline chart for an A100: attainable performance rises with arithmetic intensity at 2 TFLOP/s per FLOP per byte until the ridge point near 156, where it reaches the 312 TFLOP/s peak; decoding at batch size 1 sits at 2 TFLOP/s, batch 64 at 128 and a large matrix multiplication at the peak");
  })();
  const bubble = (() => {
    const c = chart({ x: [0, 4], y: [0, 0.55], pad: { l: 46, r: 16, t: 24, b: 56 } });
    const bars = [["m = 8", 0.467], ["m = 32", 0.179], ["m = 128", 0.052]];
    let inner = c.axes({ ylabel: "idle fraction (bubble)", origin: false, yticks: [[0.1], [0.2], [0.3], [0.4], [0.5]] });
    bars.forEach(([name, v], i) => {
      inner += c.rect(i + 0.65, 0, i + 1.35, v, "fg-fill-b") + c.text(i + 1, v + 0.035, String(v), label("fg-t", "middle", 12));
      inner += FG.text(c.X(i + 1), c.h - 34, name, { cls: "fg-tm", size: 11, anchor: "middle" });
    });
    inner += FG.text(c.X(2), c.h - 12, "p = 8 stages, m micro-batches: bubble = (p-1)/(m+p-1)", { cls: "fg-tc", size: 11, anchor: "middle" });
    return c.wrap(inner, "Bar chart of the pipeline bubble for eight stages: 0.467 idle time with 8 micro-batches, 0.179 with 32 and 0.052 with 128");
  })();
  FIGURES["systems-for-machine-learning-parallelism-memory-roofline-inference"] = [
    { section: "Key ideas", caption: "The roofline: low-intensity work is limited by memory bandwidth.", svg: roofline },
    { section: "Worked examples", caption: "More micro-batches shrink the pipeline bubble.", svg: bubble },
  ];

  // ---- Secure hardware: measured boot; the Flush+Reload timing signal. ----
  const measured = (() => {
    const box = (x, y, w, str, cls) => rect(x, y, w, 40, cls, 6) + text(x + w / 2, y + 24, str, label("fg-t", "middle", 11));
    let inner = text(240, 14, "measured boot: PCR = H(PCR || H(component))", label("fg-ta", "middle", 13));
    inner += box(10, 34, 70, "ROM", "fg-fill-a") + box(100, 34, 90, "bootloader", "fg-fill-b") + box(210, 34, 80, "kernel", "fg-fill-b") + box(310, 34, 80, "initrd", "fg-fill-b") + box(410, 34, 62, "app", "fg-fill-b");
    [80, 190, 290, 390].forEach((x) => { inner += arrow(x, 54, x + 18, 54, "fg-ink"); });
    inner += rect(70, 100, 340, 34, "fg-fill-d", 6) + text(240, 122, "PCR value commits to every component and their order", label("fg-t", "middle", 11));
    inner += text(240, 156, "bootloader, kernel, initrd  →  c0d97151e9243a6d…", label("fg-tc", "middle", 11));
    inner += text(240, 174, "kernel, bootloader, initrd  →  c74e974edc8dd20c…  (different)", label("fg-tb", "middle", 11));
    inner += text(240, 196, "a remote verifier checks a signed PCR quote with a fresh nonce (attestation)", label("fg-tm", "middle", 10));
    return FG.svg(inner, "Measured boot: the boot ROM, bootloader, kernel, initrd and application are measured into a register by hashing, so the final value commits to every component and their order; two different orders give different digests", { w: 480, h: 210 });
  })();
  const flushReload = (() => {
    const c = chart({ x: [0, 17], y: [0, 260], pad: { l: 50, r: 16, t: 24, b: 44 } });
    let inner = c.axes({ xlabel: "probe-array line i (16 of the 256 shown)", ylabel: "access time (cycles)", origin: false, xticks: [[1, "0"], [4, "3"], [8, "7"], [12, "11"], [16, "15"]], yticks: [[50], [100], [200]] });
    for (let i = 0; i < 16; i++) inner += c.rect(i + 0.6, 0, i + 1.4, i === 7 ? 40 : 200, i === 7 ? "fg-fill-c" : "fg-fill-a");
    inner += c.text(8.5, 245, "after the speculative access, only line 7 is cached", label("fg-tc", "middle", 11));
    inner += c.text(8.5, 215, "DRAM miss ≈ 200 cycles   cache hit ≈ 4-40 cycles", label("fg-tm", "middle", 10));
    inner += c.text(15.6, 70, "secret = 7", label("fg-tc", "end", 11));
    return c.wrap(inner, "Chart of the access time of probe-array lines after a Spectre access: all lines take about 200 cycles except line 7, which is fast because the speculative load cached it, revealing the secret value 7");
  })();
  FIGURES["secure-hardware-enclaves-attestation-side-channels-rowhammer"] = [
    { section: "Key ideas", caption: "Measured boot builds a hash chain that attestation can verify.", svg: measured },
    { section: "Worked examples", caption: "Flush+Reload: the one fast probe line reveals the secret.", svg: flushReload },
  ];

  // ---- Serverless: multiplexing; cold-start probability. ----
  const multiplex = (() => {
    const c = chart({ x: [0, 32], y: [0, 0.15], pad: { l: 50, r: 16, t: 24, b: 44 } });
    const lcomb = (n, k) => { let s = 0; for (let i = 1; i <= k; i++) s += Math.log(n - i + 1) - Math.log(i); return s; };
    const pm = (k) => Math.exp(lcomb(100, k) + k * Math.log(0.1) + (100 - k) * Math.log(0.9));
    let inner = c.axes({ xlabel: "tenants active at the same moment (of 100)", ylabel: "probability", origin: false, xticks: [[0], [5], [10], [15], [20], [25], [30]], yticks: [[0.05], [0.1]] });
    for (let k = 0; k <= 31; k++) inner += c.rect(k - 0.4, 0, k + 0.4, pm(k), k > 21 ? "fg-fill-b" : "fg-fill-a");
    inner += c.line(21.5, 0, 21.5, 0.15, "fg-c", true) + c.text(31.5, 0.13, "capacity 21 covers 99.92%", label("fg-tc", "end", 11));
    inner += c.text(31.5, 0.115, "peak provisioning needs 100", label("fg-tb", "end", 11));
    return c.wrap(inner, "Bar chart of the probability distribution of how many of 100 tenants are active at once when each is active 10 percent of the time: it peaks near 10 and a capacity of 21 machines covers 99.92 percent of the time, compared with 100 machines for peak provisioning");
  })();
  const coldStart = (() => {
    const c = chart({ x: [0, 31], y: [0, 1.05], pad: { l: 50, r: 16, t: 24, b: 44 } });
    let inner = c.axes({ xlabel: "invocations per hour", ylabel: "P(cold start), keep-alive 10 min", origin: false, xticks: [[0], [5], [10], [15], [20], [25], [30]], yticks: [[0.5], [1]] });
    for (let x = 0; x < 30; x += 0.5) inner += c.line(x, Math.exp(-x / 6), x + 0.5, Math.exp(-(x + 0.5) / 6), "fg-a");
    [[1, 0.846], [6, 0.368], [12, 0.135], [30, 0.0067]].forEach(([x, p]) => { inner += c.point(x, p, "fg-dot", 4.5) + c.text(x + 0.8, p + 0.06, String(p), label("fg-tb", "start", 11)); });
    inner += c.text(12, 0.7, "e^(-λT): rarely used functions are almost always cold", label("fg-tm", "start", 10));
    return c.wrap(inner, "Chart of the cold start probability against invocations per hour with a ten minute keep-alive: 0.846 at one per hour, 0.368 at six per hour, 0.135 at twelve per hour and 0.0067 at thirty per hour");
  })();
  FIGURES["serverless-and-cloud-computing-multiplexing-cold-starts-autoscaling-tail-latency"] = [
    { section: "Key ideas", caption: "Statistical multiplexing: 21 machines serve 100 bursty tenants.", svg: multiplex },
    { section: "Worked examples", caption: "Cold starts hit rarely invoked functions.", svg: coldStart },
  ];
})();
