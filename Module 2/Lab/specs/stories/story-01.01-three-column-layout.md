# User Story: Three-Column Kanban Layout

**Story ID:** STORY-01.01
**Epic Reference:** EPIC-01 — Core Kanban Board
**Author:** Berkay
**Status:** Draft
**Sprint / Iteration:** TBD
**Last Updated:** 2026-05-18

---

## 1. User Story

> As **Alex Chen**,
> I want to see a three-column board with named columns when I open the app,
> so that I have an organized workspace ready immediately — with zero setup or configuration.

---

## 2. Acceptance Criteria

- [ ] **AC-01:** Given the app loads for the first time with no saved state, when the page finishes rendering, then three columns labeled exactly "To Do", "In Progress", and "Done" are visible side by side in that left-to-right order.
- [ ] **AC-02:** Given the page has loaded with no tasks, when the user views any column header, then each header displays a task count of "0" in the format "Column Name (0)".
- [ ] **AC-03:** Given the page is rendered on a device simulated with 4x CPU throttle in DevTools, when the browser records the Largest Contentful Paint, then the LCP value is ≤ 1.0 second (NFR-01).
- [ ] **AC-04:** Given the board is visible, when the user attempts to click or double-click a column name, then no edit interaction is triggered and the column name remains unchanged — column names are fixed in v1.

---

## 3. Technical Notes

**Data / Schema:** `Board`, `Column`, and `Task` TypeScript types must be defined in `src/types/` as part of this story — they are the foundational data model that all subsequent EPIC-01 stories and later epics depend on. Finalize field names here; schema changes after this story ships have wide blast radius.

**Edge Cases to Watch:** Column layout must render correctly at ≥ 1280px viewport. Narrower viewports are out of scope for v1 per PRD. Verify columns do not collapse or wrap at 1280px.

---

## 4. Estimation

**Story Points:** 2

**Confidence:** Medium

**Split Suggestion:** If the data model design takes significant discussion, split into (1) define TypeScript types only, (2) render the three-column layout using those types.

---

## 5. INVEST Checklist

- [x] **I — Independent:** The column layout can be built and shipped as a static structure before any task interaction stories begin.
- [x] **N — Negotiable:** The exact visual layout (equal-width columns, spacing) is open to design discussion; only the three-column structure and column names are fixed.
- [x] **V — Valuable:** Alex Chen sees a usable Kanban board immediately on first load — this is the first visible output of the entire project.
- [x] **E — Estimable:** Layout component and type definitions are well-understood; 2 points is a confident estimate.
- [x] **S — Small:** Scoped to rendering the layout and defining types — no data mutation, no interactivity. Completable in 1 day.
- [x] **T — Testable:** All four ACs have observable, binary outcomes measurable by inspection or Lighthouse CI.

---

## Appendix

### Definition of Done

- [ ] All acceptance criteria pass in the staging environment.
- [ ] Unit and integration tests written and passing.
- [ ] Code reviewed and approved by at least one peer.
- [ ] No new linting errors or type errors introduced.
- [ ] Relevant documentation updated (API docs, README, changelog).
- [ ] `Task`, `Column`, and `Board` types exported from `src/types/index.ts` and used by the layout component — no inline type literals.
- [ ] Lighthouse CI report attached to the PR showing LCP ≤ 1.0s.

### Open Questions

| # | Question | Owner | Due |
|---|----------|-------|-----|
| 1 | Should `Board` type include a `createdAt` timestamp field now, for future sorting in EPIC-02? Cheaper to add here than retrofit later. | Berkay | Before story starts |

### Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2026-05-18 | Berkay | Initial draft |
