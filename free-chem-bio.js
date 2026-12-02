// Free-response questions: chemistry and biology.

Object.assign(FREE_RESPONSE, {
  "atomic-structure": [
    fr(
      "Using the Bohr energy levels $E_n=-\\dfrac{13.6\\ \\text{eV}}{n^2}$, calculate the wavelength of the photon emitted when a hydrogen electron falls from $n=3$ to $n=2$. In which part of the spectrum does it lie?",
      "The energy of the photon equals the drop in energy: $\\Delta E=13.6\\left(\\frac1{2^2}-\\frac1{3^2}\\right)=13.6\\cdot\\frac5{36}\\approx1.89\\ \\text{eV}$.",
      "Use $\\lambda=\\frac{hc}{E}=\\frac{1240\\ \\text{eV nm}}{1.89\\ \\text{eV}}\\approx656\\ \\text{nm}$.",
      "This is red light, the H-alpha line of the Balmer series (transitions that end at $n=2$ lie in the visible range).",
    ),
    fr(
      "Explain, in terms of effective nuclear charge and shielding, why atomic radius decreases from sodium to chlorine across period $3$ but increases going down group $1$.",
      "Across a period, electrons are added to the same shell, and they shield each other poorly. Each step adds one proton to the nucleus, so the effective nuclear charge felt by the outer electrons increases from about $+1$ (Na) to about $+7$ (Cl). The outer shell is pulled closer, so the radius decreases.",
      "Down a group, each new period adds a whole new shell. The outer electron is farther from the nucleus and is shielded by all the inner shells, so the effective nuclear charge stays roughly constant at about $+1$ for group $1$.",
      "So distance wins over charge: the radius increases down the group (Li < Na < K) even though the nuclear charge also increases.",
    ),
  ],
  "chemical-bonding": [
    fr(
      "Use VSEPR theory to predict the shapes and approximate bond angles of CH$_4$, NH$_3$ and H$_2$O, and explain why the angles decrease in that order.",
      "All three have four electron domains around the central atom, so the domains point toward the corners of a tetrahedron ($109.5^\\circ$).",
      "CH$_4$ has four bonding pairs and is tetrahedral, with bond angles of $109.5^\\circ$. NH$_3$ has three bonding pairs and one lone pair, giving a trigonal pyramid with angles of about $107^\\circ$. H$_2$O has two bonding pairs and two lone pairs, giving a bent molecule with an angle of about $104.5^\\circ$.",
      "Lone pairs occupy more space and repel more strongly than bonding pairs, squeezing the bond angles together. The more lone pairs, the smaller the angle.",
    ),
    fr(
      "Explain why CO$_2$ is a nonpolar molecule although each C=O bond is polar, while SO$_2$ is polar.",
      "Each C=O bond is polar because oxygen is more electronegative than carbon, giving a bond dipole pointing toward oxygen.",
      "CO$_2$ is linear (O=C=O), so the two equal bond dipoles point in opposite directions and cancel, leaving no net molecular dipole.",
      "SO$_2$ has a lone pair on sulfur, so it is bent (about $119^\\circ$). The two S=O bond dipoles do not point in opposite directions, so they add to a net dipole, and the molecule is polar.",
    ),
  ],
  stoichiometry: [
    fr(
      "Calculate the mass of carbon dioxide produced when $10.0\\ \\text{g}$ of propane, C$_3$H$_8$, burns completely in excess oxygen. Write the balanced equation first.",
      "The balanced equation is $\\text{C}_3\\text{H}_8+5\\text{O}_2\\to3\\text{CO}_2+4\\text{H}_2\\text{O}$.",
      "Moles of propane: $\\frac{10.0}{44.1}\\approx0.227\\ \\text{mol}$, using $M=3(12.01)+8(1.008)=44.1\\ \\text{g/mol}$.",
      "Each mole of propane gives $3$ mol CO$_2$: $0.227\\times3=0.680\\ \\text{mol}$. Mass: $0.680\\times44.0\\ \\text{g/mol}\\approx29.9\\ \\text{g}$.",
    ),
    fr(
      "A $3.00\\ \\text{g}$ sample of a hydrocarbon burns completely to give $8.80\\ \\text{g}$ of CO$_2$ and $5.40\\ \\text{g}$ of H$_2$O. Find its empirical formula, and its molecular formula if its molar mass is about $30\\ \\text{g/mol}$.",
      "Moles of C: $\\frac{8.80}{44.0}=0.200\\ \\text{mol}$ (one C per CO$_2$). Moles of H: $2\\times\\frac{5.40}{18.0}=0.600\\ \\text{mol}$ (two H per H$_2$O).",
      "Check: mass of C is $0.200\\times12.0=2.40\\ \\text{g}$ and of H is $0.600\\times1.01\\approx0.60\\ \\text{g}$, totaling $3.00\\ \\text{g}$, so there is no other element.",
      "The mole ratio C : H is $0.200:0.600=1:3$, so the empirical formula is CH$_3$ (mass $15$). A molar mass of $30$ is twice that, so the molecular formula is C$_2$H$_6$ (ethane).",
    ),
  ],
  "acids-bases": [
    fr(
      "Calculate the pH and the percent ionization of $0.10\\ \\text{M}$ acetic acid, given $K_a=1.8\\times10^{-5}$.",
      "Let $x=[\\text{H}^+]$ at equilibrium. Then $K_a=\\frac{x^2}{0.10-x}\\approx\\frac{x^2}{0.10}$, since $x$ is small.",
      "So $x=\\sqrt{1.8\\times10^{-5}\\times0.10}=\\sqrt{1.8\\times10^{-6}}\\approx1.34\\times10^{-3}\\ \\text{M}$, and $\\text{pH}=-\\log(1.34\\times10^{-3})\\approx2.87$.",
      "Percent ionization: $\\frac{1.34\\times10^{-3}}{0.10}\\times100\\approx1.3\\%$. The approximation is justified because $x$ is much smaller than $0.10$ (less than $5\\%$).",
    ),
    fr(
      "A student claims that a $1.0\\times10^{-8}\\ \\text{M}$ solution of HCl has pH $8$. Explain why this is impossible and calculate the correct pH.",
      "A solution of an acid cannot be basic. The claim ignores the $1.0\\times10^{-7}\\ \\text{M}$ of H$^+$ that water itself provides, which is larger than the acid's contribution.",
      "Let $x=[\\text{H}^+]$. Charge balance gives $x=10^{-8}+[\\text{OH}^-]=10^{-8}+\\frac{10^{-14}}x$, so $x^2-10^{-8}x-10^{-14}=0$.",
      "The quadratic formula gives $x=\\frac{10^{-8}+\\sqrt{10^{-16}+4\\times10^{-14}}}{2}\\approx1.05\\times10^{-7}\\ \\text{M}$, so $\\text{pH}\\approx6.98$, just slightly acidic.",
    ),
  ],
  "chemical-equilibrium": [
    fr(
      "For $\\text{N}_2\\text{O}_4(g)\\rightleftharpoons2\\text{NO}_2(g)$ with $K_c=0.0050$, find the equilibrium concentrations when the reaction starts with $0.10\\ \\text{M}$ N$_2$O$_4$ and no NO$_2$.",
      "Let $x$ mol/L of N$_2$O$_4$ react. At equilibrium $[\\text{N}_2\\text{O}_4]=0.10-x$ and $[\\text{NO}_2]=2x$, so $K_c=\\frac{(2x)^2}{0.10-x}=0.0050$.",
      "This gives $4x^2+0.0050x-0.00050=0$. The quadratic formula gives $x=\\frac{-0.0050+\\sqrt{0.000025+0.0080}}{8}\\approx0.0106$ (the negative root is rejected).",
      "So $[\\text{NO}_2]\\approx0.021\\ \\text{M}$ and $[\\text{N}_2\\text{O}_4]\\approx0.089\\ \\text{M}$. Check: $\\frac{0.0211^2}{0.0894}\\approx0.0050$.",
    ),
    fr(
      "For $2\\text{SO}_2(g)+\\text{O}_2(g)\\rightleftharpoons2\\text{SO}_3(g)$ at equilibrium, the volume is suddenly halved. Use the reaction quotient $Q$ to predict the direction of the shift.",
      "Halving the volume doubles every concentration at the instant of compression. The quotient is $Q=\\frac{[\\text{SO}_3]^2}{[\\text{SO}_2]^2[\\text{O}_2]}$.",
      "Before compression $Q=K$. After doubling every concentration, the numerator grows by a factor of $2^2=4$ and the denominator by $2^2\\cdot2=8$, so $Q=\\frac K2<K$.",
      "Since $Q<K$, the reaction proceeds in the forward direction (toward more SO$_3$) until $Q=K$ again. This agrees with Le Chatelier's principle: the shift reduces the number of gas molecules ($3\\to2$) and so relieves the pressure.",
    ),
  ],
  thermochemistry: [
    fr(
      "Use Hess's law to find $\\Delta H$ for $\\text{C}(s)+\\tfrac12\\text{O}_2(g)\\to\\text{CO}(g)$, given $\\text{C}(s)+\\text{O}_2(g)\\to\\text{CO}_2(g)$ with $\\Delta H=-393.5\\ \\text{kJ}$ and $\\text{CO}(g)+\\tfrac12\\text{O}_2(g)\\to\\text{CO}_2(g)$ with $\\Delta H=-283.0\\ \\text{kJ}$.",
      "We want $\\text{C}+\\frac12\\text{O}_2\\to\\text{CO}$. Keep the first equation as written and reverse the second, which flips the sign of its enthalpy:",
      "$\\text{C}+\\text{O}_2\\to\\text{CO}_2$ ($-393.5$) and $\\text{CO}_2\\to\\text{CO}+\\frac12\\text{O}_2$ ($+283.0$).",
      "Adding them, CO$_2$ cancels and one-half O$_2$ remains on the left: $\\Delta H=-393.5+283.0=-110.5\\ \\text{kJ}$. This is useful because carbon cannot be burned cleanly to CO alone in a calorimeter.",
    ),
    fr(
      "A reaction has $\\Delta H=+50\\ \\text{kJ/mol}$ and $\\Delta S=+150\\ \\text{J/(mol K)}$. Show that it is spontaneous only above a certain temperature, and find that temperature.",
      "Spontaneity requires $\\Delta G=\\Delta H-T\\Delta S<0$.",
      "Convert units: $\\Delta S=0.150\\ \\text{kJ/(mol K)}$. Then $50-0.150T<0$ gives $T>\\frac{50}{0.150}\\approx333\\ \\text{K}$.",
      "Below $333\\ \\text{K}$ the unfavorable enthalpy term wins and the reaction does not proceed. Above it the favorable entropy term $T\\Delta S$ outweighs $\\Delta H$, so the reaction is spontaneous (about $60^\\circ\\text{C}$).",
    ),
  ],
  "organic-chemistry": [
    fr(
      "Draw (describe) all structural isomers of C$_4$H$_{10}$ and of C$_5$H$_{12}$, and explain why there are exactly two and three.",
      "C$_4$H$_{10}$: butane (a straight chain of $4$ carbons) and 2-methylpropane (a chain of $3$ carbons with a methyl branch on the middle carbon). A methyl on a terminal carbon would just lengthen the chain.",
      "C$_5$H$_{12}$: pentane (straight chain), 2-methylbutane (a methyl on carbon $2$ of a $4$-carbon chain), and 2,2-dimethylpropane (two methyls on the middle carbon of a $3$-carbon chain).",
      "To find all isomers, systematically shorten the longest chain and place branches on interior carbons. Branching at carbon $1$ gives back a longer chain, and a methyl on carbon $3$ of a $4$-carbon chain gives 2-methylbutane again, so no further isomers appear.",
    ),
    fr(
      "Predict the major product of the reaction of propene with HBr, and explain the result using carbocation stability. Why do alkenes undergo addition while alkanes undergo substitution?",
      "The $\\pi$ bond of propene attacks H$^+$, forming a carbocation. H can add to either carbon: giving a primary carbocation (CH$_3$CH$_2$CH$_2^+$) or a secondary one (CH$_3$CH$^+$CH$_3$).",
      "Secondary carbocations are more stable than primary ones because alkyl groups donate electron density and stabilize the positive charge (hyperconjugation). So the secondary carbocation forms faster, and Br$^-$ attacks it, giving 2-bromopropane as the major product (Markovnikov's rule).",
      "Alkenes have an exposed, electron-rich $\\pi$ bond that is easily attacked and can accept two new bonds (addition). Alkanes have only strong, nonpolar C-C and C-H $\\sigma$ bonds with no reactive site, so they react only under harsh conditions (such as light and radicals), and by substitution of H.",
    ),
  ],
  "chemical-kinetics": [
    fr(
      "Initial-rate data for $\\text{A}+\\text{B}\\to\\text{products}$: (1) $[\\text{A}]=0.10$, $[\\text{B}]=0.10$, rate $=2.0\\times10^{-3}$; (2) $[\\text{A}]=0.20$, $[\\text{B}]=0.10$, rate $=8.0\\times10^{-3}$; (3) $[\\text{A}]=0.10$, $[\\text{B}]=0.20$, rate $=4.0\\times10^{-3}$ (concentrations in M, rates in M/s). Determine the rate law and $k$.",
      "From experiments $1$ and $2$, doubling $[\\text{A}]$ with $[\\text{B}]$ fixed multiplies the rate by $4=2^2$, so the reaction is second order in A.",
      "From experiments $1$ and $3$, doubling $[\\text{B}]$ with $[\\text{A}]$ fixed multiplies the rate by $2=2^1$, so it is first order in B. The rate law is $\\text{rate}=k[\\text{A}]^2[\\text{B}]$.",
      "From experiment $1$: $k=\\frac{2.0\\times10^{-3}}{(0.10)^2(0.10)}=2.0\\ \\text{M}^{-2}\\text{s}^{-1}$. The overall order is $3$.",
    ),
    fr(
      "Derive the integrated rate law for a first-order reaction $\\text{A}\\to\\text{products}$ and show that its half-life does not depend on the concentration.",
      "The rate law is $-\\frac{d[\\text{A}]}{dt}=k[\\text{A}]$. Separate variables: $\\frac{d[\\text{A}]}{[\\text{A}]}=-k\\,dt$.",
      "Integrate from $0$ to $t$: $\\ln[\\text{A}]-\\ln[\\text{A}]_0=-kt$, so $[\\text{A}]=[\\text{A}]_0e^{-kt}$.",
      "At the half-life, $[\\text{A}]=\\frac12[\\text{A}]_0$, so $\\ln\\frac12=-kt_{1/2}$ and $t_{1/2}=\\frac{\\ln2}k$. The initial concentration cancels, so each half-life takes the same time.",
    ),
  ],
  electrochemistry: [
    fr(
      "For the cell Zn$|$Zn$^{2+}\\|$Cu$^{2+}|$Cu with $E^\\circ(\\text{Cu}^{2+}/\\text{Cu})=+0.34\\ \\text{V}$ and $E^\\circ(\\text{Zn}^{2+}/\\text{Zn})=-0.76\\ \\text{V}$, find $E^\\circ_{\\text{cell}}$ and the cell potential at $25^\\circ\\text{C}$ when $[\\text{Zn}^{2+}]=1.0\\ \\text{M}$ and $[\\text{Cu}^{2+}]=0.010\\ \\text{M}$.",
      "Copper is reduced (cathode) and zinc is oxidized (anode): $E^\\circ_{\\text{cell}}=0.34-(-0.76)=1.10\\ \\text{V}$.",
      "The reaction $\\text{Zn}+\\text{Cu}^{2+}\\to\\text{Zn}^{2+}+\\text{Cu}$ has $n=2$ and $Q=\\frac{[\\text{Zn}^{2+}]}{[\\text{Cu}^{2+}]}=\\frac{1.0}{0.010}=100$.",
      "The Nernst equation at $25^\\circ\\text{C}$: $E=E^\\circ-\\frac{0.0592}n\\log Q=1.10-\\frac{0.0592}2\\log100=1.10-0.0592\\approx1.04\\ \\text{V}$. Lower Cu$^{2+}$ concentration reduces the driving force.",
    ),
    fr(
      "How long does it take to deposit $1.00\\ \\text{g}$ of copper from a CuSO$_4$ solution using a steady current of $2.00\\ \\text{A}$? ($M_{\\text{Cu}}=63.55\\ \\text{g/mol}$, $F=96485\\ \\text{C/mol}$.)",
      "The half-reaction is $\\text{Cu}^{2+}+2e^-\\to\\text{Cu}$, so $2$ mol of electrons deposit $1$ mol of Cu.",
      "Moles of copper: $\\frac{1.00}{63.55}=0.01574\\ \\text{mol}$. Moles of electrons: $2\\times0.01574=0.03147\\ \\text{mol}$. Charge: $0.03147\\times96485\\approx3036\\ \\text{C}$.",
      "Time $=\\frac QI=\\frac{3036}{2.00}\\approx1518\\ \\text{s}$, about $25.3$ minutes.",
    ),
  ],
  "cell-biology": [
    fr(
      "Show mathematically that the surface-area-to-volume ratio of a spherical cell decreases as it grows, and explain why this limits cell size.",
      "For a sphere of radius $r$, the surface area is $4\\pi r^2$ and the volume is $\\frac43\\pi r^3$. The ratio is $\\frac{4\\pi r^2}{\\frac43\\pi r^3}=\\frac3r$.",
      "As $r$ increases the ratio $\\frac3r$ decreases. For example, $r=1\\ \\mu\\text{m}$ gives $3\\ \\mu\\text{m}^{-1}$ while $r=10\\ \\mu\\text{m}$ gives $0.3\\ \\mu\\text{m}^{-1}$.",
      "Nutrients and wastes cross the membrane (area), but the demand for them depends on the cell's volume. A large cell has too little membrane for its volume, so diffusion cannot supply the interior fast enough. That is why cells are small or folded (like microvilli), or are flattened or elongated.",
    ),
    fr(
      "Predict and explain what happens to an animal red blood cell and to a plant cell placed in distilled water.",
      "Distilled water is hypotonic: it has a lower solute concentration than the cell's cytoplasm, so water moves into the cell by osmosis, across the semipermeable membrane.",
      "The animal cell has no cell wall. Water keeps entering, the cell swells and eventually bursts (lysis).",
      "The plant cell has a rigid cell wall. As water enters, the cell becomes turgid, and the wall pushes back with turgor pressure that stops further swelling. Turgid cells keep plants upright; in contrast, plants wilt in salty or dry soil when cells lose water.",
    ),
  ],
  genetics: [
    fr(
      "In pea plants, tall (T) is dominant over short (t). Two heterozygous tall plants are crossed. Give the genotype and phenotype ratios, and find the probability that exactly $2$ of $3$ offspring are tall.",
      "The cross $Tt\\times Tt$ gives genotypes $TT:Tt:tt$ in the ratio $1:2:1$, so the phenotype ratio is $3$ tall to $1$ short. The probability an offspring is tall is $\\frac34$.",
      "For three independent offspring, the number of tall plants is binomial with $n=3$, $p=\\frac34$.",
      "$P(\\text{exactly }2)=\\binom32\\left(\\frac34\\right)^2\\left(\\frac14\\right)=3\\cdot\\frac9{16}\\cdot\\frac14=\\frac{27}{64}\\approx0.42$.",
    ),
    fr(
      "Explain why Mendel's law of independent assortment predicts a $9:3:3:1$ ratio in a dihybrid cross $AaBb\\times AaBb$, and describe when this ratio fails.",
      "If the two genes assort independently, each cross separately gives a $3:1$ ratio of dominant to recessive. The probability of the combined phenotypes is the product: $\\frac34\\cdot\\frac34=\\frac9{16}$ for both dominant, $\\frac34\\cdot\\frac14=\\frac3{16}$ for each of the two mixed classes, and $\\frac14\\cdot\\frac14=\\frac1{16}$ for both recessive.",
      "That gives $9:3:3:1$. Independent assortment happens because homologous pairs line up randomly at the metaphase plate in meiosis, so alleles on different chromosomes are inherited independently.",
      "The ratio fails when genes are linked, that is, close together on the same chromosome. They tend to be inherited together, giving more parental combinations than predicted, with recombinants appearing at a frequency below $50\\%$ that reflects the distance between the genes.",
    ),
  ],
  "dna-protein-synthesis": [
    fr(
      "A template strand reads $3'\\text{-TACGGATTC-}5'$. Write the mRNA and the amino acid sequence, given codons AUG = Met, CCU = Pro and AAG = Lys.",
      "mRNA is built complementary to the template, antiparallel, with U in place of T: $3'$-TAC GGA TTC-$5'$ pairs to $5'$-AUG CCU AAG-$3'$.",
      "Read in codons from the start codon AUG: AUG, CCU, AAG.",
      "Translating gives Met-Pro-Lys. The coding (non-template) strand has the same sequence as the mRNA with T instead of U: $5'$-ATGCCTAAG-$3'$.",
    ),
    fr(
      "Explain how a point mutation can be silent, missense or nonsense, and why a single-base deletion usually does far more damage.",
      "The genetic code is redundant, so changing one base may give a codon for the same amino acid (silent), a different amino acid (missense), or a stop codon (nonsense, which truncates the protein).",
      "A missense mutation can be harmless if the new amino acid is chemically similar, or severe if it is at the active site (sickle-cell disease results from one Glu$\\to$Val change).",
      "A single-base deletion shifts the reading frame for every codon after it, so all downstream amino acids change (a frameshift), and a premature stop codon is likely. It usually gives a completely nonfunctional protein, unlike a single substitution that changes only one codon.",
    ),
  ],
  "photosynthesis-respiration": [
    fr(
      "Write the balanced overall equations for photosynthesis and aerobic respiration and explain in what sense they are reverse processes.",
      "Photosynthesis: $6\\text{CO}_2+6\\text{H}_2\\text{O}+\\text{light energy}\\to\\text{C}_6\\text{H}_{12}\\text{O}_6+6\\text{O}_2$. Respiration: $\\text{C}_6\\text{H}_{12}\\text{O}_6+6\\text{O}_2\\to6\\text{CO}_2+6\\text{H}_2\\text{O}+\\text{ATP}+\\text{heat}$.",
      "In matter, the products of one are the reactants of the other, so carbon, hydrogen and oxygen cycle between the atmosphere and living things.",
      "In energy they are not simply reversed: photosynthesis stores light energy in the bonds of glucose, and respiration releases that energy in a controlled way, capturing part of it as ATP (the rest is lost as heat). Light is the net energy input to the biosphere.",
    ),
    fr(
      "Estimate the ATP yield of aerobic respiration of one glucose molecule, stating where it comes from, and explain why fermentation yields only $2$ ATP.",
      "Glycolysis makes $2$ ATP (net) and $2$ NADH. Pyruvate oxidation and the Krebs cycle make $2$ more ATP (or GTP) and many more NADH and FADH$_2$.",
      "The electron transport chain uses the NADH and FADH$_2$ to pump protons, and ATP synthase makes about $26$-$28$ ATP, for a total of roughly $30$-$32$ ATP per glucose (older textbooks say $36$-$38$).",
      "Fermentation has no electron transport chain and no oxygen: glycolysis makes the $2$ ATP, and the NADH is recycled to NAD$^+$ by reducing pyruvate (to lactate or ethanol) so that glycolysis can continue. The glucose is only partly oxidized, so most of its energy stays in lactate or ethanol.",
    ),
  ],
  evolution: [
    fr(
      "In a population, $16\\%$ of individuals show a recessive phenotype (genotype $aa$). Assuming Hardy-Weinberg equilibrium, find the allele frequencies, the genotype frequencies, and the proportion of carriers.",
      "$q^2=0.16$, so $q=\\sqrt{0.16}=0.40$ is the frequency of allele $a$, and $p=1-q=0.60$.",
      "The genotype frequencies are $p^2=0.36$ for $AA$, $2pq=2(0.60)(0.40)=0.48$ for $Aa$, and $q^2=0.16$ for $aa$. They add to $1$.",
      "So $48\\%$ of the population are heterozygous carriers. Note that most copies of the recessive allele are hidden in carriers: $0.48$ of the individuals carry $a$ unseen, compared with $0.16$ who show the trait.",
    ),
    fr(
      "Explain why natural selection acts on individuals but only populations evolve, using the peppered moth as an example.",
      "Individual moths do not change color during their lives. Within a population, moths vary in color, and the variation is heritable.",
      "When soot darkened tree bark during the Industrial Revolution, dark moths were better camouflaged against bird predators, so they survived and reproduced more. That is selection acting on individuals' differing fitness.",
      "Over generations the dark allele became more common: the allele frequencies in the population changed, and evolution is exactly that change. After pollution controls lightened the bark, light moths recovered, showing that selection depends on the environment.",
    ),
  ],
  ecology: [
    fr(
      "Producers in an ecosystem fix $10{,}000\\ \\text{kJ/m}^2/\\text{yr}$. Using the $10\\%$ rule, how much energy reaches the tertiary consumers? Explain why food chains rarely have more than four or five links.",
      "Each step passes on about $10\\%$: primary consumers get $1{,}000$, secondary consumers $100$, and tertiary consumers $10\\ \\text{kJ/m}^2/\\text{yr}$.",
      "The rest is lost at each level: it is used for respiration and movement, released as heat, excreted, or not eaten (parts such as bones or roots).",
      "After a few steps almost nothing is left to support another level, so top predators are rare and food chains are short. This also explains why eating lower on the chain supports more people per hectare.",
    ),
    fr(
      "For logistic growth $\\dfrac{dN}{dt}=rN\\left(1-\\dfrac NK\\right)$, show that the population grows fastest when $N=K/2$.",
      "Write the growth rate as $f(N)=rN-\\frac{r}{K}N^2$, a downward-opening parabola in $N$.",
      "Its derivative is $f'(N)=r-\\frac{2r}KN$. Setting this to zero gives $N=\\frac K2$, and $f''=-\\frac{2r}K<0$ confirms a maximum.",
      "At that point the growth rate is $\\frac{rK}4$. Below $K/2$ the growth rate rises as the population increases, and above it competition for limited resources slows growth until it reaches $0$ at the carrying capacity $K$. This is why sustainable harvests aim for populations near $K/2$.",
    ),
  ],
  "immune-system": [
    fr(
      "Explain step by step why a second infection with the same pathogen produces a faster and stronger immune response than the first, and how vaccines use this.",
      "In the first infection, only a few naive B and T cells recognize the antigen. They must be activated, multiply (clonal expansion) and differentiate, so antibody levels take about $1$-$2$ weeks to peak.",
      "Some activated cells become long-lived memory B and T cells that persist for years. On re-exposure there are many more cells already specific for the antigen, and they respond at once.",
      "So the second response starts within days, produces much more antibody (mostly IgG), and often clears the pathogen before symptoms appear. A vaccine presents harmless antigens (a weakened or inactivated pathogen, a protein, or mRNA that codes for one) to create memory cells without causing the disease.",
    ),
    fr(
      "Derive the herd immunity threshold $1-\\dfrac1{R_0}$ and calculate it for measles with $R_0=15$.",
      "$R_0$ is the average number of people one case infects in a fully susceptible population. If a fraction $s$ of the population is susceptible, each case infects about $R_0s$ people.",
      "The outbreak declines when each case infects fewer than one person on average: $R_0s<1$, so $s<\\frac1{R_0}$.",
      "The immune fraction must therefore exceed $1-\\frac1{R_0}$. For measles, $1-\\frac1{15}\\approx0.933$, about $93\\%$, which is why measles outbreaks appear when vaccination falls even slightly below that level.",
    ),
  ],
  "nervous-system": [
    fr(
      "Use the Nernst equation to calculate the equilibrium potential of K$^+$ at $37^\\circ\\text{C}$ if $[\\text{K}^+]_{\\text{in}}=140\\ \\text{mM}$ and $[\\text{K}^+]_{\\text{out}}=5\\ \\text{mM}$. Explain why the resting membrane potential is close to this value.",
      "At body temperature, $E=\\frac{61.5\\ \\text{mV}}z\\log_{10}\\frac{[\\text{ion}]_{\\text{out}}}{[\\text{ion}]_{\\text{in}}}$ with $z=+1$ for K$^+$.",
      "So $E_K=61.5\\log_{10}\\frac5{140}=61.5\\times(-1.447)\\approx-89\\ \\text{mV}$.",
      "At rest, the membrane is much more permeable to K$^+$ than to other ions (open K$^+$ leak channels), so the resting potential of about $-70\\ \\text{mV}$ is close to $E_K$, pulled slightly upward by the small Na$^+$ leak.",
    ),
    fr(
      "Describe the sequence of events in an action potential in terms of Na$^+$ and K$^+$ channels, and explain the refractory period and why the signal travels in one direction.",
      "A stimulus depolarizes the membrane to the threshold (about $-55\\ \\text{mV}$). Voltage-gated Na$^+$ channels open, Na$^+$ rushes in, and the potential shoots up to about $+30\\ \\text{mV}$ (positive feedback, all-or-none).",
      "At the peak, Na$^+$ channels inactivate and voltage-gated K$^+$ channels open. K$^+$ flows out, repolarizing the membrane, and it overshoots briefly (hyperpolarization) before the resting state is restored by the leak channels and the Na$^+$/K$^+$ pump.",
      "During the refractory period the Na$^+$ channels are inactivated and cannot open again, so no new action potential can start. The region just behind the impulse is refractory, so the depolarization can only spread to the region ahead, which makes the signal travel one way along the axon.",
    ),
  ],
  biotechnology: [
    fr(
      "If PCR starts with one copy of a DNA target and each cycle doubles the number of copies, how many copies exist after $30$ cycles? Why is the real number smaller?",
      "After $n$ cycles there are $2^n$ copies, so after $30$ cycles there are $2^{30}\\approx1.07\\times10^9$ copies, about a billion.",
      "In practice each cycle's efficiency is below $100\\%$: not every template is copied, primers may fail to anneal, and enzyme activity declines.",
      "Later in the run, reagents (primers, nucleotides) are used up, and product strands anneal to each other instead of to primers, so amplification plateaus. The real yield after $30$ cycles is therefore lower than the ideal value.",
    ),
    fr(
      "A linear DNA fragment of $6000$ bp has EcoRI sites at positions $1000$ and $4000$ and a BamHI site at position $2500$. Predict the fragment sizes after digestion with EcoRI alone and with both enzymes, and describe how a gel would show them.",
      "EcoRI alone cuts at $1000$ and $4000$, giving fragments of $1000$ bp, $3000$ bp and $2000$ bp.",
      "With both enzymes, the cuts are at $1000$, $2500$ and $4000$: fragments of $1000$, $1500$, $1500$ and $2000$ bp.",
      "On an agarose gel, DNA moves toward the positive electrode with smaller fragments traveling farther. EcoRI alone gives three bands ($3000$, $2000$, $1000$ from top to bottom). The double digest gives three bands too, because the two $1500$ bp fragments co-migrate as one band of double intensity.",
    ),
  ],
  "enzymes-metabolism": [
    fr(
      "Derive the Michaelis-Menten equation $v=\\dfrac{V_{\\max}[S]}{K_m+[S]}$ for the mechanism $E+S\\rightleftharpoons ES\\to E+P$ using the steady-state assumption.",
      "Let the rate constants be $k_1$ (forming $ES$), $k_{-1}$ (breaking it back down) and $k_2$ (making product). Steady state means $\\frac{d[ES]}{dt}=0$: $k_1[E][S]=(k_{-1}+k_2)[ES]$.",
      "Define $K_m=\\frac{k_{-1}+k_2}{k_1}$. Then $[E][S]=K_m[ES]$. The total enzyme is $E_T=[E]+[ES]$, so $[E]=E_T-[ES]$ and $(E_T-[ES])[S]=K_m[ES]$, which gives $[ES]=\\frac{E_T[S]}{K_m+[S]}$.",
      "The rate is $v=k_2[ES]=\\frac{k_2E_T[S]}{K_m+[S]}$. With $V_{\\max}=k_2E_T$ (all enzyme saturated), $v=\\frac{V_{\\max}[S]}{K_m+[S]}$. When $[S]=K_m$, $v=\\frac{V_{\\max}}2$.",
    ),
    fr(
      "Explain how Lineweaver-Burk (double-reciprocal) plots distinguish competitive from noncompetitive inhibition.",
      "Taking reciprocals of the Michaelis-Menten equation gives $\\frac1v=\\frac{K_m}{V_{\\max}}\\cdot\\frac1{[S]}+\\frac1{V_{\\max}}$, a line with slope $\\frac{K_m}{V_{\\max}}$, $y$-intercept $\\frac1{V_{\\max}}$ and $x$-intercept $-\\frac1{K_m}$.",
      "A competitive inhibitor competes with the substrate for the active site. High substrate can outcompete it, so $V_{\\max}$ is unchanged, but the apparent $K_m$ increases. On the plot the line pivots about the same $y$-intercept and gets steeper.",
      "A noncompetitive inhibitor binds elsewhere and lowers the amount of working enzyme, so $V_{\\max}$ decreases while $K_m$ is unchanged. On the plot, the $x$-intercept stays the same and the $y$-intercept rises.",
    ),
  ],
});
