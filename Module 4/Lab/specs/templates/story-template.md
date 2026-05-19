# User Story: [STORY TITLE]

**Story ID:** STORY-[NN]
**Epic Reference:** EPIC-[NN] — [Epic title]
**Author:** [AUTHOR NAME]
**Status:** Draft | Ready | In Progress | In Review | Done
**Sprint / Iteration:** [Sprint N or YYYY-MM-DD start date]
**Last Updated:** [YYYY-MM-DD]

---

## 1. User Story

<!-- The standard "As a / I want / So that" format keeps the story focused on user value.
     - "As a"      → use a specific persona from the PRD, not a generic role like "user"
     - "I want"    → describe the action or capability, not the implementation
     - "So that"   → state the benefit or outcome, not a restatement of the action -->

> As a **[PERSONA NAME]**,
> I want **[to perform some action or have some capability]**,
> so that **[I achieve some benefit or outcome]**.

---

## 2. Acceptance Criteria

<!-- Write 3–5 criteria. Each one must be:
     - Specific: no ambiguous words like "fast", "easy", or "correct"
     - Testable: a QA engineer can write a test case directly from it
     - Phrased as: "Given [context], when [action], then [observable outcome]"
     Avoid describing HOW the system works — describe WHAT the user observes. -->

- [ ] **AC-01:** Given [initial context or state], when [the user performs an action], then [the system produces this observable result].
- [ ] **AC-02:** Given [initial context or state], when [the user performs an action], then [the system produces this observable result].
- [ ] **AC-03:** Given [initial context or state], when [the user performs an action], then [the system produces this observable result].
- [ ] **AC-04:** Given [initial context or state], when [the user performs an action], then [the system produces this observable result].
- [ ] **AC-05:** Given [initial context or state], when [the user performs an action], then [the system produces this observable result].

<!-- Remove unused AC lines. Three well-written criteria beat five vague ones. -->

---

## 3. Technical Notes

<!-- Optional. Use this section to capture implementation hints, constraints, or pointers — not a design spec.
     Leave blank or remove this section if the implementation is straightforward.
     Do NOT write prescriptive step-by-step instructions; developers own the how. -->

**API / Endpoints:** [Relevant endpoints or services this story touches, if known — e.g., POST /api/v1/sessions]

**Data / Schema:** [Any known data model changes or fields involved — e.g., add `last_login_at` column to `users` table]

**Edge Cases to Watch:** [Known tricky scenarios the implementer should be aware of — e.g., behavior when session expires mid-flow]

**External Dependencies:** [Third-party services, feature flags, or config values needed — e.g., requires FEATURE_FLAG_X to be enabled]

<!-- Remove any bullet above that is not applicable. -->

---

## 4. Estimation

<!-- Story points use a Fibonacci scale: 1, 2, 3, 5, 8, 13.
     If your team uses days, note that instead.
     Points measure complexity + uncertainty, not time alone.
     A story estimated above 8 points is likely too large — consider splitting it. -->

**Story Points:** [1 / 2 / 3 / 5 / 8 / 13]

**Confidence:** High / Medium / Low

**Split Suggestion:** [If this story feels large, describe how it could be split — e.g., "Split into: (1) display read-only view, (2) enable edit mode". Leave blank if not applicable.]

---

## 5. INVEST Checklist

<!-- Use this checklist during backlog refinement to validate the story before marking it Ready.
     A story must pass all six criteria before it enters a sprint. -->

- [ ] **I — Independent:** This story can be developed and delivered without depending on another in-progress story.
- [ ] **N — Negotiable:** The scope of this story can still be adjusted through conversation — it is not a rigid contract.
- [ ] **V — Valuable:** This story delivers clear, demonstrable value to the persona identified in section 1.
- [ ] **E — Estimable:** The team has enough information to size this story with reasonable confidence.
- [ ] **S — Small:** This story can be completed within a single sprint. If not, it should be split.
- [ ] **T — Testable:** Each acceptance criterion in section 2 can be directly verified by a test case.

---

## Appendix

### Definition of Done

<!-- The team's standard DoD applies unless overridden here.
     Add story-specific done criteria only if this story has unique requirements. -->

- [ ] All acceptance criteria pass in the staging environment.
- [ ] Unit and integration tests written and passing.
- [ ] Code reviewed and approved by at least one peer.
- [ ] No new linting errors or type errors introduced.
- [ ] Relevant documentation updated (API docs, README, changelog).
- [ ] [ADD ANY STORY-SPECIFIC DONE CRITERIA HERE]

### Open Questions

| # | Question | Owner | Due |
|---|----------|-------|-----|
| 1 | [Unresolved question that could affect scope or implementation] | [Person] | [YYYY-MM-DD] |

### Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | [YYYY-MM-DD] | [AUTHOR] | Initial draft |
