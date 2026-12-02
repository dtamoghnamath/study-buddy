// Level -> field -> concept maps for every discipline other than Mathematics (see curriculum.js for
// the format). A concept is a title, or ["title", "topic-id"] when a guide exists.

Object.assign(CURRICULUM, {
  Physics: [
    {
      level: "High school",
      fields: [
        { field: "Mechanics", concepts: [["Kinematics: motion in one and two dimensions", "kinematics"], ["Newton's laws of motion", "newtons-laws"], ["Work, energy and power", "work-energy"], ["Momentum, impulse and collisions", "momentum-collisions"], "Uniform circular motion", "Simple machines and mechanical advantage", "Weight, mass and free fall"] },
        { field: "Waves, sound and light", concepts: [["Waves, sound and light", "waves"], ["Reflection and refraction", "reflection-refraction"], "Lenses and mirrors", "The Doppler effect", "Interference and diffraction: first look", "Color and the electromagnetic spectrum"] },
        { field: "Electricity and magnetism", concepts: [["Electric circuits and Ohm's law", "circuits"], ["Static electricity and Coulomb's law", "coulombs-law"], "Magnets and magnetic fields", "Electromagnets and motors", "Series and parallel circuits"] },
        { field: "Thermal physics", concepts: ["Temperature and heat", "Specific heat and calorimetry", "Conduction, convection and radiation", ["The gas laws", "gas-laws"], "Phase changes"] },
        { field: "Fluids", concepts: ["Pressure in fluids", "Buoyancy and Archimedes' principle", "Bernoulli's principle", "Pascal's principle"] },
        { field: "Modern physics (introduction)", concepts: ["Atomic models", "Radioactivity and half-life", "The photoelectric effect: first look", "Nuclear fission and fusion"] },
      ],
    },
    {
      level: "Undergraduate",
      fields: [
        { field: "Classical mechanics", concepts: [["Rotational motion, torque and angular momentum", "rotational-motion"], ["Gravitation, Kepler's laws and orbits", "gravitation-orbits"], ["Simple harmonic motion", "simple-harmonic-motion"], "Damped and driven oscillations", "Conservation laws and symmetries", "Non-inertial frames"] },
        { field: "Electricity and magnetism", concepts: [["Electric fields, potential and capacitors", "electric-fields"], ["Magnetism and electromagnetic induction", "magnetism-induction"], ["Gauss's law", "gauss-law"], "Maxwell's equations", "AC circuits and RLC resonance", "Electromagnetic waves"] },
        { field: "Thermal and statistical physics", concepts: [["Thermodynamics: heat, work and entropy", "thermodynamics"], "Kinetic theory of gases", "Heat engines and the Carnot cycle", "Entropy and the Boltzmann distribution", "Phase transitions: first look"] },
        { field: "Optics", concepts: ["Geometric optics", "Interference and diffraction", "Polarization", "Lasers and coherence", "Fourier optics: first look"] },
        { field: "Modern physics", concepts: ["The photoelectric effect and photons", "The Bohr model and atomic spectra", "de Broglie waves", "Nuclear physics and decay", "Particle physics: first look"] },
        { field: "Mathematical methods for physics", concepts: ["Vector calculus for physics", "Fourier series and transforms", "Complex numbers in physics", "Differential equations in physics", "Linear algebra for quantum mechanics"] },
      ],
    },
    {
      level: "Graduate",
      fields: [
        { field: "Quantum mechanics", concepts: [["Quantum mechanics: waves, photons and uncertainty", "quantum-mechanics"], "The Schrodinger equation", "The hydrogen atom", "Angular momentum and spin", "Perturbation theory", "Identical particles and exchange", "The density matrix"] },
        { field: "Relativity", concepts: [["Special relativity: time, length and E = mc²", "special-relativity"], "Four-vectors and Lorentz transformations", "Relativistic dynamics and collisions", "Introduction to general relativity", "Schwarzschild black holes"] },
        { field: "Advanced classical mechanics", concepts: ["Lagrangian mechanics", "Hamiltonian mechanics", "Rigid body dynamics", "Central forces and scattering", "Small oscillations and normal modes"] },
        { field: "Electrodynamics", concepts: ["Maxwell's equations in matter", "Radiation and antennas", "Relativistic electrodynamics", "Waveguides and cavities", "Dispersion and scattering"] },
        { field: "Statistical mechanics", concepts: ["The partition function", "Ensembles", "Bose-Einstein and Fermi-Dirac statistics", "Phase transitions and critical phenomena", "The Ising model"] },
        { field: "Condensed matter physics", concepts: ["Crystal structure and lattices", "Band theory of solids", "Semiconductors", "Superconductivity", "Magnetism in materials"] },
        { field: "Nuclear and particle physics", concepts: ["The Standard Model", "Nuclear structure", "Scattering theory", "Feynman diagrams", "Symmetries and conservation laws in particle physics"] },
        { field: "Astrophysics and cosmology", concepts: ["Stellar structure", "Compact objects", "The Friedmann equations", "The cosmic microwave background"] },
      ],
    },
    {
      level: "Research",
      fields: [
        { field: "Quantum field theory", concepts: ["Canonical quantization", "Path integrals", "Renormalization and the renormalization group", "Gauge theories", "Spontaneous symmetry breaking", "Anomalies"] },
        { field: "General relativity and gravitation", concepts: ["Gravitational waves", "Black hole thermodynamics", "Numerical relativity", "Cosmological perturbations", "Singularity theorems"] },
        { field: "Quantum gravity and string theory", concepts: ["String theory basics", "AdS/CFT correspondence", "Loop quantum gravity", "The black hole information paradox"] },
        { field: "Condensed matter research", concepts: ["Topological phases of matter", "The quantum Hall effect", "High-temperature superconductivity", "Strongly correlated electrons", "Many-body localization"] },
        { field: "Quantum information", concepts: ["Entanglement and Bell inequalities", "Quantum computation", "Quantum error correction", "Quantum cryptography"] },
        { field: "Atomic and optical physics", concepts: ["Laser cooling", "Bose-Einstein condensation", "Quantum optics", "Optical lattices and quantum simulation"] },
        { field: "Nonlinear dynamics and complex systems", concepts: ["Chaos and strange attractors", "Pattern formation", "Turbulence", "Network dynamics"] },
        { field: "Plasma and fusion physics", concepts: ["Magnetohydrodynamics", "Magnetic confinement fusion", "Inertial confinement fusion", "Space plasmas"] },
      ],
    },
  ],

  Chemistry: [
    {
      level: "High school",
      fields: [
        { field: "Atoms and the periodic table", concepts: [["Atomic structure and the periodic table", "atomic-structure"], "Isotopes and atomic mass", "Electron configurations", ["Periodic trends", "periodic-trends"], "Ions and ionic compounds"] },
        { field: "Bonding and molecules", concepts: [["Chemical bonding and molecular shape", "chemical-bonding"], "Lewis structures", "Polarity and intermolecular forces", "Naming compounds"] },
        { field: "Reactions and the mole", concepts: [["Stoichiometry and the mole", "stoichiometry"], ["Balancing chemical equations and types of reactions", "balancing-equations"], "Limiting reagents and percent yield", "Net ionic equations"] },
        { field: "Acids, bases and solutions", concepts: [["Acids, bases and pH", "acids-bases"], "Molarity and dilution", "Solubility rules", "Titration basics"] },
        { field: "States of matter", concepts: [["The gas laws", "gas-laws"], "Kinetic molecular theory", "Phase changes and heating curves", "Vapor pressure"] },
        { field: "Energy and nuclear chemistry (introduction)", concepts: ["Heat and calorimetry", "Endothermic and exothermic reactions", "Half-life and radioactive decay", "Fission and fusion"] },
      ],
    },
    {
      level: "Undergraduate",
      fields: [
        { field: "Equilibrium and thermodynamics", concepts: [["Chemical equilibrium and Le Chatelier's principle", "chemical-equilibrium"], ["Thermochemistry: enthalpy, Hess's law and free energy", "thermochemistry"], "Solubility equilibria and Ksp", "Buffers and titration curves", "Entropy and spontaneity"] },
        { field: "Kinetics and electrochemistry", concepts: [["Chemical kinetics: rate laws and activation energy", "chemical-kinetics"], ["Electrochemistry: redox, cells and the Nernst equation", "electrochemistry"], "Reaction mechanisms", "Catalysis", "Batteries and fuel cells"] },
        { field: "Organic chemistry", concepts: [["Organic chemistry: hydrocarbons and functional groups", "organic-chemistry"], ["Stereochemistry and chirality", "stereochemistry"], "Substitution and elimination reactions", "Carbonyl chemistry", "Aromatic chemistry", "Spectroscopy: IR, NMR and mass spectrometry"] },
        { field: "Inorganic chemistry", concepts: ["Coordination compounds", "Crystal field theory", "Periodic trends in depth", "Main-group chemistry", "Acid-base theories beyond Brønsted"] },
        { field: "Physical chemistry", concepts: ["Quantum chemistry basics", "Molecular orbital theory", "Statistical thermodynamics", "Molecular spectroscopy", "Chemical thermodynamics of solutions"] },
        { field: "Analytical and biochemistry", concepts: ["Chromatography", "Spectrophotometry and Beer's law", "Error analysis and statistics", "Amino acids and proteins", "Carbohydrates and lipids", "Nucleic acids"] },
      ],
    },
    {
      level: "Graduate",
      fields: [
        { field: "Advanced organic chemistry", concepts: ["Physical organic chemistry", "Pericyclic reactions", "Organometallic chemistry", "Retrosynthetic analysis", "Total synthesis", "Asymmetric catalysis"] },
        { field: "Advanced inorganic chemistry", concepts: ["Ligand field and molecular orbital theory", "Organometallic catalysis", "Solid-state chemistry", "Bioinorganic chemistry"] },
        { field: "Quantum and computational chemistry", concepts: ["Hartree-Fock theory", "Density functional theory", "Post-Hartree-Fock methods", "Molecular dynamics"] },
        { field: "Advanced kinetics and dynamics", concepts: ["Transition state theory", "RRKM theory", "Marcus theory of electron transfer", "Molecular beams and reaction dynamics"] },
        { field: "Spectroscopy", concepts: ["Advanced NMR", "EPR spectroscopy", "Raman spectroscopy", "Mass spectrometry techniques", "X-ray crystallography"] },
        { field: "Polymers and materials", concepts: ["Polymer chemistry", "Materials chemistry", "Surface chemistry", "Nanomaterials"] },
        { field: "Statistical mechanics for chemists", concepts: ["Partition functions in chemistry", "Liquids and solutions", "Nonequilibrium thermodynamics"] },
      ],
    },
    {
      level: "Research",
      fields: [
        { field: "Catalysis and synthesis", concepts: ["Photoredox catalysis", "C-H activation", "Enzyme engineering and directed evolution", "Flow chemistry"] },
        { field: "Chemical biology", concepts: ["Chemical probes and bioorthogonal chemistry", "Protein engineering", "Drug discovery and medicinal chemistry", "Natural product biosynthesis"] },
        { field: "Computational chemistry frontiers", concepts: ["Machine-learned potentials", "Quantum computing for chemistry", "Enhanced sampling", "Automated reaction discovery"] },
        { field: "Energy and sustainability", concepts: ["Electrochemical energy storage", "Solar fuels and artificial photosynthesis", "Carbon capture chemistry", "Green chemistry"] },
        { field: "Supramolecular and nanochemistry", concepts: ["Supramolecular chemistry", "Metal-organic frameworks", "Molecular machines", "Quantum dots"] },
        { field: "Ultrafast and single-molecule science", concepts: ["Femtochemistry", "Single-molecule spectroscopy", "Cryo-electron microscopy for chemists"] },
      ],
    },
  ],

  Biology: [
    {
      level: "High school",
      fields: [
        { field: "Cells", concepts: [["Cell biology: structure, transport and division", "cell-biology"], "Cell membranes and osmosis", "Prokaryotes and eukaryotes", ["Mitosis and the cell cycle", "mitosis-cell-cycle"], "Cell organelles"] },
        { field: "Genetics and molecular biology", concepts: [["Genetics: Mendel and inheritance", "genetics"], ["DNA, RNA and protein synthesis", "dna-protein-synthesis"], "Punnett squares and probability", "Mutations", "DNA replication"] },
        { field: "Energy in living things", concepts: [["Photosynthesis and cellular respiration", "photosynthesis-respiration"], "ATP and energy", "Fermentation", "Enzymes: first look"] },
        { field: "Evolution and diversity", concepts: [["Evolution and natural selection", "evolution"], "Evidence for evolution", "Taxonomy and classification", "Bacteria and viruses", "Plants and animals"] },
        { field: "Ecology", concepts: [["Ecology: ecosystems, energy flow and populations", "ecology"], ["Food webs and trophic levels", "food-webs"], "Biogeochemical cycles", "Population growth", "Biodiversity and conservation"] },
        { field: "Human body systems", concepts: [["The immune system: defense, antibodies and vaccines", "immune-system"], ["The nervous system: neurons and action potentials", "nervous-system"], "The circulatory system", "The digestive system", "The endocrine system", "The respiratory system"] },
      ],
    },
    {
      level: "Undergraduate",
      fields: [
        { field: "Biochemistry", concepts: [["Enzymes, kinetics and metabolism", "enzymes-metabolism"], "Protein structure and folding", "Membrane biochemistry", "Signal transduction", "Glycolysis and the citric acid cycle in depth"] },
        { field: "Molecular and cell biology", concepts: [["Gene regulation in prokaryotes and eukaryotes", "gene-regulation"], "The cell cycle and cancer", "DNA replication and repair", "Cell signaling pathways", "The cytoskeleton and cell motility"] },
        { field: "Genetics and genomics", concepts: [["Population genetics and Hardy-Weinberg", "population-genetics"], "Linkage and genetic mapping", "Genomics and bioinformatics", "Epigenetics", "Human genetics"] },
        { field: "Physiology", concepts: ["Muscle physiology", "Cardiovascular physiology", "Renal physiology", "Endocrine regulation", "Neurophysiology"] },
        { field: "Microbiology and virology", concepts: ["Bacterial genetics", "Virology", "Antibiotics and resistance", "The human microbiome"] },
        { field: "Developmental biology", concepts: ["Embryogenesis", "Stem cells", "Morphogens and pattern formation", "Regeneration"] },
        { field: "Evolution and ecology (advanced)", concepts: ["Phylogenetics", "Speciation", "Molecular evolution", "Community ecology", "Population models", "Conservation biology"] },
      ],
    },
    {
      level: "Graduate",
      fields: [
        { field: "Biotechnology and genomics", concepts: [["Biotechnology: PCR, gel electrophoresis and CRISPR", "biotechnology"], "Next-generation sequencing", "Genome editing therapeutics", "Synthetic biology"] },
        { field: "Advanced molecular and cell biology", concepts: ["Chromatin and transcription", "RNA biology and splicing", "Protein quality control", "Autophagy and cell death", "Membrane trafficking"] },
        { field: "Neuroscience", concepts: ["Synaptic plasticity", "Neural circuits", "Systems neuroscience", "Sensory transduction"] },
        { field: "Immunology", concepts: ["T cell receptors and antigen presentation", "Cytokines and signaling", "Autoimmunity", "Tumor immunology"] },
        { field: "Computational and systems biology", concepts: ["Sequence alignment", "Systems biology and network models", "Protein structure prediction", "Single-cell data analysis"] },
        { field: "Cancer biology", concepts: ["Oncogenes and tumor suppressors", "Tumor evolution", "Metastasis", "Cancer therapeutics"] },
        { field: "Evolutionary genetics", concepts: ["Coalescent theory", "Selection and drift", "Phylogenomics", "Adaptation genomics"] },
      ],
    },
    {
      level: "Research",
      fields: [
        { field: "Single-cell and spatial biology", concepts: ["Single-cell sequencing", "Spatial transcriptomics", "Lineage tracing", "Cell atlases"] },
        { field: "Gene editing and therapy", concepts: ["Base and prime editing", "Gene drives", "Gene therapy delivery", "Ethics of genome editing"] },
        { field: "Microbiome and ecology research", concepts: ["Microbiome engineering", "Host-microbe interactions", "Ecosystem modeling", "Metagenomics"] },
        { field: "Origins and evolution of life", concepts: ["The origin of life", "The RNA world", "Major evolutionary transitions", "Astrobiology"] },
        { field: "Neuroscience research", concepts: ["Connectomics", "Optogenetics", "Brain-computer interfaces", "Neural coding"] },
        { field: "Aging and quantitative biology", concepts: ["Mechanisms of aging", "Senescence and rejuvenation", "Biophysics of the cell", "Cryo-EM structural biology"] },
      ],
    },
  ],

  "Computer Science": [
    {
      level: "High school",
      fields: [
        { field: "How computers work", concepts: [["Binary and number systems", "number-systems"], ["Boolean logic and logic gates", "boolean-logic"], ["Hardware: CPU, memory and storage", "computer-hardware-cpu-memory-storage"], ["Operating systems: what they do", "operating-systems-processes-memory-files"], ["Data representation: text, images and sound", "data-representation-text-images-sound"]] },
        { field: "Programming basics", concepts: [["Variables and data types", "variables-and-data-types-python"], ["Conditionals and loops", "conditionals-and-loops-python"], ["Functions", "functions-parameters-return-scope-python"], ["Lists and dictionaries", "lists-and-dictionaries-python"], ["Debugging", "debugging-errors-testing-python"]] },
        { field: "Computational thinking", concepts: [["Algorithms and flowcharts", "algorithms-and-flowcharts-computational-thinking"], ["Decomposition and patterns", "decomposition-pattern-recognition-abstraction"], ["Pseudocode", "pseudocode-writing-and-reading-algorithms"], ["Searching and simple sorting", "searching-and-simple-sorting-algorithms"]] },
        { field: "The internet and the web", concepts: [["How the internet works", "how-the-internet-works-ip-dns-packets"], ["HTML and CSS basics", "html-and-css-basics-web-pages"], ["Cybersecurity basics", "cybersecurity-basics-passwords-phishing-encryption"], ["Digital privacy", "digital-privacy-footprint-tracking-data"]] },
      ],
    },
    {
      level: "Undergraduate",
      fields: [
        { field: "Algorithms", concepts: [["Big-O notation and algorithm efficiency", "big-o"], ["Recursion and sorting algorithms", "sorting-recursion"], ["Graph algorithms: BFS and DFS", "graph-search-bfs-dfs"], ["Dynamic programming", "dynamic-programming"], ["Greedy algorithms", "greedy-algorithms-exchange-argument"], ["Divide and conquer", "divide-and-conquer-recurrences-master-theorem"]] },
        { field: "Data structures", concepts: [["Data structures: stacks, queues, hash tables and trees", "data-structures"], ["Balanced search trees", "balanced-search-trees-avl-red-black-b-trees"], ["Heaps and priority queues", "heaps-and-priority-queues"], ["Graph representations", "graph-representations-adjacency-matrix-list"], ["Tries and string structures", "tries-and-suffix-arrays-string-structures"]] },
        { field: "Computer systems", concepts: [["Computer architecture and the memory hierarchy", "computer-architecture-pipelines-caches-memory-hierarchy"], ["Operating systems: processes and scheduling", "processes-and-cpu-scheduling-algorithms"], ["Virtual memory", "virtual-memory-paging-tlb-page-replacement"], ["Concurrency and locks", "concurrency-threads-locks-deadlock"], ["File systems", "file-systems-inodes-journaling-raid"], ["Assembly and machine code", "assembly-machine-code-risc-v-instruction-encoding"]] },
        { field: "Networks and the web", concepts: [["Computer networks: TCP/IP, DNS and the web", "computer-networks"], ["HTTP and web APIs", "http-and-web-apis-rest-json"], ["Network security", "network-security-cryptography-tls-attacks"], ["Wireless networking", "wireless-networking-wifi-cellular-shannon"]] },
        { field: "Databases", concepts: [["Databases and SQL", "databases-sql"], ["Normalization", "database-normalization-functional-dependencies"], ["Transactions and ACID", "transactions-acid-isolation-concurrency-control"], ["Indexes and query plans", "database-indexes-query-plans-joins"], ["NoSQL databases", "nosql-databases-cap-theorem-consistency-sharding"]] },
        { field: "Theory of computation", concepts: [["Finite automata", "finite-automata"], ["Regular expressions", "regular-expressions-thompson-construction-matching"], ["Context-free grammars", "context-free-grammars-parsing-cyk-pushdown"], ["Turing machines", "turing-machines-church-turing-thesis-universal"], ["Decidability and the halting problem", "decidability-halting-problem-reductions-rice"]] },
        { field: "Software engineering and languages", concepts: [["Version control", "version-control-git-commits-branches-merging"], ["Testing and debugging", "software-testing-coverage-debugging-tdd"], ["Design patterns", "design-patterns-observer-strategy-decorator-solid"], ["Programming paradigms", "programming-paradigms-imperative-functional-logic"], ["Compilers: an introduction", "compilers-lexing-parsing-optimization-code-generation"], ["Type systems", "type-systems-inference-polymorphism-soundness"]] },
        { field: "Machine learning (introduction)", concepts: [["Supervised learning basics", "supervised-learning-basics-loss-knn-perceptron"], ["Linear and logistic regression for prediction", "linear-and-logistic-regression-gradient-descent-training"], ["Decision trees", "decision-trees-entropy-information-gain-random-forests"], ["Overfitting and validation", "overfitting-validation-learning-curves-hyperparameters"]] },
      ],
    },
    {
      level: "Graduate",
      fields: [
        { field: "Advanced algorithms", concepts: [["Amortized analysis", "amortized-analysis-aggregate-accounting-potential"], ["Randomized algorithms", "randomized-algorithms-las-vegas-monte-carlo-freivalds-karger"], ["Approximation algorithms", "approximation-algorithms-vertex-cover-set-cover-scheduling-tsp"], ["Network flow", "network-flow-max-flow-min-cut-matching"], ["Linear programming and duality", "linear-programming-simplex-duality-complementary-slackness"]] },
        { field: "Complexity theory", concepts: [["P versus NP", "p-versus-np-verifiers-certificates-cook-levin"], ["NP-completeness and reductions", "np-completeness-polynomial-reductions-3sat-clique-vertex-cover"], ["Space complexity", "space-complexity-pspace-savitch-nl-tqbf"], ["Hardness of approximation", "hardness-of-approximation-pcp-theorem-gap-reductions"], ["Interactive proofs", "interactive-proofs-ip-pspace-sumcheck-graph-non-isomorphism"]] },
        { field: "Machine learning", concepts: [["Neural networks and backpropagation", "neural-networks-backpropagation-chain-rule-initialization"], ["Generalization and VC theory", "generalization-pac-learning-sample-complexity-no-free-lunch"], ["Reinforcement learning", "reinforcement-learning-mdp-bellman-q-learning-policy-gradient"], ["Probabilistic graphical models", "probabilistic-graphical-models-bayesian-networks-d-separation-inference"], ["Optimization for machine learning", "optimization-for-machine-learning-sgd-momentum-adam-conditioning"], ["Transformers and attention", "transformers-self-attention-multi-head-positional-encoding-scaling"]] },
        { field: "Distributed systems", concepts: [["Consensus: Paxos and Raft", "consensus-paxos-raft-flp-quorums-replicated-log"], ["The CAP theorem", "cap-theorem-linearizability-pacelc-partition-tradeoffs"], ["Replication and consistency", "replication-consistency-models-vector-clocks-crdts"], ["MapReduce and large-scale data", "mapreduce-large-scale-data-processing-shuffle-fault-tolerance"]] },
        { field: "Cryptography", concepts: [["Symmetric encryption", "symmetric-encryption-block-ciphers-modes-ind-cpa"], ["Public-key cryptography: RSA and elliptic curves", "public-key-cryptography-rsa-diffie-hellman-elliptic-curves"], ["Hash functions and signatures", "cryptographic-hash-functions-macs-merkle-trees-digital-signatures"], ["Zero-knowledge proofs", "zero-knowledge-proofs-schnorr-simulation-fiat-shamir-snarks"]] },
        { field: "Programming language theory", concepts: [["Lambda calculus", "untyped-lambda-calculus-reduction-confluence-fixed-points"], ["Type theory", "type-theory-curry-howard-system-f-dependent-types"], ["Formal semantics", "formal-semantics-operational-denotational-fixed-points-imp"], ["Program verification", "program-verification-hoare-logic-invariants-model-checking-abstract-interpretation"]] },
        { field: "Databases and information (advanced)", concepts: [["Query optimization", "query-optimization-join-ordering-cardinality-estimation-worst-case-optimal"], ["Distributed databases", "distributed-databases-partitioning-distributed-queries-atomic-commit"], ["Information retrieval", "information-retrieval-inverted-index-tf-idf-bm25-pagerank-evaluation"], ["Data mining", "data-mining-frequent-itemsets-clustering-minhash-lsh"]] },
      ],
    },
    {
      level: "Research",
      fields: [
        { field: "Quantum and theoretical computer science", concepts: [["Quantum algorithms", "quantum-algorithms-grover-shor-period-finding-bqp"], ["Fine-grained complexity", "fine-grained-complexity-seth-3sum-apsp-orthogonal-vectors"], ["Property testing", "property-testing-sublinear-algorithms-linearity-sortedness-graphs"], ["Pseudorandomness", "pseudorandomness-prgs-derandomization-expanders-extractors"]] },
        { field: "Artificial intelligence research", concepts: [["Large language models", "large-language-models-pretraining-scaling-laws-decoding-rlhf"], ["AI alignment and safety", "ai-alignment-safety-reward-hacking-oversight-robustness"], ["Interpretability", "interpretability-attribution-circuits-superposition-sparse-autoencoders"], ["Diffusion models", "diffusion-models-ddpm-score-matching-guidance-flow-matching"], ["Reasoning and planning in AI", "reasoning-and-planning-in-ai-search-mcts-chain-of-thought-test-time-compute"]] },
        { field: "Learning theory and privacy", concepts: [["Statistical learning theory", "modern-generalization-theory-pac-bayes-stability-implicit-bias-double-descent"], ["Differential privacy", "differential-privacy-in-practice-dp-sgd-accounting-reconstruction-attacks"], ["Online learning", "online-learning-regret-hedge-online-gradient-descent-bandits"], ["Fairness in machine learning", "fairness-in-machine-learning-definitions-impossibility-mitigation"]] },
        { field: "Systems and verification research", concepts: [["Formal verification of systems", "formal-verification-of-systems-refinement-tla-verified-kernels-compilers"], ["Systems for machine learning", "systems-for-machine-learning-parallelism-memory-roofline-inference"], ["Secure hardware", "secure-hardware-enclaves-attestation-side-channels-rowhammer"], ["Serverless and cloud computing", "serverless-and-cloud-computing-multiplexing-cold-starts-autoscaling-tail-latency"]] },
        { field: "Algorithmic game theory and mechanism design", concepts: [["Price of anarchy", "price-of-anarchy-selfish-routing-braess-smoothness-potential-games"], ["Auction and mechanism design", "auction-and-mechanism-design-vickrey-vcg-myerson-revenue-sponsored-search"], ["Computational social choice", "computational-social-choice-voting-rules-arrow-manipulation-complexity"]] },
      ],
    },
  ],

  "Economics and Finance": [
    {
      level: "High school",
      fields: [
        { field: "Microeconomics", concepts: [["Supply, demand and elasticity", "supply-demand"], ["Opportunity cost, comparative advantage and marginal analysis", "opportunity-cost"], "Market structures", "Costs of production", "Labor markets and wages"] },
        { field: "Macroeconomics", concepts: [["Macroeconomics: GDP, inflation and unemployment", "macroeconomics"], "Fiscal policy", "Monetary policy and the Federal Reserve", "International trade and exchange rates"] },
        { field: "Personal finance", concepts: ["Budgeting and saving", "Credit, debt and interest", "Investing basics", "Taxes", "Insurance and risk"] },
      ],
    },
    {
      level: "Undergraduate",
      fields: [
        { field: "Microeconomic theory", concepts: [["Consumer choice and utility", "consumer-choice"], "Production and costs", "Perfect competition and monopoly", "Oligopoly", "Externalities and market failure", "Welfare economics"] },
        { field: "Macroeconomic theory", concepts: ["Aggregate demand and supply", "The IS-LM model", "Economic growth and the Solow model", "The Phillips curve", "Business cycles"] },
        { field: "Finance", concepts: [["Compound interest and the time value of money", "time-value-of-money"], ["Bonds and yields", "bonds-yields"], "Stocks and valuation", "Portfolio theory and CAPM", "Options basics", "Risk and return"] },
        { field: "Game theory and strategy", concepts: [["Game theory: strategy and Nash equilibrium", "game-theory"], "Auctions", "Bargaining", "Repeated games: first look"] },
        { field: "Econometrics", concepts: ["Regression in economics", "Instrumental variables", "Panel data", "Time series basics"] },
        { field: "Applied fields", concepts: ["International trade theory", "Exchange rates", "Public economics and taxation", "Labor economics", "Industrial organization"] },
      ],
    },
    {
      level: "Graduate",
      fields: [
        { field: "Microeconomic theory (graduate)", concepts: ["General equilibrium", "Contract theory", "Mechanism design", "Information economics", "Social choice"] },
        { field: "Macroeconomic theory (graduate)", concepts: ["Dynamic programming in macroeconomics", "DSGE models", "Search and matching", "Monetary policy theory"] },
        { field: "Financial economics", concepts: ["Asset pricing", "The Black-Scholes model", "Stochastic calculus for finance", "Fixed income", "Corporate finance"] },
        { field: "Econometrics (graduate)", concepts: ["GMM", "Maximum likelihood in econometrics", "Causal inference: RDD and difference-in-differences", "Bayesian econometrics"] },
        { field: "Game theory (advanced)", concepts: ["Repeated games and folk theorems", "Bayesian games", "Evolutionary game theory", "Cooperative game theory"] },
      ],
    },
    {
      level: "Research",
      fields: [
        { field: "Behavioral and experimental economics", concepts: ["Prospect theory", "Nudges and choice architecture", "Experimental methods", "Behavioral finance"] },
        { field: "Market design and mechanism research", concepts: ["Matching markets", "Auction design in practice", "Algorithmic game theory"] },
        { field: "Development and applied research", concepts: ["Randomized controlled trials", "Climate economics", "Economics of inequality", "Health economics"] },
        { field: "Data and finance research", concepts: ["Machine learning in economics", "Macro-finance", "Network economics", "High-frequency finance"] },
      ],
    },
  ],

  "Earth and Space Science": [
    {
      level: "High school",
      fields: [
        { field: "Solid Earth", concepts: [["Plate tectonics, earthquakes and Earth's interior", "plate-tectonics"], ["The rock cycle, fossils and geologic time", "rock-cycle-geologic-time"], ["Volcanoes", "volcanoes"], "Minerals and rocks", "Weathering and erosion"] },
        { field: "Atmosphere, oceans and climate", concepts: [["Weather, climate and the greenhouse effect", "weather-climate"], "Ocean currents", "Tides", "The water cycle", "Atmospheric layers"] },
        { field: "Astronomy", concepts: [["The solar system, seasons and the Moon", "solar-system"], "The life cycle of stars", "Galaxies", "Telescopes and light"] },
        { field: "Earth systems and resources", concepts: ["Biogeochemical cycles", "Soil", "Energy resources", "Natural hazards"] },
      ],
    },
    {
      level: "Undergraduate",
      fields: [
        { field: "Astronomy and astrophysics", concepts: [["Stars, galaxies and the expanding universe", "stars-cosmology"], "Stellar evolution", "Galaxies and their structure", "Exoplanets", "The cosmic distance ladder"] },
        { field: "Geology", concepts: ["Mineralogy", "Igneous and metamorphic petrology", "Structural geology", "Sedimentology and stratigraphy", "Geochronology", "Paleontology"] },
        { field: "Atmospheric and ocean science", concepts: ["Atmospheric dynamics", "Atmospheric thermodynamics", "Radiation balance and climate", "Physical oceanography", "El Nino and ocean-atmosphere interaction"] },
        { field: "Geophysics and hydrology", concepts: ["Seismology", "Gravity and magnetic fields of the Earth", "Heat flow", "Groundwater and hydrology"] },
        { field: "Planetary science", concepts: ["The terrestrial planets", "The giant planets", "Moons, asteroids and comets", "Planetary atmospheres"] },
      ],
    },
    {
      level: "Graduate",
      fields: [
        { field: "Geodynamics", concepts: ["Mantle convection", "Rheology of the lithosphere", "Lithospheric flexure", "Plate driving forces"] },
        { field: "Climate science", concepts: ["Paleoclimate", "The carbon cycle", "Climate sensitivity", "Ice sheets and sea level", "Climate modeling"] },
        { field: "Astrophysics", concepts: ["Stellar structure", "Accretion disks", "Galaxy formation", "The cosmic microwave background"] },
        { field: "Geochemistry", concepts: ["Isotope geochemistry", "Trace elements", "Magma evolution", "Cosmochemistry"] },
        { field: "Planetary science (graduate)", concepts: ["Planet formation", "Planetary interiors", "Astrobiology"] },
      ],
    },
    {
      level: "Research",
      fields: [
        { field: "Cosmology and gravitational astrophysics", concepts: ["Dark matter", "Dark energy", "Gravitational-wave astronomy", "Black holes and the first stars"] },
        { field: "Planets and life", concepts: ["Exoplanet atmospheres", "Mars and ocean worlds", "Early Earth and the origin of life", "Biosignatures"] },
        { field: "Earth system research", concepts: ["Earth system modeling", "Tipping points", "Machine learning in the geosciences", "Geoengineering"] },
      ],
    },
  ],

  Psychology: [
    {
      level: "High school",
      fields: [
        { field: "Learning and memory", concepts: [["Learning: classical and operant conditioning", "learning-conditioning"], ["Memory and forgetting", "memory"], ["Observational learning", "observational-learning"], ["Study strategies that work", "study-strategies"]] },
        { field: "Social psychology", concepts: [["Social psychology: conformity, obedience and bias", "social-psychology"], ["Attitudes and persuasion", "attitudes-persuasion"], ["Group behavior", "group-behavior-social-loafing"], ["Prejudice and discrimination", "prejudice-discrimination-contact"]] },
        { field: "Development", concepts: [["Piaget's stages", "piaget-stages"], ["Attachment", "attachment"], ["Adolescence", "adolescence-development"], ["Aging", "aging-development"]] },
        { field: "Biological psychology", concepts: [["Brain structures and functions", "brain-structures"], ["Neurotransmitters", "neurotransmitters"], ["Sleep and dreams", "sleep-dreams"], ["Sensation and perception", "sensation-perception"]] },
        { field: "Mental health", concepts: [["Anxiety and depression", "anxiety-depression"], ["Approaches to therapy", "therapy-approaches"], ["Stress and coping", "stress-coping"]] },
        { field: "Research methods", concepts: [["Experiments and correlation", "correlation-experiments"], ["Research ethics", "research-ethics-psychology"], ["Reading psychology claims critically", "evaluating-psychology-claims"]] },
      ],
    },
    {
      level: "Undergraduate",
      fields: [
        { field: "Cognitive psychology", concepts: [["Attention", "attention-selection"], ["Perception", "perception-gestalt-signal-detection"], ["Language and thought", "language-thought-acquisition"], ["Decision making and heuristics", "judgment-decision-prospect-theory"], ["Problem solving", "problem-solving-insight-expertise"]] },
        { field: "Developmental psychology", concepts: [["Cognitive development", "cognitive-development-theory-of-mind"], ["Language acquisition", "language-acquisition-milestones-input"], ["Moral development", "moral-development-reasoning-intuition"], ["Lifespan development", "lifespan-development-perspective"]] },
        { field: "Social psychology (advanced)", concepts: [["Attribution theory", "attribution-theory-biases"], ["Interpersonal attraction", "attraction-relationships"], ["Prosocial behavior and helping", "helping-prosocial-behavior"], ["Aggression", "aggression-theories-evidence"], ["Group dynamics and leadership", "group-dynamics-leadership-styles"]] },
        { field: "Personality and individual differences", concepts: [["The Big Five", "big-five-personality-traits"], ["Psychodynamic theories", "psychodynamic-theories-evidence"], ["Trait versus situation", "trait-versus-situation-debate"], ["Intelligence and testing", "intelligence-testing-iq"]] },
        { field: "Abnormal and clinical psychology", concepts: [["Diagnosing disorders", "diagnosing-disorders-reliability-validity"], ["Mood disorders", "mood-disorders-depression-bipolar"], ["Schizophrenia", "schizophrenia-symptoms-causes-course"], ["Evidence for treatments", "evidence-for-treatments-trials-effect-sizes"]] },
        { field: "Research methods and statistics", concepts: [["Experimental design", "experimental-design-factorial-counterbalancing"], ["Statistics for psychology", "statistics-psychology-significance-power"], ["Survey methods", "survey-methods-sampling-measurement"], ["Threats to validity", "threats-to-validity-internal-external-construct"]] },
        { field: "Behavioral neuroscience", concepts: [["Neurons and synapses in behavior", "neural-signaling-plasticity-behavior"], ["The limbic system and emotion", "emotion-brain-fear-reward-theories"], ["Brain imaging methods", "brain-imaging-methods-resolution-inference"], ["Psychopharmacology", "psychopharmacology-drug-action-addiction"]] },
      ],
    },
    {
      level: "Graduate",
      fields: [
        { field: "Cognitive neuroscience", concepts: [["fMRI and EEG methods", "fmri-eeg-analysis-modeling-decoding"], ["Working memory models", "working-memory-models-capacity"], ["Neural basis of memory", "neural-basis-of-memory-systems"], ["Attention networks", "attention-networks-biased-competition"]] },
        { field: "Psychometrics", concepts: [["Reliability and validity", "psychometric-reliability-validity-theory"], ["Factor analysis", "factor-analysis-measurement-models"], ["Item response theory", "item-response-theory-models-adaptive-testing"], ["Test fairness", "test-fairness-bias-dif-invariance"]] },
        { field: "Clinical science", concepts: [["Evidence-based therapies", "evidence-based-therapies-protocols-mechanisms"], ["Models of psychopathology", "models-of-psychopathology-frameworks"], ["Clinical trials in psychology", "clinical-trials-psychology-design-bias"]] },
        { field: "Methods and statistics (graduate)", concepts: [["Mixed-effects models", "mixed-effects-models-clustering-shrinkage"], ["Meta-analysis", "meta-analysis-heterogeneity-publication-bias"], ["Bayesian methods in psychology", "bayesian-methods-psychology-bayes-factors"], ["Structural equation modeling", "structural-equation-modeling-latent-variables"]] },
        { field: "Social and cultural psychology", concepts: [["Social cognition", "social-cognition-dual-process-models"], ["Cultural psychology", "cultural-psychology-self-cognition-values"], ["Intergroup relations", "intergroup-relations-identity-conflict-contact"]] },
      ],
    },
    {
      level: "Research",
      fields: [
        { field: "Replication and open science", concepts: [["The replication crisis", "replication-crisis-evidence-interpretation"], ["Preregistration", "preregistration-registered-reports-open-science-practice"], ["Questionable research practices", "questionable-research-practices-detection-remedies"]] },
        { field: "Computational and neural approaches", concepts: [["Computational psychiatry", "computational-psychiatry-models-inference"], ["Decision neuroscience", "decision-neuroscience-value-choice"], ["Social neuroscience", "social-neuroscience-brain-social-behavior"], ["Machine learning in psychology", "machine-learning-psychology-prediction-interpretation"]] },
        { field: "Frontier questions", concepts: [["The science of consciousness", "science-of-consciousness-theories-evidence"], ["Behavioral genetics", "behavioral-genetics-heritability-polygenic-environment"], ["Psychedelic research", "psychedelic-research-mechanisms-trials-risks"]] },
      ],
    },
  ],

  "History and Social Studies": [
    {
      level: "High school",
      fields: [
        { field: "United States history", concepts: [["The American Revolution and the Constitution", "american-founding"], "The early republic", ["Slavery, the Civil War and Reconstruction", "civil-war-reconstruction"], "The Progressive Era", ["The Great Depression and the New Deal", "great-depression-new-deal"], "The civil rights movement"] },
        { field: "Civics and government", concepts: [["How the US government works", "us-government"], "The Bill of Rights", "Elections and political parties", "Federalism", "State and local government"] },
        { field: "World history", concepts: [["The Industrial Revolution", "industrial-revolution"], ["World War I and World War II", "world-wars"], "Ancient civilizations", "The medieval world", "The age of exploration", "The Cold War"] },
        { field: "Historical thinking", concepts: ["Primary and secondary sources", "Cause and effect in history", "Building an argument from evidence", "Maps and timelines"] },
      ],
    },
    {
      level: "Undergraduate",
      fields: [
        { field: "Modern Europe", concepts: ["The French Revolution", "Nationalism and unification", "Imperialism", "The interwar period", "Europe after 1945"] },
        { field: "United States history (advanced)", concepts: ["Antebellum America", "The Gilded Age", "Postwar America", "The 1960s and after"] },
        { field: "Global and comparative history", concepts: ["Colonialism and decolonization", "The history of capitalism", "Empires in Asia", "Africa since 1800", "Latin America"] },
        { field: "Political and economic history", concepts: ["Enlightenment political thought", "Revolutions compared", "Economic history and industrialization", "Labor history"] },
        { field: "Methods", concepts: ["Historiography: how historians disagree", "Working with archives", "Oral history"] },
      ],
    },
    {
      level: "Graduate",
      fields: [
        { field: "Historiography and theory", concepts: ["The Annales school", "Social history", "Cultural history", "Postcolonial history", "Microhistory"] },
        { field: "Research methods", concepts: ["Archival research", "Quantitative methods in history", "Digital history", "Comparative history"] },
        { field: "Fields of specialization", concepts: ["Early modern global history", "History of the Atlantic world", "Twentieth-century political history"] },
      ],
    },
    {
      level: "Research",
      fields: [
        { field: "Frontier subfields", concepts: ["History of science and technology", "Environmental history", "Global economic history", "Memory studies", "Public history"] },
        { field: "Data-driven history", concepts: ["Computational text analysis", "Geographic information systems in history", "Network analysis of historical data"] },
      ],
    },
  ],

  "Writing and Language": [
    {
      level: "High school",
      fields: [
        { field: "Grammar and mechanics", concepts: [["Grammar and punctuation", "grammar-punctuation"], "Sentence structure", "Subject-verb agreement", "Commas and semicolons", "Common usage errors"] },
        { field: "Writing essays", concepts: [["Essay writing: thesis, structure and revision", "essay-writing"], "Paragraph structure", "Introductions and conclusions", "Editing and proofreading"] },
        { field: "Argument and rhetoric", concepts: [["Rhetoric, argument and logical fallacies", "rhetoric-argument"], "Ethos, pathos and logos", "Evaluating sources", "Counterarguments"] },
        { field: "Literature", concepts: [["Literary devices, plot and point of view", "literary-devices"], "Theme and symbolism", "Poetry forms", "Reading drama"] },
        { field: "Style and research writing", concepts: ["Clarity and concision", "Word roots and vocabulary", ["Citations and plagiarism", "citing-sources"], "Narrative craft"] },
      ],
    },
    {
      level: "Undergraduate",
      fields: [
        { field: "Composition", concepts: ["Academic argument", "Revision strategies", "Writing a research paper", "Technical and professional writing", "Writing in the disciplines"] },
        { field: "Linguistics", concepts: ["Phonetics and phonology", "Morphology", "Syntax", "Semantics", "Pragmatics", "Language change"] },
        { field: "Literary analysis", concepts: ["Close reading", "Genre and form", "Narratology", "Introduction to critical theory"] },
        { field: "Rhetorical and creative writing", concepts: ["Classical rhetoric", "Persuasion in modern media", "Creative nonfiction", "Fiction workshop"] },
      ],
    },
    {
      level: "Graduate",
      fields: [
        { field: "Theoretical linguistics", concepts: ["Generative grammar", "Formal semantics", "Optimality theory", "Sociolinguistics"] },
        { field: "Literary theory", concepts: ["Structuralism", "Post-structuralism", "Reader-response theory", "Postcolonial theory"] },
        { field: "Writing studies and computational linguistics", concepts: ["Composition research methods", "Corpus linguistics", "Parsing", "Language models and linguistics"] },
      ],
    },
    {
      level: "Research",
      fields: [
        { field: "Language and mind", concepts: ["Psycholinguistics", "Neurolinguistics", "Language acquisition research", "The evolution of language"] },
        { field: "Language and society", concepts: ["Endangered languages and documentation", "Translation studies", "Digital humanities"] },
      ],
    },
  ],

  Statistics: [
    {
      level: "High school",
      fields: [
        { field: "Describing data", concepts: [["Descriptive statistics and the normal distribution", "descriptive-statistics"], ["Graphs and distributions", "graphs-and-distributions"], ["Percentiles and boxplots", "percentiles-and-boxplots"], ["Standard deviation and z-scores", "standard-deviation-and-z-scores"]] },
        { field: "Probability", concepts: [["Probability basics", "probability"], ["Counting: permutations and combinations", "combinatorics"], ["Conditional probability", "conditional-probability"], ["Expected value", "expected-value-fair-games"]] },
        { field: "Sampling and study design", concepts: [["Sampling methods", "sampling-design"], ["Bias in surveys", "bias-in-surveys"], ["Experiments versus observational studies", "experiments-versus-observational-studies"], ["Confounding", "confounding-and-simpsons-paradox"]] },
        { field: "Association", concepts: [["Scatterplots and correlation", "scatterplots-and-correlation"], ["Least-squares lines", "least-squares-lines"], ["Correlation versus causation", "correlation-versus-causation"]] },
      ],
    },
    {
      level: "Undergraduate",
      fields: [
        { field: "Probability distributions", concepts: [["Binomial and Poisson distributions", "binomial-poisson"], ["The normal and exponential distributions", "normal-and-exponential-distributions"], ["Joint distributions and covariance", "joint-distributions-and-covariance"], ["The central limit theorem", "central-limit-theorem"], ["Moment generating functions", "moment-generating-functions"]] },
        { field: "Statistical inference", concepts: [["Hypothesis testing and confidence intervals", "hypothesis-testing"], ["t-tests", "t-tests"], ["Chi-square tests", "chi-square-tests-goodness-of-fit-independence"], ["ANOVA", "one-way-anova-f-test"], ["Nonparametric tests", "nonparametric-rank-tests"], ["p-values and their misuse", "p-values-meaning-and-misuse"]] },
        { field: "Regression", concepts: [["Linear regression and least squares", "linear-regression"], ["Multiple regression and diagnostics", "multiple-regression-and-diagnostics"], ["Logistic regression", "logistic-regression-odds-and-likelihood"], ["Model selection", "model-selection-aic-bic-cross-validation"]] },
        { field: "Estimation", concepts: [["Maximum likelihood estimation", "maximum-likelihood"], ["Method of moments", "method-of-moments-estimation"], ["Bias, variance and mean squared error", "bias-variance-and-mean-squared-error-of-estimators"]] },
        { field: "Design and computing", concepts: [["Experimental design", "experimental-design-randomization-blocking-factorial"], ["Time series: first look", "time-series-trend-seasonality-autocorrelation"], ["Simulation and the bootstrap", "simulation-monte-carlo-and-bootstrap"], ["Statistical computing", "statistical-computing-numerical-stability"]] },
      ],
    },
    {
      level: "Graduate",
      fields: [
        { field: "Theory of estimation", concepts: [["Fisher information and the Cramer-Rao bound", "cramer-rao"], ["Sufficiency and the Rao-Blackwell theorem", "sufficiency-rao-blackwell-lehmann-scheffe"], ["Exponential families", "exponential-families-natural-parameter-log-partition"], ["Asymptotic theory", "asymptotic-theory-mle-delta-method"], ["Minimax estimation", "minimax-estimation-risk-and-admissibility"]] },
        { field: "Theory of testing", concepts: [["The Neyman-Pearson lemma", "neyman-pearson-lemma-most-powerful-tests"], ["Likelihood ratio tests", "likelihood-ratio-tests-and-wilks-theorem"], ["Multiple testing and false discovery rate", "multiple-testing-fwer-fdr-benjamini-hochberg"], ["Permutation tests", "permutation-tests-exchangeability"]] },
        { field: "Bayesian statistics", concepts: [["Bayesian inference: priors, likelihoods and posteriors", "bayesian-inference"], ["Markov chain Monte Carlo", "markov-chain-monte-carlo-metropolis-gibbs"], ["Hierarchical models", "hierarchical-models-partial-pooling-shrinkage"], ["Bayesian model comparison", "bayesian-model-comparison-bayes-factors"]] },
        { field: "Models and multivariate methods", concepts: [["Generalized linear models", "generalized-linear-models-link-functions-deviance"], ["Principal component analysis", "principal-component-analysis-eigendecomposition"], ["Factor analysis", "factor-analysis-common-factors-rotation"], ["Discriminant analysis", "discriminant-analysis-lda-qda-fisher"], ["Time series and stochastic processes", "time-series-stationarity-arma-spectral-density"]] },
        { field: "Causal inference and learning", concepts: [["Potential outcomes and causal inference", "potential-outcomes-causal-inference-randomization"], ["Regularization", "regularization-ridge-lasso-bias-variance"], ["Cross-validation and the bootstrap", "cross-validation-and-bootstrap-resampling"]] },
      ],
    },
    {
      level: "Research",
      fields: [
        { field: "Modern theory", concepts: [["High-dimensional statistics", "high-dimensional-statistics-sparsity-concentration"], ["Statistical learning theory", "statistical-learning-theory-vc-dimension-rademacher"], ["Selective inference", "selective-inference-post-selection-winners-curse"], ["Conformal prediction", "conformal-prediction-distribution-free-intervals"]] },
        { field: "Flexible and structured models", concepts: [["Nonparametric Bayes", "nonparametric-bayes-dirichlet-process-chinese-restaurant"], ["Causal discovery", "causal-discovery-dags-d-separation-pc-algorithm"], ["Spatial statistics", "spatial-statistics-variograms-kriging-gaussian-processes"], ["Network statistics", "network-statistics-random-graphs-erdos-renyi-sbm"]] },
        { field: "Privacy and robustness", concepts: [["Differential privacy", "differential-privacy-laplace-mechanism-composition"], ["Robust statistics", "robust-statistics-breakdown-point-influence-function-m-estimators"], ["Distribution shift", "distribution-shift-covariate-shift-importance-weighting"]] },
      ],
    },
  ],
});
