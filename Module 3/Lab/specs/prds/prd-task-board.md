# Product Requirements Document (PRD)

**Project:** Personal Task Board
**Author:** Berkay
**Status:** Draft
**Version:** 1.0
**Last Updated:** 2026-05-18

---

## 1. Overview

### 1.1 Purpose

This document defines the requirements for a browser-based personal Kanban task board built with React and Vite, storing all data in localStorage with no backend. It covers the full feature set needed to replace heavyweight tools like Jira for solo developers managing work across multiple projects.

### 1.2 Problem Statement

Solo developers managing 2–3 projects simultaneously have no lightweight option between sticky notes and full project management suites. Setting up a new project in Jira or Linear takes 15+ minutes (workspace creation, project config, issue types, team permissions) — overhead that makes no sense for a single person. Simpler tools like Trello require account creation, load slowly, and push features behind paywalls. As a result, developers fall back to plain text files or browser tabs, losing task history and context every time they switch projects. The target user needs a task board that opens instantly, requires zero setup, and persists data reliably without a network connection.

### 1.3 Goals

| # | Goal | Priority |
|---|------|----------|
| 1 | Reduce the time to start tracking tasks for a new project to under 60 seconds, with no account or setup required | High |
| 2 | Give the user full keyboard control over the board so they never need to switch from keyboard to mouse during a coding session | High |
| 3 | Ensure zero task data loss across normal browser usage (refresh, tab close, restart) | High |
| 4 | Support up to 5 concurrent project boards navigable from a single interface | Medium |
| 5 | Provide a clean, distraction-free UI that does not compete visually with a developer's IDE | Medium |

---

## 2. User Personas

> Who are we building for?

### Persona 1: Alex Chen

- **Role:** Freelance Full-Stack Developer
- **Background:** Alex juggles 2–3 active client projects at any time. He bills hourly and needs to track task status per project without paying for or configuring team tools. He works entirely from a laptop, usually with multiple browser tabs and a code editor open side by side.
- **Goals:** See exactly what is in flight per project at a glance; move tasks through the pipeline quickly without leaving the keyboard; not lose context when switching between projects.
- **Pain Points:** Jira and Linear require team workspace setup that takes 15+ minutes and assumes multiple users. Trello requires an account and is increasingly paywalled. Plain text to-do lists have no concept of status or columns.
- **Tech Savviness:** High

### Persona 2: Maya Patel

- **Role:** Junior Developer / CS Student
- **Background:** Maya is building personal projects and studying for technical interviews. She tracks tasks like "implement binary search", "refactor auth module", and "write tests for parser" across 2 side projects. She uses a laptop at a desk and occasionally on the go.
- **Goals:** Keep a clear list of what to work on next for each project; quickly capture a task idea without breaking her focus; feel a sense of progress as tasks move to Done.
- **Pain Points:** Full project tools feel intimidating and over-engineered for personal use. She has tried browser bookmark folders and notes apps, but neither gives a sense of workflow or progress. Losing tasks on browser clear or device switch has happened before and frustrated her.
- **Tech Savviness:** Medium

---

## 3. Use Cases

> Key scenarios describing how users interact with the system.

### UC-01: Capture and Place a New Task

- **Actor:** Alex Chen
- **Preconditions:** The app is open; a project board is active.
- **Main Flow:**
  1. Alex presses `N` (keyboard shortcut) to open the new task form.
  2. He types the task title and optionally a short description.
  3. He confirms with `Enter`; the task appears in the To Do column.
  4. The board state is saved to localStorage automatically.
- **Alternate Flows:**
  - Alex clicks the "+ Add Task" button in the To Do column instead of using the shortcut.
  - Alex presses `Escape` to cancel; no task is created.
- **Postconditions:** The new task is visible in the To Do column and persisted to localStorage.

### UC-02: Move a Task Through the Pipeline via Drag and Drop

- **Actor:** Alex Chen
- **Preconditions:** At least one task exists in any column.
- **Main Flow:**
  1. Alex starts dragging a task card from the In Progress column.
  2. He drags it over the Done column; the column highlights to indicate a valid drop target.
  3. He releases the card; it appears at the top of Done.
  4. The column task counts update immediately. localStorage is updated.
- **Alternate Flows:**
  - Alex drops the card outside any column; the task snaps back to its original position.
  - Alex reorders tasks within the same column by dragging one card above another.
- **Postconditions:** The task is in the new column; board state reflects the change in localStorage.

### UC-03: Navigate and Advance Tasks Using the Keyboard

- **Actor:** Alex Chen
- **Preconditions:** The board has tasks across multiple columns.
- **Main Flow:**
  1. Alex presses `Tab` to focus the first task card on the board.
  2. He uses arrow keys to move focus between cards.
  3. He presses `→` (right arrow shortcut) to move the focused task to the next column.
  4. The task moves; focus follows it to its new position.
- **Alternate Flows:**
  - Alex presses `←` to move a task back to the previous column.
  - Alex tries to move a task already in Done one step right; the action is ignored and a brief visual indicator communicates the boundary.
- **Postconditions:** The task is in the new column; all changes are persisted.

### UC-04: Switch Between Project Boards

- **Actor:** Maya Patel
- **Preconditions:** At least two project boards have been created.
- **Main Flow:**
  1. Maya opens the board selector from the top navigation.
  2. She selects "Interview Prep" from her list of boards.
  3. The board updates to show the columns and tasks for that project.
  4. Her previously active board is preserved exactly as she left it.
- **Alternate Flows:**
  - Maya creates a new board by selecting "+ New Board", entering a name, and confirming. An empty board with three columns appears.
  - Maya renames a board by double-clicking its name in the selector.
- **Postconditions:** The selected board is displayed; all other board states remain intact in localStorage.

### UC-05: Edit and Delete a Task

- **Actor:** Maya Patel
- **Preconditions:** At least one task exists on the active board.
- **Main Flow:**
  1. Maya clicks a task card to open its detail view.
  2. She edits the title and description inline.
  3. She closes the detail view; changes are saved automatically.
- **Alternate Flows:**
  - Maya clicks the delete icon on the task card; a confirmation prompt appears ("Delete this task?").
  - She confirms deletion; the task is removed from the board and from localStorage.
  - She cancels; the task is unchanged.
- **Postconditions:** The task reflects the updated content, or is removed if deleted.

---

## 4. Functional Requirements

> What the system must do.

### 4.1 Task Management

| ID | Requirement | Priority | Notes |
|----|-------------|----------|-------|
| FR-01 | The system shall allow the user to create a task with a required title (max 120 characters) and an optional description (max 500 characters). | Must Have | Title is the only required field. |
| FR-02 | The system shall allow the user to edit a task's title and description by clicking the task card. | Must Have | Changes save on blur or explicit confirm. |
| FR-03 | The system shall allow the user to delete a task after confirming a prompt. | Must Have | Prompt prevents accidental deletion. |
| FR-04 | The system shall allow the user to assign a priority level (High, Medium, Low) to each task. | Should Have | Displayed as a color-coded label on the card. |
| FR-05 | The system shall allow the user to move a task to any column via the task detail view (in addition to drag and drop). | Should Have | Accessibility fallback for drag and drop. |

### 4.2 Board & Column Management

| ID | Requirement | Priority | Notes |
|----|-------------|----------|-------|
| FR-06 | The system shall display tasks in three fixed columns: To Do, In Progress, and Done. | Must Have | Column names are not user-editable in v1. |
| FR-07 | The system shall display the current task count in each column header, updating in real time as tasks move. | Must Have | e.g., "In Progress (3)". |
| FR-08 | The system shall allow the user to create up to 5 named project boards. | Must Have | Board name max 60 characters. |
| FR-09 | The system shall allow the user to switch between boards from a persistent top-level navigation element. | Must Have | Active board name is always visible. |
| FR-10 | The system shall allow the user to rename a board. | Should Have | Inline rename on double-click. |
| FR-11 | The system shall allow the user to delete a board and all its tasks after confirming a prompt. | Should Have | Confirmation must state the board name. |

### 4.3 Drag and Drop

| ID | Requirement | Priority | Notes |
|----|-------------|----------|-------|
| FR-12 | The system shall allow the user to drag a task card and drop it onto any column to move it. | Must Have | Drop target column highlights on hover. |
| FR-13 | The system shall allow the user to reorder task cards within a column via drag and drop. | Must Have | Order persists in localStorage. |
| FR-14 | The system shall snap a task card back to its original position if dropped outside a valid target. | Must Have | No orphaned tasks. |

### 4.4 Keyboard Shortcuts

| ID | Requirement | Priority | Notes |
|----|-------------|----------|-------|
| FR-15 | The system shall open the new task form when the user presses `N` while no input is focused. | Should Have | |
| FR-16 | The system shall move the focused task to the next column when the user presses `→`, and to the previous column with `←`. | Should Have | Ignored at column boundaries. |
| FR-17 | The system shall display a keyboard shortcut reference overlay when the user presses `?`. | Nice to Have | Lists all available shortcuts. |

### 4.5 Persistence

| ID | Requirement | Priority | Notes |
|----|-------------|----------|-------|
| FR-18 | The system shall synchronously write the full board state to localStorage after every user action that modifies data. | Must Have | Prevents data loss on tab close. |
| FR-19 | The system shall restore the complete board state (all boards, columns, tasks, and order) from localStorage on page load. | Must Have | App must be fully functional offline. |
| FR-20 | The system shall handle a missing or corrupted localStorage entry gracefully by initializing an empty default board without throwing an error. | Must Have | Logs a warning to the console. |

**Priority Legend:**
- **Must Have** — Required for launch. Blocking if missing.
- **Should Have** — High value; include if feasible.
- **Nice to Have** — Low priority; defer if needed.

---

## 5. Non-Functional Requirements

> Constraints and quality attributes the system must satisfy.

### 5.1 Performance

| ID | Requirement |
|----|-------------|
| NFR-01 | The application must render the initial board view in under 1 second on a modern laptop (2GHz+, 8GB RAM) with an empty cache. |
| NFR-02 | All UI interactions (drag start, card drop, task create) must produce a visible response within 100ms. |
| NFR-03 | The localStorage read/write cycle must complete in under 50ms for a board with up to 200 tasks across 5 boards. |

### 5.2 Security

| ID | Requirement |
|----|-------------|
| NFR-04 | The application must make zero outbound network requests for user data — all task and board data stays in the browser's localStorage. |
| NFR-05 | The application must sanitize all user-supplied text before rendering to the DOM to prevent XSS via stored task titles or descriptions. |

### 5.3 Reliability & Availability

| ID | Requirement |
|----|-------------|
| NFR-06 | The application must function fully offline — all features must operate without a network connection after the initial page load. |
| NFR-07 | No user-initiated action (task create, move, delete, board switch) must result in data loss. localStorage writes must complete before the UI acknowledges the action. |

### 5.4 Accessibility

| ID | Requirement |
|----|-------------|
| NFR-08 | All interactive elements (task cards, column headers, board selector, buttons) must be reachable and operable via keyboard alone, conforming to WCAG 2.1 AA. |
| NFR-09 | Drag and drop interactions must have a keyboard-accessible equivalent for every operation (move task to column, reorder task). |
| NFR-10 | Color is never the sole indicator of information — priority labels must include a text label in addition to a color badge. |

---

## 6. Success Metrics

> How we measure whether this product or feature is successful.

| Metric | Description | Target | Measurement Method |
|--------|-------------|--------|--------------------|
| Time-to-first-task | Time elapsed from opening the app cold to having a task visible in To Do, for a first-time user | ≤ 60 seconds | Manual timed user test with 3 participants; recorded with stopwatch; repeated at v1 launch |
| localStorage reliability | Board state is fully and correctly restored after browser refresh across varied board sizes | 0 data loss events in 100 consecutive refresh cycles with boards of 5, 50, and 200 tasks | Automated Vitest integration test suite run in CI on every PR |
| Keyboard task completion | A user can create a task, move it to In Progress, then to Done, using only the keyboard | 100% of test runs completed without mouse interaction | Manual QA checklist executed by a tester who has not read the shortcut docs |
| Core Web Vitals — LCP | Largest Contentful Paint for the board view | ≤ 1.0s on a simulated mid-tier device (4x CPU throttle in DevTools) | Lighthouse CI report generated on every production build |

**Review Cadence:** After launch, metrics are reviewed after the first 2 weeks of daily use, then monthly.

---

## 7. Scope

### 7.1 In Scope

- Three-column Kanban board (To Do, In Progress, Done) with real-time task counts
- Task CRUD: create with title + description, inline edit, delete with confirmation, priority label (High/Medium/Low)
- Drag and drop: move tasks between columns and reorder within a column
- Keyboard shortcuts: new task (`N`), move task (`←` / `→`), shortcut reference (`?`)
- Up to 5 named project boards with create, rename, delete, and switch operations
- Full localStorage persistence: all board and task state saved synchronously on every change
- Graceful recovery from missing or corrupted localStorage data
- Accessible UI: all actions keyboard-reachable, WCAG 2.1 AA compliant

### 7.2 Out of Scope

- User authentication, accounts, or any form of login — the app is single-user by design
- Cloud sync or cross-device data sharing — localStorage is intentionally local-only
- Team collaboration features (shared boards, comments, assignments, @mentions)
- Due dates, reminders, calendar view, or notification system (deferred to a future release)
- Custom columns beyond the fixed three — column configurability is out of scope for v1
- File or image attachments on task cards
- Mobile native app — the web app is desktop browser-first; mobile-responsive layout is a future consideration
- Export to external formats (CSV, JSON, Jira import)

### 7.3 Assumptions & Dependencies

**Assumptions:**
- The target user always uses a modern evergreen browser (Chrome 120+, Firefox 121+, Edge 120+). No IE11 or legacy browser support is required.
- localStorage is available and not blocked by the browser (e.g., no private browsing mode restrictions) — if it is unavailable, the app shows a clear warning rather than silently failing. **User should verify** whether this warning UX is sufficient or if an in-memory fallback is needed.
- A single board with up to 200 tasks is the upper practical limit. No pagination or virtualization is required for v1. **User should verify** this assumption against expected usage.
- The user does not need to share board data between devices. If cross-device access is needed in the future, a backend will be introduced in a separate project.
- "Multiple projects" means 2–5 boards. The 5-board cap covers the stated use case without requiring a board management screen beyond a simple list.

**Dependencies:**
- React 18 and Vite are already chosen — no dependency decisions needed at this layer.
- A drag-and-drop library (e.g., `@dnd-kit/core`) or native HTML5 Drag and Drop API must be selected during Epic breakdown. **User should verify** which approach aligns with the minimal-dependencies constraint in `agents.md`.

---

## Appendix

### Glossary

| Term | Definition |
|------|------------|
| Board | A named Kanban workspace containing three columns and their tasks, corresponding to one project. |
| Column | One of three fixed task containers: To Do, In Progress, or Done. |
| Task | The atomic unit of work: a card with a title, optional description, and optional priority label. |
| localStorage | A browser-native key-value store that persists data across page reloads within the same origin. |
| INVEST | A quality framework for user stories: Independent, Negotiable, Valuable, Estimable, Small, Testable. |

### Related Documents

- `specs/templates/prd-template.md` — source template
- `specs/templates/epic-template.md` — for epic decomposition
- `specs/templates/story-template.md` — for user story authoring
- `agents.md` — project conventions and tech stack constraints

### Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2026-05-18 | Berkay | Initial draft generated from project brief |
