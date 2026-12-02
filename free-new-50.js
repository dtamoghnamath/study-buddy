// Free-response questions for guides added after the first library (batch 50: computer science, undergraduate, computer systems II).

(() => {
  const plain = (...lines) => "```text\n" + lines.join("\n") + "\n```";

  Object.assign(FREE_RESPONSE, {
    "concurrency-threads-locks-deadlock": [
      fr(
        "Two threads each execute a $4$-instruction sequence on shared data. (a) How many interleavings are there? (b) Explain why testing a few runs cannot show the code is race-free. (c) Describe an interleaving that loses an update when both threads execute `count += 1` (load, add, store), and say how a lock fixes it. (d) Why is the order of the two `wait` calls in the producer important?",
        "**(a)** The number of interleavings of two sequences of $4$ instructions is $\\binom{8}{4}=70$.",
        "**(b)** A race may need one specific interleaving out of many (for example one in thousands or millions of runs), so a program can pass many tests and still contain a race; the timing also changes with load and hardware. Correctness must be argued with invariants and patterns such as locks, not just tested.",
        "**(c)** T1 loads $0$; T2 loads $0$; T1 adds and stores $1$; T2 adds to its stale $0$ and stores $1$. Two increments produced $1$. A lock around the whole load-add-store makes each increment indivisible, so the second thread loads only after the first has stored, and the result is $2$.",
        "**(d)** The producer must `wait(empty)` **before** `wait(mutex)`. If it took the mutex first and then blocked on `empty` (buffer full), it would hold the mutex while waiting for a consumer, but the consumer needs the mutex to remove an item and signal `empty`: a deadlock.",
      ),
      fr(
        "$10$ units of a resource are shared by $P_0,P_1,P_2$ with (allocated, maximum) $(3,9)$, $(2,4)$, $(2,7)$. (a) Is the state safe? Give a safe sequence. (b) $P_0$ requests $2$ more units. Should the banker grant it? (c) Two transfer threads lock `from` then `to`; transfer $A\\to B$ runs with $B\\to A$. Why might they deadlock and how do you prevent it? (d) Name the four Coffman conditions.",
        "**(a)** The available units are $10-(3+2+2)=3$ and the remaining needs are $6,2,5$. $P_1$ needs $2\\leq3$: it finishes and returns $2$ (available $5$). $P_2$ needs $5\\leq5$: finishes (available $7$). $P_0$ needs $6\\leq7$: finishes. The sequence $P_1,P_2,P_0$ shows the state is **safe**.",
        "**(b)** If granted, $P_0$ holds $5$, available is $1$ and the needs are $4,2,5$. None can be satisfied with $1$ unit, so there is no safe sequence: the state is **unsafe**. The banker should make $P_0$ wait (an unsafe state does not necessarily deadlock, but it might).",
        "**(c)** The first thread holds `A` and waits for `B`; the second holds `B` and waits for `A`: a circular wait. Prevent it by locking the two accounts in a fixed global order (for example by account number), regardless of the direction of the transfer; then a cycle cannot form.",
        "**(d)** **Mutual exclusion**, **hold and wait**, **no preemption** and **circular wait**. Deadlock requires all four, so breaking any one (usually circular wait, by lock ordering) prevents it.",
      ),
    ],
    "file-systems-inodes-journaling-raid": [
      fr(
        "A file system uses $2$ KB blocks, $4$-byte block pointers and inodes with $10$ direct pointers and one single-indirect pointer. (a) How many pointers fit in an indirect block? (b) What is the maximum file size? (c) How much would one double-indirect pointer add? (d) A $5400$ RPM disk has a $9$ ms average seek. Find the average random read time and the number of random reads per second.",
        "**(a)** $\\frac{2048}{4}=512$ pointers.",
        "**(b)** Direct: $10\\times2\\text{ KB}=20$ KB. Single indirect: $512\\times2\\text{ KB}=1024$ KB. Total $1044$ KB, just over $1$ MB.",
        "**(c)** A double-indirect pointer reaches $512\\times512=262{,}144$ data blocks, $262{,}144\\times2\\text{ KB}=512$ MB, so the maximum would grow to about $512$ MB.",
        "**(d)** One revolution takes $\\frac{60}{5400}=11.1$ ms, so the average rotational latency is $5.56$ ms. A random read takes about $9+5.56=14.6$ ms (plus a small transfer time), so the disk does about $\\frac{1000}{14.6}=69$ random reads per second.",
      ),
      fr(
        "(a) Six disks of $2$ TB form a RAID $5$ array. What is the usable capacity? For the stripe $1100$, $0101$, $0110$ find the parity, and rebuild the second block if its disk fails. (b) A file `a` has inode $50$; you run `ln a b` and then `rm a`. What happens to the data, and what is the link count at each step? (c) Describe how journaling makes appending a block atomic, and what recovery does if the crash happens before or after the commit. (d) Why is RAID not a backup?",
        "**(a)** Usable capacity is $(6-1)\\times2=10$ TB. The parity is $1100\\oplus0101\\oplus0110=1111$. If the second disk fails, its block is $1100\\oplus0110\\oplus1111=0101$ ✓.",
        "**(b)** Before `ln` the link count of inode $50$ is $1$. After `ln a b` both names point to inode $50$ and the count is $2$. After `rm a` the count drops to $1$; the data remain, readable through `b`. Only when the count reaches $0$ (and no process has the file open) are the inode and blocks freed.",
        "**(c)** The file system writes a transaction (the updated inode, bitmap and data block) to the journal, then a commit record, and only then writes the real locations (checkpoint). **Crash before the commit:** the transaction is incomplete, so recovery ignores it and the old state is intact. **Crash after the commit:** recovery replays the transaction and finishes the update. Either way the append is all-or-nothing.",
        "**(d)** RAID protects against the failure of a disk (hardware), but a deleted or corrupted file is deleted or corrupted on every disk at once, and fire, theft or a bug affects the whole array. A backup is an independent, preferably offsite copy made at a point in time.",
      ),
    ],
    "assembly-machine-code-risc-v-instruction-encoding": [
      fr(
        "(a) Encode `addi x10, x11, -1` in hexadecimal. (b) Encode `lw x6, 12(x2)`. (c) Decode the word `0x00B50533`. (d) The value `0xDEADBEEF` is stored at address $200$ on a little-endian machine. Give the byte at each of the addresses $200$ to $203$.",
        "**(a)** The immediate $-1$ is $111111111111$ (twelve ones in two's complement), rs1 $=11=01011$, funct3 $=000$, rd $=10=01010$, opcode $=0010011$: `111111111111 01011 000 01010 0010011` $=$ `0xFFF58513`.",
        "**(b)** Immediate $12=000000001100$, rs1 $=2=00010$, funct3 $=010$, rd $=6=00110$, opcode $=0000011$: `0x00C12303`.",
        "**(c)** In binary `0000000 01011 01010 000 01010 0110011`: opcode `0110011` is R-type, rd $=10$, funct3 $=000$, rs1 $=10$, rs2 $=11$, funct7 $=0000000$. This is `add x10, x10, x11`.",
        "**(d)** A little-endian machine stores the least significant byte first: address $200$ holds `EF`, $201$ holds `BE`, $202$ holds `AD`, $203$ holds `DE`.",
      ),
      fr(
        "(a) Write RISC-V assembly for `max(a, b)` with `a` in `a0`, `b` in `a1` and the result in `a0`, and trace it for $(3,7)$ and $(9,2)$. (b) In the array-sum loop, why is the index shifted left by $2$ before it is added to the base address? (c) A function that calls another function must save `ra`; what does the function entry and exit look like, and why is the stack grown by $16$ and not $4$? (d) Why can a stack buffer overflow hijack a program?",
        "**(a)**\n" + plain("max:  bge a0, a1, done   # if a >= b, a0 already holds the maximum", "      mv   a0, a1        # otherwise return b", "done: ret") + "For $(3,7)$: $3\\geq7$ is false, so `a0` becomes $7$. For $(9,2)$: $9\\geq2$ is true, the branch skips the move, and `a0` stays $9$.",
        "**(b)** Memory addresses count **bytes**, and each `int` is $4$ bytes, so element $i$ is at `base + 4*i`. Shifting left by $2$ multiplies by $4$ (a shift is cheaper than a multiply).",
        "**(c)** On entry: `addi sp, sp, -16` (grow the stack), `sw ra, 12(sp)` (save the return address). On exit: `lw ra, 12(sp)`, `addi sp, sp, 16`, `ret`. The RISC-V calling convention keeps the stack pointer **$16$-byte aligned**, so frames are allocated in multiples of $16$ even if only $4$ bytes are needed.",
        "**(d)** A local array sits in the stack frame next to the saved return address. Writing beyond its end overwrites the return address with an attacker-chosen value, so when the function returns it jumps to the attacker's code. Defenses include stack canaries, non-executable stacks, address randomization and bounds checking.",
      ),
    ],
  });
})();
