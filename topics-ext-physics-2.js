// Built-in topics: magnetism and induction, gravitation and orbits, quantum mechanics, special relativity.
(() => {
  const { chart, text, line, arrow, circle, rect, poly, path, ellipse } = FG;
  const PI = Math.PI;
  const rad = (d) => (d * PI) / 180;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "magnetism-induction",
      subject: "Physics",
      stage: "Undergraduate",
      title: "Magnetism and Electromagnetic Induction",
      keywords: ["magnetism", "magnetic field", "electromagnetic induction", "faraday's law", "lenz's law", "transformer", "solenoid", "lorentz force", "inductance", "generator", "magnetic force", "electromagnet", "maxwell's equations", "emf"],
      theoryHeading: "Theory and derivations",
      intro: [
        "A **magnetic field** $\\vec B$ (in teslas) exerts a force on moving charges: $\\vec F=q\\vec v\\times\\vec B$, with magnitude $qvB\\sin\\theta$. The force is perpendicular to both $\\vec v$ and $\\vec B$, so it bends paths without changing speed.",
        "Currents create magnetic fields. A long straight wire gives $B=\\frac{\\mu_0I}{2\\pi r}$, and a solenoid gives $B=\\mu_0nI$ inside, where $n$ is turns per meter and $\\mu_0=4\\pi\\times10^{-7}\\ \\text{T m/A}$.",
        "A wire carrying current $I$ of length $L$ in a field feels the force $F=ILB\\sin\\theta$.",
      ],
      key: [
        "**Charged particle in a uniform field** moves in a circle of radius $r=\\frac{mv}{qB}$.",
        "**Magnetic flux:** $\\Phi=BA\\cos\\theta$. **Faraday's law:** a changing flux induces an emf,",
        "$$\\mathcal E=-N\\frac{d\\Phi}{dt}$$",
        "**Lenz's law:** the induced current opposes the change in flux that caused it (the minus sign).",
        "**Transformer:** $\\frac{V_s}{V_p}=\\frac{N_s}{N_p}$, and ideally $I_pV_p=I_sV_s$.",
      ],
      theory: [
        "**Ampere's law:** $\\oint\\vec B\\cdot d\\vec l=\\mu_0I_{\\text{enc}}$ relates field to current, and **Gauss's law for magnetism** says $\\oint\\vec B\\cdot d\\vec A=0$ (no magnetic monopoles).",
        "**Maxwell's equations.** Together with Gauss's law and Faraday's law, these four equations describe all of electromagnetism and predict electromagnetic waves traveling at $c=\\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}}$.",
        "**Motional emf:** a conductor of length $L$ moving at speed $v$ across a field has $\\mathcal E=BLv$.",
        "**Inductance.** A coil resists changes in current: $\\mathcal E=-L\\frac{dI}{dt}$, storing energy $\\frac12LI^2$.",
      ],
      proofs: [
        "**Radius of the circular path.** The magnetic force provides the centripetal force: $qvB=\\frac{mv^2}{r}$, so $r=\\frac{mv}{qB}$.",
        "**The period does not depend on speed.** $T=\\frac{2\\pi r}{v}=\\frac{2\\pi m}{qB}$. This is why cyclotrons can accelerate particles with a fixed-frequency field.",
        "**Magnetic force does no work.** The force is perpendicular to the velocity, so $\\vec F\\cdot\\vec v=0$ and the kinetic energy cannot change.",
        "**Motional emf.** A charge in a rod moving at $v$ feels a force $qvB$ along the rod. Work per charge over length $L$ is $vBL$, the emf.",
        "**Ideal transformer.** The same flux passes through each turn, so the emf per turn is equal and $V\\propto N$. With no losses, power in equals power out: $I_pV_p=I_sV_s$.",
        "**Solenoid field from Ampere's law.** Around a rectangular loop of length $\\ell$ enclosing $N=n\\ell$ turns, $B\\ell=\\mu_0n\\ell I$, so $B=\\mu_0nI$.",
      ],
      example: [
        "An electron at $10^6\\ \\text{m/s}$ in a $0.01\\ \\text{T}$ field moves in a circle of radius $\\frac{9.11\\times10^{-31}\\cdot10^6}{1.6\\times10^{-19}\\cdot0.01}\\approx0.57\\ \\text{mm}$.",
        "A $0.2\\ \\text{m}$ wire carrying $5\\ \\text{A}$ perpendicular to a $0.4\\ \\text{T}$ field feels $F=5\\cdot0.2\\cdot0.4=0.4\\ \\text{N}$.",
        "A $100$-turn coil whose flux falls from $0.02\\ \\text{Wb}$ to $0$ in $0.1\\ \\text{s}$ has an average emf of $\\frac{100\\cdot0.02}{0.1}=20\\ \\text{V}$.",
      ],
      mistakes: [
        "Using the right-hand rule with the wrong hand or for the wrong sign of charge.",
        "Forgetting that the induced emf depends on how fast the flux changes, not on the flux itself.",
        "Thinking a transformer works with steady (DC) current. It needs a changing flux.",
      ],
      formulas: [
        "$F=qvB\\sin\\theta$",
        "$r=\\frac{mv}{qB}$",
        "$\\mathcal E=-N\\frac{d\\Phi}{dt}$",
        "$\\frac{V_s}{V_p}=\\frac{N_s}{N_p}$",
        "$B=\\frac{\\mu_0I}{2\\pi r}$",
      ],
      deep: {
        intro: [
          "**Where magnetism comes from.** Moving charges and the intrinsic spins of electrons create magnetic fields, and magnets are materials where many spins line up.",
          "**Field lines.** Magnetic field lines form closed loops, running from north to south outside a magnet and back through it.",
          "**Compasses.** A compass needle aligns with Earth's magnetic field because the planet acts like a giant bar magnet.",
        ],
        key: [
          "**Right-hand rule:** point your fingers along $\\vec v$, curl toward $\\vec B$, and your thumb gives the force on a positive charge.",
          "**Generators** turn mechanical motion into electricity: a coil rotating in a field has an emf $\\mathcal E=NBA\\omega\\sin\\omega t$.",
          "**Eddy currents** are swirling currents induced in a moving conductor, producing magnetic braking.",
        ],
        example: [
          "**Mass spectrometer.** Ions of the same speed curve with $r\\propto m$ in a field, so heavier ions land farther along.",
          "**Generator.** A coil with $N=100$, $A=0.05\\ \\text{m}^2$ turning at $\\omega=100\\ \\text{rad/s}$ in $B=0.2\\ \\text{T}$ has peak emf $100\\cdot0.2\\cdot0.05\\cdot100=100\\ \\text{V}$.",
          "**Transformer.** A $120\\ \\text{V}$ supply on $100$ primary turns and $500$ secondary turns gives $600\\ \\text{V}$ (and one fifth of the current).",
        ],
        mistakes: [
          "Confusing the direction of the force on a negative charge, which is opposite to that on a positive one.",
          "Forgetting the factor $N$ (number of turns) in Faraday's law.",
          "Assuming a magnetic field can speed up a charged particle. It only turns it.",
        ],
        formulas: [
          "$\\mathcal E_{\\max}=NBA\\omega$",
          "motional emf $\\mathcal E=BLv$",
          "$U=\\frac12LI^2$",
        ],
      },
      quiz: [
        mc("Basics", "The magnetic force on a moving charge is", "perpendicular to its velocity", ["parallel to its velocity", "zero always", "along the field"], "$\\vec F=q\\vec v\\times\\vec B$."),
        mc("Basics", "Magnetic field is measured in", "teslas", ["volts", "farads", "ohms"], "The SI unit of $B$."),
        mc("Key ideas", "A charge moving in a uniform magnetic field travels in a circle of radius", "$\\frac{mv}{qB}$", ["$\\frac{qB}{mv}$", "$mvqB$", "$\\frac{mq}{vB}$"], "Magnetic force equals centripetal force."),
        mc("Key ideas", "Faraday's law says the induced emf is proportional to", "the rate of change of magnetic flux", ["the flux itself", "the current", "the resistance"], "$\\mathcal E=-N\\frac{d\\Phi}{dt}$."),
        mc("Worked examples", "A $120\\ \\text{V}$ supply on a $100$-turn primary with a $500$-turn secondary gives", "$600\\ \\text{V}$", ["$24\\ \\text{V}$", "$120\\ \\text{V}$", "$60\\ \\text{V}$"], "$V_s=V_p\\frac{N_s}{N_p}$."),
        mc("Worked examples", "A $0.2\\ \\text{m}$ wire carrying $5\\ \\text{A}$ across a $0.4\\ \\text{T}$ field feels", "$0.4\\ \\text{N}$", ["$4\\ \\text{N}$", "$0.04\\ \\text{N}$", "$10\\ \\text{N}$"], "$ILB$."),
        mc("Worked examples", "A $100$-turn coil whose flux drops by $0.02\\ \\text{Wb}$ in $0.1\\ \\text{s}$ has emf", "$20\\ \\text{V}$", ["$0.2\\ \\text{V}$", "$2\\ \\text{V}$", "$200\\ \\text{V}$"], "$N\\frac{\\Delta\\Phi}{\\Delta t}$.", true),
        mc("Theory and derivations", "A magnetic field does no work on a charge because the force is", "perpendicular to the velocity", ["zero", "constant", "parallel to the velocity"], "$\\vec F\\cdot\\vec v=0$."),
        mc("Theory and derivations", "Lenz's law says the induced current", "opposes the change in flux", ["adds to the change in flux", "is always zero", "is steady"], "The minus sign in Faraday's law."),
        mc("Theory and derivations", "The cyclotron period $T=\\frac{2\\pi m}{qB}$ is independent of", "the particle's speed", ["its mass", "its charge", "the field"], "Faster particles travel bigger circles in the same time.", true),
        mc("Common mistakes", "A transformer needs", "a changing (AC) current", ["a steady current", "a battery only", "no coils"], "Flux must change to induce an emf."),
        mc("Common mistakes", "A magnetic field can change a charged particle's", "direction but not speed", ["speed but not direction", "both", "neither"], "The force is perpendicular to the motion."),
        mc("Common mistakes", "In $\\mathcal E=-N\\frac{d\\Phi}{dt}$, $N$ is", "the number of turns", ["the flux", "the field", "the resistance"], "Each turn adds its emf.", true),
        mc("Quick reference", "$B$ inside a long solenoid is", "$\\mu_0nI$", ["$\\frac{\\mu_0I}{2\\pi r}$", "$\\mu_0I$", "$nI$"], "$n$ is turns per meter."),
        mc("Quick reference", "$\\frac{V_s}{V_p}=$", "$\\frac{N_s}{N_p}$", ["$\\frac{N_p}{N_s}$", "$N_sN_p$", "$\\frac{I_s}{I_p}$"], "Voltage is proportional to turns."),
      ],
    },
    {
      id: "gravitation-orbits",
      subject: "Physics",
      stage: "Undergraduate",
      title: "Gravitation, Kepler's Laws and Orbits",
      keywords: ["gravitation", "gravity", "orbits", "kepler's laws", "orbital motion", "escape velocity", "newton's law of gravitation", "satellite", "planetary motion", "orbital period", "geostationary", "gravitational potential energy", "universal gravitation"],
      theoryHeading: "Theory and derivations",
      intro: [
        "**Newton's law of universal gravitation:** every pair of masses attracts with force $F=G\\frac{m_1m_2}{r^2}$, where $G=6.674\\times10^{-11}\\ \\text{N m}^2/\\text{kg}^2$.",
        "At a planet's surface, the gravitational field strength is $g=\\frac{GM}{R^2}$, about $9.8\\ \\text{m/s}^2$ on Earth.",
        "An **orbit** is continual free fall: the satellite falls toward the planet but moves sideways fast enough to keep missing it.",
      ],
      key: [
        "**Kepler's laws:** (1) planets move in ellipses with the Sun at one focus, (2) a line from the Sun to a planet sweeps equal areas in equal times, (3) $T^2\\propto a^3$.",
        "**Circular orbit speed and period:**",
        "$$v=\\sqrt{\\frac{GM}{r}},\\qquad T=2\\pi\\sqrt{\\frac{r^3}{GM}}$$",
        "**Escape velocity:** $v_{\\text{esc}}=\\sqrt{\\frac{2GM}{R}}$, about $11.2\\ \\text{km/s}$ for Earth.",
        "**Gravitational potential energy:** $U=-\\frac{GMm}{r}$, zero at infinity.",
      ],
      theory: [
        "**Kepler's second law from angular momentum.** Gravity is a central force, so angular momentum is conserved, and the area swept per unit time $\\frac{dA}{dt}=\\frac{L}{2m}$ is constant.",
        "**Orbital energy.** A circular orbit has total energy $E=-\\frac{GMm}{2r}$. Negative energy means the satellite is bound.",
        "**Shell theorem.** A spherically symmetric body attracts as if all its mass were at its center.",
        "**Beyond Newton.** General relativity describes gravity as the curvature of spacetime, which explains Mercury's orbit and gravitational lensing.",
      ],
      proofs: [
        "**Circular orbit speed.** Gravity provides the centripetal force: $\\frac{GMm}{r^2}=\\frac{mv^2}{r}$, so $v=\\sqrt{\\frac{GM}{r}}$.",
        "**Kepler's third law.** $T=\\frac{2\\pi r}{v}$, so $T^2=\\frac{4\\pi^2r^2}{GM/r}=\\frac{4\\pi^2}{GM}r^3$, proportional to $r^3$.",
        "**Escape velocity.** To reach infinity with zero speed, $\\frac12mv^2-\\frac{GMm}{R}=0$, so $v_{\\text{esc}}=\\sqrt{\\frac{2GM}{R}}=\\sqrt2\\times$ the circular orbit speed at the surface.",
        "**Orbital energy.** $E=\\frac12mv^2-\\frac{GMm}{r}=\\frac{GMm}{2r}-\\frac{GMm}{r}=-\\frac{GMm}{2r}$.",
        "**Surface gravity.** For Earth, $\\frac{GM}{R^2}=\\frac{3.986\\times10^{14}}{(6.371\\times10^6)^2}\\approx9.82\\ \\text{m/s}^2$.",
        "**Weightlessness in orbit.** Astronauts and their station fall together at the same rate, so there is no contact force between them: they feel weightless even though gravity is about $90\\%$ of its surface value.",
      ],
      example: [
        "The International Space Station orbits at $r\\approx6771\\ \\text{km}$: $v=\\sqrt{\\frac{3.986\\times10^{14}}{6.771\\times10^6}}\\approx7.7\\ \\text{km/s}$ and $T=\\frac{2\\pi r}{v}\\approx92\\ \\text{min}$.",
        "The Moon at $3.84\\times10^8\\ \\text{m}$ has $T=2\\pi\\sqrt{\\frac{(3.84\\times10^8)^3}{3.986\\times10^{14}}}\\approx2.4\\times10^6\\ \\text{s}\\approx27\\ \\text{days}$.",
        "Earth's escape velocity is $\\sqrt{\\frac{2\\cdot3.986\\times10^{14}}{6.371\\times10^6}}\\approx11.2\\ \\text{km/s}$.",
      ],
      mistakes: [
        "Using the planet's diameter instead of the distance from its center for $r$.",
        "Thinking there is no gravity in orbit. Gravity is what keeps the satellite orbiting.",
        "Confusing orbital speed (circular) with escape speed, which is larger by $\\sqrt2$.",
      ],
      formulas: [
        "$F=G\\frac{m_1m_2}{r^2}$",
        "$v=\\sqrt{\\frac{GM}{r}}$",
        "$T^2=\\frac{4\\pi^2}{GM}r^3$",
        "$v_{\\text{esc}}=\\sqrt{\\frac{2GM}{R}}$",
        "$E=-\\frac{GMm}{2r}$",
      ],
      deep: {
        intro: [
          "**Inverse square.** Doubling the distance cuts the gravitational force to a quarter.",
          "**Mass and weight.** Weight is the gravitational force on you, $mg$, and varies with location. Mass does not.",
          "**Cavendish.** Measuring the tiny attraction between lead spheres gave the first value of $G$, and so weighed the Earth.",
        ],
        key: [
          "**Geostationary orbit:** the period equals one day ($24$ h), giving $r\\approx42{,}200\\ \\text{km}$ from Earth's center, directly above the equator.",
          "**Changing orbits:** speeding up at one point raises the opposite side of the orbit, and Hohmann transfers use two engine burns.",
          "**Tides** arise because gravity is stronger on the near side of the Moon than on the far side, stretching the oceans.",
        ],
        example: [
          "**Mars.** With $a=1.524\\ \\text{AU}$, $T=a^{3/2}=1.88$ years.",
          "**Orbit speed vs altitude.** A satellite at twice Earth's radius orbits at $\\frac{7.9}{\\sqrt2}\\approx5.6\\ \\text{km/s}$, slower than one in low orbit.",
          "**Surface gravity elsewhere.** On a planet with the same density but twice Earth's radius, $g$ is twice as large.",
        ],
        mistakes: [
          "Assuming higher orbits are faster. They are slower, with longer periods.",
          "Mixing up astronomical units and meters in Kepler's third law.",
          "Forgetting that the Moon and Earth orbit their common center of mass.",
        ],
        formulas: [
          "$T^2=a^3$ (years and AU, for the Sun)",
          "geostationary radius $\\approx42{,}200\\ \\text{km}$",
          "$v_{\\text{orbit}}\\propto\\frac1{\\sqrt r}$",
        ],
      },
      quiz: [
        mc("Basics", "Gravitational force between two masses falls off as", "$\\frac{1}{r^2}$", ["$\\frac1r$", "$\\frac{1}{r^3}$", "$r^2$"], "Newton's inverse-square law."),
        mc("Basics", "An orbit is best described as", "continual free fall around a body", ["escape from gravity", "no gravity", "a straight line"], "The satellite keeps missing the planet."),
        mc("Key ideas", "Kepler's third law says $T^2$ is proportional to", "$a^3$", ["$a^2$", "$a$", "$\\frac1a$"], "The period squared goes with the semi-major axis cubed."),
        mc("Key ideas", "Escape velocity is larger than circular orbit speed by a factor of", "$\\sqrt2$", ["$2$", "$\\frac12$", "$\\pi$"], "$\\sqrt{2GM/R}$ versus $\\sqrt{GM/R}$."),
        mc("Worked examples", "The ISS orbits at about", "$7.7\\ \\text{km/s}$", ["$11\\ \\text{km/s}$", "$1\\ \\text{km/s}$", "$300\\ \\text{km/s}$"], "$\\sqrt{GM/r}$ at $6771\\ \\text{km}$."),
        mc("Worked examples", "The Moon's orbital period is about", "$27$ days", ["$1$ day", "$365$ days", "$7$ days"], "From Kepler's third law."),
        mc("Worked examples", "Earth's escape velocity is about", "$11.2\\ \\text{km/s}$", ["$7.9\\ \\text{km/s}$", "$1.1\\ \\text{km/s}$", "$30\\ \\text{km/s}$"], "$\\sqrt{2GM/R}$.", true),
        mc("Theory and derivations", "Kepler's second law follows from conservation of", "angular momentum", ["energy", "linear momentum", "charge"], "Gravity is a central force."),
        mc("Theory and derivations", "The total energy of a bound circular orbit is", "negative", ["positive", "zero", "infinite"], "$E=-\\frac{GMm}{2r}$."),
        mc("Theory and derivations", "Astronauts feel weightless in orbit because", "they and the station are in free fall together", ["there is no gravity", "the station is too light", "space is a vacuum"], "No contact force acts between them.", true),
        mc("Common mistakes", "Higher orbits have", "slower speeds and longer periods", ["faster speeds", "no gravity", "shorter periods"], "$v\\propto\\frac1{\\sqrt r}$."),
        mc("Common mistakes", "In $F=G\\frac{Mm}{r^2}$, $r$ is the distance between", "the centers of the bodies", ["their surfaces", "their centers of charge", "their edges"], "For spherical bodies."),
        mc("Common mistakes", "In orbit, gravity is", "still acting and providing the centripetal force", ["zero", "reversed", "balanced by friction"], "It is about $90\\%$ of the surface value in low orbit.", true),
        mc("Quick reference", "Circular orbit speed is", "$\\sqrt{\\frac{GM}{r}}$", ["$\\sqrt{GMr}$", "$\\frac{GM}{r}$", "$\\sqrt{\\frac{r}{GM}}$"], "From $\\frac{GMm}{r^2}=\\frac{mv^2}{r}$."),
        mc("Quick reference", "Gravitational potential energy is", "$-\\frac{GMm}{r}$", ["$+\\frac{GMm}{r}$", "$mgr$", "$-\\frac{GMm}{r^2}$"], "Zero at infinity and negative nearer."),
      ],
    },
    {
      id: "quantum-mechanics",
      subject: "Physics",
      stage: "Graduate",
      title: "Quantum Mechanics: Waves, Photons and Uncertainty",
      keywords: ["quantum mechanics", "quantum physics", "wave-particle duality", "photoelectric effect", "de broglie wavelength", "uncertainty principle", "schrodinger equation", "wavefunction", "particle in a box", "quantization", "photon", "planck's constant", "quantum tunneling", "superposition"],
      theoryHeading: "Theory and derivations",
      intro: [
        "At small scales, light and matter show both wave and particle behavior (**wave-particle duality**). Energy comes in packets: a photon of frequency $f$ has energy $E=hf=\\frac{hc}{\\lambda}$, where $h=6.626\\times10^{-34}\\ \\text{J s}$.",
        "A particle is described by a **wavefunction** $\\psi$. The probability of finding it near $x$ is proportional to $|\\psi(x)|^2$, and $\\int|\\psi|^2dx=1$.",
        "The **de Broglie wavelength** of a particle with momentum $p$ is $\\lambda=\\frac hp$.",
      ],
      key: [
        "**Photoelectric effect:** light ejects electrons only above a threshold frequency, with $KE_{\\max}=hf-\\phi$ where $\\phi$ is the work function.",
        "**Heisenberg uncertainty principle:**",
        "$$\\Delta x\\,\\Delta p\\ge\\frac\\hbar2$$",
        "**Quantized energy levels:** a particle confined to a region has only certain allowed energies. In a box of width $L$, $E_n=\\frac{n^2h^2}{8mL^2}$. Hydrogen has $E_n=-\\frac{13.6\\ \\text{eV}}{n^2}$.",
        "**Superposition and measurement:** a quantum state can be a combination of possibilities, and measurement gives one outcome with probabilities from $|\\psi|^2$.",
      ],
      theory: [
        "**Schrodinger equation.** $i\\hbar\\frac{\\partial\\psi}{\\partial t}=\\hat H\\psi$ governs how the wavefunction changes. Stationary states satisfy $\\hat H\\psi=E\\psi$.",
        "**Operators and eigenvalues.** Observables like position, momentum, and energy are operators, and measurements give their eigenvalues.",
        "**Tunneling.** A particle can pass through a barrier it classically could not cross, because its wavefunction decays inside the barrier but does not vanish.",
        "**Entanglement.** Systems can have correlated states that cannot be described separately, a resource for quantum computing.",
      ],
      proofs: [
        "**Photoelectric threshold.** Electrons escape when $hf\\ge\\phi$, so the threshold is $f_0=\\frac\\phi h$, regardless of the light's intensity. Brighter light means more photons, not more energy per photon.",
        "**Energy levels in a box.** The wavefunction must vanish at both walls, so $L=n\\frac\\lambda2$. Then $p=\\frac h\\lambda=\\frac{nh}{2L}$ and $E=\\frac{p^2}{2m}=\\frac{n^2h^2}{8mL^2}$.",
        "**A de Broglie wavelength.** An electron with $100\\ \\text{eV}$ has $p=\\sqrt{2mE}=5.4\\times10^{-24}\\ \\text{kg m/s}$, so $\\lambda=\\frac{6.626\\times10^{-34}}{5.4\\times10^{-24}}\\approx1.2\\times10^{-10}\\ \\text{m}$, comparable to atomic spacing.",
        "**Why we never see this for baseballs.** A $0.145\\ \\text{kg}$ ball at $40\\ \\text{m/s}$ has $\\lambda=\\frac{h}{mv}\\approx1.1\\times10^{-34}\\ \\text{m}$, far too small to detect.",
        "**Photon energy.** For $\\lambda=500\\ \\text{nm}$: $E=\\frac{1240\\ \\text{eV nm}}{500\\ \\text{nm}}=2.48\\ \\text{eV}$.",
        "**Uncertainty for a confined electron.** Confining an electron to $\\Delta x=10^{-10}\\ \\text{m}$ forces $\\Delta p\\ge\\frac{\\hbar}{2\\Delta x}\\approx5\\times10^{-25}\\ \\text{kg m/s}$, so atoms cannot collapse to a point.",
      ],
      example: [
        "Sodium has work function $\\phi=2.3\\ \\text{eV}$. Light of wavelength $400\\ \\text{nm}$ has $E=3.1\\ \\text{eV}$, so $KE_{\\max}=0.8\\ \\text{eV}$.",
        "An electron in a $1\\ \\text{nm}$ box in its lowest state has $E_1=\\frac{h^2}{8mL^2}\\approx0.38\\ \\text{eV}$.",
        "Hydrogen's ground state is $-13.6\\ \\text{eV}$, and the first excited state is $-3.4\\ \\text{eV}$, so the $n=2\\to1$ transition releases $10.2\\ \\text{eV}$.",
      ],
      mistakes: [
        "Thinking brighter light raises the energy of each photon. Only frequency does.",
        "Interpreting uncertainty as a flaw in our instruments. It is a property of nature.",
        "Picturing the wavefunction as a physical wave in space. Its squared magnitude gives probabilities.",
      ],
      formulas: [
        "$E=hf=\\frac{hc}{\\lambda}$",
        "$\\lambda=\\frac hp$",
        "$KE_{\\max}=hf-\\phi$",
        "$\\Delta x\\Delta p\\ge\\frac\\hbar2$",
        "$E_n=\\frac{n^2h^2}{8mL^2}$",
      ],
      deep: {
        intro: [
          "**Why quantum theory.** Classical physics could not explain blackbody radiation, the photoelectric effect, or atomic spectra. Quantum mechanics did.",
          "**Probabilistic nature.** Quantum mechanics predicts probabilities of outcomes, not single results, even in principle.",
          "**Size matters.** Quantum effects are significant for electrons, atoms, and photons, and unobservable for everyday objects.",
        ],
        key: [
          "**Double-slit experiment:** even single electrons sent one at a time build up an interference pattern, so each seems to go through both slits as a wave.",
          "**Electron volts:** $1\\ \\text{eV}=1.6\\times10^{-19}\\ \\text{J}$, and $hc\\approx1240\\ \\text{eV nm}$ helps convert between wavelength and energy.",
          "**Spin:** electrons have an intrinsic angular momentum with two possible values along any axis, $\\pm\\frac\\hbar2$.",
        ],
        example: [
          "**Stopping voltage.** In the photoelectric effect, $eV_0=KE_{\\max}$, so a $0.8\\ \\text{eV}$ electron is stopped by $0.8\\ \\text{V}$.",
          "**Energy gaps.** In a box, the gap $E_2-E_1=3E_1$, so a box that traps an electron tightly has widely spaced levels.",
          "**Tunneling.** Electrons tunnel through thin insulating barriers, which is how a scanning tunneling microscope images atoms.",
        ],
        mistakes: [
          "Using joules and electron volts together without converting.",
          "Assuming an electron is sometimes a particle and sometimes a wave in a literal switching sense. It is one object with both aspects.",
          "Thinking quantum mechanics requires a conscious observer. Any interaction that records the outcome counts as measurement.",
        ],
        formulas: [
          "$1\\ \\text{eV}=1.6\\times10^{-19}\\ \\text{J}$",
          "$hc\\approx1240\\ \\text{eV nm}$",
          "$eV_0=KE_{\\max}$",
        ],
      },
      quiz: [
        mc("Basics", "The energy of a photon is", "$hf$", ["$\\frac hf$", "$h\\lambda$", "$mc^2$"], "Planck's relation."),
        mc("Basics", "The square of the wavefunction, $|\\psi|^2$, gives", "a probability density", ["the energy", "the momentum", "the charge"], "The chance of finding the particle near $x$."),
        mc("Key ideas", "In the photoelectric effect, electrons are ejected only if", "the light's frequency exceeds a threshold", ["the light is bright enough", "the light is red", "the metal is hot"], "$hf\\ge\\phi$."),
        mc("Key ideas", "The uncertainty principle says", "$\\Delta x\\Delta p\\ge\\frac\\hbar2$", ["$\\Delta x\\Delta p=0$", "$\\Delta x=\\Delta p$", "$\\Delta x+\\Delta p=\\hbar$"], "Position and momentum cannot both be sharp."),
        mc("Worked examples", "A $500\\ \\text{nm}$ photon has energy", "$2.48\\ \\text{eV}$", ["$0.5\\ \\text{eV}$", "$24.8\\ \\text{eV}$", "$5\\ \\text{eV}$"], "$\\frac{1240}{500}$."),
        mc("Worked examples", "Light with $3.1\\ \\text{eV}$ photons on sodium ($\\phi=2.3\\ \\text{eV}$) gives $KE_{\\max}=$", "$0.8\\ \\text{eV}$", ["$5.4\\ \\text{eV}$", "$2.3\\ \\text{eV}$", "$0\\ \\text{eV}$"], "$hf-\\phi$."),
        mc("Worked examples", "The hydrogen $n=2\\to1$ transition releases", "$10.2\\ \\text{eV}$", ["$13.6\\ \\text{eV}$", "$3.4\\ \\text{eV}$", "$1.9\\ \\text{eV}$"], "$13.6-3.4$.", true),
        mc("Theory and derivations", "In a box of width $L$, the allowed energies are", "$\\frac{n^2h^2}{8mL^2}$", ["$\\frac{nh}{2L}$", "$\\frac{h^2}{mL}$", "$nhL$"], "From standing waves with nodes at the walls."),
        mc("Theory and derivations", "Brighter light of the same frequency", "ejects more electrons, not faster ones", ["ejects faster electrons", "ejects fewer electrons", "has no effect"], "More photons, same energy each."),
        mc("Theory and derivations", "Quantum tunneling lets particles", "cross barriers they classically could not", ["go faster than light", "have no energy", "stop moving"], "The wavefunction leaks through the barrier.", true),
        mc("Common mistakes", "Increasing a light's brightness does not change", "the energy of each photon", ["the number of photons", "the intensity", "the current"], "Photon energy depends on frequency."),
        mc("Common mistakes", "The uncertainty principle is", "a fundamental limit, not an instrument flaw", ["a measuring error", "a rule only for photons", "false for electrons"], "It is a property of nature."),
        mc("Common mistakes", "The wavefunction $\\psi$ is best thought of as", "a probability amplitude", ["a water wave", "a particle's path", "its energy"], "Its square gives probabilities.", true),
        mc("Quick reference", "The de Broglie wavelength is", "$\\frac hp$", ["$hp$", "$\\frac ph$", "$\\frac{h}{mc}$"], "Wavelength inversely proportional to momentum."),
        mc("Quick reference", "$hc\\approx$", "$1240\\ \\text{eV nm}$", ["$12.4\\ \\text{eV nm}$", "$124\\ \\text{eV nm}$", "$1.6\\ \\text{eV nm}$"], "A handy constant for photon energies."),
      ],
    },
    {
      id: "special-relativity",
      subject: "Physics",
      stage: "Graduate",
      title: "Special Relativity: Time, Length and E = mc²",
      keywords: ["special relativity", "relativity", "time dilation", "length contraction", "lorentz factor", "e=mc2", "mass energy equivalence", "speed of light", "einstein", "spacetime", "twin paradox", "relativistic momentum", "lorentz transformation", "simultaneity"],
      theoryHeading: "Theory and derivations",
      intro: [
        "Einstein's **special relativity** rests on two postulates: the laws of physics are the same in every inertial frame, and the speed of light $c\\approx3\\times10^8\\ \\text{m/s}$ is the same for all observers.",
        "From these follow surprising effects. Moving clocks run slow (**time dilation**), moving objects are shortened along their motion (**length contraction**), and simultaneity depends on the observer.",
        "All the effects are governed by the **Lorentz factor** $\\gamma=\\frac{1}{\\sqrt{1-v^2/c^2}}$, which is $1$ at rest and grows without limit as $v\\to c$.",
      ],
      key: [
        "**Time dilation:** $\\Delta t=\\gamma\\,\\Delta t_0$, where $\\Delta t_0$ is the time measured in the clock's own rest frame.",
        "**Length contraction:** $L=\\frac{L_0}{\\gamma}$, where $L_0$ is the length in the object's rest frame.",
        "**Relativistic momentum and energy:** $p=\\gamma mv$ and $E=\\gamma mc^2$. At rest, $E_0=mc^2$.",
        "**Energy-momentum relation:** $E^2=(pc)^2+(mc^2)^2$.",
        "**Velocity addition:** $u'=\\frac{u+v}{1+uv/c^2}$, so speeds never exceed $c$.",
      ],
      theory: [
        "**Spacetime interval.** $s^2=c^2t^2-x^2$ is the same for all observers, even though $t$ and $x$ differ.",
        "**Lorentz transformation.** $x'=\\gamma(x-vt)$ and $t'=\\gamma\\left(t-\\frac{vx}{c^2}\\right)$ relate the coordinates of two frames.",
        "**Mass-energy equivalence.** Mass is a form of energy: a system's rest energy is $mc^2$, so energy released in reactions shows up as lost mass.",
        "**Evidence.** Fast muons from cosmic rays reach the ground because of time dilation, and GPS satellite clocks must be corrected for relativistic effects.",
      ],
      proofs: [
        "**Time dilation from a light clock.** In the clock's rest frame light travels up and back, taking $\\Delta t_0=\\frac{2h}{c}$. A moving observer sees a longer diagonal path: $\\left(\\frac{c\\Delta t}{2}\\right)^2=\\left(\\frac{v\\Delta t}{2}\\right)^2+h^2$. Solving gives $\\Delta t=\\gamma\\Delta t_0$.",
        "**Length contraction.** A trip of length $L_0$ at speed $v$ takes $\\frac{L_0}{v}$ for an observer on the ground, but only $\\frac{L_0}{\\gamma v}$ on the traveler's clock (time dilation). The traveler therefore measures the distance as $\\frac{L_0}{\\gamma}$.",
        "**Velocity addition keeps speeds below $c$.** For $u=v=0.9c$: $u'=\\frac{1.8c}{1+0.81}=0.9945c$, not $1.8c$.",
        "**Low-speed limit.** For $v\\ll c$, $\\gamma\\approx1+\\frac{v^2}{2c^2}$, so $E=\\gamma mc^2\\approx mc^2+\\frac12mv^2$: rest energy plus the familiar kinetic energy.",
        "**Energy-momentum relation.** Using $E=\\gamma mc^2$ and $p=\\gamma mv$: $E^2-(pc)^2=\\gamma^2m^2c^4\\left(1-\\frac{v^2}{c^2}\\right)=m^2c^4$.",
        "**Why massive objects cannot reach $c$.** As $v\\to c$, $\\gamma\\to\\infty$, so the energy $\\gamma mc^2$ needed becomes infinite.",
      ],
      example: [
        "At $v=0.6c$, $\\gamma=\\frac{1}{\\sqrt{1-0.36}}=1.25$. A clock moving at $0.6c$ shows $10\\ \\text{s}$ while $12.5\\ \\text{s}$ pass for us.",
        "A $10\\ \\text{m}$ rod moving lengthwise at $0.6c$ appears $\\frac{10}{1.25}=8\\ \\text{m}$ long.",
        "A cosmic-ray muon with a $2.2\\ \\mu\\text{s}$ lifetime at $v=0.994c$ has $\\gamma\\approx9.1$, so it travels about $6\\ \\text{km}$ instead of $0.65\\ \\text{km}$ before decaying.",
      ],
      mistakes: [
        "Applying time dilation in the wrong direction: it is the moving clock that runs slow, as seen by the observer.",
        "Mixing up proper time (measured in the clock's own frame) and dilated time.",
        "Adding velocities near $c$ by simple addition. Use the relativistic formula.",
      ],
      formulas: [
        "$\\gamma=\\frac{1}{\\sqrt{1-v^2/c^2}}$",
        "$\\Delta t=\\gamma\\Delta t_0$",
        "$L=\\frac{L_0}{\\gamma}$",
        "$E=\\gamma mc^2$, $E_0=mc^2$",
        "$E^2=(pc)^2+(mc^2)^2$",
      ],
      deep: {
        intro: [
          "**Why light speed is special.** Maxwell's equations give one speed for light, and experiments (Michelson-Morley) found no medium (ether) that would change it.",
          "**Inertial frames** move at constant velocity relative to each other. No experiment inside one can tell whether it is moving.",
          "**Everyday speeds.** At $v=300\\ \\text{m/s}$, $\\gamma-1\\approx5\\times10^{-13}$, which is why we never notice relativity.",
        ],
        key: [
          "**Proper time:** the time between two events measured by a clock present at both events is the shortest possible.",
          "**Relativity of simultaneity:** two events simultaneous in one frame are generally not simultaneous in another moving frame.",
          "**Twin paradox:** a twin who travels away and returns ages less, because their path through spacetime is shorter in proper time.",
        ],
        example: [
          "**Gamma values.** $\\gamma=1.005$ at $0.1c$, $2$ at $0.866c$, and $7.1$ at $0.99c$.",
          "**Twins.** A traveler going at $0.8c$ ($\\gamma=\\frac53$) for $10$ years by Earth's clock ages only $6$ years.",
          "**Mass-energy.** Converting $1\\ \\text{g}$ of matter fully releases $E=0.001\\cdot(3\\times10^8)^2=9\\times10^{13}\\ \\text{J}$.",
        ],
        mistakes: [
          "Thinking the effects are optical illusions. They are real differences in measured time and length.",
          "Assuming each observer sees the other as having a faster clock. Each sees the other's clock as slow, which is consistent.",
          "Using $E=\\frac12mv^2$ at speeds close to $c$.",
        ],
        formulas: [
          "$\\gamma(0.6c)=1.25$, $\\gamma(0.8c)=\\frac53$",
          "$E_0=mc^2$",
          "$s^2=c^2t^2-x^2$ is invariant",
        ],
      },
      quiz: [
        mc("Basics", "The speed of light is", "the same for all observers", ["faster for moving observers", "slower in a vacuum", "dependent on the source"], "A postulate of special relativity."),
        mc("Basics", "The Lorentz factor $\\gamma$ is", "$\\frac{1}{\\sqrt{1-v^2/c^2}}$", ["$\\sqrt{1-v^2/c^2}$", "$\\frac vc$", "$1-\\frac{v}{c}$"], "It is $1$ at rest and grows with speed."),
        mc("Key ideas", "A moving clock, as seen by a stationary observer, runs", "slow", ["fast", "at the same rate", "backward"], "Time dilation."),
        mc("Key ideas", "The rest energy of a mass $m$ is", "$mc^2$", ["$\\frac12mc^2$", "$mc$", "$m^2c$"], "Einstein's equation."),
        mc("Worked examples", "At $v=0.6c$, $\\gamma=$", "$1.25$", ["$0.8$", "$1.6$", "$2$"], "$\\frac{1}{\\sqrt{1-0.36}}$."),
        mc("Worked examples", "A $10\\ \\text{m}$ rod moving lengthwise at $0.6c$ appears", "$8\\ \\text{m}$ long", ["$12.5\\ \\text{m}$ long", "$10\\ \\text{m}$ long", "$6\\ \\text{m}$ long"], "$\\frac{10}{1.25}$."),
        mc("Worked examples", "Two speeds of $0.9c$ add relativistically to about", "$0.9945c$", ["$1.8c$", "$0.9c$", "$c$ exactly"], "$\\frac{1.8c}{1.81}$.", true),
        mc("Theory and derivations", "Time dilation can be derived from", "a light clock", ["a pendulum", "a gravity well", "a battery"], "The moving clock's light path is longer."),
        mc("Theory and derivations", "At low speeds, $\\gamma mc^2\\approx$", "$mc^2+\\frac12mv^2$", ["$mv^2$", "$mc^2-\\frac12mv^2$", "$\\frac12mc^2$"], "Rest energy plus classical kinetic energy."),
        mc("Theory and derivations", "A massive object cannot reach $c$ because", "its energy would become infinite", ["it would melt", "light blocks it", "it would stop"], "$\\gamma\\to\\infty$.", true),
        mc("Common mistakes", "Time dilation means the clock that is", "moving (relative to the observer) runs slow", ["at rest runs slow", "heavy runs slow", "bright runs slow"], "As measured by that observer."),
        mc("Common mistakes", "Relativistic effects are", "real measured differences", ["optical illusions", "errors in measurement", "caused by sound"], "They have been confirmed experimentally."),
        mc("Common mistakes", "Near the speed of light, velocities", "do not add by simple addition", ["add simply", "subtract", "multiply"], "Use $\\frac{u+v}{1+uv/c^2}$.", true),
        mc("Quick reference", "$E^2=$", "$(pc)^2+(mc^2)^2$", ["$(pc)^2-(mc^2)^2$", "$pc+mc^2$", "$p^2+m^2$"], "The energy-momentum relation."),
        mc("Quick reference", "Length contraction: $L=$", "$\\frac{L_0}{\\gamma}$", ["$\\gamma L_0$", "$L_0\\gamma^2$", "$L_0-\\gamma$"], "Along the direction of motion."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const cyclotron = (() => {
    let inner = "";
    for (let x = 40; x <= 440; x += 50) for (let y = 40; y <= 230; y += 48) inner += text(x, y + 4, "×", label("fg-tm", "middle", 14));
    const cx = 240, cy = 135, r = 70;
    inner += circle(cx, cy, r, "fg-a") + circle(cx - r, cy, 7, "fg-dot") + arrow(cx - r, cy, cx - r, cy + 46, "fg-b") + arrow(cx - r, cy, cx, cy, "fg-c") +
      text(cx - r - 10, cy + 40, "v", label("fg-tb", "end", 14)) + text(cx - r / 2, cy - 8, "F", label("fg-tc", "middle", 14)) + text(cx, cy + 4, "+q", label("fg-t", "middle", 12)) +
      text(240, 22, "B into the page (×)", label("fg-tm", "middle", 12)) + text(400, 246, "r = mv/(qB)", label("fg-ta", "end", 14)) + text(400, 28, "F ⟂ v: speed stays constant", label("fg-t", "end", 11));
    return FG.svg(inner, "A positive charge moving in a circle in a magnetic field pointing into the page, with the force always toward the center", { w: 480, h: 256 });
  })();
  const transformerFig = (() => {
    const coil = (x, y, n) => Array.from({ length: n }, (_, i) => path(`M${x},${y + i * 14} q18,-6 36,0 q-18,6 -36,0`, "fg-ink")).join("");
    return FG.svg(
      rect(150, 50, 180, 160, "fg-fill-a", 6) + rect(190, 80, 100, 100, "fg-box", 4) +
      coil(150, 80, 6) + coil(294, 80, 12) +
      line(110, 60, 150, 80, "fg-ink") + line(110, 190, 150, 164, "fg-ink") + text(100, 125, "V_p", label("fg-tb", "end", 15)) + text(100, 145, "N_p turns", label("fg-tm", "end", 11)) +
      line(330, 80, 380, 60, "fg-ink") + line(330, 248 - 80, 380, 190, "fg-ink") + text(390, 125, "V_s", label("fg-tb", "start", 15)) + text(390, 145, "N_s turns", label("fg-tm", "start", 11)) +
      text(240, 30, "AC in → changing flux in the iron core → AC out", label("fg-tm", "middle", 12)) + text(240, 232, "V_s / V_p = N_s / N_p   (more turns on the secondary: step-up)", label("fg-ta", "middle", 13)),
      "A transformer with a primary coil and a secondary coil wound on a shared iron core, where the voltage ratio equals the turns ratio", { w: 480, h: 246 });
  })();
  FIGURES["magnetism-induction"] = [
    { section: "Key ideas", caption: "The magnetic force is perpendicular to the velocity, so a charge circles at constant speed.", svg: cyclotron },
    { section: "Worked examples", caption: "A transformer links two coils with a changing flux; the voltages scale with the number of turns.", svg: transformerFig },
  ];

  const keplerFig = (() => {
    const a = 150, e = 0.6, b = a * Math.sqrt(1 - e * e), cx = 220, cy = 125, fx = cx + a * e;
    const pt = (th) => { const r = a * (1 - e * e) / (1 + e * Math.cos(th)); return [fx - r * Math.cos(th), cy - r * Math.sin(th)]; };
    let inner = ellipse(cx, cy, a, b, "fg-ink") + circle(fx, cy, 9, "fg-solid-b") + text(fx + 14, cy + 4, "Sun (focus)", label("fg-tb", "start", 11));
    const wedge = (t1, t2, cls) => { const p = [[fx, cy]]; for (let t = t1; t <= t2; t += 0.04) p.push(pt(t)); p.push(pt(t2)); return poly(p, cls); };
    inner += wedge(2.6, 3.5, "fg-fill-a") + wedge(-0.45, 0.05, "fg-fill-a") + circle(pt(3.05)[0], pt(3.05)[1], 5, "fg-dot") + circle(pt(-0.2)[0], pt(-0.2)[1], 5, "fg-dot") +
      text(pt(3.05)[0] - 8, pt(3.05)[1] - 14, "near: fast", label("fg-tm", "end", 11)) + text(pt(-0.2)[0] + 8, pt(-0.2)[1] - 14, "far: slow", label("fg-tm", "start", 11)) +
      text(240, 238, "Equal areas (blue) are swept in equal times", label("fg-ta", "middle", 13)) + text(240, 22, "Kepler's laws: elliptical orbit, equal areas, T² ∝ a³", label("fg-tm", "middle", 12));
    return FG.svg(inner, "An elliptical planetary orbit with the Sun at one focus and two equal-area wedges swept in equal times, the planet moving faster near the Sun", { w: 480, h: 250 });
  })();
  const keplerThird = (() => {
    const c = chart({ x: [-2.2, 2.6], y: [-2.2, 2.6], pad: { l: 52, r: 16, t: 16, b: 44 } });
    const planets = [["Mercury", 0.387, 0.241], ["Venus", 0.723, 0.615], ["Earth", 1, 1], ["Mars", 1.524, 1.881], ["Jupiter", 5.203, 11.86]];
    let inner = c.axes({ xlabel: "log₁₀ a³ (AU³)", ylabel: "log₁₀ T² (yr²)", origin: false, xticks: [[-2, "0.01"], [-1, "0.1"], [0, "1"], [1, "10"], [2, "100"]], yticks: [[-2, "0.01"], [-1, "0.1"], [0, "1"], [1, "10"], [2, "100"]] }) + c.line(-2.1, -2.1, 2.5, 2.5, "fg-grid", true);
    planets.forEach(([n, a, T], i) => { const x = Math.log10(a ** 3), y = Math.log10(T ** 2); inner += c.point(x, y, "fg-dot", 5) + c.text(x + 0.12, y - 0.22, n, label("fg-t", "start", 11)); });
    inner += c.text(-2.1, 2.4, "all planets lie on the line T² = a³", label("fg-ta", "start", 12));
    return c.wrap(inner, "A log-log plot of orbital period squared against semi-major axis cubed for five planets, all falling on a straight line");
  })();
  FIGURES["gravitation-orbits"] = [
    { section: "Key ideas", caption: "A planet sweeps equal areas in equal times, so it moves faster when it is closer to the Sun.", svg: keplerFig },
    { section: "Worked examples", caption: "Kepler's third law: T² is proportional to a³, so the planets fall on one line.", svg: keplerThird },
  ];

  const boxFig = (() => {
    const c = chart({ x: [-0.2, 1.5], y: [-0.2, 4.4], pad: { l: 60, r: 16, t: 16, b: 38 } });
    let inner = c.axes({ xlabel: "position in the box", origin: false, xticks: [[0, "0"], [1, "L"]] }) + c.line(0, 0, 0, 4.2, "fg-ink") + c.line(1, 0, 1, 4.2, "fg-ink");
    [[1, "fg-a"], [2, "fg-b"], [3, "fg-c"]].forEach(([n, cls]) => {
      const base = n * n * 0.4; inner += c.line(0, base, 1, base, "fg-grid", true) + c.curve((x) => base + 0.55 * Math.sin(n * PI * x) ** 2 * 1.4, cls, { from: 0, to: 1 }) + c.text(1.03, base, `n = ${n}: E = ${n * n}E₁`, label("fg-t", "start", 11));
    });
    inner += c.text(1.45, 4.3, "probability density |ψ|² in a box", label("fg-ta", "end", 12));
    return c.wrap(inner, "The probability density of a particle in a box for the first three energy levels, each plotted above its energy line");
  })();
  const photoFig = (() => {
    const c = chart({ x: [0, 12], y: [-1.6, 5], pad: { l: 52, r: 16, t: 16, b: 38 } });
    return c.wrap(c.axes({ xlabel: "light frequency f (10¹⁴ Hz)", ylabel: "max electron energy", origin: true, xticks: [[5.6, "f₀"], [8], [10]], yticks: [[-1.4, "−φ"]] }) + c.line(5.6, 0, 11.6, 4.1, "fg-a") + c.line(1.4, -1.4, 5.6, 0, "fg-a", true) +
      c.point(5.6, 0) + c.text(5.8, 0.55, "threshold f₀ = φ/h", label("fg-tb", "start", 12)) + c.text(11.8, 4.5, "KE_max = hf − φ", label("fg-ta", "end", 13)) + c.text(11.8, 3.9, "slope = h for every metal", label("fg-tm", "end", 11)) + c.text(0.3, 4.6, "below f₀: no electrons,", label("fg-t", "start", 11)) + c.text(0.3, 4.2, "however bright the light", label("fg-t", "start", 11)),
      "Maximum electron energy against light frequency in the photoelectric effect, a straight line starting at the threshold frequency");
  })();
  FIGURES["quantum-mechanics"] = [
    { section: "Key ideas", caption: "A confined particle has only certain energies, and its probability pattern has n − 1 nodes inside.", svg: boxFig },
    { section: "Worked examples", caption: "The photoelectric effect: electrons appear only above a threshold frequency, and their energy rises linearly with f.", svg: photoFig },
  ];

  const lightClock = (() => {
    const clock = (x, label1, dx) => rect(x, 60, 70, 150, "fg-box", 4) + circle(x + 35, 205, 4, "fg-solid-a") + circle(x + 35, 65, 4, "fg-solid-b") + line(x + 35, 205, x + 35, 65, "fg-a") + text(x + 35, 46, label1, label("fg-tm", "middle", 11));
    return FG.svg(
      clock(60, "at rest: light goes straight up", 0) +
      rect(250, 60, 70, 150, "fg-box", 4) + rect(320, 60, 70, 150, "fg-box", 4) + line(285, 205, 355, 65, "fg-b") + line(355, 65, 425 - 35, 205, "fg-b") + text(300, 46, "moving: the light path is a longer diagonal", label("fg-tm", "middle", 11)) +
      arrow(240, 230, 320, 230, "fg-ink") + text(280, 246, "v", label("fg-t", "middle", 13)) +
      text(95, 232, "Δt₀ = 2h/c", label("fg-ta", "middle", 13)) + text(340, 20, "(cΔt/2)² = (vΔt/2)² + h²  ⇒  Δt = γ Δt₀", label("fg-ta", "middle", 12)),
      "A light clock at rest with the light going straight up and down, and a moving light clock whose light follows a longer diagonal path", { w: 480, h: 256 });
  })();
  const gammaFig = (() => {
    const c = chart({ x: [0, 1.05], y: [0, 8], pad: { l: 40, r: 16, t: 16, b: 40 } });
    return c.wrap(c.axes({ xlabel: "speed v / c", ylabel: "γ", origin: false, xticks: [[0], [0.5], [0.9], [1]], yticks: [[1], [2], [5]] }) + c.curve((b) => 1 / Math.sqrt(1 - b * b), "fg-a", { from: 0, to: 0.992 }) + c.line(1, 0, 1, 7.8, "fg-b", true) +
      c.point(0.6, 1.25) + c.point(0.866, 2) + c.point(0.99, 7.09) + c.text(0.62, 1.7, "0.6c: γ = 1.25", label("fg-tm", "start", 11)) + c.text(0.84, 2.6, "0.866c: γ = 2", label("fg-tm", "end", 11)) + c.text(0.97, 6.4, "0.99c: γ ≈ 7.1", label("fg-tm", "end", 11)) + c.text(1.03, 4, "c", label("fg-tb", "start", 14)) + c.text(0.02, 7.5, "γ → ∞ as v → c", label("fg-ta", "start", 13)),
      "The Lorentz factor gamma rising slowly at first and then without limit as speed approaches the speed of light");
  })();
  FIGURES["special-relativity"] = [
    { section: "Key ideas", caption: "A moving light clock has a longer light path, so with the same light speed it ticks more slowly.", svg: lightClock },
    { section: "Worked examples", caption: "Relativistic effects are tiny at everyday speeds and blow up near the speed of light.", svg: gammaFig },
  ];
})();
