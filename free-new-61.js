// Free-response questions for guides added after the first library (batch 61: computer science, graduate, cryptography).

(() => {
  Object.assign(FREE_RESPONSE, {
    "symmetric-encryption-block-ciphers-modes-ind-cpa": [
      fr(
        "(a) Encrypt $m=1011001$ with the one-time pad key $k=0110101$ and decrypt it. (b) How long does exhausting a $128$-bit key take at $10^{15}$ guesses per second? (c) Show that a deterministic scheme is not IND-CPA secure. (d) Why does ECB mode leak the structure of an image?",
        "**(a)** $c=m\\oplus k=1101100$; decrypting gives $c\\oplus k=1011001=m$.",
        "**(b)** $2^{128}/10^{15}\\approx3.4\\times10^{23}$ seconds, about $1.1\\times10^{16}$ years: infeasible.",
        "**(c)** The attacker submits $m_0\\neq m_1$ and receives $c=\\text{Enc}(m_b)$. It asks for $\\text{Enc}(m_0)$; if the scheme is deterministic and the answer equals $c$ then $b=0$, otherwise $b=1$. It wins with probability $1$, so a secure scheme must be randomized or stateful.",
        "**(d)** ECB encrypts each block independently with the same key, so equal plaintext blocks (large uniform regions of an image) give equal ciphertext blocks and the outline of the picture remains visible.",
      ),
      fr(
        "(a) Two messages are encrypted in CTR mode with the same keystream. What does $c_1\\oplus c_2$ reveal? (b) When does a $64$-bit block cipher in CBC mode start to leak and how much data is that? And for AES? (c) How many queries does a padding oracle attack need for one $16$-byte block? (d) Why use encrypt-then-MAC?",
        "**(a)** $c_1\\oplus c_2=m_1\\oplus m_2$: the key stream cancels, so the attacker learns the XOR of the plaintexts and can often recover both by guessing words (crib dragging).",
        "**(b)** After about $2^{32}$ blocks (the birthday bound): $2^{32}\\cdot8$ bytes $=34$ GB. For AES with $128$-bit blocks the limit is $2^{64}$ blocks, about $3\\times10^{20}$ bytes, far beyond practical traffic.",
        "**(c)** About $256$ queries per byte, so at most $16\\cdot256=4096$ queries for a block, without knowing the key.",
        "**(d)** Encryption alone does not detect modification (CTR is malleable and CBC has padding oracles). Computing a MAC over the ciphertext and verifying it **first** rejects any altered ciphertext before it is decrypted or parsed, so no oracle exists; AEAD modes such as AES-GCM build this in.",
      ),
    ],
    "public-key-cryptography-rsa-diffie-hellman-elliptic-curves": [
      fr(
        "Toy RSA with $p=11$, $q=13$. (a) Compute $n$, $\\varphi(n)$ and the private exponent for $e=7$. (b) Encrypt $m=9$ and decrypt. (c) Sign $9$ and verify. (d) Why is textbook RSA malleable?",
        "**(a)** $n=143$, $\\varphi=10\\cdot12=120$; $d=7^{-1}\\bmod120=103$ since $7\\cdot103=721=6\\cdot120+1$.",
        "**(b)** $c=9^7\\bmod143=48$; $48^{103}\\bmod143=9$.",
        "**(c)** $s=9^{103}\\bmod143=113$; the verifier computes $113^7\\bmod143=9$, which matches.",
        "**(d)** $E(m_1)E(m_2)=(m_1m_2)^e$, so multiplying two ciphertexts gives a valid ciphertext of the product of the plaintexts without the key; an attacker can modify messages predictably. Padding (OAEP) destroys this structure.",
      ),
      fr(
        "(a) Diffie-Hellman with $p=23$, $g=5$, $a=4$, $b=3$: find the public values and the shared secret. (b) On the curve $y^2=x^3+2x+2$ over $\\mathbb F_{17}$ with $G=(5,1)$ (order $19$), $2G=(6,3)$ and $5G=(9,16)$: what is the ECDH shared point for $a=2$, $b=5$? (c) What does a man in the middle do to an unauthenticated exchange? (d) Show how Shor's algorithm factors $21$ with $a=2$.",
        "**(a)** $A=5^4\\bmod23=4$, $B=5^3\\bmod23=10$. Alice: $10^4\\bmod23=18$; Bob: $4^3\\bmod23=18$. The shared secret is $18$.",
        "**(b)** The shared point is $10G=2\\cdot5\\,G$. Doubling $5G=(9,16)$ gives $(7,11)$, so the shared point is $(7,11)$ (Alice computes $2B=2\\cdot5G$ and Bob $5A=5\\cdot2G$).",
        "**(c)** The attacker runs one exchange with Alice and another with Bob, substituting his own public values: Alice and Bob each end up with a key shared with the attacker, who decrypts and re-encrypts all traffic. Signing the exchanged values (certificates) prevents it.",
        "**(d)** The powers $2^x\\bmod21$ are $1,2,4,8,16,11,1,\\ldots$, with period $r=6$. Then $2^{r/2}=8$ and $\\gcd(8-1,21)=7$, $\\gcd(8+1,21)=3$: the factors are $3$ and $7$. The quantum computer's role is finding the period $r$ quickly.",
      ),
    ],
    "cryptographic-hash-functions-macs-merkle-trees-digital-signatures": [
      fr(
        "(a) About how many random inputs give a $50\\%$ chance of a collision for a $16$-bit hash? (b) How many hashes does a Merkle inclusion proof contain for $16$ leaves, and for $2^{20}$? (c) Why use HMAC instead of $H(k\\Vert m)$? (d) A PIN has $6$ digits and is stored as an unsalted SHA-256: how long does an attacker need at $10^9$ hashes per second?",
        "**(a)** $1.18\\cdot\\sqrt{2^{16}}=1.18\\cdot256\\approx302$ inputs.",
        "**(b)** $\\log_216=4$ hashes; for $2^{20}$ leaves $20$ hashes.",
        "**(c)** For Merkle-Damgård hashes (SHA-256) $H(k\\Vert m)$ allows **length extension**: from $H(k\\Vert m)$ and $|k\\Vert m|$ an attacker computes a valid tag for $m\\Vert\\text{pad}\\Vert m'$ without the key. HMAC's nested construction prevents this.",
        "**(d)** $10^6$ possibilities at $10^9$ per second take $10^{-3}$ seconds. A slow salted hash (Argon2, bcrypt) and a longer secret are required; the PIN space is too small to protect.",
      ),
      fr(
        "On the toy curve with $G=(5,1)$ of order $n=19$, private key $d=7$, $Q=(0,6)$: (a) Sign a message with hash $z=6$ using $k=5$ ($5G=(9,16)$). (b) Verify the signature. (c) What if the same $k$ is used for another message? (d) Size of a Lamport signature for a $256$-bit digest?",
        "**(a)** $kG=(9,16)$ so $r=9$; $s=k^{-1}(z+rd)\\bmod19=5^{-1}(6+63)\\bmod19=4\\cdot69\\bmod19=10$ (using $5^{-1}=4$). The signature is $(9,10)$.",
        "**(b)** $w=s^{-1}=2$, $u_1=zw=12$, $u_2=rw=18$. Then $u_1G+u_2Q=12G+18\\cdot7G=138G=5G=(9,16)$ (as $138\\bmod19=5$), whose $x$-coordinate is $9=r$: valid.",
        "**(c)** Two signatures with the same $r$ give $k=(z_1-z_2)/(s_1-s_2)$ and then $d=(s_1k-z_1)/r$: the private key is recovered from two signatures. Use fresh random nonces or deterministic ones (EdDSA, RFC 6979).",
        "**(d)** The signature reveals one $32$-byte secret per digest bit: $256\\times32=8192$ bytes ($8$ KB); the public key has $512$ hashes, $16$ KB. Each key may be used for one signature only.",
      ),
    ],
    "zero-knowledge-proofs-schnorr-simulation-fiat-shamir-snarks": [
      fr(
        "In the subgroup of order $q=11$ generated by $g=2$ in $\\mathbb Z_{23}^*$, the secret is $x=4$. (a) Compute $y$ and run Schnorr with $r=9$, $c=3$. (b) Produce a simulated accepting transcript with $s=5$, $c=2$. (c) Explain why this shows zero-knowledge. (d) What is the chance that a prover who does not know $x$ passes one run?",
        "**(a)** $y=2^4=16$. The prover sends $t=2^9\\bmod23=6$; the challenge is $c=3$; the response is $s=r+cx=9+12=21\\equiv10\\pmod{11}$. Check: $g^s=2^{10}\\bmod23=12$ and $t\\,y^c=6\\cdot16^3\\bmod23=12$: accepted.",
        "**(b)** $t=g^sy^{-c}=2^5\\cdot16^{-2}\\bmod23$: $2^5=9$, $16^2=3$, $3^{-1}=8$, so $t=72\\bmod23=3$. The transcript $(3,2,5)$ passes: $g^s=9$ and $t\\,y^c=3\\cdot3=9$.",
        "**(c)** The simulator produces accepting transcripts with the same distribution as real ones **without the witness**, so whatever the verifier learns from a real run it could have generated itself: the interaction conveys no knowledge about $x$.",
        "**(d)** The cheater must guess the challenge in advance, succeeding with probability $\\frac1q=\\frac1{11}\\approx0.09$ here (and $2^{-256}$ for a realistic group); with two different challenges answered she would know $x$ (special soundness).",
      ),
      fr(
        "(a) In the graph $3$-coloring protocol with $m=20$ edges, how many rounds leave soundness error at most $e^{-20}$ and what is that error? (b) How many rounds of an error-$\\frac12$ protocol give error below $10^{-9}$? (c) Explain Fiat-Shamir and a failure mode. (d) Compare SNARKs and STARKs.",
        "**(a)** A cheater with a bad edge is caught with probability at least $\\frac1m$ per round, so $m^2=400$ rounds give error at most $(1-\\frac1{20})^{400}\\leq e^{-20}\\approx2\\times10^{-9}$.",
        "**(b)** $2^{-k}<10^{-9}$ needs $k=30$ ($2^{-30}=9.3\\times10^{-10}$).",
        "**(c)** The verifier's random challenge is replaced by $c=H(\\text{commitment},\\text{statement},m)$, so the prover can produce the whole proof alone (a non-interactive proof, or a signature when $m$ is a message). If the hash omits part of the statement, a malicious prover can choose the statement after seeing the challenge and fake a proof.",
        "**(d)** SNARKs (Groth16, PLONK) have tiny proofs (hundreds of bytes) and fast verification but some need a trusted setup and rely on pairing-based assumptions. STARKs use only hash functions, need no trusted setup and are post-quantum, at the cost of larger proofs (tens to hundreds of KB).",
      ),
    ],
  });
})();
