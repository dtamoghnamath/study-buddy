// Built-in topics: momentum and collisions, rotational motion, thermodynamics, electric fields.
(() => {
  const { chart, text, line, arrow, circle, rect, poly, path, ellipse } = FG;
  const PI = Math.PI;
  const rad = (d) => (d * PI) / 180;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "momentum-collisions",
      subject: "Physics",
      stage: "High school",
      title: "Momentum, Impulse and Collisions",
      keywords: ["momentum", "impulse", "collisions", "conservation of momentum", "elastic collision", "inelastic collision", "recoil", "impulse momentum theorem", "center of mass", "airbag", "crumple zone"],
      theoryHeading: "Theory and derivations",
      intro: [
        "**Momentum** is mass times velocity, $\\vec p=m\\vec v$. It is a vector, measured in $\\text{kg}\\cdot\\text{m/s}$.",
        "**Impulse** is the force applied over a time: $\\vec J=\\vec F\\,\\Delta t$. The **impulse-momentum theorem** says impulse equals the change in momentum, $\\vec J=\\Delta\\vec p$.",
        "In an **isolated system** (no net external force) the total momentum stays constant, even during collisions and explosions.",
      ],
      key: [
        "**Conservation of momentum:** $\\sum\\vec p_{\\text{before}}=\\sum\\vec p_{\\text{after}}$.",
        "**Perfectly inelastic collision** (objects stick together):",
        "$$v'=\\frac{m_1v_1+m_2v_2}{m_1+m_2}$$",
        "**Elastic collision:** both momentum and kinetic energy are conserved. In an inelastic collision, kinetic energy is lost (to heat, sound, deformation).",
        "**Recoil:** if a system starts at rest and splits, the pieces' momenta cancel.",
      ],
      theory: [
        "**Why momentum is conserved.** By Newton's third law the forces two colliding objects exert on each other are equal and opposite, so their momentum changes are equal and opposite.",
        "**Center of mass.** The center of mass of an isolated system moves at constant velocity no matter what happens inside.",
        "**Coefficient of restitution.** $e=\\frac{v_2'-v_1'}{v_1-v_2}$ is $1$ for elastic and $0$ for perfectly inelastic collisions.",
        "**Equal-mass elastic collision.** In one dimension, equal masses simply exchange velocities.",
      ],
      proofs: [
        "**Conservation from the third law.** During a collision $\\vec F_{12}=-\\vec F_{21}$ for the same time $\\Delta t$, so $\\Delta\\vec p_1=-\\Delta\\vec p_2$ and the total is unchanged.",
        "**Impulse-momentum theorem.** From $F=m\\frac{\\Delta v}{\\Delta t}$ we get $F\\Delta t=m\\Delta v=\\Delta p$.",
        "**Perfectly inelastic formula.** After sticking, both move at $v'$: $m_1v_1+m_2v_2=(m_1+m_2)v'$, which gives the formula above.",
        "**Energy lost in sticking.** Two $1\\ \\text{kg}$ masses, one at $2\\ \\text{m/s}$ and one at rest, stick: $v'=1\\ \\text{m/s}$. Kinetic energy falls from $2\\ \\text{J}$ to $1\\ \\text{J}$, so $1\\ \\text{J}$ is lost.",
        "**Elastic collisions reverse relative velocity.** Combining momentum and energy conservation for two bodies gives $v_1-v_2=-(v_1'-v_2')$.",
        "**Why airbags help.** The same change in momentum $\\Delta p$ spread over a longer time gives a smaller average force, since $F_{\\text{avg}}=\\frac{\\Delta p}{\\Delta t}$.",
      ],
      example: [
        "A $1000\\ \\text{kg}$ car at $20\\ \\text{m/s}$ hits an identical car at rest and they stick: $v'=\\frac{1000\\cdot20}{2000}=10\\ \\text{m/s}$.",
        "A $0.05\\ \\text{kg}$ bullet leaves a $4\\ \\text{kg}$ gun at $400\\ \\text{m/s}$. The gun recoils at $\\frac{0.05\\cdot400}{4}=5\\ \\text{m/s}$ backward.",
        "A $60\\ \\text{kg}$ person moving at $15\\ \\text{m/s}$ is stopped. The impulse is $900\\ \\text{N s}$. Over $0.1\\ \\text{s}$ the force is $9000\\ \\text{N}$, but over $0.5\\ \\text{s}$ it is only $1800\\ \\text{N}$.",
      ],
      mistakes: [
        "Treating momentum as a scalar. Direction matters, so choose a positive direction.",
        "Assuming kinetic energy is conserved in every collision. Only elastic collisions conserve it.",
        "Forgetting that momentum is conserved only when there is no net external force.",
      ],
      formulas: [
        "$\\vec p=m\\vec v$",
        "$\\vec J=\\vec F\\Delta t=\\Delta\\vec p$",
        "$m_1v_1+m_2v_2=m_1v_1'+m_2v_2'$",
        "$v'=\\frac{m_1v_1+m_2v_2}{m_1+m_2}$ (stick together)",
        "$e=\\frac{v_2'-v_1'}{v_1-v_2}$",
      ],
      deep: {
        intro: [
          "**Everyday momentum.** A slow truck and a fast bullet can have similar momentum: the truck from mass, the bullet from speed.",
          "**Newton's second law, restated.** $\\vec F_{\\text{net}}=\\frac{\\Delta\\vec p}{\\Delta t}$, force is the rate of change of momentum.",
          "**Types of interaction.** Collisions, explosions, and rockets all obey the same conservation law.",
        ],
        key: [
          "**Two dimensions:** conserve momentum separately in the $x$ and $y$ directions.",
          "**Explosions:** the total momentum before is zero if the object was at rest, so the fragments' momenta add to zero.",
          "**Rockets:** expelling exhaust backward gives the rocket forward momentum, with no air needed.",
        ],
        example: [
          "**Two dimensions.** A $2\\ \\text{kg}$ mass at $3\\ \\text{m/s}$ east hits a $2\\ \\text{kg}$ mass at $3\\ \\text{m/s}$ north and they stick. Momentum components are $6$ east and $6$ north, so $v'=\\frac{\\sqrt{6^2+6^2}}{4}=2.1\\ \\text{m/s}$ at $45^\\circ$.",
          "**Explosion.** A $3\\ \\text{kg}$ object at rest splits into $1\\ \\text{kg}$ at $6\\ \\text{m/s}$ and $2\\ \\text{kg}$. The second piece moves at $3\\ \\text{m/s}$ the other way.",
          "**Elastic.** A $1\\ \\text{kg}$ ball at $4\\ \\text{m/s}$ hits an identical stationary ball elastically. The first stops and the second moves at $4\\ \\text{m/s}$.",
        ],
        mistakes: [
          "Mixing up the units: impulse can be written $\\text{N s}$ or $\\text{kg m/s}$, and they are the same.",
          "Applying the elastic velocity formulas to a collision that is inelastic.",
          "Ignoring the sign: a ball bouncing back has a momentum change larger than its original momentum.",
        ],
        formulas: [
          "$\\vec F_{\\text{net}}=\\frac{\\Delta\\vec p}{\\Delta t}$",
          "$1\\ \\text{N s}=1\\ \\text{kg m/s}$",
          "bounce back: $\\Delta p=m(v_f-v_i)$ with opposite signs",
        ],
      },
      quiz: [
        mc("Basics", "Momentum is", "mass times velocity", ["mass times acceleration", "force times distance", "mass times speed squared"], "$p=mv$."),
        mc("Basics", "The impulse-momentum theorem says impulse equals", "the change in momentum", ["the change in energy", "the force", "the velocity"], "$J=\\Delta p$."),
        mc("Key ideas", "Momentum is conserved when", "there is no net external force", ["energy is conserved", "the objects are identical", "there is friction"], "For an isolated system."),
        mc("Key ideas", "In a perfectly inelastic collision the objects", "stick together", ["bounce apart", "stop", "gain energy"], "They move with a common velocity."),
        mc("Worked examples", "A $1000\\ \\text{kg}$ car at $20\\ \\text{m/s}$ sticks to an identical stationary car. The final speed is", "$10\\ \\text{m/s}$", ["$20\\ \\text{m/s}$", "$5\\ \\text{m/s}$", "$40\\ \\text{m/s}$"], "$\\frac{1000\\cdot20}{2000}$."),
        mc("Worked examples", "A $0.05\\ \\text{kg}$ bullet at $400\\ \\text{m/s}$ leaves a $4\\ \\text{kg}$ gun. The gun's recoil speed is", "$5\\ \\text{m/s}$", ["$400\\ \\text{m/s}$", "$0.5\\ \\text{m/s}$", "$80\\ \\text{m/s}$"], "$\\frac{20}{4}$."),
        mc("Worked examples", "Stopping a $60\\ \\text{kg}$ person at $15\\ \\text{m/s}$ over $0.5\\ \\text{s}$ takes an average force of", "$1800\\ \\text{N}$", ["$900\\ \\text{N}$", "$9000\\ \\text{N}$", "$450\\ \\text{N}$"], "$\\frac{900}{0.5}$.", true),
        mc("Theory and derivations", "Momentum conservation follows from", "Newton's third law", ["energy conservation", "Hooke's law", "the first law only"], "Equal and opposite forces over the same time."),
        mc("Theory and derivations", "An airbag reduces the force by", "lengthening the stopping time", ["reducing the momentum change", "reducing the mass", "increasing the speed"], "$F=\\frac{\\Delta p}{\\Delta t}$."),
        mc("Theory and derivations", "In a 1D elastic collision between equal masses, the objects", "exchange velocities", ["stick together", "stop", "both reverse"], "A special case of the elastic formulas.", true),
        mc("Common mistakes", "Momentum is", "a vector", ["a scalar", "always positive", "the same as energy"], "Direction matters."),
        mc("Common mistakes", "Kinetic energy is conserved in", "elastic collisions only", ["all collisions", "no collisions", "perfectly inelastic collisions"], "Inelastic collisions lose some."),
        mc("Common mistakes", "A ball hitting a wall and bouncing straight back has momentum change", "larger than its original momentum", ["zero", "equal to its original momentum", "half"], "The direction reverses, so $|\\Delta p|=2mv$.", true),
        mc("Quick reference", "$\\vec J=$", "$\\vec F\\Delta t$", ["$\\vec F/\\Delta t$", "$m\\vec a$", "$\\frac12mv^2$"], "Force times time."),
        mc("Quick reference", "The units of momentum are", "$\\text{kg m/s}$", ["$\\text{kg m/s}^2$", "$\\text{J}$", "$\\text{W}$"], "Mass times velocity."),
      ],
    },
    {
      id: "rotational-motion",
      subject: "Physics",
      stage: "Undergraduate",
      title: "Rotational Motion, Torque and Angular Momentum",
      keywords: ["rotational motion", "torque", "moment of inertia", "angular momentum", "angular velocity", "angular acceleration", "rolling", "rotational kinetic energy", "centripetal acceleration", "rotation", "parallel axis theorem"],
      theoryHeading: "Theory and derivations",
      intro: [
        "Rotation uses angle $\\theta$ in radians, **angular velocity** $\\omega=\\frac{d\\theta}{dt}$, and **angular acceleration** $\\alpha=\\frac{d\\omega}{dt}$. A point at radius $r$ moves at speed $v=r\\omega$.",
        "**Torque** $\\tau=rF\\sin\\phi$ is the turning effect of a force, where $\\phi$ is the angle between the force and the lever arm $r$.",
        "The **moment of inertia** $I$ is rotational inertia: how hard it is to change an object's spinning. It depends on how the mass is spread out.",
      ],
      key: [
        "**Newton's second law for rotation:** $\\tau_{\\text{net}}=I\\alpha$.",
        "**Rotational kinematics** (constant $\\alpha$): $\\omega=\\omega_0+\\alpha t$ and $\\theta=\\omega_0t+\\frac12\\alpha t^2$.",
        "**Moments of inertia:** point mass $mr^2$, hoop $MR^2$, solid disk $\\frac12MR^2$, solid sphere $\\frac25MR^2$.",
        "**Angular momentum** $L=I\\omega$ is conserved when there is no net external torque.",
        "**Rotational kinetic energy:** $\\frac12I\\omega^2$. A rolling object has $\\frac12mv^2+\\frac12I\\omega^2$.",
      ],
      theory: [
        "**Parallel axis theorem:** $I=I_{\\text{cm}}+Md^2$ gives the moment of inertia about an axis a distance $d$ from the center of mass.",
        "**Vector forms.** $\\vec\\tau=\\vec r\\times\\vec F$ and $\\vec L=\\vec r\\times\\vec p$, with $\\vec\\tau=\\frac{d\\vec L}{dt}$.",
        "**The analogy.** Every linear quantity has a rotational partner: $x\\leftrightarrow\\theta$, $v\\leftrightarrow\\omega$, $a\\leftrightarrow\\alpha$, $m\\leftrightarrow I$, $F\\leftrightarrow\\tau$, $p\\leftrightarrow L$.",
        "**Rolling without slipping** links the two motions: $v=\\omega R$.",
      ],
      proofs: [
        "**$\\tau=I\\alpha$ for a point mass.** A mass $m$ on a ring of radius $r$ has tangential acceleration $a=r\\alpha$. Then $F=ma=mr\\alpha$ and $\\tau=rF=mr^2\\alpha=I\\alpha$.",
        "**Moment of inertia of a disk.** Dividing the disk into rings with mass $dm=\\frac{M}{\\pi R^2}2\\pi r\\,dr$: $I=\\int_0^Rr^2\\,dm=\\frac{2M}{R^2}\\int_0^Rr^3dr=\\frac12MR^2$.",
        "**Conservation of angular momentum.** With no external torque, $\\frac{dL}{dt}=\\tau=0$, so $I_1\\omega_1=I_2\\omega_2$. A skater pulling in her arms reduces $I$, so $\\omega$ increases.",
        "**Rolling kinetic energy.** The total is $\\frac12mv^2$ (center of mass motion) plus $\\frac12I\\omega^2$ (spinning), and $\\omega=\\frac vR$ ties them together.",
        "**Acceleration of a rolling disk down an incline.** $a=\\frac{g\\sin\\theta}{1+I/(MR^2)}=\\frac{g\\sin\\theta}{1+1/2}=\\frac23g\\sin\\theta$, slower than a frictionless slide.",
        "**Why a sphere beats a hoop.** On the same incline, a smaller $\\frac I{MR^2}$ gives a larger $a$: sphere $\\frac25$, hoop $1$, so the sphere accelerates faster.",
      ],
      example: [
        "A wheel starting at rest with $\\alpha=2\\ \\text{rad/s}^2$ for $5\\ \\text{s}$ reaches $\\omega=10\\ \\text{rad/s}$ after turning $\\theta=\\frac12(2)(25)=25\\ \\text{rad}$.",
        "A skater spinning at $2\\ \\text{rad/s}$ with $I=4\\ \\text{kg m}^2$ pulls in her arms to $I=2\\ \\text{kg m}^2$: $\\omega=\\frac{4\\cdot2}{2}=4\\ \\text{rad/s}$.",
        "A $50\\ \\text{N}$ force applied perpendicular to a wrench $0.3\\ \\text{m}$ from the bolt gives a torque of $15\\ \\text{N m}$.",
      ],
      mistakes: [
        "Using degrees instead of radians in $v=r\\omega$ or $\\theta=\\omega t$.",
        "Forgetting the angle: only the component of force perpendicular to the lever arm produces torque.",
        "Using the same $I$ for different axes. $I$ depends on the axis chosen.",
      ],
      formulas: [
        "$v=r\\omega$",
        "$\\tau=rF\\sin\\phi$",
        "$\\tau=I\\alpha$",
        "$L=I\\omega$",
        "$KE_{\\text{rot}}=\\frac12I\\omega^2$",
      ],
      deep: {
        intro: [
          "**Radians.** One radian is the angle whose arc length equals the radius, so $2\\pi$ radians is a full turn.",
          "**Everyday torque.** A longer wrench, or a door handle far from the hinge, gives the same turning effect with less force.",
          "**Moment of inertia intuition.** A skater with arms out has larger $I$ than with arms in. Mass farther from the axis counts for much more, because of the $r^2$.",
        ],
        key: [
          "**Centripetal acceleration:** a point on a rotating body has $a_c=r\\omega^2=\\frac{v^2}{r}$ toward the axis.",
          "**Equilibrium:** an object is in static equilibrium when both the net force and the net torque are zero.",
          "**Angular impulse:** $\\tau\\,\\Delta t=\\Delta L$.",
        ],
        example: [
          "**Seesaw.** A $30\\ \\text{kg}$ child $2\\ \\text{m}$ from the pivot balances a $20\\ \\text{kg}$ child at $3\\ \\text{m}$, since $30\\cdot2=60=20\\cdot3$.",
          "**Centripetal.** A point at $0.5\\ \\text{m}$ on a wheel at $10\\ \\text{rad/s}$ has $a_c=0.5\\cdot100=50\\ \\text{m/s}^2$.",
          "**Kinetic energy.** A disk with $M=2\\ \\text{kg}$, $R=0.5\\ \\text{m}$ spinning at $10\\ \\text{rad/s}$ has $I=0.25\\ \\text{kg m}^2$ and $KE=\\frac12(0.25)(100)=12.5\\ \\text{J}$.",
        ],
        mistakes: [
          "Forgetting that $a_c$ points toward the center, not along the motion.",
          "Computing torque with the full force when part of it points along the lever arm.",
          "Treating all points of a spinning wheel as having the same linear speed. Speed grows with radius.",
        ],
        formulas: [
          "$a_c=r\\omega^2$",
          "balance: $\\sum\\tau=0$",
          "$\\tau\\Delta t=\\Delta L$",
        ],
      },
      quiz: [
        mc("Basics", "A point at radius $r$ on a spinning wheel has speed", "$r\\omega$", ["$r/\\omega$", "$\\omega/r$", "$r\\alpha$"], "$v=r\\omega$ with $\\omega$ in rad/s."),
        mc("Basics", "Torque is greatest when the force is", "perpendicular to the lever arm", ["parallel to the lever arm", "applied at the pivot", "zero"], "$\\tau=rF\\sin\\phi$."),
        mc("Key ideas", "Newton's second law for rotation is", "$\\tau=I\\alpha$", ["$F=I\\alpha$", "$\\tau=m\\alpha$", "$\\tau=I\\omega$"], "Torque equals moment of inertia times angular acceleration."),
        mc("Key ideas", "The moment of inertia of a solid disk is", "$\\frac12MR^2$", ["$MR^2$", "$\\frac25MR^2$", "$\\frac13MR^2$"], "A standard result."),
        mc("Worked examples", "A wheel with $\\alpha=2\\ \\text{rad/s}^2$ from rest for $5\\ \\text{s}$ reaches $\\omega=$", "$10\\ \\text{rad/s}$", ["$5\\ \\text{rad/s}$", "$25\\ \\text{rad/s}$", "$2.5\\ \\text{rad/s}$"], "$\\omega=\\alpha t$."),
        mc("Worked examples", "A skater with $I=4$ and $\\omega=2$ pulls in to $I=2$. Her new $\\omega$ is", "$4\\ \\text{rad/s}$", ["$1\\ \\text{rad/s}$", "$2\\ \\text{rad/s}$", "$8\\ \\text{rad/s}$"], "$I_1\\omega_1=I_2\\omega_2$."),
        mc("Worked examples", "A $50\\ \\text{N}$ force perpendicular to a $0.3\\ \\text{m}$ wrench gives torque", "$15\\ \\text{N m}$", ["$150\\ \\text{N m}$", "$1.5\\ \\text{N m}$", "$50\\ \\text{N m}$"], "$rF$.", true),
        mc("Theory and derivations", "Angular momentum is conserved when", "no net external torque acts", ["no net force acts", "the speed is constant", "energy is conserved"], "$\\frac{dL}{dt}=\\tau$."),
        mc("Theory and derivations", "Rolling without slipping means", "$v=\\omega R$", ["$v=\\omega/R$", "$v=0$", "$\\omega=0$"], "The contact point is instantaneously at rest."),
        mc("Theory and derivations", "On an incline, a solid sphere beats a hoop because", "it has a smaller $I/(MR^2)$", ["it is heavier", "it is bigger", "it has more friction"], "Less energy goes into spinning.", true),
        mc("Common mistakes", "In $v=r\\omega$ the angle must be in", "radians", ["degrees", "revolutions per minute", "any unit"], "The formula assumes radian measure."),
        mc("Common mistakes", "Which part of a force produces torque?", "the component perpendicular to the lever arm", ["the component along the lever arm", "the full magnitude always", "none of it"], "$F\\sin\\phi$."),
        mc("Common mistakes", "The moment of inertia of an object", "depends on the axis of rotation", ["is fixed for the object", "equals its mass", "is zero at rest"], "Choose the axis first.", true),
        mc("Quick reference", "$KE_{\\text{rot}}=$", "$\\frac12I\\omega^2$", ["$I\\omega$", "$\\frac12mv^2$ only", "$I\\alpha$"], "The rotational analog of $\\frac12mv^2$."),
        mc("Quick reference", "$L=$", "$I\\omega$", ["$I\\alpha$", "$\\tau\\omega$", "$mv$"], "The rotational analog of momentum."),
      ],
    },
    {
      id: "thermodynamics",
      subject: "Physics",
      stage: "Undergraduate",
      title: "Thermodynamics: Heat, Work and Entropy",
      keywords: ["thermodynamics", "first law of thermodynamics", "second law of thermodynamics", "entropy", "heat engine", "carnot", "ideal gas", "heat", "temperature", "adiabatic", "isothermal", "specific heat", "heat capacity", "internal energy"],
      theoryHeading: "Theory and derivations",
      intro: [
        "**Temperature** measures the average random kinetic energy of particles. **Heat** $Q$ is energy transferred because of a temperature difference, and **work** $W$ is energy transferred by a force moving something.",
        "The **ideal gas law** is $PV=nRT$, with $R=8.31\\ \\text{J/(mol K)}$ and $T$ in kelvins.",
        "The **first law of thermodynamics**: $\\Delta U=Q-W$, where $W$ is work done by the system. Energy is conserved.",
      ],
      key: [
        "**Heating a substance:** $Q=mc\\,\\Delta T$ with specific heat $c$.",
        "**Processes:** isothermal ($T$ constant, $\\Delta U=0$), adiabatic ($Q=0$), isobaric ($P$ constant, $W=P\\Delta V$), isochoric ($V$ constant, $W=0$).",
        "**Second law:** heat flows spontaneously from hot to cold, and the entropy of an isolated system never decreases.",
        "**Heat engine efficiency:** $e=\\frac{W}{Q_h}=1-\\frac{Q_c}{Q_h}$, and the best possible (Carnot) efficiency is",
        "$$e_{\\text{Carnot}}=1-\\frac{T_c}{T_h}$$",
      ],
      theory: [
        "**Kinetic theory.** The average kinetic energy per molecule is $\\frac32k_BT$, so for a monatomic ideal gas $U=\\frac32nRT$.",
        "**Entropy.** $\\Delta S=\\frac{Q}{T}$ for heat added reversibly. Statistically, $S=k_B\\ln W$ counts the microscopic arrangements.",
        "**Carnot cycle.** Two isothermal and two adiabatic steps give the most efficient engine between two temperatures.",
        "**Third law.** Absolute zero cannot be reached in a finite number of steps.",
      ],
      proofs: [
        "**Work at constant pressure.** A gas pushing a piston of area $A$ through $\\Delta x$ exerts $F=PA$, so $W=PA\\Delta x=P\\Delta V$.",
        "**Isothermal work.** $W=\\int P\\,dV=\\int\\frac{nRT}{V}dV=nRT\\ln\\frac{V_2}{V_1}$.",
        "**Carnot efficiency.** For a reversible engine the entropy gained and lost balance: $\\frac{Q_h}{T_h}=\\frac{Q_c}{T_c}$. So $e=1-\\frac{Q_c}{Q_h}=1-\\frac{T_c}{T_h}$.",
        "**No engine is $100\\%$ efficient.** Efficiency $1$ would need $T_c=0$, or $Q_c=0$, which would let heat turn entirely into work and decrease total entropy, violating the second law.",
        "**Mixing water.** Equal masses at $80^\\circ$C and $20^\\circ$C reach $50^\\circ$C, since the heat gained by the cold water equals that lost by the hot water: $mc(T-20)=mc(80-T)$.",
        "**Pressure from molecules.** Each collision with a wall transfers momentum, and averaging over many molecules gives $P=\\frac13\\rho\\langle v^2\\rangle$, linking pressure to molecular kinetic energy.",
      ],
      example: [
        "$2$ mol of gas at $300\\ \\text{K}$ and $1\\ \\text{atm}$ occupies $V=\\frac{nRT}{P}=\\frac{2(0.0821)(300)}{1}\\approx49\\ \\text{L}$.",
        "A Carnot engine between $500\\ \\text{K}$ and $300\\ \\text{K}$ has $e=1-\\frac{300}{500}=40\\%$.",
        "A gas expanding by $2\\ \\text{L}$ against constant atmospheric pressure ($101{,}325\\ \\text{Pa}$) does $W=101{,}325\\cdot0.002\\approx203\\ \\text{J}$.",
      ],
      mistakes: [
        "Using Celsius instead of kelvins in the gas law or efficiency formulas.",
        "Mixing up the sign of $W$: in $\\Delta U=Q-W$, work done by the system is positive.",
        "Thinking heat and temperature are the same. Heat is energy transferred, temperature is a measure of average energy.",
      ],
      formulas: [
        "$PV=nRT$",
        "$\\Delta U=Q-W$",
        "$Q=mc\\Delta T$",
        "$e_{\\text{Carnot}}=1-\\frac{T_c}{T_h}$",
        "$\\Delta S=\\frac QT$",
      ],
      deep: {
        intro: [
          "**Kelvin scale.** $T(\\text{K})=T(^\\circ\\text{C})+273.15$. Zero kelvin is absolute zero, where molecular motion is minimal.",
          "**Why a hot object feels hot.** Its molecules move faster and pass energy to your skin more quickly.",
          "**State variables.** Pressure, volume, temperature, and internal energy depend only on the state, not on how it was reached.",
        ],
        key: [
          "**Heat transfer modes:** conduction (through contact), convection (by moving fluid), and radiation (electromagnetic waves).",
          "**Phase changes:** $Q=mL$ for melting or boiling, with the temperature constant during the change.",
          "**Refrigerators** move heat from cold to hot using work, with coefficient of performance $\\frac{Q_c}{W}$.",
        ],
        example: [
          "**Heating water.** Heating $1\\ \\text{kg}$ of water ($c=4186\\ \\text{J/kg K}$) by $10\\ \\text{K}$ needs $41{,}860\\ \\text{J}$.",
          "**Melting ice.** Melting $0.1\\ \\text{kg}$ of ice takes $0.1\\cdot334{,}000=33{,}400\\ \\text{J}$ with no temperature change.",
          "**First law.** A gas absorbs $500\\ \\text{J}$ of heat and does $200\\ \\text{J}$ of work, so $\\Delta U=300\\ \\text{J}$.",
        ],
        mistakes: [
          "Expecting temperature to rise while a substance melts or boils. It stays constant.",
          "Forgetting that an isolated system's entropy can stay constant only for reversible processes.",
          "Thinking a refrigerator violates the second law. It needs work input.",
        ],
        formulas: [
          "$Q=mL$ (phase change)",
          "$COP=\\frac{Q_c}{W}$",
          "$T(\\text{K})=T(^\\circ\\text{C})+273.15$",
        ],
      },
      quiz: [
        mc("Basics", "The first law of thermodynamics expresses", "conservation of energy", ["increasing entropy", "absolute zero", "heat flowing hot to cold"], "$\\Delta U=Q-W$."),
        mc("Basics", "In the ideal gas law $PV=nRT$, $T$ must be in", "kelvins", ["Celsius", "Fahrenheit", "any unit"], "An absolute scale is required."),
        mc("Key ideas", "The best possible efficiency of a heat engine between $T_h$ and $T_c$ is", "$1-\\frac{T_c}{T_h}$", ["$\\frac{T_c}{T_h}$", "$1$", "$\\frac{T_h}{T_c}$"], "The Carnot efficiency."),
        mc("Key ideas", "The second law says the entropy of an isolated system", "never decreases", ["always decreases", "stays zero", "equals the energy"], "Heat flows from hot to cold."),
        mc("Worked examples", "A Carnot engine between $500\\ \\text{K}$ and $300\\ \\text{K}$ has efficiency", "$40\\%$", ["$60\\%$", "$20\\%$", "$100\\%$"], "$1-\\frac{300}{500}$."),
        mc("Worked examples", "A gas absorbs $500\\ \\text{J}$ and does $200\\ \\text{J}$ of work. Its $\\Delta U$ is", "$300\\ \\text{J}$", ["$700\\ \\text{J}$", "$200\\ \\text{J}$", "$-300\\ \\text{J}$"], "$Q-W$."),
        mc("Worked examples", "Melting $0.1\\ \\text{kg}$ of ice ($334{,}000\\ \\text{J/kg}$) needs", "$33{,}400\\ \\text{J}$", ["$3340\\ \\text{J}$", "$334{,}000\\ \\text{J}$", "$0\\ \\text{J}$"], "$Q=mL$.", true),
        mc("Theory and derivations", "Work at constant pressure is", "$P\\Delta V$", ["$V\\Delta P$", "$PV$", "$nRT$"], "Force times distance."),
        mc("Theory and derivations", "A $100\\%$ efficient engine is impossible because it would", "violate the second law", ["violate the first law", "need infinite mass", "need friction"], "It would decrease entropy."),
        mc("Theory and derivations", "The average kinetic energy per molecule is", "$\\frac32k_BT$", ["$k_BT^2$", "$\\frac12k_B$", "$nRT$"], "From kinetic theory.", true),
        mc("Common mistakes", "Using Celsius in $e=1-\\frac{T_c}{T_h}$ gives", "wrong results", ["correct results", "efficiency over $1$ always", "the same answer"], "Absolute temperatures are needed."),
        mc("Common mistakes", "During boiling, the temperature", "stays constant", ["rises steadily", "falls", "doubles"], "Energy goes into the phase change."),
        mc("Common mistakes", "A refrigerator can move heat from cold to hot only", "by using work input", ["for free", "when it is empty", "never"], "The second law allows it with work.", true),
        mc("Quick reference", "$Q=$", "$mc\\Delta T$", ["$mc/\\Delta T$", "$m\\Delta T$", "$c\\Delta T/m$"], "Heat to change a temperature."),
        mc("Quick reference", "$\\Delta S=$", "$\\frac QT$", ["$QT$", "$\\frac TQ$", "$Q-T$"], "For heat added reversibly."),
      ],
    },
    {
      id: "electric-fields",
      subject: "Physics",
      stage: "Undergraduate",
      title: "Electric Fields, Potential and Capacitors",
      keywords: ["electric field", "electric fields", "coulomb's law", "electric potential", "electric charge", "gauss's law", "capacitor", "capacitance", "voltage", "potential energy", "field lines", "electrostatics", "dipole"],
      theoryHeading: "Theory and derivations",
      intro: [
        "**Electric charge** comes in two kinds, positive and negative, measured in coulombs (C). Like charges repel and opposite charges attract, and charge is conserved.",
        "**Coulomb's law:** $F=k\\frac{q_1q_2}{r^2}$ with $k=8.99\\times10^9\\ \\text{N m}^2/\\text{C}^2$. The force falls off as the inverse square of distance.",
        "The **electric field** is the force per unit charge, $\\vec E=\\frac{\\vec F}{q}$. A point charge $q$ creates a field of magnitude $E=k\\frac{q}{r^2}$ pointing away from positive charges.",
      ],
      key: [
        "**Superposition:** the field of several charges is the vector sum of their individual fields.",
        "**Electric potential** (voltage) of a point charge: $V=k\\frac qr$. Potential energy: $U=qV$.",
        "**Uniform field** between parallel plates: $E=\\frac Vd$.",
        "**Gauss's law:** $\\oint\\vec E\\cdot d\\vec A=\\frac{Q_{\\text{enc}}}{\\varepsilon_0}$, with $\\varepsilon_0=8.85\\times10^{-12}\\ \\text{F/m}$.",
        "**Capacitor:** $C=\\frac QV$, and for parallel plates $C=\\varepsilon_0\\frac Ad$. Stored energy is $\\frac12CV^2$.",
      ],
      theory: [
        "**Field and potential.** $V=-\\int\\vec E\\cdot d\\vec l$, so the field points in the direction the potential drops fastest.",
        "**Conductors.** In electrostatic equilibrium the field inside a conductor is zero, and any net charge sits on its surface.",
        "**Field lines** start on positive charges and end on negative ones. Closer lines mean a stronger field, and lines never cross.",
        "**Dipoles.** Two equal and opposite charges produce a field that falls off faster than that of a single charge, as $\\frac1{r^3}$.",
      ],
      proofs: [
        "**Coulomb's field from Gauss's law.** Around a point charge, a sphere of radius $r$ has area $4\\pi r^2$ and $E$ is the same everywhere on it: $E\\cdot4\\pi r^2=\\frac{Q}{\\varepsilon_0}$, so $E=\\frac{Q}{4\\pi\\varepsilon_0r^2}=\\frac{kQ}{r^2}$.",
        "**Potential of a point charge.** $V=-\\int_\\infty^rE\\,dr=\\int_r^\\infty\\frac{kQ}{r'^2}dr'=\\frac{kQ}{r}$.",
        "**Field of a large sheet.** For a sheet with charge density $\\sigma$, a Gaussian pillbox gives $2EA=\\frac{\\sigma A}{\\varepsilon_0}$, so $E=\\frac{\\sigma}{2\\varepsilon_0}$, independent of distance.",
        "**Capacitor plates.** The field between two oppositely charged plates is $E=\\frac{\\sigma}{\\varepsilon_0}=\\frac{Q}{\\varepsilon_0A}$, so $V=Ed=\\frac{Qd}{\\varepsilon_0A}$ and $C=\\frac QV=\\varepsilon_0\\frac Ad$.",
        "**Energy of a capacitor.** Charging adds charge $dq$ against the voltage $\\frac qC$, so $U=\\int_0^Q\\frac qCdq=\\frac{Q^2}{2C}=\\frac12CV^2$.",
        "**Inverse square.** Doubling the distance from a point charge divides the force and the field by $4$, because the same flux spreads over four times the area.",
      ],
      example: [
        "Two $1\\ \\mu\\text{C}$ charges $1\\ \\text{m}$ apart repel with $F=\\frac{8.99\\times10^9\\cdot10^{-12}}{1}\\approx9\\times10^{-3}\\ \\text{N}$.",
        "A $2\\ \\text{nC}$ charge produces $E=\\frac{8.99\\times10^9\\cdot2\\times10^{-9}}{0.5^2}\\approx72\\ \\text{N/C}$ and $V=\\frac{8.99\\times10^9\\cdot2\\times10^{-9}}{0.5}\\approx36\\ \\text{V}$ at $0.5\\ \\text{m}$.",
        "Parallel plates with $A=0.01\\ \\text{m}^2$ and $d=1\\ \\text{mm}$ have $C=\\frac{8.85\\times10^{-12}\\cdot0.01}{0.001}\\approx88.5\\ \\text{pF}$.",
      ],
      mistakes: [
        "Adding fields as scalars instead of vectors.",
        "Mixing up field (force per charge) with potential (energy per charge).",
        "Forgetting that the force on a negative charge is opposite to the field direction.",
      ],
      formulas: [
        "$F=k\\frac{q_1q_2}{r^2}$",
        "$E=\\frac Fq=k\\frac q{r^2}$",
        "$V=k\\frac qr$",
        "$C=\\frac QV=\\varepsilon_0\\frac Ad$",
        "$U=\\frac12CV^2$",
      ],
      deep: {
        intro: [
          "**Static electricity.** Rubbing materials transfers electrons, leaving one positively and one negatively charged.",
          "**Charge quantization.** All charge comes in multiples of the elementary charge $e=1.6\\times10^{-19}\\ \\text{C}$.",
          "**Compare with gravity.** Both are inverse-square laws, but electric forces can attract or repel and are vastly stronger between charged particles.",
        ],
        key: [
          "**Moving a charge through a potential difference:** the work done is $W=q\\Delta V$, and a charge accelerated through $V$ gains kinetic energy $qV$.",
          "**Equipotentials** are surfaces of constant $V$, always perpendicular to field lines.",
          "**Capacitors in circuits:** in parallel $C=C_1+C_2$, in series $\\frac1C=\\frac1{C_1}+\\frac1{C_2}$.",
        ],
        example: [
          "**Energy gained.** An electron ($1.6\\times10^{-19}\\ \\text{C}$) accelerated through $100\\ \\text{V}$ gains $1.6\\times10^{-17}\\ \\text{J}$, or $100\\ \\text{eV}$.",
          "**Uniform field.** A $12\\ \\text{V}$ battery across plates $2\\ \\text{mm}$ apart gives $E=\\frac{12}{0.002}=6000\\ \\text{V/m}$.",
          "**Capacitors in series.** Two $4\\ \\mu\\text{F}$ capacitors in series give $2\\ \\mu\\text{F}$, and in parallel $8\\ \\mu\\text{F}$.",
        ],
        mistakes: [
          "Combining capacitors in series like resistors in series (adding), when they behave like resistors in parallel.",
          "Using distance in the wrong units, such as millimeters instead of meters.",
          "Assuming the field is zero where the potential is zero. They are different quantities.",
        ],
        formulas: [
          "$W=q\\Delta V$",
          "series: $\\frac1C=\\sum\\frac1{C_i}$; parallel: $C=\\sum C_i$",
          "$E=-\\frac{dV}{dx}$",
        ],
      },
      quiz: [
        mc("Basics", "Like charges", "repel", ["attract", "have no effect", "cancel"], "Opposite charges attract."),
        mc("Basics", "The electric field is defined as force per", "unit charge", ["unit mass", "unit distance", "unit time"], "$\\vec E=\\vec F/q$."),
        mc("Key ideas", "The force between two point charges falls off as", "$\\frac{1}{r^2}$", ["$\\frac1r$", "$\\frac{1}{r^3}$", "$r$"], "Coulomb's law."),
        mc("Key ideas", "The capacitance of parallel plates is", "$\\varepsilon_0\\frac Ad$", ["$\\varepsilon_0Ad$", "$\\frac{d}{\\varepsilon_0A}$", "$\\varepsilon_0\\frac dA$"], "More area, less gap, more capacitance."),
        mc("Worked examples", "Two $1\\ \\mu\\text{C}$ charges $1\\ \\text{m}$ apart repel with about", "$9\\times10^{-3}\\ \\text{N}$", ["$9\\ \\text{N}$", "$9\\times10^{-9}\\ \\text{N}$", "$0.9\\ \\text{N}$"], "$k\\frac{q^2}{r^2}$."),
        mc("Worked examples", "The potential $0.5\\ \\text{m}$ from a $2\\ \\text{nC}$ charge is about", "$36\\ \\text{V}$", ["$72\\ \\text{V}$", "$3.6\\ \\text{V}$", "$360\\ \\text{V}$"], "$k\\frac qr$."),
        mc("Worked examples", "A $12\\ \\text{V}$ battery across plates $2\\ \\text{mm}$ apart gives a field of", "$6000\\ \\text{V/m}$", ["$24\\ \\text{V/m}$", "$600\\ \\text{V/m}$", "$12\\ \\text{V/m}$"], "$E=\\frac Vd$.", true),
        mc("Theory and derivations", "Gauss's law for a point charge gives", "$E=\\frac{kQ}{r^2}$", ["$E=kQr$", "$E=\\frac{kQ}{r}$", "$E=kQ$"], "The flux spreads over $4\\pi r^2$."),
        mc("Theory and derivations", "The field inside a conductor in equilibrium is", "zero", ["maximum", "infinite", "equal to the surface field"], "Charges rearrange to cancel it."),
        mc("Theory and derivations", "The energy stored in a capacitor is", "$\\frac12CV^2$", ["$CV$", "$CV^2$", "$\\frac{V}{C}$"], "Found by integrating $\\frac qC\\,dq$.", true),
        mc("Common mistakes", "Electric fields from several charges add", "as vectors", ["as scalars", "by multiplying", "only if equal"], "Superposition of vectors."),
        mc("Common mistakes", "Electric potential is energy per", "unit charge", ["unit mass", "unit distance", "unit current"], "Volts are joules per coulomb."),
        mc("Common mistakes", "Two capacitors in series combine as", "$\\frac1C=\\frac1{C_1}+\\frac1{C_2}$", ["$C=C_1+C_2$", "$C=C_1C_2$", "$C=\\frac{C_1}{C_2}$"], "The reverse of resistors.", true),
        mc("Quick reference", "$V=$ for a point charge", "$k\\frac qr$", ["$k\\frac q{r^2}$", "$kqr$", "$\\frac{kr}{q}$"], "Potential falls as $\\frac1r$."),
        mc("Quick reference", "Coulomb's constant $k\\approx$", "$8.99\\times10^9\\ \\text{N m}^2/\\text{C}^2$", ["$8.85\\times10^{-12}$", "$6.67\\times10^{-11}$", "$1.6\\times10^{-19}$"], "$k=\\frac{1}{4\\pi\\varepsilon_0}$."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const collisionFig = (() => {
    const row = (y, title, items, note) => text(240, y - 48, title, label("fg-ta", "middle", 13)) + items + text(240, y + 54, note, label("fg-tm", "middle", 12));
    const car = (x, y, w, cls, t, vlabel) => rect(x, y, w, 34, cls, 6) + circle(x + 12, y + 38, 6, "fg-ink") + circle(x + w - 12, y + 38, 6, "fg-ink") + text(x + w / 2, y + 22, t, label("fg-t", "middle", 12)) + (vlabel ? arrow(x + w / 2, y - 8, x + w / 2 + 60, y - 8, "fg-b") + text(x + w / 2 + 30, y - 14, vlabel, label("fg-tb", "middle", 11)) : "");
    return FG.svg(
      row(90, "Before", car(70, 60, 90, "fg-fill-a", "1000 kg", "20 m/s") + car(300, 60, 90, "fg-fill-c", "1000 kg", ""), "p = 1000 × 20 = 20 000 kg·m/s") +
      row(200, "After (stuck together)", car(170, 170, 180, "fg-fill-d", "2000 kg", "10 m/s"), "p = 2000 × 10 = 20 000 kg·m/s: conserved") +
      text(240, 262, "KE falls from 200 kJ to 100 kJ; the rest becomes heat, sound and bending metal", label("fg-tm", "middle", 11)),
      "A moving car sticking to an identical stationary car, showing total momentum is the same before and after", { w: 480, h: 274 });
  })();
  const impulseFig = (() => {
    const c = chart({ x: [0, 1], y: [0, 10], pad: { l: 44, r: 16, t: 16, b: 38 } });
    const short = (t) => Math.max(0, 9 - Math.abs(t - 0.1) * 90);
    const long = (t) => Math.max(0, 1.8 - Math.abs(t - 0.5) * 3.6);
    return c.wrap(c.axes({ xlabel: "time (s)", ylabel: "force (kN)", origin: false, xticks: [[0], [0.25], [0.5], [0.75], [1]], yticks: [[0], [5], [9, "9"]] }) + c.area(short, 0, 0.2, "fg-fill-b") + c.area(long, 0, 1, "fg-fill-c") + c.curve(short, "fg-b", { from: 0, to: 0.2 }) + c.curve(long, "fg-c", { from: 0, to: 1 }) +
      c.text(0.24, 8.5, "stop in 0.1 s: peak force 9 kN", label("fg-tb", "start", 12)) + c.text(0.6, 3.2, "stop in 0.5 s (airbag): peak 1.8 kN", label("fg-tc", "start", 12)) + c.text(0.99, 9.4, "area = impulse = Δp = 900 N·s in both", label("fg-t", "end", 12)),
      "Force against time for a short, hard stop and a long, gentle stop with the same area under each curve, the impulse");
  })();
  FIGURES["momentum-collisions"] = [
    { section: "Key ideas", caption: "In a collision the total momentum is the same before and after, even though kinetic energy is lost.", svg: collisionFig },
    { section: "Worked examples", caption: "The same impulse over a longer time means a smaller force: the idea behind airbags and crumple zones.", svg: impulseFig },
  ];

  const torqueFig = (() => {
    const px = 100, py = 150, L = 200, phi = rad(60), tipx = px + L, tipy = py;
    const fx = tipx + 60 * Math.cos(-phi), fy = tipy + 60 * Math.sin(-phi);
    return FG.svg(
      circle(px, py, 8, "fg-solid-a") + rect(px, py - 7, L, 14, "fg-fill-a", 6) + text(px, py + 30, "pivot", label("fg-tm", "middle", 11)) +
      arrow(tipx, tipy, tipx + 90 * Math.cos(-phi), tipy + 90 * Math.sin(-phi), "fg-b") + text(tipx + 100 * Math.cos(-phi) + 6, tipy + 100 * Math.sin(-phi), "F", label("fg-tb", "start", 15)) +
      line(tipx, tipy, tipx, tipy - 78, "fg-grid", true) + path(`M${tipx + 28},${tipy} A28,28 0 0 0 ${tipx + 28 * Math.cos(-phi)},${tipy + 28 * Math.sin(-phi)}`, "fg-ink") + text(tipx + 42, tipy - 10, "φ", label("fg-t", "middle", 13)) +
      arrow(px, py + 52, tipx, py + 52, "fg-c") + arrow(tipx, py + 52, px, py + 52, "fg-c") + text((px + tipx) / 2, py + 70, "lever arm r", label("fg-tc", "middle", 12)) +
      text(380, 70, "τ = r F sin φ", label("fg-ta", "end", 15)) + text(380, 94, "only the part of F perpendicular", label("fg-tm", "end", 11)) + text(380, 110, "to r turns the bar", label("fg-tm", "end", 11)) + text(380, 140, "τ = I α", label("fg-t", "end", 14)),
      "A force applied at the end of a lever arm at an angle phi, producing a torque about the pivot", { w: 480, h: 240 });
  })();
  const inertiaFig = (() => {
    const c = chart({ x: [0, 5], y: [0, 1.15], pad: { l: 52, r: 16, t: 16, b: 50 } });
    const items = [["hoop", 1, "fg-fill-b"], ["solid disk", 0.5, "fg-fill-a"], ["solid sphere", 0.4, "fg-fill-c"], ["thin rod (center)", 1 / 12, "fg-fill-d"]];
    let inner = "";
    items.forEach(([n, v, cls], i) => { inner += c.rect(i + 0.55, 0, i + 1.45, v, cls) + c.text(i + 1, v + 0.06, v.toFixed(2).replace(/0+$/, "").replace(/\.$/, ""), label("fg-t", "middle", 12)) + c.text(i + 1, -0.1, n, label("fg-tm", "middle", 11)); });
    return c.wrap(c.axes({ ylabel: "I / (M R²)", origin: false }) + inner + c.text(4.95, 1.1, "mass farther out = larger I", label("fg-ta", "end", 12)) + c.text(4.95, 0.97, "rolling race on an incline:", label("fg-tm", "end", 11)) + c.text(4.95, 0.87, "smaller I/(MR²) wins", label("fg-tm", "end", 11)),
      "A bar chart of the moment of inertia divided by M R squared for a hoop, a solid disk, a solid sphere and a thin rod");
  })();
  FIGURES["rotational-motion"] = [
    { section: "Key ideas", caption: "Torque is force times lever arm times the sine of the angle between them.", svg: torqueFig },
    { section: "Worked examples", caption: "The more mass sits far from the axis, the larger the moment of inertia, and the slower an object rolls down a ramp.", svg: inertiaFig },
  ];

  const pvFig = (() => {
    const c = chart({ x: [0.5, 5], y: [0, 6], pad: { l: 44, r: 16, t: 16, b: 38 } });
    const iso = (V) => 4 / V, adi = (V) => 4 / Math.pow(V, 1.4) * Math.pow(1.5, 0.4);
    return c.wrap(c.axes({ xlabel: "volume V", ylabel: "pressure P", origin: false }) + c.curve(iso, "fg-a", { from: 0.7, to: 4.8 }) + c.curve((V) => 2.6 / Math.pow(V / 1.4, 1.4), "fg-b", { from: 0.9, to: 4.8 }) +
      c.line(1.5, 0, 1.5, 4 / 1.5, "fg-grid", true) + c.line(3.5, 0, 3.5, 4 / 3.5, "fg-grid", true) + c.area(iso, 1.5, 3.5, "fg-fill-a", { base: () => 0 }) +
      c.text(4.9, 1.5, "isothermal: PV = const", label("fg-ta", "end", 12)) + c.text(4.9, 0.7, "adiabatic: falls faster (Q = 0)", label("fg-tb", "end", 12)) + c.text(2.4, 0.6, "work = area under the curve", label("fg-t", "middle", 11)),
      "A pressure-volume diagram with an isothermal curve and a steeper adiabatic curve, and the area under a curve as the work done");
  })();
  const engineFig = FG.svg(
    rect(150, 20, 180, 46, "fg-fill-b", 8) + text(240, 48, "Hot reservoir  T_h", label("fg-tb", "middle", 14)) +
    arrow(240, 68, 240, 108, "fg-b") + text(262, 92, "Q_h", label("fg-tb", "start", 14)) +
    rect(170, 110, 140, 60, "fg-fill-a", 10) + text(240, 146, "Engine", label("fg-ta", "middle", 15)) +
    arrow(310, 138, 400, 138, "fg-c") + text(405, 142, "work W", label("fg-tc", "start", 14)) +
    arrow(240, 172, 240, 212, "fg-a") + text(262, 196, "Q_c", label("fg-ta", "start", 14)) +
    rect(150, 214, 180, 46, "fg-fill-a", 8) + text(240, 242, "Cold reservoir  T_c", label("fg-ta", "middle", 14)) +
    text(100, 120, "e = W / Q_h", label("fg-t", "end", 13)) + text(100, 142, "= 1 − Q_c / Q_h", label("fg-t", "end", 12)) + text(100, 172, "Carnot: 1 − T_c/T_h", label("fg-tm", "end", 12)),
    "A heat engine taking heat from a hot reservoir, turning part of it into work and rejecting the rest to a cold reservoir", { w: 480, h: 272 });
  FIGURES.thermodynamics = [
    { section: "Key ideas", caption: "On a PV diagram, the area under the path is the work the gas does.", svg: pvFig },
    { section: "Worked examples", caption: "A heat engine can only turn part of the heat it takes in into work; the rest must be rejected to a cold reservoir.", svg: engineFig },
  ];

  const dipole = (() => {
    const cx = 240, cy = 120, d = 80;
    let inner = "";
    // field lines run from the positive charge (left) to the negative charge (right)
    const arc = (h) => path(`M${cx - d + 14},${cy - 4} C${cx - d + 60},${cy - h} ${cx + d - 60},${cy - h} ${cx + d - 14},${cy - 4}`, "fg-a");
    const arc2 = (h) => path(`M${cx - d + 14},${cy + 4} C${cx - d + 60},${cy + h} ${cx + d - 60},${cy + h} ${cx + d - 14},${cy + 4}`, "fg-a");
    inner += arc(40) + arc(80) + arc(120) + arc2(40) + arc2(80) + arc2(120) + line(cx - d + 14, cy, cx + d - 14, cy, "fg-a");
    inner += path(`M${cx - d - 14},${cy - 6} C${cx - d - 70},${cy - 100} ${cx - d - 120},${cy - 70} ${cx - d - 120},${cy - 50}`, "fg-a") + path(`M${cx - d - 14},${cy + 6} C${cx - d - 70},${cy + 100} ${cx - d - 120},${cy + 70} ${cx - d - 120},${cy + 50}`, "fg-a") + line(cx - d - 14, cy, cx - d - 90, cy, "fg-a") +
      circle(cx - d, cy, 14, "fg-fill-b") + text(cx - d, cy + 6, "+", label("fg-t", "middle", 20)) + circle(cx + d, cy, 14, "fg-fill-a") + text(cx + d, cy + 6, "−", label("fg-t", "middle", 20)) +
      text(240, 245, "Field lines leave + charges and end on − charges; they never cross", label("fg-tm", "middle", 12)) + text(240, 22, "Electric dipole: equal and opposite charges", label("fg-ta", "middle", 13));
    return FG.svg(inner, "Electric field lines of a positive and a negative charge, curving from the positive charge to the negative one", { w: 480, h: 256 });
  })();
  const inverseSq = (() => {
    const c = chart({ x: [0, 5], y: [0, 5], pad: { l: 44, r: 16, t: 16, b: 38 } });
    return c.wrap(c.axes({ xlabel: "distance r (m)", ylabel: "E (N/C)", origin: false, xticks: [[1], [2], [3], [4]], yticks: [[1], [4]] }) + c.curve((r) => 4 / (r * r), "fg-a", { from: 0.8, to: 5 }) + c.point(1, 4) + c.point(2, 1) +
      c.text(1.1, 4.3, "r = 1: E = 4", label("fg-tm", "start", 11)) + c.text(2.1, 1.35, "r = 2: E = 1 (¼ as strong)", label("fg-tm", "start", 11)) + c.text(4.95, 4.5, "E = k q / r²", label("fg-ta", "end", 14)) + c.text(4.95, 3.9, "doubling the distance", label("fg-t", "end", 11)) + c.text(4.95, 3.55, "quarters the field", label("fg-t", "end", 11)),
      "The electric field of a point charge falling off with the square of the distance");
  })();
  FIGURES["electric-fields"] = [
    { section: "Key ideas", caption: "Field lines show the direction of the force on a positive test charge.", svg: dipole },
    { section: "Worked examples", caption: "The inverse-square law: twice as far means a quarter of the field.", svg: inverseSq },
  ];
})();
