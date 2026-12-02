// Built-in topics: simple harmonic motion, Gauss's law, the gas laws, stereochemistry,
// gene regulation, population genetics.
(() => {
  const { chart, text, line, arrow, circle, rect, poly, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "simple-harmonic-motion",
      subject: "Physics",
      stage: "Undergraduate",
      title: "Simple Harmonic Motion: Springs and Pendulums",
      keywords: ["simple harmonic motion", "shm", "harmonic oscillator", "spring mass system", "hooke's law", "pendulum", "period of oscillation", "angular frequency", "restoring force", "oscillations", "natural frequency"],
      intro: [
        "**Simple harmonic motion (SHM)** is oscillation around an equilibrium point under a **restoring force** proportional to the displacement and pointing back toward equilibrium: $F=-kx$ (Hooke's law).",
        "Newton's second law gives $m\\ddot x=-kx$, whose solutions are sinusoidal: $x(t)=A\\cos(\\omega t+\\varphi)$ with **angular frequency** $\\omega=\\sqrt{k/m}$.",
        "The **period** is $T=\\dfrac{2\\pi}\\omega=2\\pi\\sqrt{\\dfrac mk}$ and the frequency is $f=\\dfrac1T$. The amplitude $A$ and phase $\\varphi$ are set by the starting conditions.",
      ],
      key: [
        "**Velocity and acceleration:** $v=-A\\omega\\sin(\\omega t+\\varphi)$ and $a=-\\omega^2x$. The speed is greatest at equilibrium ($v_{\\max}=A\\omega$) and zero at the turning points.",
        "**Energy:** $E=\\frac12mv^2+\\frac12kx^2=\\frac12kA^2$ stays constant, exchanged between kinetic and potential energy.",
        "**Period is independent of amplitude** (isochronism): a bigger swing takes the same time, as long as the force law is linear.",
        "**Simple pendulum** (small angles): $T=2\\pi\\sqrt{L/g}$, independent of the mass.",
        "**Vertical spring:** gravity only shifts the equilibrium position; the oscillation about it has the same $\\omega=\\sqrt{k/m}$.",
      ],
      theory: [
        "**The differential equation.** $\\ddot x+\\omega^2x=0$ is linear and second-order, so its general solution is a combination of two independent solutions, $\\cos\\omega t$ and $\\sin\\omega t$, fixed by the initial position and velocity.",
        "**Small-angle approximation.** For a pendulum, the restoring torque involves $\\sin\\theta$, which is approximately $\\theta$ for small angles. For large angles the period increases slightly with amplitude.",
        "**Circular motion link.** SHM is the projection of uniform circular motion onto a diameter, which is why $\\omega$ is also an angular speed.",
        "**Beyond the ideal.** Friction gives damping, and an external periodic force gives driven oscillation, with resonance when the driving frequency matches $\\omega$.",
      ],
      proofs: [
        "**Checking the solution.** Let $x=A\\cos(\\omega t+\\varphi)$. Then $\\dot x=-A\\omega\\sin(\\omega t+\\varphi)$ and $\\ddot x=-A\\omega^2\\cos(\\omega t+\\varphi)=-\\omega^2x$. With $\\omega^2=\\frac km$ this is exactly $m\\ddot x=-kx$.",
        "**Energy is conserved.** $E=\\frac12m\\dot x^2+\\frac12kx^2=\\frac12mA^2\\omega^2\\sin^2(\\omega t+\\varphi)+\\frac12kA^2\\cos^2(\\omega t+\\varphi)$. With $m\\omega^2=k$, this is $\\frac12kA^2\\left(\\sin^2+\\cos^2\\right)=\\frac12kA^2$.",
        "**Pendulum equation.** For a bob of mass $m$ on a string of length $L$, the torque about the pivot is $-mgL\\sin\\theta$ and $I=mL^2$, so $mL^2\\ddot\\theta=-mgL\\sin\\theta$. For small $\\theta$, $\\ddot\\theta=-\\frac gL\\theta$, so $\\omega=\\sqrt{g/L}$ and $T=2\\pi\\sqrt{L/g}$.",
        "**A numerical example.** A $0.50\\ \\text{kg}$ mass on a spring with $k=200\\ \\text{N/m}$ has $\\omega=\\sqrt{200/0.5}=20\\ \\text{rad/s}$ and $T=\\frac{2\\pi}{20}\\approx0.314\\ \\text{s}$. With amplitude $5\\ \\text{cm}$, $v_{\\max}=A\\omega=0.05\\cdot20=1.0\\ \\text{m/s}$ and $E=\\frac12(200)(0.05)^2=0.25\\ \\text{J}$.",
        "**Vertical spring.** At equilibrium $ky_0=mg$. For a displacement $x$ from equilibrium the net force is $mg-k(y_0+x)=-kx$, the same law as before, so the motion is SHM about the shifted equilibrium with $\\omega=\\sqrt{k/m}$.",
        "**Springs in combination.** Two springs in parallel have the same stretch, so forces add: $k_{\\text{eff}}=k_1+k_2$. In series each carries the same force and the stretches add: $\\frac1{k_{\\text{eff}}}=\\frac1{k_1}+\\frac1{k_2}$.",
      ],
      example: [
        "A pendulum clock with $L=0.994\\ \\text{m}$ has $T=2\\pi\\sqrt{0.994/9.81}\\approx2.0\\ \\text{s}$, so it ticks once per second on each swing.",
        "A car's suspension of effective $k=2\\times10^4\\ \\text{N/m}$ carrying $500\\ \\text{kg}$ has $f=\\frac1{2\\pi}\\sqrt{\\frac{2\\times10^4}{500}}\\approx1.0\\ \\text{Hz}$.",
        "At the instant a mass passes through equilibrium, its energy is entirely kinetic, $\\frac12mv_{\\max}^2$, and at the turning points it is entirely potential, $\\frac12kA^2$.",
      ],
      mistakes: [
        "Thinking a heavier pendulum bob swings more slowly. The mass cancels, and the period depends only on $L$ and $g$.",
        "Applying $T=2\\pi\\sqrt{L/g}$ to large-angle swings, where the small-angle approximation fails.",
        "Forgetting that the maximum speed occurs at equilibrium and the maximum acceleration at the turning points.",
      ],
      formulas: [
        "$F=-kx$; $\\omega=\\sqrt{k/m}$; $T=2\\pi\\sqrt{m/k}$",
        "$x=A\\cos(\\omega t+\\varphi)$; $v_{\\max}=A\\omega$; $a=-\\omega^2x$",
        "$E=\\frac12kA^2$",
        "pendulum: $T=2\\pi\\sqrt{L/g}$ (small angles)",
        "parallel: $k_1+k_2$; series: $\\frac1{k_1}+\\frac1{k_2}$",
      ],
      deep: {
        intro: [
          "**Everywhere in physics.** Near any stable equilibrium, a smooth potential looks like a parabola $\\frac12kx^2$, so small oscillations are almost always SHM: molecules, bridges, circuits and atoms in crystals.",
          "**Electrical analogue.** An LC circuit obeys the same equation with $\\omega=\\frac1{\\sqrt{LC}}$.",
          "**Phase.** The constant $\\varphi$ says where in the cycle the motion starts. With $\\varphi=0$ the object starts at maximum displacement.",
        ],
        key: [
          "**Phase relationships:** velocity leads displacement by a quarter cycle, and acceleration is opposite in sign to displacement.",
          "**Damped oscillation:** with friction force $-bv$, the amplitude decays as $e^{-bt/2m}$ and the frequency is slightly reduced.",
          "**Resonance:** a periodic force with frequency near $\\omega$ makes the amplitude grow large, limited only by damping (bridges, swings, musical instruments).",
        ],
        example: [
          "**Phase.** If an oscillator starts at $x=A$ with zero velocity, $\\varphi=0$ and $x=A\\cos\\omega t$. If it starts at $x=0$ moving in the positive direction, $x=A\\sin\\omega t$.",
          "**Damping.** A mass with $b=0.4\\ \\text{kg/s}$ and $m=0.5\\ \\text{kg}$ has amplitude falling by a factor $e$ every $\\frac{2m}b=2.5\\ \\text{s}$.",
          "**Resonance.** Pushing a swing once per natural period adds energy each cycle, so the amplitude grows.",
        ],
        mistakes: [
          "Using the frequency $f$ where $\\omega=2\\pi f$ is required, or the reverse.",
          "Thinking a damped oscillator keeps a constant period. The period changes slightly with damping.",
          "Assuming resonance needs a large force. A small force applied at the right frequency is enough.",
        ],
        formulas: [
          "$\\omega=2\\pi f$",
          "LC circuit: $\\omega=\\frac1{\\sqrt{LC}}$",
          "damped amplitude $\\propto e^{-bt/2m}$",
        ],
      },
      quiz: [
        mc("Basics", "The restoring force in simple harmonic motion is proportional to", "the displacement from equilibrium", ["the velocity", "the mass only", "the amplitude squared"], "Hooke's law, $F=-kx$."),
        mc("Basics", "The angular frequency of a mass-spring system is", "$\\sqrt{k/m}$", ["$\\sqrt{m/k}$", "$k/m$", "$2\\pi\\sqrt{m/k}$"], "$T=2\\pi/\\omega$."),
        mc("Key ideas", "The speed of the mass is greatest", "at the equilibrium position", ["at the turning points", "at half the amplitude only", "never"], "$v_{\\max}=A\\omega$."),
        mc("Key ideas", "For small swings, the period of a pendulum depends on", "its length and $g$, not its mass", ["its mass", "its amplitude and mass", "only its mass"], "$T=2\\pi\\sqrt{L/g}$."),
        mc("Worked examples", "A $0.50\\ \\text{kg}$ mass on a $200\\ \\text{N/m}$ spring has $\\omega=$", "$20\\ \\text{rad/s}$", ["$400\\ \\text{rad/s}$", "$10\\ \\text{rad/s}$", "$40\\ \\text{rad/s}$"], "$\\sqrt{200/0.5}$."),
        mc("Worked examples", "With amplitude $5\\ \\text{cm}$ and $\\omega=20$, the maximum speed is", "$1.0\\ \\text{m/s}$", ["$0.25\\ \\text{m/s}$", "$100\\ \\text{m/s}$", "$4\\ \\text{m/s}$"], "$A\\omega=0.05\\times20$."),
        mc("Worked examples", "Hanging a mass on a vertical spring changes", "the equilibrium position, not $\\omega$", ["$\\omega$ only", "both $\\omega$ and equilibrium", "neither"], "Net force is still $-kx$ about the new equilibrium.", true),
        mc("Theory and proofs", "The equation of motion $\\ddot x+\\omega^2x=0$ has solutions built from", "$\\cos\\omega t$ and $\\sin\\omega t$", ["$e^{\\omega t}$ only", "$t^2$", "$\\omega t$ only"], "Two independent oscillating solutions."),
        mc("Theory and proofs", "The pendulum formula uses the approximation", "$\\sin\\theta\\approx\\theta$", ["$\\cos\\theta\\approx\\theta$", "$\\tan\\theta\\approx1$", "$\\theta\\approx\\pi$"], "Valid for small angles."),
        mc("Theory and proofs", "Two springs in parallel have effective constant", "$k_1+k_2$", ["$\\frac{k_1k_2}{k_1+k_2}$", "$\\frac{k_1+k_2}2$", "$k_1k_2$"], "Forces add at equal stretch.", true),
        mc("Common mistakes", "Doubling the mass of a pendulum bob", "does not change the period", ["doubles the period", "halves the period", "multiplies it by $\\sqrt2$"], "The mass cancels."),
        mc("Common mistakes", "Is the period of a large-angle pendulum swing exactly $2\\pi\\sqrt{L/g}$?", "No, it is slightly longer", ["Yes always", "No, it is shorter", "It is zero"], "The small-angle approximation fails."),
        mc("Common mistakes", "The acceleration is largest", "at the turning points", ["at equilibrium", "at half amplitude", "it is constant"], "$a=-\\omega^2x$.", true),
        mc("Quick reference", "The total energy of the oscillator is", "$\\frac12kA^2$", ["$\\frac12kx^2$ only", "$kA$", "$\\frac12mA$"], "Constant throughout."),
        mc("Quick reference", "The period of a mass-spring system is", "$2\\pi\\sqrt{m/k}$", ["$2\\pi\\sqrt{k/m}$", "$\\sqrt{m/k}$", "$\\frac{1}{2\\pi}\\sqrt{m/k}$"], "Heavier is slower, stiffer is faster."),
      ],
    },
    {
      id: "gauss-law",
      subject: "Physics",
      stage: "Undergraduate",
      title: "Gauss's Law and Symmetry",
      keywords: ["gauss's law", "gaussian surface", "electric flux", "gauss law applications", "charge distributions", "spherical symmetry", "cylindrical symmetry", "enclosed charge", "electrostatics", "field of a charged sphere"],
      intro: [
        "**Electric flux** through a surface measures how much electric field passes through it: $\\Phi=\\oint\\mathbf E\\cdot d\\mathbf A$.",
        "**Gauss's law** says the total flux through any closed surface equals the enclosed charge divided by $\\varepsilon_0$: $\\oint\\mathbf E\\cdot d\\mathbf A=\\dfrac{Q_{\\text{enc}}}{\\varepsilon_0}$. It holds for every surface and every charge distribution.",
        "Gauss's law is most useful when **symmetry** lets us pull $E$ out of the integral: choose a **Gaussian surface** on which $E$ is constant and perpendicular, and the integral reduces to $E\\cdot A$.",
      ],
      key: [
        "**Spherical symmetry:** outside a charged sphere, $E=\\dfrac{Q}{4\\pi\\varepsilon_0r^2}$, the same as a point charge at the center.",
        "**Solid uniform sphere:** inside at radius $r<R$, $E=\\dfrac{Qr}{4\\pi\\varepsilon_0R^3}$, growing linearly with $r$.",
        "**Infinite line charge** $\\lambda$: $E=\\dfrac{\\lambda}{2\\pi\\varepsilon_0r}$, falling as $\\frac1r$.",
        "**Conductors in equilibrium:** the field inside is zero, all excess charge sits on the surface, and just outside $E=\\dfrac\\sigma{\\varepsilon_0}$.",
        "**Charge outside the surface** contributes zero net flux: field lines enter and leave.",
      ],
      theory: [
        "**Equivalent to Coulomb's law.** For a point charge, Gauss's law gives Coulomb's inverse-square law, and the reverse holds too, so the law encodes that the field falls as $\\frac1{r^2}$ in three dimensions.",
        "**Differential form.** One of Maxwell's equations is $\\nabla\\cdot\\mathbf E=\\frac\\rho{\\varepsilon_0}$: electric charge is the source of the electric field.",
        "**Shell theorem.** The field inside a uniformly charged thin spherical shell is zero, and outside it is that of a point charge, which is why Newton's gravity law also treats spheres as points.",
        "**Limits of usefulness.** Gauss's law always holds, but it determines $E$ easily only for highly symmetric distributions: spheres, infinite cylinders and infinite planes.",
      ],
      proofs: [
        "**Point charge.** Take a sphere of radius $r$ centered on the charge $Q$. By symmetry $E$ is radial and constant on the surface, so $\\oint\\mathbf E\\cdot d\\mathbf A=E\\cdot4\\pi r^2=\\frac Q{\\varepsilon_0}$, giving $E=\\frac Q{4\\pi\\varepsilon_0r^2}$ (Coulomb's law).",
        "**Infinite line charge.** Use a coaxial cylinder of radius $r$ and length $\\ell$. The flux passes only through the curved side (area $2\\pi r\\ell$), since the field is radial. So $E\\cdot2\\pi r\\ell=\\frac{\\lambda\\ell}{\\varepsilon_0}$ and $E=\\frac\\lambda{2\\pi\\varepsilon_0r}$.",
        "**Inside a uniformly charged solid sphere.** With charge density $\\rho=\\frac{Q}{\\frac43\\pi R^3}$ and a Gaussian sphere of radius $r<R$, the enclosed charge is $\\rho\\cdot\\frac43\\pi r^3=Q\\frac{r^3}{R^3}$. Then $E\\cdot4\\pi r^2=\\frac{Qr^3}{\\varepsilon_0R^3}$, so $E=\\frac{Qr}{4\\pi\\varepsilon_0R^3}$.",
        "**Field at a conductor's surface.** Use a small pillbox crossing the surface. The field inside is zero, so only the outer cap contributes flux $EA=\\frac{\\sigma A}{\\varepsilon_0}$, so $E=\\frac\\sigma{\\varepsilon_0}$, perpendicular to the surface.",
        "**Flux through a cube face.** A charge $Q$ at the center of a cube produces total flux $\\frac Q{\\varepsilon_0}$ through the cube. By symmetry the six faces share it equally, so each face has flux $\\frac Q{6\\varepsilon_0}$.",
        "**No field inside a conductor's cavity.** Take a Gaussian surface in the conducting material around a cavity with no charge inside. The field in the conductor is zero, so the flux is zero, so the enclosed charge is zero: no net charge on the cavity wall.",
      ],
      example: [
        "A sphere of radius $0.1\\ \\text{m}$ with $Q=5\\ \\text{nC}$: at $r=0.3\\ \\text{m}$, $E=\\frac{9\\times10^9\\cdot5\\times10^{-9}}{0.09}=500\\ \\text{N/C}$.",
        "A long wire with $\\lambda=2\\times10^{-9}\\ \\text{C/m}$: at $r=0.1\\ \\text{m}$, $E=\\frac{\\lambda}{2\\pi\\varepsilon_0r}=\\frac{2\\times10^{-9}}{2\\pi(8.85\\times10^{-12})(0.1)}\\approx360\\ \\text{N/C}$.",
        "A charged metal ball has no electric field inside it, so a sensitive instrument in a metal-walled room (a Faraday cage) is shielded from external fields.",
      ],
      mistakes: [
        "Thinking the Gaussian surface must be a real physical object. It is an imaginary closed surface chosen for convenience.",
        "Using Gauss's law with a surface where $E$ is not constant or perpendicular, so the integral cannot be simplified.",
        "Believing charges outside the surface do not affect $E$ at points on it. They affect $E$, but their net flux through the closed surface is zero.",
      ],
      formulas: [
        "$\\oint\\mathbf E\\cdot d\\mathbf A=\\frac{Q_{\\text{enc}}}{\\varepsilon_0}$",
        "sphere (outside): $E=\\frac{Q}{4\\pi\\varepsilon_0r^2}$; inside solid: $E=\\frac{Qr}{4\\pi\\varepsilon_0R^3}$",
        "line charge: $E=\\frac\\lambda{2\\pi\\varepsilon_0r}$",
        "conductor surface: $E=\\frac\\sigma{\\varepsilon_0}$",
        "$\\nabla\\cdot\\mathbf E=\\frac\\rho{\\varepsilon_0}$",
      ],
      deep: {
        intro: [
          "**Flux as counting field lines.** More enclosed charge means more field lines leaving the surface, and flux is proportional to the number of lines crossing.",
          "**Why it is powerful.** The same law covers any shape: you only choose a surface that matches the symmetry of the charges.",
          "**A bridge to Maxwell.** Gauss's law is one of the four Maxwell equations, valid even when charges move.",
        ],
        key: [
          "**Choosing the surface:** a sphere for spherical symmetry, a coaxial cylinder for line and cylinder symmetry, and a pillbox for a plane.",
          "**Superposition:** for combinations of simple distributions, find each field separately and add the vectors.",
          "**Charge density notation:** $\\lambda$ (per length), $\\sigma$ (per area), $\\rho$ (per volume).",
        ],
        example: [
          "**Hollow shell.** A thin shell of charge $Q$ and radius $R$ has $E=0$ for $r<R$ and $E=\\frac Q{4\\pi\\varepsilon_0r^2}$ for $r>R$.",
          "**Two plates.** Parallel plates with $\\pm\\sigma$ have $E=\\frac\\sigma{\\varepsilon_0}$ between them and zero outside (superposition of two planes).",
          "**Cylinder.** A long solid cylinder with uniform density has $E$ growing linearly inside and falling as $\\frac1r$ outside.",
        ],
        mistakes: [
          "Forgetting that a solid insulating sphere (uniform) has a field inside, while a conductor does not.",
          "Using the wrong enclosed charge for a Gaussian surface inside a charge distribution.",
          "Mixing up $\\lambda$, $\\sigma$ and $\\rho$.",
        ],
        formulas: [
          "shell: $E=0$ inside, $\\frac Q{4\\pi\\varepsilon_0r^2}$ outside",
          "parallel plates: $E=\\frac\\sigma{\\varepsilon_0}$ between",
          "$\\lambda$ per length, $\\sigma$ per area, $\\rho$ per volume",
        ],
      },
      quiz: [
        mc("Basics", "Gauss's law relates the flux through a closed surface to", "the enclosed charge", ["the total charge in the universe", "the surface area", "the potential"], "$\\Phi=Q_{\\text{enc}}/\\varepsilon_0$."),
        mc("Basics", "A Gaussian surface is", "an imaginary closed surface chosen for convenience", ["a metal sphere", "the surface of a conductor only", "a field line"], "Pick it to match the symmetry."),
        mc("Key ideas", "Outside a charged sphere the field is", "that of a point charge at the center", ["zero", "constant", "proportional to $r$"], "$E=\\frac{Q}{4\\pi\\varepsilon_0r^2}$."),
        mc("Key ideas", "The field inside a conductor in equilibrium is", "zero", ["uniform and nonzero", "equal to $\\sigma/\\varepsilon_0$", "infinite"], "Charges rearrange to cancel it."),
        mc("Worked examples", "An infinite line charge $\\lambda$ gives a field that falls as", "$\\frac1r$", ["$\\frac1{r^2}$", "$r$", "it is constant"], "$E=\\frac\\lambda{2\\pi\\varepsilon_0r}$."),
        mc("Worked examples", "Inside a uniformly charged solid sphere, $E$ is proportional to", "$r$", ["$\\frac1{r^2}$", "$\\frac1r$", "it is zero"], "Enclosed charge grows as $r^3$."),
        mc("Worked examples", "A charge $Q$ at the center of a cube gives each face flux", "$\\frac Q{6\\varepsilon_0}$", ["$\\frac Q{\\varepsilon_0}$", "$\\frac{Q}{3\\varepsilon_0}$", "$0$"], "Total $\\frac Q{\\varepsilon_0}$ shared by six faces.", true),
        mc("Theory and proofs", "For a point charge, Gauss's law gives", "Coulomb's law", ["Ohm's law", "Faraday's law", "Newton's law"], "$E\\cdot4\\pi r^2=\\frac Q{\\varepsilon_0}$."),
        mc("Theory and proofs", "Charge outside a closed surface contributes", "zero net flux", ["flux $Q/\\varepsilon_0$", "negative flux only", "infinite flux"], "Lines enter and leave."),
        mc("Theory and proofs", "The field just outside a conductor's surface is", "$\\sigma/\\varepsilon_0$", ["$\\sigma/2\\varepsilon_0$", "$0$", "$2\\sigma/\\varepsilon_0$"], "A pillbox: only the outer cap gives flux.", true),
        mc("Common mistakes", "Gauss's law is easy to use for $E$ only when", "the charge distribution has high symmetry", ["the charge is positive", "the surface is flat", "there is no charge"], "Otherwise $E$ cannot be pulled out of the integral."),
        mc("Common mistakes", "A Gaussian surface inside a solid insulating sphere encloses", "only the charge within that radius", ["the whole sphere's charge", "no charge", "the charge outside"], "$Q\\frac{r^3}{R^3}$."),
        mc("Common mistakes", "Is the field of a hollow charged shell zero inside?", "Yes, by Gauss's law", ["No, it is $Q/\\varepsilon_0$", "No, it is uniform", "Only at the center"], "No enclosed charge.", true),
        mc("Quick reference", "In differential form Gauss's law is", "$\\nabla\\cdot\\mathbf E=\\rho/\\varepsilon_0$", ["$\\nabla\\times\\mathbf E=0$", "$\\nabla\\cdot\\mathbf B=0$", "$\\mathbf F=q\\mathbf E$"], "A Maxwell equation."),
        mc("Quick reference", "$\\sigma$ denotes charge per", "unit area", ["unit length", "unit volume", "unit time"], "$\\lambda$ per length, $\\rho$ per volume."),
      ],
    },
    {
      id: "gas-laws",
      subject: "Chemistry",
      stage: "High school",
      title: "The Gas Laws and the Ideal Gas Equation",
      keywords: ["gas laws", "boyle's law", "charles's law", "gay-lussac's law", "ideal gas law", "pv=nrt", "combined gas law", "partial pressure", "dalton's law", "molar volume", "kinetic molecular theory", "absolute zero"],
      intro: [
        "A gas fills its container and its behavior depends on four properties: **pressure** $P$, **volume** $V$, **temperature** $T$ and the amount of gas $n$ (in moles). The **gas laws** describe how they relate.",
        "**Boyle's law:** at constant $T$ and $n$, $PV$ is constant. **Charles's law:** at constant $P$ and $n$, $\\frac VT$ is constant. **Gay-Lussac's law:** at constant $V$ and $n$, $\\frac PT$ is constant. Temperatures must be in **kelvin**.",
        "Combined into the **ideal gas law**, they give $PV=nRT$, with $R=0.08206\\ \\text{L atm/(mol K)}=8.314\\ \\text{J/(mol K)}$.",
      ],
      key: [
        "**Combined law:** $\\dfrac{P_1V_1}{T_1}=\\dfrac{P_2V_2}{T_2}$ for a fixed amount of gas.",
        "**Kelvin scale:** $T(\\text{K})=T(^\\circ\\text{C})+273.15$. Absolute zero is $0\\ \\text{K}=-273.15^\\circ\\text{C}$.",
        "**Molar volume:** at STP ($0^\\circ\\text{C}$, $1\\ \\text{atm}$) one mole of ideal gas occupies about $22.4\\ \\text{L}$.",
        "**Dalton's law of partial pressures:** the total pressure is the sum of each gas's partial pressure, $P_{\\text{total}}=P_1+P_2+\\cdots$, and $P_i=x_iP_{\\text{total}}$ with $x_i$ the mole fraction.",
        "**Molar mass from density:** $M=\\dfrac{\\rho RT}{P}$.",
      ],
      theory: [
        "**Kinetic molecular theory.** A gas is made of tiny, rapidly moving particles with negligible volume and no attractions. Pressure comes from collisions with the walls, and temperature is proportional to the average kinetic energy: $\\overline{KE}=\\frac32k_BT$.",
        "**Why kelvin.** Volume and pressure are proportional to the absolute temperature. Extrapolating $V$ against $T$ to zero volume gives $-273.15^\\circ\\text{C}$.",
        "**Avogadro's law.** Equal volumes of gases at the same $T$ and $P$ contain the same number of molecules, so $V\\propto n$.",
        "**Real gases.** At high pressure or low temperature, gases deviate from ideal behavior because particles have volume and attract each other (the van der Waals equation corrects for this).",
      ],
      proofs: [
        "**Building the ideal gas law.** Boyle: $V\\propto\\frac1P$. Charles: $V\\propto T$. Avogadro: $V\\propto n$. Combining, $V\\propto\\frac{nT}P$, so $PV=nRT$ with $R$ a constant. Measuring one mole at STP gives $R=\\frac{(1\\ \\text{atm})(22.414\\ \\text{L})}{(1\\ \\text{mol})(273.15\\ \\text{K})}=0.08206\\ \\text{L atm/(mol K)}$.",
        "**Boyle's law example.** $3.0\\ \\text{L}$ of gas at $1.0\\ \\text{atm}$ is compressed to $1.0\\ \\text{L}$ at constant temperature: $P_2=\\frac{P_1V_1}{V_2}=\\frac{1.0\\times3.0}{1.0}=3.0\\ \\text{atm}$.",
        "**Charles's law example.** $2.0\\ \\text{L}$ of gas at $273\\ \\text{K}$ is heated at constant pressure to $546\\ \\text{K}$: $V_2=2.0\\cdot\\frac{546}{273}=4.0\\ \\text{L}$. Doubling the Kelvin temperature doubles the volume (but doubling the Celsius temperature would not).",
        "**Using $PV=nRT$.** $2.0\\ \\text{mol}$ of gas at $300\\ \\text{K}$ in $10\\ \\text{L}$ has $P=\\frac{nRT}V=\\frac{2.0\\times0.08206\\times300}{10}\\approx4.9\\ \\text{atm}$.",
        "**Dalton's law.** A mixture of $0.50\\ \\text{atm}$ nitrogen and $0.30\\ \\text{atm}$ oxygen has total pressure $0.80\\ \\text{atm}$, and the mole fraction of nitrogen is $\\frac{0.50}{0.80}=0.625$.",
        "**Molar mass from density.** A gas has density $1.43\\ \\text{g/L}$ at STP, so one mole ($22.4\\ \\text{L}$) has mass $1.43\\times22.4\\approx32\\ \\text{g}$, which matches O$_2$.",
      ],
      example: [
        "A sealed tire at $20^\\circ\\text{C}$ ($293\\ \\text{K}$) and $2.0\\ \\text{atm}$ is warmed to $50^\\circ\\text{C}$ ($323\\ \\text{K}$): $P_2=2.0\\cdot\\frac{323}{293}\\approx2.2\\ \\text{atm}$ (Gay-Lussac).",
        "A helium balloon of $5.0\\ \\text{L}$ at sea level rises to where the pressure is half as large, keeping the same temperature, and expands to $10\\ \\text{L}$.",
        "A scuba diver at $30\\ \\text{m}$ (about $4\\ \\text{atm}$ total) breathes air with $0.21$ oxygen: the oxygen partial pressure is $0.21\\times4=0.84\\ \\text{atm}$, four times that at the surface.",
      ],
      mistakes: [
        "Using Celsius temperatures in gas law calculations. Always convert to kelvin.",
        "Mixing units of $R$ and $P$ or $V$: with $R=0.08206$, use atm and liters.",
        "Forgetting that the combined law needs a fixed amount of gas (a sealed container, no leaks).",
      ],
      formulas: [
        "$PV=nRT$; $R=0.08206\\ \\text{L atm/(mol K)}$",
        "$\\frac{P_1V_1}{T_1}=\\frac{P_2V_2}{T_2}$",
        "$T(\\text{K})=T(^\\circ\\text{C})+273.15$",
        "$P_{\\text{total}}=\\sum P_i$; $P_i=x_iP_{\\text{total}}$",
        "$M=\\frac{\\rho RT}P$",
      ],
      deep: {
        intro: [
          "**A history of experiments.** Boyle ($1662$), Charles ($1787$) and Gay-Lussac ($1802$) each fixed two variables and varied the other two, long before atoms were accepted.",
          "**Ideal means simple.** The ideal gas is an approximation that works well for most gases near room temperature and normal pressures.",
          "**Absolute zero.** The temperature at which an ideal gas would have zero volume is not reachable, but gases liquefy before they get there.",
        ],
        key: [
          "**Root-mean-square speed:** $v_{\\text{rms}}=\\sqrt{\\frac{3RT}M}$, so lighter molecules move faster at the same temperature.",
          "**Graham's law of effusion:** rates are inversely proportional to the square root of molar mass.",
          "**Gas stoichiometry:** use $PV=nRT$ to convert between volumes of gases and moles in a reaction.",
        ],
        example: [
          "**Speed.** Oxygen at $300\\ \\text{K}$: $v_{\\text{rms}}=\\sqrt{\\frac{3\\cdot8.314\\cdot300}{0.032}}\\approx484\\ \\text{m/s}$.",
          "**Effusion.** Hydrogen ($2$) effuses $\\sqrt{\\frac{32}2}=4$ times faster than oxygen ($32$).",
          "**Stoichiometry.** Burning $1.0\\ \\text{mol}$ of methane at STP produces $1.0\\ \\text{mol}$ of CO$_2$, which occupies $22.4\\ \\text{L}$.",
        ],
        mistakes: [
          "Using molar mass in grams per mole in $v_{\\text{rms}}$ without converting to kilograms per mole.",
          "Assuming the ideal law works near condensation (very low temperature or very high pressure).",
          "Thinking that gas molecules all move at the same speed. There is a distribution, and temperature gives the average.",
        ],
        formulas: [
          "$v_{\\text{rms}}=\\sqrt{3RT/M}$",
          "Graham: rate $\\propto\\frac1{\\sqrt M}$",
          "STP molar volume $22.4\\ \\text{L}$",
        ],
      },
      quiz: [
        mc("Basics", "Boyle's law says that at constant temperature $PV$ is", "constant", ["proportional to $T$", "zero", "proportional to $n^2$"], "Doubling the pressure halves the volume."),
        mc("Basics", "Gas law temperatures must be in", "kelvin", ["Celsius", "Fahrenheit", "any unit"], "Absolute temperature is required."),
        mc("Key ideas", "The ideal gas law is", "$PV=nRT$", ["$PV=nT$", "$P=nRTV$", "$PT=nRV$"], "$R=0.08206$ with atm and L."),
        mc("Key ideas", "At STP one mole of ideal gas occupies about", "$22.4\\ \\text{L}$", ["$1\\ \\text{L}$", "$100\\ \\text{L}$", "$0.0224\\ \\text{L}$"], "At $0^\\circ\\text{C}$ and $1\\ \\text{atm}$."),
        mc("Worked examples", "$2.0\\ \\text{L}$ at $273\\ \\text{K}$ heated to $546\\ \\text{K}$ at constant pressure becomes", "$4.0\\ \\text{L}$", ["$8.0\\ \\text{L}$", "$2.0\\ \\text{L}$", "$1.0\\ \\text{L}$"], "Charles's law."),
        mc("Worked examples", "$2.0\\ \\text{mol}$ in $10\\ \\text{L}$ at $300\\ \\text{K}$ has pressure about", "$4.9\\ \\text{atm}$", ["$0.49\\ \\text{atm}$", "$49\\ \\text{atm}$", "$2.0\\ \\text{atm}$"], "$\\frac{2.0\\cdot0.08206\\cdot300}{10}$."),
        mc("Worked examples", "If $3.0\\ \\text{L}$ at $1.0\\ \\text{atm}$ is compressed to $1.0\\ \\text{L}$ (constant $T$), the pressure is", "$3.0\\ \\text{atm}$", ["$0.33\\ \\text{atm}$", "$1.0\\ \\text{atm}$", "$9.0\\ \\text{atm}$"], "Boyle's law.", true),
        mc("Theory and proofs", "Combining Boyle, Charles and Avogadro gives", "$V\\propto\\frac{nT}P$", ["$V\\propto nTP$", "$V\\propto\\frac P{nT}$", "$V\\propto n+T$"], "So $PV=nRT$."),
        mc("Theory and proofs", "Dalton's law says the total pressure of a mixture equals", "the sum of the partial pressures", ["the largest partial pressure", "the product of the partial pressures", "the average pressure"], "Each gas acts independently."),
        mc("Theory and proofs", "Real gases deviate from ideal behavior at", "high pressure or low temperature", ["low pressure only", "high temperature only", "never"], "Particle volume and attractions matter.", true),
        mc("Common mistakes", "A gas law calculation with $T=20^\\circ\\text{C}$ should use", "$293\\ \\text{K}$", ["$20\\ \\text{K}$", "$-253\\ \\text{K}$", "$68\\ \\text{K}$"], "Add $273$."),
        mc("Common mistakes", "With $R=0.08206$, the pressure and volume must be in", "atm and liters", ["Pa and liters", "atm and mL", "mmHg and m$^3$"], "The units of $R$ must match."),
        mc("Common mistakes", "Doubling the Celsius temperature of a gas", "does not double its volume", ["doubles its volume", "halves its volume", "has no effect"], "Only the Kelvin temperature is proportional.", true),
        mc("Quick reference", "The combined gas law is", "$\\frac{P_1V_1}{T_1}=\\frac{P_2V_2}{T_2}$", ["$P_1V_1=P_2V_2T$", "$\\frac{P_1T_1}{V_1}=\\frac{P_2T_2}{V_2}$", "$P_1T_1=P_2V_2$"], "For a fixed amount of gas."),
        mc("Quick reference", "Lighter gas molecules at the same temperature move", "faster on average", ["slower on average", "at the same speed", "not at all"], "$v_{\\text{rms}}\\propto\\frac1{\\sqrt M}$."),
      ],
    },
    {
      id: "stereochemistry",
      subject: "Chemistry",
      stage: "Undergraduate",
      title: "Stereochemistry and Chirality",
      keywords: ["stereochemistry", "chirality", "chiral center", "stereocenter", "enantiomers", "diastereomers", "meso compound", "r s configuration", "cahn-ingold-prelog", "optical activity", "racemic mixture", "specific rotation", "optical isomers"],
      intro: [
        "**Stereoisomers** have the same connections between atoms but different arrangements in space. The most important kind involves **chirality**: a molecule that cannot be superimposed on its mirror image, like a left and right hand.",
        "A carbon bonded to **four different groups** is a **stereocenter** (chiral center). The two mirror-image forms are **enantiomers**. They have identical physical properties except that they rotate plane-polarized light in opposite directions.",
        "Stereoisomers that are **not** mirror images are **diastereomers**. A **meso compound** has stereocenters but is achiral because of an internal mirror plane.",
      ],
      key: [
        "**R/S configuration (CIP rules):** rank the four groups by atomic number (highest priority $=1$), view the molecule with the lowest-priority group pointing away, and trace $1\\to2\\to3$: clockwise is **R**, counterclockwise is **S**.",
        "**Number of stereoisomers:** at most $2^n$ for $n$ stereocenters, fewer if there are meso forms.",
        "**Optical activity:** enantiomers rotate light equal amounts in opposite directions: dextrorotatory $(+)$ clockwise, levorotatory $(-)$ counterclockwise. The sign is measured, not predicted from R/S.",
        "**Racemic mixture:** equal amounts of both enantiomers, which has zero net rotation.",
        "**Specific rotation:** $[\\alpha]=\\dfrac{\\alpha_{\\text{obs}}}{\\ell\\cdot c}$, with path length $\\ell$ in dm and concentration $c$ in g/mL.",
      ],
      theory: [
        "**Biological importance.** Enzymes and receptors are chiral, so enantiomers can have very different effects. Almost all natural amino acids are L and sugars are D. For example, (R)-limonene smells of oranges and (S)-limonene of pine or lemon.",
        "**Enantiomeric excess.** $\\text{ee}=\\left|\\frac{R-S}{R+S}\\right|\\times100\\%$ measures how much one enantiomer exceeds the other, and the observed rotation of a mixture is ee times the pure rotation.",
        "**Chemical behavior.** Enantiomers react identically with achiral reagents and at the same rate, but differently with other chiral molecules.",
        "**Synthesis.** Reactions making a stereocenter from achiral starting materials give racemic mixtures unless a chiral catalyst or reagent is used (asymmetric synthesis).",
      ],
      proofs: [
        "**2-Butanol is chiral but 2-propanol is not.** In 2-butanol, $\\text{CH}_3\\text{CH}(\\text{OH})\\text{CH}_2\\text{CH}_3$, carbon $2$ has four different groups: H, OH, CH$_3$ and C$_2$H$_5$. In 2-propanol the central carbon has two identical CH$_3$ groups, so it is not a stereocenter.",
        "**Assigning R/S.** In CHFClBr the priorities are Br $>$ Cl $>$ F $>$ H (by atomic number). Orient H away from the viewer. If Br$\\to$Cl$\\to$F runs clockwise the center is R, and counterclockwise is S. The two enantiomers are (R) and (S)-CHFClBr.",
        "**2,3-Dibromobutane has only three stereoisomers.** There are two stereocenters, so up to $2^2=4$. The combinations are (2R,3R) and (2S,3S), which are mirror images (enantiomers), and (2R,3S) and (2S,3R). The last two are the same molecule, because it has an internal mirror plane. It is the achiral meso form. So there are $3$ stereoisomers.",
        "**Specific rotation.** A $0.20\\ \\text{g/mL}$ solution in a $1.0\\ \\text{dm}$ tube that rotates light by $-2.4^\\circ$ has $[\\alpha]=\\frac{-2.4}{1.0\\times0.20}=-12^\\circ$.",
        "**Enantiomeric excess and rotation.** A mixture of $75\\%$ of this $(-)$ enantiomer and $25\\%$ of its mirror image has $\\text{ee}=50\\%$, so its specific rotation is $-12^\\circ\\times0.50=-6^\\circ$.",
        "**Racemic mixture.** Equal amounts of the two enantiomers rotate light equally and oppositely, so the net rotation is $0$: $\\text{ee}=0$.",
      ],
      example: [
        "Lactic acid, $\\text{CH}_3\\text{CH}(\\text{OH})\\text{COOH}$, has one stereocenter and two enantiomers. Muscle produces the L-form.",
        "Tartaric acid has two stereocenters and three stereoisomers: (R,R), (S,S) and the achiral meso form.",
        "Glucose has four stereocenters in its open chain, so there are $2^4=16$ possible stereoisomers of the aldohexose formula, of which D-glucose is the common one.",
      ],
      mistakes: [
        "Assuming that R always means dextrorotatory $(+)$. The sign of rotation must be measured.",
        "Counting $2^n$ stereoisomers for compounds with meso forms, which have fewer.",
        "Calling any carbon with a double bond or two identical groups a stereocenter.",
      ],
      formulas: [
        "stereocenter: carbon with four different groups",
        "CIP: priority by atomic number; clockwise $=R$, counterclockwise $=S$",
        "at most $2^n$ stereoisomers",
        "$[\\alpha]=\\frac{\\alpha_{\\text{obs}}}{\\ell c}$",
        "$\\text{ee}=\\left|\\frac{R-S}{R+S}\\right|\\times100\\%$",
      ],
      deep: {
        intro: [
          "**Handedness in molecules.** Louis Pasteur separated crystals of the two forms of tartaric acid by hand in $1848$, discovering molecular chirality.",
          "**Chirality is a property of the whole molecule.** A molecule with stereocenters can still be achiral (meso), and a molecule with no stereocenter can be chiral (some allenes and biaryls).",
          "**Dynamic forms.** Some molecules interconvert between enantiomers quickly, so they cannot be separated.",
        ],
        key: [
          "**Fischer projections** draw stereocenters as crossings, with horizontal bonds toward the viewer and vertical bonds away.",
          "**Diastereomers have different physical properties** (melting point, solubility), which makes them separable by ordinary means, unlike enantiomers.",
          "**Resolution:** a racemic mixture can be separated by reacting it with a pure chiral agent to make diastereomers.",
        ],
        example: [
          "**Tie-breaking.** If two groups have the same first atom, compare the atoms they are attached to: $-\\text{CH}_2\\text{OH}$ outranks $-\\text{CH}_3$ because O beats H.",
          "**Resolution.** A racemic acid reacts with a pure chiral base to give two diastereomeric salts that crystallize separately.",
          "**Drug example.** Many drugs are sold as a single enantiomer, such as esomeprazole, the (S)-enantiomer of omeprazole.",
        ],
        mistakes: [
          "Ranking groups by size instead of atomic number.",
          "Reading the direction of the $1\\to2\\to3$ path with the lowest-priority group toward the viewer, which reverses R and S.",
          "Expecting enantiomers to differ in boiling point or solubility in an achiral solvent.",
        ],
        formulas: [
          "enantiomers: same properties except rotation sign",
          "diastereomers: different physical properties",
          "resolution via diastereomeric salts",
        ],
      },
      quiz: [
        mc("Basics", "A stereocenter is a carbon bonded to", "four different groups", ["two identical groups", "a double bond", "three groups"], "That makes the molecule chiral at that carbon."),
        mc("Basics", "Enantiomers are", "non-superimposable mirror images", ["identical molecules", "constitutional isomers", "molecules with different formulas"], "Like left and right hands."),
        mc("Key ideas", "In the CIP system, priority is based on", "atomic number", ["size of the group", "bond length", "melting point"], "Higher atomic number ranks higher."),
        mc("Key ideas", "A racemic mixture has net rotation", "zero", ["maximum positive", "maximum negative", "undefined"], "Equal and opposite contributions."),
        mc("Worked examples", "Is 2-propanol chiral?", "No, the central carbon has two identical methyl groups", ["Yes, it has four different groups", "Yes, because of the OH", "Only in solution"], "Not a stereocenter."),
        mc("Worked examples", "2,3-Dibromobutane has how many stereoisomers?", "$3$", ["$4$", "$2$", "$1$"], "Two enantiomers plus one meso form."),
        mc("Worked examples", "A $0.20\\ \\text{g/mL}$ solution in $1\\ \\text{dm}$ rotating $-2.4^\\circ$ has $[\\alpha]=$", "$-12^\\circ$", ["$-0.48^\\circ$", "$-24^\\circ$", "$+12^\\circ$"], "$\\frac{-2.4}{1\\cdot0.20}$.", true),
        mc("Theory and proofs", "The observed rotation of a mixture equals", "the ee times the pure enantiomer's rotation", ["the sum of absolute rotations", "zero always", "twice the rotation"], "A $75/25$ mixture has $50\\%$ ee."),
        mc("Theory and proofs", "A meso compound is achiral because", "it has an internal mirror plane", ["it has no stereocenters", "it is symmetric in size", "it is racemic"], "The stereocenters' effects cancel."),
        mc("Theory and proofs", "Enantiomers react at different rates with", "other chiral reagents", ["any reagent", "no reagent", "only water"], "Achiral reagents treat them the same.", true),
        mc("Common mistakes", "Does R mean dextrorotatory?", "No, the sign of rotation is measured", ["Yes always", "Yes for amino acids only", "No, R means levorotatory"], "R/S and $(+)/(-)$ are independent."),
        mc("Common mistakes", "A compound with $n$ stereocenters has", "at most $2^n$ stereoisomers", ["exactly $2^n$", "exactly $n^2$", "at least $2^n$"], "Meso forms reduce the count."),
        mc("Common mistakes", "Enantiomers in an achiral solvent have different", "optical rotation only (not boiling points)", ["boiling points", "melting points", "densities"], "Other physical properties match.", true),
        mc("Quick reference", "Specific rotation is", "$\\frac{\\alpha_{\\text{obs}}}{\\ell c}$", ["$\\alpha_{\\text{obs}}\\ell c$", "$\\frac{\\ell c}{\\alpha_{\\text{obs}}}$", "$\\alpha_{\\text{obs}}+c$"], "Rotation per dm per g/mL."),
        mc("Quick reference", "Diastereomers differ from enantiomers in that they", "are not mirror images and have different physical properties", ["are mirror images", "have identical properties", "have different formulas"], "They can be separated by ordinary methods."),
      ],
    },
    {
      id: "gene-regulation",
      subject: "Biology",
      stage: "Undergraduate",
      title: "Gene Regulation: Operons and Transcription Factors",
      keywords: ["gene regulation", "lac operon", "trp operon", "operon", "repressor", "promoter", "operator", "transcription factors", "enhancer", "catabolite repression", "cap camp", "gene expression control", "regulatory proteins"],
      intro: [
        "Every cell in an organism carries the same DNA, yet cells differ and respond to their environment. **Gene regulation** controls **when and how much** each gene is expressed, mostly by controlling **transcription**.",
        "In bacteria, genes for one pathway are often grouped into an **operon**: a single **promoter** (where RNA polymerase binds), an **operator** (where a regulatory protein binds), and several structural genes transcribed together.",
        "A **repressor** protein blocks transcription by binding the operator, and an **activator** helps RNA polymerase. Small molecules called **inducers** or **corepressors** switch these proteins on or off.",
      ],
      key: [
        "**The lac operon** makes enzymes that digest lactose: *lacZ* (β-galactosidase), *lacY* (permease) and *lacA*. Without lactose, the LacI repressor binds the operator and blocks transcription. With lactose, an isomer called allolactose binds the repressor, which releases the operator, and the genes are transcribed (an **inducible** operon).",
        "**Glucose control (catabolite repression):** the operon is fully active only when lactose is present **and** glucose is low. Low glucose raises cAMP, and the **CAP-cAMP** complex activates transcription.",
        "**The trp operon** is **repressible**: when tryptophan is abundant it acts as a corepressor, activating the repressor so that the cell stops making it.",
        "**Eukaryotes** use many **transcription factors** that bind **enhancers** and promoters, and chromatin structure (DNA wrapped on histones) controls access.",
        "**Other levels:** regulation also happens at RNA processing, mRNA stability, translation and protein modification.",
      ],
      theory: [
        "**Cis and trans effects.** A mutation in the operator affects only the genes on the same DNA molecule (cis-acting). A mutation in the repressor gene produces a diffusible protein that acts on all copies (trans-acting).",
        "**Logic of the lac operon.** It works like an AND gate: expression is high only if lactose is present and glucose is absent.",
        "**Combinatorial control.** In eukaryotes, a gene's expression is set by combinations of transcription factors, so a few dozen factors can specify hundreds of cell types.",
        "**Chromatin and epigenetics.** Histone modifications and DNA methylation make genes more or less accessible and can be inherited through cell divisions.",
      ],
      proofs: [
        "**Logic table of the lac operon.** Lactose absent, glucose present: repressor on, CAP not active, so off. Lactose present, glucose present: repressor off but little CAP activation, so low expression. Lactose absent, glucose absent: CAP active, but repressor blocks, so off. Lactose present, glucose absent: repressor off and CAP active, so **high** expression.",
        "**Why bacteria use glucose first.** Glucose is the better fuel, so when it is available the cell does not waste resources making lactose enzymes. When glucose runs out, cAMP rises, and the cell switches to lactose, giving a two-phase growth curve (diauxie).",
        "**Mutant analysis: repressor.** A *lacI⁻* mutant cannot make a working repressor, so the operon is always on (**constitutive**), even with no lactose.",
        "**Mutant analysis: operator.** A *lacO^c* mutant has an operator the repressor cannot bind. In a partial diploid (a cell with a second copy of the operon on a plasmid), *lacO^c* is **cis-dominant**: only the genes next to it are constitutive, while the genes on the other copy with normal operator remain regulated.",
        "**The repressor mutation is recessive.** A cell with the *lacI⁻* chromosome and a plasmid carrying *lacI⁺* makes functional repressor, which is diffusible (trans-acting) and also binds the operator on the mutant copy. Regulation is restored, so *lacI⁻* is recessive.",
        "**Why the trp operon saves energy.** Making tryptophan costs ATP and amino acids. When tryptophan is plentiful it binds the repressor, which then binds the operator, shutting off the pathway. When tryptophan is scarce the repressor stays inactive and the genes turn on.",
      ],
      example: [
        "*E. coli* grown with both glucose and lactose uses the glucose first, then pauses, and then begins to make β-galactosidase and use lactose.",
        "A lacI⁻ mutant bacterium makes β-galactosidase constantly, whether or not lactose is present.",
        "In a human liver cell, a hormone-bound receptor acts as a transcription factor that binds enhancers and turns on genes for glucose production.",
      ],
      mistakes: [
        "Saying lactose directly binds the repressor. The inducer is allolactose, a lactose isomer formed by β-galactosidase.",
        "Confusing inducible operons (normally off, turned on by the substrate) with repressible ones (normally on, turned off by the product).",
        "Assuming gene regulation in eukaryotes works the same as in bacteria. It involves chromatin, enhancers and many more factors.",
      ],
      formulas: [
        "operon $=$ promoter $+$ operator $+$ structural genes",
        "lac: ON only if lactose present AND glucose absent",
        "inducible (lac) vs repressible (trp)",
        "repressor mutants: constitutive and recessive",
        "operator mutants: constitutive and cis-dominant",
      ],
      deep: {
        intro: [
          "**Jacob and Monod.** François Jacob and Jacques Monod proposed the operon model in $1961$ and received the Nobel Prize in $1965$.",
          "**Economy of the cell.** Making proteins is costly, so cells make them only when needed. Regulation saves energy and materials.",
          "**Same DNA, many cells.** In multicellular organisms, regulation is also what makes a neuron different from a muscle cell.",
        ],
        key: [
          "**Positive and negative control:** repressors give negative control (they turn genes off), activators give positive control (they turn genes on).",
          "**Enhancers** can be thousands of base pairs from a gene and act by looping the DNA to contact the promoter.",
          "**Gene silencing:** small RNAs (like microRNAs) can reduce expression by binding mRNAs.",
        ],
        example: [
          "**Positive control.** CAP-cAMP bends the DNA near the lac promoter and helps RNA polymerase bind it.",
          "**Looping.** A distant enhancer bound by activators loops to touch the promoter and boosts transcription.",
          "**Silencing.** A microRNA binds its target mRNA and blocks translation or triggers its breakdown.",
        ],
        mistakes: [
          "Thinking all regulation happens at the DNA level. Much of it is post-transcriptional.",
          "Treating an operon like a single gene. It contains several genes made into one mRNA.",
          "Forgetting that the promoter and the operator are different sites.",
        ],
        formulas: [
          "repressor: negative control; activator: positive control",
          "enhancers act at a distance by DNA looping",
          "microRNAs reduce expression post-transcriptionally",
        ],
      },
      quiz: [
        mc("Basics", "An operon is a group of genes controlled by", "a single promoter and operator", ["many separate promoters", "the ribosome", "the cell wall"], "They are transcribed together."),
        mc("Basics", "A repressor protein works by", "binding the operator to block transcription", ["destroying mRNA", "copying DNA", "binding ribosomes"], "RNA polymerase cannot proceed."),
        mc("Key ideas", "The lac operon is fully active when", "lactose is present and glucose is absent", ["glucose is present and lactose is absent", "both are absent", "both are present"], "AND logic."),
        mc("Key ideas", "The trp operon is switched off when", "tryptophan is abundant", ["tryptophan is scarce", "lactose is present", "glucose is low"], "Tryptophan acts as a corepressor."),
        mc("Worked examples", "A lacI⁻ mutant makes β-galactosidase", "all the time, even without lactose", ["only with lactose", "never", "only without glucose"], "No working repressor."),
        mc("Worked examples", "*E. coli* with both glucose and lactose uses", "glucose first", ["lactose first", "both equally", "neither"], "Diauxie."),
        mc("Worked examples", "A lacO^c mutation in a partial diploid is", "cis-dominant", ["trans-dominant", "recessive", "lethal"], "It affects only the genes on the same DNA.", true),
        mc("Theory and proofs", "A diffusible repressor protein is", "trans-acting", ["cis-acting", "an operator", "a promoter"], "It can act on any copy of the operator."),
        mc("Theory and proofs", "Low glucose raises", "cAMP, which activates CAP", ["lactose", "the repressor", "ATP only"], "Catabolite repression is lifted."),
        mc("Theory and proofs", "The mutation lacI⁻ is recessive because", "a lacI⁺ copy supplies working repressor in trans", ["it blocks the operator", "it is on the plasmid only", "it deletes the promoter"], "The diffusible protein restores regulation.", true),
        mc("Common mistakes", "The inducer of the lac operon is", "allolactose", ["glucose", "cAMP", "tryptophan"], "An isomer of lactose."),
        mc("Common mistakes", "An inducible operon is normally", "off and turned on by a substrate", ["on and turned off by a product", "always on", "always off"], "The lac operon is inducible."),
        mc("Common mistakes", "Eukaryotic gene regulation differs from bacterial regulation because it also involves", "chromatin and enhancers", ["operons only", "no proteins", "ribosomes only"], "More layers of control.", true),
        mc("Quick reference", "A promoter is where", "RNA polymerase binds", ["the repressor binds", "ribosomes bind", "lactose binds"], "The operator is where the repressor binds."),
        mc("Quick reference", "An activator gives", "positive control", ["negative control", "no control", "translational control"], "It helps RNA polymerase."),
      ],
    },
    {
      id: "population-genetics",
      subject: "Biology",
      stage: "Undergraduate",
      title: "Population Genetics: Hardy-Weinberg, Drift and Selection",
      keywords: ["population genetics", "hardy-weinberg equilibrium", "allele frequency", "genetic drift", "gene flow", "inbreeding", "selection coefficient", "heterozygosity", "carrier frequency", "chi-square hardy-weinberg", "effective population size"],
      intro: [
        "**Population genetics** studies how the frequencies of alleles change in a population over generations. For a gene with two alleles $A$ and $a$ at frequencies $p$ and $q$, $p+q=1$.",
        "The **Hardy-Weinberg principle** says that if mating is random and there is no selection, mutation, migration or drift, the genotype frequencies are $p^2$ ($AA$), $2pq$ ($Aa$) and $q^2$ ($aa$), and the allele frequencies never change.",
        "Real populations violate these assumptions, and each violation is a force that changes allele frequencies: **selection**, **mutation**, **gene flow**, **genetic drift** and **non-random mating**.",
      ],
      key: [
        "**From phenotype to frequencies:** if a recessive trait has frequency $q^2$, then $q=\\sqrt{q^2}$ and carriers have frequency $2pq$.",
        "**Genetic drift:** random changes in allele frequency from sampling in finite populations. It is stronger in small populations.",
        "**Selection:** alleles that increase survival or reproduction become more common. Selection against a recessive allele is slow once it is rare, because most copies hide in heterozygotes.",
        "**Gene flow** (migration) makes populations more alike, and **mutation** supplies new alleles.",
        "**Inbreeding** (mating of relatives) does not change allele frequencies but increases homozygosity.",
      ],
      theory: [
        "**Equilibrium in one generation.** With random mating, the Hardy-Weinberg genotype proportions are reached after a single generation, whatever the starting genotype frequencies were.",
        "**Drift and heterozygosity.** In a population of effective size $N$, heterozygosity falls by a factor $\\left(1-\\frac1{2N}\\right)$ each generation, so small populations lose variation quickly.",
        "**Testing for equilibrium.** A chi-square test compares observed genotype counts with the Hardy-Weinberg expected counts, with $1$ degree of freedom for two alleles.",
        "**Inbreeding coefficient.** With inbreeding $F$, genotype frequencies are $p^2+Fpq$, $2pq(1-F)$ and $q^2+Fpq$.",
      ],
      proofs: [
        "**One generation of random mating.** Suppose genotype frequencies $D$ ($AA$), $H$ ($Aa$) and $R$ ($aa$). The allele frequency of $A$ is $p=D+\\frac H2$. Random union of gametes gives offspring $AA$ with probability $p^2$, $Aa$ with $2pq$ and $aa$ with $q^2$, whatever $D,H,R$ were. The allele frequency stays $p^2+pq=p(p+q)=p$.",
        "**Carrier frequency.** In a population of European ancestry, about $1$ in $2500$ people has cystic fibrosis (recessive). Then $q^2=\\frac1{2500}$, so $q=0.02$ and $p=0.98$. The carrier frequency is $2pq=2(0.98)(0.02)=0.0392$, about $1$ in $25$.",
        "**A chi-square test.** Observed counts $298\\ AA$, $489\\ Aa$, $213\\ aa$ ($n=1000$). Then $p=\\frac{2(298)+489}{2000}=0.5425$ and $q=0.4575$. Expected: $294.3$, $496.3$, $209.3$. $\\chi^2=\\frac{3.7^2}{294.3}+\\frac{7.3^2}{496.3}+\\frac{3.7^2}{209.3}\\approx0.22$, well below the critical value $3.84$ ($1$ d.f., $5\\%$), so the data are consistent with Hardy-Weinberg.",
        "**Selection against a recessive lethal.** If $aa$ individuals die before reproducing, among survivors the frequency of $a$ is $\\frac{pq}{1-q^2}=\\frac{q(1-q)}{(1-q)(1+q)}$. So the new frequency is $q'=\\frac q{1+q}$.",
        "**How slowly it declines.** From $q'=\\frac q{1+q}$ we get $\\frac1{q'}=\\frac1q+1$, so $\\frac1q$ increases by $1$ each generation. To reduce $q$ from $0.1$ to $0.01$ takes $\\frac1{0.01}-\\frac1{0.1}=90$ generations.",
        "**Drift and heterozygosity.** With a population of $N$ breeding individuals, two gene copies chosen for the next generation are copies of the same parental allele with probability $\\frac1{2N}$, so heterozygosity $H_t=H_0\\left(1-\\frac1{2N}\\right)^t$. For $N=10$ the factor is $0.95$ per generation, so $(0.95)^9\\approx0.63$: about $37\\%$ of the variation is lost in nine generations.",
      ],
      example: [
        "If $9\\%$ of a population shows a recessive trait, then $q=0.3$, $p=0.7$, and $2pq=0.42$, so $42\\%$ are carriers.",
        "A small island population founded by $20$ individuals is likely to differ from the mainland population in allele frequencies because of drift (the founder effect).",
        "The sickle-cell allele stays common in malarial regions because heterozygotes have an advantage ($2pq$ individuals resist malaria), balancing selection against $aa$.",
      ],
      mistakes: [
        "Assuming that dominant alleles are always more common. Dominance describes expression, not frequency.",
        "Applying Hardy-Weinberg calculations to a trait without checking the assumptions, such as random mating.",
        "Thinking selection quickly eliminates a harmful recessive allele. Most copies are hidden in carriers.",
      ],
      formulas: [
        "$p+q=1$; $p^2+2pq+q^2=1$",
        "carrier frequency $2pq$; $q=\\sqrt{q^2}$",
        "recessive lethal selection: $q'=\\frac q{1+q}$",
        "drift: $H_t=H_0\\left(1-\\frac1{2N}\\right)^t$",
        "inbreeding: $2pq(1-F)$ heterozygotes",
      ],
      deep: {
        intro: [
          "**The null model.** Hardy-Weinberg is the baseline against which evolution is detected: a departure from it signals that something is acting on the gene.",
          "**Independent discovery.** G. H. Hardy (a mathematician) and Wilhelm Weinberg (a physician) published the principle separately in $1908$.",
          "**Why it matters.** It lets geneticists estimate carrier frequencies from disease incidence, which is used in genetic counseling.",
        ],
        key: [
          "**Relative fitness and selection coefficient:** if $aa$ has fitness $1-s$ relative to $1$, selection changes $q$ by about $-spq^2$ per generation.",
          "**Effective population size** is the size of an ideal population that would show the same drift, usually smaller than the census size.",
          "**Balancing selection** (heterozygote advantage, frequency dependence) maintains variation.",
        ],
        example: [
          "**Genetic counseling.** If a disease has incidence $1$ in $10{,}000$, then $q=0.01$ and about $2\\%$ of people are carriers.",
          "**Effective size.** A population with $10$ males and $90$ females has $N_e=\\frac{4\\cdot10\\cdot90}{100}=36$, far below $100$.",
          "**Heterozygote advantage.** In sickle-cell regions the equilibrium frequency of the allele depends on the relative fitness of $AA$ and $aa$ compared with $Aa$.",
        ],
        mistakes: [
          "Using the census size instead of the effective size in drift calculations.",
          "Ignoring that carriers are much more common than affected individuals.",
          "Thinking Hardy-Weinberg means that populations never evolve. It describes the case where they do not.",
        ],
        formulas: [
          "$N_e=\\frac{4N_mN_f}{N_m+N_f}$",
          "selection change: $\\Delta q\\approx-spq^2$",
          "incidence $q^2$; carriers $\\approx2q$ for small $q$",
        ],
      },
      quiz: [
        mc("Basics", "In Hardy-Weinberg equilibrium the frequency of heterozygotes is", "$2pq$", ["$p^2$", "$q^2$", "$p+q$"], "$p^2+2pq+q^2=1$."),
        mc("Basics", "The Hardy-Weinberg principle requires", "random mating and no selection, mutation, migration or drift", ["only large populations", "only dominant alleles", "inbreeding"], "A null model of evolution."),
        mc("Key ideas", "If $9\\%$ of people show a recessive trait, $q=$", "$0.3$", ["$0.09$", "$0.9$", "$0.03$"], "$\\sqrt{0.09}$."),
        mc("Key ideas", "Genetic drift is strongest in", "small populations", ["large populations", "infinite populations", "populations with no variation"], "Sampling error is larger."),
        mc("Worked examples", "If $q^2=\\frac1{2500}$, the carrier frequency is about", "$\\frac1{25}$", ["$\\frac1{2500}$", "$\\frac1{50}$", "$\\frac1{250}$"], "$2pq\\approx2(0.02)$."),
        mc("Worked examples", "A $\\chi^2$ of $0.22$ with $1$ degree of freedom is", "below the $5\\%$ critical value $3.84$", ["above $3.84$", "equal to $3.84$", "impossible"], "So the data fit Hardy-Weinberg."),
        mc("Worked examples", "Under selection against a recessive lethal, $q'=$", "$\\frac q{1+q}$", ["$q^2$", "$q(1-q)$", "$\\frac{q}{2}$"], "Survivors' frequency of $a$.", true),
        mc("Theory and proofs", "Hardy-Weinberg proportions are reached after", "one generation of random mating", ["many generations", "never", "ten generations"], "Whatever the starting genotype frequencies."),
        mc("Theory and proofs", "Heterozygosity under drift decays by the factor", "$1-\\frac1{2N}$ per generation", ["$\\frac1N$", "$\\frac N2$", "$2N$"], "Small $N$ means fast loss."),
        mc("Theory and proofs", "$\\frac1q$ increases by $1$ each generation under lethal recessive selection, so reducing $q$ from $0.1$ to $0.01$ takes", "$90$ generations", ["$9$ generations", "$1$ generation", "$900$ generations"], "$100-10=90$.", true),
        mc("Common mistakes", "Dominant alleles are", "not necessarily more common", ["always more common", "always rarer", "always lethal"], "Dominance is about expression."),
        mc("Common mistakes", "Most copies of a rare harmful recessive allele are in", "heterozygous carriers", ["affected individuals", "dead individuals", "the next generation only"], "That is why selection is slow."),
        mc("Common mistakes", "Using the census size in drift formulas is wrong because", "the effective size is usually smaller", ["census sizes are too small", "drift does not exist", "census size is always larger"], "Unequal sex ratios reduce $N_e$.", true),
        mc("Quick reference", "$p^2+2pq+q^2$ equals", "$1$", ["$p+q$", "$2$", "$pq$"], "All genotypes together."),
        mc("Quick reference", "Inbreeding changes", "genotype frequencies, not allele frequencies", ["allele frequencies only", "both equally", "neither"], "It raises homozygosity."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const shmCurves = (() => {
    const c = chart({ x: [0, 6.5], y: [-1.4, 1.5], pad: { l: 40, r: 16, t: 24, b: 40 } });
    return c.wrap(c.axes({ xlabel: "time t (with ω = 1)", origin: true, xticks: [[Math.PI / 2, "T/4"], [Math.PI, "T/2"], [1.5 * Math.PI, "3T/4"], [2 * Math.PI, "T"]], yticks: [[1, "A"], [-1, "−A"]] }) + c.curve((t) => Math.cos(t), "fg-a", { from: 0, to: 6.4 }) + c.curve((t) => -Math.sin(t), "fg-b", { from: 0, to: 6.4 }) + c.curve((t) => -Math.cos(t), "fg-c", { from: 0, to: 6.4 }) +
      c.text(0.1, 1.33, "x = A cos ωt", label("fg-ta", "start", 12)) + c.text(2.2, -1.25, "v = −Aω sin ωt", label("fg-tb", "start", 11)) + c.text(4.6, 1.33, "a = −ω²x", label("fg-tc", "start", 12)),
      "Position, velocity and acceleration of simple harmonic motion against time, shown as cosine and sine curves with the velocity a quarter cycle ahead of the position");
  })();
  const shmEnergy = (() => {
    const c = chart({ x: [-1.3, 1.3], y: [0, 1.25], pad: { l: 44, r: 16, t: 24, b: 40 } });
    return c.wrap(c.axes({ xlabel: "displacement x", ylabel: "energy", origin: false, xticks: [[-1, "−A"], [0], [1, "A"]], yticks: [[1, "E"]] }) + c.curve((x) => x * x, "fg-a", { from: -1.1, to: 1.1 }) + c.line(-1.2, 1, 1.2, 1, "fg-b", true) + c.point(0.6, 0.36) + c.line(0.6, 0, 0.6, 0.36, "fg-a") + c.line(0.6, 0.36, 0.6, 1, "fg-c") +
      c.text(-1.25, 1.12, "total E = ½kA² (constant)", label("fg-tb", "start", 11)) + c.text(0.65, 0.18, "PE", label("fg-ta", "start", 12)) + c.text(0.65, 0.68, "KE", label("fg-tc", "start", 12)) + c.text(-1.1, 0.5, "PE = ½kx²", label("fg-ta", "start", 11)),
      "The parabolic potential energy of a spring with a horizontal line for total energy, and at one displacement the split into potential and kinetic energy");
  })();
  FIGURES["simple-harmonic-motion"] = [
    { section: "Key ideas", caption: "Position, velocity and acceleration are sinusoids; velocity is a quarter cycle ahead of position.", svg: shmCurves },
    { section: "Worked examples", caption: "Energy shuttles between kinetic and potential, but their sum stays at ½kA².", svg: shmEnergy },
  ];

  const gaussSphere = (() => {
    const cx = 130, cy = 115;
    let rays = "";
    for (let k = 0; k < 12; k++) { const a = (k * Math.PI) / 6; rays += arrow(cx + 14 * Math.cos(a), cy + 14 * Math.sin(a), cx + 92 * Math.cos(a), cy + 92 * Math.sin(a), "fg-b"); }
    return FG.svg(
      circle(cx, cy, 70, "fg-a") + rays + circle(cx, cy, 8, "fg-dot") + text(cx, cy + 4, "+Q", label("fg-t", "middle", 10)) +
      text(cx, 24, "Gaussian sphere", label("fg-ta", "middle", 12)) +
      text(290, 56, "Flux = E · 4πr²", label("fg-ta", "start", 14)) + text(290, 84, "= Q_enc / ε₀", label("fg-ta", "start", 14)) + text(290, 124, "So E = Q / (4π ε₀ r²):", label("fg-t", "start", 12)) + text(290, 142, "Coulomb's law from symmetry.", label("fg-t", "start", 12)) + text(290, 176, "Charges outside the sphere add", label("fg-tm", "start", 11)) + text(290, 192, "zero net flux.", label("fg-tm", "start", 11)),
      "A point charge at the center of a spherical Gaussian surface with radial field lines crossing it", { w: 520, h: 230 });
  })();
  const sphereField = (() => {
    const c = chart({ x: [0, 4], y: [0, 1.2], pad: { l: 44, r: 16, t: 24, b: 40 } });
    return c.wrap(c.axes({ xlabel: "distance from center r", ylabel: "field E", origin: false, xticks: [[1, "R"], [2], [3], [4]], yticks: [] }) + c.curve((r) => r, "fg-a", { from: 0, to: 1 }) + c.curve((r) => 1 / (r * r), "fg-b", { from: 1, to: 4 }) + c.point(1, 1) +
      c.text(0.1, 0.55, "inside: E ∝ r", label("fg-ta", "start", 12)) + c.text(1.6, 0.8, "outside: E ∝ 1/r²", label("fg-tb", "start", 12)) + c.text(1.05, 1.1, "peak at the surface", label("fg-tm", "start", 11)),
      "The electric field of a uniformly charged solid sphere rising linearly inside and falling as one over r squared outside, peaking at the surface");
  })();
  FIGURES["gauss-law"] = [
    { section: "Key ideas", caption: "With spherical symmetry the flux is E times the sphere's area, giving Coulomb's law.", svg: gaussSphere },
    { section: "Worked examples", caption: "A uniformly charged solid sphere: the field grows inside, peaks at the surface, then falls as 1/r².", svg: sphereField },
  ];

  const boyle = (() => {
    const c = chart({ x: [0, 6], y: [0, 6], pad: { l: 44, r: 16, t: 24, b: 40 } });
    return c.wrap(c.axes({ xlabel: "volume (L)", ylabel: "pressure (atm)", origin: false, xticks: [[1], [2], [3], [4], [5]], yticks: [[1], [2], [3], [4], [5]] }) + c.curve((v) => 3 / v, "fg-a", { from: 0.55, to: 5.8 }) + c.point(3, 1) + c.point(1, 3) +
      c.text(3.1, 1.35, "3.0 L, 1.0 atm", label("fg-tb", "start", 11)) + c.text(1.1, 3.35, "1.0 L, 3.0 atm", label("fg-tb", "start", 11)) + c.text(3.4, 4.8, "PV = constant (Boyle)", label("fg-ta", "start", 12)) + c.text(3.4, 4.2, "at constant T and n", label("fg-tm", "start", 11)),
      "A pressure against volume curve at constant temperature, a hyperbola with PV equal to three, passing through three liters at one atmosphere and one liter at three atmospheres");
  })();
  const charles = (() => {
    const c = chart({ x: [-300, 150], y: [0, 4.4], pad: { l: 44, r: 16, t: 24, b: 40 } });
    return c.wrap(c.axes({ xlabel: "temperature (°C)", ylabel: "volume (L)", origin: false, xticks: [[-273, "−273"], [-200], [-100], [0], [100]], yticks: [[1], [2], [3], [4]] }) + c.line(-273.15, 0, 120, (2 * 393.15) / 273.15, "fg-a") + c.point(-273.15, 0) + c.point(0, 2) + c.point(120, (2 * 393.15) / 273.15) +
      c.text(-290, 0.45, "absolute zero", label("fg-tb", "start", 11)) + c.text(-60, 3.6, "V ∝ T (Kelvin)", label("fg-ta", "start", 12)) + c.text(-60, 3.1, "volume extrapolates to 0 at −273.15 °C", label("fg-tm", "start", 10)) + c.text(2, 1.7, "2.0 L at 0 °C", label("fg-tm", "start", 10)),
      "A line of gas volume against Celsius temperature at constant pressure, extrapolating to zero volume at minus 273 degrees, absolute zero");
  })();
  FIGURES["gas-laws"] = [
    { section: "Key ideas", caption: "Boyle's law: at constant temperature, squeezing the gas into one third of the volume triples the pressure.", svg: boyle },
    { section: "Worked examples", caption: "Charles's law: volume is proportional to Kelvin temperature, reaching zero at absolute zero.", svg: charles },
  ];

  const enantio = (() => {
    const drawC = (cx, flip) => {
      const g = flip ? [["F", -52, 8], ["Cl", 52, 8]] : [["Cl", -52, 8], ["F", 52, 8]];
      let inner = line(cx, 105, cx, 62, "fg-ink") + text(cx, 54, "Br", label("fg-tb", "middle", 13)) + line(cx, 105, cx, 150, "fg-ink") + text(cx, 166, "H", label("fg-tb", "middle", 13)) + circle(cx, 105, 10, "fg-fill-a") + text(cx, 109, "C", label("fg-t", "middle", 12));
      g.forEach(([t, dx, dy]) => { inner += line(cx, 105, cx + dx, 105 + dy, "fg-ink") + text(cx + dx * 1.2, 105 + dy + 6, t, label("fg-tb", "middle", 13)); });
      return inner;
    };
    return FG.svg(
      line(180, 30, 180, 190, "fg-grid", true) + text(180, 20, "mirror", label("fg-tm", "middle", 11)) +
      drawC(90, false) + drawC(270, true) + text(90, 195, "enantiomer 1", label("fg-ta", "middle", 12)) + text(270, 195, "enantiomer 2 (mirror image)", label("fg-tb", "middle", 12)) +
      text(180, 222, "Mirror images that cannot be superimposed", label("fg-t", "middle", 11)),
      "Two mirror-image molecules of bromochlorofluoromethane drawn on either side of a mirror line, a pair of enantiomers", { w: 360, h: 236 });
  })();
  const dibromo = (() => {
    const box = (x, y, w, t, cls) => rect(x, y, w, 40, cls, 8) + text(x + w / 2, y + 17, t[0], label("fg-t", "middle", 12)) + text(x + w / 2, y + 32, t[1], label("fg-tm", "middle", 10));
    return FG.svg(
      text(240, 20, "Stereoisomers of 2,3-dibromobutane", label("fg-ta", "middle", 14)) +
      box(20, 50, 130, ["(2R,3R)", "chiral"], "fg-fill-a") + box(180, 50, 130, ["(2S,3S)", "chiral"], "fg-fill-b") + box(340, 50, 130, ["(2R,3S) = (2S,3R)", "meso, achiral"], "fg-fill-c") +
      arrow(150, 70, 178, 70, "fg-ink") + arrow(178, 70, 150, 70, "fg-ink") + text(165, 112, "enantiomers", label("fg-tb", "middle", 11)) +
      text(405, 112, "internal mirror plane", label("fg-tc", "middle", 11)) +
      text(240, 160, "2 stereocenters → at most 2² = 4, but the two mixed", label("fg-t", "middle", 12)) + text(240, 178, "combinations are the same molecule: only 3 stereoisomers.", label("fg-tb", "middle", 12)),
      "The three stereoisomers of 2,3-dibromobutane: a pair of enantiomers, R R and S S, and one achiral meso form", { w: 490, h: 196 });
  })();
  FIGURES["stereochemistry"] = [
    { section: "Key ideas", caption: "Enantiomers are mirror images that cannot be superimposed, like left and right hands.", svg: enantio },
    { section: "Worked examples", caption: "Two stereocenters give only three stereoisomers when a meso form exists.", svg: dibromo },
  ];

  const lacOperon = (() => {
    const gene = (x, w, t, cls) => rect(x, 100, w, 34, cls, 4) + text(x + w / 2, 122, t, label("fg-t", "middle", 12));
    return FG.svg(
      text(250, 20, "The lac operon", label("fg-ta", "middle", 14)) + line(20, 117, 480, 117, "fg-ink") +
      rect(40, 100, 52, 34, "fg-fill-b", 4) + text(66, 122, "CAP site", label("fg-t", "middle", 10)) + rect(100, 100, 52, 34, "fg-fill-d", 4) + text(126, 122, "promoter", label("fg-t", "middle", 10)) + rect(160, 100, 52, 34, "fg-fill-c", 4) + text(186, 122, "operator", label("fg-t", "middle", 10)) +
      gene(224, 70, "lacZ", "fg-fill-a") + gene(300, 70, "lacY", "fg-fill-a") + gene(376, 70, "lacA", "fg-fill-a") +
      circle(186, 70, 18, "fg-fill-c") + text(186, 74, "R", label("fg-t", "middle", 12)) + line(186, 88, 186, 100, "fg-c") + text(186, 46, "repressor blocks (no lactose)", label("fg-tc", "middle", 11)) +
      arrow(126, 160, 126, 138, "fg-b") + text(126, 176, "RNA polymerase", label("fg-tb", "middle", 11)) + text(66, 160, "CAP + cAMP", label("fg-tb", "middle", 11)) + arrow(66, 150, 66, 138, "fg-b") +
      text(250, 210, "Lactose present: allolactose binds R, which lets go. Glucose low: CAP–cAMP helps the polymerase.", label("fg-t", "middle", 10)),
      "The lac operon with a CAP binding site, promoter, operator and three genes, showing a repressor bound at the operator and RNA polymerase at the promoter", { w: 500, h: 224 });
  })();
  const lacTable = (() => {
    const rows = [["absent", "present", "OFF", "repressor on", "fg-fill-b"], ["present", "present", "LOW", "repressor off, CAP inactive", "fg-fill-d"], ["absent", "absent", "OFF", "repressor on, CAP active", "fg-fill-b"], ["present", "absent", "HIGH", "repressor off AND CAP active", "fg-fill-c"]];
    let inner = text(250, 20, "lac operon expression", label("fg-ta", "middle", 14)) + text(70, 48, "lactose", label("fg-tb", "middle", 12)) + text(160, 48, "glucose", label("fg-tb", "middle", 12)) + text(250, 48, "expression", label("fg-tb", "middle", 12)) + text(390, 48, "why", label("fg-tb", "middle", 12));
    rows.forEach(([l, g, e, why, cls], i) => { const y = 58 + i * 40; inner += rect(20, y, 460, 32, cls, 6) + text(70, y + 21, l, label("fg-t", "middle", 12)) + text(160, y + 21, g, label("fg-t", "middle", 12)) + text(250, y + 21, e, label("fg-ta", "middle", 13)) + text(390, y + 21, why, label("fg-tm", "middle", 11)); });
    return FG.svg(inner, "A table of lac operon expression for the four combinations of lactose and glucose, with high expression only when lactose is present and glucose absent", { w: 500, h: 226 });
  })();
  FIGURES["gene-regulation"] = [
    { section: "Key ideas", caption: "An operon: control sites and a block of genes made into one message.", svg: lacOperon },
    { section: "Worked examples", caption: "The lac operon acts like an AND gate: lactose present and glucose absent.", svg: lacTable },
  ];

  const hwCurve = (() => {
    const c = chart({ x: [0, 1], y: [0, 1.05], pad: { l: 44, r: 16, t: 24, b: 40 } });
    return c.wrap(c.axes({ xlabel: "frequency q of allele a", ylabel: "genotype frequency", origin: false, xticks: [[0], [0.25], [0.5], [0.75], [1]], yticks: [[0.5], [1]] }) + c.curve((q) => (1 - q) ** 2, "fg-a", { from: 0, to: 1 }) + c.curve((q) => 2 * q * (1 - q), "fg-b", { from: 0, to: 1 }) + c.curve((q) => q * q, "fg-c", { from: 0, to: 1 }) + c.point(0.3, 0.42) +
      c.text(0.03, 0.97, "AA = p²", label("fg-ta", "start", 12)) + c.text(0.35, 0.58, "Aa = 2pq (max ½ at q = ½)", label("fg-tb", "start", 11)) + c.text(0.8, 0.9, "aa = q²", label("fg-tc", "start", 12)) + c.text(0.32, 0.36, "q = 0.3: 2pq = 0.42", label("fg-tm", "start", 10)),
      "The three Hardy-Weinberg genotype frequencies as functions of the allele frequency q: p squared, two p q peaking at one half, and q squared");
  })();
  const drift = (() => {
    const c = chart({ x: [0, 60], y: [0, 1.05], pad: { l: 44, r: 16, t: 24, b: 40 } });
    return c.wrap(c.axes({ xlabel: "generations", ylabel: "heterozygosity (fraction left)", origin: false, xticks: [[0], [20], [40], [60]], yticks: [[0.5], [1]] }) + c.curve((t) => Math.pow(0.95, t), "fg-b", { from: 0, to: 60 }) + c.curve((t) => Math.pow(0.995, t), "fg-a", { from: 0, to: 60 }) +
      c.text(20, 0.5, "N = 10: variation lost fast", label("fg-tb", "start", 12)) + c.text(24, 0.64, "N = 100: slow loss", label("fg-ta", "start", 12)),
      "Heterozygosity decaying over generations under genetic drift, fast for a population of ten and slowly for a population of one hundred");
  })();
  FIGURES["population-genetics"] = [
    { section: "Key ideas", caption: "Hardy-Weinberg genotype frequencies as the allele frequency changes.", svg: hwCurve },
    { section: "Worked examples", caption: "Drift erodes genetic variation much faster in small populations.", svg: drift },
  ];
})();
