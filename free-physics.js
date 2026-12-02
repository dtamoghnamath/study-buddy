// Free-response questions: physics.

Object.assign(FREE_RESPONSE, {
  kinematics: [
    fr(
      "Derive $v^2=v_0^2+2a\\,\\Delta x$ for constant acceleration, starting from $v=v_0+at$ and $\\Delta x=v_0t+\\tfrac12at^2$ and eliminating time.",
      "From $v=v_0+at$, $t=\\dfrac{v-v_0}a$. Substitute into the displacement equation:",
      "$$\\Delta x=v_0\\frac{v-v_0}a+\\frac12a\\frac{(v-v_0)^2}{a^2}=\\frac{(v-v_0)\\big(2v_0+(v-v_0)\\big)}{2a}=\\frac{(v-v_0)(v+v_0)}{2a}=\\frac{v^2-v_0^2}{2a}.$$",
      "Multiplying by $2a$ gives $v^2-v_0^2=2a\\,\\Delta x$, that is $v^2=v_0^2+2a\\,\\Delta x$.",
    ),
    fr(
      "Show that a projectile launched at speed $v_0$ and angle $\\theta$ over level ground has range $R=\\dfrac{v_0^2\\sin2\\theta}g$, and explain why $45^\\circ$ gives the largest range.",
      "The vertical motion is $y=v_0\\sin\\theta\\,t-\\frac12gt^2$. It returns to the ground when $t(v_0\\sin\\theta-\\frac12gt)=0$, so the flight time is $T=\\frac{2v_0\\sin\\theta}g$.",
      "The horizontal speed is constant, $v_0\\cos\\theta$, so $R=v_0\\cos\\theta\\cdot T=\\frac{2v_0^2\\sin\\theta\\cos\\theta}g=\\frac{v_0^2\\sin2\\theta}g$.",
      "For fixed $v_0$, $R$ is largest when $\\sin2\\theta=1$, that is $2\\theta=90^\\circ$, so $\\theta=45^\\circ$ (ignoring air resistance).",
    ),
  ],
  "newtons-laws": [
    fr(
      "Two masses $m_1>m_2$ hang from a light string over a frictionless, massless pulley (an Atwood machine). Derive their acceleration and the tension in the string.",
      "Take the direction of motion of $m_1$ (downward) as positive for both. Newton's second law gives $m_1g-T=m_1a$ for the heavier mass and $T-m_2g=m_2a$ for the lighter one. The same $T$ acts on both because the string and pulley are ideal.",
      "Adding the equations eliminates $T$: $(m_1-m_2)g=(m_1+m_2)a$, so $a=\\dfrac{m_1-m_2}{m_1+m_2}\\,g$.",
      "Substituting back, $T=m_2(g+a)=\\dfrac{2m_1m_2}{m_1+m_2}\\,g$. Check: if $m_1=m_2$ then $a=0$ and $T=mg$.",
    ),
    fr(
      "A rocket of instantaneous mass $M$ expels exhaust at a rate of $\\mu$ kilograms per second at speed $u$ relative to the rocket. Use Newton's second and third laws to find its acceleration far from any gravity, and explain why it works in empty space.",
      "In time $\\Delta t$ the rocket pushes a mass $\\mu\\Delta t$ of gas backward, changing the gas's velocity by $u$. The force on the gas is $\\frac{\\mu\\Delta t\\cdot u}{\\Delta t}=\\mu u$ (backward).",
      "By Newton's third law the gas pushes the rocket forward with an equal force $\\mu u$ (the thrust). Newton's second law then gives $Ma=\\mu u$, so $a=\\dfrac{\\mu u}M$.",
      "The rocket does not push against the surrounding air. The interaction is between the rocket and its own exhaust, so it works in vacuum. The acceleration grows as the rocket loses mass.",
    ),
  ],
  "work-energy": [
    fr(
      "Prove the work-energy theorem $W_{\\text{net}}=\\Delta K$ for a constant net force acting along a straight line.",
      "The net force gives acceleration $a=\\frac{F}{m}$, and the work done over displacement $\\Delta x$ is $W=F\\Delta x=ma\\,\\Delta x$.",
      "For constant acceleration, $v^2=v_0^2+2a\\Delta x$, so $a\\Delta x=\\frac{v^2-v_0^2}2$.",
      "Therefore $W=m\\cdot\\frac{v^2-v_0^2}2=\\frac12mv^2-\\frac12mv_0^2=\\Delta K$.",
    ),
    fr(
      "A ball is released from rest at height $h$ and slides down a frictionless ramp of any shape to the ground. Use energy conservation to find its speed at the bottom, and explain why the shape of the ramp does not matter.",
      "Only gravity does work: the normal force is always perpendicular to the motion, so it does no work. Mechanical energy is conserved: $mgh+0=0+\\frac12mv^2$.",
      "Solving, $v=\\sqrt{2gh}$.",
      "The result depends only on the height difference because the work done by gravity depends only on the change in height, not on the path (gravity is a conservative force). A steeper or curvier ramp changes the time taken but not the final speed.",
    ),
  ],
  "momentum-collisions": [
    fr(
      "Prove that in a perfectly elastic head-on collision between masses $m_1$ and $m_2$, the relative speed of approach equals the relative speed of separation.",
      "Let initial velocities be $u_1,u_2$ and final velocities $v_1,v_2$. Momentum conservation: $m_1(u_1-v_1)=m_2(v_2-u_2)$. Kinetic energy conservation: $m_1(u_1^2-v_1^2)=m_2(v_2^2-u_2^2)$.",
      "Factor the second equation: $m_1(u_1-v_1)(u_1+v_1)=m_2(v_2-u_2)(v_2+u_2)$.",
      "Divide it by the first equation (valid when the velocities change): $u_1+v_1=v_2+u_2$, so $u_1-u_2=v_2-v_1$. The approach speed equals the separation speed.",
    ),
    fr(
      "A $2\\ \\text{kg}$ cart moving at $3\\ \\text{m/s}$ collides with a $1\\ \\text{kg}$ cart at rest, and they stick together. Find the final speed and the fraction of kinetic energy lost.",
      "Momentum is conserved: $2(3)+1(0)=(2+1)v$, so $v=2\\ \\text{m/s}$.",
      "Initial kinetic energy: $\\frac12(2)(3)^2=9\\ \\text{J}$. Final: $\\frac12(3)(2)^2=6\\ \\text{J}$.",
      "The energy lost is $3\\ \\text{J}$, which is $\\frac13$ of the initial kinetic energy. It goes into deformation, heat and sound, as in any perfectly inelastic collision.",
    ),
  ],
  circuits: [
    fr(
      "Derive the formula $R_{\\text{eq}}=\\dfrac{R_1R_2}{R_1+R_2}$ for two resistors in parallel from Ohm's law and Kirchhoff's current law.",
      "Both resistors have the same voltage $V$ across them. By Ohm's law the currents are $I_1=\\frac V{R_1}$ and $I_2=\\frac V{R_2}$.",
      "Kirchhoff's current law says the total current is $I=I_1+I_2=V\\left(\\frac1{R_1}+\\frac1{R_2}\\right)$.",
      "The equivalent resistance satisfies $V=IR_{\\text{eq}}$, so $\\frac1{R_{\\text{eq}}}=\\frac1{R_1}+\\frac1{R_2}=\\frac{R_1+R_2}{R_1R_2}$, which gives $R_{\\text{eq}}=\\frac{R_1R_2}{R_1+R_2}$.",
    ),
    fr(
      "A $12\\ \\text{V}$ battery is connected to $R_1=4\\ \\Omega$ in series with a parallel pair $R_2=6\\ \\Omega$ and $R_3=3\\ \\Omega$. Find the total current and the power dissipated in each resistor, and check energy conservation.",
      "The parallel pair has $R_{23}=\\frac{6\\cdot3}{6+3}=2\\ \\Omega$, so the total resistance is $4+2=6\\ \\Omega$ and the current is $I=\\frac{12}6=2\\ \\text{A}$.",
      "Across $R_1$: $P_1=I^2R_1=4\\cdot4=16\\ \\text{W}$. The voltage across the parallel pair is $2\\cdot2=4\\ \\text{V}$, so $P_2=\\frac{4^2}6=\\frac83\\ \\text{W}$ and $P_3=\\frac{4^2}3=\\frac{16}3\\ \\text{W}$.",
      "The total is $16+\\frac83+\\frac{16}3=24\\ \\text{W}$, which equals the battery's output $IV=2\\cdot12=24\\ \\text{W}$.",
    ),
  ],
  waves: [
    fr(
      "Show that the traveling wave $y(x,t)=A\\sin(kx-\\omega t)$ satisfies the wave equation $\\dfrac{\\partial^2y}{\\partial t^2}=v^2\\dfrac{\\partial^2y}{\\partial x^2}$ with $v=\\dfrac\\omega k$.",
      "Differentiate in time: $\\frac{\\partial y}{\\partial t}=-A\\omega\\cos(kx-\\omega t)$, then $\\frac{\\partial^2y}{\\partial t^2}=-A\\omega^2\\sin(kx-\\omega t)=-\\omega^2y$.",
      "Differentiate in space: $\\frac{\\partial^2y}{\\partial x^2}=-Ak^2\\sin(kx-\\omega t)=-k^2y$.",
      "So $\\frac{\\partial^2y}{\\partial t^2}=\\frac{\\omega^2}{k^2}\\frac{\\partial^2y}{\\partial x^2}$, which is the wave equation with $v=\\frac\\omega k$. Since $\\omega=2\\pi f$ and $k=\\frac{2\\pi}\\lambda$, this is $v=f\\lambda$.",
    ),
    fr(
      "Two sound waves of equal amplitude and nearby frequencies $f_1$ and $f_2$ are heard together. Use the sum-to-product identity to derive the beat frequency.",
      "Add the waves at a fixed point: $\\sin(2\\pi f_1t)+\\sin(2\\pi f_2t)=2\\sin\\big(\\pi(f_1+f_2)t\\big)\\cos\\big(\\pi(f_1-f_2)t\\big)$.",
      "This is a fast oscillation at the average frequency $\\frac{f_1+f_2}2$ whose amplitude is multiplied by the slowly varying factor $\\cos\\big(\\pi(f_1-f_2)t\\big)$.",
      "Loudness depends on the size of the amplitude, which peaks whenever $|\\cos|=1$. That happens $|f_1-f_2|$ times per second, so the beat frequency is $|f_1-f_2|$.",
    ),
  ],
  "rotational-motion": [
    fr(
      "Derive the moment of inertia of a uniform thin rod of mass $M$ and length $L$ about an axis through its center, perpendicular to the rod, by integrating.",
      "Place the rod along the $x$-axis from $-\\frac L2$ to $\\frac L2$. Its mass per unit length is $\\lambda=\\frac ML$, so a piece of length $dx$ has mass $dm=\\frac ML\\,dx$.",
      "$$I=\\int x^2\\,dm=\\frac ML\\int_{-L/2}^{L/2}x^2\\,dx=\\frac ML\\cdot\\frac23\\left(\\frac L2\\right)^3=\\frac ML\\cdot\\frac{L^3}{12}.$$",
      "So $I=\\frac1{12}ML^2$. (About one end, the parallel-axis theorem gives $\\frac1{12}ML^2+M\\left(\\frac L2\\right)^2=\\frac13ML^2$.)",
    ),
    fr(
      "A skater spinning at $2$ revolutions per second with moment of inertia $4\\ \\text{kg m}^2$ pulls in her arms so that her moment of inertia becomes $1.5\\ \\text{kg m}^2$. Find the new rotation rate and compare the kinetic energies. Where does the extra energy come from?",
      "There is no external torque about the vertical axis, so angular momentum is conserved: $I_1\\omega_1=I_2\\omega_2$. Then $\\omega_2=\\omega_1\\frac{I_1}{I_2}=2\\cdot\\frac{4}{1.5}\\approx5.33$ revolutions per second.",
      "Rotational kinetic energy $K=\\frac12I\\omega^2=\\frac{L^2}{2I}$, so $\\frac{K_2}{K_1}=\\frac{I_1}{I_2}=\\frac4{1.5}\\approx2.67$. The kinetic energy increases to about $2.7$ times its original value.",
      "The extra energy comes from the work done by the skater's muscles pulling her arms inward against the outward (centrifugal) tendency of her arms.",
    ),
  ],
  thermodynamics: [
    fr(
      "Prove that for an ideal gas $C_p-C_v=R$ per mole.",
      "At constant volume, no work is done, so $dQ=dU=C_v\\,dT$. For an ideal gas $U$ depends only on $T$, so $dU=C_v\\,dT$ holds for any process.",
      "At constant pressure, the first law gives $dQ=dU+P\\,dV=C_v\\,dT+P\\,dV$. For one mole, $PV=RT$, so at constant $P$, $P\\,dV=R\\,dT$.",
      "Therefore $C_p\\,dT=C_v\\,dT+R\\,dT$, so $C_p=C_v+R$.",
    ),
    fr(
      "Calculate the entropy change of one mole of ideal gas that expands reversibly and isothermally to twice its volume. Explain what happens to the entropy of the surroundings.",
      "For an isothermal ideal-gas expansion, $\\Delta U=0$, so the heat absorbed equals the work done: $Q=\\int P\\,dV=RT\\ln\\frac{V_2}{V_1}$.",
      "For a reversible process $\\Delta S=\\frac QT=R\\ln\\frac{V_2}{V_1}=R\\ln2\\approx5.76\\ \\text{J/K}$.",
      "In a reversible process the surroundings supply the heat $Q$ at the same temperature, so their entropy changes by $-R\\ln2$. The total entropy change of the universe is zero, as it must be for a reversible process.",
    ),
  ],
  "electric-fields": [
    fr(
      "Use Gauss's law to derive the electric field of an infinite uniformly charged plane with surface charge density $\\sigma$.",
      "By symmetry the field is perpendicular to the plane and has the same magnitude $E$ at equal distances on either side. Use a cylindrical Gaussian surface of cross-section $A$ that straddles the plane.",
      "The flux goes through the two end caps only (the field is parallel to the curved side): $\\Phi=2EA$. The enclosed charge is $\\sigma A$.",
      "Gauss's law, $\\Phi=\\frac{q_{\\text{enc}}}{\\varepsilon_0}$, gives $2EA=\\frac{\\sigma A}{\\varepsilon_0}$, so $E=\\frac\\sigma{2\\varepsilon_0}$, independent of the distance from the plane.",
    ),
    fr(
      "Derive the energy stored in a capacitor, $U=\\tfrac12CV^2$, by computing the work needed to build up the charge.",
      "When the capacitor holds charge $q$, the voltage across it is $v=\\frac qC$. Moving a small extra charge $dq$ across costs work $dW=v\\,dq=\\frac qC\\,dq$.",
      "Charging from $0$ to $Q$: $U=\\int_0^Q\\frac qC\\,dq=\\frac{Q^2}{2C}$.",
      "Using $Q=CV$, this is $U=\\frac{(CV)^2}{2C}=\\frac12CV^2$. Equivalent forms are $\\frac12QV$ and $\\frac{Q^2}{2C}$.",
    ),
  ],
  "magnetism-induction": [
    fr(
      "Derive the motional emf $\\mathcal E=BLv$ for a conducting rod of length $L$ moving at speed $v$ perpendicular to a uniform magnetic field $B$, first from the Lorentz force and then from Faraday's law.",
      "Lorentz force: charges in the rod move with velocity $v$ and feel $F=qvB$ along the rod. This is equivalent to an electric field $E=vB$ along the rod, so the potential difference between its ends is $\\mathcal E=EL=BLv$.",
      "Faraday's law: let the rod slide along rails so that the enclosed area grows as $dA=Lv\\,dt$. The flux $\\Phi=BA$ changes at rate $\\frac{d\\Phi}{dt}=BLv$.",
      "Faraday's law, $|\\mathcal E|=\\left|\\frac{d\\Phi}{dt}\\right|$, gives the same result $BLv$. Lenz's law gives the direction: the induced current opposes the change in flux.",
    ),
    fr(
      "A circular loop of radius $r$ lies perpendicular to a magnetic field $B(t)=B_0\\sin\\omega t$. Find the induced emf and the times at which it is largest.",
      "The flux through the loop is $\\Phi=B(t)\\cdot\\pi r^2=\\pi r^2B_0\\sin\\omega t$.",
      "Faraday's law: $\\mathcal E=-\\frac{d\\Phi}{dt}=-\\pi r^2B_0\\omega\\cos\\omega t$.",
      "The magnitude is largest, $\\pi r^2B_0\\omega$, when $\\cos\\omega t=\\pm1$, that is when $B=0$ and is changing fastest. The emf is zero when $B$ is at its maximum, because the flux is momentarily constant.",
    ),
  ],
  "gravitation-orbits": [
    fr(
      "Derive Kepler's third law $T^2=\\dfrac{4\\pi^2}{GM}r^3$ for a planet in a circular orbit of radius $r$ around a star of mass $M$.",
      "Gravity provides the centripetal force: $\\frac{GMm}{r^2}=\\frac{mv^2}r$, so $v^2=\\frac{GM}r$.",
      "The orbital period is $T=\\frac{2\\pi r}v$, so $T^2=\\frac{4\\pi^2r^2}{v^2}=\\frac{4\\pi^2r^2\\cdot r}{GM}$.",
      "Hence $T^2=\\frac{4\\pi^2}{GM}r^3$: the square of the period is proportional to the cube of the orbital radius, and the constant depends only on the central mass.",
    ),
    fr(
      "Derive the escape speed from the surface of a planet of mass $M$ and radius $R$, and show that it is $\\sqrt2$ times the speed of a circular orbit just above the surface.",
      "To escape, the object needs total energy at least $0$ at infinity. At the surface the total energy is $\\frac12mv^2-\\frac{GMm}R$. Setting it equal to $0$ gives $v_{\\text{esc}}=\\sqrt{\\frac{2GM}R}$.",
      "For a circular orbit near the surface, $\\frac{mv^2}R=\\frac{GMm}{R^2}$ gives $v_{\\text{circ}}=\\sqrt{\\frac{GM}R}$.",
      "The ratio is $\\frac{v_{\\text{esc}}}{v_{\\text{circ}}}=\\sqrt2$. For Earth, $v_{\\text{circ}}\\approx7.9\\ \\text{km/s}$ and $v_{\\text{esc}}\\approx11.2\\ \\text{km/s}$.",
    ),
  ],
  "quantum-mechanics": [
    fr(
      "A particle of mass $m$ is confined to an infinite square well of width $L$. Starting from the requirement that the wave function vanishes at the walls, derive the allowed energies $E_n=\\dfrac{n^2\\pi^2\\hbar^2}{2mL^2}$.",
      "Inside the well the potential is zero, so the Schrodinger equation is $-\\frac{\\hbar^2}{2m}\\psi''=E\\psi$, with solutions $\\psi=A\\sin kx+B\\cos kx$ where $k=\\frac{\\sqrt{2mE}}\\hbar$.",
      "The condition $\\psi(0)=0$ forces $B=0$. The condition $\\psi(L)=0$ requires $\\sin kL=0$, so $kL=n\\pi$ for $n=1,2,3,\\dots$ (the case $n=0$ gives $\\psi=0$, which is no particle).",
      "Then $E=\\frac{\\hbar^2k^2}{2m}=\\frac{n^2\\pi^2\\hbar^2}{2mL^2}$. The energy is quantized because only whole numbers of half-wavelengths fit in the well.",
    ),
    fr(
      "Use the uncertainty principle $\\Delta x\\,\\Delta p\\ge\\frac\\hbar2$ to estimate the minimum kinetic energy of an electron confined to a region of size $0.1\\ \\text{nm}$ (about an atom). Give the answer in electron-volts.",
      "Take $\\Delta x\\approx10^{-10}\\ \\text{m}$. Then $\\Delta p\\ge\\frac{\\hbar}{2\\Delta x}=\\frac{1.05\\times10^{-34}}{2\\times10^{-10}}\\approx5.3\\times10^{-25}\\ \\text{kg m/s}$.",
      "The kinetic energy is at least about $\\frac{(\\Delta p)^2}{2m}=\\frac{(5.3\\times10^{-25})^2}{2(9.11\\times10^{-31})}\\approx1.5\\times10^{-19}\\ \\text{J}$.",
      "Dividing by $1.6\\times10^{-19}\\ \\text{J/eV}$ gives about $1\\ \\text{eV}$, of the same order as atomic energies (hydrogen's ground state is $13.6\\ \\text{eV}$). Confinement forces a large momentum, which is why atoms do not collapse.",
    ),
  ],
  "special-relativity": [
    fr(
      "Derive the time dilation formula $\\Delta t=\\gamma\\,\\Delta t_0$ using a light clock, where $\\gamma=\\frac1{\\sqrt{1-v^2/c^2}}$.",
      "A light clock has a pulse bouncing between two mirrors a distance $d$ apart. In its rest frame one tick takes $\\Delta t_0=\\frac{2d}c$.",
      "In a frame where the clock moves at speed $v$ perpendicular to the mirror separation, the pulse travels a longer diagonal path. In time $\\Delta t$ the clock moves $v\\Delta t$, so each half-trip has length $\\sqrt{d^2+\\left(\\frac{v\\Delta t}2\\right)^2}$, and $c\\Delta t=2\\sqrt{d^2+\\left(\\frac{v\\Delta t}2\\right)^2}$.",
      "Squaring: $c^2\\Delta t^2=4d^2+v^2\\Delta t^2$, so $\\Delta t^2(c^2-v^2)=4d^2$ and $\\Delta t=\\frac{2d/c}{\\sqrt{1-v^2/c^2}}=\\gamma\\Delta t_0$. The speed of light is the same in both frames, so the moving clock ticks more slowly.",
    ),
    fr(
      "A muon has a mean lifetime of $2.2\\ \\mu\\text{s}$ at rest. How far does it travel, on average, in the lab if it moves at $0.99c$? Compare with the non-relativistic estimate.",
      "$\\gamma=\\frac1{\\sqrt{1-0.99^2}}=\\frac1{\\sqrt{0.0199}}\\approx7.09$.",
      "The lifetime in the lab frame is $\\gamma\\cdot2.2\\ \\mu\\text{s}\\approx15.6\\ \\mu\\text{s}$, so the distance is about $0.99\\cdot3\\times10^8\\cdot15.6\\times10^{-6}\\approx4.6\\ \\text{km}$.",
      "Without relativity the distance would be only $0.99\\cdot3\\times10^8\\cdot2.2\\times10^{-6}\\approx650\\ \\text{m}$, far too short for muons made in the upper atmosphere to reach the ground. The observed muons at the surface confirm time dilation.",
    ),
  ],
});
