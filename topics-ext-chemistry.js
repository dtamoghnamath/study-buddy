// Built-in topics: thermochemistry, organic chemistry, kinetics, electrochemistry.
(() => {
  const { chart, text, line, arrow, circle, rect, poly, path, ellipse } = FG;
  const PI = Math.PI;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "thermochemistry",
      subject: "Chemistry",
      stage: "Undergraduate",
      title: "Thermochemistry: Enthalpy, Hess's Law and Free Energy",
      keywords: ["thermochemistry", "enthalpy", "hess's law", "calorimetry", "exothermic", "endothermic", "gibbs free energy", "entropy", "heat of formation", "bond enthalpy", "spontaneity", "enthalpy of reaction", "heat of reaction"],
      theoryHeading: "Theory and derivations",
      intro: [
        "**Enthalpy** $H$ tracks heat at constant pressure. The change $\\Delta H$ is the heat a reaction releases or absorbs: **exothermic** reactions have $\\Delta H<0$ (heat out) and **endothermic** reactions have $\\Delta H>0$ (heat in).",
        "**Calorimetry** measures heat from a temperature change: $q=mc\\,\\Delta T$. The heat gained by the water equals the heat lost by the reaction, $q_{\\text{rxn}}=-q_{\\text{water}}$.",
        "**Hess's law:** $\\Delta H$ for a reaction is the same whether it happens in one step or several, because enthalpy is a state function.",
      ],
      key: [
        "**From formation enthalpies:**",
        "$$\\Delta H^\\circ_{\\text{rxn}}=\\sum\\Delta H^\\circ_f(\\text{products})-\\sum\\Delta H^\\circ_f(\\text{reactants})$$",
        "**Bond enthalpies:** $\\Delta H\\approx\\sum(\\text{bonds broken})-\\sum(\\text{bonds formed})$.",
        "**Gibbs free energy:** $\\Delta G=\\Delta H-T\\Delta S$. A reaction is spontaneous when $\\Delta G<0$.",
        "**Entropy** $S$ measures disorder (the number of arrangements). Gases and mixing have high entropy.",
      ],
      theory: [
        "**State functions** like $H$, $S$, and $G$ depend only on the current state. Heat and work depend on the path.",
        "**Spontaneity table:** $\\Delta H<0$ and $\\Delta S>0$ is always spontaneous, $\\Delta H>0$ and $\\Delta S<0$ never, and the other two cases depend on temperature.",
        "**Free energy and equilibrium:** $\\Delta G^\\circ=-RT\\ln K$, so a negative $\\Delta G^\\circ$ means products are favored.",
        "**Standard states.** $\\Delta H^\\circ_f$ of an element in its standard form is zero.",
      ],
      proofs: [
        "**Hess's law example.** $\\text{C}+\\text{O}_2\\to\\text{CO}_2$ has $\\Delta H=-393.5$ and $\\text{CO}+\\frac12\\text{O}_2\\to\\text{CO}_2$ has $-283.0$ kJ. Reversing the second and adding: $\\text{C}+\\frac12\\text{O}_2\\to\\text{CO}$ has $\\Delta H=-393.5+283.0=-110.5$ kJ.",
        "**Combustion of methane.** $\\Delta H^\\circ=[-393.5+2(-285.8)]-[-74.8+0]=-890.3$ kJ/mol.",
        "**Calorimetry.** $50\\ \\text{g}$ of water warming $5.0\\ \\text{K}$ absorbs $q=50\\cdot4.184\\cdot5.0\\approx1046\\ \\text{J}$, so the reaction released about $1.05$ kJ.",
        "**Free energy of ammonia synthesis.** $\\Delta H=-92$ kJ and $\\Delta S=-199$ J/K at $298$ K: $\\Delta G=-92-298(-0.199)=-32.7$ kJ, so it is spontaneous.",
        "**Crossover temperature.** The same reaction has $\\Delta G=0$ at $T=\\frac{\\Delta H}{\\Delta S}=\\frac{-92}{-0.199}\\approx462$ K, and is not spontaneous above that.",
        "**Melting ice.** $\\Delta H=+6.01$ kJ/mol and $\\Delta S=+22$ J/(mol K) give $\\Delta G=0$ at $T=\\frac{6010}{22}=273$ K, the melting point.",
      ],
      example: [
        "Burning $1$ mol of methane releases $890$ kJ: $\\text{CH}_4+2\\text{O}_2\\to\\text{CO}_2+2\\text{H}_2\\text{O}$, $\\Delta H=-890.3$ kJ.",
        "Dissolving ammonium nitrate in water absorbs heat ($\\Delta H>0$), which is why instant cold packs get cold.",
        "A reaction with $\\Delta H=+30$ kJ and $\\Delta S=+100$ J/K is spontaneous above $T=\\frac{30000}{100}=300$ K.",
      ],
      mistakes: [
        "Mixing up the sign: exothermic means negative $\\Delta H$.",
        "Forgetting to convert between kJ and J when combining $\\Delta H$ and $T\\Delta S$.",
        "Using the formation-enthalpy formula as reactants minus products.",
      ],
      formulas: [
        "$q=mc\\Delta T$",
        "$\\Delta H^\\circ=\\sum\\Delta H_f^\\circ(\\text{prod})-\\sum\\Delta H_f^\\circ(\\text{react})$",
        "$\\Delta G=\\Delta H-T\\Delta S$",
        "$\\Delta G^\\circ=-RT\\ln K$",
        "$T_{\\text{cross}}=\\frac{\\Delta H}{\\Delta S}$",
      ],
      deep: {
        intro: [
          "**Heat in daily life.** Hand warmers (exothermic) and cold packs (endothermic) are chemical reactions chosen for their $\\Delta H$.",
          "**Specific heat.** Water's high specific heat ($4.184\\ \\text{J/g K}$) lets it absorb a lot of heat with little temperature change.",
          "**Units.** $\\Delta H$ is usually in kJ per mole of reaction as written, and $\\Delta S$ in J per kelvin per mole.",
        ],
        key: [
          "**Scaling:** doubling a reaction's coefficients doubles $\\Delta H$. Reversing it flips the sign.",
          "**Phase changes:** $\\Delta H_{\\text{fus}}$ and $\\Delta H_{\\text{vap}}$ are positive, and the reverse processes release the same heat.",
          "**Entropy trends:** gas $>$ liquid $>$ solid, more moles of gas gives larger $S$, and dissolving solids generally raises $S$.",
        ],
        example: [
          "**Scaling.** If $\\text{H}_2+\\frac12\\text{O}_2\\to\\text{H}_2\\text{O}(l)$ has $\\Delta H=-285.8$ kJ, then $2\\text{H}_2+\\text{O}_2\\to2\\text{H}_2\\text{O}(l)$ has $-571.6$ kJ.",
          "**Bond enthalpy.** For $\\text{H}_2+\\text{Cl}_2\\to2\\text{HCl}$: broken $436+243=679$, formed $2(431)=862$, so $\\Delta H\\approx-183$ kJ.",
          "**Entropy.** $\\text{N}_2\\text{O}_4(g)\\to2\\text{NO}_2(g)$ has $\\Delta S>0$ because one mole of gas becomes two.",
        ],
        mistakes: [
          "Forgetting to flip the sign of $\\Delta H$ when reversing a reaction in Hess's law.",
          "Ignoring phases: $\\text{H}_2\\text{O}(l)$ and $\\text{H}_2\\text{O}(g)$ have different formation enthalpies.",
          "Assuming a negative $\\Delta H$ always means a spontaneous reaction. Entropy matters too.",
        ],
        formulas: [
          "reverse reaction: $\\Delta H\\to-\\Delta H$",
          "$\\Delta H\\approx\\sum D_{\\text{broken}}-\\sum D_{\\text{formed}}$",
          "$c_{\\text{water}}=4.184\\ \\text{J/(g K)}$",
        ],
      },
      quiz: [
        mc("Basics", "An exothermic reaction has", "$\\Delta H<0$", ["$\\Delta H>0$", "$\\Delta H=0$", "$\\Delta S<0$ always"], "Heat is released."),
        mc("Basics", "Hess's law relies on enthalpy being", "a state function", ["a path function", "zero", "always negative"], "It depends only on initial and final states."),
        mc("Key ideas", "A reaction is spontaneous when", "$\\Delta G<0$", ["$\\Delta H<0$ only", "$\\Delta S<0$", "$\\Delta G>0$"], "Free energy decreases."),
        mc("Key ideas", "$\\Delta G=$", "$\\Delta H-T\\Delta S$", ["$\\Delta H+T\\Delta S$", "$T\\Delta H-\\Delta S$", "$\\Delta H/T$"], "The Gibbs equation."),
        mc("Worked examples", "$\\text{C}+\\frac12\\text{O}_2\\to\\text{CO}$ has $\\Delta H$ (given $-393.5$ and $-283.0$ kJ)", "$-110.5$ kJ", ["$-676.5$ kJ", "$+110.5$ kJ", "$-393.5$ kJ"], "$-393.5-(-283.0)$."),
        mc("Worked examples", "$50\\ \\text{g}$ of water warming $5.0\\ \\text{K}$ absorbs about", "$1050\\ \\text{J}$", ["$250\\ \\text{J}$", "$52\\ \\text{J}$", "$10{,}000\\ \\text{J}$"], "$mc\\Delta T=50\\cdot4.184\\cdot5$."),
        mc("Worked examples", "A reaction with $\\Delta H=+30\\ \\text{kJ}$, $\\Delta S=+100\\ \\text{J/K}$ is spontaneous above", "$300\\ \\text{K}$", ["$30\\ \\text{K}$", "$3000\\ \\text{K}$", "$100\\ \\text{K}$"], "$T=\\frac{\\Delta H}{\\Delta S}$.", true),
        mc("Theory and derivations", "If $\\Delta H<0$ and $\\Delta S>0$, the reaction is", "spontaneous at all temperatures", ["never spontaneous", "spontaneous only when hot", "spontaneous only when cold"], "$\\Delta G$ is always negative."),
        mc("Theory and derivations", "$\\Delta G^\\circ=-RT\\ln K$ means a large $K$ gives", "a very negative $\\Delta G^\\circ$", ["a positive $\\Delta G^\\circ$", "$\\Delta G^\\circ=0$", "a small $\\Delta H$"], "Products are favored."),
        mc("Theory and derivations", "The standard enthalpy of formation of an element in its standard state is", "zero", ["one", "negative", "undefined"], "By definition.", true),
        mc("Common mistakes", "Reversing a reaction", "changes the sign of $\\Delta H$", ["leaves $\\Delta H$ the same", "doubles $\\Delta H$", "sets $\\Delta H$ to zero"], "The same heat is absorbed instead of released."),
        mc("Common mistakes", "A negative $\\Delta H$ alone", "does not guarantee spontaneity", ["guarantees spontaneity", "means $\\Delta S<0$", "means $K<1$"], "Entropy and temperature also matter."),
        mc("Common mistakes", "When combining $\\Delta H$ (kJ) and $T\\Delta S$, you must", "use the same energy units", ["convert $T$ to Celsius", "ignore $\\Delta S$", "multiply by $R$"], "kJ versus J is a common slip.", true),
        mc("Quick reference", "$q=$", "$mc\\Delta T$", ["$mc/\\Delta T$", "$m\\Delta T$", "$c\\Delta T$"], "Heat from a temperature change."),
        mc("Quick reference", "$\\Delta H^\\circ_{\\text{rxn}}=$", "products minus reactants (of $\\Delta H_f^\\circ$)", ["reactants minus products", "products plus reactants", "products times reactants"], "The formation-enthalpy rule."),
      ],
    },
    {
      id: "organic-chemistry",
      subject: "Chemistry",
      stage: "Undergraduate",
      title: "Organic Chemistry: Hydrocarbons and Functional Groups",
      keywords: ["organic chemistry", "hydrocarbons", "alkane", "alkene", "alkyne", "functional groups", "alcohol", "carboxylic acid", "ester", "isomers", "iupac naming", "benzene", "markovnikov", "carbon compounds", "chirality", "esterification"],
      theoryHeading: "Theory and evidence",
      intro: [
        "**Organic chemistry** is the chemistry of carbon compounds. Carbon forms four bonds and can bond to itself in chains, rings, and branches, so it makes an enormous variety of molecules.",
        "**Hydrocarbons** contain only carbon and hydrogen: **alkanes** (all single bonds, $\\text{C}_n\\text{H}_{2n+2}$), **alkenes** (a double bond, $\\text{C}_n\\text{H}_{2n}$), and **alkynes** (a triple bond, $\\text{C}_n\\text{H}_{2n-2}$).",
        "**Functional groups** are specific atom groups that give molecules their characteristic reactions.",
      ],
      key: [
        "**Naming stems:** meth- ($1$ carbon), eth- ($2$), prop- ($3$), but- ($4$), pent- ($5$), hex- ($6$).",
        "**Common groups:** alcohol $-\\text{OH}$, aldehyde $-\\text{CHO}$, ketone $\\text{C=O}$ inside a chain, carboxylic acid $-\\text{COOH}$, amine $-\\text{NH}_2$, ester $-\\text{COO}-$.",
        "**Isomers** have the same molecular formula but different structures.",
        "**Reactions:** combustion, addition (across a double bond), substitution (replacing an atom), and esterification (acid $+$ alcohol $\\to$ ester $+$ water).",
        "**Boiling points** rise with chain length, and are much higher for molecules that hydrogen bond (alcohols, acids).",
      ],
      theory: [
        "**Hybridization.** Single-bonded carbon is $sp^3$ (tetrahedral, $109.5^\\circ$), double-bonded is $sp^2$ (planar, $120^\\circ$), and triple-bonded is $sp$ (linear, $180^\\circ$).",
        "**Chirality.** A carbon with four different groups has two mirror-image forms (enantiomers) that can have different biological effects.",
        "**Mechanisms.** In $S_N2$ a nucleophile attacks as the leaving group departs, in one step. In $S_N1$ the leaving group leaves first, forming a carbocation.",
        "**Aromaticity.** Benzene's six delocalized $\\pi$ electrons make it unusually stable, so it undergoes substitution rather than addition.",
      ],
      proofs: [
        "**Why alkanes are $\\text{C}_n\\text{H}_{2n+2}$.** A chain of $n$ carbons has $n-1$ C-C bonds, using $2(n-1)$ of the $4n$ bonding sites. The remaining $4n-2(n-1)=2n+2$ sites hold hydrogens.",
        "**Isomers of $\\text{C}_4\\text{H}_{10}$.** Both butane (a straight chain) and isobutane (a branched chain) have the formula $\\text{C}_4\\text{H}_{10}$ but different properties, so isomerism is real.",
        "**Evidence for hydrogen bonding.** Ethanol ($\\text{C}_2\\text{H}_5\\text{OH}$) boils at $78^\\circ$C while ethane boils at $-89^\\circ$C. The $-\\text{OH}$ group forms hydrogen bonds between molecules.",
        "**Degrees of unsaturation.** $\\frac{2C+2-H}{2}$ counts rings and double bonds. For benzene $\\text{C}_6\\text{H}_6$ it is $\\frac{14-6}{2}=4$: one ring and three double bonds.",
        "**Markovnikov's rule.** In adding HBr to propene, H attaches to the carbon that already has more hydrogens, giving the more stable carbocation and mostly $2$-bromopropane.",
        "**Balancing combustion.** $2\\text{C}_2\\text{H}_6+7\\text{O}_2\\to4\\text{CO}_2+6\\text{H}_2\\text{O}$: C $4=4$, H $12=12$, O $14=8+6$.",
      ],
      example: [
        "$\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH}_3$ is butane, $\\text{CH}_3\\text{CH}_2\\text{OH}$ is ethanol, and $\\text{CH}_3\\text{COOH}$ is ethanoic (acetic) acid.",
        "Adding bromine to ethene: $\\text{CH}_2{=}\\text{CH}_2+\\text{Br}_2\\to\\text{CH}_2\\text{Br}\\text{CH}_2\\text{Br}$, which decolorizes bromine water (a test for double bonds).",
        "Esterification: ethanoic acid $+$ ethanol $\\to$ ethyl ethanoate $+$ water, the sweet smell of many fruits.",
      ],
      mistakes: [
        "Counting the chain length wrongly, so naming the wrong stem. Use the longest continuous carbon chain.",
        "Forgetting that carbon always has four bonds when drawing structures.",
        "Confusing structural isomers with the same molecule drawn in a different orientation.",
      ],
      formulas: [
        "alkane $\\text{C}_n\\text{H}_{2n+2}$; alkene $\\text{C}_n\\text{H}_{2n}$; alkyne $\\text{C}_n\\text{H}_{2n-2}$",
        "stems: meth, eth, prop, but, pent, hex",
        "$-\\text{OH}$ alcohol; $-\\text{COOH}$ acid; $-\\text{NH}_2$ amine",
        "acid $+$ alcohol $\\to$ ester $+$ water",
        "degrees of unsaturation $=\\frac{2C+2-H}{2}$",
      ],
      deep: {
        intro: [
          "**Why carbon.** Carbon's four bonds, moderate electronegativity, and strong C-C bonds let it build chains and rings of any size.",
          "**Everywhere.** Fuels, plastics, medicines, foods, and all living things are made of organic compounds.",
          "**Drawing structures.** Skeletal drawings show carbon at each corner and omit hydrogens attached to carbon.",
        ],
        key: [
          "**Naming:** pick the longest chain, number from the end nearest a substituent or functional group, and list substituents alphabetically.",
          "**Alcohol oxidation:** primary alcohols oxidize to aldehydes and then acids, and secondary alcohols to ketones.",
          "**Polymers:** addition polymers like polyethylene form by joining many alkene units.",
        ],
        example: [
          "**Naming.** A five-carbon chain with a methyl group on carbon $2$ is $2$-methylpentane.",
          "**Oxidation.** Ethanol oxidizes to ethanal and then to ethanoic acid (how wine becomes vinegar).",
          "**Polymer.** Many $\\text{CH}_2{=}\\text{CH}_2$ units join to make polyethylene, $(\\text{CH}_2\\text{CH}_2)_n$.",
        ],
        mistakes: [
          "Naming from the wrong end of the chain, which gives larger locants.",
          "Assuming all alcohols oxidize the same way. The type of alcohol matters.",
          "Confusing addition (alkenes) with substitution (alkanes).",
        ],
        formulas: [
          "primary alcohol $\\to$ aldehyde $\\to$ acid",
          "secondary alcohol $\\to$ ketone",
          "monomer $\\to$ polymer by addition",
        ],
      },
      quiz: [
        mc("Basics", "How many bonds does carbon form?", "$4$", ["$2$", "$3$", "$6$"], "Carbon is tetravalent."),
        mc("Basics", "An alkane has the general formula", "$\\text{C}_n\\text{H}_{2n+2}$", ["$\\text{C}_n\\text{H}_{2n}$", "$\\text{C}_n\\text{H}_{2n-2}$", "$\\text{C}_n\\text{H}_n$"], "All single bonds."),
        mc("Key ideas", "The stem for four carbons is", "but-", ["prop-", "pent-", "eth-"], "Meth, eth, prop, but."),
        mc("Key ideas", "The functional group of a carboxylic acid is", "$-\\text{COOH}$", ["$-\\text{OH}$", "$-\\text{NH}_2$", "$\\text{C=O}$ only"], "Carbonyl plus hydroxyl."),
        mc("Worked examples", "$\\text{CH}_3\\text{CH}_2\\text{OH}$ is", "ethanol", ["ethane", "ethanal", "methanol"], "Two carbons with an $-\\text{OH}$."),
        mc("Worked examples", "Bromine water is decolorized by", "an alkene", ["an alkane", "water", "an ester"], "Addition across the double bond."),
        mc("Worked examples", "Acid $+$ alcohol makes", "an ester and water", ["a ketone", "an amine", "an alkane"], "Esterification.", true),
        mc("Theory and evidence", "A carbon in a double bond is", "$sp^2$ hybridized", ["$sp^3$", "$sp$", "$d^2sp^3$"], "Trigonal planar."),
        mc("Theory and evidence", "Ethanol boils much higher than ethane because of", "hydrogen bonding", ["a longer chain", "ionic bonds", "lower mass"], "The $-\\text{OH}$ group."),
        mc("Theory and evidence", "Markovnikov's rule says H adds to the carbon that", "already has more hydrogens", ["has fewer hydrogens", "is at the end", "has a halogen"], "It gives the more stable carbocation.", true),
        mc("Common mistakes", "Name an alkane using", "the longest continuous carbon chain", ["the first chain drawn", "the shortest chain", "the branched part"], "Then number from the nearest substituent."),
        mc("Common mistakes", "Butane and isobutane are", "isomers", ["the same molecule", "different elements", "polymers"], "Same formula, different structure."),
        mc("Common mistakes", "Alkenes typically undergo", "addition reactions", ["substitution only", "no reactions", "combustion only"], "The double bond opens.", true),
        mc("Quick reference", "Alkene general formula:", "$\\text{C}_n\\text{H}_{2n}$", ["$\\text{C}_n\\text{H}_{2n+2}$", "$\\text{C}_n\\text{H}_{2n-2}$", "$\\text{C}_n\\text{H}_{n}$"], "One double bond."),
        mc("Quick reference", "Degrees of unsaturation $=$", "$\\frac{2C+2-H}{2}$", ["$\\frac{C+H}{2}$", "$2C-H$", "$\\frac{H}{2}$"], "Counts rings and $\\pi$ bonds."),
      ],
    },
    {
      id: "chemical-kinetics",
      subject: "Chemistry",
      stage: "Undergraduate",
      title: "Chemical Kinetics: Rate Laws and Activation Energy",
      keywords: ["chemical kinetics", "kinetics", "rate law", "reaction rate", "reaction order", "half-life", "arrhenius equation", "activation energy", "rate constant", "collision theory", "rate determining step", "reaction mechanism", "initial rates", "integrated rate law"],
      theoryHeading: "Theory and derivations",
      intro: [
        "**Chemical kinetics** studies how fast reactions go. The **rate law** relates rate to concentrations: $\\text{rate}=k[A]^m[B]^n$, where $k$ is the rate constant and $m$, $n$ are the **orders**, found by experiment.",
        "The **overall order** is $m+n$. A first-order reaction's rate is proportional to one concentration.",
        "**Collision theory:** reactions occur when molecules collide with enough energy (the **activation energy** $E_a$) and the right orientation.",
      ],
      key: [
        "**Integrated rate laws:** zero order $[A]=[A]_0-kt$, first order $\\ln[A]=\\ln[A]_0-kt$, second order $\\frac1{[A]}=\\frac1{[A]_0}+kt$.",
        "**First-order half-life:** $t_{1/2}=\\frac{\\ln2}{k}$, independent of the starting concentration.",
        "**Arrhenius equation:**",
        "$$k=Ae^{-E_a/RT}$$",
        "**Method of initial rates:** compare experiments that change one concentration at a time.",
        "**Mechanisms:** a reaction proceeds through elementary steps, and the slowest (rate-determining) step controls the rate.",
      ],
      theory: [
        "**Catalysts** provide a path with lower activation energy, raising $k$ without being consumed and without changing equilibrium.",
        "**Elementary steps** have orders equal to their molecularity, unlike overall reactions where orders must be measured.",
        "**Temperature.** A rise of about $10$ K often roughly doubles the rate, because more molecules exceed $E_a$.",
        "**Pseudo-first-order.** If one reactant is in large excess, its concentration is nearly constant and the reaction behaves as first order in the other.",
      ],
      proofs: [
        "**First-order integration.** $\\frac{d[A]}{dt}=-k[A]$ separates to $\\frac{d[A]}{[A]}=-k\\,dt$. Integrating gives $\\ln[A]=\\ln[A]_0-kt$.",
        "**Half-life.** At $t_{1/2}$, $[A]=\\frac{[A]_0}{2}$, so $\\ln\\frac12=-kt_{1/2}$ and $t_{1/2}=\\frac{\\ln2}{k}$.",
        "**Initial rates.** If doubling $[A]$ doubles the rate and doubling $[B]$ quadruples it, the orders are $1$ and $2$, so $\\text{rate}=k[A][B]^2$.",
        "**Arrhenius two-point form.** Taking logs, $\\ln k=\\ln A-\\frac{E_a}{RT}$. Subtracting at two temperatures: $\\ln\\frac{k_2}{k_1}=-\\frac{E_a}{R}\\left(\\frac1{T_2}-\\frac1{T_1}\\right)$.",
        "**A worked case.** $E_a=50$ kJ/mol, $T$ from $300$ to $310$ K: $\\ln\\frac{k_2}{k_1}=\\frac{50000}{8.314}\\left(\\frac1{300}-\\frac1{310}\\right)\\approx0.647$, so $k$ rises by a factor of $e^{0.647}\\approx1.9$.",
        "**Why a plot of $\\ln k$ versus $\\frac1T$ is a line.** The Arrhenius equation in log form has the shape $y=b+mx$ with slope $-\\frac{E_a}{R}$.",
      ],
      example: [
        "A first-order reaction with $k=0.0231\\ \\text{min}^{-1}$ has $t_{1/2}=\\frac{0.693}{0.0231}=30\\ \\text{min}$. After $90$ min (three half-lives) $\\frac18$ remains.",
        "If a rate law is $\\text{rate}=k[A]^2$ and $[A]$ triples, the rate increases by a factor of $9$.",
        "With $E_a=50$ kJ/mol, warming from $300$ to $310$ K nearly doubles the rate.",
      ],
      mistakes: [
        "Writing the rate law from the balanced equation's coefficients. Orders must be found experimentally (unless the step is elementary).",
        "Forgetting that the half-life of a first-order reaction is constant, but not for zero or second order.",
        "Using Celsius in the Arrhenius equation.",
      ],
      formulas: [
        "$\\text{rate}=k[A]^m[B]^n$",
        "first order: $\\ln[A]=\\ln[A]_0-kt$",
        "$t_{1/2}=\\frac{\\ln2}{k}$ (first order)",
        "$k=Ae^{-E_a/RT}$",
        "$\\ln\\frac{k_2}{k_1}=-\\frac{E_a}{R}\\left(\\frac1{T_2}-\\frac1{T_1}\\right)$",
      ],
      deep: {
        intro: [
          "**Rate versus equilibrium.** Thermodynamics says whether a reaction can happen, and kinetics says how fast. Diamond turning into graphite is favorable but extremely slow.",
          "**Measuring rate.** Rates come from how a concentration changes with time, and the units of $k$ depend on the overall order.",
          "**Ways to speed up a reaction:** raise the temperature, raise concentrations, add a catalyst, or increase surface area.",
        ],
        key: [
          "**Units of $k$:** zero order $\\text{M/s}$, first order $\\text{s}^{-1}$, second order $\\text{M}^{-1}\\text{s}^{-1}$.",
          "**Linearizing:** plot $[A]$ vs $t$ (zero order), $\\ln[A]$ vs $t$ (first), or $\\frac1{[A]}$ vs $t$ (second). The straight line identifies the order.",
          "**Enzymes** are biological catalysts, and their rates saturate at high substrate concentration.",
        ],
        example: [
          "**Identifying order.** A plot of $\\ln[A]$ against time that is linear with slope $-0.05\\ \\text{s}^{-1}$ means first order with $k=0.05\\ \\text{s}^{-1}$.",
          "**Surface area.** Powdered zinc reacts with acid faster than a lump because more surface is exposed.",
          "**Second-order half-life.** It grows as the concentration falls: $t_{1/2}=\\frac{1}{k[A]_0}$.",
        ],
        mistakes: [
          "Thinking a catalyst changes the equilibrium constant.",
          "Assuming the rate-determining step is always the first step.",
          "Forgetting that rate constants change with temperature.",
        ],
        formulas: [
          "second order: $t_{1/2}=\\frac{1}{k[A]_0}$",
          "zero order: $t_{1/2}=\\frac{[A]_0}{2k}$",
          "units of $k$ for order $n$: $\\text{M}^{1-n}\\text{s}^{-1}$",
        ],
      },
      quiz: [
        mc("Basics", "The rate constant $k$ in a rate law", "depends on temperature", ["depends on concentration", "is always $1$", "is the same as $K$"], "$k=Ae^{-E_a/RT}$."),
        mc("Basics", "Reaction orders are determined", "experimentally", ["from the coefficients", "from the formula weights", "by guessing"], "Unless the step is elementary."),
        mc("Key ideas", "The half-life of a first-order reaction is", "$\\frac{\\ln2}{k}$", ["$\\frac{1}{k}$", "$\\frac{[A]_0}{2k}$", "$k\\ln2$"], "Independent of $[A]_0$."),
        mc("Key ideas", "A catalyst speeds up a reaction by", "lowering the activation energy", ["changing the equilibrium constant", "raising the temperature", "being consumed"], "A new pathway."),
        mc("Worked examples", "A first-order reaction with $k=0.0231\\ \\text{min}^{-1}$ has a half-life of", "$30\\ \\text{min}$", ["$3\\ \\text{min}$", "$0.02\\ \\text{min}$", "$60\\ \\text{min}$"], "$\\frac{0.693}{0.0231}$."),
        mc("Worked examples", "If $\\text{rate}=k[A]^2$ and $[A]$ triples, the rate", "increases by a factor of $9$", ["triples", "doubles", "stays the same"], "$3^2$."),
        mc("Worked examples", "After three half-lives of a first-order reaction, the fraction left is", "$\\frac18$", ["$\\frac13$", "$\\frac12$", "$\\frac16$"], "$\\left(\\frac12\\right)^3$.", true),
        mc("Theory and derivations", "A plot of $\\ln k$ against $\\frac1T$ has slope", "$-\\frac{E_a}{R}$", ["$\\frac{E_a}{R}$", "$-A$", "$RT$"], "From the log form of Arrhenius."),
        mc("Theory and derivations", "The rate-determining step is", "the slowest elementary step", ["the first step", "the fastest step", "the last step"], "It limits the overall rate."),
        mc("Theory and derivations", "A catalyst does not change", "the equilibrium constant", ["the rate", "the activation energy", "the mechanism"], "It speeds both directions equally.", true),
        mc("Common mistakes", "A rate law's orders", "are not read from the balanced equation", ["equal the coefficients", "are always $1$", "are always $2$"], "Measure them."),
        mc("Common mistakes", "Which reaction order has a constant half-life?", "first order", ["zero order", "second order", "all orders"], "$t_{1/2}=\\frac{\\ln2}{k}$."),
        mc("Common mistakes", "In the Arrhenius equation $T$ must be in", "kelvins", ["Celsius", "Fahrenheit", "any unit"], "An absolute scale."),
        mc("Quick reference", "First-order integrated law:", "$\\ln[A]=\\ln[A]_0-kt$", ["$[A]=[A]_0-kt$", "$\\frac1{[A]}=\\frac1{[A]_0}+kt$", "$[A]=[A]_0e^{kt}$"], "A straight line of $\\ln[A]$ vs $t$."),
        mc("Quick reference", "Arrhenius equation:", "$k=Ae^{-E_a/RT}$", ["$k=Ae^{E_a/RT}$", "$k=A\\ln\\frac{E_a}{RT}$", "$k=AE_a/RT$"], "Larger $E_a$ means a smaller $k$."),
      ],
    },
    {
      id: "electrochemistry",
      subject: "Chemistry",
      stage: "Undergraduate",
      title: "Electrochemistry: Redox, Cells and the Nernst Equation",
      keywords: ["electrochemistry", "redox", "galvanic cell", "voltaic cell", "electrolytic cell", "cell potential", "standard reduction potential", "nernst equation", "electrolysis", "battery", "oxidation", "reduction", "anode", "cathode", "faraday's laws"],
      theoryHeading: "Theory and derivations",
      intro: [
        "**Redox** reactions transfer electrons. **Oxidation** is loss of electrons and **reduction** is gain (remember OIL RIG: Oxidation Is Loss, Reduction Is Gain).",
        "A **galvanic (voltaic) cell** uses a spontaneous redox reaction to produce electricity. Oxidation occurs at the **anode** and reduction at the **cathode**, and electrons flow from anode to cathode through the wire. A **salt bridge** completes the circuit with ions.",
        "An **electrolytic cell** uses electrical energy to force a non-spontaneous reaction.",
      ],
      key: [
        "**Cell potential:** $E^\\circ_{\\text{cell}}=E^\\circ_{\\text{cathode}}-E^\\circ_{\\text{anode}}$, using standard reduction potentials. A positive $E^\\circ_{\\text{cell}}$ means a spontaneous reaction.",
        "**Free energy:** $\\Delta G^\\circ=-nFE^\\circ$, where $F=96{,}485\\ \\text{C/mol}$ is Faraday's constant.",
        "**Nernst equation** (at $25^\\circ$C):",
        "$$E=E^\\circ-\\frac{0.0592}{n}\\log Q$$",
        "**Electrolysis:** the mass deposited is $m=\\frac{It}{nF}M$ for current $I$, time $t$, and molar mass $M$.",
      ],
      theory: [
        "**Relation to equilibrium.** At equilibrium $E=0$ and $Q=K$, so $E^\\circ=\\frac{0.0592}{n}\\log K$.",
        "**Standard hydrogen electrode.** By convention $E^\\circ=0\\ \\text{V}$ for $2\\text{H}^++2e^-\\to\\text{H}_2$, and all other potentials are measured against it.",
        "**Concentration cells.** Two half-cells of the same metal at different concentrations produce a voltage from the Nernst term alone.",
        "**Batteries and fuel cells.** A battery stores its reactants, while a fuel cell is supplied continuously. Corrosion is an unwanted galvanic reaction.",
      ],
      proofs: [
        "**Free energy and voltage.** Moving $n$ moles of electrons through a potential difference $E$ does work $nFE$, and the maximum useful work equals $-\\Delta G$, so $\\Delta G^\\circ=-nFE^\\circ$.",
        "**The Zn-Cu cell.** $E^\\circ=0.34-(-0.76)=1.10$ V. With $n=2$: $\\Delta G^\\circ=-2(96485)(1.10)\\approx-212$ kJ/mol.",
        "**Nernst example.** With $[\\text{Zn}^{2+}]=1$ M and $[\\text{Cu}^{2+}]=0.01$ M, $Q=\\frac{1}{0.01}=100$ and $E=1.10-\\frac{0.0592}{2}\\log100=1.04$ V.",
        "**The equilibrium constant from $E^\\circ$.** $\\log K=\\frac{nE^\\circ}{0.0592}=\\frac{2(1.10)}{0.0592}\\approx37$, so $K\\approx10^{37}$: the reaction goes essentially to completion.",
        "**Electrolysis of copper.** $2.0\\ \\text{A}$ for $30$ min passes $3600\\ \\text{C}$, which is $0.0373$ mol of electrons and $0.0187$ mol of $\\text{Cu}$, or $1.19\\ \\text{g}$.",
        "**Why the Nernst correction appears.** $\\Delta G=\\Delta G^\\circ+RT\\ln Q$, and dividing by $-nF$ gives $E=E^\\circ-\\frac{RT}{nF}\\ln Q$.",
      ],
      example: [
        "In a Zn-Cu cell, zinc is oxidized ($\\text{Zn}\\to\\text{Zn}^{2+}+2e^-$) at the anode and $\\text{Cu}^{2+}$ is reduced at the cathode, giving $1.10$ V.",
        "Electrolysis of molten NaCl produces sodium at the cathode and chlorine at the anode.",
        "Silver ($E^\\circ=+0.80$ V) is reduced more easily than zinc ($-0.76$ V), so $\\text{Zn}$ reduces $\\text{Ag}^+$.",
      ],
      mistakes: [
        "Mixing up anode and cathode: oxidation is always at the anode, reduction at the cathode.",
        "Multiplying $E^\\circ$ by the stoichiometric coefficient. Potentials are intensive and do not scale.",
        "Subtracting potentials in the wrong order. It is cathode minus anode.",
      ],
      formulas: [
        "$E^\\circ_{\\text{cell}}=E^\\circ_{\\text{cat}}-E^\\circ_{\\text{an}}$",
        "$\\Delta G^\\circ=-nFE^\\circ$",
        "$E=E^\\circ-\\frac{0.0592}{n}\\log Q$",
        "$F=96{,}485\\ \\text{C/mol}$",
        "$m=\\frac{It}{nF}M$",
      ],
      deep: {
        intro: [
          "**Everyday redox.** Rusting, batteries, bleaching, and cellular respiration are all redox reactions.",
          "**Oxidation numbers** track electrons: in $\\text{Zn}\\to\\text{Zn}^{2+}$, zinc goes from $0$ to $+2$ (oxidized).",
          "**Half-reactions.** Splitting a redox reaction into oxidation and reduction halves makes it easier to balance.",
        ],
        key: [
          "**Reading the table:** the higher (more positive) the reduction potential, the stronger the oxidizing agent. The lower, the stronger the reducing agent.",
          "**Balancing in acid:** balance atoms other than O and H, then O with $\\text{H}_2\\text{O}$, H with $\\text{H}^+$, and finally charge with electrons.",
          "**Rechargeable batteries** run the cell reaction backward by applying a voltage.",
        ],
        example: [
          "**Predicting.** Will $\\text{Cu}$ reduce $\\text{Zn}^{2+}$? $E^\\circ=-0.76-0.34=-1.10$ V, negative, so no.",
          "**Electrons transferred.** For $\\text{Cu}^{2+}+2e^-\\to\\text{Cu}$, depositing $1$ mol of Cu needs $2F\\approx193{,}000$ C.",
          "**Lead-acid battery.** A car battery has six cells of about $2$ V each, giving $12$ V.",
        ],
        mistakes: [
          "Forgetting to balance electrons before adding half-reactions.",
          "Assuming a more concentrated solution always gives a higher voltage regardless of the reaction quotient.",
          "Confusing the sign convention between galvanic (anode negative) and electrolytic cells (anode positive).",
        ],
        formulas: [
          "$2F\\approx193{,}000$ C per mole of $\\text{Cu}$",
          "higher $E^\\circ$ $\\Rightarrow$ better oxidizing agent",
          "galvanic cell: anode $-$, cathode $+$",
        ],
      },
      quiz: [
        mc("Basics", "Oxidation is", "loss of electrons", ["gain of electrons", "gain of protons", "loss of neutrons"], "OIL RIG."),
        mc("Basics", "Reduction occurs at the", "cathode", ["anode", "salt bridge", "wire"], "Always the cathode."),
        mc("Key ideas", "A galvanic cell's reaction is spontaneous when $E^\\circ_{\\text{cell}}$ is", "positive", ["negative", "zero", "undefined"], "Equivalent to $\\Delta G<0$."),
        mc("Key ideas", "$E^\\circ_{\\text{cell}}=$", "$E^\\circ_{\\text{cathode}}-E^\\circ_{\\text{anode}}$", ["$E^\\circ_{\\text{anode}}-E^\\circ_{\\text{cathode}}$", "$E^\\circ_{\\text{cathode}}+E^\\circ_{\\text{anode}}$", "$E^\\circ_{\\text{cathode}}\\cdot E^\\circ_{\\text{anode}}$"], "Using reduction potentials."),
        mc("Worked examples", "The standard potential of a Zn-Cu cell ($0.34$ and $-0.76$ V) is", "$1.10$ V", ["$-1.10$ V", "$0.42$ V", "$0.76$ V"], "$0.34-(-0.76)$."),
        mc("Worked examples", "Will $\\text{Cu}$ metal reduce $\\text{Zn}^{2+}$?", "No, $E^\\circ_{\\text{cell}}=-1.10$ V", ["Yes", "Only when hot", "Only with a catalyst"], "A negative cell potential."),
        mc("Worked examples", "A $2.0\\ \\text{A}$ current for $30$ min deposits about how much copper?", "$1.2\\ \\text{g}$", ["$12\\ \\text{g}$", "$0.12\\ \\text{g}$", "$63.5\\ \\text{g}$"], "$\\frac{3600}{2\\cdot96485}\\cdot63.5$.", true),
        mc("Theory and derivations", "$\\Delta G^\\circ=$", "$-nFE^\\circ$", ["$nFE^\\circ$", "$-E^\\circ/nF$", "$-nE^\\circ$"], "Electrical work equals free energy."),
        mc("Theory and derivations", "At equilibrium the cell potential $E$ equals", "zero", ["$E^\\circ$", "one", "infinite"], "$Q=K$, so a dead battery."),
        mc("Theory and derivations", "The Nernst equation adjusts $E^\\circ$ for", "the concentrations (through $Q$)", ["the electrode size", "the wire length", "the salt bridge"], "$E=E^\\circ-\\frac{0.0592}{n}\\log Q$.", true),
        mc("Common mistakes", "Oxidation always happens at the", "anode", ["cathode", "salt bridge", "voltmeter"], "A mnemonic: An Ox, Red Cat."),
        mc("Common mistakes", "When doubling a half-reaction's coefficients, $E^\\circ$", "does not change", ["doubles", "halves", "becomes zero"], "Potential is intensive."),
        mc("Common mistakes", "In a galvanic cell, electrons flow from", "anode to cathode", ["cathode to anode", "through the salt bridge", "nowhere"], "Through the external wire.", true),
        mc("Quick reference", "$F=$", "$96{,}485\\ \\text{C/mol}$", ["$6.02\\times10^{23}$", "$8.314$", "$0.0592$"], "Charge of one mole of electrons."),
        mc("Quick reference", "The Nernst equation at $25^\\circ$C is", "$E=E^\\circ-\\frac{0.0592}{n}\\log Q$", ["$E=E^\\circ+\\log Q$", "$E=\\frac{E^\\circ}{n}$", "$E=E^\\circ Q$"], "The $0.0592$ comes from $\\frac{RT\\ln10}{F}$."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const enthalpyFig = (() => {
    const panel = (x0, title, exo) => {
      const hi = exo ? 60 : 140, lo = exo ? 140 : 60;
      return `<g transform="translate(${x0},0)">` + line(30, 30, 30, 200, "fg-axis") + line(30, 200, 200, 200, "fg-axis") + text(18, 30, "H", label("fg-tm", "end", 12)) +
        line(50, hi, 100, hi, "fg-ink") + line(120, lo, 180, lo, "fg-ink") + path(`M100,${hi} C108,${hi} 112,${lo} 120,${lo}`, "fg-a") + arrow(110, hi + (exo ? 4 : -4), 110, lo + (exo ? -4 : 4), exo ? "fg-b" : "fg-c") +
        text(75, hi + (exo ? -8 : 18), "reactants", label("fg-t", "middle", 11)) + text(150, lo + (exo ? 18 : -8), "products", label("fg-t", "middle", 11)) +
        text(114, (hi + lo) / 2 + 4, exo ? "ΔH < 0" : "ΔH > 0", label(exo ? "fg-tb" : "fg-tc", "start", 13)) + text(115, 18, title, label("fg-ta", "middle", 14)) + text(115, 222, exo ? "heat released (hand warmer)" : "heat absorbed (cold pack)", label("fg-tm", "middle", 11)) + "</g>";
    };
    return FG.svg(panel(0, "Exothermic", true) + panel(240, "Endothermic", false), "Two enthalpy diagrams: an exothermic reaction where products are lower in energy than reactants, and an endothermic reaction where products are higher", { w: 480, h: 232 });
  })();
  const hessFig = FG.svg(
    rect(50, 150, 90, 36, "fg-fill-a", 8) + text(95, 173, "C + O₂", label("fg-t", "middle", 14)) + rect(190, 150, 100, 36, "fg-fill-b", 8) + text(240, 173, "CO + ½O₂", label("fg-t", "middle", 14)) + rect(340, 150, 90, 36, "fg-fill-c", 8) + text(385, 173, "CO₂", label("fg-t", "middle", 14)) +
    arrow(140, 168, 188, 168, "fg-ink") + arrow(290, 168, 338, 168, "fg-ink") + text(164, 148, "−110.5", label("fg-tb", "middle", 11)) + text(314, 148, "−283.0", label("fg-tb", "middle", 11)) +
    path("M95,148 C95,60 385,60 385,148", "fg-a") + arrow(380, 138, 385, 148, "fg-a") + text(240, 56, "−393.5 kJ (direct path)", label("fg-ta", "middle", 13)) +
    text(240, 214, "Two-step path: −110.5 + (−283.0) = −393.5 kJ, the same total", label("fg-t", "middle", 12)) + text(240, 236, "Hess's law: ΔH depends only on start and finish", label("fg-tm", "middle", 12)),
    "A Hess's law diagram showing carbon and oxygen reaching carbon dioxide directly or through carbon monoxide, with the enthalpy changes adding to the same total", { w: 480, h: 250 });
  FIGURES.thermochemistry = [
    { section: "Key ideas", caption: "Exothermic reactions release heat (ΔH < 0); endothermic reactions absorb it (ΔH > 0).", svg: enthalpyFig },
    { section: "Worked examples", caption: "Hess's law: any route between the same start and finish has the same total ΔH.", svg: hessFig },
  ];

  const structures = (() => {
    const atom = (x, y, s, cls = "fg-fill-a") => circle(x, y, 13, cls) + text(x, y + 5, s, label("fg-t", "middle", 13));
    const bond = (x1, y1, x2, y2) => line(x1, y1, x2, y2, "fg-ink");
    const methane = atom(60, 90, "C") + atom(60, 50, "H", "fg-fill-b") + atom(60, 130, "H", "fg-fill-b") + atom(20, 90, "H", "fg-fill-b") + atom(100, 90, "H", "fg-fill-b") + bond(60, 77, 60, 63) + bond(60, 103, 60, 117) + bond(47, 90, 33, 90) + bond(73, 90, 87, 90) + text(60, 165, "methane CH₄", label("fg-tm", "middle", 11)) + text(60, 181, "single bonds", label("fg-ta", "middle", 11));
    const ethene = atom(185, 90, "C") + atom(235, 90, "C") + line(198, 86, 222, 86, "fg-ink") + line(198, 94, 222, 94, "fg-ink") + atom(165, 60, "H", "fg-fill-b") + atom(165, 120, "H", "fg-fill-b") + atom(255, 60, "H", "fg-fill-b") + atom(255, 120, "H", "fg-fill-b") + bond(177, 80, 170, 68) + bond(177, 100, 170, 112) + bond(243, 80, 250, 68) + bond(243, 100, 250, 112) + text(210, 165, "ethene C₂H₄", label("fg-tm", "middle", 11)) + text(210, 181, "double bond, planar", label("fg-ta", "middle", 11));
    const ethyne = atom(310, 90, "C") + atom(360, 90, "C") + line(323, 84, 347, 84, "fg-ink") + line(323, 90, 347, 90, "fg-ink") + line(323, 96, 347, 96, "fg-ink") + atom(280, 90, "H", "fg-fill-b") + atom(390, 90, "H", "fg-fill-b") + bond(297, 90, 293, 90) + bond(373, 90, 377, 90) + text(335, 165, "ethyne C₂H₂", label("fg-tm", "middle", 11)) + text(335, 181, "triple bond, linear", label("fg-ta", "middle", 11));
    return FG.svg(methane + ethene + ethyne + text(240, 22, "Hydrocarbons: more bonds between carbons, fewer hydrogens", label("fg-t", "middle", 13)), "Structural formulas of methane, ethene and ethyne showing single, double and triple carbon bonds", { w: 480, h: 200 });
  })();
  const groups = (() => {
    const items = [["Alcohol", "–OH", "ethanol", "fg-fill-a"], ["Aldehyde", "–CHO", "ethanal", "fg-fill-b"], ["Ketone", "C=O in chain", "propanone", "fg-fill-c"], ["Carboxylic acid", "–COOH", "ethanoic acid", "fg-fill-d"], ["Amine", "–NH₂", "methylamine", "fg-fill-a"], ["Ester", "–COO–", "ethyl ethanoate", "fg-fill-b"]];
    let inner = text(240, 22, "Common functional groups", label("fg-ta", "middle", 14));
    items.forEach(([n, f, e, cls], i) => {
      const x = 20 + (i % 3) * 150, y = 40 + Math.floor(i / 3) * 92;
      inner += rect(x, y, 140, 80, cls, 10) + text(x + 70, y + 24, n, label("fg-t", "middle", 13)) + text(x + 70, y + 46, f, label("fg-ta", "middle", 14)) + text(x + 70, y + 66, "e.g. " + e, label("fg-tm", "middle", 11));
    });
    return FG.svg(inner, "Six common organic functional groups with their formulas and an example of each", { w: 480, h: 232 });
  })();
  FIGURES["organic-chemistry"] = [
    { section: "Key ideas", caption: "Alkanes, alkenes and alkynes differ in the number of bonds between their carbon atoms.", svg: structures },
    { section: "Worked examples", caption: "A functional group sets how a molecule reacts, whatever the rest of the carbon chain looks like.", svg: groups },
  ];

  const orders = (() => {
    const c = chart({ x: [0, 10], y: [0, 1.1], pad: { l: 40, r: 16, t: 16, b: 40 } });
    return c.wrap(c.axes({ xlabel: "time", ylabel: "[A]", origin: false, yticks: [[0.5, "½[A]₀"], [1, "[A]₀"]] }) + c.curve((t) => Math.max(0, 1 - 0.12 * t), "fg-b", { from: 0, to: 8.3 }) + c.curve((t) => Math.exp(-0.3 * t), "fg-a") + c.curve((t) => 1 / (1 + 0.6 * t), "fg-c") +
      c.text(8.4, 0.05, "zero order: straight line down", label("fg-tb", "end", 11)) + c.text(9.9, 0.2, "first order: constant half-life", label("fg-ta", "end", 12)) + c.text(9.9, 0.4, "second order: slows down", label("fg-tc", "end", 12)),
      "Concentration against time for zero, first and second order reactions: a straight line, an exponential decay and a slower hyperbola");
  })();
  const arrhenius = (() => {
    const c = chart({ x: [2.8, 3.6], y: [-6, 0], pad: { l: 44, r: 16, t: 16, b: 44 } });
    return c.wrap(c.axes({ xlabel: "1/T (10⁻³ K⁻¹)", ylabel: "ln k", origin: false, xticks: [[3.0], [3.2], [3.4]] }) + c.line(2.9, -0.8, 3.5, -4.9, "fg-a") + c.point(3.0, -1.5) + c.point(3.3, -3.55) + c.line(3.0, -3.55, 3.3, -3.55, "fg-grid", true) + c.line(3.3, -3.55, 3.3, -1.5, "fg-grid", true) +
      c.text(3.0, -4.6, "slope = −Ea/R", label("fg-ta", "start", 13)) + c.text(3.5, -0.5, "ln k = ln A − Ea/(RT)", label("fg-t", "end", 12)) + c.text(2.82, -5.6, "hotter ←            → colder", label("fg-tm", "start", 11)),
      "An Arrhenius plot of the natural log of the rate constant against inverse temperature, a straight line whose slope gives the activation energy");
  })();
  FIGURES["chemical-kinetics"] = [
    { section: "Key ideas", caption: "The shape of concentration against time reveals the reaction order.", svg: orders },
    { section: "Worked examples", caption: "An Arrhenius plot is a straight line; its slope is −Ea/R.", svg: arrhenius },
  ];

  const cellFig = (() => {
    return FG.svg(
      rect(40, 110, 130, 110, "fg-fill-b", 6) + rect(310, 110, 130, 110, "fg-fill-a", 6) +
      rect(95, 70, 20, 130, "fg-fill-d", 3) + rect(365, 70, 20, 130, "fg-fill-b", 3) + text(105, 62, "Zn anode", label("fg-tb", "middle", 12)) + text(375, 62, "Cu cathode", label("fg-ta", "middle", 12)) +
      text(105, 214, "Zn → Zn²⁺ + 2e⁻", label("fg-t", "middle", 11)) + text(375, 214, "Cu²⁺ + 2e⁻ → Cu", label("fg-t", "middle", 11)) + text(105, 236, "oxidation", label("fg-tm", "middle", 11)) + text(375, 236, "reduction", label("fg-tm", "middle", 11)) +
      path("M120,125 L120,150 L200,150 L200,125 L280,125 L280,150 L360,150 L360,125", "fg-ink") +
      path("M105,70 L105,40 L240,40 L375,40 L375,70", "fg-ink") + circle(240, 40, 16, "fg-box") + text(240, 45, "V", label("fg-t", "middle", 14)) + text(240, 22, "1.10 V", label("fg-ta", "middle", 13)) + arrow(150, 40, 190, 40, "fg-c") + arrow(300, 40, 340, 40, "fg-c") + text(170, 32, "e⁻", label("fg-tc", "middle", 11)) + text(320, 32, "e⁻", label("fg-tc", "middle", 11)) +
      text(240, 168, "salt bridge", label("fg-tm", "middle", 11)) + text(240, 186, "(ions move to balance charge)", label("fg-tm", "middle", 10)),
      "A galvanic cell with a zinc anode, a copper cathode, a salt bridge and a voltmeter, with electrons flowing through the wire from zinc to copper", { w: 480, h: 248 });
  })();
  const potentials = (() => {
    const rows = [["Li⁺ / Li", -3.04], ["Zn²⁺ / Zn", -0.76], ["2H⁺ / H₂", 0], ["Cu²⁺ / Cu", 0.34], ["Ag⁺ / Ag", 0.8], ["F₂ / F⁻", 2.87]];
    const c = chart({ x: [0, 10], y: [-3.5, 3.3], pad: { l: 70, r: 16, t: 16, b: 30 } });
    let inner = c.axes({ ylabel: "E° (V)", origin: false, yticks: [[-3], [-2], [-1], [0], [1], [2], [3]] });
    rows.forEach(([n, v], i) => { inner += c.line(0.5, v, 4, v, "fg-a") + c.point(4, v, "fg-dot", 4) + c.text(4.3, v - 0.08, `${n}   ${v > 0 ? "+" : ""}${v.toFixed(2)} V`, label("fg-t", "start", 12)); });
    inner += c.arrow(9.2, -2.8, 9.2, 2.6, "fg-b") + c.text(9.0, 2.9, "better oxidizing agent", label("fg-tb", "end", 12)) + c.text(9.0, -3.2, "better reducing agent", label("fg-tc", "end", 12));
    return c.wrap(inner, "A ladder of standard reduction potentials from lithium at the bottom to fluorine at the top, showing stronger oxidizing agents higher up");
  })();
  FIGURES.electrochemistry = [
    { section: "Key ideas", caption: "In a galvanic cell, electrons flow through the wire from the anode (oxidation) to the cathode (reduction).", svg: cellFig },
    { section: "Worked examples", caption: "The higher a half-reaction sits on the potential ladder, the better an oxidizing agent it is.", svg: potentials },
  ];
})();
