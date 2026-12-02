// Free-response questions for guides added after the first library (batch 84: mathematics, undergraduate, Complex analysis).

(() => {
  Object.assign(FREE_RESPONSE, {
    "analytic-functions-cauchy-riemann-equations-harmonic-conjugates-complex-exponential-logarithm": [
      fr(
        "(a) State the Cauchy-Riemann equations and derive them from the definition of the complex derivative. (b) Show that $f(z)=z^2$ is analytic and find $f'(1+i)$. (c) Show that $f(z)=\\bar z$ is not.",
        "**(a)** Let $h\\to0$ along the real axis: $f'=u_x+iv_x$. Along the imaginary axis $h=ik$: $f'=v_y-iu_y$. Equating real and imaginary parts, $u_x=v_y$ and $u_y=-v_x$.",
        "**(b)** $u=x^2-y^2$, $v=2xy$: $u_x=2x=v_y$ and $u_y=-2y=-v_x$ everywhere. $f'(z)=2z$, so $f'(1+i)=2+2i$.",
        "**(c)** $u=x$, $v=-y$ gives $u_x=1\\ne-1=v_y$. Equivalently the difference quotient is $1$ along the real axis and $-1$ along the imaginary axis.",
      ),
      fr(
        "(a) Find a harmonic conjugate of $u=x^3-3xy^2$ and identify the analytic function. (b) Compute $\\operatorname{Log}(1+i)$ and explain why the logarithm needs a branch cut. (c) What does a conformal map do to angles, and where can it fail?",
        "**(a)** $v_y=u_x=3x^2-3y^2$ gives $v=3x^2y-y^3+g(x)$; $v_x=-u_y=6xy$ forces $g'=0$. So $v=3x^2y-y^3$ and $f=z^3=u+iv$.",
        "**(b)** $\\operatorname{Log}(1+i)=\\ln\\sqrt2+\\frac{i\\pi}4$. The argument increases by $2\\pi$ around the origin, so no continuous single-valued argument exists on a region enclosing $0$; we cut along the negative real axis.",
        "**(c)** If $f'(z_0)\\ne0$ it preserves angles (rotating by $\\arg f'(z_0)$, scaling by $|f'(z_0)|$). It fails at critical points where $f'(z_0)=0$, e.g. $z^2$ at $0$, where angles are doubled.",
      ),
    ],
    "contour-integrals-cauchys-theorem-integral-formula-liouville-fundamental-theorem-algebra": [
      fr(
        "(a) Compute $\\oint_{|z|=1}z^n\\,dz$ for every integer $n$. (b) Compute $\\oint_{|z|=1}\\bar z\\,dz$ and explain why it differs from $\\oint z^2\\,dz$. (c) Compute $\\int_0^{1+i}z^2\\,dz$.",
        "**(a)** With $z=e^{it}$: $\\int_0^{2\\pi}ie^{i(n+1)t}dt$, which is $2\\pi i$ for $n=-1$ and $0$ otherwise.",
        "**(b)** On the circle $\\bar z=\\frac1z$, so the integral is $2\\pi i$. $\\bar z$ is not analytic, so Cauchy's theorem does not apply, whereas $z^2$ is analytic and gives $0$.",
        "**(c)** $\\frac{(1+i)^3}3=\\frac{-2+2i}3$, independent of the path.",
      ),
      fr(
        "(a) State Cauchy's integral formula for $f$ and its derivatives. (b) Evaluate $\\oint_{|z|=2}\\frac{e^z}{z-1}\\,dz$ and $\\oint_{|z|=1}\\frac{e^z}{z^3}\\,dz$. (c) Prove the fundamental theorem of algebra from Liouville's theorem.",
        "**(a)** $f(a)=\\frac1{2\\pi i}\\oint\\frac{f(z)}{z-a}\\,dz$ and $f^{(n)}(a)=\\frac{n!}{2\\pi i}\\oint\\frac{f(z)}{(z-a)^{n+1}}\\,dz$.",
        "**(b)** $2\\pi ie\\approx17.08i$ and $\\frac{2\\pi i}{2!}\\cdot1=\\pi i$.",
        "**(c)** If a nonconstant polynomial $p$ had no root, $\\frac1p$ would be entire and bounded (it tends to $0$ at infinity), hence constant by Liouville, contradicting that $p$ is nonconstant. So $p$ has a root in $\\mathbb C$.",
      ),
    ],
    "laurent-series-singularities-poles-essential-removable-annulus-expansions": [
      fr(
        "(a) Find the Laurent series of $\\frac1{z(z-1)}$ for $0<|z|<1$ and for $|z|>1$. (b) What is the residue at $0$? (c) Why do the two series differ?",
        "**(a)** $\\frac1{z(z-1)}=\\frac1{z-1}-\\frac1z$. For $0<|z|<1$: $-\\frac1z-1-z-z^2-\\cdots$. For $|z|>1$: $\\frac1{z^2}+\\frac1{z^3}+\\cdots$.",
        "**(b)** In $0<|z|<1$ the coefficient of $\\frac1z$ is $-1$, so $\\operatorname{Res}(f,0)=-1$.",
        "**(c)** A Laurent series is unique only within a given annulus; the function has singularities at $0$ and $1$, so the regions $0<|z|<1$ and $|z|>1$ are different annuli with different expansions.",
      ),
      fr(
        "(a) Classify the singularity at $0$ of $\\frac{\\sin z}z$, $\\frac{\\sin z}{z^3}$ and $e^{1/z}$. (b) Find the residue of each. (c) Why is the radius of convergence of the Taylor series of $\\frac1{1+z^2}$ at $0$ equal to $1$?",
        "**(a)** Removable; pole of order $2$; essential.",
        "**(b)** The residues are $0$, $0$ (the series is $\\frac1{z^2}-\\frac16+\\cdots$) and $1$ (the series is $\\sum\\frac1{n!z^n}$).",
        "**(c)** The singularities $\\pm i$ are at distance $1$ from $0$, and the series $\\sum(-1)^nz^{2n}$ diverges at $|z|=1$; a power series converges exactly up to the nearest singularity.",
      ),
    ],
    "residue-theorem-computing-residues-real-integrals-trigonometric-integrals-jordans-lemma": [
      fr(
        "(a) State the residue theorem. (b) Compute $\\oint_{|z|=2}\\frac{dz}{z^2+1}$ and $\\oint_{|z|=1/2}\\frac{dz}{z(z-1)}$. (c) Find the residue of $\\frac{e^z}{(z-1)^2}$ at $z=1$.",
        "**(a)** $\\oint_Cf\\,dz=2\\pi i\\sum\\operatorname{Res}(f,a_k)$ over the singularities inside $C$.",
        "**(b)** The residues of $\\frac1{z^2+1}$ at $\\pm i$ are $\\mp\\frac i2$, which cancel, so the first is $0$. For the second, only $z=0$ is inside, with residue $-1$, giving $-2\\pi i$.",
        "**(c)** It is a double pole: $\\frac d{dz}e^z\\big|_{z=1}=e$.",
      ),
      fr(
        "(a) Evaluate $\\int_{-\\infty}^\\infty\\frac{dx}{x^2+1}$ with a semicircle contour. (b) Evaluate $\\int_0^{2\\pi}\\frac{d\\theta}{2+\\cos\\theta}$. (c) Evaluate $\\int_{-\\infty}^\\infty\\frac{dx}{(x^2+1)^2}$.",
        "**(a)** Close in the upper half-plane; the pole at $i$ has residue $\\frac1{2i}$, so the closed integral is $2\\pi i\\cdot\\frac1{2i}=\\pi$, and the arc contributes at most $\\frac{\\pi R}{R^2-1}\\to0$. The answer is $\\pi$.",
        "**(b)** With $z=e^{i\\theta}$ the integral is $\\oint\\frac{2\\,dz}{i(z^2+4z+1)}$. The only pole inside is $-2+\\sqrt3$, with residue $\\frac1{2\\sqrt3}$, giving $2\\pi i\\cdot\\frac2i\\cdot\\frac1{2\\sqrt3}=\\frac{2\\pi}{\\sqrt3}$.",
        "**(c)** The double pole at $i$ has residue $-\\frac i4$, so the integral is $2\\pi i\\cdot\\left(-\\frac i4\\right)=\\frac\\pi2$.",
      ),
    ],
  });
})();
