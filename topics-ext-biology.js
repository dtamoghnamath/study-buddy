// Built-in topics: ecology, immune system, nervous system, biotechnology, enzymes.
(() => {
  const { chart, text, line, arrow, circle, rect, poly, path, ellipse } = FG;
  const PI = Math.PI;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "ecology",
      subject: "Biology",
      stage: "High school",
      title: "Ecology: Ecosystems, Energy Flow and Populations",
      keywords: ["ecology", "ecosystem", "ecosystems", "food chain", "food web", "trophic levels", "energy pyramid", "carrying capacity", "population growth", "biodiversity", "keystone species", "nutrient cycles", "symbiosis", "predator prey", "ecological succession"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Ecology** studies how organisms interact with each other and their environment. An **ecosystem** is a community of living things together with the nonliving environment around them.",
        "Energy flows one way through an ecosystem: from the Sun to **producers** (plants, algae), then to **consumers** (herbivores, carnivores), and to **decomposers**, with heat lost at each step. Matter, in contrast, is recycled.",
        "A **food chain** shows who eats whom, and a **food web** combines many chains.",
      ],
      key: [
        "**Trophic levels:** producers, primary consumers, secondary consumers, and so on. Only about **$10\\%$** of the energy at one level reaches the next (the $10\\%$ rule).",
        "**Population growth:** with unlimited resources growth is exponential, $\\frac{dN}{dt}=rN$. With limits it is **logistic**, leveling off at the **carrying capacity** $K$.",
        "**Interactions:** competition ($-/-$), predation and parasitism ($+/-$), mutualism ($+/+$), and commensalism ($+/0$).",
        "**Nutrient cycles:** carbon, nitrogen, and water cycle between living things and the environment.",
        "**Succession:** communities change over time, from pioneer species on bare ground toward a stable climax community.",
      ],
      theory: [
        "**Competitive exclusion.** Two species competing for exactly the same limiting resource cannot coexist indefinitely: one wins out or they divide the niche.",
        "**Keystone species** have an effect on their ecosystem far larger than their abundance. Sea otters keep urchins in check, which protects kelp forests.",
        "**Predator-prey cycles.** The Lotka-Volterra model produces oscillations: prey rise, predators rise, prey fall, predators fall.",
        "**Biodiversity** adds stability: diverse ecosystems tend to recover better from disturbance.",
      ],
      proofs: [
        "**The $10\\%$ rule.** If producers capture $10{,}000\\ \\text{kJ}$, primary consumers get about $1000$, secondary consumers $100$, and tertiary consumers $10$. Most energy is lost as heat in respiration at each step.",
        "**Why food chains are short.** After $4$ or $5$ levels so little energy remains ($10{,}000\\to10{,}000\\cdot10^{-4}=1\\ \\text{kJ}$) that another level could not support a population.",
        "**Exponential growth.** If $\\frac{dN}{dt}=rN$ then $N(t)=N_0e^{rt}$. A population with $r=0.5$ per year grows by a factor of $e^{0.5\\cdot4}\\approx7.4$ in four years.",
        "**Logistic growth is fastest at $K/2$.** With $\\frac{dN}{dt}=rN\\left(1-\\frac NK\\right)$, the product $N(K-N)$ is largest at $N=\\frac K2$.",
        "**Evidence for keystone effects.** When sea otters were removed from a coastline, urchins multiplied and the kelp forest collapsed. When otters returned, the forest recovered.",
        "**Why mutualism is stable.** In lichens and coral, each partner supplies something the other lacks, such as shelter in exchange for food, so both gain fitness.",
      ],
      example: [
        "Grass $\\to$ grasshopper $\\to$ frog $\\to$ snake $\\to$ hawk is a food chain with five trophic levels.",
        "A population with $N_0=100$, $r=0.5$ per year grows to about $100e^{2}\\approx739$ after $4$ years (if unlimited).",
        "If $K=1000$, the population grows fastest at $N=500$ and stops growing at $N=1000$.",
      ],
      mistakes: [
        "Saying energy is recycled. It flows through and is lost as heat. Only matter is recycled.",
        "Confusing the direction of arrows in a food web. They point from the food to the eater.",
        "Treating carrying capacity as fixed forever. It changes with resources and conditions.",
      ],
      formulas: [
        "about $10\\%$ energy transfer per trophic level",
        "$\\frac{dN}{dt}=rN\\Rightarrow N=N_0e^{rt}$",
        "$\\frac{dN}{dt}=rN\\left(1-\\frac NK\\right)$",
        "fastest logistic growth at $N=\\frac K2$",
      ],
      deep: {
        intro: [
          "**Levels of organization:** individual, population, community, ecosystem, biome, and biosphere.",
          "**Abiotic factors** include sunlight, temperature, water, and soil. **Biotic factors** are the other organisms.",
          "**Habitat and niche.** A habitat is where an organism lives, and its niche is its role: what it eats, where it lives, and how it interacts.",
        ],
        key: [
          "**Biomagnification:** toxins like mercury and DDT concentrate at higher trophic levels, so top predators carry the most.",
          "**Primary productivity** is the rate at which producers make biomass, highest in rainforests and estuaries.",
          "**Limiting factors** can be density-dependent (disease, competition) or density-independent (fire, storms).",
        ],
        example: [
          "**Biomagnification.** A toxin at $1$ unit in algae can reach about $1000$ units in a top fish after several steps.",
          "**Succession.** Lichens on bare rock make soil, then mosses, grasses, shrubs, and finally forest.",
          "**Carbon cycle.** Plants take in $\\text{CO}_2$ by photosynthesis, and respiration and burning return it to the air.",
        ],
        mistakes: [
          "Thinking decomposers are optional. Without them nutrients would stay locked in dead matter.",
          "Assuming every population grows exponentially forever.",
          "Confusing habitat (where) with niche (role).",
        ],
        formulas: [
          "biomagnification increases up the food chain",
          "niche $=$ role + conditions",
          "net primary productivity $=$ GPP $-$ respiration",
        ],
      },
      quiz: [
        mc("Basics", "Energy in an ecosystem", "flows one way and is lost as heat", ["is fully recycled", "increases at each level", "stays constant"], "The Sun supplies it continuously."),
        mc("Basics", "Producers in a food chain are usually", "plants and algae", ["herbivores", "decomposers", "carnivores"], "They capture light energy."),
        mc("Key ideas", "About how much energy passes to the next trophic level?", "$10\\%$", ["$90\\%$", "$50\\%$", "$1\\%$"], "The $10\\%$ rule."),
        mc("Key ideas", "A relationship that benefits both species is", "mutualism", ["parasitism", "predation", "competition"], "Both gain."),
        mc("Worked examples", "If producers capture $10{,}000\\ \\text{kJ}$, secondary consumers get about", "$100\\ \\text{kJ}$", ["$1000\\ \\text{kJ}$", "$10\\ \\text{kJ}$", "$5000\\ \\text{kJ}$"], "$10{,}000\\to1000\\to100$."),
        mc("Worked examples", "A logistic population grows fastest at", "$\\frac K2$", ["$K$", "$0$", "$2K$"], "$N(K-N)$ is maximal there."),
        mc("Worked examples", "A population with $N_0=100$ and $r=0.5$/yr (unlimited) after $4$ years is about", "$739$", ["$200$", "$150$", "$1000$"], "$100e^{2}$.", true),
        mc("Theory and evidence", "A keystone species", "has a disproportionately large effect", ["is the most abundant", "is always a predator of plants", "lives at the top only"], "Like sea otters."),
        mc("Theory and evidence", "Food chains are short mainly because", "so much energy is lost at each level", ["animals dislike long chains", "plants are rare", "decomposers eat producers"], "Little remains after $4$ or $5$ levels."),
        mc("Theory and evidence", "Predator-prey populations often", "oscillate", ["grow exponentially forever", "stay constant", "vanish"], "The Lotka-Volterra cycle.", true),
        mc("Common mistakes", "Food web arrows point", "from the food to the eater", ["from the eater to the food", "up always", "to the Sun"], "They show energy flow."),
        mc("Common mistakes", "Energy and matter differ in that", "matter is recycled while energy flows through", ["energy is recycled while matter flows", "both are recycled", "neither is recycled"], "Heat is lost."),
        mc("Common mistakes", "Biomagnification means toxins", "concentrate at higher trophic levels", ["dilute up the chain", "stay constant", "only affect plants"], "Top predators carry the most.", true),
        mc("Quick reference", "Exponential growth is $N=$", "$N_0e^{rt}$", ["$N_0+rt$", "$N_0r^t$ with $r<1$", "$K$"], "Unlimited growth."),
        mc("Quick reference", "Competition between species is written", "$-/-$", ["$+/+$", "$+/-$", "$0/0$"], "Both are harmed."),
      ],
    },
    {
      id: "immune-system",
      subject: "Biology",
      stage: "High school",
      title: "The Immune System: Defense, Antibodies and Vaccines",
      keywords: ["immune system", "immunity", "antibodies", "vaccines", "vaccination", "b cells", "t cells", "innate immunity", "adaptive immunity", "antigens", "white blood cells", "inflammation", "memory cells", "autoimmune", "allergy", "pathogens"],
      theoryHeading: "Theory and evidence",
      intro: [
        "The **immune system** defends the body against **pathogens** such as bacteria, viruses, and fungi. It has two layers: fast, general **innate immunity** and slower, targeted **adaptive immunity**.",
        "**Innate defenses** include barriers (skin, mucus, stomach acid), **phagocytes** that engulf invaders, inflammation, and fever.",
        "**Adaptive immunity** recognizes specific **antigens** (molecules on pathogens) using lymphocytes, and it remembers them.",
      ],
      key: [
        "**B cells** make **antibodies**, Y-shaped proteins that bind a specific antigen and mark it for destruction.",
        "**T cells:** helper T cells coordinate the response, and cytotoxic T cells kill infected cells.",
        "**Clonal selection:** an antigen activates the few lymphocytes that fit it, which multiply into effector cells and long-lived **memory cells**.",
        "**Primary versus secondary response:** the first exposure is slow and weak (days), and a second exposure is faster and stronger because of memory cells.",
        "**Vaccines** present harmless antigens so the body builds memory without suffering the disease.",
      ],
      theory: [
        "**Self versus non-self.** Immune cells learn not to attack the body's own molecules. When that fails, **autoimmune** diseases like type 1 diabetes result.",
        "**Antibody diversity.** Gene rearrangement lets the body make millions of different antibodies, so it can recognize nearly any antigen.",
        "**Herd immunity.** When enough of a population is immune, an infection cannot spread widely, protecting people who cannot be vaccinated.",
        "**Allergies** are immune responses to harmless substances, and **HIV** attacks helper T cells, weakening the whole adaptive response.",
      ],
      proofs: [
        "**Evidence for memory.** After a first infection, antibody levels peak in about $1$-$2$ weeks and decline. On re-exposure they rise within days to much higher levels, showing the immune system remembered.",
        "**Antibody structure.** Each antibody has two identical heavy chains and two identical light chains in a Y shape. The two tips are variable and form antigen-binding sites, which explains why each antibody fits one antigen.",
        "**Why vaccines work.** A vaccine contains an inactivated pathogen, a piece of one, or instructions to make a piece. It triggers clonal selection and creates memory cells with no disease.",
        "**Herd immunity threshold.** If each case would infect $R_0$ others in a fully susceptible population, spread stops when the immune fraction exceeds $1-\\frac1{R_0}$. For $R_0=4$ that is $75\\%$.",
        "**Why boosters help.** Repeated exposure drives more rounds of selection and amplification, so antibody levels and their binding strength increase.",
        "**Fever.** A higher body temperature slows many pathogens and speeds up immune cell activity, which is why moderate fevers can help recovery.",
      ],
      example: [
        "A first measles infection gives lasting memory cells, so people rarely catch measles twice.",
        "A tetanus booster raises antibody levels that have fallen after several years.",
        "If $R_0=4$, about $75\\%$ of the population must be immune to prevent sustained spread.",
      ],
      mistakes: [
        "Thinking antibiotics work on viruses. They target bacteria, and viruses need antivirals or vaccines.",
        "Confusing antigens (on the pathogen) with antibodies (made by the body).",
        "Believing a vaccine can give you the disease it protects against, when most contain inactivated or partial pathogens.",
      ],
      formulas: [
        "primary response: slow, weak; secondary: fast, strong",
        "herd immunity threshold $=1-\\frac1{R_0}$",
        "antibody: $2$ heavy $+$ $2$ light chains",
        "innate: general; adaptive: specific with memory",
      ],
      deep: {
        intro: [
          "**Lymphatic system.** Lymph nodes, the spleen, and thymus are where immune cells mature and meet antigens.",
          "**Blood cells.** White blood cells (leukocytes) include neutrophils, macrophages, and lymphocytes, all made in bone marrow.",
          "**Inflammation** brings redness, heat, swelling, and pain as blood vessels widen to bring in more immune cells.",
        ],
        key: [
          "**Passive versus active immunity:** active comes from your own response (infection or vaccine), passive from borrowed antibodies (from the mother or injection) and fades quickly.",
          "**Antigen presentation:** macrophages show pieces of pathogens to helper T cells, starting the adaptive response.",
          "**Antibody actions:** neutralize toxins, clump pathogens, and tag them for phagocytes.",
        ],
        example: [
          "**Passive immunity.** A newborn is protected for months by antibodies from the mother's milk and blood.",
          "**Allergy.** Pollen triggers antibodies that release histamine, causing sneezing and itching.",
          "**Vaccine types.** mRNA vaccines instruct cells to make a harmless piece of the virus, which the immune system then learns to recognize.",
        ],
        mistakes: [
          "Thinking inflammation is always harmful. It is an essential early defense.",
          "Assuming passive immunity lasts as long as active immunity.",
          "Forgetting that the innate response is not specific to a particular pathogen.",
        ],
        formulas: [
          "active immunity: long-lasting; passive: temporary",
          "antibody $+$ antigen $\\to$ tagged for destruction",
          "helper T cells coordinate the adaptive response",
        ],
      },
      quiz: [
        mc("Basics", "Antibodies are made by", "B cells", ["T cells", "red blood cells", "platelets"], "Plasma cells derived from B cells."),
        mc("Basics", "Innate immunity is", "fast and general", ["slow and specific", "only after vaccination", "found only in plants"], "It acts against many pathogens."),
        mc("Key ideas", "Memory cells make the second response", "faster and stronger", ["slower", "weaker", "identical"], "They remember the antigen."),
        mc("Key ideas", "A vaccine works by", "creating memory without causing disease", ["killing all bacteria", "replacing antibodies", "suppressing the immune system"], "It triggers clonal selection safely."),
        mc("Worked examples", "If $R_0=4$, the herd immunity threshold is", "$75\\%$", ["$25\\%$", "$50\\%$", "$100\\%$"], "$1-\\frac14$."),
        mc("Worked examples", "A tetanus booster", "raises falling antibody levels", ["gives passive immunity", "cures tetanus", "kills viruses"], "It re-stimulates memory cells."),
        mc("Worked examples", "A baby protected by antibodies from its mother has", "passive immunity", ["active immunity", "no immunity", "herd immunity"], "Borrowed, temporary protection.", true),
        mc("Theory and evidence", "An antibody's Y-shaped tips are", "variable and bind a specific antigen", ["identical for every antibody", "made of DNA", "inside the nucleus"], "That gives specificity."),
        mc("Theory and evidence", "Autoimmune disease occurs when the immune system", "attacks the body's own cells", ["fails to make blood", "attacks only viruses", "grows too slowly"], "Self-tolerance fails."),
        mc("Theory and evidence", "HIV weakens immunity by attacking", "helper T cells", ["red blood cells", "skin cells", "platelets"], "They coordinate the adaptive response.", true),
        mc("Common mistakes", "Antibiotics are effective against", "bacteria, not viruses", ["viruses only", "both equally", "neither"], "Viruses need other treatments."),
        mc("Common mistakes", "An antigen is", "a molecule that triggers an immune response", ["an antibody", "a type of cell", "a vaccine"], "Antibodies bind antigens."),
        mc("Common mistakes", "Inflammation is", "an important early defense", ["always harmful", "caused only by vaccines", "a type of antibody"], "It brings immune cells to the site.", true),
        mc("Quick reference", "Herd immunity threshold:", "$1-\\frac1{R_0}$", ["$\\frac1{R_0}$", "$R_0-1$", "$R_0^2$"], "The immune fraction that stops spread."),
        mc("Quick reference", "Active immunity", "comes from your own immune response", ["comes from borrowed antibodies", "never lasts", "is only innate"], "Through infection or vaccination."),
      ],
    },
    {
      id: "nervous-system",
      subject: "Biology",
      stage: "High school",
      title: "The Nervous System: Neurons and Action Potentials",
      keywords: ["nervous system", "neuron", "neurons", "action potential", "synapse", "neurotransmitter", "resting potential", "brain", "reflex arc", "myelin", "central nervous system", "nerve impulse", "sodium potassium", "depolarization", "dendrites", "axon"],
      theoryHeading: "Theory and evidence",
      intro: [
        "The **nervous system** senses the environment, processes information, and controls responses. It has a **central nervous system** (brain and spinal cord) and a **peripheral nervous system** (nerves to the rest of the body).",
        "A **neuron** has **dendrites** that receive signals, a **cell body** with the nucleus, and an **axon** that carries signals away, often wrapped in insulating **myelin**. At the end, **axon terminals** release chemicals.",
        "Neurons communicate with electrical signals along themselves and chemical signals between them.",
      ],
      key: [
        "**Resting potential:** a neuron at rest is about $-70\\ \\text{mV}$ inside relative to outside, kept by the sodium-potassium pump and leaky $\\text{K}^+$ channels.",
        "**Action potential:** if a stimulus brings the membrane to the threshold (about $-55\\ \\text{mV}$), $\\text{Na}^+$ channels open, $\\text{Na}^+$ rushes in (depolarization to about $+40\\ \\text{mV}$), then $\\text{K}^+$ flows out (repolarization). It is **all-or-none**.",
        "**Synapse:** the action potential triggers release of **neurotransmitters** across a tiny gap. They bind receptors on the next cell, exciting or inhibiting it.",
        "**Myelin** speeds conduction: the signal jumps between gaps (nodes of Ranvier).",
        "**Reflex arc:** sensory neuron $\\to$ spinal cord $\\to$ motor neuron, giving a fast response without waiting for the brain.",
      ],
      theory: [
        "**Refractory period.** After firing, a neuron briefly cannot fire again, so signals travel in one direction and have a maximum frequency.",
        "**Strength is coded by frequency.** A stronger stimulus produces more action potentials per second, not bigger ones.",
        "**Synaptic integration.** A neuron sums its excitatory and inhibitory inputs and fires only if the total reaches threshold.",
        "**Plasticity.** Synapses strengthen with use, the basis of learning and memory.",
      ],
      proofs: [
        "**Why the resting potential is negative.** The pump moves $3\\ \\text{Na}^+$ out for every $2\\ \\text{K}^+$ in, and open $\\text{K}^+$ channels let $\\text{K}^+$ leak out. Positive charge leaves faster than it enters, leaving the inside negative.",
        "**All-or-none.** Opening $\\text{Na}^+$ channels is self-reinforcing: depolarization opens more channels, so once threshold is reached the spike runs to completion regardless of the stimulus size.",
        "**Conduction speed.** In myelinated axons the signal jumps between nodes (saltatory conduction), reaching about $100\\ \\text{m/s}$ versus about $1\\ \\text{m/s}$ in unmyelinated axons.",
        "**Evidence from the squid giant axon.** Hodgkin and Huxley measured currents in the large squid axon and showed that sodium and potassium ion flows account for the action potential.",
        "**Why signals go one way.** The refractory period keeps the region just fired from re-firing, so the wave moves forward only.",
        "**Reflex timing.** A knee-jerk reflex takes about $50\\ \\text{ms}$, much faster than a conscious reaction (about $250\\ \\text{ms}$), because the path stays in the spinal cord.",
      ],
      example: [
        "Touching a hot pan: sensory neurons carry the signal to the spinal cord, and a motor neuron makes your hand pull away before you feel pain.",
        "An anesthetic that blocks $\\text{Na}^+$ channels stops action potentials, so no pain signal reaches the brain.",
        "Multiple sclerosis damages myelin, slowing or blocking signals along axons.",
      ],
      mistakes: [
        "Thinking an action potential gets bigger with a stronger stimulus. It is the same size; frequency changes.",
        "Confusing the electrical signal along a neuron with the chemical signal across a synapse.",
        "Assuming the brain handles every response. Reflexes are processed in the spinal cord.",
      ],
      formulas: [
        "resting potential $\\approx-70\\ \\text{mV}$",
        "threshold $\\approx-55\\ \\text{mV}$; peak $\\approx+40\\ \\text{mV}$",
        "pump: $3\\ \\text{Na}^+$ out, $2\\ \\text{K}^+$ in",
        "action potential: depolarization, repolarization, refractory period",
      ],
      deep: {
        intro: [
          "**Types of neurons.** Sensory neurons bring information in, interneurons process it, and motor neurons carry commands out.",
          "**Glia.** Supporting cells (like those making myelin) outnumber neurons and help them work.",
          "**The brain.** The cerebrum handles thought and senses, the cerebellum coordinates movement, and the brainstem controls breathing and heartbeat.",
        ],
        key: [
          "**Divisions of the peripheral system:** somatic (voluntary muscles) and autonomic (involuntary), with the autonomic split into sympathetic (fight or flight) and parasympathetic (rest and digest).",
          "**Common neurotransmitters:** acetylcholine (muscle control), dopamine (reward), serotonin (mood), and GABA (inhibition).",
          "**Excitatory and inhibitory signals** push the membrane toward or away from threshold.",
        ],
        example: [
          "**Fight or flight.** The sympathetic system speeds the heart and widens airways in danger, and the parasympathetic system reverses this at rest.",
          "**Drug action.** Caffeine blocks adenosine receptors, reducing the signals that make you feel sleepy.",
          "**Speed.** A signal in a $1\\ \\text{m}$ myelinated axon at $100\\ \\text{m/s}$ takes only $10\\ \\text{ms}$.",
        ],
        mistakes: [
          "Mixing up sympathetic (activating) and parasympathetic (calming) systems.",
          "Thinking neurotransmitters travel along the axon. They cross the synapse.",
          "Assuming all synapses are excitatory. Many are inhibitory.",
        ],
        formulas: [
          "sympathetic: fight or flight; parasympathetic: rest and digest",
          "signal time $=\\frac{\\text{length}}{\\text{speed}}$",
          "frequency codes stimulus strength",
        ],
      },
      quiz: [
        mc("Basics", "The part of a neuron that receives signals is the", "dendrite", ["axon", "myelin sheath", "terminal"], "Branching input fibers."),
        mc("Basics", "The brain and spinal cord form the", "central nervous system", ["peripheral nervous system", "autonomic system", "endocrine system"], "CNS."),
        mc("Key ideas", "A neuron at rest has a potential of about", "$-70\\ \\text{mV}$", ["$+40\\ \\text{mV}$", "$0\\ \\text{mV}$", "$-5\\ \\text{mV}$"], "Negative inside."),
        mc("Key ideas", "The action potential is", "all-or-none", ["graded in size", "slower with strong stimuli", "only in the brain"], "It has the same size each time."),
        mc("Worked examples", "Pulling away from a hot pan before feeling pain involves", "a reflex arc through the spinal cord", ["the cerebrum first", "the heart", "the stomach"], "A fast, short pathway."),
        mc("Worked examples", "Blocking $\\text{Na}^+$ channels (as local anesthetics do) prevents", "action potentials", ["reflexes in the brain only", "the resting potential", "myelin growth"], "No depolarization."),
        mc("Worked examples", "A $1\\ \\text{m}$ myelinated axon at $100\\ \\text{m/s}$ carries a signal in about", "$10\\ \\text{ms}$", ["$1\\ \\text{s}$", "$100\\ \\text{ms}$", "$0.1\\ \\text{ms}$"], "$\\frac{1}{100}$ s.", true),
        mc("Theory and evidence", "The resting potential is negative mainly because", "the pump and $\\text{K}^+$ leakage remove more positive charge than enters", ["no ions cross the membrane", "$\\text{Na}^+$ floods in", "the cell has extra DNA"], "$3\\ \\text{Na}^+$ out for $2\\ \\text{K}^+$ in."),
        mc("Theory and evidence", "Myelin speeds conduction by", "letting the signal jump between nodes", ["adding more ions", "making axons thicker", "slowing the pump"], "Saltatory conduction."),
        mc("Theory and evidence", "A stronger stimulus produces", "more action potentials per second", ["larger action potentials", "slower action potentials", "no change"], "Frequency coding.", true),
        mc("Common mistakes", "Neurotransmitters cross", "the synapse", ["the myelin", "the nucleus", "the whole axon"], "They carry the signal to the next cell."),
        mc("Common mistakes", "The sympathetic system", "prepares the body for fight or flight", ["slows digestion only at rest", "controls the brain", "makes myelin"], "The parasympathetic does the opposite."),
        mc("Common mistakes", "Are all synapses excitatory?", "No, many are inhibitory", ["Yes", "Only in the spinal cord", "Only in the brain"], "Inhibition pushes toward not firing.", true),
        mc("Quick reference", "The threshold for firing is about", "$-55\\ \\text{mV}$", ["$-70\\ \\text{mV}$", "$+40\\ \\text{mV}$", "$0\\ \\text{mV}$"], "Between rest and the peak."),
        mc("Quick reference", "The sodium-potassium pump moves", "$3\\ \\text{Na}^+$ out and $2\\ \\text{K}^+$ in", ["$2\\ \\text{Na}^+$ out and $3\\ \\text{K}^+$ in", "$1$ of each", "only water"], "Using ATP."),
      ],
    },
    {
      id: "biotechnology",
      subject: "Biology",
      stage: "Graduate",
      title: "Biotechnology: PCR, Gel Electrophoresis and CRISPR",
      keywords: ["biotechnology", "pcr", "polymerase chain reaction", "gel electrophoresis", "crispr", "recombinant dna", "restriction enzymes", "genetic engineering", "dna sequencing", "gmo", "plasmid", "cloning", "gene editing", "dna fingerprinting", "cas9"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Biotechnology** uses biological systems to make products or tools. Modern molecular biology relies on a few core techniques for copying, separating, reading, and editing DNA.",
        "**PCR** (polymerase chain reaction) copies a chosen stretch of DNA millions of times. **Gel electrophoresis** separates DNA fragments by size. **CRISPR-Cas9** edits DNA at a chosen location.",
        "**Recombinant DNA** combines DNA from different sources, often by cutting with **restriction enzymes** and inserting a gene into a **plasmid**.",
      ],
      key: [
        "**PCR cycle:** (1) heat to about $95^\\circ$C to separate the strands, (2) cool to about $55^\\circ$C so **primers** bind, (3) warm to $72^\\circ$C so a heat-stable DNA polymerase (Taq) extends the new strands. Each cycle doubles the DNA.",
        "**Electrophoresis:** DNA is negatively charged, so in an electric field it moves through a gel toward the positive end. Smaller fragments move farther.",
        "**CRISPR-Cas9:** a guide RNA leads the Cas9 enzyme to a matching DNA sequence, where it cuts both strands. The cell's repair then disables the gene or inserts a new sequence.",
        "**Restriction enzymes** cut DNA at specific short sequences, leaving ends that can be joined by DNA ligase.",
        "**Sequencing** reads the order of bases in DNA.",
      ],
      theory: [
        "**Exponential amplification.** After $n$ cycles one molecule becomes $2^n$ copies (in the ideal case).",
        "**Specificity from primers.** Only the region between two matching primers is amplified, so PCR targets a chosen gene.",
        "**DNA fingerprinting** compares patterns of repeated sequences, which vary between people, in forensic and paternity testing.",
        "**Ethics and safety.** Gene editing raises questions about off-target effects, consent, equity, and edits that can be inherited.",
      ],
      proofs: [
        "**PCR yield.** After $30$ cycles one template becomes up to $2^{30}\\approx10^9$ copies, enough to see on a gel and use for sequencing.",
        "**Why Taq polymerase.** The $95^\\circ$C step would destroy an ordinary enzyme. Taq comes from a hot-spring bacterium and survives, so the reaction can be cycled automatically.",
        "**Fragment size and distance.** In a gel, the distance traveled is roughly proportional to the logarithm of the fragment length, so a ladder of known sizes lets you estimate unknown sizes.",
        "**Why electrophoresis separates by size and not charge.** The phosphate backbone gives every base pair the same charge per unit length, so the pull is proportional to length, and so is the drag, leaving the gel's sieving as the difference.",
        "**How CRISPR targets.** The guide RNA pairs with a complementary $20$-base DNA sequence next to a short PAM motif. Without a match and a PAM, Cas9 does not cut.",
        "**Cloning a gene.** Cutting both the gene and a plasmid with the same restriction enzyme gives matching sticky ends. Ligase seals the gene into the plasmid, and bacteria carrying it copy it as they divide.",
      ],
      example: [
        "A crime scene sample with $1$ nanogram of DNA can be amplified by PCR into micrograms for fingerprinting.",
        "Bacteria carrying a plasmid with the human insulin gene produce insulin for treating diabetes.",
        "CRISPR has been used in trials to treat sickle-cell disease by editing blood stem cells.",
      ],
      mistakes: [
        "Thinking PCR makes proteins. It only copies DNA.",
        "Forgetting that in electrophoresis smaller fragments travel farther, not shorter distances.",
        "Describing CRISPR as perfectly precise. Off-target cuts can occur.",
      ],
      formulas: [
        "copies after $n$ PCR cycles $=2^n$",
        "PCR temperatures: $95^\\circ$C, $\\sim55^\\circ$C, $72^\\circ$C",
        "distance $\\propto-\\log(\\text{fragment size})$",
        "guide RNA $+$ Cas9 $\\to$ cut at matching DNA",
      ],
      deep: {
        intro: [
          "**Why DNA technology matters.** Medicine, agriculture, forensics, and research all depend on these tools.",
          "**Primers** are short pieces of DNA, about $20$ bases, that match the ends of the region to copy.",
          "**Plasmids** are small circular DNA molecules in bacteria that can carry extra genes and are easy to move between cells.",
        ],
        key: [
          "**Selecting transformed bacteria:** plasmids often carry an antibiotic resistance gene, so only bacteria that took up the plasmid survive on antibiotic plates.",
          "**Sanger sequencing** builds copies that stop at each base, then orders the fragments by size to read the sequence.",
          "**GMOs** are organisms with changed DNA, such as crops with pest resistance or added vitamins.",
        ],
        example: [
          "**Reading a gel.** Lanes with bands at $500$ and $1500$ base pairs show two fragments, with the $500$ one traveling farther.",
          "**Amplification.** Starting from $10$ copies, $20$ cycles give $10\\cdot2^{20}\\approx10^7$ copies.",
          "**Edit outcomes.** Cutting with no template usually disrupts a gene, while supplying a template can insert a precise change.",
        ],
        mistakes: [
          "Assuming all GMOs are made the same way or carry the same risks.",
          "Forgetting that PCR needs primers designed for the target.",
          "Reading the gel in the wrong direction: the wells are at the negative end.",
        ],
        formulas: [
          "$10\\cdot2^{20}\\approx10^7$",
          "selection: antibiotic resistance on the plasmid",
          "DNA moves toward the positive electrode",
        ],
      },
      quiz: [
        mc("Basics", "PCR is used to", "copy a chosen stretch of DNA", ["make proteins", "cut DNA", "separate proteins"], "Polymerase chain reaction."),
        mc("Basics", "In gel electrophoresis DNA moves toward the", "positive electrode", ["negative electrode", "wells", "top of the gel"], "DNA is negatively charged."),
        mc("Key ideas", "Each PCR cycle", "doubles the amount of target DNA", ["halves it", "adds a fixed amount", "destroys it"], "In the ideal case."),
        mc("Key ideas", "CRISPR-Cas9 finds its target using", "a guide RNA", ["a restriction site only", "a protein antibody", "a plasmid"], "It pairs with complementary DNA."),
        mc("Worked examples", "After $30$ ideal PCR cycles one template gives about", "$10^9$ copies", ["$30$ copies", "$900$ copies", "$10^3$ copies"], "$2^{30}$."),
        mc("Worked examples", "In a gel, the smaller fragment", "travels farther", ["travels less far", "stays in the well", "stays the same"], "It threads through the gel more easily."),
        mc("Worked examples", "Starting from $10$ copies, $20$ cycles give about", "$10^7$ copies", ["$200$ copies", "$10^3$ copies", "$10^{20}$ copies"], "$10\\cdot2^{20}$.", true),
        mc("Theory and evidence", "Taq polymerase is used because it", "survives the $95^\\circ$C step", ["works only in the cold", "cuts DNA", "makes RNA"], "From a heat-loving bacterium."),
        mc("Theory and evidence", "DNA fragments separate by size in a gel because", "charge per length is constant, so the gel's sieving decides", ["bigger fragments are more positive", "smaller fragments are heavier", "the gel is magnetic"], "The mesh slows large fragments."),
        mc("Theory and evidence", "Cas9 only cuts where the guide RNA matches and", "a PAM sequence is present", ["no enzyme is present", "the DNA is circular", "the temperature is $95^\\circ$C"], "A safety feature.", true),
        mc("Common mistakes", "PCR amplifies", "DNA only", ["proteins", "lipids", "RNA only"], "It copies DNA."),
        mc("Common mistakes", "CRISPR is best described as", "powerful but with possible off-target effects", ["perfectly precise", "useless in humans", "only for bacteria"], "Safety is an active research topic."),
        mc("Common mistakes", "In electrophoresis the wells are at the", "negative end", ["positive end", "middle", "bottom"], "DNA moves toward the positive end.", true),
        mc("Quick reference", "Copies after $n$ cycles:", "$2^n$", ["$n^2$", "$2n$", "$n!$"], "Doubling each cycle."),
        mc("Quick reference", "Restriction enzymes", "cut DNA at specific sequences", ["copy DNA", "join DNA", "read DNA"], "Ligase joins the pieces."),
      ],
    },
    {
      id: "enzymes-metabolism",
      subject: "Biology",
      stage: "Undergraduate",
      title: "Enzymes, Kinetics and Metabolism",
      keywords: ["enzymes", "enzyme kinetics", "michaelis menten", "metabolism", "active site", "enzyme inhibition", "competitive inhibition", "catalysis", "atp coupling", "feedback inhibition", "km", "vmax", "catabolism", "anabolism", "induced fit"],
      theoryHeading: "Theory and derivations",
      intro: [
        "**Enzymes** are biological catalysts, mostly proteins, that speed up reactions without being used up. Each binds its **substrate** at the **active site**, forms products, and is released.",
        "The **induced fit** model says the active site adjusts its shape slightly when the substrate binds, stabilizing the transition state and lowering the activation energy.",
        "**Metabolism** is all the chemical reactions in a cell: **catabolic** pathways break molecules down (releasing energy) and **anabolic** pathways build them up (using energy).",
      ],
      key: [
        "**Factors that affect rate:** temperature (rate rises, then the enzyme denatures), pH (each enzyme has an optimum), and substrate concentration (the rate saturates).",
        "**Michaelis-Menten equation:**",
        "$$v=\\frac{V_{\\max}[S]}{K_m+[S]}$$",
        "$K_m$ is the substrate concentration at which $v=\\frac12V_{\\max}$, and a low $K_m$ means strong binding.",
        "**Inhibitors:** competitive inhibitors bind the active site (raising apparent $K_m$, same $V_{\\max}$). Noncompetitive inhibitors bind elsewhere (lowering $V_{\\max}$).",
        "**ATP coupling:** cells use the energy released by ATP hydrolysis to drive unfavorable reactions, and **feedback inhibition** lets a pathway's end product shut off its first enzyme.",
      ],
      theory: [
        "**Catalysis and equilibrium.** An enzyme speeds both forward and reverse reactions equally and does not change the equilibrium or $\\Delta G$.",
        "**Lineweaver-Burk plot.** Plotting $\\frac1v$ against $\\frac1{[S]}$ gives a straight line, with slope $\\frac{K_m}{V_{\\max}}$ and intercept $\\frac1{V_{\\max}}$.",
        "**Allosteric regulation.** Binding at a site away from the active site can switch an enzyme between active and inactive forms.",
        "**Metabolic pathways** link many enzymes, and the whole pathway is controlled at a few key steps.",
      ],
      proofs: [
        "**$K_m$ is the half-maximal concentration.** Setting $[S]=K_m$ gives $v=\\frac{V_{\\max}K_m}{K_m+K_m}=\\frac{V_{\\max}}{2}$.",
        "**Saturation.** As $[S]\\to\\infty$, $\\frac{[S]}{K_m+[S]}\\to1$, so $v\\to V_{\\max}$: every enzyme is busy.",
        "**Lineweaver-Burk form.** Inverting the equation: $\\frac1v=\\frac{K_m+[S]}{V_{\\max}[S]}=\\frac{K_m}{V_{\\max}}\\cdot\\frac1{[S]}+\\frac1{V_{\\max}}$.",
        "**A numerical example.** With $V_{\\max}=100$ and $K_m=2$: at $[S]=2$, $v=50$. At $[S]=18$, $v=\\frac{100\\cdot18}{20}=90$.",
        "**Competitive inhibition.** A competitive inhibitor increases the apparent $K_m$ to $K_m\\left(1+\\frac{[I]}{K_i}\\right)$ but at very high $[S]$ the substrate outcompetes it, so $V_{\\max}$ is unchanged.",
        "**Why temperature has an optimum.** Heat first increases collisions (faster rate), but above the optimum it unfolds the protein (denaturation), destroying the active site and the activity.",
      ],
      example: [
        "Amylase in saliva breaks starch into sugars, and works best near body temperature and neutral pH.",
        "Pepsin works in the stomach at pH about $2$, while trypsin works in the small intestine at pH about $8$.",
        "A drug that mimics a substrate acts as a competitive inhibitor, as many antibiotics and cancer drugs do.",
      ],
      mistakes: [
        "Thinking enzymes are consumed in the reaction. They are reused.",
        "Believing higher temperature always speeds enzymes. Past the optimum they denature.",
        "Confusing $K_m$ with $V_{\\max}$. $K_m$ is a concentration, $V_{\\max}$ is a rate.",
      ],
      formulas: [
        "$v=\\frac{V_{\\max}[S]}{K_m+[S]}$",
        "at $[S]=K_m$: $v=\\frac{V_{\\max}}2$",
        "$\\frac1v=\\frac{K_m}{V_{\\max}}\\frac1{[S]}+\\frac1{V_{\\max}}$",
        "competitive: $K_m^{\\text{app}}=K_m\\left(1+\\frac{[I]}{K_i}\\right)$",
      ],
      deep: {
        intro: [
          "**Specificity.** An enzyme usually acts on one substrate or a family of similar ones, like a key for a lock (refined by induced fit).",
          "**Cofactors.** Many enzymes need helpers: metal ions or organic **coenzymes** (often derived from vitamins).",
          "**Names.** Enzyme names usually end in \"-ase\", such as lipase and DNA polymerase.",
        ],
        key: [
          "**Turnover number:** the number of substrate molecules one enzyme converts per second, from about $1$ to millions.",
          "**Energy coupling:** ATP hydrolysis releases about $30.5\\ \\text{kJ/mol}$, which drives otherwise unfavorable steps.",
          "**Denaturation** by heat or extreme pH is usually irreversible for the enzyme's activity.",
        ],
        example: [
          "**Speed.** Carbonic anhydrase converts about $10^6$ molecules of $\\text{CO}_2$ per second, far faster than the uncatalyzed reaction.",
          "**Feedback inhibition.** In an amino acid pathway, the final amino acid binds the first enzyme and slows its own production when plentiful.",
          "**pH.** An enzyme with an optimum of pH $7$ loses most activity in strong acid because its shape changes.",
        ],
        mistakes: [
          "Forgetting cofactors when an enzyme seems inactive after purification.",
          "Assuming feedback inhibition is a flaw. It prevents wasteful overproduction.",
          "Mixing up anabolic (building, uses energy) and catabolic (breaking down, releases energy).",
        ],
        formulas: [
          "ATP hydrolysis $\\approx-30.5\\ \\text{kJ/mol}$",
          "catabolic releases energy; anabolic uses energy",
          "denaturation destroys the active site shape",
        ],
      },
      quiz: [
        mc("Basics", "Enzymes are", "biological catalysts", ["energy sources", "genetic material", "structural lipids"], "They speed reactions without being consumed."),
        mc("Basics", "The substrate binds to the enzyme's", "active site", ["nucleus", "membrane", "ribosome"], "Where the reaction happens."),
        mc("Key ideas", "$K_m$ is the substrate concentration at which $v=$", "$\\frac12V_{\\max}$", ["$V_{\\max}$", "$2V_{\\max}$", "$0$"], "The half-maximal point."),
        mc("Key ideas", "A competitive inhibitor", "binds the active site", ["binds away from the active site", "speeds the reaction", "changes pH"], "It raises the apparent $K_m$."),
        mc("Worked examples", "With $V_{\\max}=100$ and $K_m=2$, $v$ at $[S]=2$ is", "$50$", ["$100$", "$25$", "$2$"], "Half of $V_{\\max}$."),
        mc("Worked examples", "With $V_{\\max}=100$ and $K_m=2$, $v$ at $[S]=18$ is", "$90$", ["$50$", "$18$", "$100$"], "$\\frac{100\\cdot18}{20}$."),
        mc("Worked examples", "Pepsin works best at about pH", "$2$", ["$7$", "$8$", "$12$"], "It is a stomach enzyme.", true),
        mc("Theory and derivations", "As $[S]\\to\\infty$, the rate approaches", "$V_{\\max}$", ["$K_m$", "zero", "infinity"], "Every enzyme is saturated."),
        mc("Theory and derivations", "A competitive inhibitor does not change", "$V_{\\max}$", ["$K_m^{\\text{app}}$", "the active site", "the substrate"], "High substrate outcompetes it."),
        mc("Theory and derivations", "Raising temperature beyond the optimum", "denatures the enzyme", ["speeds it up forever", "has no effect", "makes it a substrate"], "The protein unfolds.", true),
        mc("Common mistakes", "Enzymes are", "reused, not consumed", ["used up", "converted to products", "destroyed each cycle"], "They are catalysts."),
        mc("Common mistakes", "A higher temperature always speeds an enzyme", "is false, since it denatures past the optimum", ["is true", "is true below $0^\\circ$C", "is true at any pH"], "There is an optimum."),
        mc("Common mistakes", "Anabolic pathways", "build molecules and use energy", ["break molecules and release energy", "make no products", "only occur in plants"], "Catabolic does the opposite.", true),
        mc("Quick reference", "Michaelis-Menten: $v=$", "$\\frac{V_{\\max}[S]}{K_m+[S]}$", ["$\\frac{V_{\\max}K_m}{[S]}$", "$V_{\\max}[S]$", "$\\frac{[S]}{V_{\\max}}$"], "Hyperbolic in $[S]$."),
        mc("Quick reference", "ATP is the cell's", "energy currency", ["genetic code", "main enzyme", "membrane lipid"], "Hydrolysis drives reactions."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const pyramid = (() => {
    const levels = [["Producers", "10,000 kJ", "fg-fill-c"], ["Primary consumers", "1,000 kJ", "fg-fill-a"], ["Secondary consumers", "100 kJ", "fg-fill-b"], ["Tertiary consumers", "10 kJ", "fg-fill-d"]];
    let inner = text(240, 20, "Energy pyramid: about 10% passes up each level", label("fg-ta", "middle", 13));
    levels.forEach(([n, e, cls], i) => {
      const w = 340 - i * 80, x = 240 - w / 2, y = 190 - i * 44;
      inner += rect(x, y, w, 40, cls, 4) + text(240, y + 18, n, label("fg-t", "middle", 12)) + text(240, y + 33, e, label("fg-tm", "middle", 11));
    });
    inner += arrow(430, 205, 430, 60, "fg-b") + text(425, 135, "heat lost", label("fg-tb", "end", 11)) + text(240, 250, "Most energy is lost as heat in respiration, so food chains are short", label("fg-tm", "middle", 11));
    return FG.svg(inner, "An energy pyramid with producers at the base and each higher trophic level holding about one tenth of the energy of the level below", { w: 480, h: 262 });
  })();
  const popFig = (() => {
    const c = chart({ x: [0, 20], y: [0, 1.2], pad: { l: 44, r: 16, t: 16, b: 40 } });
    return c.wrap(c.axes({ xlabel: "time", ylabel: "population N", origin: false, yticks: [[0.5, "K/2"], [1, "K"]] }) + c.curve((t) => 0.05 * Math.exp(0.45 * t), "fg-b", { from: 0, to: 9.2 }) + c.curve((t) => 1 / (1 + 19 * Math.exp(-0.5 * t)), "fg-a") + c.line(0, 1, 20, 1, "fg-grid", true) + c.line(0, 0.5, 20, 0.5, "fg-grid", true) +
      c.text(19.8, 1.06, "carrying capacity K", label("fg-tm", "end", 12)) + c.text(9.3, 1.12, "exponential (no limits)", label("fg-tb", "start", 12)) + c.text(11, 0.38, "logistic: fastest growth at N = K/2", label("fg-ta", "start", 12)),
      "Exponential growth rising without limit compared with logistic growth leveling off at the carrying capacity");
  })();
  FIGURES.ecology = [
    { section: "Key ideas", caption: "At each step up the food chain only about a tenth of the energy remains.", svg: pyramid },
    { section: "Worked examples", caption: "Real populations grow like the S-shaped logistic curve and level off at the carrying capacity.", svg: popFig },
  ];

  const responseFig = (() => {
    const c = chart({ x: [0, 56], y: [0, 10], pad: { l: 44, r: 16, t: 28, b: 40 } });
    const bump = (t0, h, w) => (t) => (t < t0 ? 0 : h * (1 - Math.exp(-(t - t0) / (w * 0.35))) * Math.exp(-(t - t0) / (w * 3)));
    return c.wrap(c.axes({ xlabel: "days", ylabel: "antibody level", origin: false, xticks: [[0], [14], [28], [42], [56]] }) + c.curve(bump(2, 3.2, 9), "fg-a", { from: 0, to: 28 }) + c.curve((t) => (t < 28 ? 0 : 9 * (1 - Math.exp(-(t - 28) / 1.2)) * Math.exp(-(t - 28) / 28)), "fg-b", { from: 28, to: 56 }) +
      c.line(28, 0, 28, 9.6, "fg-grid", true) + c.text(1, 9.5, "1st exposure", label("fg-ta", "start", 12)) + c.text(29, 9.5, "2nd exposure", label("fg-tb", "start", 12)) + c.text(14, 4.2, "slow, weak", label("fg-ta", "middle", 12)) + c.text(40, 8.0, "fast, strong (memory cells)", label("fg-tb", "middle", 12)),
      "Antibody levels after a first exposure rising slowly and weakly, and after a second exposure rising quickly and much higher");
  })();
  const antibodyFig = (() => {
    const cx = 160;
    return FG.svg(
      line(cx, 220, cx, 140, "fg-a") + line(cx - 4, 220, cx - 4, 140, "fg-a") + line(cx - 4, 140, cx - 60, 60, "fg-a") + line(cx + 4, 140, cx + 60, 60, "fg-a") + line(cx, 140, cx - 56, 56, "fg-b") + line(cx, 140, cx + 56, 56, "fg-b") +
      circle(cx - 62, 54, 8, "fg-fill-c") + circle(cx + 62, 54, 8, "fg-fill-c") + circle(cx - 100, 40, 9, "fg-solid-b") + circle(cx + 100, 40, 9, "fg-solid-b") +
      text(cx, 245, "Y-shaped antibody", label("fg-ta", "middle", 13)) + text(cx - 100, 22, "antigen", label("fg-tb", "middle", 12)) + text(cx + 100, 22, "antigen", label("fg-tb", "middle", 12)) + text(cx - 70, 100, "variable tip:", label("fg-tc", "end", 11)) + text(cx - 70, 114, "binds one antigen", label("fg-tc", "end", 11)) +
      text(350, 80, "2 heavy chains + 2 light chains", label("fg-t", "start", 12)) + text(350, 108, "tips differ between antibodies,", label("fg-tm", "start", 11)) + text(350, 124, "so each fits one antigen", label("fg-tm", "start", 11)) + text(350, 160, "binding marks the pathogen for", label("fg-tm", "start", 11)) + text(350, 176, "destruction by phagocytes", label("fg-tm", "start", 11)),
      "A Y-shaped antibody whose two variable tips bind antigens, built from two heavy and two light chains", { w: 480, h: 256 });
  })();
  FIGURES["immune-system"] = [
    { section: "Key ideas", caption: "Memory cells make the second response faster and stronger: the basis of vaccination.", svg: responseFig },
    { section: "Worked examples", caption: "An antibody's variable tips fit one specific antigen.", svg: antibodyFig },
  ];

  const apFig = (() => {
    const c = chart({ x: [0, 5], y: [-90, 55], pad: { l: 52, r: 16, t: 16, b: 40 } });
    const curve = (t) => { if (t < 0.5) return -70; if (t < 0.65) return -70 + (t - 0.5) * 100; if (t < 0.95) return -55 + (t - 0.65) * 316; if (t < 1.45) return 40 - (t - 0.95) * 270; if (t < 2.4) return -95 + (t - 1.45) * 21; return -75 + (t - 2.4) * 2; };
    return c.wrap(c.axes({ xlabel: "time (ms)", ylabel: "membrane potential (mV)", origin: false, yticks: [[-70], [-55], [0], [40]], xticks: [[0], [1], [2], [3], [4], [5]] }) + c.curve(curve, "fg-a", { steps: 400 }) + c.line(0, -55, 5, -55, "fg-grid", true) +
      c.text(4.95, -50, "threshold −55 mV", label("fg-tm", "end", 11)) + c.text(1.0, 48, "depolarization: Na⁺ rushes in", label("fg-tb", "start", 11)) + c.text(1.62, 20, "repolarization: K⁺ flows out", label("fg-tc", "start", 11)) + c.text(2.0, -86, "undershoot (refractory)", label("fg-tm", "start", 11)) + c.text(0.05, -64, "rest −70 mV", label("fg-tm", "start", 11)),
      "An action potential: the membrane potential rises from rest past the threshold to a peak near plus 40 millivolts and then falls back with an undershoot");
  })();
  const neuronFig = (() => {
    return FG.svg(
      path("M60,60 C40,40 30,70 50,90 C30,100 40,130 60,115 C45,140 70,160 85,135 C95,150 120,145 112,115 C130,115 135,85 112,85 C125,60 100,45 85,70 C80,55 65,50 60,60", "fg-fill-a") + circle(85, 100, 20, "fg-fill-b") + text(85, 104, "soma", label("fg-t", "middle", 11)) +
      rect(110, 96, 40, 12, "fg-fill-c", 6) + rect(158, 96, 40, 12, "fg-fill-c", 6) + rect(206, 96, 40, 12, "fg-fill-c", 6) + rect(254, 96, 40, 12, "fg-fill-c", 6) + line(102, 102, 300, 102, "fg-ink") +
      path("M300,102 L340,80 M300,102 L345,102 M300,102 L340,124", "fg-ink") + circle(344, 80, 6, "fg-fill-d") + circle(349, 102, 6, "fg-fill-d") + circle(344, 124, 6, "fg-fill-d") +
      text(60, 36, "dendrites (receive)", label("fg-ta", "middle", 11)) + text(200, 80, "axon with myelin sheath", label("fg-tc", "middle", 12)) + text(200, 128, "nodes of Ranvier between myelin segments", label("fg-tm", "middle", 10)) + text(350, 150, "axon terminals", label("fg-tb", "middle", 11)) + text(350, 164, "(release neurotransmitter)", label("fg-tb", "middle", 10)) +
      arrow(160, 180, 290, 180, "fg-ink") + text(225, 198, "signal direction", label("fg-tm", "middle", 11)),
      "A neuron with dendrites, a cell body, a myelinated axon with nodes of Ranvier, and axon terminals", { w: 480, h: 210 });
  })();
  FIGURES["nervous-system"] = [
    { section: "Key ideas", caption: "A neuron fires an all-or-none spike once its membrane potential reaches the threshold.", svg: apFig },
    { section: "Worked examples", caption: "Signals travel from the dendrites through the axon to the terminals, jumping between gaps in the myelin.", svg: neuronFig },
  ];

  const pcrFig = (() => {
    const step = (x, title, temp, desc) => rect(x, 60, 140, 110, "fg-fill-a", 10) + text(x + 70, 84, title, label("fg-ta", "middle", 13)) + text(x + 70, 110, temp, label("fg-tb", "middle", 18)) + text(x + 70, 134, desc, label("fg-t", "middle", 11));
    return FG.svg(
      step(20, "1. Denature", "95 °C", "strands separate") + step(170, "2. Anneal", "~55 °C", "primers bind") + step(320, "3. Extend", "72 °C", "Taq builds new strands") +
      arrow(162, 115, 168, 115, "fg-ink") + arrow(312, 115, 318, 115, "fg-ink") + path("M390,175 C390,215 90,215 90,178", "fg-c") + arrow(92, 182, 90, 176, "fg-c") +
      text(240, 28, "One PCR cycle (repeat 25–35 times)", label("fg-t", "middle", 14)) + text(240, 232, "each cycle doubles the target DNA: 1 → 2 → 4 → 8 … 2ⁿ", label("fg-tc", "middle", 13)),
      "The three steps of a PCR cycle: denaturing at 95 degrees, annealing primers at about 55 degrees, and extending with Taq polymerase at 72 degrees, repeated to double the DNA each time", { w: 480, h: 244 });
  })();
  const gelFig = (() => {
    const lanes = [["ladder", [30, 60, 100, 150, 220]], ["sample A", [60, 150]], ["sample B", [100, 220, 150]], ["sample C", [30]]];
    let inner = rect(60, 40, 360, 170, "fg-fill-a", 8) + text(240, 24, "negative (−) end: DNA starts in the wells", label("fg-tm", "middle", 11)) + text(240, 232, "positive (+) end", label("fg-tm", "middle", 11)) + text(50, 125, "↓ DNA moves", label("fg-tb", "end", 11));
    lanes.forEach(([n, bands], i) => {
      const x = 90 + i * 90;
      inner += rect(x - 20, 46, 40, 10, "fg-box", 2) + text(x, 222, n, label("fg-t", "middle", 11));
      bands.forEach((b) => { const y = 200 - (b / 220) * 120; inner += rect(x - 18, y, 36, 6, "fg-solid-b", 2); if (i === 0) inner += text(x - 24, y + 6, String(b * 10), label("fg-tm", "end", 9)); });
    });
    return FG.svg(inner + text(450, 130, "smaller", label("fg-ta", "start", 11)) + text(450, 146, "fragments", label("fg-ta", "start", 11)) + text(450, 162, "travel farther", label("fg-ta", "start", 11)), "A gel electrophoresis diagram with four lanes showing DNA bands, where smaller fragments travel farther from the wells toward the positive end", { w: 480, h: 244 });
  })();
  FIGURES.biotechnology = [
    { section: "Key ideas", caption: "PCR repeats heat–cool–warm cycles, doubling the target DNA each time.", svg: pcrFig },
    { section: "Worked examples", caption: "Gel electrophoresis sorts DNA by size: smaller fragments run farther toward the positive end.", svg: gelFig },
  ];

  const mmFig = (() => {
    const c = chart({ x: [0, 20], y: [0, 115], pad: { l: 44, r: 16, t: 16, b: 40 } });
    const f = (s) => (100 * s) / (2 + s);
    return c.wrap(c.axes({ xlabel: "substrate concentration [S]", ylabel: "rate v", origin: false, xticks: [[2, "Km"], [10], [18]], yticks: [[50, "½Vmax"], [100, "Vmax"]] }) + c.line(0, 100, 20, 100, "fg-grid", true) + c.line(0, 50, 2, 50, "fg-grid", true) + c.line(2, 0, 2, 50, "fg-grid", true) + c.curve(f, "fg-a") + c.curve((s) => (100 * s) / (6 + s), "fg-b") + c.point(2, 50) +
      c.text(19.8, 105, "Vmax = 100", label("fg-tm", "end", 12)) + c.text(19.8, 90, "no inhibitor: Km = 2", label("fg-ta", "end", 12)) + c.text(19.8, 72, "competitive inhibitor: larger apparent Km,", label("fg-tb", "end", 11)) + c.text(19.8, 63, "same Vmax", label("fg-tb", "end", 11)),
      "The Michaelis-Menten curve of reaction rate against substrate concentration, leveling off at Vmax, with and without a competitive inhibitor");
  })();
  const fitFig = FG.svg(
    path("M60,120 L60,70 L100,70 L100,100 L140,100 L140,70 L180,70 L180,120", "fg-fill-a") + text(120, 140, "enzyme", label("fg-ta", "middle", 13)) + text(120, 156, "active site", label("fg-tm", "middle", 11)) +
    poly([[100, 40], [140, 40], [140, 80], [120, 66], [100, 80]], "fg-fill-b") + text(120, 34, "substrate", label("fg-tb", "middle", 12)) + arrow(120, 92, 120, 100, "fg-ink") +
    text(330, 54, "1. Substrate binds the active site", label("fg-t", "start", 12)) + text(330, 80, "2. Enzyme adjusts its shape slightly", label("fg-t", "start", 12)) + text(330, 94, "   (induced fit), stressing the substrate", label("fg-tm", "start", 11)) + text(330, 120, "3. Products form and leave", label("fg-t", "start", 12)) + text(330, 146, "4. The enzyme is free to work again", label("fg-ta", "start", 12)) +
    text(240, 214, "Enzymes lower the activation energy; they are not used up", label("fg-tc", "middle", 13)),
    "An enzyme with an active site binding a substrate, adjusting its shape through induced fit, releasing products and being reused", { w: 480, h: 228 });
  FIGURES["enzymes-metabolism"] = [
    { section: "Key ideas", caption: "Enzyme rate rises with substrate and then saturates at Vmax; Km is the concentration for half of Vmax.", svg: mmFig },
    { section: "Worked examples", caption: "Induced fit: the enzyme closes slightly around its substrate, speeds up the reaction, then releases the products unchanged.", svg: fitFig },
  ];
})();
