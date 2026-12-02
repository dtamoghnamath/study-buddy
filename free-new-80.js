// Free-response questions for guides added after the first library (batch 80: mathematics, undergraduate, Differential equations).

(() => {
  Object.assign(FREE_RESPONSE, {
    "systems-of-linear-odes-eigenvalue-method-complex-repeated-roots-matrix-exponential": [
      fr(
        "(a) Solve $\\mathbf x'=\\begin{pmatrix}1&1\\\\4&1\\end{pmatrix}\\mathbf x$ with $\\mathbf x(0)=(1,0)$. (b) What happens to the solution as $t\\to\\infty$? (c) Which starting points give solutions that decay to the origin?",
        "**(a)** The eigenvalues satisfy $(1-\\lambda)^2=4$, so $\\lambda=3$ with $\\mathbf v=(1,2)$ and $\\lambda=-1$ with $\\mathbf v=(1,-2)$. Solving $c_1(1,2)+c_2(1,-2)=(1,0)$ gives $c_1=c_2=\\frac12$, so $\\mathbf x(t)=\\frac12e^{3t}(1,2)+\\frac12e^{-t}(1,-2)$.",
        "**(b)** The $e^{3t}$ term dominates: the solution grows without bound, ever closer to the direction $(1,2)$.",
        "**(c)** Only starting points on the line spanned by $(1,-2)$, where $c_1=0$, since then only $e^{-t}$ remains.",
      ),
      fr(
        "(a) Convert $y''+3y'+2y=0$ to a first-order system and find its eigenvalues. (b) Solve with $y(0)=1$, $y'(0)=0$. (c) For $\\mathbf x'=\\begin{pmatrix}-1&2\\\\-2&-1\\end{pmatrix}\\mathbf x$ find the eigenvalues and describe the solutions.",
        "**(a)** With $x_1=y$, $x_2=y'$: $\\mathbf x'=\\begin{pmatrix}0&1\\\\-2&-3\\end{pmatrix}\\mathbf x$, characteristic equation $\\lambda^2+3\\lambda+2=0$, so $\\lambda=-1,-2$.",
        "**(b)** $y=c_1e^{-t}+c_2e^{-2t}$ with $c_1+c_2=1$ and $-c_1-2c_2=0$, so $y=2e^{-t}-e^{-2t}$.",
        "**(c)** $\\lambda=-1\\pm2i$. The real solutions are combinations of $e^{-t}(\\cos2t,-\\sin2t)$ and $e^{-t}(\\sin2t,\\cos2t)$: they rotate at rate $2$ while shrinking by $e^{-t}$, a stable spiral.",
      ),
    ],
    "laplace-transforms-solving-initial-value-problems-step-functions-convolution": [
      fr(
        "(a) State the transform of $f'$ and $f''$. (b) Solve $y''+3y'+2y=0$, $y(0)=1$, $y'(0)=0$ by Laplace transforms. (c) Verify the initial conditions.",
        "**(a)** $\\mathcal L\\{f'\\}=sF-f(0)$ and $\\mathcal L\\{f''\\}=s^2F-sf(0)-f'(0)$.",
        "**(b)** $(s^2+3s+2)Y=s+3$, so $Y=\\frac{s+3}{(s+1)(s+2)}=\\frac2{s+1}-\\frac1{s+2}$ and $y=2e^{-t}-e^{-2t}$.",
        "**(c)** $y(0)=2-1=1$ and $y'(0)=-2+2=0$.",
      ),
      fr(
        "(a) Solve $y''+y=1$ with $y(0)=y'(0)=0$. (b) Solve $y'+y=u(t-1)$, $y(0)=0$, and find $y(2)$. (c) What does a pole of $Y(s)$ at $s=-1$ tell you?",
        "**(a)** $(s^2+1)Y=\\frac1s$, so $Y=\\frac1s-\\frac s{s^2+1}$ and $y=1-\\cos t$.",
        "**(b)** $Y=\\frac{e^{-s}}{s(s+1)}=e^{-s}\\left(\\frac1s-\\frac1{s+1}\\right)$, so $y=(1-e^{-(t-1)})u(t-1)$. At $t=2$, $y=1-e^{-1}\\approx0.632$.",
        "**(c)** It contributes a term proportional to $e^{-t}$ to $y(t)$; since the real part is negative, that term decays.",
      ),
    ],
    "phase-planes-equilibria-stability-trace-determinant-classification-linearization": [
      fr(
        "(a) Classify the equilibrium at the origin for $\\begin{pmatrix}1&1\\\\4&1\\end{pmatrix}$, $\\begin{pmatrix}-1&2\\\\-2&-1\\end{pmatrix}$ and $\\begin{pmatrix}-3&1\\\\2&-2\\end{pmatrix}$ using trace and determinant. (b) State which are stable.",
        "**(a)** The first has $\\tau=2$, $\\Delta=-3<0$: a saddle. The second has $\\tau=-2$, $\\Delta=5$, $\\tau^2=4<20$: a spiral. The third has $\\tau=-5$, $\\Delta=4$, $\\tau^2=25>16$: a node.",
        "**(b)** The saddle is unstable. The spiral ($\\tau<0$) and the node ($\\tau<0$) are asymptotically stable.",
      ),
      fr(
        "For $x'=y$, $y'=x-x^3$: (a) find the equilibria and classify them by the Jacobian. (b) Show $H=\\frac{y^2}2-\\frac{x^2}2+\\frac{x^4}4$ is conserved. (c) What does that say about the orbits?",
        "**(a)** The equilibria are $(0,0)$ and $(\\pm1,0)$. The Jacobian is $\\begin{pmatrix}0&1\\\\1-3x^2&0\\end{pmatrix}$. At the origin $\\lambda=\\pm1$: a saddle. At $(\\pm1,0)$, $\\lambda=\\pm i\\sqrt2$: linear centers.",
        "**(b)** $H'=y(x-x^3)+(x^3-x)y=0$.",
        "**(c)** Orbits lie on level curves of $H$. The level $H=0$ is a figure eight through the saddle, and orbits with $-\\frac14<H<0$ are closed loops around $(\\pm1,0)$, so those linear centers are genuine centers.",
      ),
    ],
    "fourier-series-coefficients-convergence-gibbs-phenomenon-parseval": [
      fr(
        "(a) Compute the Fourier coefficients $b_n$ of $f(x)=x$ on $(-\\pi,\\pi)$. (b) Use Parseval's identity to evaluate $\\sum\\frac1{n^2}$. (c) Why are there no cosine terms?",
        "**(a)** $b_n=\\frac1\\pi\\int_{-\\pi}^\\pi x\\sin nx\\,dx=\\frac{2(-1)^{n+1}}n$.",
        "**(b)** $\\frac1\\pi\\int_{-\\pi}^\\pi x^2\\,dx=\\frac{2\\pi^2}3$ and $\\sum b_n^2=4\\sum\\frac1{n^2}$, so $\\sum\\frac1{n^2}=\\frac{\\pi^2}6$.",
        "**(c)** $x$ is odd, so $x\\cos nx$ is odd and its integral over a symmetric interval is $0$.",
      ),
      fr(
        "(a) Find the Fourier series of the square wave $\\operatorname{sign}x$ and use $x=\\frac\\pi2$ to get a series for $\\pi$. (b) To what value does the series converge at $x=0$? (c) Describe the Gibbs phenomenon.",
        "**(a)** $\\operatorname{sign}x\\sim\\frac4\\pi\\sum_{k\\ge0}\\frac{\\sin(2k+1)x}{2k+1}$. At $x=\\frac\\pi2$, $1=\\frac4\\pi\\left(1-\\frac13+\\frac15-\\cdots\\right)$, so $\\frac\\pi4=1-\\frac13+\\frac15-\\cdots$.",
        "**(b)** To $0$, the average of the limits $-1$ and $1$ from the two sides.",
        "**(c)** Near the jump the partial sums overshoot to about $1.179$, which is about $8.95\\%$ of the jump of size $2$. Adding terms moves the overshoot closer to the jump but does not reduce its height.",
      ),
    ],
    "partial-differential-equations-heat-wave-laplace-separation-of-variables": [
      fr(
        "(a) Use separation of variables to find the modes of $u_t=ku_{xx}$ on $[0,L]$ with $u=0$ at both ends. (b) Write the general solution. (c) For $L=\\pi$, $k=1$, $f=x(\\pi-x)$, find the first two nonzero coefficients.",
        "**(a)** With $u=XT$: $X''+\\lambda X=0$, $X(0)=X(L)=0$, so $\\lambda_n=\\left(\\frac{n\\pi}L\\right)^2$ and $X_n=\\sin\\frac{n\\pi x}L$, with $T_n=e^{-k\\lambda_nt}$.",
        "**(b)** $u=\\sum b_ne^{-k(n\\pi/L)^2t}\\sin\\frac{n\\pi x}L$ with $b_n=\\frac2L\\int_0^Lf\\sin\\frac{n\\pi x}L\\,dx$.",
        "**(c)** $b_1=\\frac8\\pi\\approx2.546$, $b_2=0$, and $b_3=\\frac8{27\\pi}\\approx0.0943$ (so the first two nonzero are $b_1$ and $b_3$).",
      ),
      fr(
        "(a) For the wave equation with $f=\\sin x$, $g=0$, use d'Alembert's formula and interpret the result. (b) Verify that $u=\\frac{\\sin x\\sinh(\\pi-y)}{\\sinh\\pi}$ solves Laplace's equation, and give its boundary values. (c) Why can a harmonic function have no interior maximum?",
        "**(a)** $u=\\frac12[\\sin(x-ct)+\\sin(x+ct)]=\\sin x\\cos ct$. Two waves travelling in opposite directions add to a standing wave that oscillates in place with period $\\frac{2\\pi}c$.",
        "**(b)** $u_{xx}=-u$ and $u_{yy}=u$, so $u_{xx}+u_{yy}=0$. At $y=0$, $u=\\sin x$; at $y=\\pi$ and at $x=0,\\pi$, $u=0$.",
        "**(c)** A harmonic function equals its average over every small circle (mean value property). At an interior maximum every nearby average would be smaller than the value, which is a contradiction unless the function is constant.",
      ),
    ],
  });
})();
