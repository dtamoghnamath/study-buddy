// Free-response questions for guides added after the first library (batch 117: mathematics, research, the Langlands program).

(() => {
  Object.assign(FREE_RESPONSE, {
    "automorphic-forms-and-representations-hecke-eigenforms-adelic-gl2-satake-parameters-maass-forms-and-functoriality": [
      fr(
        "(a) Given $\\tau(2)=-24$ and $\\tau(3)=252$, compute $\\tau(6)$. (b) Compute $\\tau(4)$ from the Hecke relation. (c) Check Deligne's bound for $p=2$.",
        "**(a)** Multiplicativity: $\\tau(6)=\\tau(2)\\tau(3)=-24\\cdot252=-6048$.",
        "**(b)** $\\tau(4)=\\tau(2)^2-2^{11}=576-2048=-1472$.",
        "**(c)** $|\\tau(2)|=24\\le2\\cdot2^{11/2}\\approx90.5$ ✓.",
      ),
      fr(
        "(a) State the functional equation of $L(\\Delta,s)$. (b) Find the Satake angle of $\\Delta$ at $p=2$.",
        "**(a)** $(2\\pi)^{-s}\\Gamma(s)L(\\Delta,s)$ is unchanged under $s\\mapsto12-s$ (sign $+1$ since $i^{12}=1$).",
        "**(b)** $2\\cos\\theta=\\tau(2)/2^{11/2}=-24/45.25=-0.530$, so $\\cos\\theta=-0.265$.",
      ),
    ],
    "modularity-and-fermats-last-theorem-wiles-proof-deformation-rings-hecke-algebras-taylor-wiles-patching-and-eisenstein-ideals": [
      fr(
        "(a) Describe the Frey curve and why Ribet's theorem gives a contradiction. (b) Why does the proof switch from $3$ to $5$?",
        "**(a)** A solution $a^p+b^p=c^p$ gives $y^2=x(x-a^p)(x+b^p)$, a semistable curve that is modular by Wiles; Ribet lowers its level to $2$, but $S_2(\\Gamma_0(2))=0$ since $X_0(2)$ has genus $0$.",
        "**(b)** The mod-$3$ representation is handled by Langlands-Tunnell because $GL_2(\\mathbb F_3)$ of order $48$ is solvable; when the mod-$3$ representation is reducible one switches to mod $5$, where $GL_2(\\mathbb F_5)$ has order $480$ and a modular curve argument shows the mod-$5$ representation is irreducible and modular.",
      ),
      fr(
        "(a) Compute the numerator of $(N-1)/12$ for $N=11$ and $N=17$. (b) What does it say?",
        "**(a)** $\\frac{10}{12}=\\frac56$ gives $5$; $\\frac{16}{12}=\\frac43$ gives $4$.",
        "**(b)** Mazur: the cuspidal subgroup of $J_0(N)$ has this order, e.g. $11a1$ has rational torsion of order $5$.",
      ),
    ],
    "the-local-langlands-correspondence-weil-deligne-representations-smooth-representations-of-gl-n-supercuspidals-and-l-factors": [
      fr(
        "(a) Count the cuspidal irreducible representations of $GL_2(\\mathbb F_7)$ and give their dimension. (b) Check that the squares of the dimensions of all irreducible representations add to $|GL_2(\\mathbb F_7)|$.",
        "**(a)** $\\frac{q(q-1)}2=21$ representations, each of dimension $q-1=6$.",
        "**(b)** The dimensions are $1$ ($6$ of them), $7$ ($6$), $8$ ($15$), $6$ ($21$): $6+294+960+756=2016=7\\cdot36\\cdot8$ ✓.",
      ),
      fr(
        "(a) Write the Euler factor of $11a1$ at $p=7$ ($a_7=-2$). (b) Find the Satake angle there.",
        "**(a)** $(1+2\\cdot7^{-s}+7\\cdot7^{-2s})^{-1}$.",
        "**(b)** $2\\cos\\theta=a_7/\\sqrt7=-2/\\sqrt7$, so $\\cos\\theta=-1/\\sqrt7\\approx-0.378$.",
      ),
    ],
    "geometric-langlands-moduli-of-bundles-hecke-eigensheaves-geometric-satake-hitchin-fibration-and-the-gaitsgory-raskin-proof": [
      fr(
        "For $G=SL_3$ on a curve of genus $3$: (a) $\\dim\\mathrm{Bun}_G$, (b) the dimension of the Hitchin base, (c) $\\dim T^*\\mathrm{Bun}_G$.",
        "**(a)** $(g-1)\\dim G=2\\cdot8=16$.",
        "**(b)** Degrees $2,3$: $(3+5)(g-1)=16$.",
        "**(c)** $2\\cdot16=32$, so the Hitchin base is half-dimensional.",
      ),
      fr(
        "(a) What is the Langlands dual of $Sp_6$? (b) Compare the dimensions. (c) What does geometric Satake say?",
        "**(a)** $SO_7$.",
        "**(b)** Both have dimension $21$.",
        "**(c)** Spherical perverse sheaves on $\\mathrm{Gr}_G$ form $\\mathrm{Rep}(\\check G)$, the dual group.",
      ),
    ],
    "shimura-varieties-shimura-data-canonical-models-eichler-shimura-relation-kottwitz-point-counts-and-cohomology": [
      fr(
        "(a) Compute $\\psi(23)$ and the genus of $X_0(23)$. (b) Verify the Eichler mass formula for $p=19$.",
        "**(a)** $\\psi(23)=24$, $\\nu_2=\\nu_3=0$, two cusps: $g=1+2-1=2$.",
        "**(b)** $19\\equiv7\\bmod12$ gives $2$ supersingular curves: $j=1728$ with $|\\mathrm{Aut}|=4$ and one with $|\\mathrm{Aut}|=2$, so $\\frac14+\\frac12=\\frac34=\\frac{18}{24}$ ✓.",
      ),
      fr(
        "(a) Count $(a,b)\\in\\mathbb F_5^2$ with $4a^3+27b^2\\ne0$ and deduce $\\sum1/|\\mathrm{Aut}|$. (b) Use Eichler-Shimura to find $\\#X_0(11)(\\mathbb F_3)$.",
        "**(a)** There are $20=5\\cdot4$ pairs with nonzero discriminant. Isomorphism acts through $(a,b)\\mapsto(u^4a,u^6b)$, so dividing by $|\\mathbb F_5^\\times|=4$ gives $\\sum1/|\\mathrm{Aut}|=5=p$.",
        "**(b)** $X_0(11)$ is the elliptic curve $11a1$ and $a_3=-1$, so $\\#X_0(11)(\\mathbb F_3)=3+1-(-1)=5$, matching a direct count.",
      ),
    ],
  });
})();
