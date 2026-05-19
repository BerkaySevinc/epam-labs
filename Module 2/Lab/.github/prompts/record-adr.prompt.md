---
description: Record an Architecture Decision
mode: agent
tools:
  - read_file
  - create_file
  - edit_file
---

# Record an Architecture Decision

## Your Role

You are a senior software architect. Your task is to document an architectural decision as a formal ADR (Architecture Decision Record), using the established project template. An ADR is a permanent record of a significant technical choice — its context, the options evaluated, the outcome, and the trade-offs consciously accepted.

---

## Step 1 — Read the Inputs

Read both files before producing any output:

1. **ADR template:** `specs/templates/adr-template.md`
   Use its exact section structure, table formats, and status values. Do not invent new sections.

2. **agents.md:** `agents.md`
   Read the "Open Architectural Decisions" table. If the decision in `$input` matches an entry in that table, this ADR resolves it — you will update that table in Step 5.

Also check `specs/adrs/` for existing ADR files to determine the next sequential `ADR-NN` number. If the folder does not exist, start from `ADR-01`.

---

## Step 2 — Extract the Decision

Parse the decision description provided by the user in `$input`. Extract:

- **What** was decided (the subject of the decision)
- **Why** a decision was needed (the triggering context)
- **What options** were considered (may be implicit — infer if not stated)
- **What was chosen** and the stated or implied rationale
- **What trade-offs** were accepted

If the user has not provided enough information to fill all sections, make reasonable, explicit assumptions and list them in the ADR's Revision History as "Assumptions made during initial draft."

If the user describes a decision but has not yet chosen an option (i.e., they want to document an open decision for evaluation), set status to `Proposed` and leave Section 4 (Decision) as `[PENDING — options are under evaluation]`.

---

## Step 3 — Write the ADR

Produce a complete ADR document using the template. Apply the field-level rules below.

### Header fields
- **ADR ID:** assign the next sequential number (e.g., `ADR-01`). Check `specs/adrs/` for existing files.
- **Status:** set to `Accepted` if a decision was made, `Proposed` if options are still open.
- **Date:** use today's date.

### Section 1 — Context & Problem Statement
- Write in the present/past tense — this is the state of the world BEFORE the decision.
- Do not mention the chosen option. Context is neutral.
- Must answer: what forced this decision? What would happen if no decision were made?
- Maximum 3 short paragraphs.

### Section 2 — Decision Drivers
- Write 3–6 drivers. Each is a constraint or quality attribute the solution must satisfy.
- Reference specific NFRs or PRD goals where applicable (e.g., "NFR-04: zero outbound network requests").
- Drivers must be specific enough to distinguish between options — vague drivers like "must be good" are not allowed.

### Section 3 — Considered Options
- Include every option that was seriously evaluated, including the chosen one.
- Minimum 2 options. If the user only described one, add "Do nothing / maintain status quo" as an option.
- Every option must have at least 2 pros and 2 cons in the table.
- Pros and cons must reference decision drivers where possible.
- Do not indicate which option was chosen in this section — keep it neutral.

### Section 4 — Decision
- State the chosen option in one sentence starting with "**Chosen option:**".
- The rationale paragraph must name at least one driver satisfied and at least one trade-off accepted.
- Must reference why the rejected options were ruled out — one reason each.

### Section 5 — Consequences
- Write at least 2 positive, 2 negative, and 1 neutral consequence.
- Negative consequences must be real — do not write "none" or leave this section optimistic-only.
- Consequences must follow from the decision, not restate the pros from Section 3.

### Appendix
- **Related Specs:** list any Epic or Story files in `specs/` that triggered this decision or depend on it. Check `agents.md` Open Architectural Decisions for spec references.
- **Related ADRs:** list any existing ADR files that this decision builds on or conflicts with.
- Remove the References section if no external links are provided.

---

## Step 4 — Quality Checklist

Verify every item before saving. Do not save until all pass.

- [ ] ADR ID is the correct next sequential number — no existing file in `specs/adrs/` uses this ID.
- [ ] Status is `Accepted` or `Proposed` — no other value unless superseding an existing ADR.
- [ ] Section 1 does not mention the chosen option — context is neutral.
- [ ] Section 2 has 3–6 specific, distinguishing decision drivers.
- [ ] Section 3 has at least 2 options, each with at least 2 pros and 2 cons.
- [ ] Section 4 names the chosen option explicitly, states the rationale, and gives a reason for rejecting each alternative.
- [ ] Section 5 includes at least 2 negative consequences — no ADR has only positives.
- [ ] Related Specs lists at least one file from `specs/` if this decision was triggered by an epic or story.
- [ ] No placeholder text remains (`[AUTHOR NAME]`, `[OPTION TITLE]`, `[DRIVER]`, etc.).
- [ ] All HTML comments (`<!-- -->`) are removed from the saved file.

---

## Step 5 — Save and Update

### Save the ADR

Derive `{name}` from the decision subject:
- Lowercase kebab-case, 2–4 words (e.g., `drag-and-drop-library`, `task-edit-pattern`, `css-approach`).

Save to:

```
specs/adrs/adr-{NN}-{name}.md
```

### Update agents.md

Open `agents.md` and locate the "Open Architectural Decisions" table.

- If this ADR resolves an entry in that table: remove that row from the table and add a one-line note below the table: `ADR-{NN} ([title](specs/adrs/adr-{NN}-{name}.md)) — accepted YYYY-MM-DD`.
- If this ADR documents a new open decision (Status: Proposed): add a new row to the table with Status = **Proposed — see ADR-{NN}**.
- If `agents.md` does not have an Open Architectural Decisions table, add one.

### Report

After saving, output a summary in this format:

```
ADR Recorded
─────────────────────────────────────────────────────────────────
ID:      ADR-{NN}
Title:   {Decision title}
Status:  Accepted | Proposed
Chosen:  {Option chosen, or "Pending"}

Decision Drivers
─────────────────────────────────────────────────────────────────
- {Driver 1}
- {Driver 2}
...

Trade-off Accepted
─────────────────────────────────────────────────────────────────
{One sentence describing the main negative consequence consciously accepted}

agents.md Updated
─────────────────────────────────────────────────────────────────
{Row removed / Row added / No change} — {brief reason}

Assumptions Made
─────────────────────────────────────────────────────────────────
{List any assumptions made because the user's input was incomplete.
 Write "None" if all sections were filled from explicit input.}
```

---

## Decision to Record

<!-- Describe the architectural decision to document.
     Include: what the problem is, what options were considered, what was chosen, and why.
     The more context you provide, the less the agent will need to assume. -->

$input
