# Tasks: Task Management App

**Input**: Design documents from `specs/001-task-management-app/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `quickstart.md`

## Overview

This task list is organized by user story so each story can be implemented and validated independently after the foundational infrastructure is complete.

## Phase 1: Setup (Shared Infrastructure)

- [ ] T001 Create the feature project directories: `src/`, `src/icons/`, `src/widgets/`, `tests/manual/`, and `specs/001-task-management-app/`
- [ ] T002 Create `src/index.html` with the app shell, theme toggle placeholder, UI regions, and a blocking `<script>` in `<head>` to apply saved/system theme preference before CSS loads
- [ ] T003 Create `src/styles.css` with the glassmorphism visual system, responsive breakpoints for mobile/tablet/desktop, ambient background placeholders, and spring-inspired motion tokens
- [ ] T004 Create `src/app.js` as the SPA bootstrap file with state initialization, load/hydration flow, and top-level event wiring
- [ ] T005 Create `src/storage.js` with the localStorage persistence interface for reading and writing the `task-manager:data` schema

---

## Phase 2: Foundational (Blocking Prerequisites)

- [ ] T006 [P] Implement `src/state.js` with the task and project/list data model, validation rules, and overdue status calculation
- [ ] T007 Implement `src/storage.js` persistence logic with JSON parsing, schema validation, error fallback, and save throttling for localStorage
- [ ] T008 Implement theme initialization and transition support in `src/index.html` and `src/styles.css`, including saved preference → system preference → dark fallback
- [ ] T009 [P] Implement the responsive UI shell in `src/index.html` and `src/styles.css` with glass cards, navigation controls, and ambient background layers
- [ ] T010 Implement filter/search/sort state management in `src/app.js` and `src/styles.css`, including controls for status, due date, project/list, priority, and search query
- [ ] T011 Implement app load skeletons and graceful content entrance in `src/index.html`, `src/app.js`, and `src/styles.css`
- [ ] T012 [P] Implement project/list management scaffolding in `src/app.js` and `src/index.html`, enabling task grouping and project selection state

---

## Phase 3: User Story 1 - Create and manage tasks (Priority: P1) 🎯 MVP

**Goal**: Enable task creation, editing, completion, and reopening with persistent state.

**Independent Test**: Add a task, edit its title/details, mark it complete, reopen it, and confirm the state persists after reload.

- [ ] T013 [US1] Implement the task creation form in `src/index.html` and wire submission handling in `src/app.js`
- [ ] T014 [US1] Implement task editing interactions in `src/index.html` and save updates in `src/app.js`
- [ ] T015 [US1] Implement task completion toggle and reopen actions in `src/app.js`
- [ ] T016 [US1] Persist task lifecycle changes through `src/storage.js` every time a task is added, updated, or completed
- [ ] T017 [US1] Implement a clear empty-state experience in `src/index.html` and `src/styles.css` when no tasks are present in the current view

---

## Phase 4: User Story 2 - Organize tasks into projects or lists (Priority: P2)

**Goal**: Let users create project/list groups, assign tasks to them, and view tasks filtered by group.

**Independent Test**: Create a project/list, assign tasks to it, and verify the task list filters correctly by that grouping.

- [ ] T018 [US2] Implement project/list creation UI in `src/index.html` and persistence in `src/app.js`
- [ ] T019 [US2] Implement task assignment to projects/lists in `src/app.js`
- [ ] T020 [US2] Implement project/list selection and filtered task view in `src/index.html` and `src/app.js`
- [ ] T021 [US2] Add visual project accents and responsive grouping presentation in `src/styles.css`

---

## Phase 5: User Story 3 - Track progress and deadlines (Priority: P3)

**Goal**: Display due dates, overdue status, and allow status-based filtering so users can prioritize active work.

**Independent Test**: Set a due date on a task, view the due date display, filter by active/completed, and see overdue tasks rendered correctly.

- [ ] T022 [US3] Implement due date input, storage, and display in task cards using `src/index.html` and `src/app.js`
- [ ] T023 [US3] Implement overdue detection and a clear visual overdue badge in `src/styles.css` and `src/app.js`
- [ ] T024 [US3] Implement status filtering controls for active/completed/overdue tasks in `src/app.js`
- [ ] T025 [US3] Implement search behavior that filters tasks by title, description, and project/list association in `src/app.js`

---

## Phase N: Polish & Cross-Cutting Concerns

- [ ] T026 [P] Add smooth entrance animations, spring easing, and natural motion for task cards, tray toggles, and filter controls in `src/styles.css`
- [ ] T027 [P] Add animated ambient background motion and ensure glass surfaces avoid compositing flicker in `src/styles.css`
- [ ] T028 [P] Add skeleton placeholders and transition-in effects for late-loaded state or localStorage hydration in `src/app.js` and `src/styles.css`
- [ ] T029 [P] Add keyboard accessibility, ARIA labels, and contrast improvements in `src/index.html` and `src/styles.css`
- [ ] T030 [P] Update `specs/001-task-management-app/quickstart.md` with final usage and validation instructions
- [ ] T031 [P] Review the feature against the constitution and document compliance in `specs/001-task-management-app/plan.md` and `specs/001-task-management-app/spec.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1: Setup**: No dependencies. Creates the file structure and initial app skeleton.
- **Phase 2: Foundational**: Depends on Setup completion and blocks all user stories.
- **User Stories (Phase 3+)**: Depend on Foundational completion. Each story should be testable independently once foundational infrastructure exists.
- **Polish**: Depends on all core user story work being complete.

### User Story Dependencies

- **User Story 1 (P1)**: Can begin after Foundational phase completion and has no dependency on other stories.
- **User Story 2 (P2)**: Can begin after Foundational phase completion and may proceed independently.
- **User Story 3 (P3)**: Can begin after Foundational phase completion and may proceed independently.

### Within Each User Story

- Implement the data model and persistence mechanisms first in the foundational work.
- Build the UI and interaction for the story next.
- Ensure each story has a complete independent test path.

## Parallel Execution Examples

- Phase 1: `T002`, `T003`, `T004`, and `T005` can run in parallel because they target separate files.
- Phase 2: `T006` and `T009` can proceed in parallel, as can `T007` and `T010` when they target different file responsibilities.
- User Story 1: `T013`, `T014`, `T015`, and `T016` can be developed concurrently by separating form, edit, completion, and persistence behavior.
- User Story 2: `T018`, `T019`, `T020`, and `T021` can be worked on in parallel by separating project creation, assignment, filtering, and styling.
- User Story 3: `T022`, `T023`, `T024`, and `T025` can be worked on in parallel by separating due-date display, overdue logic, status filtering, and search.
- Polish: `T026` through `T031` can be done in parallel once core stories are complete.

## Implementation Strategy

### MVP First

1. Complete Phase 1 Setup.
2. Complete Phase 2 Foundational so the app has data persistence, theme init, and a responsive shell.
3. Complete Phase 3 User Story 1 and validate task creation, editing, completion, and persistence.
4. Stop and verify the app works independently before adding project grouping or deadline tracking.

### Incremental Delivery

1. Deliver Setup + Foundational.
2. Add User Story 1 for the minimum viable task manager.
3. Add User Story 2 for grouping and project/list support.
4. Add User Story 3 for due dates, overdue tracking, and search.
5. Polish cross-cutting motion, accessibility, and documentation.

### Parallel Team Strategy

- One developer owns Setup + Foundational.
- Another developer owns User Story 1 while a third developer begins User Story 2 or 3 after foundational work is ready.
- Finish with a shared polish pass on theming, motion, and constitution compliance.
