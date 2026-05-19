# AGENTS.md — Project Conventions

This file defines conventions for AI assistants working on this project.
Follow these rules without being asked.

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | React 18 |
| Build tool | Vite |
| Language | TypeScript (strict mode) |
| Persistence | `localStorage` only — no backend, no API calls |
| Styling | TBD — not yet decided |
| Testing | Vitest + React Testing Library |

**Key constraints:**
- No server-side code. All state lives in `localStorage`.
- No external data fetching. If a feature requires async behavior, mock it client-side.
- Prefer native browser APIs over third-party libraries.

---

## Project Structure

```
/
├── AGENTS.md                  # This file
├── src/
│   ├── components/            # Reusable UI components
│   ├── pages/                 # Top-level route components
│   ├── hooks/                 # Custom React hooks
│   ├── store/                 # localStorage read/write logic
│   ├── types/                 # Shared TypeScript types and interfaces
│   └── utils/                 # Pure helper functions
├── specs/
│   ├── templates/             # Blank templates (do not modify)
│   │   ├── prd-template.md
│   │   ├── epic-template.md
│   │   ├── story-template.md
│   │   └── adr-template.md
│   ├── prds/                  # Product Requirements Documents
│   ├── epics/                 # Epic breakdowns
│   ├── stories/               # Individual user stories
│   └── adrs/                  # Architecture Decision Records
└── .github/
    └── prompts/               # GitHub Copilot prompt library
        ├── generate-prd.prompt.md        # /generate-prd
        ├── decompose-epics.prompt.md     # /decompose-epics
        └── decompose-stories.prompt.md   # /decompose-stories
```

---

## Specification Naming Conventions

All spec files use lowercase kebab-case. IDs are zero-padded to two digits.

| Type | Pattern | Example |
|---|---|---|
| PRD | `prd-{short-title}.md` | `prd-task-board.md` |
| Epic | `epic-{NN}-{short-title}.md` | `epic-03-drag-and-drop.md` |
| Story | `story-{epicNN}.{storyNN}-{short-title}.md` | `story-01.03-edit-task-inline.md` |
| ADR | `adr-{NN}-{short-title}.md` | `adr-01-drag-and-drop-library.md` |

**Rules:**
- PRDs have no number prefix — use a descriptive slug only. One PRD per feature area.
- Epic `{NN}` is a globally sequential two-digit number across all epics. Never reuse.
- Story IDs use a compound format: `{epicNN}` is the parent epic's number, `{storyNN}` is sequential within that epic (e.g., `01.03` = Epic 1, Story 3).
- ADR `{NN}` is a globally sequential two-digit number across all ADRs. Never reuse or recycle, even if an ADR is deprecated.
- `{short-title}` is 2–4 words, kebab-cased, describing the subject.
- Each spec file must reference its parent via the header fields defined in the templates.

---

## Spec Authoring Rules

- Always start from the template in `specs/templates/`. Never create a spec from scratch.
- Fill in every placeholder. Remove placeholder lines that do not apply rather than leaving them blank.
- Remove HTML comments (`<!-- -->`) before marking a spec as `Ready`.
- Status values — PRD/Epic/Story: `Draft → In Review → Approved / Ready → Done`.
- Status values — ADR: `Proposed → Accepted`; or `Deprecated` / `Superseded by ADR-NN` if replaced.
- When an ADR is recorded, update the Open Architectural Decisions table in `AGENTS.md` immediately.

---

## Source Code Conventions

- **Components:** PascalCase filenames, one component per file. (`TaskCard.tsx`)
- **Hooks:** camelCase, prefixed with `use`. (`useLocalStorage.ts`)
- **Types:** PascalCase interfaces in `src/types/`. (`Task`, `Board`, `Column`)
- **Store keys:** SCREAMING_SNAKE_CASE string constants. (`BOARD_STATE`, `USER_SETTINGS`)
- **No `any`.** Use `unknown` and narrow explicitly.
- **No default exports** for components — use named exports.

---

## localStorage Schema

Document every key used in `localStorage` here as the project grows.

| Key | Type | Description |
|---|---|---|
| `BOARD_STATE` | `Board[]` | All boards and their columns/tasks |
| `USER_SETTINGS` | `UserSettings` | Theme preference and UI config |

When adding a new key: update this table first, then implement.

---

## GitHub Copilot Prompt Library

Three prompts automate the spec pipeline. Invoke them in order for a new feature.

| Command | File | Input | Output |
|---|---|---|---|
| `/generate-prd` | `.github/prompts/generate-prd.prompt.md` | Project brief (free text) | `specs/prds/prd-{name}.md` |
| `/decompose-epics` | `.github/prompts/decompose-epics.prompt.md` | Path to a PRD file | `specs/epics/epic-{NN}-{name}.md` (3–4 files) |
| `/decompose-stories` | `.github/prompts/decompose-stories.prompt.md` | Path to an Epic file | `specs/stories/story-{epicNN}.{storyNN}-{name}.md` (5–7 files) |
| `/record-adr` | `.github/prompts/record-adr.prompt.md` | Decision description (free text) | `specs/adrs/adr-{NN}-{name}.md` + updates `AGENTS.md` |

---

## Open Architectural Decisions

Decisions that are unresolved and affect implementation. Resolve before the relevant story enters a sprint.

| Decision | Options | Affects | Status |
|---|---|---|---|
| DnD implementation approach | Native HTML5 Drag and Drop API vs. `@dnd-kit/core` | EPIC-01 card markup, EPIC-03, EPIC-04 keyboard fallback | **Unresolved** |
| Task edit interaction pattern | Inline card expansion vs. modal dialog | STORY-01.03, EPIC-04 focus trapping | **Unresolved** |
When a decision is made: record the choice and rationale here, then remove the row from this table.

ADR-01 ([CSS Approach](specs/adrs/adr-01-css-approach.md)) — accepted 2026-05-18

---

## AI Assistant Guidelines

- Read this file before generating any code or spec.
- When creating a spec, use the correct template and follow the naming convention above.
- When adding a `localStorage` key, add it to the schema table in this file.
- When an Open Architectural Decision is resolved, update the table above before writing any code that depends on it.
- Do not introduce new dependencies without noting the justification in a code comment.
- Do not create backend code, API routes, or server configuration of any kind.
