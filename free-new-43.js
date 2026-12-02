// Free-response questions for guides added after the first library (batch 43: computer science, high school, how computers work).

Object.assign(FREE_RESPONSE, {
  "computer-hardware-cpu-memory-storage": [
    fr(
      "A laptop has $8$ GB of RAM, a $512$ GB SSD and $4$ cores running at $3.0$ GHz. A student opens $40$ browser tabs that together need $10$ GB of memory. (a) What does the operating system have to do, and why does the laptop become slow? (b) Which single upgrade would help most: a faster CPU, $16$ GB of RAM, or a $1$ TB SSD? (c) How long does it take to copy $120$ GB at $500$ MB/s from an SSD, and how long from a hard drive at $100$ MB/s?",
      "**(a)** The tabs need $10$ GB but only $8$ GB of RAM exists (and the system itself uses some). The operating system moves data that is not in use to the storage drive and brings it back when needed. Storage is far slower than RAM (an access can be $100{,}000$ times slower), so every time a tab has been moved out and is used again the computer pauses.",
      "**(b)** More RAM. The problem is that the working data does not fit in memory. A faster CPU would not help, because the CPU is mostly waiting for data. A bigger SSD adds room for files but not working memory. With $16$ GB, all $40$ tabs fit and nothing needs to be moved to storage.",
      "**(c)** At $500$ MB/s, $120$ GB takes $\\frac{120{,}000\\text{ MB}}{500\\text{ MB/s}}=240$ s, or $4$ minutes. At $100$ MB/s it takes $1200$ s, or $20$ minutes. The SSD is five times faster here.",
    ),
    fr(
      "A processor has a cache that answers in $2$ ns and main memory (RAM) that answers in $100$ ns. When data is not in the cache, the access costs the full $100$ ns. (a) Find the average access time when the hit rate is $90\\%$ and when it is $98\\%$. (b) How many times faster is each than having no cache? (c) Why can a small cache achieve a high hit rate? (d) A program is $60\\%$ parallel. What is the best speedup on $8$ cores, and what is the limit with unlimited cores?",
      "**(a)** Average time $=h\\cdot2+(1-h)\\cdot100$. At $h=.90$: $.9(2)+.1(100)=1.8+10=11.8$ ns. At $h=.98$: $.98(2)+.02(100)=1.96+2=3.96$ ns.",
      "**(b)** Without a cache every access takes $100$ ns. So the speedups are $\\frac{100}{11.8}=8.5$ times and $\\frac{100}{3.96}=25.3$ times. Going from $90\\%$ to $98\\%$ hits made the computer three times faster again.",
      "**(c)** Programs show **locality**: they reuse data they used recently (a loop touches the same variables again and again) and use data stored next to what they just used (stepping through a list). So a small cache holding recent data answers most requests.",
      "**(d)** Speedup $=\\frac{1}{(1-p)+p/n}=\\frac{1}{0.4+0.6/8}=\\frac{1}{0.475}=2.1$. With unlimited cores the parallel part takes almost no time, leaving the $40\\%$ that cannot be split, so the limit is $\\frac{1}{0.4}=2.5$. Adding cores helps less and less, because the serial part dominates.",
    ),
  ],
  "operating-systems-processes-memory-files": [
    fr(
      "Three jobs need CPU time: A needs $40$ ms, B needs $20$ ms and C needs $10$ ms. The scheduler uses $10$ ms slices. (a) Show the order in which round-robin runs them and when each finishes. (b) Compare the average finishing time with first-come-first-served (A, B, C) and shortest-job-first. (c) Compare how long each job waits before it first runs under round-robin and first-come-first-served. (d) If each switch between processes costs $0.2$ ms, what share of time is wasted with $10$ ms slices?",
      "**(a)** Round-robin runs A ($0$-$10$), B ($10$-$20$), C ($20$-$30$), A ($30$-$40$), B ($40$-$50$), A ($50$-$60$), A ($60$-$70$). C finishes at $30$ ms, B at $50$ ms and A at $70$ ms.",
      "**(b)** Round-robin averages $\\frac{30+50+70}{3}=50$ ms. First-come-first-served finishes A at $40$, B at $60$ and C at $70$: average $\\frac{40+60+70}{3}=56.7$ ms. Shortest-job-first (C, B, A) finishes at $10$, $30$ and $70$: average $36.7$ ms, the best for average finishing time. (It needs to know the job lengths in advance, which an operating system rarely does.)",
      "**(c)** Under round-robin the jobs first run at $0$, $10$ and $20$ ms (A, B, C), an average wait of $10$ ms. Under first-come-first-served they first run at $0$, $40$ and $60$ ms, an average of $33.3$ ms. Round-robin is much more **responsive**, which matters for a user clicking and typing.",
      "**(d)** The overhead is $\\frac{0.2}{10+0.2}=2\\%$. With much shorter slices, say $1$ ms, it would be $\\frac{0.2}{1.2}=17\\%$, so slices must not be too short.",
    ),
    fr(
      "(a) A user is in the folder /home/ana/projects/web and wants to name the file /home/ana/music/song.mp3 using a relative path. Give it, and explain each part. (b) A file has permissions $640$. Say what the owner, the group and everyone else may do, and write the three permission numbers in binary. (c) A program needs $6$ GB but only $4$ GB of RAM is free. If $1\\%$ of memory accesses go to the drive ($10$ ms) and the rest to RAM ($100$ ns), how much slower is the program than if everything were in RAM? (d) Why can't one program read another program's memory?",
      "**(a)** The relative path is ../../music/song.mp3. The first two dots go from /home/ana/projects/web up to /home/ana/projects, the second two dots up to /home/ana, and then music/song.mp3 goes down into the music folder.",
      "**(b)** $6=4+2$: the owner may read and write. $4$: the group may only read. $0$: everyone else has no access. In binary, $110\\ 100\\ 000$.",
      "**(c)** $10$ ms is $10{,}000{,}000$ ns. Average time $=.99(100)+.01(10{,}000{,}000)=99+100{,}000=100{,}099$ ns, about $1000$ times the $100$ ns of pure RAM access. Just $1\\%$ of slow accesses makes the program a thousand times slower, which is why a computer that runs out of RAM seems to freeze.",
      "**(d)** The operating system gives each process its own private address space and uses the CPU's protection features. A program runs in user mode and can only reach memory through the OS, and the OS refuses requests to touch another process's memory. That protects privacy and keeps one crashing program from damaging the others.",
    ),
  ],
  "data-representation-text-images-sound": [
    fr(
      "(a) Write \"Hi!\" as bytes in binary, given H $=72$, i $=105$ and ! $=33$ in ASCII. (b) How many bytes does the text \"Hello, 世界\" use in UTF-8, if each of the two Chinese characters takes $3$ bytes? (c) Use run-length encoding on RRRRRRGGGGBBBBBBBBRR. How many characters does it save? (d) Give a string where run-length encoding makes the data longer.",
      "**(a)** $72=64+8=01001000$, $105=64+32+8+1=01101001$ and $33=32+1=00100001$. So \"Hi!\" is $01001000\\ 01101001\\ 00100001$, three bytes ($24$ bits).",
      "**(b)** The text has $9$ characters: seven ASCII ones (H, e, l, l, o, the comma and the space) at $1$ byte each, and two Chinese characters at $3$ bytes each. Total $7+6=13$ bytes.",
      "**(c)** The runs are $6$ R, $4$ G, $8$ B and $2$ R, so the code is 6R4G8B2R. The original has $20$ characters and the code $8$, saving $12$ characters, or $60\\%$.",
      "**(d)** A string with no repeats, such as ABAB, becomes 1A1B1A1B, which has $8$ characters instead of $4$. Run-length encoding only helps when there are long runs, such as flat areas in an image.",
    ),
    fr(
      "A phone takes $4000\\times3000$ pixel photos with $24$-bit color. (a) How big is one photo uncompressed? (b) A JPEG of the photo is $3$ MB. What is the compression ratio, and how many photos of each kind fit on a $64$ GB phone? (c) A $4$-minute stereo song at CD quality ($44{,}100$ samples per second, $16$ bits) is converted to a $128$ kbps MP3. Find both file sizes. (d) A telephone line samples at $8000$ times per second. What is the highest frequency it can capture?",
      "**(a)** $4000\\times3000=12{,}000{,}000$ pixels, and at $3$ bytes each that is $36{,}000{,}000$ bytes, or $36$ MB.",
      "**(b)** The ratio is $\\frac{36}{3}=12$, so the JPEG is $12$ times smaller. $64$ GB is $64{,}000$ MB, which holds $\\frac{64{,}000}{36}\\approx1777$ uncompressed photos or $\\frac{64{,}000}{3}\\approx21{,}300$ JPEGs.",
      "**(c)** CD quality uses $44{,}100\\times16\\times2=1{,}411{,}200$ bits per second. For $240$ seconds that is $\\frac{1{,}411{,}200\\times240}{8}=42{,}336{,}000$ bytes, about $42.3$ MB. The MP3 uses $\\frac{128{,}000\\times240}{8}=3{,}840{,}000$ bytes, about $3.8$ MB: $11$ times smaller, though some detail is lost (lossy).",
      "**(d)** By the Nyquist rule the sample rate must be more than twice the highest frequency, so the line can capture frequencies below $\\frac{8000}{2}=4000$ Hz. That is why phone calls sound muffled: speech has useful content above $4$ kHz that is lost, but it is enough to understand a voice.",
    ),
  ],
});
