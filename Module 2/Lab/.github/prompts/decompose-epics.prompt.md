---
description: Decompose a PRD into Epics
mode: agent
tools:
  - read_file
  - create_file
---

# Decompose PRD into Epics

## Your Role

You are a senior product manager and delivery lead. Your task is to read an existing PRD and decompose it into 3–4 well-scoped Epics that a development team can plan and execute independently.

---

## Step 1 — Read the Inputs

Read both files before producing any output:

1. **Epic template:** `specs/templates/epic-template.md`
   Use its exact section structure, table formats, and frontmatter fields. Do not invent new sections.

2. **Target PRD:** the file path provided by the user below in `$input`.
   If no path is given, list all files under `specs/prds/` and ask the user which one to use.

Extract and hold in memory:
- The product's core problem statement
- All defined User Personas (names and goals)
- All Functional Requirements (`FR-NN`) and their MoSCoW priorities
- All Non-Functional Requirements (`NFR-NN`)
- All Success Metrics and their measurement methods
- The In Scope / Out of Scope boundaries

---

## Step 2 — Identify Epics

Analyze the PRD and identify **3–4 Epics**. Apply every rule below before finalizing the set.

### Decomposition Rules

**End-to-end value**
Each Epic must deliver a complete, usable capability to at least one persona — not a layer (e.g., "build the database schema" is not an Epic; "a user can manage their profile" is).

**Independent deployability**
Each Epic must be shippable on its own without requiring another Epic to be complete first. If two candidates are tightly coupled, merge them into one larger Epic or adjust boundaries until they decouple.

**Metric mapping**
Every Epic must map to at least one Success Metric from the PRD. An Epic with no metric connection has no measurable definition of done — do not include it.

**Clear boundaries**
Each Epic's scope must be non-overlapping. The same Functional Requirement (`FR-NN`) must not appear in two Epics. Assign every Must Have `FR-NN` to exactly one Epic before moving to Should Have items.

**Size balance**
Avoid one Epic that contains most of the work. If one candidate is dramatically larger than the others, split it.

### Sequencing

Order the Epics by recommended delivery sequence (Epic 1 should be deliverable first). Base the sequence on:
1. Which Epic unblocks the others (foundational capabilities first)
2. Which delivers the fastest user-visible value
3. Which carries the most technical risk (deliver earlier to reduce uncertainty)

---

## Step 3 — Write the Epics

For each Epic, produce a complete document using the epic template. Apply the field-level rules below.

### Header fields
- **Epic ID:** assign sequentially starting from `EPIC-01` (or continue from existing files in `specs/epics/` if any exist).
- **PRD Reference:** include the filename of the source PRD.
- **Status:** set to `Draft`.
- **Target Release:** leave as `[TBD]` unless the PRD specifies a timeline.

### Description (Section 1)
- Exactly 2–3 sentences.
- Sentence 1: what capability this Epic delivers.
- Sentence 2: which persona benefits and how.
- Sentence 3: how it connects to a PRD goal or success metric.
- No implementation details.

### Primary Persona (Section 2)
- Choose the single persona from the PRD who benefits most.
- The "Why this persona" sentence must reference their specific pain point from the PRD — not a generic statement.

### Success Criteria (Section 3)
- Write 2–4 criteria.
- Each criterion must be directly verifiable — include a number, threshold, or named tool.
- The "Verification Method" column must name something concrete: a test type, a monitoring tool, a manual QA step.
- At least one criterion must map explicitly to a PRD Success Metric (name the metric).

### Scope & Complexity (Section 4)
- Assign S / M / L based on: S = 1–2 sprints, M = 2–4 sprints, L = 1–2 quarters.
- Justification must mention the specific factors driving the estimate (e.g., new data model, third-party integration, cross-team dependency).
- "What This Epic Covers" must list the `FR-NN` IDs being addressed, not just prose descriptions.
- "What This Epic Does Not Cover" must reference which other Epic handles the excluded item, if applicable.

### Dependencies (Section 5)
- Epic 1 may have no dependencies on other Epics — flag if it does, as this is a sequencing problem.
- Epics 2–4 should list earlier Epics as dependencies where relevant.
- Include any NFR-driven dependencies (e.g., security review, infrastructure provisioning).

### User Stories (Section 6)
- Do not write full stories yet — this section is a placeholder.
- Estimate story count for each Epic (e.g., "6–9 stories").
- Pre-populate 3–5 story title placeholders that hint at the expected breakdown.

---

## Step 4 — Quality Checklist

Verify every item below before saving any file. Do not save until all pass.

- [ ] Exactly 3–4 Epics produced — not fewer, not more.
- [ ] Every Must Have `FR-NN` from the PRD is assigned to exactly one Epic.
- [ ] No `FR-NN` appears in more than one Epic's scope.
- [ ] Every Epic maps to at least one PRD Success Metric by name.
- [ ] Every Epic's description is exactly 2–3 sentences with no implementation details.
- [ ] Every success criterion includes a measurable threshold or named verification tool.
- [ ] No Epic lists another in-progress Epic as a hard prerequisite (independent deployability check).
- [ ] Epic 1 has no Epic-level dependencies (it is the foundation).
- [ ] No placeholder text remains (`[DESCRIPTION HERE]`, `[AUTHOR NAME]`, etc.).
- [ ] All HTML comments (`<!-- -->`) are removed from saved files.

---

## Step 5 — Save the Output

For each Epic, derive `{name}` from the Epic title:
- Lowercase kebab-case, 2–4 words (e.g., `user-authentication`, `task-management`, `reporting-dashboard`).

Save each Epic to:

```
specs/epics/epic-{NN}-{name}.md
```

After saving all files, output a **decomposition summary** in this format:

```
PRD: {source PRD filename}

Epics Created
─────────────────────────────────────────────────────
EPIC-01  {title}         {S/M/L}   Maps to: {metric name}
EPIC-02  {title}         {S/M/L}   Maps to: {metric name}
EPIC-03  {title}         {S/M/L}   Maps to: {metric name}
EPIC-04  {title}         {S/M/L}   Maps to: {metric name}  (if applicable)

FR Coverage
─────────────────────────────────────────────────────
Must Have:   {N}/{N} assigned
Should Have: {N}/{N} assigned
Nice to Have: deferred (out of scope)

Assumptions & Risks
─────────────────────────────────────────────────────
- {Any assumption made during decomposition that the user should verify}
- {Any Epic boundary decision that was a judgment call}
```

---

## Target PRD

<!-- Provide the path to the PRD file to decompose, or leave blank to be prompted. -->

$input
