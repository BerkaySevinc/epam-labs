# Architecture Overview

> For AI assistants: Read this file when the request involves system design, component boundaries, technology choices, infrastructure, or deployment. Use the rationale sections to understand *why* decisions were made before suggesting changes.

---

## 1. System Architecture

### Pattern: Single-Page Application (SPA) — Frontend Only

This is a fully client-side application with no backend, no server, and no network communication after the initial page load. All state is stored in the browser's `localStorage`.

**Rationale:** The core constraint is zero setup cost for the user. Introducing a backend would require auth, deployment infrastructure, and a network dependency — all of which contradict the project's goal of opening instantly and working offline.

### Key Components

| Component | Responsibility |
|---|---|
| `Board` | Top-level layout; renders the active board's three columns; owns the active board selection state |
| `Column` | Renders a single column (To Do / In Progress / Done) with its task list and real-time task count in the header |
| `TaskCard` | Displays a single task's title, description preview, and priority label; entry point for edit and delete flows |
| `BoardSelector` | Persistent top-navigation element; lists all boards, handles create / rename / delete / switch |
| `src/store/` | All `localStorage` read/write logic; the single source of truth for persisted data; called after every state mutation |
| `src/hooks/` | Custom React hooks that connect component state to the store layer (e.g., `useLocalStorage`, `useBoard`) |
| `src/types/` | Shared TypeScript interfaces — `Task`, `Column`, `Board`, `UserSettings`; the data contract all components agree on |

> **AI note:** `src/store/` is the only layer that touches `localStorage`. Components never read from or write to `localStorage` directly — they call store utilities. Do not suggest patterns that bypass this boundary.

### Communication Pattern

All communication is in-process (no network). Data flows through React component state and custom hooks:

```
User action (click / keypress / drag)
        ↓
React component event handler
        ↓
Store utility (src/store/) — writes to localStorage synchronously
        ↓
React state update → re-render
```

There are no API calls, message queues, or web sockets. `localStorage` is the only persistence medium.

### Data Flow

```
Page Load
    └─► src/store/ reads BOARD_STATE from localStorage
             └─► Deserializes JSON → Board[] type
                      └─► Board component renders active board
                               └─► Column components render tasks

User mutates data (create / edit / delete / move task)
    └─► Store utility serializes updated Board[] → localStorage (synchronous)
             └─► React state updated → UI re-renders
```

**Corruption path:** If `localStorage` entry is missing or invalid JSON, the store initializes a default empty board and logs a `console.warn`. The app never throws an uncaught error on load.

---

## 2. Tech Stack

> **AI note:** Always use the versions and choices listed here. Do not suggest upgrades, alternative libraries, or backend patterns. Flag any generated code that introduces a dependency not listed below.

### Backend

- **N/A** — This project has no backend, no server, and no API layer by design. All logic runs in the browser. Do not suggest server-side code, API routes, or edge functions.

### Frontend

- **Framework:** React 18
- **Language:** TypeScript — strict mode (`"strict": true`). No `any`. Use `unknown` and narrow explicitly.
- **Build Tool:** Vite
- **State Management:** React component state + custom hooks (`src/hooks/`) — no Redux or external state library
- **Styling:** CSS Modules (ADR-01) — one `.module.css` per component, zero additional dependencies
- **Design Tokens:** CSS custom properties in `src/styles/variables.css` — imported globally

### Database

- **Type:** Browser `localStorage` (key-value, synchronous, origin-scoped)
- **ORM / Query Builder:** N/A — raw JSON serialization/deserialization via `src/store/` utilities
- **Keys:** `BOARD_STATE` (`Board[]`), `USER_SETTINGS` (`UserSettings`) — full schema in AGENTS.md
- **Schema stability:** Considered stable after EPIC-02 ships — no migration support in v1

### Infrastructure

- **Cloud Provider:** N/A — static file hosting (output is `dist/` from `vite build`); compatible with Netlify, GitHub Pages, S3, or any CDN
- **Containers:** None required — no server process to containerize
- **CI/CD:** Not yet configured — TBD before first production deployment
- **Runtime environment:** Modern evergreen browsers — Chrome 120+, Firefox 121+, Edge 120+. No IE11.

### Testing

- **Unit & Integration:** Vitest + React Testing Library — components, hooks, store utilities
- **Accessibility:** axe DevTools (automated scan) + manual keyboard-only walkthrough — WCAG 2.1 AA
- **Performance:** Lighthouse CI — LCP ≤ 1.0s on 4x CPU throttle, run against production build

---

## 3. Deployment

### Environments

- **dev (local):** `vite dev` — hot module replacement, runs on localhost. No deployment step.
- **staging:** Not defined for v1 — this is a solo-developer project with no QA team.
- **production:** Static bundle deployed manually to a static host (Netlify / GitHub Pages / S3). No server required.

### CI/CD Pipeline

> CI/CD is not yet configured. The intended pipeline when set up:

1. Code pushed to GitHub triggers workflow
2. TypeScript type-check (`tsc --noEmit`) and linter run
3. Vitest test suite runs (unit + integration)
4. `vite build` produces the `dist/` static bundle
5. Lighthouse CI runs against the production build — fails if LCP > 1.0s
6. Static bundle deployed to hosting provider

### Strategy

- **Static deployment:** No rolling, blue-green, or canary strategy required — the app is a static file bundle with no server state.
- **Rollback:** Re-deploy the previous `dist/` bundle. No database migrations or server coordination needed — localStorage data lives in the user's browser and is unaffected by a rollback.

### Key Constraints

> **AI note:** These are hard constraints that apply to every piece of generated code.

- **No backend.** Do not suggest API routes, server functions, edge functions, or any server-side code.
- **No external network requests.** All features must work with the network tab showing zero XHR/Fetch calls for user data.
- **No new dependencies without justification.** Every `npm install` must be explicitly approved. Prefer native browser APIs.
- **localStorage writes are synchronous and happen before UI acknowledges the action.** Do not suggest debouncing writes unless the open question in EPIC-02 is resolved.
- **All user-supplied text must be sanitized before DOM rendering.** No raw `innerHTML` with user content — prevent XSS (NFR-05).

### Open Architectural Decisions

These are unresolved and block the listed epics. Do not generate code that depends on them until resolved.

| Decision | Options | Blocks |
|---|---|---|
| DnD implementation | Native HTML5 API vs. `@dnd-kit/core` | EPIC-03, EPIC-04 keyboard fallback |
| Task edit interaction | Inline card expansion vs. modal dialog | STORY-01.03, EPIC-04 focus trapping |
| localStorage write debouncing | Always synchronous (FR-18) vs. debounced during DnD | EPIC-02 / EPIC-03 |
| 5-board cap UX | Disabled button vs. inline error vs. toast | STORY-02.04 |
