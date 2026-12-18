# GigSpark — 2-Minute Demo Video Script

**Goal:** Hit all 5 rubric lines in 120 seconds.  
**Recording setup:** Screen recording + your voice (webcam optional). No fancy editing required.

## 0:00–0:15 — Hook (Problem & Impact)

**On screen:** Title card or clean GigSpark landing screen.  
**Say:**
“In Kwara, thousands of young people can repair a phone, braid hair, or cook for events—but they cannot turn that skill into steady income. Not because the skill is missing, but because nobody packaged it, priced it, or showed them how to get the first customer.”

## 0:15–0:50 — Live Demo (Solution)

**On screen:** Open the working GigSpark prototype. Type or paste:
`I dey repair phone screen but I no get shop`
**Show:** The structured output card: Phone screen repair, Intermediate, 3 services with ₦ ranges, First Action Today.
**Say:**
“This is GigSpark. The user types what they can do in Pidgin or English. The agent assesses their level, generates a three-item Naira service menu, and gives one first-customer action they can do today on WhatsApp. This is not career advice—it is an income asset.”
**Optional quick second test (5–8 sec):**
Type `I no sabi anything at all` → show it asks a clarifying question instead of inventing prices.
**Say:**
“For vague input, it refuses to hallucinate—it asks a clarifying question.”

## 0:50–1:25 — How I Directed the AI (25% Agentic Mastery)

**On screen:** Show coding agent chat / terminal / `PROMPT_LOG.md` / one Git commit.  
**Say:**
“I built this solo with an AI coding agent, but I treated it like a junior developer I had to check. Early prompt versions defaulted nine out of ten skilled users to ‘Beginner’ and copied prices blindly. I created a 16-case Pidgin red-team test plan, caught the failure, and manually fixed the system prompt rules.”
**Show one concrete onsite failure→fix:**

- e.g., “The agent returned the wrong menu structure / raw JSON as text / missing Naira / generic CV advice.”
- Show your manual edit/commit.
  **Say:**
  “Here is the failure, here is the commit where I fixed it myself, and here is the test run after the fix.”

## 1:25–2:00 — Impact, Feasibility & Close

**On screen:** Slide with rubric summary or clean prototype card.  
**Say:**
“Impact: GigSpark targets youth unemployment and the skills-to-income gap in Kwara using locally relevant Pidgin and Naira pricing. Feasibility: this is a working prototype built solo onsite, not a mockup. Next step: pilot with 100 youth through WhatsApp and vocational partnerships. GigSpark: from skill to income, in one conversation.”
