// Built-in topics: reflection and refraction, Coulomb's law, balancing equations, periodic trends,
// mitosis and the cell cycle, food webs.
(() => {
  const { chart, text, line, arrow, circle, ellipse, rect, poly, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "reflection-refraction",
      subject: "Physics",
      stage: "High school",
      title: "Reflection and Refraction of Light",
      keywords: ["reflection", "refraction", "snell's law", "index of refraction", "law of reflection", "total internal reflection", "critical angle", "optical fiber", "apparent depth", "bending of light", "mirage"],
      intro: [
        "When light reaches the boundary between two materials, some of it **reflects** (bounces back) and some **refracts** (passes through and changes direction).",
        "The **law of reflection**: the angle of incidence equals the angle of reflection, $\\theta_i=\\theta_r$, both measured from the **normal** (the line perpendicular to the surface).",
        "**Refraction** happens because light travels at different speeds in different materials. The **index of refraction** $n=\\dfrac cv$ compares the speed of light in a vacuum $c$ with its speed $v$ in the material. **Snell's law** gives the bending: $n_1\\sin\\theta_1=n_2\\sin\\theta_2$.",
      ],
      key: [
        "**Typical indices:** air $\\approx1.00$, water $1.33$, glass about $1.5$, diamond $2.42$. A higher $n$ means slower light.",
        "**Entering a slower medium** (higher $n$), light bends **toward** the normal; entering a faster medium it bends **away**.",
        "**Total internal reflection:** going from higher $n_1$ to lower $n_2$, beyond the **critical angle** $\\sin\\theta_c=\\dfrac{n_2}{n_1}$ no light passes through; all of it reflects.",
        "**Applications:** optical fibers, prisms, lenses, binoculars and diamonds' sparkle all rely on refraction and total internal reflection.",
        "**Apparent depth:** an object under water looks closer to the surface, at about $\\dfrac{\\text{real depth}}{n}$ when viewed from above.",
      ],
      theory: [
        "**Wave explanation.** When a wavefront crosses at an angle, the part entering the slower medium slows first, so the wavefront pivots. This is Huygens' principle, and it yields Snell's law.",
        "**Fermat's principle.** Light takes the path of least time between two points. Both reflection and refraction follow from this one rule.",
        "**Dispersion.** The index depends slightly on wavelength (violet bends more than red), so a prism splits white light into colors and raindrops make rainbows.",
        "**Frequency does not change.** When light enters a new medium, its speed and wavelength change but its frequency stays the same.",
      ],
      proofs: [
        "**Snell's law from wavefronts.** A wavefront meets the boundary at angle $\\theta_1$. In the time $\\Delta t$ for one end to travel $v_1\\Delta t$ in medium $1$, the other end travels $v_2\\Delta t$ in medium $2$. Geometry gives $\\sin\\theta_1=\\frac{v_1\\Delta t}{L}$ and $\\sin\\theta_2=\\frac{v_2\\Delta t}{L}$ for the same boundary length $L$, so $\\frac{\\sin\\theta_1}{v_1}=\\frac{\\sin\\theta_2}{v_2}$. With $v=\\frac cn$, this is $n_1\\sin\\theta_1=n_2\\sin\\theta_2$.",
        "**Light entering water.** Light in air at $30^\\circ$ enters water: $\\sin\\theta_2=\\frac{1.00\\sin30^\\circ}{1.33}=0.376$, so $\\theta_2\\approx22.1^\\circ$, bent toward the normal.",
        "**Critical angles.** For water to air: $\\sin\\theta_c=\\frac1{1.33}=0.752$, so $\\theta_c\\approx48.8^\\circ$. For glass ($n=1.5$) to air: $\\sin\\theta_c=\\frac1{1.5}=0.667$, so $\\theta_c\\approx41.8^\\circ$. A glass prism turning light by $90^\\circ$ with $45^\\circ$ incidence therefore reflects totally.",
        "**Apparent depth.** Looking straight down into a pool of real depth $d$, rays from the bottom bend away from the normal as they leave the water. They appear to come from a depth of $\\frac dn$. For $d=2.0\\ \\text{m}$ and $n=1.33$, the bottom seems to be at $1.5\\ \\text{m}$.",
        "**The law of reflection from images.** A mirror makes an image as far behind it as the object is in front. Drawing the straight line from the image to the observer's eye shows the ray's path, and the angles with the normal come out equal.",
        "**Why frequency stays fixed.** The wave crests arriving at the boundary per second must equal the crests leaving per second, or crests would pile up. So $f$ is constant, and since $v=f\\lambda$, a smaller $v$ means a shorter wavelength: $\\lambda'=\\frac\\lambda n$.",
      ],
      example: [
        "A straw in a glass of water looks bent at the water's surface because light from the submerged part refracts as it leaves the water.",
        "Optical fibers carry internet signals by total internal reflection: light stays inside the glass core as it bounces along the cable.",
        "A mirage on a hot road appears when light from the sky bends upward through warm, less dense air near the pavement, so the road seems to shine like water.",
      ],
      mistakes: [
        "Measuring angles from the surface instead of from the normal. Snell's law uses angles from the normal.",
        "Thinking light always bends toward the normal. It bends toward it only when entering a higher-index medium.",
        "Saying that the frequency of light changes in glass. Its speed and wavelength change, not its frequency.",
      ],
      formulas: [
        "$\\theta_i=\\theta_r$",
        "$n=\\frac cv$; $n_1\\sin\\theta_1=n_2\\sin\\theta_2$",
        "$\\sin\\theta_c=\\frac{n_2}{n_1}$ (for $n_1>n_2$)",
        "$\\lambda'=\\frac\\lambda n$; $f$ unchanged",
        "apparent depth $\\approx\\frac{d}{n}$",
      ],
      deep: {
        intro: [
          "**Rainbows.** Sunlight refracts into a raindrop, reflects off the back, and refracts out again; different colors leave at slightly different angles ($42^\\circ$ for red, $40^\\circ$ for violet from the antisolar direction).",
          "**Why the sky matters.** Atmospheric refraction lets us see the Sun a little after it has geometrically set.",
          "**Everyday optics.** Eyeglasses, cameras and microscopes are all made with carefully shaped refracting surfaces.",
        ],
        key: [
          "**Prisms:** light refracts twice, and since $n$ depends on color, the beam spreads into a spectrum.",
          "**Lenses:** a converging lens bends parallel rays toward a focal point because of refraction at its curved surfaces.",
          "**Polarization by reflection:** at Brewster's angle $\\tan\\theta_B=\\frac{n_2}{n_1}$, reflected light is completely polarized.",
        ],
        example: [
          "**Rainbow angle.** The primary rainbow's red band is about $42^\\circ$ from the direction opposite the Sun.",
          "**Fiber.** A fiber core with $n=1.50$ inside cladding $n=1.45$ has critical angle $\\arcsin\\frac{1.45}{1.50}\\approx75.2^\\circ$, so rays hitting the wall at more than $75.2^\\circ$ from the normal stay trapped.",
          "**Diamond.** The critical angle of diamond to air is $\\arcsin\\frac1{2.42}\\approx24.4^\\circ$, so light is easily trapped and sparkles.",
        ],
        mistakes: [
          "Forgetting that total internal reflection requires going from a higher to a lower index.",
          "Using degrees in a calculator set to radians when finding $\\sin^{-1}$.",
          "Assuming all colors bend the same amount in glass.",
        ],
        formulas: [
          "Brewster: $\\tan\\theta_B=\\frac{n_2}{n_1}$",
          "diamond: $n=2.42$, $\\theta_c\\approx24.4^\\circ$",
          "dispersion: $n$ larger for violet",
        ],
      },
      quiz: [
        mc("Basics", "The law of reflection states", "$\\theta_i=\\theta_r$ measured from the normal", ["$\\theta_i=90^\\circ-\\theta_r$", "$\\theta_i=2\\theta_r$", "$\\theta_i=\\theta_r$ from the surface only"], "Equal angles from the normal."),
        mc("Basics", "The index of refraction $n$ equals", "$\\frac cv$", ["$\\frac vc$", "$c\\,v$", "$c-v$"], "The ratio of vacuum speed to speed in the material."),
        mc("Key ideas", "Entering a medium with a higher $n$, light bends", "toward the normal", ["away from the normal", "not at all", "along the surface"], "It slows down."),
        mc("Key ideas", "Total internal reflection can occur when light goes from", "a higher index to a lower index", ["a lower index to a higher index", "air to water", "vacuum to glass"], "Beyond the critical angle."),
        mc("Worked examples", "Light at $30^\\circ$ in air enters water ($n=1.33$). The refracted angle is about", "$22^\\circ$", ["$30^\\circ$", "$40^\\circ$", "$12^\\circ$"], "$\\sin\\theta_2=0.376$."),
        mc("Worked examples", "The critical angle for water to air is about", "$48.8^\\circ$", ["$22^\\circ$", "$90^\\circ$", "$30^\\circ$"], "$\\arcsin\\frac1{1.33}$."),
        mc("Worked examples", "A pool $2.0\\ \\text{m}$ deep appears from above to be about", "$1.5\\ \\text{m}$ deep", ["$2.7\\ \\text{m}$", "$2.0\\ \\text{m}$", "$1.0\\ \\text{m}$"], "$\\frac{2.0}{1.33}$.", true),
        mc("Theory and proofs", "Snell's law can be derived from", "the change in wave speed across the boundary", ["conservation of charge", "the Doppler effect", "Newton's third law"], "Wavefronts pivot."),
        mc("Theory and proofs", "When light enters glass, which quantity does not change?", "its frequency", ["its speed", "its wavelength", "its direction"], "Crests are conserved."),
        mc("Theory and proofs", "Fermat's principle says light follows the path of", "least time", ["least distance always", "greatest speed only", "most reflections"], "Reflection and refraction both follow.", true),
        mc("Common mistakes", "In Snell's law angles are measured from", "the normal", ["the surface", "the horizon", "the light source"], "The line perpendicular to the boundary."),
        mc("Common mistakes", "Light always bends toward the normal", "false: it bends away when entering a lower index", ["true", "true in water only", "true in air"], "It depends on the indices."),
        mc("Common mistakes", "The wavelength of light in glass compared with air is", "shorter", ["longer", "the same", "zero"], "$\\lambda'=\\frac\\lambda n$.", true),
        mc("Quick reference", "Snell's law is", "$n_1\\sin\\theta_1=n_2\\sin\\theta_2$", ["$n_1\\cos\\theta_1=n_2\\cos\\theta_2$", "$\\frac{n_1}{\\sin\\theta_1}=n_2$", "$n_1+\\theta_1=n_2+\\theta_2$"], "The bending rule."),
        mc("Quick reference", "A prism separates white light into colors because", "$n$ depends on wavelength", ["white light is not light", "colors have different frequencies in air only", "prisms absorb colors"], "Dispersion."),
      ],
    },
    {
      id: "coulombs-law",
      subject: "Physics",
      stage: "High school",
      title: "Static Electricity and Coulomb's Law",
      keywords: ["static electricity", "coulomb's law", "electric charge", "conservation of charge", "charging by induction", "electric force", "conductors and insulators", "elementary charge", "triboelectric", "electric field strength", "superposition of forces"],
      intro: [
        "Matter contains positive charges (protons) and negative charges (electrons). **Like charges repel and opposite charges attract.** Objects are normally neutral, but rubbing can move electrons from one to another, leaving a charge: **static electricity**.",
        "Two facts about charge: it is **conserved** (never created or destroyed, only moved) and **quantized** (always a whole-number multiple of the elementary charge $e=1.6\\times10^{-19}\\ \\text{C}$).",
        "**Coulomb's law** gives the force between two point charges: $F=k\\dfrac{|q_1q_2|}{r^2}$ with $k=8.99\\times10^9\\ \\text{N m}^2/\\text{C}^2$. The force falls as the square of the distance.",
      ],
      key: [
        "**Conductors** (metals) let charge move freely. **Insulators** (rubber, glass, plastic) hold charge in place.",
        "**Three ways to charge:** by friction, by contact (conduction), and by **induction** (bringing a charged object near, without touching, and grounding).",
        "**Inverse-square law:** doubling the distance cuts the force to $\\frac14$; tripling cuts it to $\\frac19$.",
        "**Superposition:** the net force on a charge is the vector sum of the forces from each other charge.",
        "**Electric field** $E=\\dfrac Fq$ is the force per unit charge, so a charge $Q$ makes a field $E=k\\dfrac{Q}{r^2}$ at distance $r$.",
      ],
      theory: [
        "**Similar to gravity, but far stronger.** Coulomb's law has the same inverse-square form as Newton's law of gravitation, but electric forces between particles dwarf gravitational ones. Gravity dominates on large scales only because matter is nearly neutral.",
        "**Force as a vector.** The force acts along the line joining the charges, attractive for opposite signs and repulsive for like signs.",
        "**Field picture.** Instead of charges acting at a distance, each charge fills space with a field, and other charges respond to the field where they are.",
        "**Why neutral objects are attracted.** A charged rod polarizes a neutral object, pulling its opposite charges closer and pushing its like charges farther, and the nearer charges attract more strongly.",
      ],
      proofs: [
        "**A numerical force.** Two charges of $1\\ \\mu\\text{C}$ ($10^{-6}\\ \\text{C}$) a distance $0.10\\ \\text{m}$ apart repel with $F=\\frac{(8.99\\times10^9)(10^{-6})^2}{(0.10)^2}=0.90\\ \\text{N}$, about the weight of a small apple.",
        "**Electric versus gravitational force in hydrogen.** At the Bohr radius $5.3\\times10^{-11}\\ \\text{m}$, the electric force between the proton and the electron is $\\frac{(8.99\\times10^9)(1.6\\times10^{-19})^2}{(5.3\\times10^{-11})^2}\\approx8.2\\times10^{-8}\\ \\text{N}$. The gravitational force is $\\frac{G m_pm_e}{r^2}\\approx3.6\\times10^{-47}\\ \\text{N}$. The electric force is about $2\\times10^{39}$ times larger.",
        "**The inverse-square law.** If $r$ doubles, $F\\propto\\frac1{r^2}$ becomes $\\frac1{(2r)^2}=\\frac14$ of the original. For the charges above, at $0.20\\ \\text{m}$ the force is $0.225\\ \\text{N}$.",
        "**A point of zero field.** Put $+q$ at $x=0$ and $+4q$ at $x=3\\ \\text{m}$. Between them the fields oppose, and cancel where $\\frac{kq}{x^2}=\\frac{4kq}{(3-x)^2}$. Taking square roots, $3-x=2x$, so $x=1\\ \\text{m}$: the zero point is closer to the smaller charge.",
        "**Charging by induction.** Bring a negatively charged rod near a neutral metal sphere without touching. Electrons in the sphere are pushed to the far side, leaving the near side positive. If the far side is touched to the ground, electrons flow away. Removing the ground and then the rod leaves the sphere with a net **positive** charge, opposite to the rod's.",
        "**Conservation of charge.** Two identical metal spheres with charges $+6\\ \\mu\\text{C}$ and $-2\\ \\mu\\text{C}$ touch and separate. The total $+4\\ \\mu\\text{C}$ is shared equally, so each has $+2\\ \\mu\\text{C}$, and the total is unchanged.",
      ],
      example: [
        "Combing dry hair with a plastic comb moves electrons onto the comb. The charged comb then attracts small bits of paper.",
        "Lightning is a huge static discharge: charge separated in a storm cloud flows to the ground or another cloud.",
        "A photocopier uses static electricity to attract toner powder to a charged drum in the pattern of the page.",
      ],
      mistakes: [
        "Thinking that the force depends on distance linearly. It falls as $\\frac1{r^2}$.",
        "Forgetting that the force is a vector, and adding forces from several charges as numbers instead of as vectors.",
        "Believing that charging creates new charge. Charge is only transferred.",
      ],
      formulas: [
        "$F=k\\frac{|q_1q_2|}{r^2}$; $k=8.99\\times10^9\\ \\text{N m}^2/\\text{C}^2$",
        "$e=1.6\\times10^{-19}\\ \\text{C}$",
        "$E=\\frac Fq=k\\frac Q{r^2}$",
        "doubling $r$: force $\\times\\frac14$",
        "total charge is conserved",
      ],
      deep: {
        intro: [
          "**History.** Charles-Augustin de Coulomb measured this force with a torsion balance in $1785$, finding the inverse-square law.",
          "**Charge as a property.** Charge, like mass, is a basic property of particles. There are two kinds, called positive and negative by Benjamin Franklin.",
          "**Atomic structure.** Electric forces hold electrons to nuclei, atoms together in molecules, and ultimately determine all of chemistry.",
        ],
        key: [
          "**Permittivity form:** $k=\\frac1{4\\pi\\varepsilon_0}$ with $\\varepsilon_0=8.85\\times10^{-12}\\ \\text{C}^2/(\\text{N m}^2)$.",
          "**Electric potential energy:** $U=k\\frac{q_1q_2}r$, positive for like charges (stored energy when pushed together).",
          "**Shielding:** inside a hollow conductor the field is zero, which is why a car or airplane protects people from lightning.",
        ],
        example: [
          "**The coulomb is large.** One coulomb is about $6.2\\times10^{18}$ elementary charges, so a static spark involves tiny fractions of a coulomb.",
          "**Potential energy.** Two protons $10^{-15}\\ \\text{m}$ apart have $U=\\frac{(8.99\\times10^9)(1.6\\times10^{-19})^2}{10^{-15}}\\approx2.3\\times10^{-13}\\ \\text{J}$, the energy scale of nuclear reactions.",
          "**Faraday cage.** A microwave oven's metal mesh keeps microwaves inside while letting you see the food.",
        ],
        mistakes: [
          "Using the wrong sign convention. The signs tell whether the force is attractive or repulsive; the formula with absolute values gives the magnitude.",
          "Confusing the unit coulomb with the unit of current, the ampere (one coulomb per second).",
          "Assuming that insulators cannot be charged. They hold charge well because it cannot move.",
        ],
        formulas: [
          "$k=\\frac1{4\\pi\\varepsilon_0}$",
          "$U=k\\frac{q_1q_2}{r}$",
          "$1\\ \\text{C}\\approx6.2\\times10^{18}\\ e$",
        ],
      },
      quiz: [
        mc("Basics", "Like charges", "repel each other", ["attract each other", "ignore each other", "neutralize each other"], "Opposites attract."),
        mc("Basics", "The elementary charge is about", "$1.6\\times10^{-19}\\ \\text{C}$", ["$1\\ \\text{C}$", "$9\\times10^{9}\\ \\text{C}$", "$10^{-6}\\ \\text{C}$"], "The charge of a proton."),
        mc("Key ideas", "If the distance between two charges doubles, the force", "becomes $\\frac14$ as large", ["becomes half", "doubles", "stays the same"], "Inverse-square law."),
        mc("Key ideas", "Charge by induction ends with the object charged", "oppositely to the charged object brought near", ["the same as the object", "neutral", "doubled"], "Electrons are driven to ground."),
        mc("Worked examples", "Two $1\\ \\mu\\text{C}$ charges $0.10\\ \\text{m}$ apart repel with a force of about", "$0.90\\ \\text{N}$", ["$9\\ \\text{N}$", "$0.09\\ \\text{N}$", "$90\\ \\text{N}$"], "$\\frac{kq^2}{r^2}$."),
        mc("Worked examples", "In hydrogen the electric force exceeds gravity by about", "$10^{39}$ times", ["$10$ times", "$10^6$ times", "$10^{12}$ times"], "Electric forces dominate at atomic scales."),
        mc("Worked examples", "With $+q$ at $x=0$ and $+4q$ at $x=3$, the field is zero at", "$x=1$", ["$x=1.5$", "$x=2$", "$x=0.5$"], "$3-x=2x$.", true),
        mc("Theory and proofs", "Coulomb's law has the same form as", "Newton's law of gravitation", ["Ohm's law", "Snell's law", "Hooke's law"], "Both inverse-square."),
        mc("Theory and proofs", "A charged rod attracts a neutral object because it", "polarizes the object, so the nearer charges attract more", ["charges it", "melts it", "adds mass"], "Nearer opposite charges pull more strongly."),
        mc("Theory and proofs", "When two identical spheres with $+6\\ \\mu\\text{C}$ and $-2\\ \\mu\\text{C}$ touch, each ends with", "$+2\\ \\mu\\text{C}$", ["$+4\\ \\mu\\text{C}$", "$+8\\ \\mu\\text{C}$", "$0$"], "Total $+4$ shared equally.", true),
        mc("Common mistakes", "The electric force depends on distance as", "$\\frac1{r^2}$", ["$\\frac1r$", "$r$", "$r^2$"], "Not linear."),
        mc("Common mistakes", "Net force from several charges is found by", "adding the force vectors", ["adding the magnitudes only", "multiplying them", "averaging them"], "Direction matters."),
        mc("Common mistakes", "Rubbing two objects together", "transfers charge but does not create it", ["creates new charge", "destroys charge", "makes protons move"], "Electrons move.", true),
        mc("Quick reference", "Coulomb's law is", "$F=k\\frac{|q_1q_2|}{r^2}$", ["$F=k\\frac{q_1q_2}{r}$", "$F=kq_1q_2r^2$", "$F=\\frac{r^2}{kq_1q_2}$"], "$k=8.99\\times10^9$."),
        mc("Quick reference", "The electric field of a point charge is", "$k\\frac{Q}{r^2}$", ["$kQr^2$", "$k\\frac Qr$", "$\\frac{Q}{kr^2}$"], "Force per unit charge."),
      ],
    },
    {
      id: "balancing-equations",
      subject: "Chemistry",
      stage: "High school",
      title: "Balancing Chemical Equations and Types of Reactions",
      keywords: ["balancing equations", "chemical equations", "conservation of mass", "synthesis reaction", "decomposition reaction", "single replacement", "double replacement", "combustion reaction", "precipitation reaction", "net ionic equation", "coefficients", "reaction types"],
      intro: [
        "A **chemical equation** shows reactants (on the left) turning into products (on the right). By the **law of conservation of mass**, atoms are neither created nor destroyed, so every element must have the **same number of atoms on both sides**: the equation must be **balanced**.",
        "We balance by adding **coefficients** (numbers in front of formulas). We never change **subscripts**, because changing a subscript changes the substance: $\\text{H}_2\\text{O}$ is water, but $\\text{H}_2\\text{O}_2$ is hydrogen peroxide.",
        "Reactions fall into patterns: **synthesis**, **decomposition**, **single replacement**, **double replacement** and **combustion**. Recognizing the pattern helps predict the products.",
      ],
      key: [
        "**Method:** (1) write the correct formulas; (2) count atoms of each element on each side; (3) adjust coefficients, usually saving hydrogen and oxygen for last; (4) recheck all atoms; (5) reduce to the smallest whole numbers.",
        "**Synthesis:** $A+B\\to AB$ (for example $2\\text{H}_2+\\text{O}_2\\to2\\text{H}_2\\text{O}$). **Decomposition:** $AB\\to A+B$.",
        "**Single replacement:** $A+BC\\to AC+B$ (a more reactive metal displaces a less reactive one). **Double replacement:** $AB+CD\\to AD+CB$ (often a precipitate, gas or water forms).",
        "**Combustion:** a fuel reacts with oxygen, giving $\\text{CO}_2$ and $\\text{H}_2\\text{O}$ for hydrocarbons.",
        "**State symbols:** (s), (l), (g), (aq) show solid, liquid, gas and dissolved in water.",
      ],
      theory: [
        "**Why coefficients are whole numbers.** They count whole molecules or formula units, which come in whole numbers, and they also give the mole ratios used in stoichiometry.",
        "**Conservation of charge.** In ionic equations the total charge must balance as well as the atoms.",
        "**Net ionic equations** remove spectator ions that appear unchanged on both sides, showing only the species that actually react.",
        "**Predicting reactions.** The activity series ranks metals by reactivity, and solubility rules tell which double-replacement products form precipitates.",
      ],
      proofs: [
        "**Propane combustion.** Start with $\\text{C}_3\\text{H}_8+\\text{O}_2\\to\\text{CO}_2+\\text{H}_2\\text{O}$. Balance carbon: $3\\text{CO}_2$. Balance hydrogen: $4\\text{H}_2\\text{O}$. Count oxygen on the right: $6+4=10$ atoms, so $5\\text{O}_2$. Result: $\\text{C}_3\\text{H}_8+5\\text{O}_2\\to3\\text{CO}_2+4\\text{H}_2\\text{O}$. Check: C $3=3$, H $8=8$, O $10=10$.",
        "**Iron rusting.** $\\text{Fe}+\\text{O}_2\\to\\text{Fe}_2\\text{O}_3$. Oxygen is $2$ on the left and $3$ on the right, so use the least common multiple $6$: $3\\text{O}_2$ and $2\\text{Fe}_2\\text{O}_3$. Then iron needs $4$: $4\\text{Fe}+3\\text{O}_2\\to2\\text{Fe}_2\\text{O}_3$.",
        "**Single replacement.** $\\text{Al}+\\text{HCl}\\to\\text{AlCl}_3+\\text{H}_2$. Chlorine: $3$ on the right, so $3\\text{HCl}$ would give $3\\text{H}$ but $\\text{H}_2$ needs even numbers: use $6\\text{HCl}$, $2\\text{AlCl}_3$, $3\\text{H}_2$, and $2\\text{Al}$. Result: $2\\text{Al}+6\\text{HCl}\\to2\\text{AlCl}_3+3\\text{H}_2$ (Al $2$, Cl $6$, H $6$).",
        "**Mass is conserved.** In $2\\text{H}_2+\\text{O}_2\\to2\\text{H}_2\\text{O}$, the reactant mass is $2(2.0)+32.0=36.0\\ \\text{g/mol}$ of reaction, and the product is $2(18.0)=36.0$, equal.",
        "**A precipitation reaction.** $\\text{AgNO}_3(aq)+\\text{NaCl}(aq)\\to\\text{AgCl}(s)+\\text{NaNO}_3(aq)$. In ionic form, Na$^+$ and NO$_3^-$ appear on both sides unchanged (spectators), so the **net ionic equation** is $\\text{Ag}^+(aq)+\\text{Cl}^-(aq)\\to\\text{AgCl}(s)$.",
        "**Why subscripts cannot change.** Writing $\\text{H}_2+\\text{O}_2\\to\\text{H}_2\\text{O}$ and \"fixing\" the oxygen by writing $\\text{H}_2\\text{O}_2$ makes a different compound, so the equation would no longer describe the reaction of hydrogen and oxygen to water.",
      ],
      example: [
        "Burning methane: $\\text{CH}_4+2\\text{O}_2\\to\\text{CO}_2+2\\text{H}_2\\text{O}$ (C $1$, H $4$, O $4$ on each side).",
        "Decomposition of hydrogen peroxide: $2\\text{H}_2\\text{O}_2\\to2\\text{H}_2\\text{O}+\\text{O}_2$.",
        "Zinc in copper sulfate: $\\text{Zn}+\\text{CuSO}_4\\to\\text{ZnSO}_4+\\text{Cu}$, since zinc is more reactive than copper.",
      ],
      mistakes: [
        "Changing subscripts to balance, which changes the substances.",
        "Balancing one element and forgetting to recheck the others after changing a coefficient.",
        "Leaving fractional coefficients or coefficients that can all be divided by a common factor.",
      ],
      formulas: [
        "same number of each atom on both sides",
        "change coefficients, never subscripts",
        "synthesis $A+B\\to AB$; decomposition $AB\\to A+B$",
        "single: $A+BC\\to AC+B$; double: $AB+CD\\to AD+CB$",
        "hydrocarbon combustion $\\to\\text{CO}_2+\\text{H}_2\\text{O}$",
      ],
      deep: {
        intro: [
          "**Lavoisier.** Antoine Lavoisier showed in the $1700$s that the total mass is the same before and after a reaction in a closed system.",
          "**Symbolic language.** Equations are a compact, international language, with the same symbols understood by chemists everywhere.",
          "**Stoichiometry's starting point.** A balanced equation is needed before you can compute amounts of reactants and products.",
        ],
        key: [
          "**Fractions can help temporarily.** For $\\text{C}_2\\text{H}_6+\\text{O}_2\\to\\text{CO}_2+\\text{H}_2\\text{O}$ you may reach $\\frac72\\text{O}_2$; multiply everything by $2$ to clear the fraction.",
          "**Polyatomic ions:** if an ion such as sulfate appears on both sides unchanged, balance it as a single unit.",
          "**Acid-base neutralization:** an acid plus a base gives a salt plus water, for example $\\text{HCl}+\\text{NaOH}\\to\\text{NaCl}+\\text{H}_2\\text{O}$.",
        ],
        example: [
          "**Clearing a fraction.** $\\text{C}_2\\text{H}_6+\\frac72\\text{O}_2\\to2\\text{CO}_2+3\\text{H}_2\\text{O}$ becomes $2\\text{C}_2\\text{H}_6+7\\text{O}_2\\to4\\text{CO}_2+6\\text{H}_2\\text{O}$.",
          "**Polyatomic ion.** $\\text{Pb(NO}_3)_2+2\\text{KI}\\to\\text{PbI}_2+2\\text{KNO}_3$ balances nitrate as a unit ($2$ on each side).",
          "**Neutralization.** $\\text{H}_2\\text{SO}_4+2\\text{NaOH}\\to\\text{Na}_2\\text{SO}_4+2\\text{H}_2\\text{O}$.",
        ],
        mistakes: [
          "Splitting a polyatomic ion that stays intact into separate atoms and making the counting harder.",
          "Writing an incorrect formula for an ionic compound, such as $\\text{MgCl}$ instead of $\\text{MgCl}_2$.",
          "Forgetting to write the state symbols when asked.",
        ],
        formulas: [
          "clear fractions by multiplying through",
          "balance polyatomic ions as units",
          "acid $+$ base $\\to$ salt $+$ water",
        ],
      },
      quiz: [
        mc("Basics", "A balanced equation has", "the same number of each atom on both sides", ["the same number of molecules on both sides", "the same coefficients on both sides", "no subscripts"], "Conservation of mass."),
        mc("Basics", "To balance an equation you change", "coefficients", ["subscripts", "element symbols", "charges only"], "Subscripts define the substance."),
        mc("Key ideas", "$A+B\\to AB$ is a", "synthesis reaction", ["decomposition reaction", "combustion reaction", "double replacement"], "Two substances combine."),
        mc("Key ideas", "Burning a hydrocarbon in oxygen gives", "$\\text{CO}_2$ and $\\text{H}_2\\text{O}$", ["$\\text{CO}$ and $\\text{H}_2$", "$\\text{C}$ and $\\text{O}_2$", "$\\text{CH}_4$ and $\\text{O}$"], "Complete combustion."),
        mc("Worked examples", "In balanced propane combustion the coefficient of $\\text{O}_2$ is", "$5$", ["$3$", "$4$", "$10$"], "$\\text{C}_3\\text{H}_8+5\\text{O}_2\\to3\\text{CO}_2+4\\text{H}_2\\text{O}$."),
        mc("Worked examples", "Balanced rusting is", "$4\\text{Fe}+3\\text{O}_2\\to2\\text{Fe}_2\\text{O}_3$", ["$2\\text{Fe}+\\text{O}_2\\to\\text{Fe}_2\\text{O}_3$", "$\\text{Fe}+\\text{O}_2\\to\\text{FeO}_2$", "$3\\text{Fe}+2\\text{O}_2\\to\\text{Fe}_3\\text{O}_4$"], "Iron $4$, oxygen $6$."),
        mc("Worked examples", "The net ionic equation for $\\text{AgNO}_3+\\text{NaCl}$ is", "$\\text{Ag}^++\\text{Cl}^-\\to\\text{AgCl}(s)$", ["$\\text{Na}^++\\text{NO}_3^-\\to\\text{NaNO}_3$", "$\\text{AgNO}_3\\to\\text{AgCl}$", "$\\text{Ag}+\\text{Cl}\\to\\text{AgCl}$"], "Spectator ions are omitted.", true),
        mc("Theory and proofs", "Spectator ions are ions that", "appear unchanged on both sides", ["precipitate", "form gases", "are oxidized"], "They do not take part."),
        mc("Theory and proofs", "Writing $\\text{H}_2\\text{O}_2$ instead of $\\text{H}_2\\text{O}$ to balance oxygen", "changes the substance", ["is correct", "balances charge", "is allowed in combustion"], "Never change subscripts."),
        mc("Theory and proofs", "Mass is conserved in $2\\text{H}_2+\\text{O}_2\\to2\\text{H}_2\\text{O}$ because", "reactants and products both total $36\\ \\text{g}$ per reaction", ["hydrogen is lighter", "oxygen is a gas", "water is a liquid"], "$4+32=2(18)$.", true),
        mc("Common mistakes", "Changing a subscript to balance an equation is", "wrong, because it changes the compound", ["the standard method", "allowed for hydrogen", "allowed for oxygen"], "Change coefficients only."),
        mc("Common mistakes", "After adjusting a coefficient you should", "recheck all elements", ["stop", "change subscripts", "remove spectators"], "Other counts may have changed."),
        mc("Common mistakes", "A finished equation should have", "the smallest whole-number coefficients", ["fractions", "only even coefficients", "no coefficient of $1$"], "Clear fractions and common factors.", true),
        mc("Quick reference", "$A+BC\\to AC+B$ is a", "single replacement reaction", ["synthesis", "decomposition", "double replacement"], "A displaces B."),
        mc("Quick reference", "State symbol (aq) means", "dissolved in water", ["a gas", "a solid", "a liquid"], "Aqueous."),
      ],
    },
    {
      id: "periodic-trends",
      subject: "Chemistry",
      stage: "High school",
      title: "Periodic Trends: Radius, Ionization Energy and Electronegativity",
      keywords: ["periodic trends", "atomic radius", "ionization energy", "electronegativity", "electron affinity", "effective nuclear charge", "shielding", "ionic radius", "isoelectronic", "metallic character", "periodic table patterns"],
      intro: [
        "The periodic table is arranged so that elements in the same **group** (column) have similar properties and properties change in regular ways across a **period** (row). These patterns are called **periodic trends**.",
        "Three key properties: **atomic radius** (size), **ionization energy** (energy needed to remove an electron from a gaseous atom) and **electronegativity** (how strongly an atom attracts shared electrons in a bond).",
        "The trends are explained by two competing effects: the **nuclear charge** that pulls electrons in, and **shielding** by inner electrons that reduces the pull on outer electrons. The pull actually felt by an outer electron is the **effective nuclear charge**, $Z_{\\text{eff}}$.",
      ],
      key: [
        "**Across a period (left to right):** atomic radius **decreases**, ionization energy and electronegativity **increase**, because $Z_{\\text{eff}}$ grows while electrons are added to the same shell.",
        "**Down a group:** atomic radius **increases** (new shells), ionization energy and electronegativity **decrease** because the outer electrons are farther and more shielded.",
        "**Ions:** cations are **smaller** than their atoms (lost electrons, fewer repulsions, or a lost shell) and anions are **larger** (extra electrons repel).",
        "**Isoelectronic ions** have the same number of electrons; the one with more protons is smaller: $\\text{O}^{2-}>\\text{F}^-> \\text{Na}^+>\\text{Mg}^{2+}$.",
        "**Metals** lose electrons easily (low ionization energy), while **nonmetals** attract them (high electronegativity). Fluorine is the most electronegative element, and cesium and francium are the least.",
      ],
      theory: [
        "**Effective nuclear charge.** $Z_{\\text{eff}}\\approx Z-S$ where $Z$ is the number of protons and $S$ the shielding by inner electrons. Across a period $Z$ rises by $1$ per element while shielding by the same-shell electrons is weak, so $Z_{\\text{eff}}$ rises.",
        "**Successive ionization energies** jump sharply when an inner-shell electron is removed. A big jump after the second ionization energy shows that an element has two valence electrons.",
        "**Exceptions to the trend** come from subshell structure: the ionization energy drops from beryllium to boron ($2p$ is higher in energy than $2s$) and from nitrogen to oxygen (the paired electron in oxygen repels).",
        "**Chemical behavior.** Electronegativity differences predict bond type: a large difference (above about $1.7$) gives an ionic bond, a small one a covalent bond, and none a nonpolar bond.",
      ],
      proofs: [
        "**Explaining the radius trend across period $3$.** Sodium to chlorine adds one proton and one electron per element, with the electrons going into the same $n=3$ shell. Shielding by same-shell electrons is small, so $Z_{\\text{eff}}$ grows from about $+2.5$ (Na) to about $+6.1$ (Cl) and pulls the shell closer. The radius drops, for example from about $186\\ \\text{pm}$ (Na) to about $99\\ \\text{pm}$ (Cl).",
        "**First ionization energies of period $2$ (kJ/mol).** Li $520$, Be $900$, B $801$, C $1086$, N $1402$, O $1314$, F $1681$, Ne $2081$. The overall rise reflects growing $Z_{\\text{eff}}$. The dip at B arises because the $2p$ electron is higher in energy and slightly shielded by the $2s$ pair; the dip at O arises because the paired $2p$ electron feels repulsion from its partner.",
        "**Down group $1$.** First ionization energies are $520$ (Li), $496$ (Na), $419$ (K) kJ/mol. Each step adds a shell, putting the valence electron farther out and shielded by more inner electrons, so it is easier to remove.",
        "**Cations are smaller; anions are larger.** Sodium atom $\\approx186\\ \\text{pm}$ but Na$^+\\approx102\\ \\text{pm}$ (the $n=3$ shell is empty). Chlorine atom $\\approx99\\ \\text{pm}$ but Cl$^-\\approx181\\ \\text{pm}$ (an extra electron adds repulsion within the same shell).",
        "**Isoelectronic series.** O$^{2-}$, F$^-$, Na$^+$ and Mg$^{2+}$ all have $10$ electrons but have $8,9,11,12$ protons. More protons pull the same electron cloud closer, so the radius falls: $\\text{O}^{2-}>\\text{F}^->\\text{Na}^+>\\text{Mg}^{2+}$.",
        "**Reading the jump in successive ionization energies.** An element whose ionization energies (kJ/mol) are $738,1451,7733,\\ldots$ has a huge jump after the second. This shows it has two valence electrons and is in group $2$ (it is magnesium).",
      ],
      example: [
        "Sodium reacts violently with water because its first ionization energy ($496$ kJ/mol) is low, so it gives up its outer electron readily.",
        "Fluorine ($\\text{EN}=3.98$) bonded to hydrogen ($2.20$) pulls the shared electrons strongly toward fluorine, making HF a polar molecule.",
        "Argon has a very high ionization energy ($1521$ kJ/mol) and does not form compounds under ordinary conditions.",
      ],
      mistakes: [
        "Thinking that atoms get bigger across a period because they have more electrons. The extra nuclear charge pulls the shell closer.",
        "Forgetting the exceptions, such as the dips from Be to B and from N to O.",
        "Saying that anions are smaller than their atoms because they are \"negative\". The added electron increases repulsion and size.",
      ],
      formulas: [
        "across a period: radius $\\downarrow$, IE $\\uparrow$, EN $\\uparrow$",
        "down a group: radius $\\uparrow$, IE $\\downarrow$, EN $\\downarrow$",
        "$Z_{\\text{eff}}\\approx Z-S$",
        "cation $<$ atom $<$ anion (size)",
        "isoelectronic: more protons $\\Rightarrow$ smaller",
      ],
      deep: {
        intro: [
          "**Mendeleev's insight.** Dmitri Mendeleev arranged the elements by atomic mass and properties in $1869$, and predicted unknown elements such as gallium from the gaps.",
          "**Quantum explanation.** We now know the periodic table reflects the filling of electron shells and subshells.",
          "**Predicting chemistry.** Trends let us predict reactivity, bond types and compound formulas without memorizing each element.",
        ],
        key: [
          "**Electron affinity** (energy change when an atom gains an electron) is most negative for halogens, which readily gain one electron.",
          "**Metallic character** increases down and to the left of the table; nonmetallic character increases up and to the right.",
          "**Bond type from electronegativity:** the difference $\\Delta\\text{EN}$ determines how polar a bond is.",
        ],
        example: [
          "**Bond polarity.** NaCl: $\\Delta\\text{EN}=3.16-0.93=2.23$, ionic. HCl: $3.16-2.20=0.96$, polar covalent. Cl$_2$: $0$, nonpolar.",
          "**Halogens.** Chlorine's electron affinity ($\\approx-349$ kJ/mol) is among the most negative, and it readily forms Cl$^-$.",
          "**Diagonal.** Metallic character is highest at the bottom left (cesium) and lowest at the top right (fluorine, helium).",
        ],
        mistakes: [
          "Confusing ionization energy (removing an electron) with electron affinity (adding one).",
          "Applying trends to the noble gases' electronegativity, which is usually not defined.",
          "Thinking that electronegativity is the same as electron affinity. EN describes atoms in bonds.",
        ],
        formulas: [
          "ionic: $\\Delta\\text{EN}\\gtrsim1.7$; polar covalent: between $0.4$ and $1.7$; nonpolar: $<0.4$",
          "metallic character: increases down and to the left",
          "halogens: most negative electron affinities",
        ],
      },
      quiz: [
        mc("Basics", "Atomic radius generally", "decreases across a period", ["increases across a period", "stays the same across a period", "is random"], "Higher effective nuclear charge pulls the shell closer."),
        mc("Basics", "Ionization energy is the energy needed to", "remove an electron from a gaseous atom", ["add an electron", "form a bond", "melt a solid"], "A measure of how tightly electrons are held."),
        mc("Key ideas", "Going down a group, atomic radius", "increases", ["decreases", "stays the same", "doubles each time"], "More shells."),
        mc("Key ideas", "A cation is", "smaller than its parent atom", ["larger than its parent atom", "the same size as its parent atom", "always neutral"], "It has lost electrons."),
        mc("Worked examples", "The first ionization energy of nitrogen is higher than that of oxygen because", "oxygen's paired $2p$ electron is repelled by its partner", ["oxygen has a smaller nucleus", "nitrogen has more shells", "oxygen is a metal"], "A subshell exception."),
        mc("Worked examples", "Which is the largest: $\\text{O}^{2-}$, $\\text{F}^-$, $\\text{Na}^+$, $\\text{Mg}^{2+}$?", "$\\text{O}^{2-}$", ["$\\text{F}^-$", "$\\text{Na}^+$", "$\\text{Mg}^{2+}$"], "Fewest protons for the same $10$ electrons."),
        mc("Worked examples", "An element with ionization energies $738,\\ 1451,\\ 7733$ kJ/mol has how many valence electrons?", "$2$", ["$1$", "$3$", "$8$"], "The big jump after the second."),
        mc("Theory and proofs", "Effective nuclear charge is approximately", "$Z-S$ (protons minus shielding)", ["$Z+S$", "$Z\\cdot S$", "$\\frac ZS$"], "What the outer electron actually feels.", true),
        mc("Theory and proofs", "The ionization energy drops from Be to B because", "the $2p$ electron is higher in energy than the $2s$", ["boron has fewer protons", "boron is a noble gas", "Be has more shells"], "A subshell effect."),
        mc("Theory and proofs", "Isoelectronic ions get smaller as", "the number of protons increases", ["the number of electrons increases", "the charge decreases", "the mass decreases"], "The same electron cloud is pulled harder.", true),
        mc("Common mistakes", "Anions are", "larger than their parent atoms", ["smaller than their parent atoms", "the same size", "always metals"], "Extra repulsion."),
        mc("Common mistakes", "Atoms do not get bigger across a period because", "the growing nuclear charge pulls the shell closer", ["electrons are removed", "shells are added", "they lose protons"], "Same shell, more protons."),
        mc("Common mistakes", "Electron affinity and ionization energy are", "different: adding versus removing an electron", ["the same", "both about bonds", "both zero for metals"], "Do not confuse them.", true),
        mc("Quick reference", "The most electronegative element is", "fluorine", ["cesium", "oxygen", "helium"], "$3.98$."),
        mc("Quick reference", "Electronegativity increases", "up and to the right of the table", ["down and to the left", "down a group", "only across a period to the left"], "Excluding the noble gases."),
      ],
    },
    {
      id: "mitosis-cell-cycle",
      subject: "Biology",
      stage: "High school",
      title: "The Cell Cycle and Mitosis",
      keywords: ["mitosis", "cell cycle", "interphase", "prophase", "metaphase", "anaphase", "telophase", "cytokinesis", "chromosomes", "spindle fibers", "cell cycle checkpoints", "cancer cell division", "mitotic index", "chromatids"],
      theoryHeading: "Theory and evidence",
      intro: [
        "Cells reproduce by going through the **cell cycle**. In **interphase** the cell grows and copies its DNA. In the **M phase** it divides: **mitosis** splits the nucleus, and **cytokinesis** splits the cytoplasm into two **daughter cells**, each genetically identical to the parent.",
        "Interphase has three parts: **G1** (growth), **S** (DNA synthesis: each chromosome is copied, giving two identical **sister chromatids** joined at a **centromere**) and **G2** (preparation for division).",
        "Mitosis has four stages: **prophase**, **metaphase**, **anaphase** and **telophase** (PMAT). A human body cell has $46$ chromosomes before and after mitosis, so each daughter gets a full set.",
      ],
      key: [
        "**Prophase:** chromosomes condense and become visible, the nuclear envelope breaks down, and spindle fibers form.",
        "**Metaphase:** chromosomes line up along the center (the metaphase plate), attached to spindle fibers.",
        "**Anaphase:** the sister chromatids separate and are pulled to opposite poles. Each chromatid is now a separate chromosome.",
        "**Telophase and cytokinesis:** nuclear envelopes re-form around each set, chromosomes uncoil, and the cell pinches in two (animal cells) or builds a cell plate (plant cells).",
        "**Why cells divide:** growth, replacing worn-out cells and repairing damage, and (in single-celled organisms) reproduction.",
      ],
      theory: [
        "**Checkpoints.** The cell cycle is controlled at checkpoints (G1, G2 and during mitosis). Proteins called **cyclins** and **cyclin-dependent kinases** drive the cell forward only when conditions are right, such as when DNA is undamaged and chromosomes are properly attached.",
        "**Cancer as loss of control.** Mutations in genes that regulate the cycle let cells divide when they should not. Tumor suppressor genes such as **p53** normally halt the cycle when DNA is damaged, and p53 is mutated in about half of all human cancers.",
        "**Mitosis versus meiosis.** Mitosis makes two identical diploid cells for growth and repair. Meiosis makes four genetically different haploid gametes with half the chromosomes.",
        "**DNA content.** The amount of DNA per cell doubles during S phase (from $2C$ to $4C$) and returns to $2C$ in each daughter cell after division.",
      ],
      proofs: [
        "**Evidence for the stages: the mitotic index.** In a slide of onion root tip cells, a student counts $100$ cells: $85$ in interphase, $10$ in prophase, $3$ in metaphase, $1$ in anaphase and $1$ in telophase. The fraction of cells seen in a stage is proportional to the time spent in it. If the whole cycle takes $24$ hours, prophase lasts about $\\frac{10}{100}\\times24=2.4$ hours and anaphase only about $0.24$ hours (about $15$ minutes).",
        "**Evidence for chromosome copying before division.** Measuring the DNA in cells shows that cells in G1 have a given amount ($2C$), cells in G2 have twice as much ($4C$), and the amount drops back after mitosis. This fits the idea that DNA is copied in S phase and shared equally in mitosis.",
        "**Evidence for checkpoint control.** Experiments by Leland Hartwell, Paul Nurse and Tim Hunt in yeast and sea urchins identified the cyclins and kinases that control the cell cycle, work that won the $2001$ Nobel Prize. Cells with a mutated kinase stop at a checkpoint, showing the proteins act as switches.",
        "**Evidence from cancer.** About half of human tumors have a mutated p53 gene. Mice lacking p53 develop tumors very early in life. This supports the idea that p53 acts as a brake on division of damaged cells.",
        "**Why DNA must be copied first.** If a $46$-chromosome cell divided without copying, each daughter would have only $23$ chromosomes' worth of DNA. Copying in S phase ensures each daughter receives a complete set, which is why anaphase separates chromatids that are already identical.",
        "**Early observations.** In $1882$ Walther Flemming described mitosis by staining dividing salamander cells, naming the thread-like structures he saw \"chromatin\". His drawings showed the same stages used today.",
      ],
      example: [
        "A skin wound heals because cells near the cut divide by mitosis to replace the lost cells.",
        "A human embryo grows from one fertilized egg to trillions of cells by repeated mitosis.",
        "Chemotherapy drugs often target rapidly dividing cells, which is why they affect hair follicles and the gut lining as well as tumors.",
      ],
      mistakes: [
        "Thinking that chromosomes are copied during mitosis. DNA is copied earlier, in the S phase of interphase.",
        "Believing that interphase is a resting stage. The cell is very active, growing and replicating DNA.",
        "Confusing mitosis with meiosis: mitosis gives identical diploid cells, meiosis gives different haploid gametes.",
      ],
      formulas: [
        "interphase: G1, S, G2; M phase: mitosis and cytokinesis",
        "mitosis: prophase, metaphase, anaphase, telophase (PMAT)",
        "DNA: $2C\\to4C$ (S phase) $\\to2C$ per daughter",
        "time in stage $\\approx$ fraction of cells $\\times$ cycle length",
        "daughter cells are genetically identical to the parent",
      ],
      deep: {
        intro: [
          "**Different speeds.** Some cells divide every few hours (in embryos), others about once a day, and some, like mature neurons, stop dividing (G0).",
          "**Everything in order.** The sequence of the cell cycle is strictly controlled, so a cell never begins mitosis before finishing DNA replication.",
          "**Cell death.** Cells with serious damage can trigger programmed cell death (apoptosis) instead of dividing.",
        ],
        key: [
          "**The spindle** is made of microtubules; centrosomes at the poles organize it, and motor proteins pull chromatids apart.",
          "**G0:** a non-dividing state; many cells in the body, including neurons, are in G0 permanently or temporarily.",
          "**Tumors:** benign tumors do not spread, while malignant tumors invade tissue and can metastasize.",
        ],
        example: [
          "**Spindle.** In anaphase the kinetochore microtubules shorten and the poles move apart, carrying chromatids to opposite ends.",
          "**G0.** Liver cells are normally in G0 but can re-enter the cycle to regenerate after damage.",
          "**Plant cells.** They form a cell plate in the middle of the cell that becomes a new cell wall.",
        ],
        mistakes: [
          "Thinking all cells divide at the same rate.",
          "Treating G0 as just another name for G1.",
          "Assuming cancer is caused by one mutation. Usually several accumulate.",
        ],
        formulas: [
          "G0 $=$ non-dividing state",
          "plant cytokinesis: cell plate; animal cytokinesis: cleavage furrow",
          "cancer: usually several accumulated mutations",
        ],
      },
      quiz: [
        mc("Basics", "DNA is copied during", "S phase", ["prophase", "anaphase", "cytokinesis"], "Part of interphase."),
        mc("Basics", "The four stages of mitosis in order are", "prophase, metaphase, anaphase, telophase", ["metaphase, prophase, telophase, anaphase", "anaphase, prophase, metaphase, telophase", "telophase, anaphase, metaphase, prophase"], "PMAT."),
        mc("Key ideas", "In anaphase", "sister chromatids separate and move to opposite poles", ["chromosomes line up in the center", "the nuclear envelope re-forms", "DNA is copied"], "Pulled apart by the spindle."),
        mc("Key ideas", "Mitosis produces", "two genetically identical daughter cells", ["four different gametes", "one large cell", "two haploid cells"], "Used for growth and repair."),
        mc("Worked examples", "If $10$ of $100$ onion cells are in prophase and the cycle is $24$ h, prophase lasts about", "$2.4$ h", ["$10$ h", "$0.24$ h", "$24$ h"], "$\\frac{10}{100}\\times24$."),
        mc("Worked examples", "The DNA content per cell goes from $2C$ to $4C$ during", "S phase", ["G1", "mitosis", "cytokinesis"], "DNA replication."),
        mc("Worked examples", "A human cell with $46$ chromosomes undergoing mitosis gives daughter cells with", "$46$ chromosomes each", ["$23$ each", "$92$ each", "$44$ each"], "A full set."),
        mc("Theory and evidence", "Checkpoints are controlled by proteins called", "cyclins and cyclin-dependent kinases", ["hemoglobins", "antibodies", "ribosomes"], "They act as switches.", true),
        mc("Theory and evidence", "The gene p53 acts to", "halt the cycle when DNA is damaged", ["speed up division", "copy DNA", "build spindles"], "Mutated in about half of cancers."),
        mc("Theory and evidence", "The fraction of cells seen in a stage is proportional to", "the time spent in that stage", ["the number of chromosomes", "the size of the cell", "the temperature"], "The basis of the mitotic index.", true),
        mc("Common mistakes", "Chromosomes are copied", "before mitosis, in S phase", ["during metaphase", "during anaphase", "during cytokinesis"], "Not in mitosis itself."),
        mc("Common mistakes", "Interphase is", "a very active period, not a resting stage", ["a resting stage", "part of mitosis", "the shortest stage"], "Growth and DNA replication."),
        mc("Common mistakes", "Mitosis differs from meiosis because it gives", "identical diploid cells", ["four haploid cells", "gametes", "different cells"], "Meiosis makes gametes.", true),
        mc("Quick reference", "The stage where chromosomes line up in the center is", "metaphase", ["prophase", "anaphase", "telophase"], "The metaphase plate."),
        mc("Quick reference", "Plant cells divide their cytoplasm by forming", "a cell plate", ["a cleavage furrow", "a nucleus", "a spindle only"], "It becomes a new cell wall."),
      ],
    },
    {
      id: "food-webs",
      subject: "Biology",
      stage: "High school",
      title: "Food Webs, Keystone Species and Biomagnification",
      keywords: ["food webs", "food chain", "trophic levels", "keystone species", "trophic cascade", "biomagnification", "bioaccumulation", "decomposers", "producers and consumers", "predator prey", "ddt", "yellowstone wolves", "sea otter kelp"],
      theoryHeading: "Theory and evidence",
      intro: [
        "A **food chain** shows who eats whom in a single line, such as grass $\\to$ rabbit $\\to$ fox. Real ecosystems are **food webs**: many interconnected chains, because most animals eat several things and are eaten by several predators.",
        "Organisms are grouped into **trophic levels**: **producers** (plants and algae that make food from sunlight), **primary consumers** (herbivores), **secondary and tertiary consumers** (carnivores), and **decomposers** (fungi and bacteria that recycle dead matter).",
        "Because species are linked, changing one population can ripple through the whole web. A **keystone species** has an effect on its community far larger than its numbers would suggest.",
      ],
      key: [
        "**Producers** form the base. All the energy in the web ultimately comes from them, and about $10\\%$ passes up each level.",
        "**Trophic cascade:** an effect that moves down the web, for example removing a top predator allows its prey to increase, which then reduces the prey's own food.",
        "**Keystone species:** the sea star *Pisaster* in rocky tide pools and sea otters in kelp forests are classic examples.",
        "**Biomagnification:** certain persistent toxins (DDT, mercury) become **more concentrated at each higher trophic level**, so top predators carry the highest doses.",
        "**Decomposers** return nutrients to the soil, closing the cycle of matter, while energy flows through and is lost as heat.",
      ],
      theory: [
        "**Why webs, not chains.** Most organisms are generalists; links between species make webs more stable, because if one food source disappears, consumers can switch.",
        "**Top-down versus bottom-up control.** Populations can be limited by predators (top-down) or by food and nutrients (bottom-up), and both occur in different ecosystems.",
        "**Biodiversity and stability.** Ecosystems with more species and more links often recover better from disturbances, but a web can collapse if a keystone species is lost.",
        "**Why toxins magnify.** Persistent chemicals are stored in fat and not broken down. Since each predator eats many prey, it accumulates the toxin from all of them.",
      ],
      proofs: [
        "**Paine's starfish experiment ($1966$).** Robert Paine removed the starfish *Pisaster* from rocky shore plots on the Washington coast. Without the starfish, which eats mussels, mussels crowded out other species. Within a few years the number of species in the removal plots fell from about $15$ to about $8$, while the control plots stayed diverse. A top predator had been maintaining diversity: a keystone species.",
        "**Sea otters, urchins and kelp.** Otters eat sea urchins, which graze on kelp. Where otters were hunted to near-extinction, urchin numbers rose and kelp forests were reduced to barren areas. Where otters recovered, kelp forests returned, a three-level trophic cascade.",
        "**Wolves in Yellowstone.** Wolves were reintroduced in $1995$-$1996$ after about $70$ years of absence. Elk numbers fell and their behavior changed, and in some areas willows and aspen recovered. Scientists still debate how much of the recovery is due to wolves, as other factors such as drought and hunting also matter.",
        "**Biomagnification of DDT.** Studies of an estuary in the $1960$s found DDT concentrations roughly like this (parts per million): water about $0.00005$, plankton $0.04$, small fish $0.5$, large fish $2$, fish-eating birds about $25$. From water to top bird, the concentration rose by a factor of about $500{,}000$.",
        "**Why DDT thinned eggshells.** DDT's breakdown product DDE interferes with calcium deposition in birds' eggshells. Predatory birds such as bald eagles and peregrine falcons, at the top of the web, laid thin-shelled eggs that broke. After the US banned DDT in $1972$, populations recovered and the bald eagle was removed from the endangered list in $2007$.",
        "**Energy limits the web's height.** If only about $10\\%$ of energy moves up each level, a top predator in a four-level chain receives about $0.1\\%$ of the energy fixed by producers. This explains why top predators are rare and why chains are rarely longer than four or five links.",
      ],
      example: [
        "In a pond web, algae are eaten by water fleas and tadpoles, which are eaten by dragonfly nymphs and small fish, which are eaten by herons. Removing the fish would increase the insects and reduce the fleas.",
        "When a disease killed most sea stars along the Pacific coast in $2013$, scientists looked at changes to mussel beds and urchin populations.",
        "Mercury in large predatory fish such as swordfish and some tuna is why health agencies recommend limiting how much of them people eat, especially children and pregnant women.",
      ],
      mistakes: [
        "Drawing arrows from the eater to the eaten. Arrows show the **direction of energy flow**, from the food to its consumer.",
        "Believing that removing a predator always helps its prey. The effects spread through the web and can harm the prey's food supply.",
        "Thinking that a keystone species must be abundant. Keystone species often have a small biomass.",
      ],
      formulas: [
        "producers $\\to$ primary $\\to$ secondary $\\to$ tertiary consumers",
        "arrows point from food to consumer (energy flow)",
        "about $10\\%$ of energy passes up each level",
        "biomagnification: concentration rises at each level",
        "keystone species: effect much larger than abundance",
      ],
      deep: {
        intro: [
          "**Matter cycles, energy flows.** Atoms of carbon and nitrogen are reused many times, while energy enters as sunlight and leaves as heat.",
          "**Omnivores and detritivores.** Many animals eat at several levels, and detritivores such as earthworms feed on dead matter, which complicates simple level labels.",
          "**Humans in the web.** Fishing, farming and pollution change food webs on a global scale.",
        ],
        key: [
          "**Trophic efficiency** varies from about $5\\%$ to $20\\%$ between levels, depending on the organisms.",
          "**Invasive species** can enter a web without natural predators and disrupt it, as with lionfish in the Caribbean.",
          "**Bioaccumulation** is a build-up of a substance within one organism over time, while biomagnification is the increase up the food chain.",
        ],
        example: [
          "**Efficiency.** If producers fix $20{,}000\\ \\text{kJ}$, at $10\\%$ efficiency primary consumers get $2000$, secondary $200$, and tertiary $20\\ \\text{kJ}$.",
          "**Invasive predator.** Lionfish have few predators in the Caribbean and have reduced populations of small reef fish.",
          "**Bioaccumulation.** A single fish can build up mercury over its life, so older, larger fish have more.",
        ],
        mistakes: [
          "Confusing bioaccumulation (in one organism) with biomagnification (across levels).",
          "Treating $10\\%$ as an exact figure for all ecosystems.",
          "Ignoring decomposers when drawing a complete web.",
        ],
        formulas: [
          "trophic efficiency $\\approx5$-$20\\%$",
          "bioaccumulation: within an organism; biomagnification: up the chain",
          "invasive species: no natural predators",
        ],
      },
      quiz: [
        mc("Basics", "A food web differs from a food chain because it", "shows many interconnected feeding links", ["has only producers", "shows only one path", "has no consumers"], "Real ecosystems are webs."),
        mc("Basics", "Producers are organisms that", "make food from sunlight or other inorganic energy", ["eat plants", "eat meat", "decompose dead matter"], "They form the base."),
        mc("Key ideas", "A keystone species has an effect that is", "far larger than its numbers suggest", ["small", "equal to its biomass", "limited to its own population"], "Like the sea star *Pisaster*."),
        mc("Key ideas", "Biomagnification means a toxin becomes", "more concentrated at higher trophic levels", ["less concentrated up the chain", "equal at all levels", "found only in producers"], "Top predators carry the most."),
        mc("Worked examples", "In Paine's experiment, removing the starfish caused the number of species to", "fall sharply", ["rise", "stay the same", "double"], "Mussels crowded out others."),
        mc("Worked examples", "Where sea otters are removed, kelp forests tend to", "decline because urchins increase", ["expand", "stay the same", "turn into forests on land"], "A trophic cascade."),
        mc("Worked examples", "If producers fix $20{,}000\\ \\text{kJ}$, tertiary consumers get about", "$20\\ \\text{kJ}$", ["$2000\\ \\text{kJ}$", "$200\\ \\text{kJ}$", "$2\\ \\text{kJ}$"], "$10\\%$ per step, three steps.", true),
        mc("Theory and evidence", "DDT harmed eagles by", "thinning their eggshells", ["blinding them", "reducing their food", "cooling their nests"], "DDE interferes with calcium."),
        mc("Theory and evidence", "Why do persistent toxins magnify up the chain?", "They are stored in fat and not broken down", ["Predators produce them", "They are eaten by producers only", "They evaporate"], "Each predator eats many prey."),
        mc("Theory and evidence", "The reason food chains are rarely longer than four or five links is that", "little energy remains at the top", ["predators are lazy", "plants are rare", "decomposers eat them"], "About $10\\%$ passes up each level.", true),
        mc("Common mistakes", "In a food web diagram, arrows point", "from the food to the consumer", ["from the consumer to its food", "both ways", "upward only"], "They show energy flow."),
        mc("Common mistakes", "Removing a predator always helps its prey is", "false, because effects spread through the web", ["true", "true for herbivores only", "true in the ocean"], "A trophic cascade can harm the prey's food."),
        mc("Common mistakes", "A keystone species must be", "not necessarily abundant", ["the most abundant", "a producer", "a decomposer"], "Often a small biomass.", true),
        mc("Quick reference", "Decomposers are mainly", "fungi and bacteria", ["herbivores", "top predators", "producers"], "They recycle nutrients."),
        mc("Quick reference", "Energy in a food web enters as", "sunlight and leaves as heat", ["heat and leaves as sunlight", "food and stays forever", "water"], "Matter cycles, energy flows."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const refract = (() => {
    const cx = 160, cy = 120;
    const th1 = (30 * Math.PI) / 180, th2 = (22.1 * Math.PI) / 180;
    return FG.svg(
      rect(20, cy, 280, 90, "fg-fill-a", 0) + line(20, cy, 300, cy, "fg-ink") + line(cx, 20, cx, 210, "fg-grid", true) +
      arrow(cx - 90 * Math.sin(th1), cy - 90 * Math.cos(th1), cx, cy, "fg-b") + arrow(cx, cy, cx + 90 * Math.sin(th2), cy + 90 * Math.cos(th2), "fg-b") + line(cx, cy, cx + 70 * Math.sin(th1), cy - 70 * Math.cos(th1), "fg-c", true) +
      text(40, 40, "air  n₁ = 1.00", label("fg-t", "start", 12)) + text(40, 196, "water  n₂ = 1.33", label("fg-t", "start", 12)) + text(cx + 6, 56, "normal", label("fg-tm", "start", 10)) +
      text(cx - 60, cy - 46, "θ₁ = 30°", label("fg-ta", "end", 12)) + text(cx + 40, cy + 56, "θ₂ ≈ 22.1°", label("fg-ta", "start", 12)) + text(cx + 76, cy - 70, "reflected", label("fg-tc", "start", 11)) +
      text(330, 70, "n₁ sin θ₁ = n₂ sin θ₂", label("fg-tb", "start", 13)) + text(330, 96, "Into the slower medium", label("fg-t", "start", 11)) + text(330, 112, "the ray bends toward", label("fg-t", "start", 11)) + text(330, 128, "the normal.", label("fg-t", "start", 11)),
      "A light ray in air meeting water at thirty degrees, with a reflected ray and a refracted ray bending toward the normal at about twenty two degrees", { w: 520, h: 224 });
  })();
  const critical = (() => {
    const cx = 130, cy = 100;
    const pt = (deg, len, dir) => [cx + dir * len * Math.sin((deg * Math.PI) / 180), cy + len * Math.cos((deg * Math.PI) / 180)];
    let inner = rect(20, cy, 240, 90, "fg-fill-a", 0) + line(20, cy, 260, cy, "fg-ink") + line(cx, 20, cx, 190, "fg-grid", true);
    [[20, "fg-b"], [48.8, "fg-c"], [65, "fg-a"]].forEach(([d, cls]) => { const [x, y] = pt(d, 80, -1); inner += arrow(x, y, cx, cy, cls); });
    inner += arrow(cx, cy, cx + 82 * Math.sin((27.1 * Math.PI) / 180), cy - 82 * Math.cos((27.1 * Math.PI) / 180), "fg-b") + line(cx, cy, cx + 76, cy, "fg-c") + arrow(cx, cy, cx + 70 * Math.sin((65 * Math.PI) / 180), cy + 70 * Math.cos((65 * Math.PI) / 180), "fg-a");
    inner += text(32, 36, "air", label("fg-t", "start", 12)) + text(32, 176, "water", label("fg-t", "start", 12)) + text(300, 60, "θ below 48.8°: some light exits (bent away)", label("fg-tb", "start", 11)) + text(300, 84, "θ = 48.8° (critical): ray skims the surface", label("fg-tc", "start", 11)) + text(300, 108, "θ above 48.8°: total internal reflection", label("fg-ta", "start", 11)) + text(300, 140, "sin θc = n₂ / n₁ = 1/1.33", label("fg-t", "start", 11));
    return FG.svg(inner, "Light rays in water meeting the surface at angles below, at and above the critical angle of 48.8 degrees, with total internal reflection above it", { w: 560, h: 210 });
  })();
  FIGURES["reflection-refraction"] = [
    { section: "Key ideas", caption: "Entering the slower medium, a ray bends toward the normal (Snell's law).", svg: refract },
    { section: "Worked examples", caption: "Beyond the critical angle, no light escapes the water: total internal reflection.", svg: critical },
  ];

  const inverseSq = (() => {
    const c = chart({ x: [0, 0.45], y: [0, 4.2], pad: { l: 48, r: 16, t: 24, b: 40 } });
    return c.wrap(c.axes({ xlabel: "distance r (m)", ylabel: "force between two 1 μC charges (N)", origin: false, xticks: [[0.1], [0.2], [0.3], [0.4]], yticks: [[1], [2], [3], [4]] }) + c.curve((r) => (8.99e9 * 1e-12) / (r * r), "fg-a", { from: 0.047, to: 0.44 }) + c.point(0.1, 0.899) + c.point(0.2, 0.225) +
      c.text(0.105, 1.15, "0.1 m: 0.90 N", label("fg-tb", "start", 11)) + c.text(0.205, 0.5, "0.2 m: 0.22 N (¼)", label("fg-tb", "start", 11)) + c.text(0.17, 3.4, "F = kq₁q₂ / r²", label("fg-ta", "start", 13)) + c.text(0.17, 2.9, "double the distance → ¼ the force", label("fg-tm", "start", 11)),
      "The Coulomb force between two one microcoulomb charges falling with distance as an inverse-square curve, passing through zero point nine newtons at 0.1 meters and a quarter of that at 0.2 meters");
  })();
  const induction = (() => {
    const sphere = (x, signs, cap) => circle(x, 90, 40, "fg-fill-a") + signs + text(x, 152, cap, label("fg-tm", "middle", 10));
    const sign = (x, y, t, cls) => text(x, y, t, label(cls, "middle", 16));
    return FG.svg(
      text(300, 20, "Charging by induction with a negative rod", label("fg-ta", "middle", 14)) +
      rect(10, 82, 60, 16, "fg-fill-b", 8) + text(40, 94, "− − −", label("fg-t", "middle", 11)) +
      sphere(150, sign(130, 94, "+", "fg-tb") + sign(170, 94, "−", "fg-tc") + sign(134, 76, "+", "fg-tb"), "1. rod nearby: charges separate") +
      sphere(330, sign(310, 94, "+", "fg-tb") + sign(350, 94, "−", "fg-tc"), "2. ground the far side: electrons leave") + line(366, 120, 390, 146, "fg-ink") + arrow(352, 106, 380, 132, "fg-c") +
      sphere(510, sign(490, 94, "+", "fg-tb") + sign(510, 80, "+", "fg-tb") + sign(530, 94, "+", "fg-tb"), "3. remove ground, then the rod: net +"),
      "Three steps of charging a neutral sphere by induction with a negative rod, ending with the sphere charged positively", { w: 600, h: 170 });
  })();
  FIGURES["coulombs-law"] = [
    { section: "Key ideas", caption: "Coulomb's inverse-square law: doubling the distance cuts the force to a quarter.", svg: inverseSq },
    { section: "Worked examples", caption: "Induction leaves the sphere with a charge opposite to the rod's.", svg: induction },
  ];

  const ledger = (() => {
    const row = (y, el, l, r) => text(40, y, el, label("fg-t", "start", 13)) + text(120, y, String(l), label("fg-ta", "middle", 13)) + text(200, y, String(r), label("fg-ta", "middle", 13)) + text(240, y, l === r ? "✓" : "✗", label(l === r ? "fg-tc" : "fg-tb", "middle", 14));
    return FG.svg(
      text(250, 20, "Counting atoms: C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O", label("fg-ta", "middle", 14)) +
      text(120, 52, "left", label("fg-tb", "middle", 12)) + text(200, 52, "right", label("fg-tb", "middle", 12)) +
      row(78, "C", 3, 3) + row(104, "H", 8, 8) + row(130, "O", 10, 10) +
      text(330, 78, "Change only the coefficients,", label("fg-t", "start", 12)) + text(330, 98, "never the subscripts.", label("fg-tb", "start", 12)) + text(330, 126, "Check every element at the end.", label("fg-t", "start", 12)) + text(330, 150, "Smallest whole numbers.", label("fg-t", "start", 12)) +
      text(250, 200, "O: 5 O₂ → 10 atoms on the left; 3 CO₂ + 4 H₂O → 6 + 4 = 10 on the right.", label("fg-tm", "middle", 11)),
      "An atom-count table for balanced propane combustion showing carbon, hydrogen and oxygen equal on both sides", { w: 520, h: 214 });
  })();
  const rxnTypes = (() => {
    const rows = [["Synthesis", "A + B → AB", "2H₂ + O₂ → 2H₂O", "fg-fill-a"], ["Decomposition", "AB → A + B", "2H₂O₂ → 2H₂O + O₂", "fg-fill-b"], ["Single replacement", "A + BC → AC + B", "Zn + CuSO₄ → ZnSO₄ + Cu", "fg-fill-c"], ["Double replacement", "AB + CD → AD + CB", "AgNO₃ + NaCl → AgCl + NaNO₃", "fg-fill-d"], ["Combustion", "fuel + O₂ → CO₂ + H₂O", "CH₄ + 2O₂ → CO₂ + 2H₂O", "fg-fill-a"]];
    let inner = text(260, 18, "Five types of reactions", label("fg-ta", "middle", 14));
    rows.forEach(([n, g, e, cls], i) => { const y = 30 + i * 38; inner += rect(14, y, 124, 30, cls, 6) + text(76, y + 20, n, label("fg-t", "middle", 11)) + text(150, y + 13, g, label("fg-tb", "start", 11)) + text(150, y + 27, e, label("fg-tm", "start", 10)); });
    return FG.svg(inner, "A list of five reaction types, synthesis, decomposition, single replacement, double replacement and combustion, with general forms and examples", { w: 520, h: 226 });
  })();
  FIGURES["balancing-equations"] = [
    { section: "Key ideas", caption: "The five common reaction patterns.", svg: rxnTypes },
    { section: "Worked examples", caption: "A balanced equation has equal atom counts for every element on both sides.", svg: ledger },
  ];

  const ie2 = (() => {
    const data = [["Li", 520], ["Be", 900], ["B", 801], ["C", 1086], ["N", 1402], ["O", 1314], ["F", 1681], ["Ne", 2081]];
    const c = chart({ x: [0.5, 8.5], y: [0, 2300], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ ylabel: "first ionization energy (kJ/mol)", origin: false, yticks: [[500], [1000], [1500], [2000]] }) + data.map(([e, v], i) => (i ? c.line(i, data[i - 1][1], i + 1, v, "fg-a") : "") + c.point(i + 1, v) + c.text(i + 1, -170, e, label("fg-t", "middle", 12))).join("") +
      c.text(2.1, 1200, "dip at B", label("fg-tb", "start", 11)) + c.text(6.1, 1180, "dip at O", label("fg-tb", "start", 11)) + c.text(4.6, 600, "rises across the period", label("fg-ta", "start", 12)),
      "First ionization energies across period two from lithium to neon, rising overall with small dips at boron and oxygen");
  })();
  const trendMap = (() => {
    let inner = text(320, 18, "Direction of the trends", label("fg-ta", "middle", 14)) + rect(180, 36, 280, 150, "fg-fill-a", 8);
    inner += arrow(200, 174, 440, 174, "fg-b") + text(320, 162, "across: IE up, EN up, radius down", label("fg-tb", "middle", 11)) + arrow(168, 56, 168, 150, "fg-c") +
      text(160, 72, "down a group:", label("fg-tc", "end", 11)) + text(160, 88, "radius up,", label("fg-tc", "end", 11)) + text(160, 104, "IE and EN down", label("fg-tc", "end", 11)) +
      text(320, 62, "bottom left: largest atoms,", label("fg-t", "middle", 11)) + text(320, 78, "lowest ionization energy", label("fg-t", "middle", 11)) + text(320, 112, "top right: most electronegative", label("fg-tb", "middle", 11)) + text(320, 128, "(fluorine; noble gases excluded)", label("fg-tb", "middle", 11));
    inner += text(500, 70, "Why?", label("fg-ta", "start", 13)) + text(500, 92, "Across: Z_eff grows,", label("fg-t", "start", 11)) + text(500, 108, "same shell.", label("fg-t", "start", 11)) + text(500, 132, "Down: new shells,", label("fg-t", "start", 11)) + text(500, 148, "more shielding.", label("fg-t", "start", 11));
    return FG.svg(inner, "A schematic of the periodic table showing how atomic radius, ionization energy and electronegativity change across a period and down a group", { w: 640, h: 200 });
  })();
  FIGURES["periodic-trends"] = [
    { section: "Key ideas", caption: "The directions of the main periodic trends and why they occur.", svg: trendMap },
    { section: "Worked examples", caption: "Ionization energy across period 2: a rising trend with two subshell dips.", svg: ie2 },
  ];

  const cycle = (() => {
    const cx = 150, cy = 136, R = 78;
    const arc = (a0, a1, cls) => { const pts = []; for (let t = a0; t <= a1; t += 0.04) pts.push([cx + R * Math.cos(t - Math.PI / 2), cy + R * Math.sin(t - Math.PI / 2)]); return path(`M ${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L ")}`, cls); };
    const TAU = Math.PI * 2;
    const seg = [[0, 0.40, "fg-a", "G1"], [0.40, 0.70, "fg-b", "S"], [0.70, 0.92, "fg-c", "G2"], [0.92, 1, "fg-d", "M"]];
    let inner = text(150, 14, "The cell cycle", label("fg-ta", "middle", 14));
    seg.forEach(([a, b, cls, n]) => { inner += arc(a * TAU, b * TAU, cls); const m = ((a + b) / 2) * TAU - Math.PI / 2; inner += text(cx + (R + 24) * Math.cos(m), cy + (R + 24) * Math.sin(m) + 4, n, label("fg-t", "middle", 13)); });
    inner += text(cx, cy - 4, "interphase", label("fg-tm", "middle", 11)) + text(cx, cy + 12, "= G1 + S + G2", label("fg-tm", "middle", 10));
    inner += text(300, 56, "G1: cell grows", label("fg-ta", "start", 12)) + text(300, 80, "S: DNA copied (2C → 4C)", label("fg-tb", "start", 12)) + text(300, 104, "G2: prepares to divide", label("fg-tc", "start", 12)) + text(300, 128, "M: mitosis + cytokinesis", label("fg-t", "start", 12)) + text(300, 160, "Checkpoints at G1, G2 and M", label("fg-tm", "start", 11));
    return FG.svg(inner, "A circular diagram of the cell cycle with G1, S, G2 and M phases, where interphase is G1 plus S plus G2", { w: 500, h: 250 });
  })();
  const dnaContent = (() => {
    const c = chart({ x: [0, 24], y: [0, 5], pad: { l: 48, r: 16, t: 28, b: 44 } });
    const f = (t) => (t < 9 ? 2 : t < 16 ? 2 + (2 * (t - 9)) / 7 : t < 22.8 ? 4 : t < 23.2 ? 4 - 2 * ((t - 22.8) / 0.4) : 2);
    return c.wrap(c.axes({ xlabel: "time through the cell cycle (hours)", ylabel: "DNA per cell", origin: false, xticks: [[0], [9, "S starts"], [16, "G2"], [23, "M"]], yticks: [[2, "2C"], [4, "4C"]] }) + c.curve(f, "fg-a", { from: 0, to: 24 }) + c.line(0, 2, 24, 2, "fg-grid", true) + c.line(0, 4, 24, 4, "fg-grid", true) +
      c.text(0.5, 3.1, "G1: 2C", label("fg-ta", "start", 11)) + c.text(9.3, 3.6, "S: copying", label("fg-tb", "start", 11)) + c.text(16.5, 4.35, "G2: 4C", label("fg-tc", "start", 11)) + c.text(21.2, 2.6, "mitosis: back to 2C", label("fg-tm", "end", 10)),
      "DNA content per cell staying at two C in G1, doubling to four C during S phase, staying at four C in G2, and halving to two C after mitosis");
  })();
  FIGURES["mitosis-cell-cycle"] = [
    { section: "Key ideas", caption: "Interphase (G1, S, G2) prepares the cell; the M phase divides it.", svg: cycle },
    { section: "Worked examples", caption: "DNA doubles in S phase and is halved when the cell divides.", svg: dnaContent },
  ];

  const webFig = (() => {
    const N = { grass: [90, 190, "grass"], rabbit: [90, 120, "rabbit"], mouse: [210, 120, "mouse"], snake: [210, 60, "snake"], fox: [40, 50, "fox"], hawk: [330, 40, "hawk"] };
    const edges = [["grass", "rabbit"], ["grass", "mouse"], ["rabbit", "fox"], ["mouse", "snake"], ["snake", "hawk"], ["mouse", "hawk"], ["mouse", "fox"]];
    let inner = text(250, 16, "A small food web (arrows show energy flow)", label("fg-ta", "middle", 13));
    edges.forEach(([a, b]) => { inner += arrow(N[a][0], N[a][1] - 14, N[b][0], N[b][1] + 14, "fg-ink"); });
    Object.values(N).forEach(([x, y, t], i) => { inner += rect(x - 30, y - 14, 60, 28, ["fg-fill-c", "fg-fill-a", "fg-fill-a", "fg-fill-b", "fg-fill-d", "fg-fill-d"][i], 8) + text(x, y + 5, t, label("fg-t", "middle", 12)); });
    inner += text(400, 150, "producer", label("fg-tc", "start", 11)) + text(400, 168, "primary consumers", label("fg-ta", "start", 11)) + text(400, 186, "secondary / tertiary", label("fg-tb", "start", 11));
    return FG.svg(inner, "A small food web with grass, a rabbit, a mouse, a snake, a fox and a hawk, with arrows pointing from food to consumer", { w: 540, h: 214 });
  })();
  const keystone = (() => {
    const c = chart({ x: [0, 4], y: [0, 18], pad: { l: 52, r: 16, t: 28, b: 44 } });
    return c.wrap(c.axes({ ylabel: "number of species in the plot", origin: false, yticks: [[5], [10], [15]] }) + c.rect(0.5, 0, 1.5, 15, "fg-fill-c") + c.rect(2.3, 0, 3.3, 8, "fg-fill-b") +
      c.text(1, 16, "15", label("fg-t", "middle", 14)) + c.text(2.8, 9, "8", label("fg-t", "middle", 14)) + c.text(1, -1.8, "starfish present", label("fg-tm", "middle", 11)) + c.text(2.8, -1.8, "starfish removed", label("fg-tm", "middle", 11)) + c.text(1.65, 14, "Paine's tide pools", label("fg-ta", "start", 12)) + c.text(1.65, 12.6, "(approximate values)", label("fg-tm", "start", 10)),
      "A bar chart of species numbers in tide pool plots, about fifteen with the starfish present and about eight after its removal");
  })();
  FIGURES["food-webs"] = [
    { section: "Key ideas", caption: "Arrows point from food to consumer: the direction of energy flow.", svg: webFig },
    { section: "Worked examples", caption: "Removing one keystone predator cut the number of species roughly in half.", svg: keystone },
  ];
})();
