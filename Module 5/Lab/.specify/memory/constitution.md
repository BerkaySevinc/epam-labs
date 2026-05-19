<!--
Sync Impact Report
Version change: template → 1.0.0
Modified principles:
- Principle 1 → Minimal Dependencies
- Principle 2 → Responsive by Design
- Principle 3 → Distinctive Modern UX
- Principle 4 → Motion with Resilience
- Principle 5 → Accessible and Maintainable Theming
Added sections: Design Constraints, Development Workflow
Removed sections: none
Templates requiring updates: .specify/templates/plan-template.md ✅ aligned, .specify/templates/spec-template.md ✅ aligned, .specify/templates/tasks-template.md ✅ aligned
Templates not present/pending: .specify/templates/commands/*.md ⚠ none found
Follow-up TODOs: none
-->

# Module 5 Lab Constitution

## Core Principles

### Minimal Dependencies
The project MUST use only the browser-native APIs, CSS, and inline SVG required to deliver the intended experience. Every external dependency is justified by a unique capability, not convenience, and no library is introduced solely to avoid native implementation.

### Responsive by Design
The UI MUST support the full target range of viewports: mobile (≥320px), tablet (≥768px), and desktop (≥1280px). Layout, spacing, touch targets, and glass surfaces MUST adapt fluidly without relying on fixed, non-scaling dimensions.

### Distinctive Modern UX
The experience MUST feel intentional, coherent, and visually distinctive. Glassmorphism, typography, spacing, iconography, and motion MUST combine into a clean modern aesthetic that is memorable without being decorative for its own sake.

### Motion with Resilience
Transitions and state changes MUST use natural, spring-like timing. Dropdowns, modals, theme toggles, ambient background motion, and async content entrances MUST animate smoothly, avoid abrupt pops, and preserve layout stability.

### Accessible and Maintainable Theming
Theme initialization MUST be blocking in the document head, using saved preference first, then system preference, then dark mode as the fallback. Theme transitions MUST be smooth, consistent, and avoid rendering snaps on glass elements.

## Design Constraints

- Favor native browser APIs and CSS over external runtime dependencies.
- Use glassmorphism surfaces with subtle borders and backdrop blur while avoiding compositing flicker.
- Prefer inline SVG icons and visual symbols for meaningful UI cues.
- Ensure an animated ambient background with slow, layered motion that adds depth and never distracts.
- Handle async-loaded content with skeleton placeholders or hidden placeholders, then animate real content in once ready.
- Manage timer drift and state recovery using `visibilitychange` and `online` events for any `setTimeout` / `setInterval` behavior.

## Development Workflow

- Apply theme preference before styles load to prevent flash-of-unstyled or flash-of-theme content.
- Animate theme changes, dropdowns, modals, and late-loading content rather than displaying them instantly.
- Document all design decisions, dependencies, and constitution compliance in the implementation plan and PR descriptions.
- Treat any breach of these principles as a review blocker until the implementation is revised.

## Governance

This constitution is the authoritative source for project-level UI quality, dependency discipline, theming, motion, and review expectations. Amendments require a documented rationale, an explicit version update, and peer review.

All implementation work MUST reference the constitution in PR descriptions and compliance checks. Any plan, spec, or task that conflicts with these principles MUST be updated or rejected.

**Version**: 1.0.0 | **Ratified**: 2026-05-19 | **Last Amended**: 2026-05-19
