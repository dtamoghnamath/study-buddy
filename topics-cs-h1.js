// Built-in topics (Computer Science, high school, batch 1: how computers work): hardware, operating
// systems, data representation.
(() => {
  const { chart, text, line, arrow, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "computer-hardware-cpu-memory-storage",
      subject: "Computer Science",
      stage: "High school",
      title: "Hardware: CPU, Memory and Storage",
      keywords: ["cpu", "central processing unit", "ram versus storage", "computer memory hierarchy", "fetch decode execute cycle", "clock speed in gigahertz", "ssd versus hard disk drive", "cache memory", "cpu cores and parallel processing", "volatile and non volatile memory", "cpu work", "how a cpu works", "processor", "ram", "ssd", "hard drive", "memory and storage", "parts of a computer", "ram vs storage"],
      intro: [
        "A computer is built from a few kinds of parts that work together. The **CPU** (central processing unit) carries out instructions. **Memory** (RAM) holds the programs and data being used right now. **Storage** (an SSD or hard drive) keeps files for the long term. **Input and output devices** (keyboard, screen, network) connect the machine to the world.",
        "The main design problem is that fast things are small and expensive, and big things are slow and cheap. Computers solve it with a **hierarchy**: a tiny amount of very fast memory close to the CPU, more medium-speed memory (RAM), and a large amount of slow storage.",
        "Knowing what each part does tells you what to buy, why a computer slows down, and why some tasks need more RAM while others need a faster processor.",
      ],
      key: [
        "**CPU:** repeats the **fetch, decode, execute** cycle: fetch the next instruction from memory, work out what it means, and do it. Its **clock speed** counts cycles per second: $3\\text{ GHz}=3$ billion cycles per second.",
        "**RAM (random access memory):** the computer's short-term working space. It is fast but **volatile**: its contents are lost when the power goes off. Typical laptops have $8$ to $32$ GB.",
        "**Storage:** long-term, **non-volatile** memory that keeps files without power. An **SSD** (flash memory, no moving parts) is faster than a **hard disk drive** (a spinning magnetic disk), which costs less per GB.",
        "**Cache:** a very small, very fast memory on the CPU chip that holds copies of recently used data.",
        "**Cores:** a chip with $4$ cores can work on $4$ separate tasks at the same time.",
        "**Memory hierarchy:** the faster the memory, the smaller and more expensive per byte it is: registers, cache, RAM, SSD, hard drive.",
      ],
      theory: [
        "**The stored-program idea.** In the design credited to John von Neumann, instructions and data are both kept in memory, and the CPU fetches instructions one at a time using a **program counter** that points to the next one. This is why the same hardware can run any program.",
        "**Why a hierarchy works.** Programs tend to reuse the same data and to use data stored next to what they just used (**locality**). So keeping recently used data in a small fast cache gives a high **hit rate**, and the computer feels as fast as the cache while holding as much as the disk.",
        "**More GHz is not the whole story.** Speed depends on the clock speed, on how much work the CPU does each cycle, on the number of cores and on memory speed. Faster clocks also produce more heat, which is why manufacturers added cores instead of just raising the clock.",
        "**Which upgrade helps what.** More RAM helps when many programs are open (the computer stops using slow storage as spare memory). An SSD makes starting up and loading files faster. More cores help tasks that can be split into parts, such as video editing, but not tasks where each step needs the last result.",
      ],
      proofs: [
        "**How long is one clock cycle?** At $3\\text{ GHz}$ a cycle lasts $\\frac{1}{3\\times10^{9}}\\text{ s}=0.33$ nanoseconds. In that time light travels only about $\\frac{3\\times10^{8}\\text{ m/s}}{3\\times10^{9}\\text{ per s}}=0.1\\text{ m}$, or $10$ cm. This is one reason computer chips must be small.",
        "**Fetch, decode, execute.** Suppose memory location $100$ holds the instruction \"add the number in register $2$ to register $1$\" and the program counter is $100$. Fetch: the CPU reads location $100$ and sets the program counter to $101$. Decode: the control unit works out that it is an addition and which registers are involved. Execute: the arithmetic unit adds the two numbers and stores the result in register $1$. The cycle then repeats at location $101$.",
        "**Addresses and the size of memory.** A $32$-bit address can name $2^{32}=4{,}294{,}967{,}296$ different bytes, which is $4$ GiB. This is why older $32$-bit systems could use at most about $4$ GB of RAM. A $64$-bit address can name $2^{64}$ bytes, far more than any computer has.",
        "**Reading a whole drive.** A $1$ TB drive holds $10^{12}$ bytes. An SSD that reads $500$ MB/s ($5\\times10^{8}$ bytes per second) needs $\\frac{10^{12}}{5\\times10^{8}}=2000$ s, about $33$ minutes. A hard drive reading $100$ MB/s needs $10{,}000$ s, about $2.8$ hours. The same terabyte holds $\\frac{10^{12}}{5\\times10^{6}}=200{,}000$ songs of $5$ MB each.",
        "**Why a cache helps.** Suppose a cache access takes $1$ ns, a RAM access takes $100$ ns, and a lookup that misses the cache costs the full $100$ ns. With a $95\\%$ hit rate the average is $0.95(1)+0.05(100)=5.95$ ns. With a $99\\%$ hit rate it is $0.99(1)+0.01(100)=1.99$ ns. A few points of hit rate change the speed threefold, which is why cache design matters.",
        "**Why more cores do not always mean proportionally more speed.** If $80\\%$ of a program can run in parallel and $20\\%$ cannot, then $4$ cores finish in $0.2+\\frac{0.8}{4}=0.4$ of the original time, a speedup of $\\frac{1}{0.4}=2.5$, not $4$. Even with unlimited cores the speedup cannot exceed $\\frac{1}{0.2}=5$ (this is called Amdahl's law).",
      ],
      example: [
        "**Reading a laptop description.** \"16 GB RAM, 512 GB SSD, 8 cores at 3.0 GHz\" means: $16$ GB of working memory, $512$ GB of fast permanent storage, and $8$ cores each doing $3$ billion cycles per second.",
        "**Why many browser tabs slow a computer.** Each tab uses RAM. When RAM is full, the operating system moves data to the storage drive, which is hundreds to thousands of times slower than RAM, so everything stutters.",
        "**RAM versus storage in everyday terms.** RAM is like the desk you are working at and storage is like the filing cabinet. A bigger desk lets you spread out more work, but the papers are not kept when you leave.",
      ],
      mistakes: [
        "Mixing up **memory** (RAM, short-term) with **storage** (long-term). Saving a file writes it from RAM to storage.",
        "Assuming a higher GHz always means a faster computer. Cores, design and memory matter too.",
        "Confusing **GB** (gigabytes) with **Gb** (gigabits). A $100$ Mb/s connection moves $12.5$ MB per second, since a byte is $8$ bits.",
        "Thinking more storage makes a computer faster. It only holds more files; more RAM or an SSD changes speed.",
        "Thinking RAM keeps your files after a shutdown. It does not.",
      ],
      formulas: [
        "$1\\text{ GHz}=10^{9}$ cycles per second; cycle time $=\\frac{1}{\\text{clock speed}}$",
        "$n$-bit addresses reach $2^{n}$ bytes",
        "average access time $=h\\cdot t_{\\text{cache}}+(1-h)\\cdot t_{\\text{RAM}}$",
        "transfer time $=\\frac{\\text{size}}{\\text{speed}}$",
        "speedup on $n$ cores $=\\frac{1}{(1-p)+p/n}$, where $p$ is the parallel share",
      ],
      deep: {
        intro: [
          "**Pipelining.** A modern CPU does not finish one instruction before starting the next. Like an assembly line, it works on different stages (fetch, decode, execute, and so on) of several instructions at once.",
          "**Different processors for different jobs.** A **GPU** (graphics processing unit) has thousands of simple cores that all do similar arithmetic at once, which suits graphics and machine learning. CPUs have few, more flexible cores.",
          "**Instruction sets.** Different CPU families (x86 in most laptops and desktops, ARM in phones and many newer laptops) understand different sets of instructions, so a program built for one will not run on the other without translation.",
        ],
        key: [
          "**Pipeline:** several instructions are in progress at once, each in a different stage.",
          "**GPU:** many simple cores for work that repeats the same operation on lots of data.",
          "**Virtual memory:** the operating system uses storage as an extension of RAM, at a large speed penalty.",
        ],
        example: [
          "**Pipeline speedup.** A $5$-stage pipeline running $1000$ instructions needs about $5+999=1004$ cycles, compared with $5\\times1000=5000$ cycles if each instruction finished before the next began: nearly $5$ times faster.",
          "**Why a GPU suits images.** Brightening a photo applies the same operation to $12$ million pixels, and each pixel is independent, so thousands of simple cores can work at once.",
          "**Heat limits.** A chip that uses twice the power gives off twice the heat, so manufacturers stopped raising clock speeds around $4$ to $5$ GHz and added cores instead.",
        ],
        mistakes: [
          "Assuming a GPU is just a faster CPU. It is faster only for work that can be split into many identical pieces.",
          "Expecting an app built for one instruction set to run on another without an emulator or a rebuilt version.",
          "Believing that adding RAM beyond what programs need speeds anything up.",
        ],
        formulas: [
          "pipeline cycles $\\approx\\text{stages}+(\\text{instructions}-1)$",
          "x86 and ARM are different instruction sets",
          "GPU: thousands of simple cores",
        ],
      },
      quiz: [
        mc("Basics", "Which part of a computer carries out instructions?", "the CPU", ["the SSD", "the monitor", "the cache only"], "The central processing unit."),
        mc("Basics", "Which is long-term storage that keeps files when the power is off?", "an SSD or hard drive", ["RAM", "the cache", "the CPU"], "Storage is non-volatile."),
        mc("Key ideas", "A processor running at $3$ GHz performs", "$3$ billion cycles per second", ["$3$ million cycles per second", "$3$ thousand cycles per second", "$3$ instructions in total"], "Giga means a billion."),
        mc("Key ideas", "RAM is described as volatile because", "it loses its contents when power is removed", ["it is very slow", "it cannot be changed", "it overheats"], "Unlike storage."),
        mc("Worked examples", "A $1$ TB drive read at $500$ MB/s takes about", "$33$ minutes", ["$33$ seconds", "$3$ hours", "$2$ days"], "$10^{12}/(5\\times10^{8})=2000$ s."),
        mc("Worked examples", "With a $99\\%$ hit rate, cache $1$ ns and RAM $100$ ns, the average access time is", "$1.99$ ns", ["$50$ ns", "$100$ ns", "$0.99$ ns"], "$0.99(1)+0.01(100)$."),
        mc("Worked examples", "Why does a computer slow down when RAM fills up?", "it starts using slower storage as spare memory", ["the CPU gets hotter", "files are deleted", "the cache grows"], "Storage is far slower than RAM.", true),
        mc("Theory and proofs", "A $32$-bit address can name at most about", "$4$ GB of memory", ["$32$ GB of memory", "$32$ bytes", "$1$ TB of memory"], "$2^{32}$ bytes."),
        mc("Theory and proofs", "If $80\\%$ of a program runs in parallel, the best possible speedup with unlimited cores is", "$5$", ["$80$", "$1.25$", "unlimited"], "$1/0.2$."),
        mc("Theory and proofs", "The fetch-decode-execute cycle begins with", "fetching the next instruction from memory", ["saving a file", "turning off the screen", "clearing the cache"], "The program counter says which one.", true),
        mc("Common mistakes", "Saving a file writes it from", "RAM to storage", ["storage to RAM", "cache to CPU", "CPU to screen"], "Storage keeps it after shutdown."),
        mc("Common mistakes", "A $100$ Mb/s internet connection moves about", "$12.5$ MB per second", ["$100$ MB per second", "$800$ MB per second", "$1.25$ MB per second"], "$100\\div8$."),
        mc("Common mistakes", "A higher GHz rating always means a faster computer.", "False: cores, design and memory also matter", ["True", "True only for laptops", "True only with an SSD"], "Clock speed is only one factor.", true),
        mc("Quick reference", "Which is the fastest, and smallest, level of memory?", "cache", ["hard drive", "SSD", "RAM"], "Registers and cache sit right on the chip."),
        mc("Quick reference", "Which upgrade most helps a computer with many programs open?", "more RAM", ["a bigger monitor", "a faster keyboard", "a longer cable"], "It avoids using slow storage as memory."),
      ],
    },
    {
      id: "operating-systems-processes-memory-files",
      subject: "Computer Science",
      stage: "High school",
      title: "Operating Systems: What They Do",
      keywords: ["operating system", "what an operating system does", "process scheduling and time slicing", "kernel and system calls", "device drivers", "virtual memory and paging", "file system and directory paths", "file permissions read write execute", "windows macos linux android", "multitasking illusion", "task manager", "how an operating system works", "operating systems", "file system", "scheduler", "what is an os"],
      intro: [
        "An **operating system** (OS) is the software that manages a computer's hardware and gives programs a safe, simple way to use it. Windows, macOS, Linux, Android and iOS are operating systems. Without one, every program would have to control the screen, the disk and the network itself, and programs would constantly interfere with each other.",
        "You can think of the OS as a **manager** and **translator** sitting between your programs and the hardware. The core of it, the **kernel**, runs with special privileges that ordinary programs do not have.",
        "Its main jobs are running programs (**processes**), sharing the **memory**, organizing **files**, talking to devices through **drivers**, and keeping users and programs from harming each other.",
      ],
      key: [
        "**Process:** a program that is running. The OS decides which process uses the CPU, using a **scheduler** that gives each a short **time slice**, often a few to tens of milliseconds.",
        "**Multitasking:** switching between processes so fast that they seem to run at once. Each switch is a **context switch**.",
        "**Memory management:** the OS gives each process its own private memory, so one program cannot read or overwrite another's. When RAM runs short, it can move data to storage (**virtual memory**).",
        "**File system:** organizes files in a tree of **directories** (folders). A **path** such as /home/sam/docs/essay.txt names a file's place in the tree.",
        "**Drivers:** small programs that translate the OS's general requests into the commands a specific device (printer, graphics card) understands.",
        "**System calls:** how programs ask the OS to do things on their behalf, such as open a file or send data over the network.",
      ],
      theory: [
        "**Abstraction.** The OS hides messy hardware details behind simple ideas: a program asks to \"save a file\" without knowing whether the drive is an SSD or a hard disk. This is why the same program can run on many different computers.",
        "**Protection.** The CPU has a **user mode** and a **kernel mode**. Ordinary programs run in user mode and cannot touch the hardware directly; they must make a system call, which switches into kernel mode so the OS can check the request. This keeps a crashing or malicious program from taking down the whole system.",
        "**Scheduling goals.** A scheduler balances **fairness**, **responsiveness** (how soon a program starts) and **throughput** (how much work gets done). Round-robin scheduling gives every process a turn in order, which is responsive but not always the quickest overall.",
        "**Permissions.** The OS records who may read, write or run each file. On Linux and macOS, each file has permissions for its owner, its group and everyone else, which is how a system keeps one user's files private from another's.",
        "**Starting up.** When a computer is turned on, firmware (built into the machine) runs a **bootloader**, which loads the **kernel** from storage into RAM, and the kernel then starts the other system services and the login screen.",
      ],
      proofs: [
        "**Time slicing shares the CPU.** With $4$ processes taking turns in $10$ ms slices, each process runs once every $40$ ms, which is $25$ turns per second and $25\\%$ of the CPU. Each switch wastes a little time: if a context switch costs $0.1$ ms, the overhead is $\\frac{0.1}{10+0.1}=1\\%$. With $1$ ms slices the same switch costs $\\frac{0.1}{1.1}=9\\%$, so very short slices waste time.",
        "**Scheduling example.** Three jobs need CPU time: A $30$ ms, B $10$ ms, C $20$ ms. **First come, first served** (A, then B, then C) finishes them at $30$, $40$ and $60$ ms, for an average of $\\frac{30+40+60}{3}=43.3$ ms. **Round-robin with $10$ ms slices** runs A, B, C, A, C, A and finishes B at $20$, C at $50$ and A at $60$, also averaging $43.3$ ms. But in round-robin every job starts within $20$ ms, while in first-come-first-served C waits $40$ ms before it starts.",
        "**Shortest job first.** Running the shortest job first (B, C, A) finishes them at $10$, $30$ and $60$ ms, an average of $33.3$ ms: the smallest average finishing time. The catch is that the OS usually does not know how long a job will take, and long jobs can be starved.",
        "**Why virtual memory is slow when overused.** A RAM access takes about $100$ ns and a hard drive access about $10$ ms, which is $10^{-2}/10^{-7}=100{,}000$ times longer. If $1\\%$ of accesses must go to the drive, the average is $0.99(100)+0.01(10{,}000{,}000)\\approx100{,}000$ ns, about a thousand times slower than RAM alone. A computer spending its time this way is **thrashing**.",
        "**Following a path.** In a directory tree, two dots (..) mean the parent folder. From /home/sam/docs, the relative path ../photos/cat.jpg goes up to /home/sam and then down into photos, so it names /home/sam/photos/cat.jpg. An **absolute path** starts at the root (/) and works from anywhere.",
        "**Reading permissions.** Each of the three groups gets three yes/no flags: read ($4$), write ($2$) and execute ($1$), added together. So $754$ means the owner has $7=4+2+1$ (read, write, execute), the group has $5=4+1$ (read, execute) and everyone else has $4$ (read only). In binary this is $111\\ 101\\ 100$.",
      ],
      example: [
        "**A frozen app.** Opening the Task Manager (Windows) or Activity Monitor (macOS) lists the processes. Force-quitting the frozen one asks the OS to end that process without stopping the others.",
        "**Printing.** Your word processor asks the OS to print. The OS sends the job through the printer's driver, which turns it into commands for that printer model.",
        "**Why one app cannot read another's passwords.** Each process has its own private memory, and the OS refuses system calls that try to read someone else's.",
      ],
      mistakes: [
        "Thinking the OS is just the desktop look (icons and windows). That is the user interface, one small part of it.",
        "Mixing up the OS with the programs that run on it, such as a web browser.",
        "Believing multitasking means programs run at exactly the same moment on one core. They take very fast turns.",
        "Believing that more RAM makes the CPU itself faster. It only reduces how often the OS must use slow storage.",
        "Assuming that closing a window always ends the process. Some programs keep running in the background.",
      ],
      formulas: [
        "round-robin turn interval $=\\text{number of processes}\\times\\text{slice length}$",
        "switching overhead $=\\frac{\\text{switch time}}{\\text{slice}+\\text{switch time}}$",
        "permissions: read $=4$, write $=2$, execute $=1$ (owner, group, others)",
        "two dots (..) are the parent directory; absolute paths start at the root (/)",
      ],
      deep: {
        intro: [
          "**Kinds of kernels.** A **monolithic** kernel (Linux) runs most services together in kernel mode for speed. A **microkernel** keeps only the essentials in kernel mode and runs the rest as ordinary programs for better isolation.",
          "**Virtual machines and containers.** A virtual machine makes one computer act like several, each running its own OS. A container shares the host's kernel but keeps programs isolated from one another, which is lighter than a full virtual machine.",
          "**Concurrency problems.** When several processes share resources, they can get stuck. In a **deadlock**, each one holds something the other needs and waits forever.",
        ],
        key: [
          "**Deadlock:** a cycle of processes each waiting for a resource another holds.",
          "**Journaling file systems:** write a note of what they are about to do so a crash in the middle can be repaired.",
          "**Android and ChromeOS** are built on Linux kernels, and macOS and iOS share a common core.",
        ],
        example: [
          "**Deadlock.** Process $P_1$ holds the printer and waits for the scanner, while $P_2$ holds the scanner and waits for the printer. Neither can ever continue.",
          "**Container.** Ten web servers running in containers on one machine share a single kernel but each sees only its own files.",
          "**Why a crash can corrupt files.** If power fails halfway through saving, a file system without a journal may be left half-written.",
        ],
        mistakes: [
          "Assuming two different operating systems cannot share a kernel family.",
          "Treating a virtual machine and a container as the same thing.",
          "Solving a deadlock by restarting without finding the circular wait that caused it.",
        ],
        formulas: [
          "deadlock needs a circular wait",
          "container: shared kernel, isolated files",
          "virtual machine: full separate OS",
        ],
      },
      quiz: [
        mc("Basics", "An operating system", "manages the hardware and runs programs", ["only draws the desktop", "is a type of hardware", "is a web browser"], "It sits between programs and hardware."),
        mc("Basics", "A process is", "a program that is running", ["a file on the disk", "a type of memory chip", "a network cable"], "The OS schedules processes."),
        mc("Key ideas", "A scheduler decides", "which process uses the CPU next", ["which file is largest", "what color the screen is", "who owns the computer"], "It hands out time slices."),
        mc("Key ideas", "A device driver", "translates OS requests into commands for one device", ["stores your files", "starts the computer", "draws icons"], "Printers and graphics cards each have one."),
        mc("Worked examples", "With $4$ processes and $10$ ms slices, each process gets the CPU once every", "$40$ ms", ["$10$ ms", "$4$ ms", "$400$ ms"], "$4\\times10$."),
        mc("Worked examples", "From /home/sam/docs, the path ../photos/cat.jpg is", "/home/sam/photos/cat.jpg", ["/home/sam/docs/photos/cat.jpg", "/photos/cat.jpg", "/home/photos/cat.jpg"], "The two dots go up one folder."),
        mc("Worked examples", "Permissions $754$ give the owner", "read, write and execute", ["read only", "no access", "write only"], "$7=4+2+1$.", true),
        mc("Theory and proofs", "Programs ask the OS for services using", "system calls", ["driver updates", "bootloaders", "context switches"], "They switch into kernel mode."),
        mc("Theory and proofs", "Round-robin scheduling is good because", "every job gets a turn soon, so the computer feels responsive", ["it always finishes everything fastest", "it needs no time to switch", "it ignores slow jobs"], "Each starts within a few slices."),
        mc("Theory and proofs", "Heavy use of virtual memory slows a computer because", "storage is far slower than RAM", ["RAM stops working", "the CPU shuts down", "files are deleted"], "Roughly $100{,}000$ times slower per access.", true),
        mc("Common mistakes", "The desktop with its icons and windows is", "only the user interface, one part of the OS", ["the whole OS", "the kernel", "the hardware"], "The OS also does scheduling, memory and files."),
        mc("Common mistakes", "On one CPU core, multitasking works by", "switching between processes very quickly", ["running them truly at the same instant", "stopping all but one", "adding RAM"], "Context switches."),
        mc("Common mistakes", "Adding RAM makes the CPU itself", "no faster, but reduces use of slow storage", ["twice as fast", "unnecessary", "hotter"], "RAM is not the processor.", true),
        mc("Quick reference", "In Linux permissions, execute has the value", "$1$", ["$4$", "$2$", "$7$"], "Read $4$, write $2$, execute $1$."),
        mc("Quick reference", "A program in user mode cannot", "access the hardware directly", ["use any memory it likes", "make system calls", "run at all"], "Kernel mode is needed."),
      ],
    },
    {
      id: "data-representation-text-images-sound",
      subject: "Computer Science",
      stage: "High school",
      title: "Data Representation: Text, Images and Sound",
      keywords: ["data representation", "how text is stored as numbers", "utf 8 and unicode characters", "pixels and image resolution", "rgb color 24 bit", "sound sampling rate and bit depth", "lossy versus lossless compression", "run length encoding", "image and audio file size calculation", "nyquist sampling of sound", "images stored", "sound stored", "text stored", "digital images", "digital sound", "image file size", "audio file size", "pixels", "unicode", "utf-8", "compression", "how computers store text"],
      intro: [
        "Computers store everything, including words, photos, songs and video, as **bits**: patterns of $0$ and $1$. A bit pattern has no meaning by itself. An **encoding** is a rule that says what the pattern stands for, so the same bits can mean a number, a letter or a color depending on the rule used.",
        "**Text** is stored by giving every character a number. **Images** are stored as a grid of tiny colored dots called **pixels**. **Sound** is stored by measuring the sound wave many times per second.",
        "In every case the same trade-off appears: more bits give more accuracy and a better result, but make the file bigger. **Compression** is how we shrink files again.",
      ],
      key: [
        "**ASCII** gives each of $128$ characters a number: $A=65$, $a=97$, $0=48$, space $=32$. Lowercase is uppercase $+32$.",
        "**Unicode** gives every character in every writing system a number (about $150{,}000$ of them). **UTF-8** stores these using $1$ to $4$ bytes each and matches ASCII for the first $128$.",
        "**Pixel:** one dot of an image. **Resolution** is the number of pixels, such as $4000\\times3000$. In $24$-bit color, each pixel uses $3$ bytes (red, green, blue, each $0$ to $255$), which allows $2^{24}=16{,}777{,}216$ colors.",
        "**Uncompressed image size** $=\\text{width}\\times\\text{height}\\times\\text{bytes per pixel}$.",
        "**Sound:** a microphone's wave is measured **sample rate** times per second (CD audio: $44{,}100$), each sample using a **bit depth** (usually $16$ bits), for each **channel** (stereo has $2$).",
        "**Compression:** **lossless** methods (ZIP, PNG) rebuild the original exactly; **lossy** methods (JPEG, MP3) throw away detail people are unlikely to notice.",
      ],
      theory: [
        "**Same bits, different meaning.** The byte $01000001$ is the number $65$, the letter A, or a dark gray pixel, depending on how a program reads it. Opening a file with the wrong program shows nonsense for this reason.",
        "**Sampling and quality.** Sampling a sound wave more often, or with more bits per sample, gives a closer copy of the wave but a larger file. To capture a sound of frequency $f$, the sample rate must be more than $2f$ (the **Nyquist rule**). People hear up to about $20$ kHz, so rates above $40$ kHz are needed, and CDs use $44.1$ kHz.",
        "**Resolution and color depth.** More pixels show finer detail, and more bits per pixel show more shades. A black-and-white image needs only $1$ bit per pixel, and a gray-scale image $8$ bits ($256$ shades).",
        "**Why lossy compression works.** JPEG discards fine color detail and MP3 discards sounds masked by louder ones, because human senses cannot easily notice them. Every time you re-save a JPEG the loss accumulates, so quality gets worse.",
        "**Raster and vector.** A **raster** image (a photo) stores pixels and becomes blocky when enlarged. A **vector** image (a logo) stores shapes as formulas and stays sharp at any size.",
      ],
      proofs: [
        "**Text as bits.** In ASCII, H is $72$ and i is $105$. In binary, $72=64+8=01001000$ and $105=64+32+8+1=01101001$. So \"Hi\" is stored as the two bytes $01001000\\ 01101001$, and adding \"!\" ($33=00100001$) makes three bytes.",
        "**Counting colors.** Each of red, green and blue has $256$ levels, so the number of colors is $256\\times256\\times256=2^{24}=16{,}777{,}216$. An $8$-bit gray-scale pixel has only $2^8=256$ shades.",
        "**Photo size.** A $4000\\times3000$ photo has $12{,}000{,}000$ pixels. At $3$ bytes each it needs $36{,}000{,}000$ bytes, $36$ MB, uncompressed. JPEG often shrinks a photo to about a tenth of this, around $3.6$ MB.",
        "**CD-quality sound.** Each second has $44{,}100$ samples $\\times16$ bits $\\times2$ channels $=1{,}411{,}200$ bits, or $176{,}400$ bytes. One minute needs $10{,}584{,}000$ bytes ($10.6$ MB) and a $3$-minute song about $31.8$ MB. An MP3 at $128{,}000$ bits per second needs $\\frac{128{,}000\\times180}{8}=2{,}880{,}000$ bytes, $2.9$ MB, about $11$ times smaller.",
        "**Why $44.1$ kHz?** A $10$ kHz tone sampled $44{,}100$ times per second gets $\\frac{44{,}100}{10{,}000}=4.4$ samples in each cycle, enough to rebuild its shape. A tone of $22$ kHz would get fewer than $2$ per cycle and could not be captured. Since people hear up to about $20$ kHz, a rate above $40$ kHz is just enough.",
        "**Run-length encoding.** The pixel row $\\text{WWWWWWWWWWBBBWWWWW}$ has $18$ characters. Replacing runs by counts gives $\\text{10W3B5W}$, $7$ characters, saving $\\frac{18-7}{18}=61\\%$. It works well on images with big flat areas, and it **loses nothing**.",
        "**Bytes per character in UTF-8.** A, é, € and the smiley emoji need $1$, $2$, $3$ and $4$ bytes. So a text of $1000$ English letters takes about $1000$ bytes, but $1000$ Chinese characters take about $3000$ bytes.",
      ],
      example: [
        "**A black-and-white picture.** A $100\\times100$ image with $1$ bit per pixel is $10{,}000$ bits $=1250$ bytes, because $10{,}000\\div8=1250$.",
        "**A hex color.** The color $\\#\\text{FF8000}$ means red $\\text{FF}=255$, green $\\text{80}=128$ and blue $00=0$: an orange.",
        "**Different quality settings.** Lowering a song from CD quality to $128$ kbps makes it about $11$ times smaller but loses some detail.",
      ],
      mistakes: [
        "Confusing **MB** (megabytes) with **Mb** (megabits). One byte is $8$ bits.",
        "Thinking bits carry meaning on their own. The meaning comes from the encoding.",
        "Assuming a higher resolution is always better; it also makes bigger files and may exceed what the screen can show.",
        "Expecting lossless compression to shrink every file. Data with no repeating pattern (such as random data) cannot be compressed.",
        "Treating Unicode and UTF-8 as the same thing. Unicode is the list of numbers; UTF-8 is one way to store them as bytes.",
        "Re-saving a JPEG many times and expecting the quality to stay the same.",
      ],
      formulas: [
        "image bytes $=\\text{width}\\times\\text{height}\\times\\text{bytes per pixel}$",
        "$24$-bit color: $2^{24}=16{,}777{,}216$ colors",
        "audio bytes $=\\frac{\\text{rate}\\times\\text{bits}\\times\\text{channels}\\times\\text{seconds}}{8}$",
        "sample rate $>2\\times$ highest frequency",
        "$A=65$, $a=97$, $0=48$ (ASCII)",
      ],
      deep: {
        intro: [
          "**Smarter lossless compression.** **Huffman coding** gives short codes to common symbols and long codes to rare ones, so frequent letters like e take fewer bits. ZIP-style compression combines this with finding repeated patterns.",
          "**Video.** A video is a series of images shown quickly (often $30$ or $60$ per second), plus sound. Uncompressed it is enormous, so video relies on heavy compression that stores only what changes from frame to frame.",
          "**Transparency.** Many image formats add a fourth value per pixel, **alpha**, for how see-through it is.",
        ],
        key: [
          "**Huffman coding:** shorter codes for more frequent symbols.",
          "**Frame rate:** the number of pictures shown per second.",
          "**Alpha channel:** transparency stored with each pixel.",
        ],
        example: [
          "**Huffman.** Four symbols with probabilities $50\\%$, $25\\%$, $12.5\\%$ and $12.5\\%$ can use codes $0$, $10$, $110$, $111$. The average length is $0.5(1)+0.25(2)+0.125(3)+0.125(3)=1.75$ bits, instead of $2$ bits for equal-length codes.",
          "**Video size.** One uncompressed $1920\\times1080$ frame is $6{,}220{,}800$ bytes, so $30$ frames per second is $186{,}624{,}000$ bytes ($187$ MB) per second. A stream at $5$ Mb/s is $0.625$ MB per second, about $300$ times smaller.",
          "**Transparency.** A $32$-bit pixel stores red, green, blue and alpha, each in one byte.",
        ],
        mistakes: [
          "Expecting a video to be stored as a stack of full JPEG photos.",
          "Using lossy compression (JPEG) for a diagram with sharp text, which blurs the edges.",
          "Forgetting that audio files multiply by the number of channels.",
        ],
        formulas: [
          "Huffman average length $=\\sum p_i\\cdot\\text{length}_i$",
          "video bytes per second $=\\text{frame bytes}\\times\\text{frames per second}$",
          "$32$-bit pixel: $4$ bytes (red, green, blue, alpha)",
        ],
      },
      quiz: [
        mc("Basics", "Computers store text, pictures and sound as", "bits", ["letters", "pixels only", "photographs"], "Patterns of $0$ and $1$."),
        mc("Basics", "A pixel is", "one dot of an image", ["one letter of text", "one bit of sound", "a type of file"], "Images are grids of pixels."),
        mc("Key ideas", "In ASCII, the letter A is the number", "$65$", ["$1$", "$97$", "$26$"], "Lowercase a is $97$."),
        mc("Key ideas", "How many bytes does one $24$-bit color pixel use?", "$3$", ["$1$", "$24$", "$8$"], "One each for red, green and blue."),
        mc("Worked examples", "A $4000\\times3000$ photo at $3$ bytes per pixel is", "$36$ MB uncompressed", ["$12$ MB", "$3.6$ MB", "$360$ MB"], "$12{,}000{,}000\\times3$."),
        mc("Worked examples", "CD audio uses a sample rate of", "$44{,}100$ samples per second", ["$100$ per second", "$1000$ per second", "$1$ million per second"], "Above twice what people hear."),
        mc("Worked examples", "Run-length encoding turns WWWWWWWWWWBBBWWWWW into", "$10\\text{W}3\\text{B}5\\text{W}$", ["$10\\text{W}\\,5\\text{B}\\,3\\text{W}$", "$3\\text{B}$", "$18\\text{W}$"], "Counts of each run.", true),
        mc("Theory and proofs", "The Nyquist rule says the sample rate must be", "more than twice the highest frequency", ["half the highest frequency", "equal to the bit depth", "exactly $44{,}100$"], "Otherwise the wave cannot be rebuilt."),
        mc("Theory and proofs", "Lossless compression", "lets the original be rebuilt exactly", ["throws away quiet sounds", "always shrinks a file", "only works on text"], "ZIP and PNG."),
        mc("Theory and proofs", "How many different colors can $24$-bit RGB show?", "$16{,}777{,}216$", ["$256$", "$24$", "$65{,}536$"], "$2^{24}$.", true),
        mc("Common mistakes", "A $100$ Mb/s connection and $100$ MB/s differ because", "a byte is $8$ bits", ["they are identical", "$M$ means thousand", "bits are bigger"], "$\\text{b}$ and $\\text{B}$ are different units."),
        mc("Common mistakes", "Unicode and UTF-8 are", "the list of characters and one way of storing it", ["the same thing", "two kinds of image", "two sound formats"], "UTF-8 is an encoding."),
        mc("Common mistakes", "Re-saving a JPEG many times", "gradually lowers its quality", ["improves it", "has no effect", "makes it lossless"], "Lossy loss accumulates.", true),
        mc("Quick reference", "To describe a sound, a sampled recording stores", "the wave's height at many instants", ["only the volume", "a drawing of the speaker", "the number of notes"], "Samples."),
        mc("Quick reference", "A lossy format is", "JPEG", ["ZIP", "PNG", "FLAC"], "It discards detail people rarely notice."),
      ],
    },
  );

  // ---------------------------------------------------------------- diagrams
  const computerParts = FG.svg(
    rect(170, 14, 140, 96, "fg-fill-a", 8) + text(240, 36, "CPU", label("fg-ta", "middle", 15)) +
    text(240, 54, "fetch → decode → execute", label("fg-tm", "middle", 11)) +
    rect(184, 66, 52, 32, "fg-fill-d", 4) + text(210, 86, "cores", label("fg-t", "middle", 11)) + rect(244, 66, 52, 32, "fg-fill-c", 4) + text(270, 86, "cache", label("fg-t", "middle", 11)) +
    line(240, 110, 240, 142, "fg-ink") + line(80, 142, 400, 142, "fg-ink") + text(405, 146, "bus", label("fg-tm", "start", 11)) +
    line(80, 142, 80, 172, "fg-ink") + line(240, 142, 240, 172, "fg-ink") + line(400, 142, 400, 172, "fg-ink") +
    rect(20, 172, 120, 56, "fg-fill-b", 8) + text(80, 196, "RAM", label("fg-ta", "middle", 14)) + text(80, 216, "fast, temporary", label("fg-tm", "middle", 11)) +
    rect(180, 172, 120, 56, "fg-fill-c", 8) + text(240, 196, "Storage", label("fg-ta", "middle", 14)) + text(240, 216, "SSD or hard drive", label("fg-tm", "middle", 11)) +
    rect(340, 172, 120, 56, "fg-fill-d", 8) + text(400, 196, "Input / output", label("fg-ta", "middle", 13)) + text(400, 216, "screen, keyboard, network", label("fg-tm", "middle", 10)) +
    text(240, 252, "Files are kept in storage; programs being used are copied into RAM", label("fg-tm", "middle", 12)),
    "A block diagram of a computer: a CPU containing cores and cache connected by a bus to RAM, storage and input and output devices", { w: 480, h: 264 });
  const memoryLevels = (() => {
    const rows = [
      ["Registers", "under 1 KB", "under 1 ns", "fg-fill-a", 90],
      ["Cache", "a few MB", "about 1 to 10 ns", "fg-fill-d", 140],
      ["RAM", "8 to 32 GB", "about 100 ns", "fg-fill-b", 190],
      ["SSD", "hundreds of GB", "about 0.1 ms", "fg-fill-c", 240],
      ["Hard drive", "terabytes", "about 10 ms", "fg-fill-a", 290],
    ];
    let inner = text(20, 18, "smaller, faster, costlier per byte  ↑", label("fg-tm", "start", 11));
    rows.forEach(([name, size, time, cls, w], i) => {
      const y = 30 + i * 42;
      inner += rect(20, y, w, 34, cls, 6) + text(20 + w / 2, y + 22, name, label("fg-t", "middle", 13)) +
        text(330, y + 14, size, label("fg-ta", "start", 12)) + text(330, y + 30, time, label("fg-tm", "start", 11));
    });
    inner += text(20, 254, "bigger, slower, cheaper per byte  ↓", label("fg-tm", "start", 11));
    inner += text(330, 24, "typical size · access time", label("fg-tb", "start", 10));
    return FG.svg(inner, "The memory hierarchy: bars that grow wider from registers to cache, RAM, SSD and hard drive, with typical sizes and access times getting larger", { w: 500, h: 266 });
  })();
  FIGURES["computer-hardware-cpu-memory-storage"] = [
    { section: "Key ideas", caption: "The CPU does the work, RAM holds what is in use, storage keeps files for good.", svg: computerParts },
    { section: "Worked examples", caption: "Each step down the hierarchy holds more but is slower: a hard drive is about 100,000 times slower than RAM.", svg: memoryLevels },
  ];

  const osLayers = FG.svg(
    rect(40, 14, 400, 56, "fg-fill-a", 8) + text(240, 38, "Programs", label("fg-ta", "middle", 14)) + text(240, 58, "browser · games · word processor · music player", label("fg-tm", "middle", 11)) +
    arrow(150, 70, 150, 98, "fg-ink") + arrow(330, 98, 330, 70, "fg-ink") + text(142, 88, "system calls", label("fg-tm", "end", 11)) + text(338, 88, "results", label("fg-tm", "start", 11)) +
    rect(40, 100, 400, 86, "fg-fill-b", 8) + text(240, 122, "Operating system (the kernel and its services)", label("fg-ta", "middle", 13)) +
    text(240, 146, "runs processes · shares memory · organizes files", label("fg-t", "middle", 12)) + text(240, 166, "controls devices through drivers · enforces permissions", label("fg-t", "middle", 12)) +
    arrow(150, 186, 150, 214, "fg-ink") + arrow(330, 214, 330, 186, "fg-ink") + text(142, 204, "drivers", label("fg-tm", "end", 11)) +
    rect(40, 216, 400, 44, "fg-fill-c", 8) + text(240, 244, "Hardware: CPU · RAM · storage · screen · network", label("fg-ta", "middle", 13)),
    "Three layers: programs at the top call the operating system, which in turn controls the hardware at the bottom", { w: 480, h: 276 });
  const timeline = (() => {
    const x0 = 80, k = 6.2;
    const seg = (row, start, end, who) => {
      const cls = { A: "fg-fill-a", B: "fg-fill-b", C: "fg-fill-c" }[who];
      return rect(x0 + start * k, row, (end - start) * k, 34, cls, 4) + text(x0 + (start + end) * k / 2, row + 22, who, label("fg-ta", "middle", 14));
    };
    let inner = text(240, 18, "Three jobs need A = 30 ms, B = 10 ms, C = 20 ms of CPU time", label("fg-tm", "middle", 12));
    inner += text(x0 - 8, 62, "Round-robin", label("fg-t", "end", 12)) + text(x0 - 8, 76, "10 ms slices", label("fg-tm", "end", 10));
    [[0, 10, "A"], [10, 20, "B"], [20, 30, "C"], [30, 40, "A"], [40, 50, "C"], [50, 60, "A"]].forEach(([s, e, w]) => { inner += seg(50, s, e, w); });
    inner += text(x0 - 8, 130, "First come,", label("fg-t", "end", 12)) + text(x0 - 8, 144, "first served", label("fg-t", "end", 12));
    [[0, 30, "A"], [30, 40, "B"], [40, 60, "C"]].forEach(([s, e, w]) => { inner += seg(118, s, e, w); });
    inner += line(x0, 166, x0 + 60 * k, 166, "fg-ink");
    for (let t = 0; t <= 60; t += 10) inner += line(x0 + t * k, 166, x0 + t * k, 172, "fg-ink") + text(x0 + t * k, 188, String(t), label("fg-tm", "middle", 11));
    inner += text(x0 + 30 * k, 206, "time (milliseconds)", label("fg-tm", "middle", 11));
    inner += text(240, 232, "Both average 43.3 ms to finish, but in round-robin every job", label("fg-ta", "middle", 12)) + text(240, 250, "starts within 20 ms; in first-come-first-served C waits 40 ms.", label("fg-ta", "middle", 12));
    return FG.svg(inner, "Two timelines of the same three jobs: round-robin alternates between A, B and C in ten millisecond slices, while first come first served runs A, then B, then C to completion", { w: 480, h: 262 });
  })();
  FIGURES["operating-systems-processes-memory-files"] = [
    { section: "Key ideas", caption: "The operating system sits between programs and hardware; programs ask it for help through system calls.", svg: osLayers },
    { section: "Worked examples", caption: "Round-robin scheduling gives every process a quick first turn; first-come-first-served makes later jobs wait.", svg: timeline },
  ];

  const sameBits = FG.svg(
    text(240, 20, "The same eight bits can mean different things", label("fg-ta", "middle", 13)) +
    [0, 1, 0, 0, 0, 0, 0, 1].map((b, i) => rect(130 + i * 28, 34, 26, 34, b ? "fg-fill-b" : "fg-fill-a", 4) + text(143 + i * 28, 57, String(b), label("fg-ta", "middle", 15))).join("") +
    line(160, 68, 90, 118, "fg-ink") + line(240, 68, 240, 118, "fg-ink") + line(320, 68, 390, 118, "fg-ink") +
    rect(30, 118, 120, 70, "fg-fill-a", 8) + text(90, 142, "A number", label("fg-tm", "middle", 11)) + text(90, 172, "65", label("fg-ta", "middle", 24)) +
    rect(180, 118, 120, 70, "fg-fill-c", 8) + text(240, 142, "A letter (ASCII)", label("fg-tm", "middle", 11)) + text(240, 172, "A", label("fg-ta", "middle", 24)) +
    rect(330, 118, 120, 70, "fg-fill-d", 8) + text(390, 142, "A gray pixel", label("fg-tm", "middle", 11)) + '<rect x="370" y="150" width="40" height="28" rx="4" fill="rgb(65,65,65)" stroke="currentColor" stroke-opacity="0.5"/>' +
    text(240, 216, "The meaning comes from the encoding, not from the bits", label("fg-tm", "middle", 12)),
    "The bit pattern 01000001 shown as the number 65, the letter A and a dark gray pixel", { w: 480, h: 228 });
  const sampling = (() => {
    const c = chart({ x: [0, 2], y: [-1.4, 1.4], pad: { l: 52, r: 16, t: 28, b: 44 } });
    let stems = "";
    for (let i = 0; i < 16; i++) {
      const t = i / 8;
      stems += c.line(t, 0, t, Math.sin(2 * Math.PI * t), "fg-grid") + c.point(t, Math.sin(2 * Math.PI * t), "fg-dot", 4);
    }
    return c.wrap(c.axes({ xlabel: "time (two cycles of the wave)", ylabel: "air pressure", origin: false, xticks: [[0], [1], [2]], yticks: [[-1], [0], [1]] }) +
      c.curve((t) => Math.sin(2 * Math.PI * t), "fg-a", { from: 0, to: 2 }) + stems +
      c.text(1, -1.3, "each dot is one sample: 8 samples per cycle here", label("fg-tm", "middle", 11)),
      "A sine sound wave over two cycles with sixteen sample points marked on it, eight in each cycle; the list of heights of those points is the stored sound");
  })();
  FIGURES["data-representation-text-images-sound"] = [
    { section: "Key ideas", caption: "A bit pattern means nothing until a rule (an encoding) says how to read it.", svg: sameBits },
    { section: "Worked examples", caption: "Sound is stored by measuring the wave's height at regular instants: more samples per second capture the wave more closely.", svg: sampling },
  ];
})();
