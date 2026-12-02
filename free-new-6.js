// Free-response questions for guides added after the first library (batch 6: high school sciences).

Object.assign(FREE_RESPONSE, {
  "reflection-refraction": [
    fr(
      "Use Fermat's principle (light takes the path of least time) to derive the law of reflection. A ray goes from point $A$ at height $a$ above a mirror to point $B$ at height $b$, touching the mirror at a point between them.",
      "Let the horizontal distance between $A$ and $B$ be $d$, and let the ray touch the mirror at distance $x$ from $A$'s foot. The path length is $L(x)=\\sqrt{a^2+x^2}+\\sqrt{b^2+(d-x)^2}$, and since the speed is constant, least time means least length.",
      "Differentiate and set to zero: $\\frac{dL}{dx}=\\frac{x}{\\sqrt{a^2+x^2}}-\\frac{d-x}{\\sqrt{b^2+(d-x)^2}}=0$.",
      "The first term is $\\sin\\theta_i$ and the second is $\\sin\\theta_r$ (the angles from the normal on each side), so $\\sin\\theta_i=\\sin\\theta_r$, giving $\\theta_i=\\theta_r$. (Equivalently, reflect $B$ across the mirror; the shortest path from $A$ to the image of $B$ is a straight line, which makes equal angles.)",
    ),
    fr(
      "An optical fiber has a core of index $n_1=1.50$ surrounded by cladding of index $n_2=1.45$. Find the critical angle at the core-cladding boundary, and the largest angle (from the fiber axis, in air) at which light can enter the end of the fiber and still be guided.",
      "Total internal reflection occurs at the core-cladding boundary when the angle of incidence exceeds $\\theta_c$ with $\\sin\\theta_c=\\frac{n_2}{n_1}=\\frac{1.45}{1.50}=0.9667$, so $\\theta_c\\approx75.2^\\circ$ from the normal to the boundary.",
      "A ray inside the core making an angle $\\alpha$ with the axis hits the wall at an angle of $90^\\circ-\\alpha$ from the normal. We need $90^\\circ-\\alpha\\ge75.2^\\circ$, so $\\alpha\\le14.8^\\circ$.",
      "At the end face, Snell's law gives $\\sin\\theta_{\\text{air}}=n_1\\sin\\alpha=1.50\\sin14.8^\\circ\\approx0.383$ (equivalently $\\sqrt{n_1^2-n_2^2}=\\sqrt{0.1475}=0.384$, the numerical aperture). So $\\theta_{\\text{air}}\\approx22.6^\\circ$: light entering within about $22.6^\\circ$ of the axis is guided.",
    ),
  ],
  "coulombs-law": [
    fr(
      "A charge $q_1=+2.0\\ \\mu\\text{C}$ is at $x=0$ and a charge $q_2=-2.0\\ \\mu\\text{C}$ is at $x=0.20\\ \\text{m}$. Find the net force on a $+1.0\\ \\mu\\text{C}$ test charge at the midpoint $x=0.10\\ \\text{m}$, giving magnitude and direction.",
      "The test charge is $0.10\\ \\text{m}$ from each charge. The force from $q_1$ is repulsive (like charges), so it points away from $q_1$, in the $+x$ direction, with magnitude $F_1=\\frac{(8.99\\times10^9)(2.0\\times10^{-6})(1.0\\times10^{-6})}{(0.10)^2}=1.80\\ \\text{N}$.",
      "The force from $q_2$ is attractive (opposite charges), so it points toward $q_2$, also in the $+x$ direction, with the same magnitude $1.80\\ \\text{N}$.",
      "Both forces point the same way, so they add: $F_{\\text{net}}=1.80+1.80=3.6\\ \\text{N}$ in the $+x$ direction (toward the negative charge). This is a case where superposition means adding vectors, and the vectors here happen to be parallel.",
    ),
    fr(
      "Small pieces of paper are first attracted to a charged comb, and a moment later some jump away from it. Explain both observations in terms of charge.",
      "The pieces of paper are neutral, but the comb's charge (say negative) polarizes them: electrons in the paper shift slightly away from the comb, leaving the near side of each piece slightly positive and the far side slightly negative.",
      "Coulomb's force falls with distance, so the nearer positive side is attracted more strongly than the farther negative side is repelled. The net force is attractive, and the paper is pulled to the comb even though it is neutral overall.",
      "When a piece touches the comb, some electrons can move onto it (conduction), giving it a net negative charge of the same sign as the comb. Now like charges repel, so the piece is pushed away from the comb and may jump off.",
    ),
  ],
  "balancing-equations": [
    fr(
      "Balance the combustion of butane, $\\text{C}_4\\text{H}_{10}+\\text{O}_2\\to\\text{CO}_2+\\text{H}_2\\text{O}$, showing each step, and explain why a fractional coefficient may appear along the way.",
      "Balance carbon first: $4$ carbons on the left give $4\\text{CO}_2$. Balance hydrogen: $10$ hydrogens give $5\\text{H}_2\\text{O}$.",
      "Count oxygen on the right: $4\\times2+5\\times1=13$ atoms. To supply $13$ oxygen atoms we need $\\frac{13}{2}\\text{O}_2$, which is a fraction: $\\text{C}_4\\text{H}_{10}+\\frac{13}2\\text{O}_2\\to4\\text{CO}_2+5\\text{H}_2\\text{O}$.",
      "Equations are written with whole-number coefficients (they count whole molecules), so multiply everything by $2$: $2\\text{C}_4\\text{H}_{10}+13\\text{O}_2\\to8\\text{CO}_2+10\\text{H}_2\\text{O}$. Check: C $8=8$, H $20=20$, O $26=16+10=26$ ✓.",
    ),
    fr(
      "Write the balanced equation for the decomposition of potassium chlorate, $\\text{KClO}_3\\to\\text{KCl}+\\text{O}_2$. Then give the net ionic equation for the reaction of aqueous $\\text{BaCl}_2$ with aqueous $\\text{Na}_2\\text{SO}_4$, and identify the spectator ions.",
      "Decomposition: oxygen is $3$ on the left and $2$ on the right, so use the least common multiple $6$: $2\\text{KClO}_3\\to2\\text{KCl}+3\\text{O}_2$. Check: K $2=2$, Cl $2=2$, O $6=6$ ✓.",
      "Double replacement: $\\text{BaCl}_2(aq)+\\text{Na}_2\\text{SO}_4(aq)\\to\\text{BaSO}_4(s)+2\\text{NaCl}(aq)$, because barium sulfate is insoluble.",
      "Writing the dissolved compounds as ions, $\\text{Ba}^{2+}$ and $\\text{SO}_4^{2-}$ combine to form the solid, while $\\text{Na}^+$ and $\\text{Cl}^-$ appear on both sides unchanged (spectator ions). The net ionic equation is $\\text{Ba}^{2+}(aq)+\\text{SO}_4^{2-}(aq)\\to\\text{BaSO}_4(s)$.",
    ),
  ],
  "periodic-trends": [
    fr(
      "The first and second ionization energies of sodium are $496$ and $4562\\ \\text{kJ/mol}$. Explain this huge jump in terms of electron structure, and say what the jump tells us about sodium's chemistry.",
      "Sodium has the electron configuration $1s^22s^22p^63s^1$. The first electron removed is the lone $3s$ valence electron, which is in the outer shell, far from the nucleus and shielded by $10$ inner electrons, so it comes off easily ($496$).",
      "The second electron must come from the $2p$ subshell of the $n=2$ shell, which is much closer to the nucleus and feels a much higher effective nuclear charge. Removing it takes about nine times more energy ($4562$).",
      "The jump shows that sodium has only one valence electron: it readily loses one electron to form Na$^+$ (with a stable neon-like configuration) but will not lose a second under ordinary conditions. That is why sodium forms $+1$ ions, as in NaCl.",
    ),
    fr(
      "Rank the atoms Na, Mg, S and Cl by atomic radius, and rank the isoelectronic ions $\\text{S}^{2-}$, $\\text{Cl}^-$, $\\text{K}^+$ and $\\text{Ca}^{2+}$ by ionic radius. Explain each ranking.",
      "Na, Mg, S and Cl are all in period $3$. Across a period the effective nuclear charge increases while the electrons enter the same shell, so the radius decreases: $\\text{Na}>\\text{Mg}>\\text{S}>\\text{Cl}$.",
      "The ions $\\text{S}^{2-}$, $\\text{Cl}^-$, $\\text{K}^+$ and $\\text{Ca}^{2+}$ all have $18$ electrons, but they have $16,17,19,20$ protons. With the same electron cloud, more protons pull it in more tightly, so the radius falls as the proton count rises.",
      "The order from largest to smallest is $\\text{S}^{2-}>\\text{Cl}^->\\text{K}^+>\\text{Ca}^{2+}$. This shows that size depends on nuclear charge as well as on the number of electrons.",
    ),
  ],
  "mitosis-cell-cycle": [
    fr(
      "A student counts $200$ cells in a root tip: $150$ in interphase, $30$ in prophase, $10$ in metaphase, $6$ in anaphase and $4$ in telophase. If the whole cell cycle lasts $20$ hours, estimate how long each stage lasts and explain why the method works.",
      "The fraction of cells seen in a stage approximates the fraction of the cycle spent there, because in a population of cells at random points in the cycle, a stage that lasts longer is caught more often.",
      "Interphase: $\\frac{150}{200}\\times20=15$ hours. Prophase: $\\frac{30}{200}\\times20=3$ hours. Metaphase: $\\frac{10}{200}\\times20=1$ hour. Anaphase: $\\frac6{200}\\times20=0.6$ hours ($36$ minutes). Telophase: $\\frac4{200}\\times20=0.4$ hours ($24$ minutes).",
      "These add to $20$ hours. The method assumes the cells are dividing at random, unsynchronized times, and a larger count gives a more accurate estimate. It also shows that most of the cycle is spent in interphase, and that anaphase is the shortest stage of mitosis.",
    ),
    fr(
      "Explain how a mutation that disables the tumor suppressor gene p53 can lead to cancer, and contrast this with a mutation in a proto-oncogene such as Ras that locks it \"on\". Use the analogy of a car's brake and accelerator.",
      "p53 acts like a **brake**: when DNA is damaged, p53 stops the cell cycle at a checkpoint so that repair can happen, or triggers cell death if repair fails.",
      "If p53 is disabled, cells with damaged DNA are no longer stopped. They keep dividing and copy their mutations into daughter cells, so further mutations accumulate. This is why p53 is called the guardian of the genome and is mutated in about half of human cancers.",
      "A proto-oncogene such as Ras acts like an **accelerator**: it passes growth signals that push the cell to divide. A mutation locking it on is like a stuck accelerator: the cell receives a constant signal to divide even without growth factors. Cancer usually needs both: a stuck accelerator (oncogene activated) and failed brakes (tumor suppressors lost), so several mutations accumulate over time.",
    ),
  ],
  "food-webs": [
    fr(
      "In the small food web grass $\\to$ rabbit $\\to$ fox; grass $\\to$ mouse $\\to$ snake $\\to$ hawk; mouse $\\to$ hawk; mouse $\\to$ fox, a disease wipes out most of the snakes. Predict the short-term effects on the mouse, hawk, fox and grass populations, and explain why the prediction is uncertain.",
      "Mice lose a predator, so the mouse population is likely to increase. More mice means more food for the hawk and the fox, which may then increase.",
      "More mice eat more grass, so the grass may be reduced; but the extra fox numbers may also eat more rabbits, which would reduce grazing on grass by rabbits. The hawk loses one prey (snakes) but gains from more mice, so its change could go either way.",
      "The predictions are uncertain because the web has several links: the mouse increase also increases competition for grass and can be limited by food supply, the hawk and fox can switch prey, and the size of each effect depends on how much each predator relied on snakes. Real webs often respond in ways that are hard to predict from the diagram alone.",
    ),
    fr(
      "In an estuary, DDT concentrations (ppm) were roughly: water $0.00005$, plankton $0.04$, small fish $0.5$, large fish $2$, fish-eating birds $25$. Calculate the magnification at each step and overall, and explain why a toxin at a harmless level in the water can still harm top predators.",
      "Step by step: plankton/water $=\\frac{0.04}{0.00005}=800$; small fish/plankton $=\\frac{0.5}{0.04}=12.5$; large fish/small fish $=\\frac{2}{0.5}=4$; birds/large fish $=\\frac{25}{2}=12.5$.",
      "Overall, birds/water $=\\frac{25}{0.00005}=500{,}000$, which equals the product $800\\times12.5\\times4\\times12.5$.",
      "The toxin is fat-soluble and persistent, so organisms store it rather than excrete it. Each predator eats many prey and accumulates the toxin from all of them, so the concentration rises at every step. A concentration that seems negligible in the water can reach harmful levels in top predators, such as eagles whose eggshells were thinned by DDT.",
    ),
  ],
});
