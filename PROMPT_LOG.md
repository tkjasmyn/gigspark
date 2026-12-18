<!-- GigSpark — Agentic Skill-to-Gig Coach for Kwara Youths -->

<!-- Kwara youth possess practical skills (phone repair, catering, tailoring) but lack the business packaging to convert them into steady income. GigSpark is an agentic AI that conducts a conversational interview, assesses skill level, and generates a Naira-priced, shareable gig profile alongside one actionable first step (e.g., a WhatsApp outreach plan). It replaces generic career advice with a concrete income asset. Built solo, it demonstrates high agentic mastery and directly hits the 'Skills to Wealth' theme. -->

# GigSpark — Prompt & Build Log

**Track:** Work (Skills, Jobs, Gig Earning)  
**Product:** Agentic skill-to-gig coach for Kwara youths.

## Pre-Hackathon Planning (Dec 13–17)

No prototype was built before the event. Only planning artifacts were prepared:

- Prompt brief: `system_prompt_v1_2.txt`
- 16 red-team test inputs: `red_team_cases.json`
- Jiji/FB price screenshots (`evidence/`)
- Slide outline and 2-minute video script

## Prompt Design Reasoning (Planning)

- Initial draft defaulted 9/10 skilled inputs to "Beginner" and copied taxonomy prices blindly.
- Added level-inference, clarifying-question, Naira-calibration, and strict 3-item JSON menu rules.
- Test plan covers Pidgin inputs, vague inputs (must ask clarification), and out-of-taxonomy trades (plumber, barber, graphic design).
- Accepted boundary: "I sabi install solar panel and small wiring work" can reasonably be Beginner or Intermediate; kept as known ambiguous case.

## Manual Prep Fixes

- Added `.env` key handling / guard while testing prompt behavior in terminal.
- Defined 16-case test plan and evaluation criteria (3-item menu, ₦ range, action has channel + deliverable, no generic advice).
- Updated schema to include `Unclear` for vague cases.

## Live Hackathon Build Log (Dec 18–19, `gigspark-hackathon` repo)

This is the official prototype, built onsite with a coding agent.
| Time | Agent prompt / action | Expected | Observed failure | My manual fix | Commit |
|---|---|---|---|---|---|
| [FILL] | [FILL] | [FILL] | [FILL] | [FILL] | [FILL] |
