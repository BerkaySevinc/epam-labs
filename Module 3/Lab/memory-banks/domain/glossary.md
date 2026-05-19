# Domain Glossary: Personal Task Board

> For AI assistants: Read this file before interpreting requirements, naming domain objects, or generating user-facing copy. Use exact terms defined here — do not substitute synonyms.

---

## Board

**Definition:** A named Kanban workspace scoped to a single project, containing exactly three fixed columns and all tasks within them.

**Context:** The top-level organizational unit. Users can have up to 5 boards simultaneously. Switching boards preserves the previous board's state exactly. All data for a board is stored under the `BOARD_STATE` key in localStorage.

**Example:** "Interview Prep" and "Client Project – Acme" are two separate Boards. Say "switch to the other Board", not "switch to the other workspace."

---

## Column

**Definition:** One of three fixed, ordered task containers within a Board: **To Do**, **In Progress**, and **Done**. Column names and order are not user-configurable in v1.

**Context:** Columns represent the stages of a task's lifecycle. Their left-to-right order is always To Do → In Progress → Done. Each column header shows the column name and a real-time task count (e.g., "In Progress (3)").

**Example:** Dragging a card from "To Do" and dropping it on "In Progress" moves the task to that Column.

---

## Task

**Definition:** The atomic unit of work — a card with a required title (max 120 characters), an optional description (max 500 characters), and an optional priority label. A Task always belongs to exactly one Column on one Board.

**Context:** Every user action in the product (create, edit, move, delete) operates on a Task. The Task's position within its Column is preserved across page reloads. Moving a Task changes its Column, not its Board.

**Example:** "Fix login redirect bug" is a Task. It has priority High, lives in the In Progress column, and will be moved to Done once resolved.

---

## Priority

**Definition:** An optional label on a Task indicating relative urgency. Three levels: **High**, **Medium**, **Low**.

**Context:** Displayed as a color-coded badge on the task card. Color alone is never sufficient — the text label must always accompany the color badge to meet accessibility requirements (WCAG 2.1 AA, NFR-10).

**Example:** A task card shows a red badge alongside the text "High" — not just a red dot.

---

## Pipeline

**Definition:** The ordered sequence of Columns a Task moves through: To Do → In Progress → Done.

**Context:** Used when describing task progression. Tasks move left-to-right through the pipeline during normal work, and can also move right-to-left (e.g., back to To Do if blocked). Tasks cannot skip a stage — advancing from To Do goes to In Progress, not directly to Done.

**Example:** "Alex moves tasks through the pipeline without touching the mouse" — he uses `→` to advance the focused task one Column at a time.

---

## Board State

**Definition:** The complete serialized snapshot of all Boards, Columns, Tasks, task order, and priority labels — stored as a JSON array under the `BOARD_STATE` key in localStorage.

**Context:** The single source of truth for all user data. It is read on every page load and written synchronously after every data-modifying action. Schema is considered stable after EPIC-02 ships — no migration support is planned for v1.

**Example:** After a user creates a task and refreshes the page, the task reappears because it was persisted to Board State before the UI acknowledged the creation.

---

## Key Business Rules

### Maximum 5 Boards
**Rule:** A user cannot create more than 5 Boards. The creation action must be blocked at the limit with clear feedback.
**Rationale:** The product targets solo developers managing 2–5 concurrent projects. Beyond 5, the navigation model breaks down (PRD Goal 4).
**Example:** When 5 boards exist, the "+ New Board" button is disabled or shows an inline error.

---

### Tasks Cannot Skip Column Stages
**Rule:** A Task advances exactly one Column at a time. It cannot move from To Do directly to Done.
**Rationale:** Ensures every task passes through In Progress — the user must explicitly acknowledge it as active work before marking it complete. Enforced by the `→` keyboard shortcut behavior (FR-16).
**Example:** Pressing `→` on a To Do task moves it to In Progress. Pressing `→` again moves it to Done.

---

### Persistence Before UI Acknowledgement
**Rule:** The localStorage write must complete before the UI reflects any data-modifying action (create, edit, delete, move).
**Rationale:** Prevents data loss if the tab is closed immediately after an action (PRD Goal 3, NFR-07).
**Example:** When a task is dropped into a new Column, the column UI updates and `BOARD_STATE` is written atomically — not in a `setTimeout`.

---

### Delete Requires Named Confirmation
**Rule:** Deleting a Board must show a prompt that explicitly states the board's name. Deleting a Task must show a confirmation prompt before removal.
**Rationale:** Board deletion is irreversible and destroys all tasks within it. Named confirmation ensures the user cannot delete the wrong board accidentally (FR-11).
**Example:** Deleting "Interview Prep" shows: *"Delete board 'Interview Prep' and all its tasks? This cannot be undone."*

---

### Priority Must Display Both Color and Text
**Rule:** Every Priority label must show both a color indicator and a visible text label. Color alone is not sufficient.
**Rationale:** WCAG 2.1 AA accessibility requirement — color-blind users must be able to identify priority without relying on hue (NFR-10).
**Example:** High priority → red badge + "High" text. Not just a red dot.
