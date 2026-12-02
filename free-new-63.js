// Free-response questions for guides added after the first library (batch 63: computer science, graduate, databases and information).

(() => {
  Object.assign(FREE_RESPONSE, {
    "query-optimization-join-ordering-cardinality-estimation-worst-case-optimal": [
      fr(
        "(a) How many left-deep orders and bushy trees are there for $4$ tables? (b) $R$ has $500$ pages and $S$ has $50$ pages, with $B=52$ buffers. Compute the block nested loops cost with each relation as the outer one. (c) A table of $10^6$ rows has $a$ and $b$ each with selectivity $0.2$ and $b$ is determined by $a$. What does the independence assumption estimate for $a=x\\land b=y$ and what is the true size? (d) Why push selections below joins?",
        "**(a)** $4!=24$ left-deep orders and $\\frac{6!}{3!}=120$ bushy trees.",
        "**(b)** $S$ outer: $50+\\lceil50/50\\rceil\\cdot500=550$ page reads. $R$ outer: $500+\\lceil500/50\\rceil\\cdot50=1000$. The smaller relation as outer (and read once) is cheaper.",
        "**(c)** Independence estimates $10^6\\cdot0.2\\cdot0.2=40{,}000$ rows, but since $b$ is determined by $a$ the true count is $10^6\\cdot0.2=200{,}000$: an underestimate by a factor of $5$.",
        "**(d)** A selection that touches only one input reduces its size before the join, so the join (and everything above it) processes fewer rows; the result is the same because $\\sigma_p(R\\bowtie S)=\\sigma_p(R)\\bowtie S$ when $p$ mentions only $R$.",
      ),
      fr(
        "Tables $A,B,C$ have $500$, $20$ and $50$ rows; join selectivities are $AB:0.02$, $BC:0.05$, $AC:0.001$. (a) Find the intermediate result size of each join order. (b) Estimate $|R\\bowtie S|$ with $|R|=2\\times10^5$, $|S|=5\\times10^4$, $V(R,a)=10^5$, $V(S,a)=5\\times10^4$. (c) Compare pairwise plans with the AGM bound for a triangle query with $N=10^4$. (d) Why do estimation errors compound?",
        "**(a)** $A\\bowtie B$: $500\\cdot20\\cdot0.02=200$; $B\\bowtie C$: $20\\cdot50\\cdot0.05=50$; $A\\bowtie C$: $500\\cdot50\\cdot0.001=25$. Joining $A$ and $C$ first gives the smallest intermediate result ($25$ rows); all three orders end with $0.5$ expected rows.",
        "**(b)** $\\frac{|R||S|}{\\max(V(R,a),V(S,a))}=\\frac{2\\times10^5\\cdot5\\times10^4}{10^5}=10^5$ rows.",
        "**(c)** A pairwise plan can create an intermediate result of $N^2=10^8$ tuples in the worst case, while the AGM bound limits the output (and a worst-case optimal join's work) to $N^{3/2}=10^6$.",
        "**(d)** The estimate for each join is computed from the (already uncertain) size of its input, so each error multiplies the next: three successive underestimates by a factor $5$ give an error of $5^3=125$, and the later operators are planned with almost arbitrary numbers.",
      ),
    ],
    "distributed-databases-partitioning-distributed-queries-atomic-commit": [
      fr(
        "(a) Hash $10^6$ keys to $50$ nodes. What is the mean load, the standard deviation and the expected maximum? (b) How many messages does 2PC use with $5$ participants and what is the commit latency with a $100$ ms round trip? (c) $R$ ($2\\times10^6$ tuples of $50$ bytes) is at site $A$, $S$ ($10^5$ distinct join keys of $8$ bytes) at site $B$; $2\\%$ of $R$ matches. Compare shipping $R$ with a semijoin. (d) Why is 2PC blocking?",
        "**(a)** Mean $\\frac{10^6}{50}=20{,}000$; standard deviation $\\sqrt{10^6\\cdot0.02\\cdot0.98}=140$; the maximum is about $20{,}000+2.5\\cdot140=20{,}350$, only $1.75\\%$ above the mean.",
        "**(b)** $4n=20$ messages; latency about two round trips, $200$ ms, plus the forced log writes.",
        "**(c)** Shipping $R$ costs $2\\times10^6\\cdot50=100$ MB. The semijoin ships $S$'s keys ($10^5\\cdot8=0.8$ MB) to $A$, which returns the matching $2\\%$ of $R$ ($4\\times10^4\\cdot50=2$ MB): about $2.8$ MB, a $35$-fold saving.",
        "**(d)** After voting yes a participant must keep its locks and cannot decide alone. If the coordinator crashes before announcing the outcome, participants that did not receive the decision cannot determine it (the coordinator may have logged commit or abort) and must wait for its recovery.",
      ),
      fr(
        "(a) A join of two $500$ GB tables on a non-partition key runs on $20$ nodes. How much data does a repartition move? (b) Spanner's clock uncertainty is $\\varepsilon=5$ ms: what is the commit wait? (c) One key receives $20\\%$ of all traffic on $10$ nodes. What share does its node get and why does hashing not help? (d) Why design the schema so that most transactions touch one partition?",
        "**(a)** Each node keeps $\\frac1{20}$ of its rows and sends the other $\\frac{19}{20}=95\\%$: about $0.95\\cdot1000=950$ GB cross the network.",
        "**(b)** About $2\\varepsilon=10$ ms.",
        "**(c)** That node receives at least $20\\%$ of the traffic, twice the average share of $10\\%$ (plus its share of the other keys). Hashing sends all requests for one key to the same node; skew comes from the data and needs splitting, caching or replicating the hot key.",
        "**(d)** A single-partition transaction commits with one local (or consensus-replicated) write; a cross-partition one needs two-phase commit with about two round trips and holds locks across them, so latency and contention rise sharply.",
      ),
    ],
    "information-retrieval-inverted-index-tf-idf-bm25-pagerank-evaluation": [
      fr(
        "(a) Intersect the posting lists $[2,5,9,14,20]$ and $[5,14,30]$ and give the gap encoding of the second list. (b) In a collection of $1000$ documents a term occurs in $10$; compute its idf and its TF-IDF weight in a document where it occurs $3$ times. (c) With $k_1=1.2$ and no length normalization, what is the BM25 term-frequency factor $\\frac{\\text{tf}(k_1+1)}{\\text{tf}+k_1}$ for tf $=1,2,10$ and its limit? (d) A system returns $20$ documents, $12$ relevant, out of $30$ relevant in total: precision and recall?",
        "**(a)** The intersection is $[5,14]$. The gaps of $[5,14,30]$ are $[5,9,16]$.",
        "**(b)** $\\text{idf}=\\ln\\frac{1000}{10}=4.605$; TF-IDF weight $=3\\cdot4.605=13.8$.",
        "**(c)** $\\text{tf}=1$: $\\frac{2.2}{2.2}=1.0$; $\\text{tf}=2$: $\\frac{4.4}{3.2}=1.375$; $\\text{tf}=10$: $\\frac{22}{11.2}=1.96$; the limit as tf grows is $k_1+1=2.2$: more occurrences add less and less.",
        "**(d)** Precision $=\\frac{12}{20}=0.6$; recall $=\\frac{12}{30}=0.4$.",
      ),
      fr(
        "(a) Compute nDCG for graded relevance $[2,3,0,1]$. (b) Describe PageRank for a $3$-page cycle $a\\to b\\to c\\to a$. (c) Why use hybrid (BM25 plus dense) retrieval? (d) How much memory do $5\\times10^7$ document embeddings of $384$ float32 dimensions take, and with $8$-bit quantization?",
        "**(a)** $DCG=\\frac{3}{1}+\\frac7{1.585}+0+\\frac1{2.322}=3+4.416+0.431=7.85$. The ideal order $[3,2,1,0]$ gives $IDCG=7+\\frac3{1.585}+\\frac1{2}=9.39$, so $nDCG=0.835$.",
        "**(b)** By symmetry every page has the same rank, $\\frac13$: each receives all of its predecessor's rank, and the jump term $\\frac{1-d}3$ is the same everywhere, so the stationary distribution is uniform.",
        "**(c)** BM25 is exact for rare terms, names and identifiers but misses paraphrases; dense embeddings capture meaning but can miss exact tokens. Combining their scores retrieves documents either method alone would miss.",
        "**(d)** $5\\times10^7\\cdot384\\cdot4$ bytes $=76.8$ GB in float32; with one byte per dimension $19.2$ GB (and product quantization reduces it further).",
      ),
    ],
    "data-mining-frequent-itemsets-clustering-minhash-lsh": [
      fr(
        "Use the baskets $\\{\\text{bread},\\text{milk}\\}$, $\\{\\text{bread},\\text{diaper},\\text{beer},\\text{eggs}\\}$, $\\{\\text{milk},\\text{diaper},\\text{beer},\\text{cola}\\}$, $\\{\\text{bread},\\text{milk},\\text{diaper},\\text{beer}\\}$, $\\{\\text{bread},\\text{milk},\\text{diaper},\\text{cola}\\}$. (a) Compute support, confidence and lift of bread $\\Rightarrow$ diaper. (b) Run k-means with $k=2$ on $1,2,3,10,11,12,25$ from initial centroids $2$ and $11$ and compare with the start $1$ and $25$. (c) Find the Jaccard similarity of $\\{1,2,3,4,5\\}$ and $\\{4,5,6,7\\}$. (d) With $b=10$ bands of $r=10$ rows, what is the candidate probability at $s=0.8$ and the threshold?",
        "**(a)** bread appears $4$ times, diaper $4$, both $3$: support $\\frac35=0.6$, confidence $\\frac34=0.75$, lift $\\frac{0.75}{4/5}=0.94$ (slightly below $1$: no positive association).",
        "**(b)** From $2$ and $11$: clusters $\\{1,2,3\\}$ and $\\{10,11,12,25\\}$ with centroids $2$ and $14.5$ (stable), objective $2+20.25+12.25+6.25+110.25=151$. From $1$ and $25$ the result is $\\{1,2,3,10,11,12\\}$ and $\\{25\\}$ with objective $125.5$. Different initializations reach different local minima; k-means++ and restarts address this.",
        "**(c)** The intersection has $2$ elements, the union $7$: $J=\\frac27=0.286$.",
        "**(d)** $1-(1-0.8^{10})^{10}=1-(1-0.107)^{10}=0.679$; the threshold is about $(1/10)^{1/10}=0.79$.",
      ),
      fr(
        "(a) In reservoir sampling with $k=3$, what is the chance that the $10$th item enters the sample, and why is the final sample uniform? (b) Size a count-min sketch for additive error $0.01\\,n$ with failure probability $0.001$. (c) When is DBSCAN better than k-means? (d) $10^6$ patterns are tested at level $0.05$: how many false discoveries to expect, and what Bonferroni threshold is needed?",
        "**(a)** It enters with probability $\\frac kn=\\frac3{10}=0.3$. By induction every item among the first $n$ is in the sample with probability $\\frac kn$: an old item present with probability $\\frac k{n-1}$ survives the $n$th step with probability $\\frac{n-1}n$, giving $\\frac kn$.",
        "**(b)** Width $\\lceil e/\\varepsilon\\rceil=272$, depth $\\lceil\\ln(1/\\delta)\\rceil=\\lceil6.9\\rceil=7$: about $1904$ counters, independent of the stream length.",
        "**(c)** DBSCAN finds clusters of arbitrary shape (rings, crescents), does not need $k$, and labels sparse points as noise; k-means assumes round, similar-size clusters, needs $k$, and is pulled by outliers.",
        "**(d)** About $10^6\\cdot0.05=50{,}000$ false discoveries if no pattern is real. The Bonferroni threshold is $\\frac{0.05}{10^6}=5\\times10^{-8}$ per test.",
      ),
    ],
  });
})();
