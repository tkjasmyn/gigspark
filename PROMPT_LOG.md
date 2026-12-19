<!-- GigSpark — Agentic Skill-to-Gig Coach for Kwara Youths -->

<!-- Kwara youth possess practical skills (phone repair, catering, tailoring) but lack the business packaging to convert them into steady income. GigSpark is an agentic AI that conducts a conversational interview, assesses skill level, and generates a Naira-priced, shareable gig profile alongside one actionable first step (e.g., a WhatsApp outreach plan). It replaces generic career advice with a concrete income asset. Built solo, it demonstrates high agentic mastery and directly hits the 'Skills to Wealth' theme. -->

# GigSpark — Prompt & Build Log

**Track:** Work (Skills, Jobs, Gig Earning)  
**Product:** GigSpark — Agentic Skill-to-Gig & Outreach Coach for Kwara youths.  
**Rubric focus:** Impact (25%), Building with AI Agents (25%), Innovation (20%), Feasibility (15%), Presentation (15%).

---

## 1. Pre-Hackathon Planning (Dec 13–17 — no prototype built)

Only planning artifacts were prepared before the event:

- `system_prompt_v1_2.txt` — base assessment prompt brief
- `red_team_cases.json` — 16 test inputs (10 Pidgin skills, 3 vague/adversarial, 3 out-of-taxonomy trades)
- Local taxonomy & indicative Ilorin price notes (`evidence/` screenshots)
- 5-slide outline + 2-minute video script draft

### Prompt Design Reasoning

- Early drafts defaulted 9/10 skilled inputs to "Beginner" and copied taxonomy prices blindly.
- Added evidence-based level inference, clarifying-question rule for vague input, Naira range+unit enforcement, strict 3-item JSON menu rule, and no generic CV/LinkedIn/course advice.
- Boundary case noted: "I sabi install solar panel and small wiring work" can reasonably be Beginner or Intermediate.

---

## 2. Live Hackathon Build Log (Dec 18 — Day 1)

### Architecture & Tools

- Built onsite solo using **Lovable → switched to Muse** for UI/app generation, **Groq** (`openai/gpt-oss-20b` via proxy) for JSON-mode LLM output, and a **Vercel serverless proxy** (`/api/gig`) to keep the API key server-side.
- Official repo: `gigspark` (files: `index.html`, `api/gig.js`, `package.json`, `vercel.json`, `README.md`).

### Iteration Log (Prompt / Agent Failures → Manual Fixes)

| #   | Agent prompt / action                                                         | Expected                                                  | Observed failure                                                                                                                                    | My manual fix                                                                                                                                                                                                                                                                    | Commit / Evidence                                            |
| --- | ----------------------------------------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 1   | Lovable build: single-page skill-to-gig card from v1.2 prompt                 | Working UI + live Groq call                               | Lovable hit 0 free build credits; left Groq API key unconfigured ("no key configured yet"); request unverified                                      | Pulled repo locally; abandoned Lovable and restarted clean in Muse                                                                                                                                                                                                               | Sandbox Lovable preview screenshot                           |
| 2   | Muse rebuild #1: add First-Customer Kit + WhatsApp outreach + simulated inbox | User gets immediate path to first customer, not just menu | Initial UI rendered hardcoded Pidgin copy ("Describe wetin you sabi do"); generated hallucinated street name ("Neighbors in Alhaji Street, Ilorin") | Standardized all UI chrome to English while keeping Pidgin/English input support; added optional `areaInput`; added prompt rule forbidding invented street/market/landmark names when area blank; added Customer Copy Tone toggle (English/Pidgin) for customer-facing copy only | `index.html` lines: areaInput + LOCATION SAFETY prompt block |
| 3   | Muse: simulated inbox vs manual "Customer just messaged you?"                 | Clean, demo-safe flow without clutter                     | Two overlapping closer sections confused the workflow                                                                                               | Removed manual "Customer just messaged you?" section entirely; kept clearly labeled `Simulated Agent Inbox (Demo)` below result card; cycles 4 leads using generated menu                                                                                                        | `index.html`: removed manual closer; `renderSim()`           |
| 4   | Muse: static client page with Settings modal for Groq API key                 | Judges open link and it just works                        | Judge would hit API-key modal with no key; storing key in browser/HTML leaks secret                                                                 | Built Vercel serverless proxy `api/gig.js`; removed Settings modal, `localStorage`, `api.groq.com`, and `Authorization` header from `index.html`; page now POSTs to `/api/gig`; key lives only in Vercel env vars                                                                | `api/gig.js`, `index.html` (`GIGSPARK_API_URL = "/api/gig"`) |
| 5   | Prompt vs validator schema check                                              | Normal output passes `validateGig()`                      | Base `ONE-SHOT NORMAL EXAMPLE` omitted `first_customer_kit`, while `EXTENSION_PROMPT` and validator required it → risk of validation errors         | Patched `ONE-SHOT NORMAL EXAMPLE` to include full `first_customer_kit` (5 fields + 3 channels); added `"first_customer_kit": null` to clarification example                                                                                                                      | `index.html`: `BASE_PROMPT` block                            |
| 6   | Demo reliability audit                                                        | Safe demo if venue Wi-Fi / Groq fails                     | No fallback if `/api/gig` unreachable during judging                                                                                                | Added `Load Sample Output (Offline Demo)` button (`OFFLINE_SAMPLE_GIG`) rendering full gig card, trace panel, `wa.me` link, and simulated inbox with zero network calls                                                                                                          | `index.html`: `offlineDemoBtn` + `OFFLINE_SAMPLE_GIG`        |
| 7   | Proxy tuning audit (`api/gig.js`)                                             | Stable under shared venue IP + complete JSON              | Rate limit `30/10min` too low for shared hackathon Wi-Fi; `max_tokens: 1600` risked truncated JSON                                                  | Updated `RATE_LIMIT` to `200` and `max_tokens` to `2200`; verified model override via `GROQ_MODEL` env var (`openai/gpt-oss-20b` fallback ready)                                                                                                                                 | `api/gig.js` manual edits [FILL: commit hash after push]     |

### Automated Guardrails & Checks Built Into UI

- Strict JSON validation (`validateGig`): exactly 3 menu items for normal cases; empty menu + question for vague cases; `first_customer_kit` shape enforced.
- Naira & unit check (`priceHasNairaRangeUnit`): requires `₦`, numeric range, and unit.
- Anti-generic-advice scan: blocks CV, LinkedIn, courses, job applications.
- WhatsApp `wa.me` link builder + phone normalization (`080...` → `234...`) + round-trip validation (`waLinkIsValid`).
- Visible `Agent Trace & Quality Checks` panel showing normalized skill, level basis, calibration status, and PASS/FAIL guardrails live.
- Clear labeling of `Simulated Agent Inbox (Demo)` — no real WhatsApp automation claimed.

### Key Product Pivot Onsite

- Moved from "menu + advice card" to **Agentic Outreach Engine**: First-Customer Kit (`micro_offer`, `whatsapp_status`, `dm_script`, `income_math`, `local_channels`), one-tap pre-filled `wa.me` link, projected weekend earnings, and simulated lead-reply loop quoting strictly from the generated menu.

---

## 3. Known Limitations (Documented Honestly)

1. Simulated Agent Inbox is a client-side demo of quote handling; real WhatsApp Business/Cloud API webhook integration is post-hackathon roadmap.
2. Indicative Naira ranges calibrated for Kwara informal markets, not official fixed prices.
3. Case boundary: informal phrases like "sabi install solar" can sit between Beginner and Intermediate.
4. Deployed live Groq call verification + final screenshots recorded on Day 2 morning [FILL: Dec 19 timestamp + Vercel URL].

---

## 4. Day 2 Log (Dec 19 — Deploy, Live Verification, Submission)

| Time                    | Action                                                                                                                                                                  | Result                                                                                                                                                                                                     | Evidence                                                                                                                                                    |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Dec 19, 10:15–10:45 WAT | Pushed final repo to GitHub (no `.env`/keys) and imported project into Vercel                                                                                           | Public repo live; Vercel project created with `index.html` + `api/gig.js`                                                                                                                                  | `https://github.com/tkjasmyn/gigspark`                                                                                                                      |
| Dec 19, 10:45–11:05 WAT | Added `GROQ_API_KEY` and `GROQ_MODEL` in Vercel Environment Variables and redeployed                                                                                    | Serverless proxy `/api/gig` live; API key stays server-side UI                                                                                                                                             | `https://gigspark-omega.vercel.app/`                                                                                                                        |
| Dec 19, 11:05–12:05 WAT | Incognito live tests: Phone repair, Hair braiding, Vague input, Cleaning/event setup, `wa.me` number conversion, Simulated Inbox, Offline Demo. Fixed issues found live | Passed normal + vague flows; fixed trade-specific outreach channels (no fake streets), contextual simulated replies for non-repair trades, and added inline vague-reply box + quick-pick discovery options | Commits `fix: concrete trade-specific outreach channels...`, `fix: contextual simulated agent replies...`, `fix: inline reply box and discovery options...` |
| Dec 19, 11:05–12:05 WAT | Exported 5-slide PDF (`gigspark-slides.pdf`) and skipped video because project is hosted on live link (submission rule allows demo link OR recording)                   | 5-slide PDF added to repo                                                                                                                                                                                  | `gigspark-slides.pdf`                                                                                                                                       |
| Dec 19, 11:05–12:05 WAT | Submitted on `join.kwara.ai/hackathon/me`: project name, one-line description, public GitHub repo, live demo link, AI tools used, extra notes                           | Submission saved before 13:20 WAT deadline                                                                                                                                                                 | Submission confirmation screenshot                                                                                                                          |
