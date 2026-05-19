# Epic: Core Kanban Board

**Epic ID:** EPIC-01
**PRD Reference:** prd-task-board.md
**Author:** Berkay
**Status:** Draft
**Target Release:** TBD
**Last Updated:** 2026-05-18

---

## 1. Description

This epic delivers the foundational Kanban board: a three-column layout (To Do, In Progress, Done) where a user can create, view, edit, delete, and prioritize task cards. Alex Chen benefits directly — he can open the app and immediately start capturing work without any account setup or configuration. Completing this epic satisfies the PRD's highest-priority goal of reducing time-to-first-task to under 60 seconds and drives the "Time-to-first-task" and "Core Web Vitals — LCP" success metrics.

---

## 2. Primary Persona

**Persona:** Alex Chen

**Why this persona:** Alex's core pain point is that existing tools like Jira require 15+ minutes of setup before he can track a single task — this epic eliminates that entirely by giving him a working board the moment the app opens.

---

## 3. Success Criteria

| # | Criterion | Verification Method |
|---|-----------|---------------------|
| 1 | A first-time user can open the app and have a task visible in To Do in ≤ 60 seconds with no prior instructions — maps directly to the "Time-to-first-task" PRD metric. | Manual timed test with 3 participants using a stopwatch; no onboarding shown beforehand |
| 2 | The initial board view renders with an LCP ≤ 1.0s on a 4x CPU-throttled device — maps to the "Core Web Vitals — LCP" PRD metric. | Lighthouse CI report run against the production build |
| 3 | All UI interactions (task create, edit confirm, delete confirm) produce a visible response within 100ms (NFR-02). | Manual QA stopwatch test across Chrome, Firefox, and Edge |
| 4 | All user-supplied text (task title, description) is rendered without XSS execution when the input contains a script payload (NFR-05). | Automated Vitest unit test injecting `<script>alert(1)</script>` into title and description fields |

---

## 4. Scope & Complexity

**Size Estimate:** M

**Justification:** Covers 6 FRs including the full task CRUD flow, a three-column layout component, real-time column counters, and an in-memory state model. No persistence or DnD complexity in this epic, but the data model must be designed correctly here as all subsequent epics build on it.

### What This Epic Covers

- FR-01: Create a task with title (required, max 120 chars) and description (optional, max 500 chars)
- FR-02: Edit task title and description inline; save on blur or explicit confirm
- FR-03: Delete a task after confirming a prompt
- FR-04: Assign a priority level (High / Medium / Low) displayed as a color-coded label with a text badge
- FR-06: Display tasks in three fixed columns: To Do, In Progress, Done
- FR-07: Show real-time task count in each column header
- NFR-02: UI interactions respond within 100ms
- NFR-05: Sanitize all user-supplied text before rendering to prevent XSS

### What This Epic Does Not Cover

- localStorage persistence — handled by EPIC-02
- Multiple project boards and board switching — handled by EPIC-02
- Drag and drop task movement — handled by EPIC-03
- Keyboard shortcuts and WCAG accessibility audit — handled by EPIC-04

---

## 5. Dependencies

| # | Dependency | Type | Owner | Status |
|---|------------|------|-------|--------|
| 1 | React 18 + Vite project scaffold must be initialized with TypeScript strict mode | Technical | Berkay | Not Started |
| 2 | TypeScript `Task`, `Column`, and `Board` types defined in `src/types/` | Technical | Berkay | Not Started |
| 3 | Decision on DnD approach (native HTML5 vs. @dnd-kit) must be made before the task card component is finalized, as it affects card markup | Design decision | Berkay | Not Started |

**Blocking:** Yes — the project scaffold (dependency 1) must exist before any component work begins. DnD decision (dependency 3) should be resolved before the card component is built to avoid rework.

---

## 6. User Stories

> Stories have not been defined yet. Break this epic down into stories before development begins.

| Story ID | Title | Status | Assignee |
|----------|-------|--------|----------|
| STORY-01.01 | Display the three-column Kanban layout | Not Started | — |
| STORY-01.02 | Create a new task with title and description | Not Started | — |
| STORY-01.03 | Edit task title and description inline | Not Started | — |
| STORY-01.04 | Delete a task with a confirmation prompt | Not Started | — |
| STORY-01.05 | Show real-time task count in column headers | Not Started | — |
| STORY-01.06 | Assign and display a priority label on a task card | Not Started | — |

**Story count estimate:** 6–8 stories

---

## Appendix

### Open Questions

| # | Question | Owner | Due |
|---|----------|-------|-----|
| 1 | Should the task detail view be a modal or an inline expansion of the card? This affects the edit flow in FR-02 and the accessibility story in EPIC-04. | Berkay | Before EPIC-01 stories are started |
| 2 | Is an in-memory fallback needed if localStorage is unavailable (PRD Assumption 2), or is a warning banner sufficient? Affects whether EPIC-02 needs an extra story. | Berkay | Before EPIC-02 starts |

### Notes & Context

- The data model defined in this epic (Task, Column, Board types) is the foundation all other epics use. Changes to the model after EPIC-01 ships will have wide blast radius — finalize field names and shapes here.
- Priority label must show both color and text per NFR-10, even though NFR-10 is formally in EPIC-04's scope. Design the card component with this constraint in mind.

### Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2026-05-18 | Berkay | Initial draft |
