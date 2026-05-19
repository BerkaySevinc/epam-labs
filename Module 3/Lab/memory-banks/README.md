# Memory Banks

> Navigation index for AI assistants. Start here to locate relevant context before answering questions or generating code.

---

## How to Use This Index

1. Identify the nature of the request (architecture, coding, business logic, process, or role).
2. Navigate to the appropriate section below.
3. Read the linked file before generating output that depends on project-specific knowledge.

---

## Sections

### [architecture/](architecture/)
System design, technology choices, and deployment topology.

| File | Contents |
|---|---|
| [overview.md](architecture/overview.md) | High-level system design, component diagram, data flow, and key architectural decisions |

**When to consult:** Designing new features, evaluating integration points, understanding service boundaries, or explaining how the system works.

---

### [conventions/](conventions/)
Coding standards and testing patterns enforced across the project.

| File | Contents |
|---|---|
| [coding-standards.md](conventions/coding-standards.md) | Naming rules, formatting, approved patterns, anti-patterns, and required tooling |

**When to consult:** Writing or reviewing code, setting up a new module, or determining the correct way to structure tests.

---

### [domain/](domain/)
Business terminology, rules, and user personas.

| File | Contents |
|---|---|
| [glossary.md](domain/glossary.md) | Canonical definitions for domain terms, business rules, and persona descriptions |

**When to consult:** Interpreting requirements, naming domain objects, or ensuring generated code reflects correct business semantics.

---

### [workflows/](workflows/)
End-to-end processes for development, code review, and deployment.

| File | Contents |
|---|---|
| [development-process.md](workflows/development-process.md) | Branching strategy, PR and review process, release flow, and CI/CD pipeline |

**When to consult:** Creating branches, drafting PR descriptions, planning a release, or troubleshooting pipeline failures.

---

### [roles/](roles/)
Role-specific context that shapes how answers should be framed.

| Role File | Audience |
|---|---|
| *(files to be added)* | Developer, QA Engineer, Product Manager |

**When to consult:** Tailoring explanations, documentation, or recommendations to a specific team member's perspective and responsibilities.

---

## Quick-Reference Decision Table

| Request type | Primary file(s) to read |
|---|---|
| "How is the system structured?" | `architecture/overview.md` |
| "How should I write this code?" | `conventions/coding-standards.md` |
| "What does this term mean?" | `domain/glossary.md` |
| "How do I open a PR / deploy?" | `workflows/development-process.md` |
| "Explain this to a PM / QA" | `roles/<relevant-role>.md` |
