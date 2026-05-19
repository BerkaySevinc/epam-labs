# ADR-01: CSS Approach

**ADR ID:** ADR-01
**Author:** Berkay
**Status:** Accepted
**Date:** 2026-05-18
**Last Updated:** 2026-05-18

---

## 1. Context & Problem Statement

The project is a React 18 + Vite + TypeScript kanban board application with no backend. All styling decisions affect every component in the codebase. The project has an explicit constraint to prefer native browser APIs over third-party libraries and to avoid unnecessary external dependencies.

Three approaches were under consideration: Tailwind CSS (utility-first framework), CSS Modules (locally scoped stylesheets compiled by Vite), and plain CSS (global stylesheets). A decision was needed before any component work began, because mixing approaches mid-project creates inconsistency that is expensive to untangle.

Without a resolved styling strategy, different contributors may apply different approaches, leading to specificity conflicts, duplicated styles, and an incoherent visual system across components.

---

## 2. Decision Drivers

- **Minimal external dependencies:** The project constraint states no unnecessary libraries; every dependency must be justified.
- **Style encapsulation:** Component styles must not leak across component boundaries; global class name collisions must be impossible at build time.
- **Zero runtime overhead:** Styles must be resolved at build time with no JavaScript execution cost in the browser.
- **Vite-native support:** The solution must work out of the box with Vite, requiring no additional loaders or plugins.
- **TypeScript compatibility:** The approach must integrate cleanly with strict TypeScript — type-checked class name references are preferred over string literals.
- **Developer ergonomics:** The approach must be learnable and consistent so any contributor can work in any component without a separate mental model.

---

## 3. Considered Options

### Option A: Tailwind CSS

A utility-first CSS framework where styles are expressed as HTML class names (e.g., `className="flex gap-4 text-sm"`), with a PostCSS plugin that purges unused utilities at build time.

| | |
|---|---|
| **Pro** | Extremely fast to prototype — no context switching between `.tsx` and `.module.css` files |
| **Pro** | Built-in design system (spacing scale, color palette, typography) reduces ad-hoc decisions |
| **Con** | Adds an external dependency (`tailwindcss`, `postcss`, `autoprefixer`) and requires build configuration, violating the minimal-dependency constraint |
| **Con** | Long utility class strings reduce readability for complex components; conditional class logic requires extra libraries like `clsx` or `classnames` |

### Option B: CSS Modules

A Vite-native feature where each `.module.css` file produces locally scoped class names, imported as a typed object in the component file.

| | |
|---|---|
| **Pro** | Zero additional dependencies — Vite compiles `.module.css` files out of the box |
| **Pro** | Class names are locally scoped by the compiler, making cross-component collisions impossible without any naming conventions |
| **Pro** | Styles remain in dedicated files, keeping component files clean and preserving separation of concerns |
| **Con** | Requires switching between two files (`.tsx` and `.module.css`) per component, slightly increasing file count |
| **Con** | No shared design tokens by default — a separate `variables.css` (custom properties) must be maintained manually |

### Option C: Plain CSS (Global Stylesheets)

Traditional CSS files imported globally, relying on naming conventions (e.g., BEM) to avoid collisions.

| | |
|---|---|
| **Pro** | No tooling required; works in any environment with zero configuration |
| **Pro** | Easiest for developers unfamiliar with module systems |
| **Con** | Global scope means any class name can accidentally override another — requires strict BEM discipline to stay maintainable as the component tree grows |
| **Con** | No build-time guarantee of encapsulation; regressions from style leakage are silent and hard to detect |

---

## 4. Decision

**Chosen option:** Option B: CSS Modules

CSS Modules satisfies the most critical drivers: it requires no external dependencies (Vite compiles `.module.css` natively), provides compiler-guaranteed style encapsulation (satisfying the style-isolation driver), and produces zero runtime overhead. The trade-off accepted is a higher file count per component (one `.tsx` + one `.module.css`) and the need to maintain a shared `variables.css` for design tokens such as colors and spacing.

Option A (Tailwind) was ruled out because it introduces three new build-time dependencies and requires PostCSS configuration, directly violating the minimal-dependency constraint. Option C (plain CSS) was ruled out because it provides no encapsulation guarantee — as the component tree grows, global class collisions become inevitable without heroic naming discipline.

---

## 5. Consequences

### Positive

- No new `package.json` dependency is introduced; the build pipeline remains unchanged.
- Class name collisions between components are impossible at compile time — the compiler mangles class names to unique hashes.
- Components are independently portable; their styles travel with them in the `.module.css` sibling file.

### Negative

- Every component directory will contain two files instead of one, increasing the total file count as the project grows.
- Shared design tokens (colors, spacing, typography) must be defined and maintained in a `src/styles/variables.css` file using CSS custom properties — this file must be imported globally and kept in sync manually.

### Neutral

- All component class name references are imported as object properties (e.g., `styles.card`), which provides autocomplete but not strict TypeScript type-checking unless `vite-plugin-css-modules-dts` or similar is added.
- Future contributors must understand that `.module.css` files are not global — a deliberate import is required for each component.

---

## Appendix

### Related ADRs

- None — this is the first ADR in the project.

### Related Specs

- `specs/prds/prd-task-board.md` — the product brief that established the tech stack and dependency constraints
- `specs/epics/epic-01-core-kanban-board.md` — first epic to implement components; styling approach is required before any component work begins
- `specs/epics/epic-02-persistence-board-management.md` — board management UI components depend on this decision
- `specs/epics/epic-03-drag-and-drop.md` — drag state styling (hover, active, drop-zone) must follow the chosen approach
- `specs/epics/epic-04-keyboard-accessibility.md` — focus-visible styles must be scoped correctly under the chosen approach

### Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2026-05-18 | Berkay | Initial draft — assumptions made during initial draft: no explicit author was provided; decision rationale inferred from project constraints in `agents.md`. |
