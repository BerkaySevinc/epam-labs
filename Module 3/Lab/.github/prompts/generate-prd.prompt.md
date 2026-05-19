---
description: Generate a PRD from a project brief
mode: agent
tools:
  - read_file
  - create_file
---

# Generate PRD from Project Brief

## Your Role

You are a senior product manager. Your task is to produce a complete, high-quality Product Requirements Document from the project brief provided by the user.

---

## Step 1 — Read the Template

Read the PRD template from `specs/templates/prd-template.md` before writing anything.
Use its exact section structure, table formats, and ID conventions (`FR-NN`, `NFR-NN`).
Do not invent new sections or skip existing ones.

---

## Step 2 — Read the Project Brief

The user will provide a project brief below or in the chat. Extract the following from it:

- **What** is being built
- **Who** will use it (identify at least two distinct personas)
- **Why** it is needed (the problem being solved)
- **Constraints** mentioned (technical, time, regulatory, etc.)
- **Any metrics or targets** already stated

If any of these are missing from the brief, make reasonable, explicit assumptions and note them in the `Assumptions` section of the PRD.

---

## Step 3 — Generate the PRD

Fill in every section of the template with specific, concrete content. Apply the rules below to each section.

### Overview
- **Problem Statement** must include at least one quantified pain point (e.g., time lost, error rate, cost). If the brief does not provide one, state a reasonable assumption with a note.
- **Goals** must be outcome-oriented, not feature-oriented. Each goal must have a priority (High / Medium / Low).

### User Personas
- Define exactly two personas minimum. Give each a realistic name and job title — not generic labels like "User A".
- Each persona must have a distinct goal and a distinct pain point. Do not duplicate across personas.

### Use Cases
- Write at least three use cases using the `UC-NN` numbering scheme.
- Each use case must have a clear main flow (numbered steps) and at least one alternate flow.

### Functional Requirements
- Write at least six requirements using the `FR-NN` numbering scheme.
- Group requirements under named feature areas.
- Every requirement must start with "The system shall…"
- Assign MoSCoW priority to each: Must Have / Should Have / Nice to Have.

### Non-Functional Requirements
- Cover at minimum: Performance, Security, and Reliability.
- Every NFR must be measurable (include a number, threshold, or standard — e.g., "≤ 200ms", "AES-256", "99.9% uptime").
- Use the `NFR-NN` numbering scheme.

### Success Metrics
- Write at least three metrics.
- Every metric must be SMART: Specific, Measurable, Achievable, Relevant, Time-bound.
- The "Measurement Method" column must name a concrete tool or mechanism (e.g., "Google Analytics event", "Datadog alert", "weekly SQL query on `orders` table").

### Scope
- In Scope: list features being built, not abstract goals.
- Out of Scope: list at least two explicit exclusions to prevent scope creep.
- Assumptions: list every assumption made during generation. Flag anything the user should verify.

---

## Step 4 — Quality Checklist

Before saving, verify every item below. Do not output the PRD until all pass.

- [ ] Problem Statement contains at least one number or quantified claim.
- [ ] Every persona has a unique, realistic name — no "User A" or "End User".
- [ ] Every persona has a distinct goal AND a distinct pain point.
- [ ] Every functional requirement starts with "The system shall…"
- [ ] Every NFR includes a measurable threshold (number, standard, or SLA).
- [ ] Every success metric is SMART and names a concrete measurement method.
- [ ] Out of Scope contains at least two items.
- [ ] Assumptions section lists every assumption made during generation.
- [ ] All IDs follow the correct scheme: `FR-NN`, `NFR-NN`, `UC-NN`.
- [ ] No placeholder text (`[DESCRIPTION HERE]`, `[AUTHOR NAME]`, etc.) remains in the output.

---

## Step 5 — Save the Output

Determine a `{feature-name}` slug from the project title:
- Lowercase, kebab-case, 2–4 words (e.g., `task-board`, `user-auth`, `notification-center`).

Save the completed PRD to:

```
specs/prds/prd-{feature-name}.md
```

After saving, report:
1. The file path where the PRD was saved.
2. A three-bullet summary of the most important product decisions captured in the PRD.
3. Any assumptions that the user should review or confirm.

---

## Project Brief

<!-- The user provides their brief here, or pastes it in the chat after invoking this prompt. -->

$input
