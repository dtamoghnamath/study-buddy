// Free-response questions for guides added after the first library (batch 51: computer science, undergraduate, networks and the web).

(() => {
  Object.assign(FREE_RESPONSE, {
    "http-and-web-apis-rest-json": [
      fr(
        "A client is $50$ ms (round trip) from a server. (a) Find the time to the first byte for a new connection with HTTP/1.1 over TLS $1.2$, TLS $1.3$, and HTTP/3, and for a reused connection. (b) A page needs $12$ API calls. How long do they take one after another on an open connection, and with $6$ in parallel? (c) A token bucket has capacity $5$ and refills at $1$ token per second. What is the most requests a client can send in $60$ s? (d) A $2$ MB document is revalidated with a $300$-byte `304`. What fraction of the bytes is saved?",
        "**(a)** TLS $1.2$: TCP $1$ + TLS $2$ + request $1$ $=4$ round trips $=200$ ms. TLS $1.3$: $3$ round trips $=150$ ms. HTTP/3 (QUIC combines transport and crypto): $2$ round trips $=100$ ms. A reused connection: only the request, $50$ ms.",
        "**(b)** One after another: $12\\times50=600$ ms. With $6$ requests in parallel, two batches: $2\\times50=100$ ms. (Multiplexing in HTTP/2 or 3 allows this over one connection.)",
        "**(c)** The client can use the $5$ stored tokens immediately and then earns $1$ per second: at most $5+60=65$ requests in $60$ seconds. The average rate cannot exceed $1$ per second.",
        "**(d)** The saving is $1-\\frac{300}{2{,}000{,}000}=99.985\\%$ of the bytes.",
      ),
      fr(
        "A library app has books and loans. (a) Propose REST endpoints and methods for listing books, adding a book, borrowing book $7$ for user $3$, returning it and deleting a book, and the status code for each success. (b) Which of these are idempotent? (c) A mobile client gets no response to `POST /loans` and retries. What can go wrong and how do you prevent it? (d) A collection has $1{,}000{,}000$ items served $100$ at a time. How many pages, and why prefer cursor pagination? (e) What does the JWT payload `eyJzdWIiOiI0MiIsImV4cCI6MTkwMDAwMDAwMH0` contain?",
        "**(a)** `GET /books` ($200$); `POST /books` with the book as JSON (`201 Created`); `POST /loans` with `{\"book\": 7, \"user\": 3}` ($201$) to borrow; `DELETE /loans/55` or `PATCH /loans/55` with `{\"returned\": true}` ($200$ or $204$) to return; `DELETE /books/7` (`204 No Content`).",
        "**(b)** `GET`, `PUT` and `DELETE` are idempotent (deleting a book twice leaves the same state, though the second may return `404`). The `POST`s are not.",
        "**(c)** The first request may have succeeded and only the response was lost, so the retry creates a **second loan** for the same book. Prevent it by sending an **idempotency key** with the request: the server stores the key and result and returns the original result for a repeated key; or make the operation idempotent by design (for example require a unique loan id chosen by the client).",
        "**(d)** $\\frac{1{,}000{,}000}{100}=10{,}000$ pages. With offset pagination the database must skip all earlier rows (up to $999{,}900$) for the last pages, which is slow, and items inserted meanwhile shift the pages so some are repeated or missed. Cursor pagination (`after=<last id>`) uses an index to jump directly and gives a stable position.",
        "**(e)** Decoding Base64URL gives `{\"sub\":\"42\",\"exp\":1900000000}`: the subject (user $42$) and an expiry time (a Unix timestamp). The payload is only encoded, not encrypted, so it must not hold secrets; the signature prevents tampering.",
      ),
    ],
    "network-security-cryptography-tls-attacks": [
      fr(
        "(a) Do a Diffie-Hellman exchange with $p=19$, $g=2$, Alice's secret $a=5$ and Bob's secret $b=7$. (b) Do toy RSA with $p=11$, $q=13$, $e=7$: find $n$, $\\varphi$, $d$, and encrypt and decrypt $m=9$. (c) A $56$-bit key is searched at $10^9$ keys per second, and then at $10^{12}$ keys per second. How long? Compare with a $256$-bit key. (d) Why are these toy parameters insecure?",
        "**(a)** Alice sends $A=2^5\\bmod19=32\\bmod19=13$. Bob sends $B=2^7\\bmod19=128\\bmod19=14$. Alice computes $14^5\\bmod19=10$; Bob computes $13^7\\bmod19=10$. The shared secret is $10$.",
        "**(b)** $n=11\\times13=143$; $\\varphi=10\\times12=120$; $d=7^{-1}\\bmod120=103$ (check: $7\\times103=721=6\\times120+1$). Encrypt: $9^7\\bmod143=48$. Decrypt: $48^{103}\\bmod143=9$ ✓.",
        "**(c)** $2^{56}\\approx7.2\\times10^{16}$ keys. At $10^9$ per second: $7.2\\times10^{7}$ s, about $2.3$ years. At $10^{12}$ per second: $7.2\\times10^{4}$ s, about $20$ hours. A $256$-bit key has $2^{256}\\approx1.2\\times10^{77}$ keys, far beyond any possible search.",
        "**(d)** The numbers are tiny, so an attacker can factor $n=143=11\\times13$ in an instant, or solve $2^x\\equiv14\\pmod{19}$ by trying all $18$ exponents. Real systems use primes of $1024$ bits or more (so $n$ has $2048$ bits) or elliptic curves of $256$ bits, plus padding schemes.",
      ),
      fr(
        "(a) A server's half-open connection table holds $512$ entries and each waits $30$ s. At what rate of forged SYNs is it kept full, and what defends against it? (b) A $32$-bit hash: after about how many random inputs is a collision likely, and what does this mean for using such a hash for security? (c) Explain how a man-in-the-middle can attack unauthenticated Diffie-Hellman and how a certificate defeats it. (d) Why does TLS use RSA or elliptic-curve methods only at the start?",
        "**(a)** The table is filled by $\\frac{512}{30}\\approx17$ SYNs per second. **SYN cookies** (encoding the connection state in the initial sequence number so that nothing is stored until the final ACK returns) defend against it, as do rate limiting and larger tables.",
        "**(b)** By the birthday bound a collision is likely after about $2^{16}=65{,}536$ inputs (about $77{,}000$ for a $50\\%$ chance). A $32$-bit hash is therefore useless against deliberate attacks; security needs hashes of at least $256$ bits (collision cost $2^{128}$).",
        "**(c)** Mallory intercepts the exchange and runs one Diffie-Hellman exchange with Alice and another with Bob, so she shares a key with each and can decrypt, read, change and re-encrypt all messages while both think they speak directly. A certificate binds the server's public key to its name and is signed by a trusted authority: the client checks the signature and host name, and Mallory cannot produce a valid certificate for the server's name, so the attack is detected.",
        "**(d)** Public-key operations are thousands of times slower than symmetric ones such as AES. So TLS uses them only to agree on a session key (and to authenticate), then encrypts the bulk of the data with the fast symmetric cipher.",
      ),
    ],
    "wireless-networking-wifi-cellular-shannon": [
      fr(
        "A Wi-Fi access point transmits at $15$ dBm and a laptop is $20$ m away in free space. The noise floor is $-95$ dBm. (a) Compute the free-space path loss at $2.4$ GHz and at $5$ GHz. (b) Find the received power and SNR at $2.4$ GHz. (c) Using Shannon's formula, find the capacity of a $40$ MHz channel at $25$ dB SNR. (d) What does doubling the distance do?",
        "**(a)** With $d=0.02$ km: $\\text{FSPL}=20\\log_{10}0.02+20\\log_{10}f+32.44$. At $2400$ MHz: $-34.0+67.6+32.4=66.1$ dB. At $5000$ MHz: $-34.0+74.0+32.4=72.4$ dB.",
        "**(b)** Received power $=15-66.1=-51.1$ dBm. The SNR is $-51.1-(-95)=43.9$ dB.",
        "**(c)** $25$ dB is a ratio of $10^{2.5}=316$. $C=40\\times10^6\\times\\log_2(1+316)=40\\times10^6\\times8.31=332$ Mb/s.",
        "**(d)** Doubling the distance adds $20\\log_{10}2=6$ dB of loss in either band, cutting the received power to a quarter and lowering the SNR by $6$ dB. By Shannon's formula the capacity falls but only logarithmically.",
      ),
      fr(
        "(a) After three failed attempts, what is the average backoff in Wi-Fi if the window starts at $15$ slots of $9$ µs and doubles (to $31$, $63$, $127$)? (b) Two $300$ Mb/s clients and one $6$ Mb/s client share an access point, each sending $1500$-byte frames in turn. What throughput does each get? (c) Explain the hidden terminal problem and RTS/CTS. (d) Why is $2.4$ GHz often better through walls but worse in crowded areas than $5$ GHz?",
        "**(a)** After three failures the window is $127$ slots, with an average backoff of $\\frac{127}{2}=63.5$ slots $=63.5\\times9=571.5$ µs, compared with $67.5$ µs for the first attempt.",
        "**(b)** The frame airtimes are $\\frac{12{,}000}{300\\times10^6}=0.04$ ms for each fast client and $\\frac{12{,}000}{6\\times10^6}=2$ ms for the slow one: one round takes $0.04+0.04+2=2.08$ ms and sends $12{,}000$ bits per client, so **each** gets about $\\frac{12{,}000}{2.08\\times10^{-3}}=5.8$ Mb/s. The fast clients are dragged down to near the slow client's rate (the performance anomaly).",
        "**(c)** Two stations on opposite sides of an access point cannot hear each other, so each believes the channel is free and both transmit; the frames collide at the access point, and since radios cannot listen while transmitting, they cannot detect it. With RTS/CTS the sender first sends a short request; the access point replies with a CTS that **both** stations hear, so the hidden station stays quiet while the data frame is sent.",
        "**(d)** Lower frequencies suffer less path loss and are absorbed less by walls, so $2.4$ GHz reaches farther. But it has only three non-overlapping channels shared with many devices (and microwave ovens, Bluetooth), so it is crowded, while $5$ GHz has many more channels and less interference but shorter range.",
      ),
    ],
  });
})();
