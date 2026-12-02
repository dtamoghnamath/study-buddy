// Free-response questions for guides added after the first library (batch 2: sciences).

Object.assign(FREE_RESPONSE, {
  "simple-harmonic-motion": [
    fr(
      "A block of mass $m$ on a frictionless horizontal surface is connected to two walls by springs of constants $k_1$ and $k_2$, one on each side, both unstretched at equilibrium. Show that it performs simple harmonic motion and find its angular frequency.",
      "Displace the block by $x$ to the right. The spring on the right is compressed by $x$ and pushes left with force $k_2x$, and the spring on the left is stretched by $x$ and pulls left with force $k_1x$.",
      "The net force is $F=-(k_1+k_2)x$, which is proportional to the displacement and points back toward equilibrium. So Newton's second law reads $m\\ddot x=-(k_1+k_2)x$, the equation of simple harmonic motion.",
      "Therefore $\\omega=\\sqrt{\\dfrac{k_1+k_2}m}$ and $T=2\\pi\\sqrt{\\dfrac m{k_1+k_2}}$. The two springs act like a single spring of constant $k_1+k_2$.",
    ),
    fr(
      "Show that for a simple harmonic oscillator the time-averaged kinetic energy over one period equals the time-averaged potential energy, and find each in terms of the total energy $E$.",
      "With $x=A\\cos\\omega t$, the potential energy is $U=\\frac12kA^2\\cos^2\\omega t$ and the kinetic energy is $K=\\frac12m\\omega^2A^2\\sin^2\\omega t=\\frac12kA^2\\sin^2\\omega t$ (using $m\\omega^2=k$).",
      "Over a full period, the average of $\\cos^2\\omega t$ and of $\\sin^2\\omega t$ are each $\\frac12$, because $\\sin^2+\\cos^2=1$ and the two functions are the same shape shifted by a quarter period.",
      "So $\\langle U\\rangle=\\langle K\\rangle=\\frac14kA^2=\\frac12E$. On average, half the energy is kinetic and half is potential.",
    ),
  ],
  "gauss-law": [
    fr(
      "Use Gauss's law to find the electric field of an infinitely long uniformly charged solid cylinder of radius $R$ and charge density $\\rho$, both inside ($r<R$) and outside ($r>R$).",
      "By symmetry $\\mathbf E$ points radially outward and has the same magnitude at all points at distance $r$ from the axis. Use a coaxial Gaussian cylinder of radius $r$ and length $L$. The flux goes through the curved side only: $\\Phi=E\\cdot2\\pi rL$.",
      "Inside, the enclosed charge is $\\rho\\pi r^2L$. Gauss's law gives $E\\cdot2\\pi rL=\\frac{\\rho\\pi r^2L}{\\varepsilon_0}$, so $E=\\frac{\\rho r}{2\\varepsilon_0}$, growing linearly with $r$.",
      "Outside, the enclosed charge is $\\rho\\pi R^2L$, so $E=\\frac{\\rho R^2}{2\\varepsilon_0r}$, falling as $\\frac1r$. The two formulas agree at $r=R$, where $E=\\frac{\\rho R}{2\\varepsilon_0}$.",
    ),
    fr(
      "A point charge $+Q$ sits at the center of a thick conducting spherical shell with inner radius $a$ and outer radius $b$ (the shell is neutral). Use Gauss's law to find the charge on each surface of the shell and the electric field in each region.",
      "In the conducting material ($a<r<b$) the field is zero in equilibrium. A Gaussian sphere inside the material therefore has zero flux, so it encloses zero net charge. The inner surface must carry $-Q$ to cancel the central charge.",
      "The shell is neutral overall, so the outer surface carries $+Q$.",
      "Fields: for $r<a$, $E=\\frac Q{4\\pi\\varepsilon_0r^2}$ (only the central charge is enclosed); for $a<r<b$, $E=0$; for $r>b$, the enclosed charge is $Q$ again, so $E=\\frac Q{4\\pi\\varepsilon_0r^2}$. The shell moves the field but does not change it outside.",
    ),
  ],
  "gas-laws": [
    fr(
      "A $5.00\\ \\text{L}$ flask holds $0.200\\ \\text{mol}$ of nitrogen and $0.300\\ \\text{mol}$ of oxygen at $300\\ \\text{K}$. Find the partial pressure of each gas, the total pressure, and the mole fraction of nitrogen.",
      "Each gas fills the whole flask, so apply $P=\\frac{nRT}V$ to each. For nitrogen: $P_{N_2}=\\frac{0.200\\times0.08206\\times300}{5.00}\\approx0.985\\ \\text{atm}$.",
      "For oxygen: $P_{O_2}=\\frac{0.300\\times0.08206\\times300}{5.00}\\approx1.477\\ \\text{atm}$.",
      "By Dalton's law the total pressure is $0.985+1.477\\approx2.46\\ \\text{atm}$. (Check with $n_{\\text{total}}=0.500$: $\\frac{0.500\\times0.08206\\times300}{5.00}=2.46$.) The mole fraction of nitrogen is $\\frac{0.200}{0.500}=0.400$, and $P_{N_2}=0.400\\times2.46\\approx0.985\\ \\text{atm}$ ✓.",
    ),
    fr(
      "Starting from the picture of a gas as molecules bouncing elastically off the walls of a cubic box of side $L$, derive $P=\\dfrac{N m\\langle v^2\\rangle}{3V}$ and then show that it implies $PV=Nk_BT$ if the average kinetic energy is $\\frac32k_BT$.",
      "A molecule moving with velocity component $v_x$ hits a wall perpendicular to $x$ and rebounds, changing its momentum by $2mv_x$. It returns to the same wall every $\\frac{2L}{v_x}$ seconds, so the average force on that wall from this molecule is $\\frac{2mv_x}{2L/v_x}=\\frac{mv_x^2}{L}$.",
      "Summing over $N$ molecules gives a total force $F=\\frac{Nm\\langle v_x^2\\rangle}L$. By symmetry $\\langle v_x^2\\rangle=\\frac13\\langle v^2\\rangle$. The pressure is force over area $L^2$: $P=\\frac{Nm\\langle v^2\\rangle}{3L^3}=\\frac{Nm\\langle v^2\\rangle}{3V}$.",
      "Rewrite as $PV=\\frac23N\\cdot\\frac12m\\langle v^2\\rangle$. With $\\frac12m\\langle v^2\\rangle=\\frac32k_BT$ this gives $PV=\\frac23N\\cdot\\frac32k_BT=Nk_BT$, the ideal gas law (since $Nk_B=nR$).",
    ),
  ],
  stereochemistry: [
    fr(
      "Explain why meso-tartaric acid, which has two stereocenters, is achiral, and describe how you could recognize a meso compound from its structure.",
      "Tartaric acid is HOOC-CH(OH)-CH(OH)-COOH. Each of the two middle carbons is a stereocenter, bonded to H, OH, COOH and the other stereocenter's group.",
      "In the meso form the two stereocenters have opposite configurations, (R,S). The two halves of the molecule are mirror images of each other, so the molecule has an internal plane of symmetry (in a suitable conformation) that cuts it in half.",
      "A molecule with such a mirror plane is superimposable on its mirror image, so it is achiral, and the optical rotation contributed by one half is cancelled by the other. To recognize a meso compound, look for two (or more) stereocenters with opposite configurations arranged symmetrically in a molecule whose two ends are identical.",
    ),
    fr(
      "A sample is $90\\%$ of the $(+)$ enantiomer and $10\\%$ of the $(-)$ enantiomer. Pure $(+)$ has specific rotation $+66.5^\\circ$. Find the enantiomeric excess, the specific rotation of the sample, and the observed rotation of a $0.10\\ \\text{g/mL}$ solution in a $2.0\\ \\text{dm}$ tube.",
      "The enantiomeric excess is $\\text{ee}=\\frac{90-10}{90+10}\\times100\\%=80\\%$.",
      "The specific rotation of the mixture is the ee times the pure value: $0.80\\times66.5^\\circ=+53.2^\\circ$ (the minor enantiomer cancels an equal amount of the major one).",
      "The observed rotation is $\\alpha=[\\alpha]\\,\\ell\\,c=53.2\\times2.0\\times0.10\\approx+10.6^\\circ$.",
    ),
  ],
  "gene-regulation": [
    fr(
      "Describe how the trp operon is repressed when tryptophan is abundant, and predict what happens in a cell with a mutation in the repressor gene that stops the repressor from binding tryptophan.",
      "The trp repressor protein is made in an inactive form. When tryptophan is plentiful, tryptophan acts as a corepressor: it binds the repressor, changing its shape so that it can bind the operator and block RNA polymerase. The genes for tryptophan synthesis are switched off.",
      "When tryptophan is scarce, the repressor stays inactive and cannot bind the operator, so the genes are transcribed and the cell makes tryptophan.",
      "A repressor that cannot bind tryptophan is never activated, so the operator is always free. The operon is transcribed constantly, whether or not tryptophan is present. The cell still grows, but wastes energy and amino acids making tryptophan it does not need.",
    ),
    fr(
      "Even when no lactose is present, an *E. coli* cell makes a few molecules of β-galactosidase and permease. Why does this low background level occur, and why is it essential for the lac operon to be induced?",
      "Repression is not perfect: the repressor sometimes falls off the operator, which lets RNA polymerase make an occasional transcript. So a few molecules of the enzymes are made even without lactose.",
      "When lactose appears, the few permease molecules in the membrane bring some lactose into the cell. The few β-galactosidase molecules convert some of it to allolactose, which is the actual inducer.",
      "Allolactose binds the repressor, which releases the operator, and transcription rises sharply. Without the basal level, there would be no permease to import lactose and no enzyme to make allolactose, so the cell could never switch the operon on.",
    ),
  ],
  "population-genetics": [
    fr(
      "In a population with an autosomal recessive disease allele at frequency $q=0.2$, two unaffected people mate at random. What is the probability that their first child is affected?",
      "Under Hardy-Weinberg, with $p=0.8$ and $q=0.2$: $AA$ has frequency $0.64$, $Aa$ has $2pq=0.32$ and $aa$ has $0.04$. An unaffected person is $AA$ or $Aa$, with total probability $1-0.04=0.96$.",
      "The probability that an unaffected person is a carrier is $\\frac{0.32}{0.96}=\\frac13$.",
      "A child is affected only if both parents are carriers (probability $\\frac13\\cdot\\frac13=\\frac19$) and both pass on the allele (probability $\\frac14$). So the probability is $\\frac19\\cdot\\frac14=\\frac1{36}\\approx2.8\\%$.",
    ),
    fr(
      "Selection acts against the recessive genotype $aa$, which has fitness $1-s$ while $AA$ and $Aa$ have fitness $1$. Starting from Hardy-Weinberg proportions, derive the allele frequency $q'$ after one generation and the change $\\Delta q$.",
      "Before selection the genotype frequencies are $p^2,\\ 2pq,\\ q^2$. After selection they are weighted by fitness: $p^2,\\ 2pq,\\ q^2(1-s)$, with mean fitness $\\bar w=p^2+2pq+q^2(1-s)=1-sq^2$.",
      "The frequency of $a$ among the survivors is $q'=\\frac{pq+q^2(1-s)}{\\bar w}=\\frac{q(p+q-sq)}{1-sq^2}=\\frac{q(1-sq)}{1-sq^2}$.",
      "The change is $\\Delta q=q'-q=\\frac{q-sq^2-q+sq^3}{1-sq^2}=-\\frac{sq^2(1-q)}{1-sq^2}$. For $s=1$ (lethal) this gives $q'=\\frac q{1+q}$, as in the guide. The change is tiny when $q$ is small, because $\\Delta q\\propto q^2$.",
    ),
  ],
});
