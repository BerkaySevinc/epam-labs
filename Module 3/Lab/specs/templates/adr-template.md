# ADR-[NN]: [DECISION TITLE]

**ADR ID:** ADR-[NN]
**Author:** [AUTHOR NAME]
**Status:** Proposed | Accepted | Deprecated | Superseded by ADR-[NN]
**Date:** [YYYY-MM-DD]
**Last Updated:** [YYYY-MM-DD]

---

## 1. Context & Problem Statement

<!-- Describe the situation that forced this decision.
     Answer: What was the system doing? What changed? What constraint or requirement made a decision necessary?
     Write in past/present tense — this is the world BEFORE the decision was made.
     Do not mention the chosen option here. -->

[Describe the technical or architectural context. Explain the problem or question that needed to be resolved. Include any constraints (tech stack, timeline, team size) that limited the solution space.]

---

## 2. Decision Drivers

<!-- List the forces that shaped what a good solution must look like.
     These are not requirements — they are lenses for evaluating options.
     Each driver should be a short, concrete statement. -->

- [DRIVER — e.g., Must not introduce a new runtime dependency]
- [DRIVER — e.g., Solution must work fully offline without a network connection]
- [DRIVER — e.g., Implementation must be completable within a single sprint]
- [DRIVER — e.g., Must be accessible via keyboard without a mouse]

---

## 3. Considered Options

<!-- List every option that was seriously evaluated — including the one that was chosen.
     "Do nothing" is a valid option if maintaining the status quo was considered.
     Each option gets its own subsection with a pros/cons table. -->

### Option A: [OPTION TITLE]

[One sentence describing this option.]

| | |
|---|---|
| **Pro** | [Advantage of this option] |
| **Pro** | [Advantage of this option] |
| **Con** | [Disadvantage of this option] |
| **Con** | [Disadvantage of this option] |

### Option B: [OPTION TITLE]

[One sentence describing this option.]

| | |
|---|---|
| **Pro** | [Advantage of this option] |
| **Pro** | [Advantage of this option] |
| **Con** | [Disadvantage of this option] |
| **Con** | [Disadvantage of this option] |

### Option C: [OPTION TITLE]

[One sentence describing this option. Remove this subsection if only two options were considered.]

| | |
|---|---|
| **Pro** | [Advantage of this option] |
| **Con** | [Disadvantage of this option] |

---

## 4. Decision

<!-- State the chosen option clearly and directly.
     Then explain WHY it was chosen over the alternatives — reference specific decision drivers.
     One paragraph is enough. Do not re-list pros and cons here; refer to Section 3. -->

**Chosen option:** [OPTION TITLE — e.g., "Option B: @dnd-kit/core"]

[Explain the rationale: which decision drivers this option satisfies best, and what trade-off was consciously accepted. Name the alternatives that were rejected and the specific reason each was ruled out.]

---

## 5. Consequences

<!-- Describe what changes as a result of this decision.
     Be honest about negatives — an ADR that only lists positives is not credible.
     Neutral consequences are worth noting too (things that simply become true). -->

### Positive

- [POSITIVE CONSEQUENCE — e.g., No additional runtime dependency introduced]
- [POSITIVE CONSEQUENCE]

### Negative

- [NEGATIVE CONSEQUENCE — e.g., Team must learn the @dnd-kit API before implementation]
- [NEGATIVE CONSEQUENCE]

### Neutral

- [NEUTRAL CONSEQUENCE — e.g., All drag-and-drop interactions will share the same provider instance]
- [NEUTRAL CONSEQUENCE]

---

## Appendix

### Related ADRs

<!-- List ADRs that influenced this decision or that this decision affects. -->

- ADR-[NN]: [Title] — [How it relates]

### Related Specs

<!-- List PRDs, Epics, or Stories that triggered or are affected by this decision. -->

- [e.g., `specs/epics/epic-03-drag-and-drop.md` — implementation of this decision]
- [e.g., `specs/epics/epic-04-keyboard-accessibility.md` — keyboard fallback depends on this choice]

### References

<!-- External resources that informed the decision. -->

- [Link or citation]

### Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | [YYYY-MM-DD] | [AUTHOR] | Initial draft |
