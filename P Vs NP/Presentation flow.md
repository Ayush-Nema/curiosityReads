# P vs NP and Its Repercussions on Our Daily Life — Presentation Flow

> **Thesis:** AI is cracking math's hardest problems. Our digital security rests on one of them *staying unsolved*.

- **Audience:** mixed technical. Lead with intuition first, then one light equation.
- **Duration:** ~34 min talk + Q&A (fits the 25–35 min slot)
- **Format:** animated HTML deck (GSAP), built later in `presentation/`
- **Through-line:** **AI → hard math → the lock → why it holds → what if AI breaks it → how we rebuild**

---

## Flow at a glance

| #   | Act                                        | Min | Question it answers                                            | Interactive / visual               |
| --- | ------------------------------------------ | --- | -------------------------------------------------------------- | ---------------------------------- |
| 0   | Cold open                                  | 2   | What if your bank's padlock stopped meaning anything tomorrow? | Padlock zoom + Prince reply        |
| 1   | AI is doing math now                       | 4   | How fast is AI moving in mathematics?                          | Animated milestone timeline        |
| 2   | The alarm bells (Dec 2–3, 2026)            | 3   | Why are governments and CEOs suddenly urgent?                  | Wall of X posts                    |
| 3   | The lock: RSA                              | 6   | What math actually protects us today?                          | Day-in-your-life timeline, toy RSA, RSA-2048 scroll |
| 4   | Why the lock holds: P vs NP                | 7   | Why is that math hard, and could it stop being hard?          | Complexity slider, Euler diagram   |
| 5   | If AI settles P vs NP                      | 5   | What happens in each outcome? Which fields are hit first?      | Two futures + morning-after replay |
| 6   | The other road + rebuilding (Quantum → PQC) | 5   | Is there a different threat, and what's the fix?               | 2ˣ mod 15 cycle, shelf-life slider, lattice zoom |
| 7   | Close                                      | 2   | What does this mean for me on Monday?                          | Callback to the padlock            |
|     | **Total**                                  | **34** |                                                             |                                    |

---

## Act 0 — Cold open (2 min)

**Goal:** Create tension in the first 30 seconds.

**Beats**
1. A black screen. A browser address bar fades in with the 🔒 padlock. Ask: *"How many of you looked at this today? You trusted it with your salary, your messages, your medical records."*
2. The padlock zooms in, then cracks.
3. Reveal the reply on X on Dec 3, 2026: *"so y'all did crack RSA 2048?"* → Matthew Prince (Cloudflare CEO): **"There are things worse than that."**
   ![[images/Matthew Prince statement.png|400]]
4. **Hook question** on screen:
   > *Our cybersecurity depends on mathematical problems nobody has solved. What happens if AI solves them tomorrow?*

**Transition:** *"To answer that, let's look at what AI has been doing to mathematics lately."*

---

## Act 1 — AI is doing math now (4 min)

**Goal:** Show that AI's progress in math is real and accelerating, and set up the Riemann Hypothesis as the headline example.

**Beats**
1. **Animated milestone timeline.** Points drop in one by one. The gaps visibly shrink.

   | Year | Milestone |
   |---|---|
   | 1976 | Four Color Theorem: first major computer-assisted proof |
   | 1996 | Robbins conjecture: proved by an automated theorem prover (EQP) |
   | 2024 | DeepMind AlphaProof: silver-medal level at the International Math Olympiad |
   | 2025 | AI systems reach gold-medal level at the IMO |
   | 2026 | AI-led solutions to open Erdős problems; the FrontierMath Erdős benchmark launches |
   | **Nov 20, 2026** | **Claimed AI-assisted proof of the Riemann Hypothesis** |

2. **The crazy part:** the gaps between milestones shrink from *20 years* to *a few months*. AI went from "checks humans' cases" to "competes with Olympiad students" to "attacks problems open for centuries."
3. **The Riemann Hypothesis in one breath:**
   - Posed by Bernhard Riemann in **1859**. It is one of the seven $1M Clay Millennium Prize Problems.
   - It asks: *how are the prime numbers distributed?* It does this by predicting where the zeros of the zeta function lie (all on the line Re(s) = ½).
   - Visual: primes 1–200 light up irregularly, then a smooth curve x/ln(x) overlays them.
4. **The claim:** On Nov 20, 2026, mathematician Levent Alpöge released ~175,000 Lean 4 files claiming a machine-checked proof, developed with Claude. The Lean/Mathlib community reportedly certified the *code*. **Mathematical review is still in progress.**
5. **Why it matters for this talk:** RH is about primes, and primes are the raw material of today's encryption. *But* proving RH does **not** break encryption. It tells us *where primes are*, not *how to factor a specific huge number*. Plant this seed now and pay it off in Act 5.

**Speaker notes / caveats**
- Say "claimed" and "under verification" out loud. Re-check the status the day before the talk.
- Don't show a "problems solved per decade" curve. No reliable dataset exists, so the milestone timeline is the honest version.

**Transition:** *"AI just took a swing at a 167-year-old problem. And within two weeks, governments started sounding alarms."*

---

## Act 2 — The alarm bells (3 min)

**Goal:** Connect "AI solves math" to a concrete real-world reaction that happened *this week*.

**Beats**
1. **Dec 2, 2026: joint statement by ONCD, NSA and CISA** (the US cyber agencies):
   - "Super Intelligence" frontier models from US companies have solved previously unsolved math problems, with implications for cryptography.
   - Some disclosed discoveries *affect the security of some cryptography in use*.
   - Their assessment: **not "an immediate and widespread threat"**, but infrastructure must be upgraded "expeditiously."
2. **The timeline compresses:**
   - Old national target for post-quantum migration: **~2035**
   - **Executive Order 14412** (signed **June 22, 2026**): federal high-value systems must use PQ key exchange by **Dec 31, 2030** and PQ signatures by **Dec 31, 2031**
   - December 2026: the effort is "further accelerated" because of AI advances
   - Animation: a "2035" marker slides left to "2030", then flashes "NOW".
3. **Wall of posts** (screenshots fly in and stack):
   - Anthropic: joint statement from Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI, Oracle (+ SpaceX in Cloudflare's version)
     ![[images/Anthropic.png|300]]
   - Matthew Prince (Cloudflare): *"Yes, we were briefed on something. Yes, it's a big deal… urgent to move… to post-quantum (maybe more appropriately called **post-AI**) standards."*
     ![[images/Matthew Prince Cloudfare.png|300]]
   - Sundar Pichai (Google)
     ![[images/Sundar Pichai.png|300]]
   - Elon Musk: *"Older protocols are no longer secure."*
     ![[images/Elon Musk.png|300]]
   - Nikesh Arora (Palo Alto Networks): *"That didn't take long."*
     ![[images/Nikesh Arora PaloAlto.png|300]]
4. Highlight Prince's phrase **"post-AI"** as the bridge to the rest of the talk.

**Speaker notes / caveats**
- The Dec 2 statement itself sets **no new deadline**. The dates come from EO 14412.
- Don't speculate about what the "briefing" contained. Nobody has said publicly.

**Transition:** *"The industry is rushing to replace the math under our feet. So what math is that?"*

---

## Act 3 — The lock: RSA (6 min)

**Goal:** Make RSA tangible. Show that its whole security rests on one assumption: *factoring is hard*.

**Beats**
1. **A day in your life:** a clock sweeps 07:00 → 23:00 across 8 everyday moments, and each one lights up with the crypto it uses: cloud photo backup (TLS/ECC), WhatsApp (Signal protocol), UPI at the chai stall, Aadhaar e-KYC / DigiLocker (signatures), IRCTC and net-banking (HTTPS), OS update (code signing), card tap (EMV/RSA), streaming (HTTPS + DRM). Punchline: *"8 moments before bedtime. Every one leans on RSA or ECC."* This same day returns in Act 5.
2. **The trapdoor idea:**
   - Easy direction: 17 × 23 = **391** (instant)
   - Hard direction: 391 = ? × ? (try it)
   - Scale up: 1,000,003 × 1,000,033 = **1,000,036,000,099**. Still easy forwards, painful backwards.
3. **Interactive toy RSA** (the audience picks the message):
   - Secret primes: p = 61, q = 53 → public n = **3233**
   - Public key (e, n) = (17, 3233) — *share with everyone*
   - Private key (d, n) = (2753, 3233) — *keep secret*
   - Encrypt: c = m^e mod n → 65¹⁷ mod 3233 = **2790**
   - Decrypt: m = c^d mod n → 2790²⁷⁵³ mod 3233 = **65** ✅
   - Analogy: a clock face for modular arithmetic (numbers wrap around).
4. **The weak link:** anyone who factors n = 3233 back into 61 × 53 can compute d. **All of RSA's security = "factoring n is hard."**
5. **How big real keys are:** scroll through an actual 2048-bit RSA modulus. It's **617 decimal digits** and keeps scrolling. Then the contrast:

   | Scheme | Key size for ~same security | Hard problem underneath |
   |---|---|---|
   | RSA | 2048–3072 bits | Integer factorization |
   | Elliptic curve (ECC) | 256 bits | Elliptic-curve discrete logarithm |

   ECC does the same job with much smaller keys, which is why your phone and WhatsApp use it. It's a different hard problem, but the same idea.
6. **Hybrid reality (one slide):** RSA/ECC is slow, so it's only used to share a random **AES** key. AES then encrypts the actual photo, video or message.

**Speaker notes / caveats**
- The toy RSA is "textbook RSA". Real RSA uses padding (OAEP) and huge keys.
- Generate the RSA-2048 number from a real key for authenticity, but never use a production key.

**Transition:** *"So everything rests on 'factoring is hard.' But is it actually hard? Can anyone prove it?"*

---

## Act 4 — Why the lock holds: P vs NP (7 min)

**Goal:** Explain P vs NP intuitively and show why it is the foundation under cryptography.

**Beats**
1. **Finding vs checking:**
   - A filled Sudoku: checking it takes seconds. Solving a blank one is much harder.
   - Subset sum: "Do some of these 100 numbers add up to exactly 10,000?" Finding the subset is hard; checking a proposed one is instant.
   - RSA again: *checking* 61 × 53 = 3233 is trivial. *Finding* 61 and 53 is the hard part.
2. **Definitions in plain words:**
   - **P:** problems a computer can *solve* quickly (polynomial time). Examples: sorting, shortest path, checking whether a number is prime.
   - **NP:** problems where a proposed answer can be *checked* quickly. Examples: Sudoku, subset sum, factoring.
   - **The question (open since 1971, $1M prize):** *If an answer can be checked quickly, can it always be found quickly?* Is **P = NP**?
3. **Interactive complexity slider** (traveling salesman). Drag the number of cities n:

   | n | n² steps | 2ⁿ steps | (n−1)!/2 routes | Time for routes @ 10⁹/s |
   |---|---|---|---|---|
   | 10 | 100 | 1,024 | 181,440 | instant |
   | 20 | 400 | ~10⁶ | ~6 × 10¹⁶ | ~2 years |
   | 25 | 625 | ~3 × 10⁷ | ~3 × 10²³ | ~10 million years |

   Punchline: a **1000× faster computer** barely moves the exponential curve. Faster hardware doesn't fix this, only a better algorithm could.
   Note for the slide: this is brute force. Real TSP solvers are smarter, but no known algorithm is polynomial.
4. **NP-complete and NP-hard:**
   - **NP-complete:** the "hardest" problems in NP. Solve *one* of them fast and you solve *all* of NP fast. Examples: SAT, Sudoku (generalized), TSP decision version ("is there a route shorter than X?").
   - **NP-hard:** at least as hard as NP-complete, but possibly not even in NP. Example: TSP optimization ("find *the* shortest route").
5. **Euler diagram:**
   - P sits inside NP. NP-complete sits on the outer edge of NP. NP-hard extends outside it.
   - **Factoring** sits inside NP but is *believed not* to be NP-complete. It's a "middle child".
   - **RH is not on this map.** It's a different kind of question (where primes are, not how fast we can compute).
   - Visual: if P = NP, the circles animate and merge into one.

**Speaker notes / caveats**
- Factoring isn't known to be NP-complete. That's why quantum computers can break it (Act 6) without that saying anything about P vs NP.
- "Polynomial" doesn't automatically mean fast. Keep this for Act 5.

**Transition:** *"Now imagine the same kind of AI that took on Riemann takes on this one."*

---

## Act 5 — If AI settles P vs NP (4 min)

**Goal:** The payoff. Both outcomes, honestly, with daily-life consequences.

**Beats**
1. **Split screen: two futures.**

   | If AI proves **P = NP** (with a practical algorithm) | If AI proves **P ≠ NP** |
   |---|---|
   | Factoring and discrete logs become efficiently solvable: **RSA and ECC fall** | The foundation is confirmed: hard problems really are hard |
   | Lattice and hash-based problems are in NP too: **post-quantum crypto falls as well** | Cryptography breathes easier (mostly) |
   | Blockchain signatures, digital identity and code signing can be forged | Nuance: it doesn't prove *factoring specifically* is hard, only that *some* NP problems are |
   | Huge upside: optimal logistics, drug and protein design, chip verification, scheduling, automated math proofs | Huge scientific milestone, but little changes day to day |

2. **The morning after P = NP:** the Act 3 day replays with a red clock, and every card flips to what goes wrong:
   - cloud backups decrypted
   - chats readable and impersonation
   - UPI requests forged
   - fake "signed" documents
   - look-alike bank sites with a valid 🔒
   - malware signed as updates
   - cloned cards
   - and streaming is "the least of your worries 🙂"

   Punchline: *"Same day. Same apps. Nothing looks different, and that's the problem."*
3. **Three caveats that make it less apocalyptic:**
   - A proof could be **non-constructive**: it proves an algorithm exists without giving it to us.
   - It could be **polynomial but useless**: n¹⁰⁰ is technically "fast" but slower than the age of the universe.
   - So "crypto becomes stale" depends on whether a *practical* algorithm comes with the proof.
4. **Severity ladder (interactive):** four possible discoveries, revealed one per click. Each is worse than the last; a threat meter climbs LOW → MODERATE → HIGH → SEVERE, a red glow rises, and the last row shakes:

   | Discovery | Consequences |
   |---|---|
   | Proof of P ≠ NP | Major theoretical breakthrough, but no guarantee that existing encryption is secure |
   | Proof of P = NP without a practical algorithm | Fundamental theoretical disruption, not necessarily an immediate cybersecurity crisis |
   | Practical classical factorization algorithm | RSA compromised, but ECC and PQC not necessarily affected |
   | Practical, broadly applicable polynomial-time NP solver | Potentially devastating consequences for most computational cryptography, including PQC |

5. **Pay off the Act 1 seed. Three questions, three different impacts:**

   | Question | What it's about | If solved, does RSA break? |
   |---|---|---|
   | Riemann Hypothesis | Where are the primes? | **No.** Indirect connection only |
   | Factoring | Can we reverse multiplication? | **Yes.** Directly |
   | P vs NP | Can every checkable problem be solved fast? | **Yes, if P = NP is practical**, and PQC breaks too |

**Transition:** *"But AI isn't the only road to breaking RSA. There's a second one, and it's the reason the fix already exists."*

---

## Act 6 — The other road + rebuilding: Quantum → PQC (5 min)

**Goal:** Briefly contrast the quantum threat, introduce PQC, and be honest about its limits.

**Beats**
1. **Shor's algorithm in one slide:**
   - Factoring can be rewritten as *finding a repeating pattern* (a period).
   - Animation: 2ˣ mod 15 → 1, 2, 4, 8, 1, 2, 4, 8… The period is 4, and from it we recover 15 = 3 × 5.
   - Quantum computers find periods exponentially faster. RSA, ECC and Diffie-Hellman all fall to a large, fault-tolerant quantum computer.
   - Key point: this needs **new hardware, not new math**. It's independent of P vs NP.
2. **Harvest now, decrypt later:** adversaries record encrypted traffic *today* and decrypt it once the capability exists. That's why migration can't wait.
   - **Shelf life of your secrets (interactive):** a slider sets "a break arrives in N years". Each item's secrecy bar turns red past that line:
     - UPI OTP: 5 min
     - WhatsApp chats: 10 y
     - bank & ITR records: 10 y
     - trade secrets: 20 y
     - medical records: lifetime
     - Aadhaar biometrics: forever

     Rule (Mosca, simplified): *recorded today + must stay secret longer than the time to a break → already at risk.*
3. **Post-quantum cryptography (PQC)** is built on *different* hard problems, with no known quantum shortcut:

   | Standard | Algorithm | Role | Hard problem |
   |---|---|---|---|
   | FIPS 203 | ML-KEM (Kyber) | Key exchange | Lattices (Module-LWE) |
   | FIPS 204 | ML-DSA (Dilithium) | Digital signatures | Lattices |
   | FIPS 205 | SLH-DSA (SPHINCS+) | Signatures (conservative backup) | Hash functions |
   | Draft FIPS 206 | FN-DSA (Falcon) | Compact signatures | Lattices (NTRU) |
   | Selected 2025 | HQC | Backup key exchange | Error-correcting codes |

   The first three were finalized by NIST on **Aug 13, 2024**.
4. **Lattice visual:** a 2D grid of dots with a target point. Finding the closest dot is easy to see. Animate to 3D, then caption: *"Now imagine 500 dimensions."* That's the hard problem.
5. **How bulletproof is it? Honestly:**
   - It resists all *known* classical and quantum attacks. Lattice problems have been studied for decades.
   - But **SIKE**, a PQC finalist, was broken in 2022 by a single laptop in about an hour. New math can surprise us.
   - And PQC problems are **still in NP**. If P = NP with a practical algorithm, PQC falls too.
   - That's why the industry uses **hybrid** schemes (classical + PQC together) and **crypto agility** (being able to swap algorithms quickly).
6. **Tie back to the title:** *PQC protects us from quantum computers. Nothing protects us from P = NP. PQC buys time; P vs NP decides whether time runs out.*

---

## Act 7 — Close (2 min)

**Goal:** Bring it back to daily life and end on a memorable line.

**Beats**
1. **What's already happening:** Chrome, Cloudflare, Signal and iMessage already use hybrid post-quantum key exchange. You're probably using PQC today without knowing it.
2. **What you can do on Monday:**
   - Keep browsers, OSes and libraries updated. That's how PQC reaches you.
   - Engineers: inventory where your systems use RSA/ECC, and design for crypto agility.
   - Leaders: treat PQC migration as a current project, not a 2035 one.
3. The padlock from Act 0 reappears. It's intact and rebuilt with a lattice pattern.
4. **Closing line:**
   > *"The most useful property of these problems is that we can't solve them. AI is now testing how long that lasts."*

---

## Interactive elements (for the GSAP build)

| Element | Act | What it does |
|---|---|---|
| Padlock zoom/crack | 0, 7 | Opening tension; closing callback (rebuilt lock) |
| Day-in-your-life clock | 3, 5 | 8 daily moments light up; replays red as "the morning after" |
| Shelf-life slider | 6 | Drag the break year; secrets past the line turn red |
| AI-math timeline | 1 | Milestones drop in; the gaps visibly shrink |
| Prime sprinkle + x/ln(x) curve | 1 | Primes 1–200 light up; smooth curve overlays |
| Deadline slider | 2 | "2035" slides to "2030", then flashes "NOW" |
| Tweet wall | 2 | Screenshots from `images/` fly in and stack |
| Toy RSA calculator | 3 | Audience picks m; animates encrypt → decrypt |
| RSA-2048 scroll | 3 | A 617-digit number scrolls past |
| Complexity slider | 4 | Drag n; bars for n², 2ⁿ, n! race; time counter |
| P/NP Euler diagram | 4 | Circles build up; factoring placed; merge if P = NP |
| Two-futures split | 5 | Side-by-side outcomes revealed click by click |
| 2ˣ mod 15 cycle | 6 | Values orbit a circle, showing period 4 |
| Lattice zoom | 6 | 2D → 3D → "500 dimensions" |

---

## Fact-check box (cite on slides; re-verify the day before)

- **ONCD/NSA/CISA joint statement (Dec 2, 2026):** https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities
- **EO 14412** "Securing the Nation Against Advanced Cryptographic Attacks" (signed Jun 22, 2026; 91 FR 38483). Secondary summaries: https://postquantum.com/security-pqc/trump-pqc-executive-order-2030-deadline/ and https://www.elisity.com/blog/post-quantum-cryptography-executive-order-eo-14412. Check the Federal Register text directly.
- **RH claim (Nov 20, 2026), status "under review":** https://casrai.org/news/anthropic-levent-alpoge-claude-lean-riemann-hypothesis-claim-2026 and https://riemannhypothesisclaude.org/. Mostly secondary sources, so look for Nature or the Lean FRO statement as the primary source.
- **AI and Erdős problems** (counts are definition-dependent): https://epoch.ai/latest/announcing-frontiermath-erdos and https://papex.org/blog/how-many-erdos-problems-has-ai-solved
- **NIST PQC standards (FIPS 203/204/205, Aug 13, 2024):** https://csrc.nist.gov/Projects/Post-Quantum-Cryptography
- **Clay Millennium Problems:** https://www.claymath.org/millennium/p-vs-np/ and https://www.claymath.org/millennium/riemann-hypothesis/
- **X posts:** links in [[Nutshell]]. Screenshots are in `images/`.

---

## Time-buffer guidance

**If running long, cut in this order:**
1. ECC row and hybrid AES beat (Act 3), saves ~1 min
2. Shelf-life slider demo (Act 6): describe it instead of dragging, saves ~1 min
3. Lattice 3D animation (Act 6), saves ~30 s

**Backup slides for Q&A:** see the Appendix section below.

---

## Appendix (Q&A backup, slides 41–49)

These come after "Thank you". An index slide links to each one, and "↩ Appendix" returns to the index.

| # | Slide | What it answers |
|---|---|---|
| A1 | "Can AI solve everything?" | Turing's halting problem: the `paradox(paradox)` program proves some problems are unsolvable by any algorithm or AI |
| A2 | "My bank locks me out after 3 tries!" | Online guessing (limits work) vs offline attacks on stolen hashes and recorded traffic (no limit). *"Attempt limits protect the door, not the math."* |
| A3 | "When will a quantum computer break RSA?" | Today ~100–1,000 useful qubits. RSA-2048 estimate fell from ~20M (2019) to under 1M noisy qubits, in under a week (Gidney, Google, May 2025). No one knows the date, and harvest-now-decrypt-later makes data lifetime the real question |
| A4 | "Is AES / SHA-256 / my password safe?" | Table: RSA/ECC, AES-256, AES-128, SHA-256, PQC and one-time pad vs a large quantum computer vs a practical P = NP |
| A5 | RSA math, end to end | p, q → n → φ → e → d with 61 × 53; why decryption works (Euler); real-world e = 65537, OAEP/PSS |
| A6 | Elliptic curves in one picture | Animated chord-and-reflect point addition on y² = x³ − 2x + 2; k·P is easy, recovering k is the discrete log |
| A7 | Why is P vs NP so hard to prove? | Cook/Levin 1971, Karp 1972, Clay 2000, 100+ failed proofs; barriers (relativization, natural proofs, algebrization); expert polls favor P ≠ NP; RH vs GRH box |
| A8 | Glossary | Plain-language definitions of 14 terms |

