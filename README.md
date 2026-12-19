# GigSpark — Turn Your Skill Into Your First Customer

**Kwara AI Summit 2.0 — Work Track (Skills, Jobs, Gig Earning)**  
Built solo onsite (Dec 18–19, 2026) for the theme: _Agentic AI: Building Skills, Creating Wealth_.

## Live Prototype

**[INSERT YOUR LIVE VERCEL LINK HERE, e.g. https://gigspark.vercel.app]**

> No login, no account, no API key entry required. Open the link and click **Load Test Case → Phone repair → Build my gig** (or **Load Sample Output (Offline Demo)** if offline).

---

## What GigSpark Does

Many young people in Kwara possess practical skills—phone repair, hair braiding, catering, tailoring, plumbing, solar wiring—but lack the packaging, pricing, and first-customer path to turn those skills into steady income. Generic AI tools give useless CV/LinkedIn advice instead of an income asset.

GigSpark is an **agentic skill-to-gig and outreach coach**:

- Accepts messy skill descriptions in **English or Pidgin**.
- Normalizes the trade against a local Kwara informal trade taxonomy.
- Infers skill level from evidence (does not default everyone to "Beginner").
- Generates a strict **3-service Naira-priced menu** with ranges and units.
- Produces a **First-Customer Kit**: micro-offer, WhatsApp status, DM script, projected weekend earnings, and 3 local outreach channels.
- Creates an **instant `wa.me` outreach link** with the DM script pre-filled (auto-converts local numbers like `080...` to `234...`).
- Refuses to hallucinate on vague input (returns `Needs Clarification` with one concrete question and no invented prices).
- Displays an **Agent Trace & Quality Checks** panel proving schema validation and guardrails.
- Includes a clearly labeled **Simulated Agent Inbox (Demo)** showing how the agent replies to customer enquiries using only prices from the generated menu.

---

## How to Use (Judge / User Guide)

### 1. Generate a Gig Profile (Live AI)

1. Open the live link.
2. In **Your skill**, type in Pidgin or English (e.g., `I dey repair phone screen but I no get shop`) or choose **Load Test Case → Phone repair**.
3. Optionally add **Your area / landmark in Ilorin** (e.g., `Tanke`, `Fate`) or leave blank (GigSpark will never invent street names).
4. Choose **Customer Copy Tone**: `English` (default) or `Pidgin` (applies to customer outreach copy only).
5. Click **Build my gig**.
6. Review:
   - Normalized skill, detected level, and quoted evidence summary
   - **Service Menu** (3 items with Naira ranges + units)
   - **First Action Today**
   - **First-Customer Kit** (micro-offer, WhatsApp status, DM script, projected earnings, local channels)
   - **Instant WhatsApp Outreach Link** (paste a customer's `080...` number to see auto-conversion to `234...`)
   - **Agent Trace & Quality Checks** (expand to see PASS/FAIL guardrails)

### 2. Test Anti-Hallucination (Vague Input)

- Select **Load Test Case → Vague input** (`I no sabi anything at all`) or type `I want to make money`.
- Click **Build my gig**.
- GigSpark must return `Needs Clarification`, an empty menu, and one concrete question—never invented skills or prices.

### 3. Test the Simulated Agent Inbox (Demo)

- Scroll to **Simulated Agent Inbox (Demo)**.
- It uses your generated service menu (or a labeled sample profile if you have not generated one yet).
- Click **Simulate New Lead** to cycle through 4 customer scenarios: price enquiry, availability today, location, and student discount.
- Replies quote strictly from your menu range and never invent a street address.

### 4. Offline / No-Network Fallback

- Click **Load Sample Output (Offline Demo)** to render the complete Phone Repair gig card, trace checks, WhatsApp link, and simulated inbox with zero network calls (useful if venue Wi-Fi fails).

---

## Agentic Architecture & Guardrails

- **Strict JSON schema enforcement:** Normal cases require exactly 3 menu objects with `service` and `indicative_price_ngn`; every price must include `₦`, a numeric range, and a unit.
- **Evidence-based level inference:** Beginner / Intermediate / Advanced / Unclear rules prevent default "Beginner" bias.
- **Clarification rule:** Vague inputs return empty menu + question (`first_customer_kit: null`).
- **Location safety:** If no area is provided, local channels remain generic with no proper-noun street/market names.
- **Anti-generic-advice filter:** Blocks CV, LinkedIn, course enrolment, and job-application clichés.
- **Client-side validation + trace:** `validateGig()` and `priceHasNairaRangeUnit()` verify model output before rendering and display live PASS/FAIL checks in the UI.
- **Server-side key security:** Browser never sees the Groq API key; all live LLM calls go through `/api/gig` on Vercel.

---

## Tech Stack

- **Frontend:** Single static HTML/CSS/JS app (`index.html`)
- **Backend:** Vercel serverless function (`api/gig.js`)
- **LLM:** Groq JSON mode (`GROQ_MODEL`; default `openai/gpt-oss-20b`)
- **Security:** API key stored only in Vercel environment variables; rate-limited proxy; prompt validation

## Project Structure

```text
gigspark/
├── index.html
├── package.json
├── vercel.json
├── README.md
├── PROMPT_LOG.md
├── red_team_cases.json
├── slides_outline.md
└── api/
    └── gig.js
```
