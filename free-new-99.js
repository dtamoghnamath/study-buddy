// Free-response questions for guides added after the first library (batch 99: mathematics, graduate, Homological algebra and category theory).

(() => {
  Object.assign(FREE_RESPONSE, {
    "categories-functors-and-natural-transformations-yoneda-lemma-equivalence-of-categories": [
      fr(
        "(a) Define a natural transformation and say why $V\\to V^{\\ast\\ast}$ is natural but $V\\to V^*$ is not. (b) State the Yoneda lemma. (c) How many natural transformations $X^2\\to X$ are there on $\\mathbf{Set}$?",
        "**(a)** A family $\\eta_A:F(A)\\to G(A)$ with $G(f)\\eta_A=\\eta_BF(f)$ for all $f$. $v\\mapsto\\mathrm{ev}_v$ is canonical and commutes with all linear maps; an isomorphism $V\\cong V^*$ needs a basis or inner product and is not compatible with changes of basis.",
        "**(b)** $\\operatorname{Nat}(\\operatorname{Hom}(A,-),F)\\cong F(A)$ via $\\eta\\mapsto\\eta_A(1_A)$.",
        "**(c)** $|\\operatorname{Hom}(1,2)|=2$: the two projections (and only one natural map $X\\to X^2$, the diagonal, since $|\\operatorname{Hom}(2,1)|=1$).",
      ),
      fr(
        "(a) Prove there is no retraction $D^2\\to S^1$ using a functor. (b) Define equivalence of categories and give an example that is not an isomorphism. (c) Give an epimorphism that is not surjective.",
        "**(a)** A retraction $r$ with $ri=1_{S^1}$ gives $\\pi_1(r)\\pi_1(i)=1_{\\mathbb Z}$ factoring through $\\pi_1(D^2)=0$, impossible.",
        "**(b)** Functors $F,G$ with $GF\\cong1$ and $FG\\cong1$ naturally (equivalently fully faithful and essentially surjective). $\\mathbf{FinVect}_k\\simeq\\mathbf{Mat}_k$ is an equivalence but not an isomorphism, since vector spaces have many bases.",
        "**(c)** $\\mathbb Z\\to\\mathbb Q$ in $\\mathbf{Ring}$: ring maps out of $\\mathbb Q$ are determined on $\\mathbb Z$.",
      ),
    ],
    "adjunctions-free-forgetful-tensor-hom-galois-connections-unit-counit-and-preservation-of-limits": [
      fr(
        "(a) State what $F\\dashv G$ means. (b) Count the homomorphisms $F_2\\to S_3$ via the adjunction. (c) Explain why left adjoints preserve colimits and give an example.",
        "**(a)** A natural bijection $\\operatorname{Hom}(FA,B)\\cong\\operatorname{Hom}(A,GB)$; equivalently unit $\\eta$ and counit $\\varepsilon$ satisfying the triangle identities.",
        "**(b)** Functions $\\{a,b\\}\\to S_3$: $6^2=36$.",
        "**(c)** $\\operatorname{Hom}(\\operatorname{colim}FD_i,B)\\cong\\operatorname{Hom}(\\operatorname{colim}D_i,GB)\\cong\\lim\\operatorname{Hom}(D_i,GB)\\cong\\lim\\operatorname{Hom}(FD_i,B)$. Example: $F(X\\sqcup Y)=F(X)*F(Y)$ for free groups.",
      ),
      fr(
        "(a) Show ceiling and floor are adjoint to $\\mathbb Z\\hookrightarrow\\mathbb R$. (b) State the tensor-Hom adjunction and its set-level version. (c) What is the monad of the free/forgetful adjunction for monoids?",
        "**(a)** $\\lceil x\\rceil\\le n\\iff x\\le n$ and $n\\le x\\iff n\\le\\lfloor x\\rfloor$, so $\\lceil\\cdot\\rceil\\dashv\\iota\\dashv\\lfloor\\cdot\\rfloor$.",
        "**(b)** $\\operatorname{Hom}(A\\otimes B,C)\\cong\\operatorname{Hom}(A,\\operatorname{Hom}(B,C))$; for sets $-\\times B\\dashv(-)^B$ (currying), with $|C|^{|A||B|}=(|C|^{|B|})^{|A|}$.",
        "**(c)** The list monad $T(X)=X^*$ with unit $x\\mapsto[x]$ and multiplication flattening lists of lists; its algebras are monoids.",
      ),
    ],
    "limits-and-colimits-products-coproducts-equalizers-pullbacks-pushouts-and-universal-properties": [
      fr(
        "(a) Give the products and coproducts in $\\mathbf{Set}$, $\\mathbf{Grp}$ and $\\mathbf{Ab}$. (b) Compute the pullback of $f:\\{1,2,3\\}\\to\\{a,b\\}$ ($1,2\\mapsto a$, $3\\mapsto b$) and $g:\\{4,5\\}\\to\\{a,b\\}$ ($4\\mapsto a$, $5\\mapsto b$). (c) Show $D^2\\sqcup_{S^1}D^2=S^2$.",
        "**(a)** $\\mathbf{Set}$: product $A\\times B$, coproduct disjoint union. $\\mathbf{Grp}$: direct product, free product. $\\mathbf{Ab}$: direct sum for both.",
        "**(b)** $\\{(1,4),(2,4),(3,5)\\}$, of size $2\\cdot1+1\\cdot1=3$.",
        "**(c)** Gluing two discs along their boundary circle gives the upper and lower hemispheres, a sphere; the pushout identifies the two boundary maps.",
      ),
      fr(
        "(a) Describe $\\mathbb Z_p$ as a limit and $\\mathbb Z(p^\\infty)$ as a colimit. (b) Why does the forgetful functor $\\mathbf{Grp}\\to\\mathbf{Set}$ preserve products but not coproducts? (c) How are all limits built from products and equalizers?",
        "**(a)** $\\mathbb Z_p=\\varprojlim\\mathbb Z/p^n$ (compatible sequences) and $\\mathbb Z(p^\\infty)=\\varinjlim(\\mathbb Z/p\\hookrightarrow\\mathbb Z/p^2\\hookrightarrow\\cdots)$.",
        "**(b)** $U(G\\times H)=UG\\times UH$, but the coproduct $\\mathbb Z/2*\\mathbb Z/3$ is infinite while $U(\\mathbb Z/2)\\sqcup U(\\mathbb Z/3)$ has $5$ elements.",
        "**(c)** $\\lim D$ is the equalizer of two maps $\\prod_jD_j\\rightrightarrows\\prod_{u:j\\to j'}D_{j'}$ (elements compatible with all arrows).",
      ),
    ],
    "chain-complexes-and-homology-long-exact-sequence-snake-lemma-chain-homotopy-and-quasi-isomorphism": [
      fr(
        "(a) Compute the homology of $0\\to\\mathbb Z\\xrightarrow{n}\\mathbb Z\\to0$. (b) Show the Koszul complex of $x,y$ in $k[x,y]$ is exact except at the end. (c) State the long exact sequence of a short exact sequence of complexes.",
        "**(a)** $H_1=\\ker(n)=0$ and $H_0=\\mathbb Z/n$ (for $n\\ne0$).",
        "**(b)** $d_1d_2(c)=x(-yc)+y(xc)=0$; if $xa+yb=0$ then $y\\mid a$, $a=-yc$, $b=xc$, so the middle is exact; $d_2$ is injective; $H_0=k[x,y]/(x,y)=k$.",
        "**(c)** $\\cdots\\to H_n(A)\\to H_n(B)\\to H_n(C)\\xrightarrow{\\partial}H_{n-1}(A)\\to H_{n-1}(B)\\to\\cdots$, where $\\partial[c]$ is obtained by lifting $c$ to $B$, applying $d$ and pulling back to $A$.",
      ),
      fr(
        "(a) Prove that chain homotopic maps induce the same map on homology. (b) State the five lemma. (c) What is a quasi-isomorphism?",
        "**(a)** If $f-g=ds+sd$ and $z$ is a cycle then $f(z)-g(z)=d(sz)$ is a boundary, so $[f(z)]=[g(z)]$.",
        "**(b)** In a commutative diagram with exact rows, if the four outer vertical maps are isomorphisms then the middle one is.",
        "**(c)** A chain map inducing isomorphisms on all homology groups; inverting these gives the derived category.",
      ),
    ],
    "derived-functors-ext-and-tor-projective-resolutions-extensions-group-cohomology-and-homological-dimension": [
      fr(
        "(a) Compute $\\operatorname{Tor}_*^{\\mathbb Z}(\\mathbb Z/4,\\mathbb Z/6)$. (b) Compute $\\operatorname{Ext}^*_{\\mathbb Z}(\\mathbb Z/m,\\mathbb Z)$. (c) Why is $\\mathbb Z/2$ not flat?",
        "**(a)** Resolve $\\mathbb Z/4$ by $\\mathbb Z\\xrightarrow4\\mathbb Z$ and tensor with $\\mathbb Z/6$: $\\mathbb Z/6\\xrightarrow4\\mathbb Z/6$ has kernel and cokernel $\\mathbb Z/2$, so $\\operatorname{Tor}_0=\\operatorname{Tor}_1=\\mathbb Z/2$.",
        "**(b)** Apply $\\operatorname{Hom}(-,\\mathbb Z)$ to $\\mathbb Z\\xrightarrow m\\mathbb Z$: $\\operatorname{Ext}^0=\\ker m=0$ and $\\operatorname{Ext}^1=\\mathbb Z/m$.",
        "**(c)** $\\operatorname{Tor}_1(\\mathbb Z/2,\\mathbb Z/2)=\\mathbb Z/2\\ne0$: tensoring $0\\to\\mathbb Z\\xrightarrow2\\mathbb Z$ with $\\mathbb Z/2$ gives the zero map, not injective.",
      ),
      fr(
        "(a) Why is $\\operatorname{Ext}^1(\\mathbb Z/2,\\mathbb Z/2)=\\mathbb Z/2$? (b) Compute $H^*(\\mathbb Z/m;\\mathbb Z)$. (c) Show $k[x]/(x^2)$ has infinite global dimension.",
        "**(a)** The extensions $0\\to\\mathbb Z/2\\to E\\to\\mathbb Z/2\\to0$ are $\\mathbb Z/2\\oplus\\mathbb Z/2$ (split) and $\\mathbb Z/4$ (non-split): two classes, forming $\\mathbb Z/2$ under Baer sum.",
        "**(b)** The periodic resolution gives the complex $\\mathbb Z\\xrightarrow0\\mathbb Z\\xrightarrow m\\mathbb Z\\xrightarrow0\\mathbb Z\\to\\cdots$, so $H^*=\\mathbb Z,0,\\mathbb Z/m,0,\\mathbb Z/m,\\dots$.",
        "**(c)** The resolution of $k$ is $\\cdots\\xrightarrow xR\\xrightarrow xR\\to k$, infinite and minimal; tensoring with $k$ gives all zero maps, so $\\operatorname{Tor}_n(k,k)=k$ for all $n$ and $\\operatorname{pd}k=\\infty$.",
      ),
    ],
    "abelian-categories-additive-kernels-cokernels-exact-functors-projectives-and-the-freyd-mitchell-embedding": [
      fr(
        "(a) State the axioms of an abelian category and name three examples. (b) Why are free abelian groups not an abelian category? (c) Show that $\\mathbf{Ban}$ is not abelian.",
        "**(a)** Additive, kernels and cokernels exist, every mono is a kernel and every epi a cokernel (image $=$ coimage). Examples: $R$-modules, sheaves of abelian groups, representations of a group.",
        "**(b)** The cokernel of $\\times2:\\mathbb Z\\to\\mathbb Z$ is $\\mathbb Z/2$, which is not free, so cokernels do not exist in the category.",
        "**(c)** $e_n\\mapsto e_n/n$ on $\\ell^2$ is injective with dense but non-closed image, so it is mono and epi in $\\mathbf{Ban}$ without being an isomorphism; abelian categories are balanced.",
      ),
      fr(
        "(a) Which of $\\operatorname{Hom}(M,-)$ and $-\\otimes N$ is left exact and which right exact, and why? (b) State the Freyd-Mitchell theorem and its use. (c) Show $\\mathbb Z/2$ is not projective and $\\mathbb Q/\\mathbb Z$ is injective in $\\mathbf{Ab}$.",
        "**(a)** $\\operatorname{Hom}(M,-)$ preserves limits, hence kernels: left exact. $-\\otimes N$ is a left adjoint, so preserves cokernels: right exact.",
        "**(b)** Every small abelian category embeds fully, faithfully and exactly in $R\\text{-}\\mathbf{Mod}$; so diagram chasing with elements is valid in any abelian category.",
        "**(c)** The identity of $\\mathbb Z/2$ does not lift through $\\mathbb Z\\to\\mathbb Z/2$ since $\\operatorname{Hom}(\\mathbb Z/2,\\mathbb Z)=0$. $\\mathbb Q/\\mathbb Z$ is divisible, so by Baer's criterion every map from an ideal $n\\mathbb Z$ extends to $\\mathbb Z$.",
      ),
    ],
    "spectral-sequences-filtered-complexes-serre-spectral-sequence-hopf-fibration-and-path-fibration-computations": [
      fr(
        "(a) State the Serre spectral sequence. (b) Use it to show $d_2:E^2_{2,0}\\to E^2_{0,1}$ is an isomorphism for the Hopf fibration. (c) What survives to $E^\\infty$?",
        "**(a)** For $F\\to E\\to B$ with $B$ simply connected, $E^2_{p,q}=H_p(B;H_q(F))\\Rightarrow H_{p+q}(E)$ with $d_r:E^r_{p,q}\\to E^r_{p-r,q+r-1}$.",
        "**(b)** $E^2$ is $\\mathbb Z$ at $(0,0),(2,0),(0,1),(2,1)$. Since $H_1(S^3)=H_2(S^3)=0$ the classes in total degrees $1$ and $2$ must die; the only possible differential $d_2:E^2_{2,0}\\to E^2_{0,1}$ must therefore be an isomorphism.",
        "**(c)** $(0,0)$ and $(2,1)$, giving $H_0=H_3=\\mathbb Z$, the homology of $S^3$.",
      ),
      fr(
        "(a) Compute $H_*(\\Omega S^2)$ from the path fibration. (b) Why is the Euler characteristic preserved from $E^2$ to $E^\\infty$? (c) What is the extension problem?",
        "**(a)** The total space is contractible, so every $d_2:E^2_{2,q}\\to E^2_{0,q+1}$ must be an isomorphism; hence $H_{q+1}(\\Omega S^2)\\cong H_q(\\Omega S^2)=\\mathbb Z$ for all $q$.",
        "**(b)** Each differential kills a pair of classes in adjacent total degrees, which does not change the alternating sum of ranks.",
        "**(c)** $E^\\infty$ gives only the associated graded of $H_n$; recovering the group (e.g. $\\mathbb Z/4$ versus $\\mathbb Z/2\\oplus\\mathbb Z/2$) is a separate problem.",
      ),
    ],
  });
})();
