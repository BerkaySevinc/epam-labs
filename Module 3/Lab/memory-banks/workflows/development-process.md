# Development Workflow: Personal Task Board

> For AI assistants: Read this file when the request involves creating a branch, writing a PR description, setting up tests, or deploying the app. Follow the process steps and checklists exactly.

---

## Development Process

### From Idea to Production

1. **Spec the work** — New functionality starts as a PRD (use `/generate-prd` prompt). Never write code against an unspecified feature.
2. **Decompose into epics** — Run `/decompose-epics` against the PRD to produce `specs/epics/epic-NN-*.md` files. Each epic maps to a cohesive delivery slice.
3. **Decompose into stories** — Run `/decompose-stories` against each epic to produce `specs/stories/story-NN.NN-*.md` files. Stories are the unit of work picked up in development.
4. **Resolve open architectural decisions** — Check the Open Architectural Decisions table in `AGENTS.md`. Any unresolved decision that blocks the story must be recorded as an ADR (`/record-adr`) before implementation begins.
5. **Create a feature branch** — Branch from `main` following the naming convention below. One branch per story.
6. **Implement with tests** — Write the feature code and its corresponding tests together. Store utilities and hooks get unit tests first; component integration tests follow.
7. **Verify locally** — Run the full local check suite before pushing (see Pre-PR checklist).
8. **Open a pull request** — PR targets `main`. Fill in the PR description template. Self-review before requesting a review.
9. **Pass CI checks** — All automated checks must go green before merging.
10. **Merge and deploy** — Squash-merge to `main`. Trigger a production build and deploy the static bundle.

---

## Branching Strategy

- **Pattern**: GitHub Flow — `main` is always deployable; all work happens on short-lived feature branches that merge directly to `main` via PR. Git Flow is overkill for a solo project with no staging environment.
- **Branch naming**:
  - Features and stories: `feature/story-NN.NN-short-description` (e.g., `feature/story-01.02-create-task`)
  - Bug fixes: `fix/short-description` (e.g., `fix/localstorage-parse-crash`)
  - Hotfixes on production: `hotfix/short-description`
  - ADR or spec-only work: `docs/short-description`
- **Main branches**: `main` only — single protected branch, always reflects the latest production-ready state
- **Protection rules**:
  - `main` requires a passing CI run before merge (once CI is configured)
  - No direct pushes to `main` — all changes arrive via PR
  - Feature branches are deleted after merge

---

## Pull Request Process

### Before Creating PR

- [ ] `tsc --noEmit` passes — zero TypeScript errors
- [ ] Linter passes — zero errors
- [ ] All Vitest tests pass locally (`vitest run`)
- [ ] New tests written for the story's acceptance criteria
- [ ] XSS test written if any new component renders user-supplied text
- [ ] Self-review completed — read your own diff as if you were the reviewer
- [ ] New `localStorage` key added to schema table in `AGENTS.md` (if applicable)
- [ ] Open Architectural Decision resolved in `AGENTS.md` (if the story depended on one)

### PR Requirements

- **Reviewers**: Solo project — self-review required; peer review optional but encouraged for complex stories
- **Checks**: TypeScript type-check, linter, Vitest suite, Lighthouse CI (once CI is configured — all must pass before merge)
- **Description**: Must include — (1) which story this closes (`Closes STORY-NN.NN`), (2) what changed and why (not just what), (3) how to test it manually, (4) screenshots for UI changes

### Code Review Checklist

- [ ] Naming follows conventions — PascalCase components, camelCase functions/vars, SCREAMING_SNAKE_CASE constants and localStorage keys
- [ ] `localStorage` accessed only through `src/store/` — never directly from a component
- [ ] No `any`, no default exports from components, no magic literals
- [ ] No `dangerouslySetInnerHTML` with user-supplied content
- [ ] No inline `style` for layout or theming — CSS Modules only
- [ ] Tests cover the happy path and at least one failure or edge case
- [ ] No new npm dependency introduced without justification in a code comment or ADR
- [ ] No backend code, API routes, or network requests for user data
- [ ] UI interactions produce a visible response within 100ms (no blocking synchronous operations on the main thread)
- [ ] Import order follows the defined sequence (React → external → internal → relative → CSS Module)

---

## Testing Strategy

### Test Types

- **Unit Tests**: All `src/store/` utilities, all `src/hooks/` custom hooks, and all `src/utils/` pure functions. These are tested in isolation with localStorage mocked or cleared in `beforeEach`.
- **Integration Tests**: Full task and board CRUD flows — component renders + store reads/writes together. Covers: create task, edit task, delete task, move task between columns, create board, switch board, delete board, localStorage corruption recovery.
- **Accessibility Tests**: axe DevTools automated scan for WCAG 2.1 AA violations. Run against each major component after EPIC-04. Supplemented by a manual keyboard-only walkthrough (Tab navigation, `→`/`←` shortcuts, `N` shortcut, `?` overlay).
- **Performance Tests**: Lighthouse CI run against the production build on every PR — verifies LCP ≤ 1.0s at 4x CPU throttle.
- **XSS Tests**: Required for every component that renders user-supplied text. Inject `<script>alert(1)</script>` into title and description fields and assert no script execution.

### Coverage Requirements

- **Minimum**: No numeric percentage enforced — every `src/store/` utility and `src/hooks/` hook must have unit tests; no exceptions.
- **Critical code — 100% branch coverage required**: localStorage read/write utilities (`BOARD_STATE` serialize/deserialize), corruption recovery path, column-boundary guard (preventing task movement past Done or before To Do).
- **Components**: Integration tests for all CRUD flows; unit tests not required for presentational-only components with no logic.

### When to Write Tests

- Tests are written **alongside implementation**, not after. For store utilities and hooks, write the test first (TDD). For component integration tests, write them as the component is built.
- A story is not considered implemented until its tests exist and pass — tests are part of the implementation, not a follow-up step.

---

## Deployment Process

### Manual Steps

1. Ensure you are on `main` and it is up to date
2. Run `npm run build` — produces the `dist/` static bundle
3. Run `npx lighthouse dist/index.html` (or equivalent) — verify LCP ≤ 1.0s before deploying
4. Upload the `dist/` folder contents to the static host (Netlify drag-and-drop, `gh-pages` CLI, S3 sync, etc.)
5. Open the deployed URL in a browser — verify the board loads and localStorage persists across a page refresh

### Automated Steps (once CI is configured)

- Push to `main` triggers the workflow
- TypeScript check → linter → Vitest suite → `vite build` → Lighthouse CI
- On green: static bundle deployed automatically to the hosting provider
- Slack/email notification on success or failure

### Verification

- Open the production URL in Chrome, Firefox, and Edge
- Create a task, refresh the page — verify it persists
- Open DevTools → Network tab → confirm zero XHR/Fetch requests for user data
- Open DevTools → Application → localStorage — confirm `BOARD_STATE` is present and valid JSON
- Run a Lighthouse audit on the live URL — confirm LCP ≤ 1.0s

### Rollback Procedure

1. Identify the last known-good build (previous `dist/` bundle or previous deployment in the hosting provider's history)
2. Re-deploy the previous static bundle — Netlify: "Publish deploy" on a previous deploy; GitHub Pages: revert the `gh-pages` branch commit; S3: restore the previous object version
3. Verify the rollback by repeating the Verification steps above
4. No database migration or server-side rollback needed — user data lives in the browser's localStorage and is unaffected by a static bundle rollback
5. Open a `fix/` branch to address the regression; do not push directly to `main`
