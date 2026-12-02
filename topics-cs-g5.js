// Built-in topics (Computer Science, graduate, batch 5: cryptography): symmetric encryption,
// public-key cryptography (RSA and elliptic curves), hash functions and signatures, zero-knowledge proofs.
(() => {
  const { chart, text, line, arrow, rect, circle, poly } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const GRAD_NOTE = "Graduate-level guide. Definitions and theorems are standard; for full proofs and more examples, use a textbook alongside it.";

  TOPICS.push(
    {
      id: "symmetric-encryption-block-ciphers-modes-ind-cpa",
      subject: "Computer Science",
      stage: "Graduate",
      review: GRAD_NOTE,
      title: "Symmetric Encryption: One-Time Pad, Block Ciphers, Modes and IND-CPA Security",
      keywords: ["one time pad and perfect secrecy", "block cipher aes and pseudorandom permutation", "modes of operation ecb cbc ctr gcm", "ind cpa security definition for encryption", "nonce reuse in counter mode", "authenticated encryption and padding oracle attacks", "birthday bound for block ciphers", "stream cipher and keystream", "what is symmetric encryption", "why is ecb mode insecure", "message authentication code mac", "aes", "aes encryption", "block cipher"],
      intro: [
        "In **symmetric** (secret-key) cryptography the sender and receiver share a secret **key** $k$ in advance. The sender encrypts a **plaintext** $m$ to a **ciphertext** $c=\\text{Enc}_k(m)$ and the receiver recovers $m=\\text{Dec}_k(c)$. An eavesdropper who sees $c$ but does not know $k$ should learn nothing useful about $m$. Modern cryptography treats this as a precise mathematical claim: a scheme is **secure** if no efficient attacker can win a well-defined **game**, assuming some basic primitive (such as a block cipher) is hard to distinguish from random.",
        "The strongest notion is Shannon's **perfect secrecy**: the ciphertext gives **no information at all** about the plaintext, even to an attacker with unlimited computing power. The **one-time pad** achieves it by XORing the message with a truly random key of the same length used only once, but the key is as long as the message and cannot be reused, which makes it impractical. Practical systems use **computational security**: the attacker is limited to feasible computation, say fewer than $2^{80}$ operations, and a short key (128 or 256 bits) is **stretched** into a long pseudorandom stream or applied block by block.",
        "The workhorse is the **block cipher** (AES): a keyed permutation of $128$-bit blocks that behaves like a random permutation to anyone who does not know the key. But a block cipher encrypts only one block; to encrypt long messages one needs a **mode of operation**, and the choice of mode decides whether the result is secure. Modern practice demands **authenticated encryption**, which protects both secrecy and integrity: encryption alone does not stop an attacker from modifying the ciphertext.",
      ],
      key: [
        "**Perfect secrecy:** $\\Pr[M=m\\mid C=c]=\\Pr[M=m]$ for all $m,c$. **One-time pad:** $c=m\\oplus k$ with a uniform random key $k$ of the same length used once. Shannon: perfect secrecy needs $|k|\\geq|m|$.",
        "**Block cipher:** $E_k:\\{0,1\\}^{128}\\to\\{0,1\\}^{128}$, a permutation for each key; AES has $10$, $12$ or $14$ rounds for $128$-, $192$- and $256$-bit keys. Security means it is a **pseudorandom permutation** (PRP).",
        "**IND-CPA:** the attacker chooses two messages $m_0,m_1$, receives the encryption of one chosen at random, and must guess which; it may ask for encryptions of messages of its choice. Secure iff its advantage is negligible. **Deterministic encryption cannot be IND-CPA secure.**",
        "**ECB** encrypts each block independently: equal plaintext blocks give equal ciphertext blocks, revealing patterns. **CBC** chains with a random IV: $c_i=E_k(m_i\\oplus c_{i-1})$. **CTR** encrypts a counter to produce a keystream: $c_i=m_i\\oplus E_k(\\text{nonce}\\Vert i)$.",
        "**Nonce reuse in CTR:** the same keystream is used twice, so $c_1\\oplus c_2=m_1\\oplus m_2$, which leaks the plaintexts completely (the two-time pad).",
        "**Authenticated encryption (AEAD):** AES-GCM and ChaCha20-Poly1305 give secrecy plus a tag that detects any modification; **encrypt-then-MAC** is the safe generic construction.",
        "**Birthday bound:** with an $n$-bit block, after about $2^{n/2}$ blocks collisions appear and CBC/CTR security degrades; for $64$-bit blocks that is only $2^{32}$ blocks ($34$ GB).",
      ],
      theory: [
        "**Why one-time means one time.** If two messages are encrypted with the same pad, $c_1\\oplus c_2=(m_1\\oplus k)\\oplus(m_2\\oplus k)=m_1\\oplus m_2$: the key cancels and the attacker gets the XOR of the plaintexts, which for natural-language text can usually be separated into the two messages (**crib dragging**). The Venona project broke Soviet traffic in this way because pads had been reused. Counter mode has exactly the same weakness when a nonce repeats, since its keystream plays the role of the pad.",
        "**Computational security through pseudorandomness.** A **pseudorandom generator** expands a short random seed into a long string that no efficient test can tell from random; XORing with it gives a stream cipher secure against efficient attackers if the generator is secure. A **pseudorandom function** (PRF) is a keyed function indistinguishable from a random function; a block cipher is both a PRP and (up to the birthday bound) a PRF. The security proofs are **reductions**: an attacker that breaks the mode with advantage $\\varepsilon$ yields a distinguisher for the cipher with advantage close to $\\varepsilon$.",
        "**Why modes matter.** Using a block cipher directly (ECB) is deterministic, so identical blocks look identical, and the famous picture of a penguin encrypted in ECB mode is still recognizable. CBC and CTR randomize with an IV or nonce and are IND-CPA secure if the IV is unpredictable (CBC) or never repeated (CTR). But none of them gives **integrity**: flipping a bit in a CTR ciphertext flips the same bit of the plaintext, and an attacker can exploit that without knowing the key.",
        "**Padding oracle attacks.** If a server decrypts CBC ciphertexts and reveals (through an error message or timing) whether the padding was valid, an attacker can recover the plaintext **byte by byte** with about $256$ queries per byte, without the key. The lesson is that **unauthenticated** decryption is dangerous, which is why modern protocols (TLS 1.3) allow only authenticated encryption and check the tag **before** processing anything.",
      ],
      proofs: [
        "**The one-time pad is perfectly secret.** Let $M$ have any distribution and $K$ be uniform on $n$ bits. For any fixed ciphertext $c$ and message $m$, there is exactly one key that maps $m$ to $c$, namely $k=m\\oplus c$, so $\\Pr[C=c\\mid M=m]=2^{-n}$ for every $m$. Hence $\\Pr[C=c]=2^{-n}$ and, by Bayes' rule, $\\Pr[M=m\\mid C=c]=\\Pr[M=m]$: the ciphertext tells the attacker nothing. For instance with $m=1011001$ and $k=0110101$, $c=1101100$; any other message of $7$ bits would also be a possible decryption (with a different key).",
        "**Key length and the cost of brute force.** A $128$-bit key has $2^{128}\\approx3.4\\times10^{38}$ values. At $10^{18}$ guesses per second (far beyond any real machine), exhausting it takes $1.1\\times10^{13}$ years, about $800$ times the age of the universe. DES with a $56$-bit key has $2^{56}=7.2\\times10^{16}$ keys: at $10^{12}$ guesses per second this is $20$ hours, which is why DES was retired and why $128$ bits is the minimum today.",
        "**The two-time pad, with numbers.** Let $m_1=$ \"Hello\" $(48\\,65\\,6c\\,6c\\,6f)$ and $m_2=$ \"World\" $(57\\,6f\\,72\\,6c\\,64)$, encrypted with the same key stream $a1\\,b2\\,c3\\,d4\\,e5$: $c_1=e9\\,d7\\,af\\,b8\\,8a$ and $c_2=f6\\,dd\\,b1\\,b8\\,81$. The attacker computes $c_1\\oplus c_2=1f\\,0a\\,1e\\,00\\,0b$, which equals $m_1\\oplus m_2$ exactly: the key has vanished. Guessing that the first message begins with a common word (\"Hello\") reveals the first bytes of the second one.",
        "**Deterministic encryption fails IND-CPA.** The attacker submits two different messages $m_0\\neq m_1$ and receives $c=\\text{Enc}_k(m_b)$. It then asks for $\\text{Enc}_k(m_0)$. If $\\text{Enc}$ is deterministic and $c$ equals the answer, then $b=0$, else $b=1$: the attacker wins with probability $1$. So any secure scheme must be **randomized** (a fresh IV or nonce) or stateful. This is also why ECB, which is deterministic, can never be IND-CPA secure.",
        "**The birthday bound for 64-bit blocks.** In CBC with a block size of $n=64$ bits, after $q$ blocks a collision $c_i=c_j$ occurs with probability about $\\frac{q^2}{2^{n+1}}$, which reaches a constant at $q\\approx2^{32}$ blocks. A collision leaks $m_i\\oplus m_j$ (the Sweet32 attack). $2^{32}$ blocks of $8$ bytes is $34$ GB, easily reached by a long-lived connection. For AES ($n=128$) the limit is $2^{64}$ blocks, about $3\\times10^{20}$ bytes, far out of reach, but keys are still rotated well before.",
        "**Why authenticate.** In CTR mode flip the first bit of the ciphertext byte for the character \"1\" in the message \"amount: 100\": the decryption of the modified ciphertext is a different amount, with the receiver none the wiser, since CTR is **malleable**. A MAC (a keyed tag such as HMAC-SHA256 or the GCM tag) makes any modification detectable with probability $1-2^{-128}$ for a $128$-bit tag. In **encrypt-then-MAC** the tag covers the ciphertext and is verified first, so no malformed ciphertext is ever decrypted.",
      ],
      example: [
        "**Disk and file encryption.** Full-disk encryption uses AES in XTS mode (a tweakable mode designed for storage, which does not give integrity); file formats and messaging apps use AEAD so that tampering is detected.",
        "**TLS 1.3 and messaging.** HTTPS uses AES-GCM or ChaCha20-Poly1305 with a fresh nonce per record, derived from a counter that is never reused under the same key; Signal's double ratchet derives a new key for every message.",
        "**Wi-Fi and the nonce failure.** The KRACK attack on WPA2 forced a client to **reinstall** an already used key, which resets the nonce counter and so reuses the keystream, exactly the two-time-pad weakness.",
      ],
      mistakes: [
        "Using ECB mode, or any deterministic scheme, for data with repeated blocks.",
        "Reusing a nonce (or a one-time pad) with the same key, particularly after a restart that resets the counter.",
        "Encrypting without authenticating, or checking padding or tags in a way that reveals why decryption failed.",
        "Inventing a custom cipher or mode instead of using vetted AEAD constructions from a trusted library.",
        "Treating the key length as the only security parameter: the block size, nonce size, tag length and key management matter as well.",
      ],
      formulas: [
        "one-time pad: $c=m\\oplus k$, $m=c\\oplus k$; two-time pad leaks $c_1\\oplus c_2=m_1\\oplus m_2$",
        "CBC: $c_i=E_k(m_i\\oplus c_{i-1})$; CTR: $c_i=m_i\\oplus E_k(\\text{nonce}\\Vert i)$",
        "perfect secrecy requires $|\\mathcal K|\\geq|\\mathcal M|$",
        "birthday: collisions after about $2^{n/2}$ blocks for an $n$-bit block",
        "exhaustive search of a $k$-bit key: $2^k$ trials",
      ],
      deep: {
        intro: [
          "**Inside AES.** AES is a **substitution-permutation network**: each round applies SubBytes (a nonlinear S-box on every byte, from inversion in $\\mathrm{GF}(2^8)$), ShiftRows, MixColumns (a linear mixing of each column) and AddRoundKey. The S-box gives **confusion**, the permutation and mixing give **diffusion**, so that every plaintext bit affects every ciphertext bit after a few rounds (the **avalanche effect**). After decades of analysis the best attacks on full AES are barely faster than brute force (a factor of about $4$).",
          "**Modes with proofs.** The security of CBC, CTR and GCM is proved by reductions with explicit bounds: for CTR the advantage of an attacker making $q$ block queries is at most $\\text{Adv}_{PRP}+\\frac{q^2}{2^{n+1}}$, the PRP/PRF switching lemma. GCM combines CTR encryption with a polynomial MAC (GHASH) over $\\mathrm{GF}(2^{128})$; its tag is forgeable if a nonce is reused, which is why the nonce uniqueness requirement is **critical**.",
          "**Side channels and misuse resistance.** Table-based AES in software leaks through **cache timing**; hardware instructions (AES-NI) and constant-time code avoid it. **Misuse-resistant** AEAD (AES-GCM-SIV) degrades gracefully if a nonce repeats, revealing only whether two messages are equal.",
        ],
        key: [
          "**SPN rounds:** S-box (confusion) plus mixing (diffusion).",
          "**PRP/PRF switching:** $q^2/2^{n+1}$ loss.",
          "**AES-GCM-SIV:** safe against accidental nonce reuse.",
        ],
        example: [
          "**Avalanche.** Changing one plaintext bit of an AES block flips about half of the $128$ ciphertext bits, i.e. about $64$, on average.",
          "**Switching bound.** For AES ($n=128$) with $q=2^{40}$ blocks the extra term is $2^{80}/2^{129}=2^{-49}$, negligible.",
          "**GCM nonce.** GCM with a random $96$-bit nonce should not encrypt more than about $2^{32}$ messages per key, to keep the collision probability near $2^{-33}$.",
        ],
        mistakes: [
          "Using a random $96$-bit nonce for an unlimited number of messages under one key.",
          "Implementing AES with lookup tables in code exposed to cache-timing attackers.",
          "Believing that the absence of known attacks proves security: security rests on a hardness assumption.",
        ],
        formulas: [
          "CTR/PRF switching: $\\text{Adv}\\leq\\text{Adv}_{PRP}+q^2/2^{n+1}$",
          "GCM random nonce limit about $2^{32}$ messages per key",
          "AES-128 best known attack about $2^{126}$",
        ],
      },
      quiz: [
        mc("Basics", "The one-time pad is secure only if the key is", "random, as long as the message and used once", ["short and reused", "a password", "public"], "Otherwise the pad cancels out."),
        mc("Basics", "AES is a", "block cipher on $128$-bit blocks", ["stream cipher", "hash function", "public-key system"], "With $128$, $192$ or $256$-bit keys."),
        mc("Key ideas", "IND-CPA security requires encryption to be", "randomized (or stateful)", ["deterministic", "reversible without a key", "unauthenticated"], "Else repeated messages are visible."),
        mc("Key ideas", "ECB mode is insecure because", "equal plaintext blocks give equal ciphertext blocks", ["it is too slow", "it uses no key", "it is reversible"], "Patterns leak."),
        mc("Worked examples", "In the two-time pad example $c_1\\oplus c_2$ equals", "$m_1\\oplus m_2$", ["the key", "zero", "$m_1$"], "The key cancels."),
        mc("Worked examples", "Exhaustive search over a $56$-bit key at $10^{12}$ guesses per second takes about", "$20$ hours", ["$20$ years", "$1$ second", "$10^{13}$ years"], "$2^{56}/10^{12}$ seconds."),
        mc("Worked examples", "A $64$-bit block cipher in CBC mode becomes weak after about", "$2^{32}$ blocks ($34$ GB)", ["$2^{64}$ blocks", "$1000$ blocks", "$2^{128}$ blocks"], "The birthday bound.", true),
        mc("Theory and proofs", "The one-time pad is perfectly secret because for every plaintext and ciphertext", "exactly one key maps one to the other", ["many keys do", "no key does", "the key is public"], "So the posterior equals the prior."),
        mc("Theory and proofs", "A deterministic encryption scheme loses the IND-CPA game because the attacker can", "re-encrypt $m_0$ and compare with the challenge", ["guess the key", "break AES", "see the nonce"], "It wins with probability $1$."),
        mc("Theory and proofs", "A padding oracle attack recovers the plaintext", "byte by byte, without the key", ["only the key", "never", "only for ECB"], "Using about $256$ queries per byte.", true),
        mc("Common mistakes", "Reusing a nonce in CTR mode", "reuses the keystream and leaks $m_1\\oplus m_2$", ["is harmless", "improves security", "changes the key"], "Same as the two-time pad."),
        mc("Common mistakes", "Encryption alone", "does not detect modification of the ciphertext", ["guarantees integrity", "detects all changes", "is authenticated"], "Use AEAD."),
        mc("Common mistakes", "Writing your own cipher is", "dangerous; use vetted constructions", ["recommended", "required", "faster and safe"], "Security is subtle.", true),
        mc("Quick reference", "AES-GCM provides", "secrecy and integrity (authenticated encryption)", ["only secrecy", "only integrity", "neither"], "AEAD."),
        mc("Quick reference", "CBC mode computes", "$c_i=E_k(m_i\\oplus c_{i-1})$", ["$c_i=m_i\\oplus k$", "$c_i=E_k(m_i)$", "$c_i=m_i\\oplus m_{i-1}$"], "Chained with a random IV."),
      ],
    },
    {
      id: "public-key-cryptography-rsa-diffie-hellman-elliptic-curves",
      subject: "Computer Science",
      stage: "Graduate",
      review: GRAD_NOTE,
      title: "Public-Key Cryptography: RSA, Diffie-Hellman and Elliptic Curves",
      keywords: ["rsa encryption and decryption with modular exponentiation", "diffie hellman key exchange and the discrete logarithm problem", "elliptic curve cryptography point addition and ecdh", "factoring assumption and rsa security", "textbook rsa malleability and oaep padding", "hybrid encryption with key encapsulation", "shors algorithm and post quantum cryptography", "what is public key cryptography", "how does rsa work", "how do two strangers agree on a secret key"],
      intro: [
        "Symmetric cryptography needs a shared secret key, and two strangers (a browser and a web server) have none. **Public-key cryptography** (Diffie and Hellman, 1976; Rivest, Shamir and Adleman, 1977) solves this with **key pairs**: a **public key** that anyone may know and a **private key** that stays secret. Anyone can **encrypt** to you with your public key, only you can decrypt; or you can **sign** with your private key and anyone can verify with your public key. The security rests on **trapdoor one-way functions**: easy to compute in one direction, believed infeasible to invert without the secret.",
        "The two classical hardness assumptions are **factoring** (given $n=pq$ for large primes, find $p$ and $q$), which underlies RSA, and the **discrete logarithm problem** (given $g^x$ in a group, find $x$), which underlies Diffie-Hellman, DSA and elliptic-curve cryptography. Both are easy for a large **quantum** computer by Shor's algorithm, which is why standards bodies have chosen **post-quantum** replacements based on lattices (ML-KEM, ML-DSA) and hash functions.",
        "In practice public-key operations are about a thousand times slower than symmetric ones and handle only short messages, so they are used for **key establishment and signatures**: a key exchange or key encapsulation agrees on a fresh symmetric key, and the bulk data are encrypted with AES-GCM or ChaCha20-Poly1305 (**hybrid encryption**). Every HTTPS connection does this.",
      ],
      key: [
        "**RSA:** choose primes $p,q$, $n=pq$, $\\varphi(n)=(p-1)(q-1)$, public exponent $e$ with $\\gcd(e,\\varphi)=1$, and $d=e^{-1}\\bmod\\varphi(n)$. **Encrypt** $c=m^e\\bmod n$; **decrypt** $m=c^d\\bmod n$. **Sign** $s=m^d$, **verify** $s^e=m$.",
        "**Correctness:** $ed=1+k\\varphi(n)$, and by Euler's theorem $m^{ed}\\equiv m\\pmod n$.",
        "**Diffie-Hellman:** public $p,g$; Alice sends $A=g^a$, Bob sends $B=g^b$; both compute $g^{ab}=B^a=A^b$. An eavesdropper sees $g,A,B$ and must solve (a form of) the discrete logarithm problem.",
        "**Elliptic curve:** the points $(x,y)$ with $y^2=x^3+ax+b$ over a finite field $\\mathbb F_p$, plus a point at infinity, form a **group** under geometric addition; $kP$ is computed by double-and-add in $O(\\log k)$ steps, and recovering $k$ from $P$ and $kP$ is the **ECDLP**.",
        "**Key sizes** for about $128$-bit security: RSA/DH $3072$ bits, elliptic curves $256$ bits (X25519, P-256). Pollard's rho finds an elliptic-curve discrete log in $\\sqrt{\\text{group order}}$ steps; for subexponential attacks on RSA and finite-field DH the number field sieve is used.",
        "**Textbook RSA is insecure:** it is deterministic and malleable; real systems use **OAEP** padding for encryption and **PSS** padding for signatures.",
        "**Square-and-multiply:** $m^e\\bmod n$ takes about $\\log_2e$ squarings and multiplications, so even $2048$-bit exponents are practical.",
      ],
      theory: [
        "**Why RSA works.** Because $\\gcd(m,n)=1$ in almost all cases, Euler's theorem gives $m^{\\varphi(n)}\\equiv1\\pmod n$. With $ed=1+k\\varphi(n)$ we get $(m^e)^d=m^{1+k\\varphi(n)}=m\\cdot(m^{\\varphi(n)})^k\\equiv m$. Computing $d$ needs $\\varphi(n)$, which is as hard as factoring $n$ (knowing $\\varphi(n)$ and $n$ gives $p+q=n-\\varphi(n)+1$ and then $p,q$ from a quadratic equation). Whether **breaking RSA** is equivalent to factoring is open, but no attack avoiding factoring is known for well-padded RSA.",
        "**Why key exchange is possible.** The function $x\\mapsto g^x\\bmod p$ is easy to compute by repeated squaring and apparently hard to invert; and powers commute: $(g^a)^b=(g^b)^a$. Alice and Bob each contribute one exponent and neither reveals it. Plain Diffie-Hellman is **unauthenticated**: an active **man-in-the-middle** can run two exchanges (one with each party), so the public values must be signed or tied to certificates, as in TLS. Using fresh exponents each time gives **forward secrecy**: stealing a server's long-term key later does not reveal past sessions.",
        "**Elliptic curves.** The group law on a curve over $\\mathbb F_p$ has the same algebraic shape as modular exponentiation (repeated group operation), but the best known attacks are generic ones taking $\\sqrt{|G|}$ steps rather than subexponential sieving, so a $256$-bit curve gives about $128$-bit security where RSA needs $3072$ bits. Shorter keys and signatures, faster operations and less bandwidth explain why most new systems use X25519 and Ed25519; correct implementation (constant time, validated points, no weak curves) is essential.",
        "**Padding and chosen-ciphertext security.** Raw RSA lets an attacker transform ciphertexts predictably, so security notions stronger than IND-CPA are needed: **IND-CCA2** allows the attacker to ask for decryptions of other ciphertexts. OAEP (randomized padding with a hash-based check) achieves it in the random oracle model; the Bleichenbacher attack on the older PKCS#1 v1.5 padding shows that error messages revealing padding validity can be turned into full decryption with about $10^6$ queries.",
      ],
      proofs: [
        "**A toy RSA key.** $p=61$, $q=53$: $n=3233$, $\\varphi=60\\cdot52=3120$. Choose $e=17$ (coprime to $3120$). Then $d=17^{-1}\\bmod3120=2753$, since $17\\cdot2753=46801=15\\cdot3120+1$. Public key $(3233,17)$, private $d=2753$.",
        "**Encrypting and decrypting.** For $m=65$: $c=65^{17}\\bmod3233=2790$ (computed by square-and-multiply: $17=10001_2$ needs $4$ squarings and $1$ multiplication). Decryption: $2790^{2753}\\bmod3233=65$. For a signature of $65$: $s=65^{2753}\\bmod3233=588$, and the verifier checks $588^{17}\\bmod3233=65$. The exponent $2753$ has $12$ bits with $5$ ones, so it needs $11$ squarings and $4$ multiplications.",
        "**Textbook RSA is malleable.** $E(2)=2^{17}\\bmod3233=1752$. Multiplying ciphertexts: $2790\\cdot1752\\bmod3233=3017$, which decrypts to $130=65\\cdot2$. An attacker who has seen the encryption of $65$ can produce a valid ciphertext of $130$ **without the key**. With a padded scheme (OAEP) such products decrypt to garbage and are rejected.",
        "**RSA with the Chinese remainder theorem.** Decrypt using $d_p=d\\bmod(p-1)=53$ and $d_q=d\\bmod(q-1)=49$: $m_1=c^{d_p}\\bmod61=4$ and $m_2=c^{d_q}\\bmod53=12$. With $q^{-1}\\bmod p=38$: $h=38(4-12)\\bmod61=1$ and $m=m_2+hq=12+1\\cdot53=65$. Working modulo the two small primes is about four times faster than one big exponentiation, so real implementations always do it (and must be protected against fault attacks).",
        "**Diffie-Hellman in numbers.** $p=23$, $g=5$. Alice picks $a=6$ and sends $A=5^6\\bmod23=8$; Bob picks $b=15$ and sends $B=5^{15}\\bmod23=19$. Alice computes $19^6\\bmod23=2$; Bob computes $8^{15}\\bmod23=2$: the shared secret is $2$. An eavesdropper sees $8$ and $19$; with $p=23$ she can find $a$ by trying all values, but with $p$ of $3072$ bits the best attack is hopeless. A man in the middle who substitutes his own values would share a separate secret with each side, which is why authentication is required.",
        "**A tiny elliptic curve.** $y^2=x^3+2x+2$ over $\\mathbb F_{17}$ has $19$ points (including the point at infinity), a prime, so every point other than infinity generates the group. Take $G=(5,1)$: doubling gives $2G=(6,3)$, then $3G=(10,6)$, $4G=(3,1)$, $5G=(9,16)$, $\\ldots$, and $19G=\\mathcal O$. ECDH: Alice picks $a=3$, sends $A=3G=(10,6)$; Bob picks $b=7$, sends $B=7G=(0,6)$. Alice computes $3B=21G=2G=(6,3)$ and Bob $7A=21G=(6,3)$: the shared point is $(6,3)$. Real curves have group orders near $2^{256}$, so Pollard's rho needs about $2^{128}$ steps.",
      ],
      example: [
        "**HTTPS.** The browser and server run an (EC)DHE key exchange with fresh ephemeral keys, the server signs its share with a key certified by a certificate authority, and both derive AES-GCM keys: forward secrecy plus authentication.",
        "**SSH and Signal.** SSH uses Ed25519 or RSA host and user keys; Signal combines several X25519 exchanges (X3DH) with a ratchet to give forward secrecy and post-compromise security.",
        "**Cryptocurrency wallets.** A private key is a random $256$-bit integer $k$, the public key is $kG$ on the curve secp256k1, and a transaction is authorized by an ECDSA signature.",
      ],
      mistakes: [
        "Using textbook (unpadded) RSA, or a small public exponent with no padding, for encryption.",
        "Believing that public-key encryption can be used for bulk data: it is slow and limited in message size (use hybrid encryption).",
        "Running Diffie-Hellman without authenticating the other side, which allows a man-in-the-middle.",
        "Choosing weak parameters: small primes, primes with a special structure, reused nonces in ECDSA (which leaks the private key), or invalid curve points.",
        "Ignoring the quantum threat for data that must stay secret for decades (\"harvest now, decrypt later\").",
      ],
      formulas: [
        "RSA: $c=m^e\\bmod n$, $m=c^d\\bmod n$, $ed\\equiv1\\pmod{\\varphi(n)}$",
        "Diffie-Hellman: $g^{ab}=(g^a)^b=(g^b)^a$",
        "elliptic curve: $y^2=x^3+ax+b$ over $\\mathbb F_p$; ECDH shared point $abG$",
        "Pollard rho: $O(\\sqrt{|G|})$ steps for the discrete logarithm in a group $G$",
        "square-and-multiply: about $\\log_2e$ squarings plus the number of ones in $e$",
      ],
      deep: {
        intro: [
          "**Provable security.** RSA-OAEP is IND-CCA secure in the random oracle model assuming the RSA problem is hard; Cramer-Shoup is CCA secure in the standard model from the decisional Diffie-Hellman assumption. **Key encapsulation mechanisms** (KEMs) abstract hybrid encryption: $\\text{Encaps}(pk)\\to(c,K)$ and $\\text{Decaps}(sk,c)\\to K$.",
          "**Shor and post-quantum.** Shor's algorithm factors an $n$-bit number in time about $O(n^3)$ on a quantum computer (using the quantum Fourier transform to find the period of $a^x\\bmod N$), and also solves discrete logarithms, so RSA, DH and ECC would all fall. NIST standardized lattice-based **ML-KEM** (Kyber), **ML-DSA** (Dilithium) and the hash-based **SLH-DSA** (SPHINCS+), and deployments already use **hybrid** classical plus post-quantum key exchange.",
          "**Pairings and advanced primitives.** Bilinear pairings on elliptic curves allow short signatures (BLS, aggregatable), identity-based encryption and, with lattices, **fully homomorphic encryption**, which computes on encrypted data.",
        ],
        key: [
          "**KEM:** encapsulate a random key to a public key.",
          "**ML-KEM, ML-DSA, SLH-DSA:** post-quantum standards.",
          "**BLS signatures:** aggregation from pairings.",
        ],
        example: [
          "**Shor's period finding.** To factor $N=15$ with $a=7$ the sequence $7^x\\bmod15$ is $1,7,4,13,1,\\ldots$ with period $4$; then $\\gcd(7^2\\pm1,15)=\\gcd(48,15)=3$ and $\\gcd(50,15)=5$ give the factors.",
          "**Hybrid KEM.** A TLS handshake combining X25519 and ML-KEM derives its key from both shared secrets, so it is secure if either problem is hard.",
          "**BLS aggregation.** $1000$ signatures on different messages can be combined into one $48$-byte signature and verified with $1000+1$ pairings.",
        ],
        mistakes: [
          "Assuming post-quantum schemes are as well studied as RSA and ECC; use them in hybrid mode for now.",
          "Treating the random oracle model as a proof in the real world: it is a heuristic with known artificial counterexamples.",
          "Believing quantum computers break symmetric encryption: Grover gives only a square-root speedup, so doubling key length (AES-256) is enough.",
        ],
        formulas: [
          "Shor: period of $a^x\\bmod N$, then $\\gcd(a^{r/2}\\pm1,N)$",
          "Grover: $2^{k/2}$ operations for a $k$-bit key",
          "KEM: $\\text{Encaps}(pk)\\to(c,K)$, $\\text{Decaps}(sk,c)\\to K$",
        ],
      },
      quiz: [
        mc("Basics", "In public-key cryptography anyone can", "encrypt with the public key, but only the owner can decrypt", ["decrypt with the public key", "read the private key", "sign with the public key"], "The private key stays secret."),
        mc("Basics", "RSA security rests on the difficulty of", "factoring the product of two large primes", ["adding numbers", "sorting", "hashing"], "The factoring assumption."),
        mc("Key ideas", "RSA decryption works because $m^{ed}\\equiv m$ when", "$ed\\equiv1\\pmod{\\varphi(n)}$", ["$e=d$", "$n$ is prime", "$m=0$"], "Euler's theorem."),
        mc("Key ideas", "Diffie-Hellman lets two parties agree on", "a shared secret over a public channel", ["a private key without any secret", "a message", "a signature"], "$g^{ab}$."),
        mc("Worked examples", "With $p=61$, $q=53$, $e=17$ the private exponent is", "$2753$", ["$17$", "$3120$", "$3233$"], "$17\\cdot2753\\equiv1\\pmod{3120}$."),
        mc("Worked examples", "The textbook RSA ciphertexts $2790$ and $1752$ multiply to a ciphertext of", "$130$ (the product of the plaintexts $65\\cdot2$)", ["$67$", "$65$", "$2$"], "Malleability."),
        mc("Worked examples", "In the toy Diffie-Hellman exchange ($p=23$, $g=5$, $a=6$, $b=15$) the shared secret is", "$2$", ["$8$", "$19$", "$15$"], "$19^6\\equiv8^{15}\\equiv2$.", true),
        mc("Theory and proofs", "Knowing $\\varphi(n)$ and $n$ lets one factor $n$ because", "$p+q=n-\\varphi(n)+1$ and $pq=n$ give a quadratic", ["$\\varphi(n)$ is the key", "$n$ is prime", "$\\varphi(n)=0$"], "So RSA key recovery is as hard as factoring."),
        mc("Theory and proofs", "A $256$-bit elliptic curve gives security comparable to RSA with about", "$3072$ bits", ["$256$ bits", "$512$ bits", "$100{,}000$ bits"], "Only generic attacks are known."),
        mc("Theory and proofs", "Ephemeral Diffie-Hellman gives forward secrecy because", "past session keys cannot be recomputed from a later key compromise", ["it uses AES", "it never ends", "it needs no keys"], "Fresh exponents each time.", true),
        mc("Common mistakes", "Unauthenticated Diffie-Hellman is vulnerable to", "a man-in-the-middle attack", ["no attack", "brute force only", "padding oracles"], "Authenticate the exchanged values."),
        mc("Common mistakes", "Public-key encryption is normally used", "to establish a symmetric key (hybrid encryption)", ["for all bulk data", "instead of signatures", "without keys"], "It is slow and size-limited."),
        mc("Common mistakes", "Reusing the ECDSA nonce for two signatures", "reveals the private key", ["is safe", "doubles security", "speeds verification"], "Two equations, two unknowns.", true),
        mc("Quick reference", "Shor's algorithm on a quantum computer", "factors integers and solves discrete logarithms efficiently", ["breaks AES-256 completely", "is a classical attack", "only affects hashing"], "Motivates post-quantum cryptography."),
        mc("Quick reference", "Square-and-multiply computes $m^e\\bmod n$ in about", "$\\log_2e$ steps", ["$e$ steps", "$e^2$ steps", "$n$ steps"], "Repeated squaring."),
      ],
    },
    {
      id: "cryptographic-hash-functions-macs-merkle-trees-digital-signatures",
      subject: "Computer Science",
      stage: "Graduate",
      review: GRAD_NOTE,
      title: "Hash Functions, MACs and Digital Signatures: Collisions, HMAC and ECDSA",
      keywords: ["cryptographic hash function collision resistance", "sha 256 avalanche effect and preimage resistance", "birthday attack on hash collisions", "hmac and length extension attack", "merkle tree inclusion proof", "digital signature scheme rsa pss ecdsa eddsa", "ecdsa nonce reuse reveals private key", "lamport one time hash based signature", "password hashing salt and slow hash", "what is a cryptographic hash", "how do digital signatures work", "merkle tree", "birthday paradox", "birthday attack"],
      intro: [
        "A **cryptographic hash function** $H$ maps a message of any length to a short fixed-size **digest** (for SHA-256, $256$ bits) and is designed to behave like a random function that anyone can compute but no one can invert or exploit. Hash functions are used everywhere: to fingerprint files, to store passwords, to build **message authentication codes** and **digital signatures**, to link the blocks of a blockchain, and to commit to a value without revealing it.",
        "Three security properties are required, in increasing strength. **Preimage resistance:** given $h$, it is infeasible to find any $x$ with $H(x)=h$ (work $2^n$). **Second-preimage resistance:** given $x$, it is infeasible to find $x'\\neq x$ with $H(x')=H(x)$ (work $2^n$). **Collision resistance:** it is infeasible to find **any** pair $x\\neq x'$ with $H(x)=H(x')$. The **birthday paradox** shows that collision resistance costs only $2^{n/2}$ work, so a hash needs twice the output length of the security level wanted: SHA-256 gives $128$-bit collision security.",
        "A **digital signature** is the public-key analogue of a handwritten signature: the signer uses a private key to produce a signature $\\sigma$ on a message; anyone with the public key can verify it, and no one without the private key can forge one. In practice we sign the **hash** of the message, so hash collisions would let an attacker transfer a signature from one document to another. A **MAC** (message authentication code) is the shared-key counterpart: only holders of the key can create or check the tag.",
      ],
      key: [
        "**Properties:** preimage, second-preimage and collision resistance; **avalanche effect**: flipping one input bit flips about half of the output bits.",
        "**Birthday bound:** among $N$ possible values, a repeat among $k$ random draws occurs with probability about $1-e^{-k^2/2N}$; a $50\\%$ chance needs $k\\approx1.18\\sqrt N$. For an $n$-bit hash $k\\approx2^{n/2}$.",
        "**Merkle-Damgård** (MD5, SHA-1, SHA-2) iterates a compression function over blocks; it is vulnerable to **length extension**: from $H(m)$ and $|m|$ one can compute $H(m\\Vert\\text{pad}\\Vert m')$ without knowing $m$. **SHA-3** (sponge) and truncated SHA-512/256 avoid it.",
        "**HMAC:** $\\text{HMAC}_k(m)=H\\big((k\\oplus\\text{opad})\\Vert H((k\\oplus\\text{ipad})\\Vert m)\\big)$, a secure MAC even for Merkle-Damgård hashes; $\\text{H}(k\\Vert m)$ alone is **not** secure.",
        "**Merkle tree:** a binary tree of hashes over $N$ leaves; the root commits to all of them and an **inclusion proof** is only $\\log_2N$ hashes ($3$ for $8$ leaves, about $20$ for $10^6$).",
        "**Signatures:** RSA-PSS, **ECDSA** (secure curve-based, needs a fresh random nonce $k$ per signature), **EdDSA/Ed25519** (deterministic nonce), Schnorr; **hash-based** signatures (Lamport, SPHINCS+) rely only on the hash function and are post-quantum secure.",
        "**Passwords:** store a **salted**, deliberately **slow** hash (bcrypt, scrypt, Argon2), never a fast hash such as plain SHA-256.",
      ],
      theory: [
        "**Why the birthday bound is so low.** With $k$ items there are $\\binom k2\\approx k^2/2$ pairs, each colliding with probability $1/N$, so the expected number of collisions is $k^2/2N$; this becomes about $1$ when $k\\approx\\sqrt{2N}$. In a room of $23$ people the chance of two sharing a birthday exceeds $50\\%$ ($0.507$), and with $57$ people it is $99\\%$, though there are $365$ days. For a hash with $64$-bit output a collision is found after about $2^{32}$ hashes (hours on a laptop): this is why $128$-bit digests such as MD5 are broken for collision resistance, and why SHA-256 is designed so that finding collisions needs $2^{128}$ work.",
        "**Broken hashes in practice.** MD5 (collisions in seconds) and SHA-1 (the first public collision, SHAttered, in 2017 after about $2^{63}$ operations) can no longer be used where collisions matter: forged certificates were created from MD5 collisions in 2008 and the Flame malware used one to forge a Microsoft signature. The attacks are **differential cryptanalysis** of the compression function, not generic birthday attacks, which explains why a hash can be broken long before its output length would suggest.",
        "**MAC versus signature.** A MAC is symmetric: both parties share the key, so either could have produced a tag and it proves nothing to a third party (no **non-repudiation**). A signature is asymmetric: only the private-key holder can sign, and everyone can verify, which is what certificates, software updates and legal documents need. Signature schemes are proved secure against **existential forgery under chosen-message attack** (EUF-CMA): even after seeing signatures on messages of its choice, an attacker cannot forge a signature on any **new** message.",
        "**Why ECDSA needs a good nonce.** Each signature uses a one-time random $k$ with $r=x(kG)$ and $s=k^{-1}(z+rd)\\bmod n$, where $z$ is the message hash and $d$ the private key. If $k$ is repeated or predictable, the equations become linear in the unknowns $k$ and $d$, and the private key can be recovered. This has happened in practice (the PlayStation 3 code-signing key in 2010, Android Bitcoin wallets in 2013). EdDSA derives $k$ deterministically from the key and the message, removing the failure mode.",
      ],
      proofs: [
        "**The avalanche effect with SHA-256.** $\\text{SHA-256}(\\text{\"abc\"})=\\text{ba7816bf}\\ldots\\text{f20015ad}$. Hashing \"hello\" and \"hellp\" (one bit apart in the last byte) gives two $256$-bit digests that differ in $131$ bit positions, close to the $128$ expected for independent random strings. A change of one letter in \"The quick brown fox\" changes $134$ output bits. The outputs look unrelated, so a hash value reveals nothing about how close two inputs are.",
        "**The birthday paradox in numbers.** For $N=365$: the probability of a shared birthday is $0.507$ with $23$ people and $0.990$ with $57$; $1.18\\sqrt{365}=22.5$. For a $32$-bit hash ($N=2^{32}$) the $50\\%$ point is $1.18\\cdot2^{16}\\approx77{,}000$ items. For a $256$-bit hash the collision work is $2^{128}=3.4\\times10^{38}$, infeasible, while a $128$-bit hash gives only $2^{64}=1.8\\times10^{19}$, which is within reach of a large attacker.",
        "**Merkle inclusion proof.** A tree over $8$ transaction hashes $h_1,\\ldots,h_8$ has a root $r$. To prove that $h_3$ is included, send $h_4$, $H(h_1\\Vert h_2)$ and $H(H(h_5\\Vert h_6)\\Vert H(h_7\\Vert h_8))$: $3=\\log_28$ hashes. The verifier recomputes the path up to $r$ and compares it with the trusted root. For $10^6$ leaves the proof has about $20$ hashes ($640$ bytes) instead of the million leaves; changing any leaf changes the root.",
        "**A Lamport one-time signature.** To sign $256$-bit digests choose $256$ pairs of random $32$-byte secrets $(x_i^0,x_i^1)$; the public key is their hashes $H(x_i^b)$, $16$ KB in total. To sign a message with digest bits $b_1\\ldots b_{256}$ reveal $x_i^{b_i}$ for each $i$: $256\\times32=8192$ bytes. The verifier hashes each revealed value and compares it with the public key. Security needs only preimage resistance of $H$, but each key pair can sign **once**: a second signature reveals more secrets and lets an attacker mix and forge.",
        "**ECDSA on the toy curve.** Use $y^2=x^3+2x+2$ over $\\mathbb F_{17}$ with $G=(5,1)$ of order $n=19$, private key $d=7$ and public key $Q=7G=(0,6)$. Sign a message with hash $z=4$ using $k=3$: $kG=(10,6)$, so $r=10$; $s=3^{-1}(4+10\\cdot7)\\bmod19=13\\cdot74\\bmod19=12$. Verify: $w=12^{-1}=8$, $u_1=zw=13$, $u_2=rw=4$; $u_1G+u_2Q=13G+4\\cdot7G=41G=3G=(10,6)$, whose $x$-coordinate is $r$: valid.",
        "**Nonce reuse reveals the key.** Sign a second message with $z'=9$ and the same $k=3$: $s'=13\\cdot(9+70)\\bmod19=1$ (same $r=10$). The attacker sees $(10,12)$ and $(10,1)$ with the known $z=4,z'=9$ and computes $k=\\frac{z-z'}{s-s'}=\\frac{-5}{11}\\bmod19=3$, then $d=\\frac{sk-z}{r}=\\frac{12\\cdot3-4}{10}\\bmod19=7$: the private key is recovered with two signatures.",
        "**Password hashing economics.** An eight-letter lowercase password has $26^8=2.1\\times10^{11}$ possibilities. A GPU doing $10^{10}$ SHA-256 hashes per second tries them all in $21$ seconds. A salted slow hash (bcrypt, Argon2) that costs $10^4$ times more per guess stretches this to about $2.4$ days; the salt forces the attacker to attack each user separately, defeating precomputed rainbow tables.",
      ],
      example: [
        "**Software updates and git.** Updates are signed with a vendor key (and verified before installation); git identifies every commit by the hash of its content and its parents, so a Merkle structure protects the history.",
        "**Blockchains and certificate transparency.** Bitcoin blocks commit to their transactions by a Merkle root and to the previous block by its hash; certificate transparency logs prove with $\\log N$-size proofs that a certificate is included in an append-only log.",
        "**Web sessions and APIs.** Requests are authenticated with an HMAC over the request using a shared secret (as in signed URLs or JSON Web Tokens with HS256), with a timestamp to prevent replay.",
      ],
      mistakes: [
        "Using MD5 or SHA-1 where collisions matter (signatures, certificates), or a fast hash for passwords.",
        "Building a MAC as $H(k\\Vert m)$, which is vulnerable to length extension; use HMAC.",
        "Comparing MAC tags with an ordinary equality check, which leaks timing information; use a constant-time comparison.",
        "Reusing or generating weakly the nonce $k$ in ECDSA.",
        "Signing a message without including context (a domain tag, the recipient, a timestamp), so a signature made for one purpose can be replayed for another.",
      ],
      formulas: [
        "birthday: $k\\approx1.18\\sqrt N$ for a $50\\%$ collision chance; collision work $2^{n/2}$",
        "HMAC: $H((k\\oplus\\text{opad})\\Vert H((k\\oplus\\text{ipad})\\Vert m))$",
        "Merkle proof size $\\log_2N$ hashes",
        "ECDSA: $r=x(kG)\\bmod n$, $s=k^{-1}(z+rd)\\bmod n$; verify $x(u_1G+u_2Q)=r$ with $u_1=zs^{-1}$, $u_2=rs^{-1}$",
        "reused nonce: $k=(z_1-z_2)/(s_1-s_2)$, $d=(sk-z)/r$",
      ],
      deep: {
        intro: [
          "**The random oracle model.** Many proofs treat $H$ as a random function that every party queries (a **random oracle**). It gives clean proofs for OAEP, PSS, Fiat-Shamir and more. It is a heuristic, because no real hash is a random oracle, and there are artificial schemes secure in the model but insecure with any concrete hash; still, no natural scheme proved in it has been broken that way.",
          "**Sponges and SHA-3.** The sponge construction absorbs input blocks into a large state by XOR followed by a fixed permutation (Keccak-f), then squeezes output blocks; its security is governed by the **capacity** $c$ (collision resistance $2^{c/4}$ at output length). It resists length extension and gives hashing, MACs, stream encryption and extendable output (SHAKE) from one primitive.",
          "**Schnorr and aggregation.** Schnorr signatures are simple, provably secure in the random oracle model from the discrete logarithm problem, and linear: signatures and keys can be **aggregated** (MuSig), which Bitcoin adopted in Taproot, and they are the basis of threshold signing.",
        ],
        key: [
          "**Random oracle model:** heuristic with clean proofs.",
          "**Sponge:** absorb, permute, squeeze; capacity sets security.",
          "**Schnorr:** linear, so keys and signatures can be aggregated.",
        ],
        example: [
          "**Schnorr signature.** With generator $g$, secret $x$, public $y=g^x$: pick $k$, compute $R=g^k$, $e=H(R\\Vert m)$, $s=k+ex$; the signature $(R,s)$ verifies if $g^s=R\\,y^e$.",
          "**Sponge capacity.** With a $1600$-bit state and capacity $512$, SHA3-256 has about $2^{128}$ collision resistance and a rate of $1088$ bits per permutation call.",
          "**Fiat-Shamir.** Replacing the verifier's random challenge by $H(\\text{transcript})$ turns an interactive identification protocol into a signature scheme.",
        ],
        mistakes: [
          "Treating a proof in the random oracle model as unconditional.",
          "Using SHAKE or a sponge with too small a capacity.",
          "Aggregating signatures without protection against rogue-key attacks.",
        ],
        formulas: [
          "Schnorr: $s=k+ex$; verify $g^s=R\\,y^e$, $e=H(R\\Vert m)$",
          "sponge security $\\approx\\min(2^{c/2},2^{n/2})$ for collisions at output $n$",
          "Fiat-Shamir: challenge $=H(\\text{commitment},m)$",
        ],
      },
      quiz: [
        mc("Basics", "Collision resistance means it is infeasible to find", "any two different inputs with the same hash", ["the input from a given hash", "the key", "a short input"], "A pair $x\\neq x'$ with $H(x)=H(x')$."),
        mc("Basics", "A digital signature is created with the", "private key and verified with the public key", ["public key and verified with the private key", "shared secret only", "hash only"], "Only the key owner can sign."),
        mc("Key ideas", "By the birthday bound an $n$-bit hash has collision work about", "$2^{n/2}$", ["$2^n$", "$n$", "$2^{2n}$"], "Hence SHA-256 gives $2^{128}$."),
        mc("Key ideas", "HMAC is preferred to $H(k\\Vert m)$ because the latter is vulnerable to", "length extension attacks", ["birthday attacks only", "quantum computers", "nothing"], "For Merkle-Damgård hashes."),
        mc("Worked examples", "SHA-256 of \"hello\" and \"hellp\" differ in about", "half of the $256$ bits", ["$1$ bit", "none", "all bits"], "$131$ bits (the avalanche effect)."),
        mc("Worked examples", "A Merkle inclusion proof for $8$ leaves has", "$3$ hashes", ["$8$ hashes", "$1$ hash", "$64$ hashes"], "$\\log_28$."),
        mc("Worked examples", "In the toy ECDSA nonce-reuse example the recovered private key is", "$7$", ["$3$", "$19$", "$10$"], "$d=(sk-z)/r$.", true),
        mc("Theory and proofs", "The probability of a shared birthday among $23$ people is about", "$0.51$", ["$0.06$", "$0.99$", "$0.2$"], "Birthday paradox."),
        mc("Theory and proofs", "A MAC differs from a signature in that it", "uses a shared key, so it gives no non-repudiation", ["uses a public key", "cannot be verified", "needs no hash"], "Either party could have created the tag."),
        mc("Theory and proofs", "A Lamport signature key can be used", "only once", ["unlimited times", "twice", "never"], "A second signature reveals more secrets.", true),
        mc("Common mistakes", "Storing passwords with a fast hash like SHA-256 is bad because", "attackers can test billions of guesses per second", ["the hash is reversible", "it is too slow", "it has no output"], "Use salted bcrypt or Argon2."),
        mc("Common mistakes", "A repeated ECDSA nonce", "reveals the private key", ["is harmless", "speeds up signing", "is required"], "The equations become linear."),
        mc("Common mistakes", "Comparing MAC tags with ordinary equality can leak", "timing information", ["the key directly", "nothing", "the hash function"], "Use constant-time comparison.", true),
        mc("Quick reference", "A salt in password hashing", "makes each user's hash different and defeats precomputed tables", ["encrypts the password", "is secret", "speeds up hashing"], "It need not be secret."),
        mc("Quick reference", "EdDSA avoids nonce failures by", "deriving the nonce deterministically from the key and message", ["using a smaller key", "skipping the hash", "using RSA"], "No random number needed."),
      ],
    },
    {
      id: "zero-knowledge-proofs-schnorr-simulation-fiat-shamir-snarks",
      subject: "Computer Science",
      stage: "Graduate",
      review: GRAD_NOTE,
      title: "Zero-Knowledge Proofs: Schnorr, Simulators, Fiat-Shamir and SNARKs",
      keywords: ["zero knowledge proof completeness soundness zero knowledge", "schnorr identification protocol", "simulator argument for zero knowledge", "special soundness and extractor", "fiat shamir transform non interactive proof", "zk snark and succinct proofs", "zero knowledge proof of graph three coloring", "proof of knowledge versus proof of membership", "what is a zero knowledge proof", "how can you prove knowledge of a secret without revealing it"],
      intro: [
        "A **zero-knowledge proof** lets a **prover** convince a **verifier** that a statement is true **without revealing anything else**. The prover can show that she knows the password for an account without sending the password, that a number is a quadratic residue without revealing its square root, that a transaction is valid without showing the amounts, or that she is over $18$ without showing her birth date. The idea, introduced by Goldwasser, Micali and Rackoff in 1985, sounds paradoxical; it is made precise with **simulators**.",
        "A proof system has three properties. **Completeness:** if the statement is true and both parties follow the protocol, the verifier accepts. **Soundness:** if the statement is false, no cheating prover can make the verifier accept, except with small probability. **Zero-knowledge:** whatever the verifier sees in the interaction could have been **generated by itself** without the prover's help, so it learns nothing it could not have computed alone. The formal tool is the **simulator**: an efficient algorithm that, given only the statement, produces transcripts indistinguishable from real ones.",
        "For statements of the form \"I know a **witness** $w$ with $R(x,w)=1$\" (for example a discrete logarithm, a Sudoku solution, a satisfying assignment) the protocol is a **proof of knowledge**: soundness is strengthened to require that a prover who convinces the verifier must really **know** $w$, formalized by an **extractor** that recovers $w$ from the prover. Goldreich, Micali and Wigderson (1986) showed that every language in $\\mathsf{NP}$ has a zero-knowledge proof (assuming one-way functions exist), and modern **succinct** systems make such proofs tiny and fast to verify.",
      ],
      key: [
        "**Three properties:** completeness, soundness, zero-knowledge (existence of a simulator for every verifier).",
        "**Schnorr identification:** public $g$ of prime order $q$, $y=g^x$. The prover sends $t=g^r$ (commitment); the verifier sends a random challenge $c\\in\\mathbb Z_q$; the prover answers $s=r+cx\\bmod q$; the verifier checks $g^s=t\\cdot y^c$.",
        "**Special soundness:** from **two** accepting transcripts $(t,c,s)$ and $(t,c',s')$ with the same $t$ and $c\\neq c'$ one extracts the witness $x=\\frac{s-s'}{c-c'}\\bmod q$. A prover who could answer two different challenges must know $x$.",
        "**Honest-verifier zero-knowledge simulator:** choose $s$ and $c$ at random and set $t=g^s\\cdot y^{-c}$; the triple $(t,c,s)$ is distributed exactly like a real transcript and was made without $x$.",
        "**Error reduction:** repeat $k$ times independently; soundness error $\\varepsilon^k$ (for an error-$\\frac12$ protocol, $2^{-k}$).",
        "**Fiat-Shamir transform:** replace the verifier's random challenge by $c=H(t,\\text{statement},\\text{message})$, giving a **non-interactive** proof (and, with a message, a **signature** such as Schnorr's).",
        "**zk-SNARK:** a **s**uccinct **n**on-interactive **ar**gument of **k**nowledge: proofs of a few hundred bytes, verified in milliseconds, for any computation expressed as an arithmetic circuit; **STARKs** avoid the trusted setup and rely on hashes only.",
      ],
      theory: [
        "**Why the simulator captures \"no knowledge\".** The verifier's entire view is the transcript. If a simulator **without the witness** can produce transcripts with the same distribution, then anything the verifier could compute from the real interaction it could have computed on its own: the interaction adds no knowledge. Depending on how close the distributions are the proof is **perfect**, **statistical** or **computational** zero-knowledge. Schnorr's protocol is perfect zero-knowledge against an **honest** verifier (one who chooses $c$ at random); against a cheating verifier who chooses $c$ after seeing $t$ adaptively, slightly more work is needed, usually by rewinding.",
        "**Why the proof is convincing.** Soundness is the **extraction** argument: if a prover can answer two different challenges for the same commitment, then $g^s=ty^c$ and $g^{s'}=ty^{c'}$ give $g^{s-s'}=y^{c-c'}$ and so $x=(s-s')(c-c')^{-1}\\bmod q$. A prover who does not know $x$ can prepare an answer for **one** challenge only (as the simulator does) and so passes with probability about $\\frac1q$: with $q\\approx2^{256}$ this is negligible, and Schnorr needs only one round, unlike combinatorial protocols with error $\\frac12$.",
        "**Fiat-Shamir and the random oracle.** If the verifier is public-coin (its messages are just random bits), it can be replaced by a hash of the prover's first message. The result is non-interactive and anyone can verify, which turns identification into signatures and proofs into **certificates**. Security is proved in the random oracle model; the challenge must hash **everything** that the statement depends on (otherwise the Fiat-Shamir weakness lets the prover choose a statement after seeing the challenge, as in the attacks on poorly implemented systems).",
        "**How SNARKs work.** To prove \"I know $w$ with $F(x,w)=y$\" the computation is compiled into an **arithmetic circuit** (constraints over a large field, e.g. R1CS), which is turned into a statement about **polynomials** that hold iff the constraints are satisfied. The prover commits to the polynomials with a **polynomial commitment** (KZG, FRI) and the verifier checks the identity at a few random points; by the Schwartz-Zippel lemma a false statement fails with overwhelming probability. Groth16 proofs are about $200$ bytes and verified in a few milliseconds whatever the size of $F$, at the price of a circuit-specific trusted setup and heavy proving time.",
      ],
      proofs: [
        "**Schnorr in numbers.** Group: the subgroup of order $q=11$ generated by $g=2$ in $\\mathbb Z_{23}^*$ (since $2^{11}\\equiv1\\pmod{23}$). Secret $x=7$, public $y=2^7\\bmod23=13$. The prover picks $r=4$ and sends $t=2^4=16$. The verifier sends $c=5$. The prover answers $s=r+cx=4+35=39\\equiv6\\pmod{11}$. The verifier checks $g^s=2^6=64\\equiv18$ and $t\\,y^c=16\\cdot13^5\\bmod23=18$: equal, accepted. The verifier learned $t,c,s$ but not $x$ ($s$ is masked by the random $r$).",
        "**The simulator, with the same numbers.** Without knowing $x$, pick $s=3$ and $c=9$ at random, and set $t=g^sy^{-c}\\bmod23=18$. The triple $(t,c,s)=(18,9,3)$ passes the check: $g^s=2^3=8$ and $t\\,y^c=18\\cdot13^9\\bmod23=8$. It was produced without the secret, and it has the same distribution as a real transcript (in both cases $c$ and $s$ are uniform and $t$ is determined by them), so the real transcript carries no information about $x$.",
        "**The extractor.** Rewind a prover that committed $t=16$: challenge $c=5$ gave $s=6$ and challenge $c'=8$ gives $s'=4+8\\cdot7=60\\equiv5\\pmod{11}$ (both accepted: $2^5=32\\equiv9$ and $16\\cdot13^8\\bmod23=9$). Then $x=\\frac{s-s'}{c-c'}=\\frac{6-5}{5-8}=\\frac{1}{-3}\\bmod11=7$: the witness is recovered. A prover without $x$ would need to know the answers to both challenges, which is equivalent to knowing $x$.",
        "**Cheating probability.** In the toy group a cheater who guesses the challenge in advance succeeds with probability $\\frac1{11}=0.09$ per run; with a $256$-bit group order it is $2^{-256}$. In the cave-style protocols with soundness error $\\frac12$ per round, $20$ independent rounds give $2^{-20}=9.5\\times10^{-7}$ and $40$ rounds about $10^{-12}$.",
        "**Graph 3-coloring.** The prover knows a proper $3$-coloring of a graph with $m$ edges. In each round she randomly permutes the three colors, **commits** to the color of every vertex (hash or encryption commitments), and the verifier picks a random edge; she opens the two endpoints, which must show two different colors. Because of the random permutation the two revealed colors are a uniformly random pair of distinct colors: no knowledge. A cheater with an improper coloring has at least one bad edge, caught with probability $\\geq\\frac1m$ per round, so $m^2$ rounds leave error at most $(1-\\frac1m)^{m^2}\\leq e^{-m}$: for $m=100$ that is below $10^{-43}$. Since $3$-coloring is $\\mathsf{NP}$-complete, this gives a zero-knowledge proof for all of $\\mathsf{NP}$.",
        "**Fiat-Shamir signature.** Make Schnorr non-interactive by $c=H(t\\Vert m)$: sign a message $m$ by choosing $r$, $t=g^r$, $c=H(t\\Vert m)$, $s=r+cx$; the signature is $(t,s)$ (or $(c,s)$) and anyone checks $g^s=t\\,y^{H(t\\Vert m)}$. Like ECDSA, it needs a fresh random $r$ per signature: with the same $r$ and two messages $c\\neq c'$, the extractor formula above gives $x$.",
      ],
      example: [
        "**Privacy-preserving payments and rollups.** Zcash uses zk-SNARKs to show that a shielded transaction is valid (inputs equal outputs, no double spend) without revealing sender, receiver or amount; blockchain **rollups** post a succinct validity proof for thousands of transactions, verified on-chain in milliseconds.",
        "**Anonymous credentials and identity.** A user proves \"my credential is signed by this authority and I am over $18$\" without revealing the credential; passwordless login proves knowledge of a key without sending it.",
        "**Verifiable computation and machine learning.** A cloud server proves that it ran a program (or a model) correctly on given inputs; the client checks a tiny proof instead of redoing the computation.",
      ],
      mistakes: [
        "Confusing \"zero-knowledge\" with \"no information at all\": the verifier learns that the statement is true.",
        "Applying Fiat-Shamir while hashing only part of the statement, which lets a malicious prover craft a false proof.",
        "Reusing the commitment randomness $r$ across two proofs, which reveals the witness (as in nonce reuse).",
        "Assuming SNARKs need no assumptions: they rely on trusted setups or on cryptographic assumptions, and bugs in circuits (under-constrained variables) are a common real-world failure.",
        "Treating soundness error as small without checking the number of rounds or the challenge space.",
      ],
      formulas: [
        "Schnorr: $t=g^r$, $c$ random, $s=r+cx\\bmod q$; accept iff $g^s=t\\,y^c$",
        "extractor: $x=(s-s')/(c-c')\\bmod q$",
        "simulator: $t=g^sy^{-c}$ for random $s,c$",
        "soundness after $k$ rounds with error $\\varepsilon$: $\\varepsilon^k$",
        "Fiat-Shamir: $c=H(t,\\text{statement},m)$",
      ],
      deep: {
        intro: [
          "**Commitments and the power of NP.** A **commitment** scheme lets the prover **bind** herself to a value and **hide** it, then open it later (hash-based or Pedersen, $C=g^mh^r$). Every language in $\\mathsf{NP}$ has a zero-knowledge proof (GMW), using commitments and $3$-coloring; $\\mathsf{IP}=\\mathsf{PSPACE}$ proofs can be made zero-knowledge too (with a stronger assumption).",
          "**Sigma protocols and composition.** Schnorr's three-move structure (commit, challenge, response) is a **sigma protocol**; AND and OR compositions let one prove \"I know $x_1$ or $x_2$\" without revealing which (ring signatures, anonymous voting). **Bulletproofs** give short range proofs (\"$0\\leq v<2^{64}$\") with no trusted setup and logarithmic size.",
          "**Modern proof systems.** Groth16 and PLONK use pairings and polynomial commitments; **STARKs** (FRI over hash functions) are transparent and post-quantum secure but larger ($\\sim100$ KB). Recursive proofs verify one proof inside another to compress long computations (zkVMs). Proving costs are still $10^3$ to $10^6$ times the cost of the plain computation, an active area of engineering.",
        ],
        key: [
          "**Pedersen commitment:** perfectly hiding, computationally binding.",
          "**Sigma protocols:** AND/OR composition, ring signatures.",
          "**STARKs:** transparent, hash-based, larger proofs.",
        ],
        example: [
          "**Pedersen.** $C=g^mh^r$ hides $m$ perfectly (for uniform $r$) and cannot be opened to another value unless one knows $\\log_gh$; commitments to $m_1$ and $m_2$ multiply to a commitment to $m_1+m_2$, which allows proving that amounts balance.",
          "**OR proof.** To prove knowledge of $x$ for $y_1$ **or** $y_2$ the prover runs a real Schnorr proof for the one she knows and simulates the other, splitting the challenge so that the two sub-challenges sum to $c$.",
          "**Proof sizes.** Groth16 about $200$ bytes; PLONK about $500$ bytes to $1$ KB; STARK about $50$ to $200$ KB; Bulletproof range proofs about $700$ bytes for a $64$-bit range.",
        ],
        mistakes: [
          "Using a trusted-setup SNARK without verifying that the setup \"toxic waste\" was destroyed.",
          "Comparing proof sizes without comparing prover time and trust assumptions.",
          "Treating a ring signature as hiding the signer from a party that controls the other ring members' keys.",
        ],
        formulas: [
          "Pedersen: $C=g^mh^r$; $C(m_1,r_1)C(m_2,r_2)=C(m_1+m_2,r_1+r_2)$",
          "OR proof: challenges $c_1+c_2=c$, one simulated",
          "STARK: transparent (no trusted setup), proof $\\sim$ polylog size in the computation",
        ],
      },
      quiz: [
        mc("Basics", "A zero-knowledge proof convinces the verifier that a statement is true and", "reveals nothing else", ["reveals the witness", "needs a trusted third party", "is always interactive"], "The verifier learns only that it is true."),
        mc("Basics", "Soundness means that if the statement is false", "no cheating prover convinces the verifier except with small probability", ["the verifier always accepts", "the proof is short", "the prover learns the witness"], "Cheaters are caught."),
        mc("Key ideas", "The simulator argument shows zero-knowledge because the verifier's view", "could be produced without the witness with the same distribution", ["is random", "contains the witness", "is secret"], "So it adds no knowledge."),
        mc("Key ideas", "The Fiat-Shamir transform replaces the verifier's challenge by", "a hash of the prover's commitment and the statement", ["a random number from the prover", "a constant", "the witness"], "It makes the proof non-interactive."),
        mc("Worked examples", "In the toy Schnorr protocol ($x=7$, $r=4$, $c=5$, $q=11$) the response $s$ is", "$6$", ["$39$", "$4$", "$11$"], "$39\\bmod11$."),
        mc("Worked examples", "The extractor with $(c,s)=(5,6)$ and $(c',s')=(8,5)$ recovers $x=$", "$7$", ["$1$", "$3$", "$5$"], "$(6-5)/(5-8)\\bmod11$."),
        mc("Worked examples", "With soundness error $\\frac12$ per round, $20$ independent rounds give error", "$2^{-20}\\approx10^{-6}$", ["$\\frac1{20}$", "$\\frac12$", "$2^{-2}$"], "Errors multiply.", true),
        mc("Theory and proofs", "Special soundness extracts the witness from", "two accepting transcripts with the same commitment and different challenges", ["one transcript", "the verifier's coins", "the public key"], "$x=(s-s')/(c-c')$."),
        mc("Theory and proofs", "In the $3$-coloring protocol the prover permutes the colors randomly so that", "the two revealed colors are a random pair of distinct colors", ["the verifier learns the coloring", "the graph changes", "the proof is shorter"], "No knowledge leaks."),
        mc("Theory and proofs", "A SNARK verifier can check a proof for a huge computation quickly because", "it checks polynomial identities at a few random points", ["it re-runs the computation", "it trusts the prover", "the proof is the answer"], "By Schwartz-Zippel.", true),
        mc("Common mistakes", "Reusing the commitment randomness $r$ in two Schnorr proofs", "lets an observer extract the secret", ["is safe", "halves the proof", "is required"], "It acts as a repeated nonce."),
        mc("Common mistakes", "Fiat-Shamir is insecure if the hash input omits", "part of the statement being proved", ["the key", "the output length", "the time"], "The prover could adapt the statement to the challenge."),
        mc("Common mistakes", "Zero-knowledge proofs reveal", "that the statement is true", ["nothing at all", "the witness", "the verifier's key"], "Only that.", true),
        mc("Quick reference", "A zk-SNARK proof is typically", "a few hundred bytes and verified in milliseconds", ["gigabytes", "as long as the computation", "unverifiable"], "Succinct."),
        mc("Quick reference", "STARKs differ from Groth16 SNARKs in that they", "need no trusted setup and are hash-based", ["are smaller", "need a trusted setup", "are not zero-knowledge"], "But the proofs are larger."),
      ],
    },
  );

  // ---- Symmetric encryption: counter mode; the two-time pad. ----
  const ctrMode = (() => {
    let inner = text(240, 16, "CTR mode: the block cipher makes a keystream; XOR with the message", label("fg-ta", "middle", 12));
    [0, 1, 2].forEach((i) => {
      const x = 40 + i * 150;
      inner += text(x + 50, 42, `nonce ‖ ${i + 1}`, label("fg-tm", "middle", 11));
      inner += arrow(x + 50, 48, x + 50, 66, "fg-ink");
      inner += rect(x, 68, 100, 34, "fg-fill-a", 6) + text(x + 50, 90, "E_k (AES)", label("fg-ta", "middle", 12));
      inner += arrow(x + 50, 102, x + 50, 128, "fg-ink");
      inner += circle(x + 50, 142, 14, "fg-fill-b") + text(x + 50, 148, "⊕", label("fg-t", "middle", 15));
      inner += text(x + 6, 124, "keystream", label("fg-tm", "start", 10));
      inner += arrow(x + 98, 142, x + 66, 142, "fg-ink") + text(x + 108, 146, `m${i + 1}`, label("fg-t", "start", 11));
      inner += arrow(x + 50, 156, x + 50, 178, "fg-ink") + text(x + 50, 194, `c${i + 1}`, label("fg-tc", "middle", 13));
    });
    inner += text(240, 222, "never reuse a nonce: the same keystream would give c1 ⊕ c2 = m1 ⊕ m2", label("fg-tb", "middle", 11));
    return FG.svg(inner, "Counter mode encryption: for each block the cipher E sub k encrypts the nonce concatenated with a counter to produce a keystream block, which is XORed with the plaintext block to give the ciphertext block", { w: 480, h: 236 });
  })();
  const twoTime = (() => {
    const rows = [["m1 = \"Hello\"", "48 65 6c 6c 6f"], ["m2 = \"World\"", "57 6f 72 6c 64"], ["same keystream", "a1 b2 c3 d4 e5"], ["c1 = m1 ⊕ ks", "e9 d7 af b8 8a"], ["c2 = m2 ⊕ ks", "f6 dd b1 b8 81"], ["c1 ⊕ c2", "1f 0a 1e 00 0b"], ["m1 ⊕ m2", "1f 0a 1e 00 0b"]];
    let inner = text(240, 16, "the two-time pad: the key cancels out", label("fg-ta", "middle", 13));
    rows.forEach(([a, b], i) => {
      const y = 28 + i * 30; const hot = i >= 5;
      inner += rect(40, y, 400, 26, hot ? "fg-fill-b" : i === 2 ? "fg-fill-d" : "fg-fill-a", 4) + text(60, y + 18, a, label("fg-t", "start", 12)) + text(290, y + 18, b, label("fg-t", "start", 13));
    });
    inner += text(240, 252, "an eavesdropper who sees c1 and c2 learns m1 ⊕ m2 and can guess both texts", label("fg-tb", "middle", 11));
    return FG.svg(inner, "A table showing two messages Hello and World encrypted with the same keystream: XORing the two ciphertexts gives 1f 0a 1e 00 0b, which equals the XOR of the two plaintexts, so the key cancels", { w: 480, h: 266 });
  })();
  FIGURES["symmetric-encryption-block-ciphers-modes-ind-cpa"] = [
    { section: "Key ideas", caption: "Counter mode turns a block cipher into a stream cipher.", svg: ctrMode },
    { section: "Worked examples", caption: "Reusing a keystream leaks the XOR of the two messages.", svg: twoTime },
  ];

  // ---- Public-key: toy RSA; the elliptic curve over F17. ----
  const rsa = (() => {
    const box = (y, a, b, cls) => rect(30, y, 420, 40, cls, 6) + text(46, y + 17, a, label("fg-ta", "start", 12)) + text(46, y + 33, b, label("fg-t", "start", 12));
    let inner = box(14, "key generation", "p = 61, q = 53  →  n = 3233, φ = 3120;  e = 17, d = 2753", "fg-fill-a");
    inner += box(64, "encrypt  c = m^e mod n", "m = 65  →  c = 65^17 mod 3233 = 2790", "fg-fill-b");
    inner += box(114, "decrypt  m = c^d mod n", "2790^2753 mod 3233 = 65", "fg-fill-c");
    inner += box(164, "sign / verify", "s = 65^2753 mod 3233 = 588;  588^17 mod 3233 = 65  ✓", "fg-fill-d");
    inner += text(240, 226, "public key (3233, 17); private key d = 2753; textbook RSA is malleable: 2790 × 1752 → 130", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A toy RSA example: primes 61 and 53 give n equal 3233 and phi equal 3120 with e 17 and d 2753; message 65 encrypts to 2790 and decrypts back, and the signature 588 verifies", { w: 480, h: 240 });
  })();
  const curve = (() => {
    const c = chart({ x: [-1, 17.5], y: [-1, 17.5], pad: { l: 30, r: 16, t: 20, b: 30 } });
    let inner = c.axes({ xlabel: "x", ylabel: "y", origin: false, xticks: [[0], [5], [10], [15]], yticks: [[5], [10], [15]] });
    for (let x = 0; x < 17; x++) for (let y = 0; y < 17; y++) if ((y * y - (x ** 3 + 2 * x + 2)) % 17 === 0) inner += c.point(x, y, "fg-dot", 3);
    const named = [[5, 1, "G", "fg-ta"], [6, 3, "2G = shared secret", "fg-tc"], [10, 6, "3G = A", "fg-tb"], [0, 6, "7G = B", "fg-tb"]];
    named.forEach(([x, y, s, cls]) => { inner += c.point(x, y, "fg-solid-a", 5.5) + c.text(x + 0.5, y - 0.9, s, label(cls, "start", 11)); });
    inner += c.text(8, 16.3, "y² = x³ + 2x + 2 over F17: 18 points + infinity", label("fg-tm", "middle", 11));
    return c.wrap(inner, "The 18 affine points of the elliptic curve y squared equals x cubed plus 2x plus 2 over the field with 17 elements, with the generator G equal (5,1), 2G equal (6,3), 3G equal (10,6) and 7G equal (0,6) marked; the ECDH shared secret is 2G");
  })();
  FIGURES["public-key-cryptography-rsa-diffie-hellman-elliptic-curves"] = [
    { section: "Key ideas", caption: "Toy RSA: encrypt, decrypt and sign with n = 3233.", svg: rsa },
    { section: "Worked examples", caption: "A small elliptic curve: Alice's 3G and Bob's 7G give the shared point 21G = 2G.", svg: curve },
  ];

  // ---- Hashes: Merkle proof; birthday curve. ----
  const merkle = (() => {
    const node = (x, y, str, cls) => rect(x - 26, y - 14, 52, 28, cls, 5) + text(x, y + 4, str, label("fg-t", "middle", 11));
    const xs = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => 30 + i * 60);
    let inner = "";
    const lv1 = [[60, "H12"], [180, "H34"], [300, "H56"], [420, "H78"]];
    const lv2 = [[120, "H1234"], [360, "H5678"]];
    xs.forEach((x, i) => { inner += line(x, 168, lv1[Math.floor(i / 2)][0], 126, "fg-axis"); });
    lv1.forEach(([x], i) => { inner += line(x, 126, lv2[Math.floor(i / 2)][0], 84, "fg-axis"); });
    lv2.forEach(([x]) => { inner += line(x, 84, 240, 42, "fg-axis"); });
    inner += node(240, 34, "root", "fg-fill-a");
    lv2.forEach(([x, s], i) => { inner += node(x, 84, s, i === 0 ? "fg-fill-b" : "fg-fill-c"); });
    lv1.forEach(([x, s], i) => { inner += node(x, 126, s, i === 0 ? "fg-fill-b" : "fg-box"); });
    xs.forEach((x, i) => { inner += node(x, 168, "h" + (i + 1), i === 2 ? "fg-fill-a" : i === 3 ? "fg-fill-c" : "fg-box"); });
    inner += text(240, 206, "proof that h3 is in the tree: send h4, H12 and H5678 (3 = log2 8 hashes)", label("fg-tc", "middle", 11));
    inner += text(240, 224, "the verifier recomputes the path to the root and compares", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A Merkle tree over eight leaf hashes with the proof for leaf three: the sibling leaf h4, the hash H12 and the hash H5678 are the three hashes needed to recompute the root", { w: 480, h: 236 });
  })();
  const birthday = (() => {
    const c = chart({ x: [0, 62], y: [0, 1.08], pad: { l: 46, r: 16, t: 24, b: 40 } });
    let inner = c.axes({ xlabel: "people in the room", ylabel: "P(shared birthday)", origin: false, xticks: [[0], [20], [40], [60]], yticks: [[0.5], [1]] });
    const pr = (n) => { let p = 1; for (let i = 0; i < n; i++) p *= (365 - i) / 365; return 1 - p; };
    for (let n = 0; n < 60; n++) inner += c.line(n, pr(n), n + 1, pr(n + 1), "fg-a");
    inner += c.line(0, 0.5, 62, 0.5, "fg-c", true) + c.point(23, pr(23), "fg-dot", 5) + c.text(25, 0.42, "23 people: 0.507", label("fg-tb", "start", 11));
    inner += c.point(57, pr(57), "fg-dot", 5) + c.text(55, 0.93, "57 people: 0.99", label("fg-tb", "end", 11));
    inner += c.text(30, 0.1, "collisions appear after about √N draws: 2^(n/2) for an n-bit hash", label("fg-tm", "middle", 11));
    return c.wrap(inner, "Chart of the probability that two people in a room share a birthday: it passes one half at 23 people and reaches 0.99 at 57 people, showing that collisions appear after about the square root of the number of possibilities");
  })();
  FIGURES["cryptographic-hash-functions-macs-merkle-trees-digital-signatures"] = [
    { section: "Key ideas", caption: "A Merkle inclusion proof needs only log2 N hashes.", svg: merkle },
    { section: "Worked examples", caption: "The birthday paradox: collisions after about the square root of N draws.", svg: birthday },
  ];

  // ---- Zero knowledge: the Schnorr protocol; real versus simulated transcript. ----
  const schnorr = (() => {
    let inner = rect(30, 14, 130, 34, "fg-fill-a", 6) + text(95, 36, "Prover (knows x = 7)", label("fg-ta", "middle", 11)) + rect(320, 14, 130, 34, "fg-fill-b", 6) + text(385, 36, "Verifier (knows y = 13)", label("fg-tb", "middle", 11));
    inner += line(95, 48, 95, 196, "fg-axis", true) + line(385, 48, 385, 196, "fg-axis", true);
    inner += text(95, 70, "pick r = 4", label("fg-t", "middle", 11));
    inner += arrow(95, 90, 385, 90, "fg-ink") + text(240, 82, "t = g^r = 16", label("fg-ta", "middle", 12));
    inner += text(385, 112, "random c = 5", label("fg-t", "middle", 11));
    inner += arrow(385, 128, 95, 128, "fg-ink") + text(240, 120, "challenge c = 5", label("fg-tb", "middle", 12));
    inner += text(95, 150, "s = r + c·x mod 11 = 6", label("fg-t", "middle", 11));
    inner += arrow(95, 166, 385, 166, "fg-ink") + text(240, 158, "response s = 6", label("fg-ta", "middle", 12));
    inner += text(385, 188, "g^s = 18 = t·y^c  ✓", label("fg-tc", "middle", 11));
    inner += text(240, 222, "group: order 11 inside Z23*, g = 2, y = g^7 = 13", label("fg-tm", "middle", 11));
    return FG.svg(inner, "The Schnorr identification protocol with numbers: the prover sends t equal 16, the verifier sends the challenge 5, the prover answers s equal 6 and the verifier checks that g to the s equals t times y to the c, both 18", { w: 480, h: 236 });
  })();
  const simulated = (() => {
    const col = (x, title, rows, cls) => {
      let s = rect(x, 16, 200, 150, cls, 8) + text(x + 100, 38, title, label("fg-t", "middle", 13));
      rows.forEach((r, i) => { s += text(x + 100, 66 + i * 24, r, label("fg-t", "middle", 12)); });
      return s;
    };
    let inner = col(20, "real transcript", ["uses the secret x = 7", "r = 4, c = 5", "(t, c, s) = (16, 5, 6)", "g^s = 18 = t·y^c  ✓"], "fg-fill-a");
    inner += col(260, "simulated (no secret)", ["picks s = 3, c = 9 at random", "t = g^s · y^(-c) = 18", "(t, c, s) = (18, 9, 3)", "g^s = 8 = t·y^c  ✓"], "fg-fill-b");
    inner += text(240, 192, "both pass the check and have the same distribution", label("fg-tc", "middle", 12));
    inner += text(240, 214, "so the verifier's view reveals nothing about x", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A real Schnorr transcript made with the secret and a simulated transcript made without it, (16,5,6) and (18,9,3), both satisfy the verification equation and have the same distribution, so the verifier learns nothing about the secret", { w: 480, h: 226 });
  })();
  FIGURES["zero-knowledge-proofs-schnorr-simulation-fiat-shamir-snarks"] = [
    { section: "Key ideas", caption: "Schnorr's identification protocol with the toy numbers.", svg: schnorr },
    { section: "Worked examples", caption: "A simulator makes accepting transcripts without the secret.", svg: simulated },
  ];
})();
