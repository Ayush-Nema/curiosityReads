Both topics have the potential to make excellent public tech talks because they challenge a fundamental assumption that many software engineers have: **given enough computational power and clever algorithms, we can solve almost anything.**

They also have a beautiful connection. The limitations of computation are precisely what make modern cryptography possible.
I'll assume a 30–45-minute talk for a mixed technical audience, with intuitive mathematics, storytelling and live demonstrations.

# **Topic 1: The Limits of Computation**
_What computers can solve, what they may never solve efficiently, and what they can never solve at all._

## **The opening hook**
You could start your talk by asking the audience:
> Imagine you have access to the world's fastest supercomputer. You have unlimited funding, unlimited memory and all the computing resources you need. Can you solve every computational problem?

The surprising answer is **no**.
There are three broad kinds of computational challenges you could explore.
**Problems we can solve efficiently**
Sorting, shortest paths, primality testing.
**Problems we don't know how to solve efficiently**
Optimal traveling salesman routes, generalized Sudoku, integer factorization.
**Problems no general algorithm can solve**
The halting problem and certain other undecidable problems.
The distinction between _difficult_ and _impossible_ would be the central theme of your talk.

## **Chapter 1: When more computing power stops helping**
Introduce the Traveling Salesman Problem (TSP).
A delivery person needs to visit several cities, visit each city exactly once and return home while minimizing the total distance travelled.
It sounds like a relatively simple programming problem.
One possible route connecting seven cities. How do we know whether it is the shortest?
A brute-force algorithm checks every possible route. For symmetric distances, the number of distinct round-trip routes is:
\[ \frac{(n-1)!}{2} \]

This is where things become interesting.

### **Live demo: The combinatorial explosion**
Number of cities
# **21**

4

20

40

60
Possible unique routes

# **1.2165e+18**
Time to check every route at 1 billion routes per second

# **38.55 years**
Illustrative brute-force calculation, not a benchmark of modern TSP solvers.
You could ask an audience member to choose the number of cities during the talk.
The lesson: improving hardware by 1,000 times does not fundamentally solve combinatorial explosion.
There are much smarter exact algorithms and approximation techniques, but no polynomial-time exact algorithm is known for general TSP.

## **Chapter 2: The million-dollar question — P vs NP**

Now introduce a distinction between finding a solution and checking a solution.

Imagine I give you 100 numbers and ask whether some subset adds up to exactly 10,000.

Finding the correct subset might be difficult. However, if I hand you a candidate subset, you can immediately add the numbers and check the answer.

This leads to the P vs NP question:

**If an answer can be verified efficiently, can it also be discovered efficiently?**

**P ≠ NP**

Some efficiently verifiable problems cannot be solved in polynomial time.

**P = NP**

Every efficiently verifiable decision problem can also be solved in polynomial time.

You could then explore the consequences of P = NP:

- Optimal scheduling and logistics.
    
- Certain robot motion planning problems.
    
- Automated mathematical proof discovery within appropriate bounds.
    
- Circuit design and constraint solving.
    
- Breaking many forms of computational cryptography.
    

An important nuance: polynomial time does not automatically mean practically fast. An algorithm taking \(n^{100}\) operations would technically qualify.

## **Chapter 3: Problems computers can never solve**

This is where the talk becomes more philosophical.

Introduce Alan Turing's halting problem.

Imagine that someone writes a universal program called `will_halt()`.

```
will_halt(program, input)
```

It predicts whether any program will eventually finish executing or run forever.

Now construct this program:

```
def paradox(program):
    if will_halt(program, program):
        while True:
            pass
    else:
        return
```

What happens when we execute:

```
paradox(paradox)
```

Whatever answer the predictor gives, the program deliberately does the opposite.

Therefore, a universally correct `will_halt()` algorithm cannot exist.

Not because our computers are slow. Not because our algorithms are immature. But because mathematics proves that it cannot exist.

You could conclude this chapter with a powerful statement:

> Some limitations of computers are engineering limitations. Others are mathematical limitations. No technological advancement can remove the latter.

## **Chapter 4: Can quantum computers save us?**

This gives you an opportunity to debunk a popular misconception.

Quantum computers can provide enormous speedups for certain problems, but they are not magical machines that solve everything.

They do not solve the halting problem, and no quantum polynomial-time algorithm is known for general NP-Complete problems.

This distinction naturally leads into your second topic: encryption.

## **Suggested talk structure**

|Time|Segment|
|---|---|
|0–5 min|Can computers solve everything?|
|5–12 min|Traveling salesman live demonstration|
|12–20 min|P, NP and NP-Complete problems|
|20–27 min|Turing's halting problem and its proof|
|27–32 min|Quantum computing and its limitations|
|32–35 min|What this means for the future of computing|
|35–40 min|Audience questions|

# **Topic 2: The Day Encryption Breaks**

_How unsolved mathematics protects our digital civilization, and what happens when we solve it._

This topic has a stronger real-world narrative. You can connect abstract mathematics to banking, WhatsApp, HTTPS, digital identities, government infrastructure and software security.

## **The opening hook**

> Every time you transfer money, open a secure website or send an encrypted message, you are placing your trust in certain mathematical problems being difficult to solve.
> 
> What happens if, tomorrow morning, someone discovers an efficient algorithm for solving them?

Then explain that a mathematical discovery, rather than a conventional cybersecurity attack, could fundamentally change digital security.

## **Chapter 1: How mathematics protects the world**

Start with a simple exercise.

Multiply these two numbers:

\[ 17\times23=391 \]

Now reverse the problem. Given only 391, find its prime factors.

×3911723

391 factors into 17 × 23.

\(n\)

Give feedback

Multiplication is straightforward. Factorization becomes substantially harder as the numbers grow.

Now challenge the audience with:

\[ 1,000,036,000,099 \]

Its prime factors are:

\[ 1,000,003\times1,000,033 \]

And this number is tiny compared to a real RSA-2048 modulus.

Introduce the concept of a **trapdoor one-way function**: an operation that is easy to perform but believed to be difficult to reverse without special information.

That computational asymmetry forms the basis of RSA.

## **Chapter 2: Build RSA from scratch**

This could be the most technically satisfying section of the talk.

Explain the mathematics using small prime numbers.

Choose two secret prime numbers

# **61**

p

### **×**

# **53**

q

# **3233**

Public modulus (n)

**Public key**

\((17,3233)\)Can be shared with everyone

**Private key**

\((2753,3233)\)Kept secret

The audience does not need to understand advanced number theory. You can explain modular arithmetic using a clock, where adding numbers eventually wraps around.

The encryption operation becomes:

\[ c=m^e\bmod n \]

And decryption becomes:

\[ m=c^d\bmod n \]

### **Interactive RSA demonstration**

Public key: (17, 3233) · Private key: (2753, 3233)

Original message

# **65**

Plaintext

# **65**

\(65^{17}\bmod3233\)

Encrypted ciphertext

# **2790**

\(2790^{2753}\bmod3233\)

Decrypted message

# **65**

Educational textbook RSA demonstration. Real-world RSA requires secure padding and much larger keys.

You could ask an audience member to provide a number, encrypt it live and recover the original number.

Then reveal that knowing the prime factors allows you to reconstruct the private key.

## **Chapter 3: The mysterious world of prime numbers**

This is where you introduce the Riemann Hypothesis.

Prime numbers appear irregularly, yet their overall distribution follows remarkable mathematical patterns.

● Prime numbersNumbers 1–200

Introduce the surprising observation that the distribution of prime numbers is related to the zeros of a complex mathematical function.

\[ \zeta(s)=\sum_{n=1}^{\infty}\frac{1}{n^s} \]

The Riemann Hypothesis predicts that every non-trivial zero lies on the critical line.

The hypothesis has remained unsolved since 1859 and carries a million-dollar prize.

Clay Mathematics Institute+1

But make this important distinction during the talk:

**Understanding the distribution of primes is not the same as efficiently factorizing a particular number.**

Proving the Riemann Hypothesis would not automatically break RSA.

This is an excellent opportunity to debunk a common misconception about cryptography.

## **Chapter 4: Three ways the mathematics of encryption could change**

**Scenario A: The Riemann Hypothesis is solved**

We gain a deeper understanding of prime numbers. There is no known direct implication that breaks RSA.

Mathematical breakthrough

**Scenario B: P = NP is proven**

Polynomial-time algorithms for factorization and many other cryptographic search problems would exist. Their practical speed would determine the immediate consequences.

Fundamental computational breakthrough

**Scenario C: Large-scale fault-tolerant quantum computing**

Shor's algorithm could efficiently solve integer factorization and discrete logarithm problems, threatening RSA and elliptic curve cryptography.

Computational and engineering breakthrough

This chapter ties together two Millennium Prize problems and one of the most significant developments in computing.

## **Chapter 5: Quantum computing and Shor's algorithm**

You don't necessarily need to explain quantum mechanics in depth.

Instead, explain why factoring is related to finding periodic patterns.

For example, consider successive powers of 2 modulo 15.

\(2^x\bmod15\)The sequence repeats every four steps. Its period is 4.

Shor's algorithm uses quantum computation to find these periods efficiently. Under suitable conditions, the period can then be used to recover factors of the original number.

The beautiful part is that **quantum computing attacks the mathematical problem underlying the encryption rather than guessing the encryption key.**

## **Chapter 6: What happens to our digital world?**

Explain which security mechanisms are threatened by a sufficiently powerful quantum computer.

|Technology|Quantum computing impact|
|---|---|
|RSA|Vulnerable to Shor's algorithm|
|Elliptic curve cryptography|Vulnerable to Shor's algorithm|
|Classical Diffie–Hellman|Vulnerable to Shor's algorithm|
|AES-256|Not directly broken by Shor's algorithm|
|SHA-256|Not directly broken by Shor's algorithm|
|Post-quantum cryptography|Designed to resist known quantum attacks|

Introduce a particularly fascinating concept: **Harvest Now, Decrypt Later.**

**Today**

An adversary collects encrypted communications without being able to read them.

**Years later**

The encrypted information remains stored while quantum technology develops.

**A possible future**

A sufficiently capable quantum computer recovers vulnerable cryptographic secrets and potentially decrypts the archived information.

This explains why post-quantum cryptography matters before a cryptographically relevant quantum computer exists.

## **Chapter 7: Encryption beyond prime numbers**

End on an optimistic note.

We can construct cryptographic systems using other mathematical problems, including lattice problems, coding theory and hash functions.

Illustrative closest vector problem. Finding a nearby lattice point is easy to visualize in two dimensions, but related problems can be extremely difficult in high dimensions.

On August 13, 2024, NIST released its first three finalized post-quantum cryptographic standards.

CSRC+1

|Standard|Algorithm|Purpose|
|---|---|---|
|FIPS 203|ML-KEM|Key establishment|
|FIPS 204|ML-DSA|Digital signatures|
|FIPS 205|SLH-DSA|Hash-based digital signatures|

This gives your talk practical relevance for software engineers and technology leaders.

## **Suggested talk structure**

|Time|Segment|
|---|---|
|0–4 min|What if encryption breaks tomorrow?|
|4–9 min|Prime numbers and one-way functions|
|9–17 min|Building RSA live|
|17–22 min|The Riemann Hypothesis and P vs NP|
|22–30 min|Quantum computing and Shor's algorithm|
|30–35 min|Post-quantum cryptography|
|35–40 min|Audience questions|

# **Which topic should you choose?**

|Aspect|Limits of Computation|The Day Encryption Breaks|
|---|---|---|
|Intellectual depth|Very high|Very high|
|Philosophical dimension|Very high|Moderate|
|Mathematical content|High|High|
|Real-world relevance|High|Very high|
|Beginner accessibility|High|High|
|Live demo opportunities|Excellent|Excellent|
|Engineering takeaways|Algorithms and complexity|Security and architecture|
|Storytelling potential|Excellent|Excellent|

These are qualitative judgments about presentation potential, rather than objective measurements.

# **A third option: Combine both into one signature talk**

This is actually the direction I would encourage you to explore.

## **The Mathematics of Impossible Things**

_Why computers have limits, how those limits protect our secrets, and what happens when those limits change._

The entire talk could follow one continuous narrative:

01

**Computers are incredibly powerful**

Show how quickly ordinary algorithms solve problems.

02

**But some problems are incredibly difficult**

Demonstrate combinatorial explosion.

03

**Nobody knows whether P equals NP**

Introduce one of the biggest mysteries in computer science.

04

**We exploit this difficulty to protect information**

Build RSA from scratch.

05

**What if difficult problems become easy?**

Explore mathematical breakthroughs and quantum computing.

06

**Some problems will always remain impossible**

Close with Turing's halting problem.

### **Alternative titles**

- **The Beautiful Limits of Computing**
    
- **When Mathematics Breaks the Internet**
    
- **The Million-Dollar Problems Behind Your Password**
    
- **Can Computers Solve Everything?**
    
- **The Problems That Protect Our Digital World**
    
- **Beyond AI: What Computers Can Never Do**
    
- **The Hidden Mathematics of Digital Trust**
    
- **What If P = NP Tomorrow?**
    

### **Conference proposal abstract**

# The Mathematics of Impossible Things

_Why the limits of computation protect our digital world._

We live in an era where technological progress makes almost anything seem computationally possible. But what if some problems are fundamentally beyond the reach of computers? And what if the security of our digital world depends on certain problems remaining difficult?

In this talk, we journey through computational complexity, the P vs NP problem, prime factorization, RSA encryption, the Riemann Hypothesis and quantum computing to uncover the surprising relationship between computational difficulty and digital trust.

Through interactive demonstrations, intuitive mathematics and thought experiments, we will explore why faster hardware cannot solve every problem, how mathematical difficulty becomes the foundation of cryptography, and how quantum computing challenges our existing security assumptions.

Finally, we will encounter a remarkable discovery: some problems cannot be solved by any algorithm, regardless of how powerful our computers become.

No advanced mathematics or quantum computing background is required. Just bring your curiosity.

## **Resources to prepare yourself**

|Resource|What to learn|
|---|---|
|[Clay Mathematics Institute — P vs NP](https://www.claymath.org/millennium/p-vs-np/?utm_source=chatgpt.com)|The formal problem and its significance|
|[Clay Mathematics Institute — Riemann Hypothesis](https://www.claymath.org/millennium/riemann-hypothesis/?utm_source=chatgpt.com)|Prime distribution and the zeta function|
|The Code Book|History and storytelling around cryptography|
|Gödel, Escher, Bach|Self-reference and the limits of formal systems|
|Introduction to the Theory of Computation|Complexity, computability and undecidability|
|[NIST Post-Quantum Cryptography](https://csrc.nist.gov/Projects/Post-Quantum-Cryptography?utm_source=chatgpt.com)|Practical implications of quantum computing|

My recommendation is to choose **The Mathematics of Impossible Things** if you have 45–60 minutes. If you only have 20–30 minutes, choose **The Day Encryption Breaks** and keep the computational complexity discussion focused.

The strongest takeaway from either talk would be this paradox: sometimes, the most useful property of a computational problem is precisely our inability to solve it.