# Coding Standards: Personal Task Board

> For AI assistants: Read this file before writing, reviewing, or refactoring any code. All generated code must conform to every convention listed here. Flag deviations explicitly rather than silently applying alternatives.

---

## Naming Conventions

> **AI note:** Naming is not stylistic preference — inconsistency is treated as a bug. Apply these rules to every identifier in generated code.

- **Files**: PascalCase for components (`TaskCard.tsx`, `BoardSelector.tsx`); camelCase for hooks (`useBoard.ts`), utilities (`sanitize.ts`), and store modules (`boardStore.ts`); CSS Modules match their component (`TaskCard.module.css`)
- **Classes / Interfaces / Types**: PascalCase — `Board`, `Task`, `Column`, `UserSettings`
- **Functions / Variables**: camelCase, verb-first for functions — `createTask()`, `moveTaskToColumn()`, `taskList`, `activeBoard`
- **Boolean variables**: camelCase with `is`/`has`/`can` prefix — `isEditing`, `hasUnsavedChanges`, `canDelete`
- **Constants**: SCREAMING_SNAKE_CASE — `MAX_BOARDS`, `MAX_TITLE_LENGTH`, `BOARD_STATE`, `USER_SETTINGS`
- **React hooks**: camelCase with `use` prefix — `useBoard()`, `useLocalStorage()`, `useActiveBoard()`
- **CSS Module class names**: camelCase — `styles.taskCard`, `styles.columnHeader`, `styles.priorityBadge`
- **localStorage keys**: SCREAMING_SNAKE_CASE string constants defined in `src/store/` — `BOARD_STATE`, `USER_SETTINGS`. Never hardcode a key string inline.
- **Test files**: Mirror source name with `.test` suffix — `TaskCard.test.tsx`, `useBoard.test.ts`

---

## File Structure

```
/
├── src/
│   ├── components/        # Reusable UI components — one .tsx + one .module.css per component
│   ├── pages/             # Top-level route components (if routing is introduced)
│   ├── hooks/             # Custom React hooks — useX.ts naming
│   ├── store/             # localStorage read/write utilities — the ONLY layer that touches localStorage
│   ├── types/             # Shared TypeScript types and interfaces — Board, Task, Column, UserSettings
│   ├── utils/             # Pure helper functions — no side effects, no React imports
│   └── styles/
│       └── variables.css  # Global CSS custom properties (design tokens — colors, spacing, typography)
├── specs/                 # Product specs — PRDs, epics, stories, ADRs (never modified from src code)
└── AGENTS.md              # Project conventions — authoritative source; this file summarizes it
```

**Rules:**
- One component per file — no co-locating two components in one `.tsx`
- Every component has a sibling `.module.css` — even if it starts minimal
- `src/store/` is the only place that reads or writes `localStorage` — components call store utilities, never access `localStorage` directly
- `src/utils/` contains pure functions only — no React imports, no side effects
- `src/types/` contains type definitions only — no runtime logic
- Styling: CSS Modules only (ADR-01). No Tailwind, no styled-components, no inline `style` for layout or theming. Inline `style` is allowed only for dynamic values that cannot be expressed as a class (e.g., a computed pixel offset during drag)
- Drag state styling uses CSS class toggles, not inline style mutations — avoids layout recalculation on every drag frame

---

## Code Organization

- **Maximum function length**: 30 lines — extract into a named helper if longer
- **One class per file**: Yes — enforced strictly; no co-locating components or class definitions
- **DRY principle**: Extract shared logic when duplicated 3 or more times; prefer a named utility in `src/utils/` over copy-paste; do not abstract prematurely for fewer than 3 uses
- **No `any`**: Use `unknown` and narrow explicitly with type guards — `tsconfig.json` has `"strict": true`, do not suggest disabling any strict checks
- **No default exports for components**: Use named exports — `export function TaskCard(...)`
- **No magic numbers or strings**: Use named constants — `MAX_BOARDS = 5`, `MAX_TITLE_LENGTH = 120`, `MAX_DESCRIPTION_LENGTH = 500`, `MAX_BOARD_NAME_LENGTH = 60`
- **Prefer interfaces for object shapes**, type aliases for unions and primitives
- **Avoid type assertions (`as`)**: Use type guards instead
- **Import order**: (1) React + React ecosystem, (2) external packages, (3) internal absolute imports (`src/…`), (4) relative imports, (5) CSS Module import — always last

---

## Comments

> **AI note:** Do not generate comments that explain what code does. Only generate a comment when the *why* is non-obvious.

- **Docstrings required for**: Store utility functions with non-obvious contracts (e.g., functions that return `null` instead of throwing, functions with silent fallback behavior). Not required for components or simple helpers.
- **Inline comments**: Only for hidden constraints, browser-specific workarounds, or non-obvious invariants. Do not describe what the code does.
- **TODOs format**: `// TODO(@username): <description> — <story-id>`
- **FIXMEs format**: `// FIXME(@username): <description> — <story-id>`
- **No commented-out code**: Delete unused code; rely on git history

---

## Testing Requirements

- **Test types**: Unit (pure functions, custom hooks, store utilities), Integration (component + store together — full CRUD flows), Accessibility (axe DevTools automated scan + manual keyboard-only walkthrough)
- **Coverage targets**: No numeric percentage target is defined — all store utilities and custom hooks must have unit tests; all task and board CRUD flows must have integration tests; every component that renders user-supplied text must have an XSS test
- **Test file naming**: Mirror the source file name with a `.test` suffix — `TaskCard.test.tsx` for `TaskCard.tsx`, `useBoard.test.ts` for `useBoard.ts`
- **Test organization**: Co-located with source files (not a separate `tests/` folder); one `describe` block per component or module; nested `describe` blocks per scenario group; test names follow the pattern `'should [expected behavior] when [condition]'`; `localStorage` cleared in `beforeEach` for all store tests; no test depends on execution order

---

## Error Handling

- **Error response format**: No HTTP error responses (no backend). Client-side validation errors are surfaced inline on the form field. State recovery errors (corrupted localStorage) show a visible warning banner — never an uncaught exception or blank screen.
- **Logging requirements**: `console.warn` for recoverable state issues (corrupted JSON, missing localStorage key); `console.error` for unexpected runtime failures. Never log user-supplied content. Log the key name and recovery action taken (e.g., `'BOARD_STATE corrupted — initializing default board'`).
- **Exception types**: No custom exception classes — this is a frontend-only app. Error paths are handled via return values (`null` / typed union) and try/catch at the store boundary. Examples:
  - `localStorage` unavailable → catch + in-memory fallback + warning banner
  - `JSON.parse` failure → catch + default board init + `console.warn`
  - Column boundary exceeded (moving task past Done or before To Do) → silent no-op + brief visual indicator
  - Input validation failure → inline form error, no store write

---

## Quality Criteria

- **Definition of "done"**:
  - [ ] Feature matches acceptance criteria in the story spec
  - [ ] Unit and integration tests written and passing
  - [ ] XSS test passes for any new user-input surface
  - [ ] `tsc --noEmit` passes (zero TypeScript errors)
  - [ ] Linter passes (zero errors)
  - [ ] CSS Modules used — no inline `style` for layout or theming
  - [ ] New `localStorage` key added to the schema table in `AGENTS.md` (if applicable)
  - [ ] Open Architectural Decision in `AGENTS.md` resolved if the story depended on one

- **Code review checklist**:
  - [ ] Naming follows conventions (PascalCase components, camelCase functions/vars, SCREAMING_SNAKE_CASE constants/keys)
  - [ ] No `any`, no default exports from components, no magic literals
  - [ ] `localStorage` accessed only through `src/store/` — never directly from a component
  - [ ] No `dangerouslySetInnerHTML` with user content
  - [ ] No inline `style` for layout or theming (CSS Modules only)
  - [ ] No new npm dependency without explicit justification
  - [ ] Import order follows the defined sequence

- **Performance expectations**:
  - Initial board render (LCP): ≤ 1.0s on 4x CPU throttle — Lighthouse CI on production build
  - UI interaction response (task create, move, delete): ≤ 100ms — manual QA stopwatch
  - localStorage R/W cycle: ≤ 50ms for 200 tasks across 5 boards — `performance.now()` assertion in Vitest
