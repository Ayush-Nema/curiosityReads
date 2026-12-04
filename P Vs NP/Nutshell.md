# Links 
- Nikesh Arora PaloAlto: https://x.com/nikesharora/status/2128295280009470260
- Elon Musk: https://x.com/elonmusk/status/2128358091607642482
- Anthropic: https://x.com/AnthropicAI/status/2128328091781226844
- Sundar Pichai: https://x.com/sundarpichai/status/2128331825252823318
- Matthew Prince Cloudflare: https://x.com/eastdakota/status/2128329678633287903
	- https://officechai.com/ai/there-are-things-worse-than-cracking-rsa-2048-dont-underestimate-us-government-guidance-to-move-to-post-quantum-cryptography-cloudflare-ceo-matthew-prince/?utm_source=chatgpt.com
- CISA (America's Cyber Defense Agency): https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities 


I am presenting at a tech forum where I will be speaking on the topic: "P Vs NP and its repercussions on our daily life". The talk will be 25-35mins.
It will cover these subtopics:
Hook question: How our present day cybersecurity depends on the unsolved mathematical problems and what would happen if these problems are solved by AI tomorrow(!!)?

→ setting the context
- effect on AI frontier models on mathematical problems (attach a graph showing number of problem solved over decades). What is so crazy about it. 
- recent news and claim on the Reimann hypothesis (Nov 20th, 2026) and its (indirect) impact on cybersecurity 
- recent news (Dec 2-4, 2026) on threat to present day cybersecurity and CIST's news with executive order from Trump to move to post-quantum cryptography at the earlist (previous target to move to PQC was 2035). And support from tech giants and their CEOs. (I will attach their X post image; you can bring/ attach more if you like)

→ P vs NP
- what are P and NP problems?
- explanation with example 
- NP-complete and NP-hard with examples
- interactive element about polynomial and exponential time complexities
- what happens if AI proves that P=NP or P≠NP tomorrow? How dangerous would be the scenario and what fields immediately comes under threat.

→ Understanding the present day cybersecurity
- what is RSA and how does it works? where is it used currently?
- explanation with a toy example about encryption and decryption
- weak link in RSA that be exploited i.e. prime number factorization
- elliptic curve cryptography
- original example with actual example values to show how big actually are RSA private and public key
- quantum machine Shor's algorithm breaking RSA

→ Saving cybersecurity using post-quantum cryptography (PQC)
- list of PQC algorithms and their role in brief
- how are these technique bullet proof


- Questions:
	- Do you think these topics and contents are aligned with the title? Help me reorganise them and adjust the flow.
		- Make sure the final flow has consistent conceptual flow and interesting
		- I want to deliver the talk so that both concept and practical implications are covered.
		- The topic should link together
	- Instead of making traditional presentation, I am planning to make awesome animated HTML using GSAP
	- Do not start making code changes now.
		- whenever you start writing code create a directory within  `P vs NP` and call it presentation. Also add how to use the codebase. Keep it simple and refrain from overengineering. 
	- Take help from `Topic merger.md` file for more details and clarity
