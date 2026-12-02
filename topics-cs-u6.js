// Built-in topics (Computer Science, undergraduate, batch 6: networks and the web): HTTP and web
// APIs, network security, wireless networking.
(() => {
  const { chart, text, line, arrow, rect, circle } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const block = (language, ...lines) => "```" + language + "\n" + lines.join("\n") + "\n```";
  const python = (...lines) => block("python", ...lines);
  const plain = (...lines) => block("text", ...lines);

  TOPICS.push(
    {
      id: "http-and-web-apis-rest-json",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "HTTP and Web APIs: Requests, REST and JSON",
      keywords: ["http request and response structure", "http methods get post put delete", "http status codes", "rest api design", "json data format for apis", "idempotent and safe http methods", "http caching with etag and 304", "rate limiting with a token bucket", "http 1.1 versus http 2 versus http 3", "jwt bearer token authentication", "what is http", "what is a rest api", "what is an api", "what is json", "what are http status codes", "what is rate limiting", "what is a jwt"],
      intro: [
        "**HTTP** (HyperText Transfer Protocol) is the application-layer protocol of the web. A **client** sends a **request**, a **server** sends back a **response**, and each exchange is independent: HTTP is **stateless**, meaning the server keeps no memory of earlier requests unless the request itself carries identifying information such as a cookie or a token.",
        "A **web API** uses HTTP to let programs, not just browsers, talk to services: a phone app asks a server for a user's messages, or one company's service asks another's for a payment. **REST** (Representational State Transfer) is the dominant style: every thing (user, order, photo) is a **resource** with a URL, and the standard HTTP **methods** act on it. Data usually travels as **JSON**.",
        "Because the whole internet shares these conventions, a developer who understands HTTP can use or build thousands of services, and can reason about performance (round trips, caching) and reliability (retries, idempotency).",
      ],
      key: [
        "**Request:** a **request line** (`GET /users/42 HTTP/1.1`), **headers** (`Host`, `Accept`, `Authorization`) and an optional **body**. **Response:** a **status line** (`HTTP/1.1 200 OK`), headers (`Content-Type`, `Cache-Control`) and a body.",
        "**Methods:** `GET` reads (safe), `POST` creates or triggers an action, `PUT` replaces a resource, `PATCH` changes part of it, `DELETE` removes it. **Safe** methods do not change state; **idempotent** methods (GET, PUT, DELETE) have the same effect whether sent once or many times.",
        "**Status codes:** `2xx` success (`200 OK`, `201 Created`), `3xx` redirection (`301`, `304 Not Modified`), `4xx` client error (`400`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`, `429 Too Many Requests`), `5xx` server error (`500`, `503`).",
        "**REST principles:** resources identified by URLs, a uniform interface (the standard methods), statelessness, and representations of resources (usually JSON). Example: `GET /users/42`, `POST /users`, `DELETE /users/42`.",
        "**JSON:** a text format for data made of objects (`{\"name\": \"Ana\"}`), arrays, strings, numbers, booleans and `null`.",
        "**HTTP versions:** HTTP/1.1 sends requests one at a time per connection; HTTP/2 **multiplexes** many requests over one connection; HTTP/3 runs over **QUIC** (on UDP) to avoid delays caused by lost packets.",
        "**Caching and limits:** `Cache-Control` and `ETag` let clients reuse responses; servers apply **rate limits**, answering `429` when a client sends too many requests.",
      ],
      theory: [
        "**Statelessness and scalability.** If each request carries everything needed to process it, any server in a pool can handle any request, so capacity grows by adding servers behind a load balancer, and a crashed server loses nothing important. State is moved into a database, or into the client in the form of a cookie or token.",
        "**Idempotency and retries.** Networks fail, so a client that gets no response does not know whether the server acted. Retrying an idempotent request is safe: sending `DELETE /orders/7` twice leaves the same result. Retrying `POST /payments` could charge twice, so APIs let clients send an **idempotency key** that the server uses to detect duplicates.",
        "**Caching.** Reusing a response avoids network round trips and server work. A response may be reused until it expires (`max-age`), or the client can **revalidate**: send `If-None-Match` with the stored `ETag`, and the server answers `304 Not Modified` with no body if the resource is unchanged, saving bandwidth.",
        "**Security context.** Browsers enforce the **same-origin policy**: a page may not read responses from another origin unless the server allows it with **CORS** headers. APIs authenticate requests with **API keys**, session cookies or **bearer tokens** (such as OAuth $2.0$ access tokens or signed **JWTs**) in the `Authorization` header, always over HTTPS.",
      ],
      proofs: [
        "**A raw exchange.** The request and response for reading a user are just text:\n" + plain("GET /users/42 HTTP/1.1", "Host: api.example.com", "Accept: application/json", "Authorization: Bearer <token>", "", "HTTP/1.1 200 OK", "Content-Type: application/json", "Cache-Control: max-age=60", "", "{\"id\": 42, \"name\": \"Ana\", \"email\": \"ana@example.com\"}") + "A blank line separates the headers from the body. The `Host` header lets one server (one IP address) host many sites.",
        "**Counting round trips.** With a round-trip time of $80$ ms, a new HTTPS connection costs: TCP handshake $1$ round trip, TLS $1.2$ handshake $2$ round trips, then the request $1$: $4\\times80=320$ ms until the first byte arrives. With TLS $1.3$ (one round trip) it is $3\\times80=240$ ms. With HTTP/3 over QUIC, which combines the transport and encryption handshakes, it is $2\\times80=160$ ms. Reusing an open connection costs only the request round trip, $80$ ms.",
        "**Idempotency in numbers.** Setting a user's name with `PUT /users/42` and body `{\"name\": \"Ana\"}` sent $1$ time or $5$ times leaves the same state. `POST /users` sent $5$ times because of timeouts creates $5$ users unless the server deduplicates with an idempotency key. This is why retry logic must depend on the method.",
        "**Conditional requests save bandwidth.** A $500$ KB JSON document is fetched once with `ETag: \"v7\"`. On the next visit the client sends `If-None-Match: \"v7\"`. If unchanged, the server replies `304 Not Modified` with about $200$ bytes of headers instead of $500{,}000$ bytes: a saving of more than $99.9\\%$.",
        "**A token-bucket rate limiter.** A bucket holds up to $10$ tokens and refills at $2$ per second; each request uses one token. A client can send a burst of $10$ requests immediately, after which it is limited to $2$ requests per second (the next is allowed after $0.5$ s). Over a long time the average rate cannot exceed the refill rate, yet short bursts are allowed. Exceeding it gets `429` with a `Retry-After` header.",
        "**Inside a JWT.** A JSON Web Token is three Base64URL strings joined by dots: header, payload and signature. The header `eyJhbGciOiJIUzI1NiJ9` decodes to `{\"alg\":\"HS256\"}`. The payload carries claims such as `{\"sub\":\"42\",\"exp\":1900000000}` (who and until when). The signature is an HMAC of the first two parts with a secret key, so a server can check that the token is genuine and unmodified without storing sessions. The payload is **not encrypted**, only encoded, so it must hold no secrets.",
        "**Pagination.** A collection of $10{,}000$ items served $50$ at a time needs $200$ pages. With `GET /items?limit=50&offset=9950` the database must skip $9950$ rows to find the last page, which is slow; **cursor-based** pagination (`GET /items?limit=50&after=<id>`) jumps directly using an index and stays fast, and is safe when items are inserted while the client is reading.\n" + python("import json, urllib.request", "", "req = urllib.request.Request('https://api.example.com/users/42', headers={'Accept': 'application/json'})", "with urllib.request.urlopen(req) as response:", "    print(response.status, json.load(response))"),
      ],
      example: [
        "**A to-do app.** `GET /tasks` lists tasks, `POST /tasks` with `{\"title\": \"Buy milk\"}` returns `201 Created` and the new task with its id, `PATCH /tasks/3` with `{\"done\": true}` marks it done, and `DELETE /tasks/3` removes it. The app needs no special protocol, only HTTP and JSON.",
        "**Redirects.** Requesting `http://example.com` may answer `301 Moved Permanently` with `Location: https://example.com`, so browsers switch to the secure version automatically.",
        "**Error handling.** A client that gets `401` should obtain a new token; `404` means the URL is wrong; `429` means wait and retry later; `503` means the server is overloaded and a retry with **exponential backoff** (wait $1$, $2$, $4$, $8$ seconds) is appropriate.",
      ],
      mistakes: [
        "Using `GET` for actions that change state. Browsers, caches and crawlers assume `GET` is safe and may repeat it.",
        "Returning `200 OK` with an error message in the body instead of a proper `4xx` or `5xx` status code.",
        "Putting secrets in URLs (they appear in logs and history) or in an unencrypted JWT payload.",
        "Retrying non-idempotent requests blindly after a timeout.",
        "Confusing `401` (not authenticated) with `403` (authenticated but not allowed).",
        "Assuming HTTP keeps a session. Each request is independent unless a cookie or token carries the state.",
      ],
      formulas: [
        "safe: no state change (GET); idempotent: repeating has the same effect (GET, PUT, DELETE)",
        "new HTTPS connection: TCP $1$ RTT $+$ TLS $2$ RTT (TLS 1.2) or $1$ (TLS 1.3) $+$ request $1$ RTT",
        "revalidation: `If-None-Match: <ETag>` $\\to$ `304 Not Modified`",
        "token bucket: burst up to capacity, then the refill rate",
        "JWT $=\\text{base64url(header)}.\\text{base64url(payload)}.\\text{signature}$",
      ],
      deep: {
        intro: [
          "**HTTP/2 and HTTP/3.** HTTP/1.1 suffers from **head-of-line blocking**: a slow response holds up the ones behind it on the same connection, so browsers open several connections. HTTP/2 multiplexes interleaved **streams** over one TCP connection, but a single lost TCP packet still stalls all of them. HTTP/3 uses QUIC, where streams are independent, so a loss delays only its own stream.",
          "**OAuth $2.0$ and OpenID Connect.** OAuth lets a user grant an application limited access to their data on another service without sharing a password: the application receives a short-lived **access token** with specific **scopes**. OpenID Connect adds an identity layer, so \"Sign in with\" buttons work.",
          "**Alternatives to REST.** **GraphQL** lets the client ask for exactly the fields it needs in one request, avoiding over-fetching; **gRPC** uses binary **Protocol Buffers** over HTTP/2 for compact, typed service-to-service calls; **WebSockets** keep a connection open for two-way push messages such as chat.",
        ],
        key: [
          "**Head-of-line blocking:** a stalled item delays those behind it.",
          "**OAuth scopes:** limited, revocable access without sharing a password.",
          "**GraphQL, gRPC, WebSockets:** other styles of API.",
        ],
        example: [
          "**Head-of-line blocking.** In HTTP/1.1 a $2$-second API call on a connection delays the images queued behind it; with HTTP/2 or 3 they flow in parallel.",
          "**Scopes.** A photo-printing app asks for the scope `photos.read` only; it can list photos but cannot delete them or read email.",
          "**Over-fetching.** A mobile screen needing a user's name and avatar can request just those two fields with GraphQL instead of receiving the whole user record.",
        ],
        mistakes: [
          "Assuming HTTP/2 removes all blocking; TCP-level loss still stalls every stream.",
          "Requesting more OAuth scopes than needed.",
          "Treating GraphQL as automatically faster; poorly designed queries can load the server heavily.",
        ],
        formulas: [
          "HTTP/2: many streams, one TCP connection; HTTP/3: many streams over QUIC/UDP",
          "OAuth: access token with scopes, expiry and revocation",
          "gRPC: Protocol Buffers over HTTP/2",
        ],
      },
      quiz: [
        mc("Basics", "HTTP is called stateless because", "the server keeps no memory of earlier requests by itself", ["it never changes", "it uses no headers", "it has no methods"], "State comes from cookies or tokens."),
        mc("Basics", "Which status code means the resource was not found?", "`404`", ["`200`", "`301`", "`500`"], "A client error."),
        mc("Key ideas", "An idempotent method", "has the same effect whether sent once or many times", ["never changes state", "is always cached", "returns no body"], "PUT and DELETE are idempotent."),
        mc("Key ideas", "In REST, `POST /users` typically", "creates a new user", ["deletes a user", "reads all users", "replaces a user"], "The server assigns the id."),
        mc("Worked examples", "With an $80$ ms round trip, a new connection with TLS $1.3$ takes until the first byte", "$240$ ms", ["$80$ ms", "$160$ ms", "$320$ ms"], "TCP, TLS and the request: $3$ round trips."),
        mc("Worked examples", "A token bucket of $10$ tokens refilling at $2$ per second allows a burst of", "$10$ requests, then $2$ per second", ["$2$ requests only", "unlimited requests", "$20$ requests"], "The bucket holds $10$."),
        mc("Worked examples", "A `304 Not Modified` response saves", "the body of the resource", ["the connection", "the headers", "the request"], "The client reuses its cached copy.", true),
        mc("Theory and proofs", "Statelessness helps scalability because", "any server in a pool can handle any request", ["it removes the need for servers", "it makes requests larger", "it encrypts data"], "Requests carry what is needed."),
        mc("Theory and proofs", "Retrying a `POST /payments` after a timeout is risky because", "it may charge twice", ["`POST` is encrypted", "`POST` cannot be repeated", "the server forgets"], "It is not idempotent."),
        mc("Theory and proofs", "The payload of a JWT is", "encoded but not encrypted", ["encrypted always", "empty", "a password"], "Anyone can decode it; the signature prevents changes.", true),
        mc("Common mistakes", "Using `GET` for an action that changes data is wrong because", "browsers and caches assume `GET` is safe and may repeat it", ["`GET` is slow", "`GET` has no URL", "it needs a body"], "Safe means no side effects."),
        mc("Common mistakes", "`401` differs from `403` in that", "`401` means not authenticated and `403` means not allowed", ["they are identical", "`401` means server error", "`403` means not found"], "Who are you versus what may you do."),
        mc("Common mistakes", "Returning `200 OK` with an error message in the body", "hides failures from clients and caches", ["is the correct practice", "is required by HTTP", "speeds up requests"], "Use the proper status code.", true),
        mc("Quick reference", "HTTP/3 runs over", "QUIC on UDP", ["TCP", "FTP", "SMTP"], "Independent streams."),
        mc("Quick reference", "`429 Too Many Requests` means", "the client exceeded a rate limit", ["the page moved", "the server crashed", "the request was invalid JSON"], "Wait and retry later."),
      ],
    },
    {
      id: "network-security-cryptography-tls-attacks",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "Network Security: Cryptography, TLS and Attacks",
      keywords: ["network security fundamentals", "symmetric and public key cryptography", "diffie hellman key exchange", "rsa encryption and digital signatures", "tls handshake and certificates", "cryptographic hash function and hmac", "man in the middle attack", "denial of service and syn flood", "firewalls and intrusion detection", "dns spoofing and arp spoofing", "what is encryption", "what is tls", "what is diffie hellman", "what is rsa", "what is a man in the middle attack", "what is a ddos attack", "what is a hash function"],
      intro: [
        "**Network security** protects data and services that cross networks, where an attacker may be able to read, change, block or forge messages. The goals are the familiar triad: **confidentiality** (only the intended parties can read the data), **integrity** (changes are detected) and **availability** (the service keeps working), plus **authentication** (knowing who you are talking to).",
        "The tools are **cryptography** (encryption, hashing, signatures, key exchange), **protocols** that combine them correctly (TLS, SSH, IPsec), and **defenses** in the network (firewalls, monitoring, rate limiting). Good security assumes the attacker knows the system and can see all traffic; only the **keys** are secret (**Kerckhoffs's principle**).",
        "This guide explains the mathematics and the protocols; it is about understanding how defenses work, so that systems can be designed and tested responsibly.",
      ],
      key: [
        "**Symmetric encryption** (such as AES) uses one shared secret key; it is very fast. **Public-key (asymmetric) cryptography** (RSA, elliptic curves) uses a key pair: a public key that anyone can have and a private key kept secret; it is slow but solves the problem of sharing keys.",
        "**Diffie-Hellman key exchange:** two parties agree on a shared secret over a public channel. Using a prime $p$ and base $g$, each picks a secret exponent, publishes $g^a\\bmod p$ and $g^b\\bmod p$, and both compute $g^{ab}\\bmod p$.",
        "**RSA:** public key $(n,e)$, private key $d$, with $n=pq$ for secret primes. Encrypt $c=m^e\\bmod n$; decrypt $m=c^d\\bmod n$. A **digital signature** reverses the roles: sign with the private key, verify with the public key.",
        "**Hash function** (SHA-256): maps any input to a fixed-size digest, is one-way and collision-resistant. An **HMAC** is a hash with a secret key, giving message integrity and authenticity.",
        "**TLS:** the protocol under HTTPS. The server presents a **certificate** (its public key signed by a trusted **certificate authority**); the client checks it, a shared key is established by key exchange, and everything after is encrypted and authenticated with fast symmetric cryptography.",
        "**Attacks:** eavesdropping, **man-in-the-middle** (MITM), spoofing, replay, **denial of service** (DoS) and distributed DoS, **SYN flood**, **DNS and ARP spoofing**. **Defenses:** TLS with certificate validation, firewalls, rate limiting, DNSSEC, monitoring and keeping software updated.",
      ],
      theory: [
        "**Why hybrid encryption.** Public-key operations are thousands of times slower than symmetric ones. Real protocols use public-key methods only to **establish** a session key, then switch to AES for the bulk of the data. This is the structure of TLS and of encrypted messaging.",
        "**Authentication stops man-in-the-middle.** Plain Diffie-Hellman gives a shared secret but does not say **with whom**: an attacker can run one exchange with each side and relay everything. Certificates and signatures bind a public key to an identity, so the client knows the key belongs to the real server. A weak link is the trust in certificate authorities.",
        "**Hash properties.** A cryptographic hash must resist finding an input from a digest (**preimage resistance**), finding a different input with the same digest as a given one (**second-preimage resistance**) and finding any two inputs with the same digest (**collision resistance**). Because of the **birthday paradox**, finding a collision in an $n$-bit hash takes only about $2^{n/2}$ work.",
        "**Defense in depth.** No single mechanism is enough. Layered defenses (encryption, authentication, least privilege, segmentation, logging, patching) mean that when one fails, others limit the damage. Security is also about people and process: weak passwords and phishing defeat strong cryptography.",
      ],
      proofs: [
        "**A Diffie-Hellman exchange (toy numbers).** Let $p=23$ and $g=5$. Alice picks the secret $a=6$ and sends $A=5^6\\bmod23=8$. Bob picks $b=15$ and sends $B=5^{15}\\bmod23=19$. Alice computes $B^a=19^6\\bmod23=2$; Bob computes $A^b=8^{15}\\bmod23=2$. Both have the shared secret $2$ (because both equal $g^{ab}$), yet an eavesdropper who sees $p,g,8,19$ must solve the **discrete logarithm problem** to find it. For $p$ of $2048$ bits this is infeasible; $23$ is only to show the arithmetic.",
        "**A toy RSA example.** Choose primes $p=61$, $q=53$: $n=3233$, $\\varphi=(p-1)(q-1)=3120$. Choose $e=17$; the private exponent is $d=e^{-1}\\bmod3120=2753$. To encrypt $m=65$: $c=65^{17}\\bmod3233=2790$. To decrypt: $2790^{2753}\\bmod3233=65$ ✓. A **signature** on $65$ is $65^d\\bmod n=588$, and anyone can verify $588^{17}\\bmod3233=65$. Real keys have $n$ of $2048$ or more bits and padding schemes; this toy size is trivially breakable by factoring $3233=61\\times53$.",
        "**Why the hybrid design.** A symmetric cipher such as AES encrypts at several gigabytes per second on modern hardware, while RSA decrypts only thousands of messages per second. Encrypting a $1$ GB download with RSA would be impractically slow, so TLS uses key exchange to agree on an AES key and encrypts the data with AES.",
        "**Brute-force key search.** AES with a $128$-bit key has $2^{128}\\approx3.4\\times10^{38}$ keys. An attacker testing $10^{12}$ keys per second would need $\\frac{3.4\\times10^{38}}{10^{12}}$ seconds $\\approx1.1\\times10^{19}$ years, about a billion times the age of the universe. Security rests on this huge search space, not on secrecy of the algorithm.",
        "**Hash avalanche and the birthday bound.** SHA-256 of `hello` begins `2cf24dba5fb0a30e`, while changing one letter (`hellp`) gives a digest beginning `fdd7585e08c4e2af`: half of the bits flip unpredictably. For a $256$-bit hash a collision is expected after about $2^{128}$ inputs; for a $64$-bit hash after only $2^{32}\\approx4$ billion, which is why short hashes are not used for security.",
        "**A SYN flood.** A TCP server keeps a table of **half-open** connections (after receiving a SYN, before the final ACK). If the table holds $1024$ entries and an entry waits $60$ s for the ACK, an attacker who sends only about $\\frac{1024}{60}=17$ forged SYNs per second keeps the table full, and legitimate users are refused. **SYN cookies** defend by encoding the state in the sequence number so that no table entry is needed until the ACK arrives.",
        "**TLS in steps.** (1) The client sends `ClientHello` with supported ciphers and a random value. (2) The server answers with its choice, its certificate and its key-exchange value. (3) The client validates the certificate chain up to a trusted authority and checks the host name, then sends its own key-exchange value. (4) Both derive the session keys and exchange `Finished` messages that authenticate the whole handshake. (5) Application data flows encrypted with AES. An attacker in the middle cannot present a valid certificate for the server's name, so the client aborts.",
      ],
      example: [
        "**Public Wi-Fi.** Without HTTPS an attacker on the same network can read your web traffic. With HTTPS they see only the server's address and the size and timing of the packets.",
        "**Software updates.** An update is signed by the publisher's private key; the device verifies it with the built-in public key, so a tampered or forged update is rejected.",
        "**Rate limiting login attempts.** Allowing $5$ password tries per minute makes online guessing of a $1$-in-a-million password take on average $\\frac{500{,}000}{5}=100{,}000$ minutes, over two months per account.",
      ],
      mistakes: [
        "Designing your own cryptographic algorithm or protocol instead of using a standard, reviewed one.",
        "Using a hash alone (without a key) to authenticate a message, or a fast hash for storing passwords.",
        "Ignoring certificate warnings, or disabling certificate checks in code \"just for testing\".",
        "Believing encryption provides authentication: without it you may be securely talking to the attacker.",
        "Reusing a nonce or key stream, which can break otherwise strong encryption.",
        "Treating security as a feature added at the end rather than a design property.",
      ],
      formulas: [
        "Diffie-Hellman: $A=g^a\\bmod p$, $B=g^b\\bmod p$, secret $=g^{ab}\\bmod p$",
        "RSA: $c=m^e\\bmod n$, $m=c^d\\bmod n$, $ed\\equiv1\\pmod{\\varphi(n)}$",
        "birthday bound: collision after about $2^{n/2}$ hashes",
        "brute force time $=\\frac{\\text{keys}}{\\text{rate}}$; AES-128 has $2^{128}$ keys",
        "hybrid: public key to share a key, symmetric key for data",
      ],
      deep: {
        intro: [
          "**Elliptic-curve cryptography.** Replacing modular exponentiation by scalar multiplication on an elliptic curve gives the same functions with much smaller keys: a $256$-bit elliptic-curve key is believed to give about the security of a $3072$-bit RSA key. It is the basis of modern TLS key exchange (ECDHE) and signatures (ECDSA, Ed25519).",
          "**Forward secrecy.** If TLS uses a fresh ephemeral Diffie-Hellman key for each session, recording traffic and later stealing the server's long-term key does not reveal the past sessions, because the session keys were never derived from it.",
          "**Post-quantum cryptography.** A large quantum computer running Shor's algorithm could factor integers and solve discrete logarithms efficiently, breaking RSA and Diffie-Hellman. New standards based on lattice problems (such as ML-KEM) are being deployed to resist it, and symmetric keys are simply doubled in length (AES-256).",
        ],
        key: [
          "**Elliptic curves:** shorter keys for the same security.",
          "**Forward secrecy:** ephemeral keys protect past sessions.",
          "**Post-quantum:** lattice-based replacements for RSA and DH.",
        ],
        example: [
          "**Key sizes.** About $3072$-bit RSA, $256$-bit elliptic-curve and $128$-bit AES provide a comparable security level of roughly $128$ bits.",
          "**Forward secrecy in practice.** A server's certificate key is stolen in $2030$; sessions recorded in $2026$ with ephemeral keys stay secret, while sessions that used the static RSA key exchange could be decrypted.",
          "**Harvest now, decrypt later.** An attacker may store encrypted traffic today hoping to decrypt it when quantum computers exist, which is why long-lived secrets need post-quantum protection early.",
        ],
        mistakes: [
          "Comparing key sizes of different algorithms as if they measured the same thing.",
          "Assuming forward secrecy is automatic; it requires ephemeral key exchange.",
          "Thinking quantum computers break all encryption; symmetric ciphers and hashes are only weakened.",
        ],
        formulas: [
          "ECC-256 $\\approx$ RSA-3072 $\\approx$ AES-128 in security level",
          "ephemeral keys $\\Rightarrow$ forward secrecy",
          "Shor: breaks factoring and discrete log; AES-256 stays secure",
        ],
      },
      quiz: [
        mc("Basics", "Symmetric encryption uses", "the same secret key to encrypt and decrypt", ["a public key only", "no key", "two private keys"], "AES is an example."),
        mc("Basics", "A digital signature is made with", "the signer's private key", ["the verifier's public key", "a shared password", "a hash only"], "Anyone can verify with the public key."),
        mc("Key ideas", "In Diffie-Hellman both parties end up with", "the shared secret $g^{ab}\\bmod p$", ["each other's private exponent", "the same public key", "no secret"], "Without sending it."),
        mc("Key ideas", "TLS authenticates the server using", "a certificate signed by a certificate authority", ["the user's password", "a hash of the page", "a cookie"], "It binds a public key to a name."),
        mc("Worked examples", "In the toy exchange with $p=23$, $g=5$, $a=6$ and $b=15$, the shared secret is", "$2$", ["$8$", "$19$", "$6$"], "$19^6\\bmod23=8^{15}\\bmod23$."),
        mc("Worked examples", "In the toy RSA example, encrypting $65$ gives", "$2790$", ["$65$", "$3233$", "$17$"], "$65^{17}\\bmod3233$."),
        mc("Worked examples", "AES-128 has about how many keys?", "$3.4\\times10^{38}$", ["$10^{12}$", "$128$", "$10^{19}$"], "$2^{128}$.", true),
        mc("Theory and proofs", "Real protocols use public-key methods mainly to", "establish a session key for fast symmetric encryption", ["encrypt all data", "avoid hashing", "replace certificates"], "Hybrid encryption."),
        mc("Theory and proofs", "Unauthenticated Diffie-Hellman is vulnerable to", "a man-in-the-middle attack", ["no attack", "only brute force", "only phishing"], "It does not say with whom you share the secret."),
        mc("Theory and proofs", "By the birthday bound, a collision in an $n$-bit hash needs about", "$2^{n/2}$ hashes", ["$2^n$ hashes", "$n$ hashes", "$n^2$ hashes"], "That is why short hashes are weak.", true),
        mc("Common mistakes", "Encryption alone does not provide", "authentication of who you are talking to", ["secrecy", "speed", "keys"], "You may be encrypting to the attacker."),
        mc("Common mistakes", "A good hash for storing passwords is", "a deliberately slow, salted password hash", ["a fast unsalted hash", "plain text", "a checksum"], "Slowness limits guessing."),
        mc("Common mistakes", "Disabling certificate validation \"for testing\"", "removes protection against man-in-the-middle attacks", ["is safe", "makes TLS faster and safe", "is required"], "It can be forgotten in production.", true),
        mc("Quick reference", "A SYN flood exhausts", "the table of half-open connections", ["the disk", "the DNS cache", "the certificate list"], "SYN cookies defend."),
        mc("Quick reference", "Forward secrecy comes from using", "ephemeral key exchange for each session", ["a longer certificate", "a single static key", "no encryption"], "Stolen long-term keys cannot decrypt old traffic."),
      ],
    },
    {
      id: "wireless-networking-wifi-cellular-shannon",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "Wireless Networking: Wi-Fi, Cellular and the Limits of Signals",
      keywords: ["wireless networking", "wi fi csma ca and hidden terminal problem", "free space path loss", "shannon capacity of a channel", "signal to noise ratio and data rate", "cellular networks and frequency reuse", "wi fi channels 2.4 ghz and 5 ghz", "rts cts collision avoidance", "wireless interference and throughput", "mimo and ofdm", "how does wifi work", "what is wifi", "how do cellular networks work", "what is the shannon limit", "what is path loss", "what is 5g"],
      intro: [
        "A wireless network sends data as radio waves through the air, which is a **shared medium**: everyone within range of a transmitter hears it, signals weaken quickly with distance, and different transmitters can interfere. Compared with a cable, a wireless link is therefore less reliable, more variable and harder to secure, but it gives mobility and avoids laying wires.",
        "Two families dominate. **Wi-Fi** (IEEE $802.11$) serves homes and offices over short ranges using unlicensed radio bands; **cellular** networks ($4$G, $5$G) cover cities and countries with licensed spectrum, many cells and constant handoff between them. **Bluetooth** and similar protocols link nearby devices at low power.",
        "The central ideas are simple and quantitative: how fast a link can go is limited by its **bandwidth** and **signal-to-noise ratio** (Shannon's formula), the signal weakens with distance and frequency (**path loss**), and a **medium access** rule decides who may transmit when.",
      ],
      key: [
        "**Path loss:** free-space path loss in decibels is $\\text{FSPL}=20\\log_{10}d+20\\log_{10}f+32.44$ with $d$ in km and $f$ in MHz. Doubling the distance adds $6$ dB; going from $2.4$ to $5$ GHz adds about $6.4$ dB.",
        "**Shannon capacity:** the maximum error-free rate of a channel is $C=B\\log_2(1+\\text{SNR})$, with bandwidth $B$ in Hz and SNR as a ratio (not decibels).",
        "**Decibels:** $\\text{dB}=10\\log_{10}(\\text{ratio})$; $3$ dB is about a factor of $2$, $10$ dB a factor of $10$, $30$ dB a factor of $1000$.",
        "**CSMA/CA (Wi-Fi):** a device **listens** before transmitting, and if the channel is busy waits a random **backoff**; the contention window doubles after each failed attempt (**binary exponential backoff**). Receivers acknowledge each frame.",
        "**Hidden terminal problem:** two devices that cannot hear each other both transmit to a common access point, and their frames collide there. **RTS/CTS** (request to send, clear to send) reserves the channel.",
        "**Channels:** the $2.4$ GHz band has only three non-overlapping $20$ MHz channels in the US ($1$, $6$, $11$); $5$ GHz and $6$ GHz have many more but shorter range.",
        "**Cellular:** an area is divided into **cells**, each with a base station; neighboring cells use different frequencies and the pattern is **reused** farther away; moving phones are **handed off** between cells.",
      ],
      theory: [
        "**Why higher frequencies reach less far.** In free space the loss grows with the square of the frequency, and walls and rain absorb high frequencies more. Higher bands offer more bandwidth (so higher Shannon capacity) but shorter range, which is the trade-off behind the cell sizes of $5$G: low bands for wide coverage, millimeter waves for dense, fast, small cells.",
        "**Rate adaptation.** Wi-Fi and cellular systems choose a **modulation and coding** scheme to match the current SNR: when the signal is strong they use dense modulation (such as $256$-QAM, $8$ bits per symbol) for high speed; when weak, simple modulation (such as BPSK, $1$ bit per symbol) for reliability. Rates therefore change as you move.",
        "**Capacity is shared.** All devices on a channel share its airtime, and devices that transmit at low rates occupy the air for longer. The result is the **performance anomaly**: one slow client lowers the throughput of everyone else on the same access point.",
        "**Multiple antennas and OFDM.** **OFDM** splits the channel into many narrow subcarriers, which handles echoes (multipath). **MIMO** uses several antennas to send parallel streams, and **beamforming** focuses energy toward a device, raising SNR and capacity without more spectrum.",
      ],
      proofs: [
        "**Free-space path loss.** At $50$ m ($d=0.05$ km): at $2.4$ GHz, $\\text{FSPL}=20\\log_{10}0.05+20\\log_{10}2400+32.44=-26.0+67.6+32.4=74.0$ dB; at $5$ GHz it is $-26.0+74.0+32.4=80.4$ dB. The $5$ GHz signal is $6.4$ dB weaker, about $4$ times less power. Doubling the distance to $100$ m adds $20\\log_{10}2=6.0$ dB in either band.",
        "**A link budget.** A transmitter sends $20$ dBm ($100$ mW). With $74$ dB of loss at $2.4$ GHz the received power is $20-74=-54$ dBm. If the noise floor is $-95$ dBm, the SNR is $-54-(-95)=41$ dB, a ratio of about $12{,}600$. At $5$ GHz the received power is $-60.4$ dBm and the SNR $34.6$ dB: still excellent at $50$ m in free space, but walls would subtract tens of dB.",
        "**Shannon capacity.** For a $20$ MHz channel with $\\text{SNR}=30$ dB (a ratio of $1000$): $C=20\\times10^6\\times\\log_2(1001)=199$ Mb/s. With $\\text{SNR}=10$ dB (ratio $10$): $C=20\\times10^6\\times\\log_2(11)=69$ Mb/s. With $\\text{SNR}=0$ dB (signal equals noise): $C=20\\times10^6\\times1=20$ Mb/s. Widening the channel to $80$ MHz at $30$ dB gives $797$ Mb/s. Capacity grows **linearly** with bandwidth but only **logarithmically** with SNR: tripling the power does not triple the speed.",
        "**Backoff arithmetic.** In Wi-Fi a slot is $9$ microseconds and the initial contention window is $15$ slots; a device picks a random backoff in $0$ to $15$, on average $7.5$ slots $=67.5$ microseconds. After each failed attempt the window doubles: $15\\to31\\to63\\to127$, so the average backoff rises to $139.5$, $283.5$ and $571.5$ microseconds. Doubling spreads competing devices out, so collisions become rarer when the channel is crowded.",
        "**The hidden terminal.** Stations $A$ and $C$ are on opposite sides of access point $B$. $A$ and $C$ are out of each other's range, so each hears the channel as idle and transmits to $B$ simultaneously; the frames collide at $B$ and neither device can detect it (a wireless radio cannot listen while sending). With RTS/CTS, $A$ first sends a short RTS to $B$; $B$ replies with a CTS that **$C$ can hear**, telling it to stay quiet for the duration. The small control frames are cheap to lose; the large data frame is protected.",
        "**The performance anomaly.** Two clients share an access point: one at $600$ Mb/s and one at $6$ Mb/s, each sending in turn $1500$-byte ($12{,}000$-bit) frames. The fast frame takes $0.02$ ms and the slow one $2$ ms of airtime. Each client sends a frame per round of $2.02$ ms, so **each** gets about $\\frac{12{,}000}{2.02\\times10^{-3}}=5.9$ Mb/s: the fast device falls from $600$ to about $6$ Mb/s, dragged down to the slow device's pace. (Ignoring protocol overhead.)",
        "**Channel overlap in $2.4$ GHz.** The channel centers are $5$ MHz apart but each signal is about $20$ MHz wide, so channels must be at least $\\frac{20}{5}=4$ numbers apart (or $5$ in practice) to avoid overlap: channels $1$, $6$ and $11$ ($25$ MHz apart) are the only three that coexist. Neighbors on channel $3$ would interfere with both $1$ and $6$.",
      ],
      example: [
        "**Choosing a Wi-Fi band.** A phone close to the router uses $5$ GHz for speed. Two rooms away, the $2.4$ GHz signal, which penetrates walls better, may be faster in practice.",
        "**A cellular handoff.** A passenger on a train moves from one cell to the next; the network arranges for the new base station to take over within tens of milliseconds, so a call continues without a break.",
        "**Crowded stadium.** With $50{,}000$ phones in range of few base stations, the shared airtime is the bottleneck; operators add many small cells and use directional antennas to reuse the spectrum.",
      ],
      mistakes: [
        "Confusing the advertised link rate with the real throughput. Overhead, sharing and retransmissions typically reduce it by half or more.",
        "Mixing decibels with ratios in Shannon's formula; convert dB to a plain ratio first.",
        "Assuming a stronger signal always means a faster connection; noise and interference set the SNR.",
        "Picking overlapping Wi-Fi channels (such as $2$, $3$ or $4$) instead of $1$, $6$ or $11$.",
        "Believing wireless collisions can be detected like Ethernet collisions; radios cannot listen while they transmit, hence avoidance rather than detection.",
      ],
      formulas: [
        "$\\text{FSPL(dB)}=20\\log_{10}d_{\\text{km}}+20\\log_{10}f_{\\text{MHz}}+32.44$",
        "Shannon: $C=B\\log_2(1+\\text{SNR})$ with SNR as a ratio",
        "$\\text{dB}=10\\log_{10}(\\text{ratio})$; $+3$ dB $\\approx\\times2$; $+6$ dB $\\approx$ half the distance",
        "backoff average $=\\frac{CW}{2}$ slots; window doubles per failure",
        "received power (dBm) $=$ transmit power $-$ path loss",
      ],
      deep: {
        intro: [
          "**Spectral efficiency and 5G.** Dividing Shannon's capacity by the bandwidth gives the **spectral efficiency** in bits per second per hertz, $\\log_2(1+\\text{SNR})$: at $30$ dB about $10$ bits/s/Hz. $5$G raises overall capacity by using wider channels (up to hundreds of MHz in the millimeter-wave bands), massive MIMO and many small cells.",
          "**Frequency reuse and interference.** With a reuse factor of $7$ each cell can use $\\frac17$ of the spectrum, avoiding interference from neighbors using the same frequencies. Modern systems reuse frequencies in every cell and manage interference with scheduling and beamforming.",
          "**Wireless security.** Because anyone can hear the signal, Wi-Fi encrypts each frame; WPA$2$ and WPA$3$ derive per-session keys from the password or, in WPA$3$, from a password-authenticated exchange resistant to offline guessing. Open networks without encryption expose traffic to eavesdroppers unless the application uses TLS.",
        ],
        key: [
          "**Spectral efficiency:** $\\log_2(1+\\text{SNR})$ bits per second per hertz.",
          "**Reuse factor:** the fraction of spectrum each cell can use.",
          "**WPA3:** per-session keys and protection against offline guessing.",
        ],
        example: [
          "**Spectral efficiency.** At $\\text{SNR}=20$ dB (ratio $100$) the efficiency is $\\log_2101=6.7$ bits/s/Hz, so a $100$ MHz channel could carry about $670$ Mb/s at most.",
          "**Reuse factor $7$.** A carrier with $70$ MHz of spectrum gives each cell $10$ MHz, whereas full reuse gives $70$ MHz per cell but needs interference management.",
          "**Cost of weak security.** On an open café network, an attacker with a laptop can capture the frames; the HTTPS pages remain protected by TLS, while plain HTTP pages are readable.",
        ],
        mistakes: [
          "Assuming Wi-Fi encryption protects data beyond the access point; traffic is decrypted there.",
          "Quoting peak spectral efficiency as if it applied across a whole cell.",
          "Thinking a hidden password hides the network name: the name can still be observed from frames.",
        ],
        formulas: [
          "spectral efficiency $=\\log_2(1+\\text{SNR})$ bits/s/Hz",
          "reuse factor $N$: each cell gets $\\frac1N$ of the spectrum",
          "WPA3 uses a password-authenticated key exchange",
        ],
      },
      quiz: [
        mc("Basics", "Wireless transmission uses a shared medium, which means", "devices within range can interfere with each other", ["each device has its own wire", "signals never weaken", "no encryption is possible"], "Radio waves spread."),
        mc("Basics", "Wi-Fi's collision avoidance requires a device to", "listen and wait a random backoff if the channel is busy", ["transmit at once", "detect collisions while sending", "use a cable"], "CSMA/CA."),
        mc("Key ideas", "Shannon capacity depends on", "bandwidth and signal-to-noise ratio", ["only the antenna size", "only distance", "only the protocol name"], "$C=B\\log_2(1+\\text{SNR})$."),
        mc("Key ideas", "Doubling the distance in free space adds about", "$6$ dB of path loss", ["$3$ dB", "$20$ dB", "$0$ dB"], "$20\\log_{10}2$."),
        mc("Worked examples", "The capacity of a $20$ MHz channel at $30$ dB SNR is about", "$199$ Mb/s", ["$20$ Mb/s", "$600$ Mb/s", "$2$ Mb/s"], "$20\\times10^6\\log_21001$."),
        mc("Worked examples", "The average first backoff with a window of $15$ slots of $9$ µs is", "$67.5$ µs", ["$135$ µs", "$9$ µs", "$15$ µs"], "$7.5\\times9$."),
        mc("Worked examples", "When a $600$ Mb/s client and a $6$ Mb/s client alternate frames, each gets about", "$6$ Mb/s", ["$300$ Mb/s", "$600$ Mb/s", "$300$ Mb/s and $3$ Mb/s"], "Airtime is dominated by the slow one.", true),
        mc("Theory and proofs", "Higher frequencies generally have", "more bandwidth available but shorter range", ["longer range", "no path loss", "less bandwidth"], "Loss grows with frequency."),
        mc("Theory and proofs", "RTS/CTS helps with the hidden terminal problem because", "the CTS is heard by stations that cannot hear the sender", ["it encrypts frames", "it increases power", "it removes the access point"], "They stay quiet during the transfer."),
        mc("Theory and proofs", "Tripling the transmit power in Shannon's formula", "increases capacity only logarithmically", ["triples capacity", "doubles capacity exactly", "has no effect"], "SNR is inside a logarithm.", true),
        mc("Common mistakes", "The non-overlapping $2.4$ GHz channels in the US are", "$1$, $6$ and $11$", ["$1$, $2$ and $3$", "$2$, $4$ and $6$", "$3$, $7$ and $9$"], "Each signal is about $20$ MHz wide."),
        mc("Common mistakes", "In Shannon's formula, SNR must be given", "as a plain ratio, not in decibels", ["in decibels", "in hertz", "in volts"], "Convert dB to a ratio first."),
        mc("Common mistakes", "Wireless collisions are avoided rather than detected because", "a radio cannot listen while it transmits", ["collisions never happen", "Ethernet is wireless", "frames are too long"], "Hence CSMA/CA.", true),
        mc("Quick reference", "In cellular networks, neighboring cells use", "different frequencies, reused farther away", ["the same frequency", "no frequency", "only one frequency in total"], "Frequency reuse."),
        mc("Quick reference", "$3$ dB corresponds to a power ratio of about", "$2$", ["$3$", "$10$", "$30$"], "$10^{0.3}\\approx2$."),
      ],
    },
  );

  // ---------------------------------------------------------------- diagrams
  // The anatomy of an HTTP request and response.
  const httpAnatomy = (() => {
    const panel = (x, title, cls, lines) => rect(x, 28, 220, 150, cls, 8) + text(x + 110, 22, title, label("fg-ta", "middle", 13)) + lines.map(([s, bold], i) => text(x + 12, 52 + i * 19, s, label(bold ? "fg-ta" : "fg-t", "start", 11))).join("");
    return FG.svg(
      panel(10, "request", "fg-fill-a", [["GET /users/42 HTTP/1.1", true], ["Host: api.example.com", false], ["Accept: application/json", false], ["Authorization: Bearer …", false], ["(blank line)", false], ["(body: none for GET)", false]]) +
      panel(250, "response", "fg-fill-c", [["HTTP/1.1 200 OK", true], ["Content-Type: application/json", false], ["Cache-Control: max-age=60", false], ["(blank line)", false], ["{\"id\": 42, \"name\": \"Ana\"}", true], ["", false]]) +
      arrow(232, 70, 248, 70, "fg-ink") +
      text(120, 198, "method + path + version, headers, body", label("fg-tm", "middle", 11)) + text(360, 198, "status code, headers, body", label("fg-tm", "middle", 11)) +
      text(240, 220, "a blank line separates the headers from the body", label("fg-tm", "middle", 11)),
      "The text of an HTTP request for GET users 42 with host, accept and authorization headers, and the matching 200 OK response with JSON headers and a JSON body", { w: 480, h: 234 });
  })();
  // Time to first byte for a new connection: TLS 1.2 over TCP, TLS 1.3 over TCP, HTTP/3 over QUIC (RTT = 80 ms).
  const handshakeBars = (() => {
    const rows = [["HTTP/1.1 + TLS 1.2", [["TCP", 1], ["TLS", 2], ["request", 1]]], ["HTTP/2 + TLS 1.3", [["TCP", 1], ["TLS", 1], ["request", 1]]], ["HTTP/3 (QUIC)", [["QUIC", 1], ["request", 1]]], ["reusing an open connection", [["request", 1]]]];
    const colors = { TCP: "fg-fill-a", TLS: "fg-fill-b", request: "fg-fill-c", "QUIC": "fg-fill-d" };
    const unit = 70;
    let inner = text(20, 18, "round trips before the first byte arrives (1 round trip = 80 ms)", label("fg-tm", "start", 11));
    rows.forEach(([name, parts], r) => {
      const y = 30 + r * 46;
      inner += text(20, y + 12, name, label("fg-t", "start", 12));
      let x = 20, total = 0;
      parts.forEach(([part, rtts]) => { inner += rect(x, y + 18, rtts * unit - 2, 18, colors[part], 3) + (rtts * unit > 60 ? text(x + (rtts * unit) / 2, y + 31, part, label("fg-t", "middle", 9)) : ""); x += rtts * unit; total += rtts; });
      inner += text(x + 6, y + 31, `${total * 80} ms`, label("fg-ta", "start", 12));
    });
    return FG.svg(inner, "Bars showing the number of round trips before the first byte of a response: four for HTTP 1.1 with TLS 1.2, three for TLS 1.3, two for HTTP 3 over QUIC and one on an open connection, which at 80 milliseconds per round trip is 320, 240, 160 and 80 milliseconds", { w: 480, h: 218 });
  })();
  FIGURES["http-and-web-apis-rest-json"] = [
    { section: "Key ideas", caption: "HTTP messages are plain text: a start line, headers, a blank line and an optional body.", svg: httpAnatomy },
    { section: "Worked examples", caption: "Fewer handshake round trips mean a faster first byte; reusing a connection is fastest.", svg: handshakeBars },
  ];

  // The TLS handshake as a message sequence.
  const tlsHandshake = (() => {
    const messages = [["ClientHello: ciphers, random", 1], ["ServerHello, certificate, key share", -1], ["verify certificate; send key share", 1], ["Finished (encrypted)", -1], ["Finished; then application data (AES)", 1]];
    let inner = text(80, 16, "client", label("fg-ta", "middle", 13)) + text(400, 16, "server", label("fg-tb", "middle", 13)) + line(80, 24, 80, 220, "fg-grid") + line(400, 24, 400, 220, "fg-grid");
    messages.forEach(([name, dir], i) => {
      const y = 46 + i * 38;
      inner += (dir > 0 ? arrow(82, y, 398, y, "fg-ink") : arrow(398, y, 82, y, "fg-ink")) + text(240, y - 6, name, label("fg-t", "middle", 11));
    });
    inner += text(240, 246, "the client validates the certificate chain and host name before trusting the key", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A message sequence of the TLS 1.3 handshake: the client hello, the server hello with certificate and key share, the client's key share, and finished messages after which application data is encrypted", { w: 480, h: 260 });
  })();
  // Diffie-Hellman with the toy numbers.
  const diffieHellman = (() => {
    const box = (x, y, w, h, title, lines, cls) => rect(x, y, w, h, cls, 8) + text(x + w / 2, y + 20, title, label("fg-ta", "middle", 13)) + lines.map((s, i) => text(x + 10, y + 42 + i * 18, s, label("fg-t", "start", 11))).join("");
    return FG.svg(
      text(240, 16, "public: p = 23, g = 5", label("fg-tb", "middle", 13)) +
      box(14, 28, 190, 106, "Alice", ["secret a = 6", "sends A = 5⁶ mod 23 = 8", "receives B = 19", "computes 19⁶ mod 23 = 2"], "fg-fill-a") +
      box(276, 28, 190, 106, "Bob", ["secret b = 15", "sends B = 5¹⁵ mod 23 = 19", "receives A = 8", "computes 8¹⁵ mod 23 = 2"], "fg-fill-b") +
      arrow(206, 60, 274, 60, "fg-ink") + text(240, 54, "8", label("fg-ta", "middle", 12)) + arrow(274, 90, 206, 90, "fg-ink") + text(240, 84, "19", label("fg-ta", "middle", 12)) +
      rect(150, 150, 180, 40, "fg-fill-c", 8) + text(240, 175, "shared secret: 2", label("fg-ta", "middle", 14)) +
      text(240, 214, "an eavesdropper sees 23, 5, 8, 19 but must solve a discrete logarithm", label("fg-tm", "middle", 11)),
      "Alice and Bob each keep a secret exponent, exchange the public values 8 and 19, and both compute the shared secret 2; an eavesdropper sees only the public values", { w: 480, h: 228 });
  })();
  FIGURES["network-security-cryptography-tls-attacks"] = [
    { section: "Key ideas", caption: "TLS authenticates the server and agrees on keys before any application data is sent.", svg: tlsHandshake },
    { section: "Worked examples", caption: "Both sides reach the same secret without ever sending it (toy numbers; real primes have 2048 bits).", svg: diffieHellman },
  ];

  // The hidden terminal problem.
  const hiddenTerminal = (() => {
    return FG.svg(
      circle(80, 100, 20, "fg-fill-a") + text(80, 104, "A", label("fg-ta", "middle", 14)) +
      circle(240, 100, 22, "fg-fill-c") + text(240, 105, "AP", label("fg-ta", "middle", 13)) +
      circle(400, 100, 20, "fg-fill-b") + text(400, 104, "C", label("fg-ta", "middle", 14)) +
      arrow(104, 96, 214, 96, "fg-a") + arrow(376, 104, 266, 104, "fg-b") +
      text(160, 84, "A sends", label("fg-ta", "middle", 11)) + text(322, 126, "C sends", label("fg-tb", "middle", 11)) +
      text(240, 150, "collision at the access point", label("fg-tb", "middle", 12)) +
      text(240, 22, "range of A reaches the AP but not C; range of C reaches the AP but not A", label("fg-tm", "middle", 11)) +
      text(80, 56, "A cannot hear C", label("fg-tm", "middle", 10)) + text(400, 56, "C cannot hear A", label("fg-tm", "middle", 10)) +
      text(240, 190, "fix: RTS/CTS; the access point's CTS is heard by both", label("fg-ta", "middle", 12)) +
      text(240, 210, "(a radio cannot listen while it transmits, so collisions are avoided, not detected)", label("fg-tm", "middle", 10)),
      "Stations A and C are out of each other's range but both reach the access point in the middle; if both transmit at once their frames collide at the access point, which RTS and CTS messages prevent", { w: 480, h: 224 });
  })();
  // Shannon capacity of a 20 MHz channel against SNR in dB.
  const shannonChart = (() => {
    const c = chart({ x: [0, 40], y: [0, 290], pad: { l: 56, r: 16, t: 30, b: 44 } });
    const capacity = (db) => 20 * Math.log2(1 + Math.pow(10, db / 10));
    return c.wrap(c.axes({ xlabel: "signal-to-noise ratio (dB)", ylabel: "capacity (Mb/s)", origin: false, xticks: [[0], [10], [20], [30], [40]], yticks: [[100], [200]] }) +
      c.curve(capacity, "fg-a", { from: 0, to: 40 }) +
      c.point(10, capacity(10), "fg-dot", 5) + c.point(30, capacity(30), "fg-dot", 5) +
      c.text(11, capacity(10) - 24, "10 dB: 69 Mb/s", label("fg-t", "start", 11)) + c.text(31, capacity(30) - 26, "30 dB: 199 Mb/s", label("fg-t", "start", 11)) +
      c.text(2, 270, "20 MHz channel: C = B log₂(1 + SNR)", label("fg-tm", "start", 11)) + c.text(2, 248, "each +10 dB adds only about 66 Mb/s", label("fg-tm", "start", 11)),
      "Shannon capacity of a twenty megahertz channel against signal to noise ratio in decibels, rising slowly: sixty nine megabits per second at ten decibels and one hundred ninety nine at thirty decibels");
  })();
  FIGURES["wireless-networking-wifi-cellular-shannon"] = [
    { section: "Key ideas", caption: "A and C cannot hear each other, so they collide at the access point; RTS/CTS prevents it.", svg: hiddenTerminal },
    { section: "Worked examples", caption: "Capacity grows only logarithmically with signal strength: each extra 10 dB adds a fixed amount.", svg: shannonChart },
  ];
})();
